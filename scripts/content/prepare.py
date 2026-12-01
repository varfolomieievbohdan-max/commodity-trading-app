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
RANK = {1: 'intern', 2: 'intern', 3: 'intern', 4: 'intern', 5: 'ta', 6: 'ops'}
for f in sorted(glob.glob('data/more/cat*.json')):
    more = json.load(open(f))
    for l in src:
        for q in more.get(l['id'], []):
            n = len(l['questions']) + 1
            q = {**q, 'id': f"{l['id']}-q{n}", 'rank': RANK[l['category']], '_curated_bank': 'bank' in q}
            if q.get('options'):
                # Drafts list the right option first; shuffle per question (stable seed) and re-letter.
                opts = list(q['options'])
                right = next(o['text'] for o in opts if o['key'] == q['answer'])
                random.Random(q['id']).shuffle(opts)
                q['options'] = [{'key': k, 'text': o['text']} for k, o in zip('ABCDE', opts)]
                q['answer'] = next(o['key'] for o in q['options'] if o['text'] == right)
            l['questions'].append(q)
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

json.dump(src, open('data/lessons.json', 'w'), ensure_ascii=False, indent=1)
print('lessons', len(src), 'questions', sum(len(l['questions']) for l in src))
