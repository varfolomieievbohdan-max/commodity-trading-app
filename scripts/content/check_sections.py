"""Check section files against the content guide (docs/CONTENT_GUIDE.md).

Usage: python3 scripts/content/check_sections.py [data/sections/<name>.json ...]
Prints problems and a summary; exits 1 if any hard rule is broken.
"""
import glob, json, re, sys

files = sys.argv[1:] or sorted(glob.glob('data/sections/*.json'))
figs = set()
for f in glob.glob('components/Figures.tsx') + glob.glob('components/figures/*.tsx'):
    figs |= set(re.findall(r"^\s*'([a-z0-9-]+)':", open(f).read(), re.M))
KINDS = {'figure', 'case', 'number', 'math', 'example', 'table'}
bad = 0
def err(m):
    global bad
    bad += 1
    print('ERROR', m)

for f in files:
    sec = json.load(open(f))
    tf_true = tf_all = longest = mcs = 0
    for l in sec['lessons']:
        lid = l['id']
        for k in ('id', 'title', 'category', 'keyPoints', 'cards', 'questions'):
            if k not in l: err(f'{lid}: missing {k}')
        kp = l.get('keyPoints', [])
        if not 4 <= len(kp) <= 6: err(f'{lid}: {len(kp)} key points (want 4-6)')
        for i in range(len(kp)):
            c = l['cards'].get(str(i))
            if not c: err(f'{lid}: no card for key point {i}'); continue
            if c.get('kind') not in KINDS: err(f'{lid} card {i}: bad kind {c.get("kind")}')
            if not c.get('title') or not c.get('body'): err(f'{lid} card {i}: needs title and body')
            if c.get('kind') == 'figure' and c.get('figure') not in figs: err(f'{lid} card {i}: figure {c.get("figure")!r} is not registered')
            if c.get('kind') in ('math', 'example', 'table') and not c.get('rows'): err(f'{lid} card {i}: needs rows')
            if c.get('kind') == 'number' and not c.get('value'): err(f'{lid} card {i}: needs value')
        qs = l.get('questions', [])
        if not 15 <= len(qs) <= 20: err(f'{lid}: {len(qs)} questions (want 15-20)')
        for j, q in enumerate(qs):
            tag = f'{lid} q{j + 1}'
            if not q.get('prompt') or not q.get('why') or not q.get('answer'): err(f'{tag}: needs prompt, answer, why')
            t = q.get('type')
            if t in ('mc', 'scenario'):
                o = q.get('options', [])
                if len(o) != 4: err(f'{tag}: {len(o)} options (want 4)')
                keys = [x['key'] for x in o]
                if q['answer'] not in keys: err(f'{tag}: answer not in options')
                texts = [x['text'] for x in o]
                if len(set(texts)) != len(texts): err(f'{tag}: duplicate options')
                r = next((x['text'] for x in o if x['key'] == q['answer']), '')
                d = [x['text'] for x in o if x['key'] != q['answer']]
                mcs += 1
                if d and len(r) > max(map(len, d)): longest += 1
                if d and len(r) > 1.3 * max(map(len, d)) and len(r) > 14: print(f'warn {tag}: right answer much longer than the rest')
            elif t == 'tf':
                if q['answer'] not in ('True', 'False'): err(f'{tag}: tf answer must be True/False')
                tf_all += 1; tf_true += q['answer'] == 'True'
            elif t == 'fill':
                if not re.search(r'_{3,}', q['prompt']): err(f'{tag}: fill needs ____ blank')
                b = q.get('bank', [])
                if len(b) != 4 or q['answer'] not in b: err(f'{tag}: bank must be 4 words including the answer')
            else: err(f'{tag}: unknown type {t}')
            if '—' in q.get('prompt', '') + q.get('why', ''): print(f'warn {tag}: em dash')
    n = sum(len(l['questions']) for l in sec['lessons'])
    print(f'{f}: {len(sec["lessons"])} lessons, {n} questions; T/F true {tf_true}/{tf_all}; right answer longest in {longest}/{mcs} MC')
    if tf_all and not 0.35 <= tf_true / tf_all <= 0.65: print('warn: rebalance true/false')
    if mcs and longest / mcs > 0.4: print('warn: right answer is too often the longest option')
sys.exit(1 if bad else 0)
