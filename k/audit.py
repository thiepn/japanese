"""Run from either project root or k. --apply is a one-time migration of C04-R2."""
import hashlib, json, sys, copy
from pathlib import Path
from collections import Counter
base=Path(__file__).parent
data=base/'public/data'
def load(key):
    return json.loads((data/(key+'.json')).read_text(encoding='utf8'))
def save(key,obj):
    (data/(key+'.json')).write_bytes(json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode())
levels='A1 A2 B1 B2 C1'.split()
manifest=load('manifest')
curr=load('curriculum')
entries={t['id']:t for l in levels for t in load('vocab-'+l.lower())}
def get(n):return entries['lex:jmdict:'+str(n)]
def counts():
    v=list(entries.values())
    ex=[x for t in v for x in t['examples']]
    return dict(levels=Counter(t['level'] for t in v),senses=sum(len(t['senses']) for t in v),koGradable=sum(bool(s['koGradable']) for t in v for s in t['senses']),examples=len(ex),koExamples=sum(bool(x['ko']) for x in ex),distinctJa=len({x['ja'] for x in ex}),sensesWithExamples=len({(t['id'],x['senseIndex']) for t in v for x in t['examples']}))
lessons={lesson['id']:lesson for l in curr['levels'] for u in l['units'] for lesson in u['lessons']}
if '--apply' in sys.argv:
    assert len(entries)==11000
    report={'before':counts()}
    old=copy.deepcopy(entries)
    slot=['level','unitId','chapterIndex','lessonId']
    def move(a,b):
        for k in slot:a[k]=b[k]
    for a,b in [(2849347,1463520),(2862467,1577670),(1453220,1272500),(1393840,1420900),(1318690,1538160)]:
        move(get(a),old[get(b)['id']]);move(get(b),old[get(a)['id']])
    get(1577670).update(primaryForm='眼鏡',primaryReading='めがね')
    t=copy.deepcopy(get(2796330))
    t.update(id='lex:jmdict:1257240',jmdictId='1257240',primaryReading='きらい',kana=['きらい'],common=True,examples=[],relations=[],relatedIds=[],collocations=[])
    t['senses'][0].update(pos=['adj-na','n'],en=['disliked','disliking','dislike','hate','hating','detesting'])
    entries[t['id']]=t
    move(get(2796330),list(entries.values())[-2])
    get(2796330)['senses'][0]['en']=['-averse','disliking (suffix)']
    for n in [2796330,2862467]:
        get(n)['examples']=[]
    corrections={1257240:['싫다|싫어하다'],2796330:['~을 싫어하는'],1577670:['안경'],1189130:['부디|어서','그러세요|물론이죠|그럼요|네, 그러세요','여기 있습니다|여기요','건네주다'],1009000:['고맙습니다|감사합니다','정말|대단히','꽤|정말','어쩐지|아무래도'],2083720:['~같다|~스럽다'],1463520:['살|살코기','고기|육류','과육','육체'],1538160:['약|의약품','약품','유약','마약'],1272500:['파출소','교대','교류'],1420900:['지하철']}
    for x in entries.values():
        for i,s in enumerate(x['senses']):
            if str(x['jmdictId']).isdigit() and i<len(corrections.get(int(x['jmdictId']),[])):
                s.update(ko=corrections[int(x['jmdictId'])][i].split('|'),koQualityStatus='curated-override',koGradable=True)
            elif s['koQualityStatus']!='curated-override':
                s['koGradable']=False
    for n,i,word,ja,en,ko in [
      (1257240,0,'嫌い','私は虫が嫌いです。','I dislike insects.','저는 벌레를 싫어해요.'),
      (2796330,0,'嫌い','弟は野菜嫌いです。','My younger brother dislikes vegetables.','남동생은 채소를 싫어해요.'),
      (1463520,1,'肉','肉を焼きます。','I grill meat.','고기를 구워요.'),
      (1577670,0,'眼鏡','眼鏡をかけます。','I put on my glasses.','안경을 써요.'),
      (1189130,1,'どうぞ','「座ってもいいですか」「ええ、どうぞ」','“May I sit down?” “Yes, go ahead.”','“앉아도 될까요?” “네, 그러세요.”'),
      (1538160,0,'薬','薬を飲みます。','I take medicine.','약을 먹어요.'),
      (1272500,0,'交番','交番はどこですか。','Where is the police box?','파출소는 어디예요?'),
      (1420900,0,'地下鉄','地下鉄で行きます。','I go by subway.','지하철로 가요.')]:
        x=get(n);start=ja.index(word)
        x['examples'].insert(0,dict(id='ex:'+x['id']+':c05',ja=ja,en=en,ko=ko,senseIndex=i,source='kotoba-authored',difficultyLevel=x['level'],targetSpans=[dict(start=start,end=start+len(word),surface=word)],clozeEligible=True))
    for lesson in lessons.values():
        ids=lesson['entryIds']
        for i,ident in enumerate(ids):
            if entries[ident]['lessonId']!=lesson['id']:
                ids[i]=next(k for k,t in entries.items() if t['lessonId']==lesson['id'] and k not in ids)
        if lesson['id']==get(2796330)['lessonId']:ids.append(get(2796330)['id'])
        for lang in ['En','Ko']:
            field='title'+lang
            if ':' in lesson[field]:lesson[field]=lesson[field].split(':')[0]+': '+'・'.join(entries[k]['primaryForm'] for k in ids[:3])
    last=curr['levels'][-1]
    for k in ['entryCount','cumulativeCount']:last[k]+=1
    last['units'][-1]['actualEntries']+=1
    save('curriculum',curr)
    for l in levels:save('vocab-'+l.lower(),[entries[k] for lesson in lessons.values() if lesson['level']==l for k in lesson['entryIds']])
    for i in range(4):
        key='dict-ref-'+str(i);r=load(key)
        for t in r:
            if t['id'] in entries:t['curatedLevel']=entries[t['id']]['level']
        save(key,r)
    report['changes']=[dict(id=k,oldLesson=old.get(k,{}).get('lessonId'),lesson=t['lessonId']) for k,t in entries.items() if old.get(k,{}).get('lessonId')!=t['lessonId']]
    report['after']=counts()
    save('c05-changes',report)
    strokes=load('kanjivg-strokes')
    chars=load('kanji-joyo')
    for t in chars:
        c=t['literal']
        if t['strokes']!=len(strokes[c]):
            t['dictionaryStrokeCount']=t['strokes']
            t['strokes']=len(strokes[c])
        if c in '暖隣厘硝冶舷':t['meaningsKo']=[dict(zip('暖隣厘硝冶舷','따뜻하다 이웃 리 초석 쇠를불리다 뱃전'.split()))[c].replace('쇠를불리다','쇠를 불리다')]
    save('kanji-joyo',chars)
    coll=load('v4-collocations')
    active=[];held=[]
    edits={'動議を出る':('動議を出す','どうぎをだす','to introduce a motion','동의를 제출하다'),'公金を悪い':('公金を悪用する','こうきんをあくようする','to misuse public funds','공금을 악용하다'),'学校を早い':('学校を早退する','がっこうをそうたいする','to leave school early','학교에서 조퇴하다')}
    for t in coll['items']:
        if t['ja'] in edits:
            t['ja'],t['reading'],t['en'],t['ko']=edits[t['ja']]
            t['editorialRevision']='C05'
        elif t['source']=='tatoeba-attested':
            held.append(t);continue
        active.append(t)
    coll.update(items=active,totalCount=len(active),attestedCount=len(active)-coll['curatedCount'])
    save('v4-collocations',coll)
    (base/'docs/c05-quarantine.json').write_text(json.dumps(held,ensure_ascii=False),encoding='utf8')
    manifest['contentVersion']='2026.12.4-c05'
    c=manifest['counts']
    c.update(curatedVocabTotal=len(entries),curatedByLevel=counts()['levels'],singleWords=sum(not t['isExpression'] for t in entries.values()),totalSenses=counts()['senses'],totalExamples=counts()['examples'],kanjiWithKoreanMeaning=sum(bool(t['meaningsKo']) for t in chars),collocationCatalogItems=len(active),tatoebaAttestedCollocations=coll['attestedCount'])
    q=manifest['qualityStats']
    for fn,scope in [(any,''),(all,'FullSense')]:
        per=Counter(t['level'] for t in entries.values() if fn(s['koGradable'] for s in t['senses']))
        q['korean'+scope+'GradableByLevel']=per
        q['korean'+scope+'GradableEntries']=sum(per.values())
    q.update(koreanGradableSensesTotal=counts()['koGradable'],entriesWithExamples=sum(bool(t['examples']) for t in entries.values()),entriesWithMultiExamples=sum(len(t['examples'])>1 for t in entries.values()),clozeEligibleExamples=sum(bool(x['clozeEligible']) for t in entries.values() for x in t['examples']),authoredBilingualExamples=38,koreanQualityBreakdown=Counter(t['senses'][0]['koQualityStatus'] for t in entries.values()))
