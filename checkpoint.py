"""Snapshot a Sites source tree outside the checkout, without Git or credentials."""
from pathlib import Path
import hashlib, tempfile, os, time, zipfile, json, argparse
root=Path(__file__).resolve().parent
def default_folder():
    return Path(os.environ.get('DUSK_BACKUP_DIR') or Path.home()/'.dusk-checkpoints').expanduser()

def tracked():
    files=[*root.glob('*.py'),*root.glob('*.cjs'),*root.glob('*.md'),*root.glob('.openai/hosting.json'),root/'dist/classic/index.html']
    return sorted([*files,*(p for p in (root/'src').rglob('*') if p.is_file())])
def digest(b): return hashlib.sha256(b).hexdigest()
def snapshot(dest):
    dest.mkdir(parents=True,exist_ok=True)
    files={p.relative_to(root).as_posix():p.read_bytes() for p in tracked()}
    manifest=json.dumps({n:digest(b) for n,b in files.items()},sort_keys=True).encode()
    tag=digest(manifest)[:16]
    for old in sorted(dest.glob('*-'+tag+'.zip'),reverse=True):
        try:
            with zipfile.ZipFile(old) as z:
                if z.read('SHA256.json')==manifest:
                    verify(z)
                    return old
        except (ValueError, KeyError, OSError, zipfile.BadZipFile, EOFError):
            continue
    path=dest/(time.strftime('%Y%m%d-%H%M%S')+'-'+tag+'.zip')
    with tempfile.NamedTemporaryFile(dir=dest,delete=False) as f:
        with zipfile.ZipFile(f,'w',zipfile.ZIP_DEFLATED) as z:
            z.writestr('SHA256.json',manifest)
            for n,b in files.items():z.writestr(n,b)
        f.flush();os.fsync(f.fileno())
    with zipfile.ZipFile(f.name) as z: verify(z)
    os.replace(f.name,path)
    print(path,flush=True)
    return path
def verify(z):
    hashes=json.loads(z.read('SHA256.json'))
    for n,h in hashes.items():
        if n.startswith('/') or '..' in Path(n).parts or digest(z.read(n))!=h:raise ValueError(n)
    return hashes
def restore(src,dest):
    with zipfile.ZipFile(src) as z:
        hashes=verify(z)
        dest.mkdir(parents=True,exist_ok=False)
        for n in hashes:z.extract(n,dest)
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('folder',type=Path,nargs='?',default=default_folder())
    parser.add_argument('--restore',type=Path)
    parser.add_argument('--watch',action='store_true')
    args=parser.parse_args()
    if args.restore:restore(args.restore,args.folder)
    else:
        prev=None
        while True:
            stamp=[(p,p.stat().st_mtime_ns) for p in tracked()]
            if stamp!=prev:snapshot(args.folder);prev=stamp
            if not args.watch:break
            time.sleep(3)
