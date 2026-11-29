# 全クリップを30fps・正しいコマ数にそろえて連結し、音を付ける
set -e; EP=/home/claude/dopamine-lab/sekai/episodes/20_nisa; W=$EP/work; mkdir -p $W/n20
python3 - <<'P'
import json,os,subprocess
tl=json.load(open('/home/claude/dopamine-lab/sekai/r20/src/tl.json'))
W='/home/claude/dopamine-lab/sekai/episodes/20_nisa/work'
L=[]
for x in tl:
    i=x['i'];src=None
    for d in ['/home/claude/c20','/mnt/user-data/uploads/Downloads/c20']:
        p=f'{d}/c{i:02d}.mp4'
        if os.path.exists(p):src=p;break
    o=f'{W}/n20/c{i:02d}.mp4'
    if src is None: print('MISSING',i);continue
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(src):
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',src,'-vf','fps=30,tpad=stop_mode=clone:stop_duration=1','-frames:v',str(x['frames']),'-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-r','30',o],check=True)
    L.append(f"file '{o}'")
open(f'{W}/n20/list.txt','w').write('\n'.join(L))
P
cd $W && ffmpeg -loglevel error -y -f concat -safe 0 -i n20/list.txt -c copy video20.mp4
