"""Clean parsed lessons into data/lessons.json.

Usage: python3 scripts/content/prepare.py scripts/content/lessons.parsed.json
- Fill answers get a short display form and a word bank (answer + 3 distractors).
- "____ and ____" blanks become one blank, so one chip fills it.
"""
import json, random, re, sys

CLEAN = {
    'flat (square)': 'flat',
    'QP or quotational period (accept either)': 'QP',
}


# Hand-picked wrong options that a learner could believe. Ids not listed fall back to other fill answers.
CURATED = {
    '1.1-q4': ['time', 'space', 'value'],
    '1.3-q2': ['1 to 2', '60 to 70', '95 to 99'],
    '1.5-q2': ['Houston', 'Midland', 'St. James'],
    '2.1-q3': ['dispatcher', 'planner', 'controller'],
    '2.1-q5': ['back', 'front', 'risk'],
    '2.2-q4': ['buyer', 'credit', 'terminal'],
    '2.4-q3': ['priced', 'booked', 'settled'],
    '3.1-q3': ['long', 'short', 'open'],
    '3.2-q4': ['1.00', '0.40', '0.50'],
    '3.3-q1': ['100', '5,000', '10,000'],
    '3.4-q7': ['crack', 'location', 'quality'],
    '3.5-q3': ['summary', 'forecast', 'statement'],
    '3.6-q2': ['995,000 and 1,005,000', '900,000 and 1,100,000', '950,000 and 1,000,000'],
    '4.2-q3': ['laycan', 'prompt', 'tenor'],
    '4.5-q3': ['demurrage', 'duty', 'margin'],
    '4.5-q7': ['freight', 'premium', 'crack'],
    '5.2-q4': ['quotes', 'bids', 'offers'],
    '6.1-q3': ['recap', 'ledger', 'ticket'],
    '6.1-q4': ['nominated', 'invoiced', 'chartered'],
    '6.2-q4': ['extension', 'fixing', 'nomination'],
    '6.4a-q2': ['readiness', 'account', 'loading'],
    '6.4a-q8': ['margin', 'index', 'gap'],
    '6.4b-q3': ['list', 'ledger', 'window'],
    '6.5-q6': ['ticket', 'ID', 'code'],
    '6.5-q8': ['Eastern', 'Mountain', 'Pacific'],
    '6.6-q3': ['invoice', 'NOR', 'laycan'],
    '6.6-q6': ['nominated', 'scheduled', 'estimated'],
}

src = json.load(open(sys.argv[1]))

# Extra questions written straight for the app live in data/more/cat*.json, keyed by lesson id.
import glob
RANK = {1: 'intern', 2: 'intern', 3: 'intern', 4: 'intern', 5: 'ta', 6: 'ops', 7: 'senior', 8: 'senior', 17: 'junior', 18: 'junior', 19: 'junior'}
# Question ids must never move: saved review progress and data/fixes are keyed by them.
# data/qids.json maps a fingerprint (lesson + question text as written) to its id. A known question keeps
# its id; a new or reworded one gets the next unused number in its lesson. Ids are never reused.
import hashlib
QIDS_PATH = 'data/qids.json'
try:
    QIDS = json.load(open(QIDS_PATH))
except FileNotFoundError:
    QIDS = {}
def fingerprint(lesson, q):
    text = re.sub(r'\s+', ' ', q['prompt'].strip().lower())
    return lesson + ':' + hashlib.sha1(text.encode()).hexdigest()[:12]
def used_numbers(lesson):
    return {int(v.rsplit('-q', 1)[1]) for v in QIDS.values() if v.rsplit('-q', 1)[0] == lesson}
def stable_id(lesson, q, taken):
    fp = fingerprint(lesson, q)
    qid = QIDS.get(fp)
    if qid is None or qid in taken:
        n = max(used_numbers(lesson) | {int(t.rsplit('-q', 1)[1]) for t in taken if t.rsplit('-q', 1)[0] == lesson} | {0}) + 1
        qid = f"{lesson}-q{n}"
        if fp not in QIDS:
            QIDS[fp] = qid
    taken.add(qid)
    return qid
TAKEN = set()
for l in src:
    for q in l['questions']:
        q['id'] = stable_id(l['id'], q, TAKEN)
for f in sorted(glob.glob('data/more/cat*.json')):
    more = json.load(open(f))
    for l in src:
        for q in more.get(l['id'], []):
            q = {**q, 'id': stable_id(l['id'], q, TAKEN), 'rank': RANK.get(l['category'], 'senior'), '_curated_bank': 'bank' in q}
            if q.get('options'):
                # Drafts list the right option first; shuffle per question (stable seed) and re-letter.
                opts = list(q['options'])
                right = next(o['text'] for o in opts if o['key'] == q['answer'])
                random.Random(q['id']).shuffle(opts)
                q['options'] = [{'key': k, 'text': o['text']} for k, o in zip('ABCDE', opts)]
                q['answer'] = next(o['key'] for o in q['options'] if o['text'] == right)
            l['questions'].append(q)
