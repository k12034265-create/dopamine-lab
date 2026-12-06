import os, subprocess
from playwright.sync_api import sync_playwright
H=os.path.abspath('s26.html')
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+H); pg.wait_for_timeout(800)
    total=pg.evaluate('window.TOTAL'); n=int(total*30)
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','v.mp4'],stdin=subprocess.PIPE)
    for k in range(n):
        pg.evaluate(f'FRAME({k/30})'); ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
    ff.stdin.close(); ff.wait(); b.close()
print('frames',n,total)
