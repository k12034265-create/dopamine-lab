import sys,os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+os.path.abspath('s24.html')); pg.wait_for_timeout(600)
    for t in sys.argv[1:]:
        pg.evaluate(f'FRAME({t})'); pg.screenshot(path=f'f_{t}.jpg',type='jpeg',quality=80)