# Fixes keyed by question id (data/fixes): believable wrong options, and True/False statements flipped to False.
OPT_FIX = json.load(open('data/fixes/options.json'))
TF_FIX = json.load(open('data/fixes/tf.json'))
ANS_FIX = json.load(open('data/fixes/answers.json'))
for l in src:
    for q in l['questions']:
        if q['id'] in OPT_FIX and q.get('options'):
            right = ANS_FIX.get(q['id']) or next(o['text'] for o in q['options'] if o['key'] == q['answer'])
            opts = [right] + OPT_FIX[q['id']]
            random.Random('opt' + q['id']).shuffle(opts)
            q['options'] = [{'key': k, 'text': t} for k, t in zip('ABCDE', opts)]
            q['answer'] = 'ABCDE'[opts.index(right)]
        if q['id'] in TF_FIX and q['type'] == 'tf':
            q.update(TF_FIX[q['id']], answer='False')
fills = [q for l in src for q in l['questions'] if q['type'] == 'fill']
for q in fills:
    q['answer'] = CLEAN.get(q['answer'], q['answer'])
    q['prompt'] = re.sub(r'____ and ____', '____', q['prompt'])

rng = random.Random(42)
for l in src:
    for q in l['questions']:
        q.pop('_bad', None)
        if q.pop('_curated_bank', False):
            continue
        if q['type'] != 'fill':
            continue
        same_cat = [f['answer'] for f in fills if f['answer'] != q['answer'] and f['id'].split('.')[0] == q['id'].split('.')[0]]
        others = [f['answer'] for f in fills if f['answer'] != q['answer'] and f['answer'] not in same_cat]
        pool = list(dict.fromkeys(same_cat)) ; rng.shuffle(pool)
        rest = list(dict.fromkeys(others)); rng.shuffle(rest)
        bank = (CURATED.get(q['id']) or (pool + rest)[:3]) + [q['answer']]
        rng.shuffle(bank)
        q['bank'] = bank


# Tie each question to the key point it tests (word overlap with the point and its real-world card),
# so lessons can ask 1-2 questions right after each point.
STOP = set("""a an the and or of to in on for at by with from is are be was were it its this that these those as
not no yes true false which what who when where why how than then so if into out over under can may will
would should usually often most more less your you our we they their there here do does did per each one two
three also only just about after before between within all any some other same such very""".split())
def toks(t):
    t = re.sub(r"[*_`]", " ", t.lower())
    return {w[:6] for w in re.findall(r"[a-z0-9$%/.-]+", t) if len(w) > 2 and w not in STOP}
extras = json.load(open('data/extras.json'))
WEAK, NOQ = [], []
for l in src:
    pts = []
    for i, k in enumerate(l['keyPoints']):
        card = extras.get(l['id'], {}).get(str(i), {})
        ctext = ' '.join([card.get('title', ''), card.get('body', '')] + [' '.join(r) for r in card.get('rows', [])])
        pts.append((toks(k), toks(ctext)))
    for q in l['questions']:
        opt = ' '.join(o['text'] for o in q.get('options', []) if o['key'] == q['answer'])
        qt = toks(' '.join([q['prompt'], q['why'], q['answer'] if q['type'] in ('fill', 'tf') else '', opt]))
        if isinstance(q.get('point'), int) and 0 <= q['point'] < len(pts):
            continue  # the author declared which point it tests
        scores = [len(qt & kp) * 2 + len(qt & ct) for kp, ct in pts]
        q['point'] = max(range(len(pts)), key=lambda i: (scores[i], -i))
        if max(scores) == 0 or sorted(scores)[-1] == sorted(scores)[-2] if len(scores) > 1 else False:
            WEAK.append(q['id'])
    tested = {q['point'] for q in l['questions']}
    NOQ.extend(f"{l['id']}:{i}" for i in range(len(pts)) if i not in tested)

json.dump(src, open('data/lessons.json', 'w'), ensure_ascii=False, indent=1)
json.dump(dict(sorted(QIDS.items())), open(QIDS_PATH, 'w'), indent=0)
if WEAK:
    print(f'{len(WEAK)} questions tied to a point by a weak guess (add "point" to them):', ' '.join(WEAK[:40]))
if NOQ:
    print(f'{len(NOQ)} key points with no question:', ' '.join(NOQ))
print('lessons', len(src), 'questions', sum(len(l['questions']) for l in src))
