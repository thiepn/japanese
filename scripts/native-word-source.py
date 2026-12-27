"""Build exact word/reading audio manifest from the pinned Kanji alive CSV and official MP3 archive.
Usage: python scripts/native-word-source.py /path/to/ka_data.csv /path/to/audio-mp3.zip
Requires ffmpeg. Audio bytes are not copied into the application.
"""
import csv, json, re, sys, zipfile, hashlib, base64, subprocess, pathlib, concurrent.futures
root=pathlib.Path(__file__).resolve().parent.parent
with open(sys.argv[1],encoding='utf-8-sig') as f:
    examples={}
    for row in csv.DictReader(f):
        for i,(word,gloss) in enumerate(json.loads(row['examples'])):
            m=re.fullmatch(r'([^（）]+)（([^（）]+)）',word)
            if m and not re.search(r'[/／、,，]',word):
                examples.setdefault(m.groups(),[]).append(row['kname']+'_06_'+chr(97+i)+'.mp3')
with zipfile.ZipFile(sys.argv[2]) as z:
    names={pathlib.PurePosixPath(n).name:n for n in z.namelist() if n.endswith('.mp3')}
    candidates=[]
    for level in ('A1','A2','B1','B2','C1'):
        for entry in json.loads((root/f'k/public/data/vocab-{level.lower()}.json').read_text()):
            form,reading=entry['primaryForm'],entry['primaryReading']
            files=sorted(set(examples.get((form,reading),[]))&names.keys())
            if files: candidates.append((level,entry['id'],form,reading,files[0],z.read(names[files[0]])))
    def verify(item):
        level,id,form,reading,name,data=item
        r=subprocess.run(['ffmpeg','-v','error','-xerror','-i','pipe:0','-f','null','-'],input=data,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
        if r.returncode: return None
        return [level,id,form,reading,name,len(data),base64.b64encode(hashlib.sha256(data).digest()).decode()]
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        verified=[x for x in pool.map(verify,candidates) if x]
    print('Candidates',len(candidates),'decoded',len(verified))
    for level in ('A1','A2','B1','B2','C1'):
        items=[x for x in verified if x[0]==level]
        print(level,len(items),sum(x[5] for x in items))
    dest=root/'k/src/data/nativeWordR127.json'
    dest.write_text(json.dumps(verified,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
