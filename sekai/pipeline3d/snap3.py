# 全シーンを 15%・45%・85% の3枚ずつ撮ってシートにする： EP=... SCENES=... python3 snap3.py [ids]
import sys, asyncio, os, threading, http.server, functools
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pipeline'))
from playwright.async_api import async_playwright
from common import W, EP
from timeline import build
from PIL import Image
TL = build(); ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); PORT = int(os.environ.get('PORT', '8821'))
OUT = f'{W}/snaps'; os.makedirs(OUT, exist_ok=True)
def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT); h.log_message = lambda *a: None
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h).serve_forever()
def subat(sc, t):
    for a, b, x in sc['subs']:
        if a <= t < b + 0.15: return x
async def main(ids):
    threading.Thread(target=serve, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=(['--no-sandbox'] if os.environ.get('CHROME') else []) + ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'], **({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}))
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); pg.on('pageerror', lambda e: print('PAGEERROR', e, flush=True))
        await pg.goto(f'http://127.0.0.1:{PORT}/pipeline3d/page.html?scenes={os.environ["SCENES"]}'); await pg.wait_for_function('window.READY===true', timeout=120000)
        for i in ids:
            sc = TL[i]; ims = []
            for f in (.15, .45, .85):
                t = sc['dur'] * f
                await pg.evaluate('([i,t,d,s,f])=>FRAME(i,t,d,s,f)', [i, t, sc['dur'], subat(sc, t), int(t * 30)])
                fn = f'{OUT}/s{i:02d}_{int(f*100)}.jpg'; await pg.screenshot(path=fn, type='jpeg', quality=80); ims.append(Image.open(fn).resize((640, 360)))
            sh = Image.new('RGB', (1920, 360)); [sh.paste(im, (k * 640, 0)) for k, im in enumerate(ims)]; sh.save(f'{OUT}/sheet_{i:02d}.jpg', quality=82)
        await b.close()
ids = [int(x) for x in sys.argv[1].split(',')] if len(sys.argv) > 1 else range(len(TL))
asyncio.run(main(list(ids)))
