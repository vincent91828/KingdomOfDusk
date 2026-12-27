import os, sys, json
sys.dont_write_bytecode=True
from checkpoint import root, snapshot, default_folder
os.chdir(root)
snapshot(default_folder())
from pathlib import Path
from base64 import b64encode
p=Path('src')
js='\n'.join((p/(x+'.js')).read_text(encoding='utf-8') for x in ['world','smith','clash','frontier','inquiry','ripples','people','postisle','hush','stillwater','fauna','grove','mill','wharf','watchroad','north','highlands','outlands','relics','peril','laundry','hoards','letters','art','perilArt','laundryArt','relicArt','borderArt','faunaArt','core','dialogs','workshop','horizon','actors','motion','travel','dusk','fieldArt','hushArt','stillwaterArt','peopleArt','lookout','wharfArt','watchroadArt','northArt','highlandsArt','outlandsArt','seasonArt','hillsArt','cliffsArt','hoardsArt','battle','foley','soundtrack','ghost','game'])
bank={f.stem:b64encode(f.read_bytes()).decode('ascii') for f in sorted((p/'audio').iterdir()) if f.suffix in {'.mp3','.pcm'}}
assert len(bank)==25 and js.count('/*BANK*/{}')==1
js=js.replace('/*BANK*/{}',json.dumps(bank,separators=(',',':')))
css=(p/'style.css').read_text(encoding='utf-8').replace('@@ART@@',b64encode((p/'dusk.png').read_bytes()).decode())
out=(p/'base.html').read_text(encoding='utf-8').replace('/*CSS*/',css).replace('//SCRIPT',js)
target=Path('dist/index.html')
temporary=target.with_suffix('.html.tmp')
temporary.write_text(out,encoding='utf-8',newline='\n')
temporary.replace(target)
