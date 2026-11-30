import json,re,sys
import xml.etree.ElementTree as ET
def load(p):
    d=json.JSONDecoder().raw_decode(open(p).read())[0]
    x=d['data']['xml'] if 'data' in d else d['xml']
    return ET.fromstring(x)
def txt(el,md=True):
    out=[]
    for t in el.iter('text'):
        s=''.join(t.itertext())
        if md and t.find('bold') is not None: s='**'+s+'**'
        out.append(s)
    return ''.join(out).strip()
def parse(p, cats):
    root=load(p); lessons=[]; cur=None; cat=None
    for el in list(root):
        if el.tag=='paragraph' and el.get('heading')=='2':
            m=re.match(r'Category (\d+)',txt(el,False))
            if m: cat=int(m.group(1))
        elif el.tag=='paragraph' and el.get('heading')=='3':
            t=txt(el,False); m=re.match(r'Lesson (\d+\.\d+[ab]?):\s*(.*)',t)
            if m: cur={'id':m.group(1),'title':m.group(2),'category':cat,'keyPoints':[],'questions':[]}; lessons.append(cur)
            else: cur=None
        elif cur and el.tag=='list':
            for li in el.findall('listItem'): cur['keyPoints'].append(txt(li))
        elif cur and el.tag=='table':
            for r in el.findall('row')[1:]:
                cells=[txt(c,False) for c in r.findall('cell')]
                if len(cells)<5: continue
                cur['questions'].append(cells)
    return lessons
def q(lesson,cells):
    n,typ,stem,ans,why=cells
    typ=typ.strip(); o={'id':f"{lesson['id']}-q{n}",'type':typ,'why':why}
    if typ in('MC','Scenario'):
        parts=re.split(r'\s([A-D])\)\s',' '+stem)
        o['prompt']=parts[0].strip()
        opts=[]; 
        for i in range(1,len(parts)-1,2): opts.append({'key':parts[i],'text':parts[i+1].strip()})
        o['options']=opts; o['answer']=ans.strip()[0]
        o['type']='mc' if typ=='MC' else 'scenario'
        if not opts or o['answer'] not in [x['key'] for x in opts]: o['_bad']=True
    elif typ=='T/F':
        o['type']='tf'; o['prompt']=stem; o['answer']= 'True' if ans.lower().startswith('t') else 'False'
    elif typ=='Fill':
        o['type']='fill'; o['prompt']=stem; o['answer']=ans.strip()
    else: o['_bad']=True; o['prompt']=stem; o['answer']=ans
    return o
all_=[]
for p in sys.argv[1:]: all_+=parse(p,None)
RANK={1:'intern',2:'intern',3:'intern',4:'intern',5:'ta',6:'ops'}
out=[]
for l in all_:
    qs=[q(l,c) for c in l['questions']]
    for x in qs: x['rank']=RANK[l['category']]
    out.append({**{k:l[k] for k in('id','title','category','keyPoints')},'rank':RANK[l['category']],'questions':qs})
bad=[(l['id'],x['id'],x.get('prompt','')[:60]) for l in out for x in l['questions'] if x.get('_bad')]
print('lessons',len(out),'questions',sum(len(l['questions']) for l in out),'bad',len(bad))
for b in bad: print(b)
json.dump(out,open(sys.argv[1].rsplit('/',1)[0]+'/lessons.json','w'),ensure_ascii=False,indent=1)