if '--manifest' in sys.argv or '--apply' in sys.argv:
    for p in manifest['packs']:
        raw=(data.parent/p['path']).read_bytes()
        p.update(sizeBytes=len(raw),sha256=hashlib.sha256(raw).hexdigest())
        if 'vocab-c1' in p['path']:p['entryCount']=len(load('vocab-c1'))
        if 'v4-collocations' in p['path']:p['entryCount']=load('v4-collocations')['totalCount']
    save('manifest',manifest)
for p in manifest['packs']:
    assert hashlib.sha256((data.parent/p['path']).read_bytes()).hexdigest()==p['sha256']
assert Counter(k for l in lessons.values() for k in l['entryIds'])==Counter(entries.keys())
for l in lessons.values():
    assert all(entries[k]['lessonId']==l['id'] for k in l['entryIds'])
for word,reading,lesson in [('肉','にく','a1-u5-l1'),('眼鏡','めがね','a1-u7-l3'),('嫌い','きらい','a1-u8-l4')]:
    assert [entries[k]['primaryReading'] for k in lessons[lesson]['entryIds'] if entries[k]['primaryForm']==word]==[reading]
strokes=load('kanjivg-strokes')
assert all(t['strokes']==len(strokes[t['literal']]) for t in load('kanji-joyo'))
assert not any(t['ja'] in ['動議を出る','公金を悪い','学校を早い','父親を尊い'] for t in load('v4-collocations')['items'])
assert all(not s['koGradable'] or (s['ko'] and s['koQualityStatus'] in ('curated-override','course-authored') and s.get('senseKind')!='reference-aggregate') for t in entries.values() for s in t['senses'])
print(counts(),manifest['counts']['collocationCatalogItems'])
