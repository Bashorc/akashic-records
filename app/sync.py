"""Brings new versions of the compendium into this repository.
Usage: python3 app/sync.py VERSION path=SHA256 [path=SHA256 ...]
VERSION is the artifact's version. Each path is a file that was just downloaded with read_file, with the sha256 that read_file gave.
Always name the six text files; pictures, sounds and drawings only when they are new or changed. The script finds the
downloads under /tmp/claude-tool-results by checksum, rebuilds the site and names any file that is still missing."""
import sys,hashlib,pathlib,shutil,subprocess,tempfile
root=pathlib.Path(__file__).resolve().parent.parent;version=sys.argv[1];want=dict(a.rsplit('=',1) for a in sys.argv[2:])
TEXT={'index.html','med.js','topics.json','ct.json','notes.json','en.json'}
if TEXT-want.keys():sys.exit('Name these files too: '+', '.join(sorted(TEXT-want.keys())))
for p in want:
    if p not in TEXT and (p.split('/')[0] not in('img','snd','svg') or p.count('/')!=1 or '..' in p):sys.exit('Unexpected path: '+p)
blobs={hashlib.sha256(f.read_bytes()).hexdigest():f for f in pathlib.Path('/tmp/claude-tool-results').rglob('*') if f.is_file()}
lost=[p for p,h in want.items() if h not in blobs]
if lost:sys.exit('No download with this checksum: '+', '.join(lost))
with tempfile.TemporaryDirectory() as d:
    src=pathlib.Path(d)
    for p,h in want.items():(src/p).parent.mkdir(exist_ok=True);shutil.copyfile(blobs[h],src/p)
    r=subprocess.run([sys.executable,str(root/'app/build.py'),d,str(root)])
if r.returncode:sys.exit('Not finished: download the missing files named above, then run this again with them.')
(root/'app/version.txt').write_text(version+'\n');print('Built version',version)
