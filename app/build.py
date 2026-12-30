"""Akashic Records: turns the files of the Claude artifact into an installable web app.
Usage: python3 build.py SOURCE_FOLDER OUTPUT_FOLDER   (the source holds index.html, topics.json, img/, snd/, svg/ ...)"""
import sys,json,hashlib,shutil,pathlib
src,out=map(pathlib.Path,sys.argv[1:3]);here=pathlib.Path(__file__).parent
DATA={'.html','.json','.js','.jpg','.jpeg','.png','.gif','.webp','.svg','.mp3'}
out.mkdir(parents=True,exist_ok=True)
for f in src.rglob('*'):
    r=f.relative_to(src)
    if f.is_file() and f.suffix in DATA and not any(p.startswith('.') for p in r.parts) and (len(r.parts)==1 and r.name in{'index.html','med.js','topics.json','ct.json','notes.json','en.json'} or r.parts[0] in{'img','snd','svg'}):
        (out/r).parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(f,out/r)
# links to private chats never leave the artifact
t=json.loads((out/'topics.json').read_text('utf8'))
for c in t:c.pop('c',None)
SELF='https://claude.ai/artifact/QafzjYjJqtTMsgPD22mKeM#';APP='https://bashorc.github.io/akashic-records/#'
(out/'topics.json').write_text('[\n'+',\n'.join(json.dumps(c,ensure_ascii=False,separators=(',',':')) for c in t)+'\n]','utf8')
for n in('topics.json','ct.json','notes.json'):(out/n).write_text((out/n).read_text('utf8').replace(SELF,APP),'utf8')   # links to a card stay in the app
h=(out/'index.html').read_text('utf8')
assert h.count('<title>')==1 and '</body>' in h
if 'app.js' not in h:
    h=h.replace('<title>','<link rel="manifest" href="app.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png"><meta name="theme-color" content="#1f1f1f"><meta name="robots" content="noindex,nofollow"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><title>',1)
    i=h.rindex('</body>');h=h[:i]+'<script src="app.js"></script>'+h[i:]
# voice search in app.js needs the page's own search; without this hook it stays switched off
H="addEventListener('hashchange',()=>R&&show());"
if h.count(H)==1:h=h.replace(H,H+"window.akVoice={find,mend,norm,plain,items,enOf,nav,enc};")
else:print('Note: no hook for the voice search')
# the script addresses carry a checksum, or the browser goes on using its old copy after an update
for n,f in(('app.js',here/'app.js'),('med.js',out/'med.js')):
    assert h.count(f'<script src="{n}">')==1
    h=h.replace(f'<script src="{n}">',f'<script src="{n}?v={hashlib.sha256(f.read_bytes()).hexdigest()[:10]}">')
(out/'index.html').write_text(h,'utf8')
for n in('app.js','sw.js','app.webmanifest','icon-192.png','icon-512.png','icon-mic.png'):shutil.copyfile(here/n,out/n)
# every file the cards name has to be there
raw=(out/'topics.json').read_text('utf8')+(out/'ct.json').read_text('utf8')
import re
need=set(re.findall(r'"i":"((?:img|snd)/[\w.-]+)"',raw));miss=sorted(x for x in need if not (out/x).is_file())
F={str(f.relative_to(out)).replace('\\','/'):hashlib.sha256(f.read_bytes()).hexdigest()[:16] for f in sorted(out.rglob('*')) if f.is_file() and f.suffix in DATA|{'.webmanifest'} and f.name not in('files.json','sw.js') and not {'.git','app'}&set(f.relative_to(out).parts)}
(out/'files.json').write_text(json.dumps({'v':hashlib.sha256(json.dumps(F).encode()).hexdigest()[:12],'files':F},separators=(',',':')),'utf8')
(out/'.nojekyll').touch();(out/'robots.txt').write_text('User-agent: *\nDisallow: /\n')
print(len([c for c in t if c.get('t')]),'card lines,',len(F),'files,',sum((out/f).stat().st_size for f in F)//2**20,'MB; missing:',len(miss),miss[:5])
if miss and '--partial' not in sys.argv:sys.exit(1)
