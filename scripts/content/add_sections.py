"""Merge section files (data/sections/*.json) into the content pipeline.

Usage: python3 scripts/content/add_sections.py && python3 scripts/content/prepare.py scripts/content/lessons.parsed.json

Each section file holds whole lessons: key points, one real-world card per key point, and questions.
This script is idempotent: lessons with the same id are replaced.
- Lessons go to scripts/content/lessons.parsed.json (questions empty, rank 'senior').
- Questions go to data/more/cat-<section>.json (prepare.py merges them and shuffles options).
- Cards go to data/extras.json.
"""
import glob, json, os

PARSED = 'scripts/content/lessons.parsed.json'
L = json.load(open(PARSED))
extras = json.load(open('data/extras.json'))
for f in sorted(glob.glob('data/sections/*.json')):
    name = os.path.splitext(os.path.basename(f))[0]
    sec = json.load(open(f))
    ids = {l['id'] for l in sec['lessons']}
    L = [l for l in L if l['id'] not in ids]
    more = {}
    for l in sec['lessons']:
        L.append({'id': l['id'], 'title': l['title'], 'category': l['category'], 'keyPoints': l['keyPoints'], 'rank': 'junior' if l['category'] >= 17 else 'senior', 'questions': []})
        more[l['id']] = l['questions']
        extras[l['id']] = l['cards']
    json.dump(more, open(f'data/more/cat-{name}.json', 'w'), ensure_ascii=False, indent=1)
    print(f'{name}: {len(sec["lessons"])} lessons, {sum(len(v) for v in more.values())} questions')

def order(l):
    a, b = l['id'].split('.')
    return (int(a), int(''.join(c for c in b if c.isdigit())), b)
L.sort(key=order)
json.dump(L, open(PARSED, 'w'), ensure_ascii=False, indent=1)
json.dump(extras, open('data/extras.json', 'w'), ensure_ascii=False, indent=1)
