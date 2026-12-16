"""Maakt alle PDF's van de Reflectiekast opnieuw, voor de coachsite én voor de leerlingsite.

De vragen staan op één plek: reflectiekast/reflecties.js. Dit script maakt daaruit:
  reflectiekast/pdf/reflectiekast-*.pdf      voor coaches (met coachkaarten)
  reflectiekast/papier/reflecteren-*.pdf     voor leerlingen (zonder coachkaarten);
                                             de leerlingsite linkt hiernaar

Gebruik (vanuit de map van de repository):
  python3 tools/maak-pdfs.py
Op GitHub draait het vanzelf (zie .github/workflows/pdfs.yml) als reflecties.js verandert.
Zonder internet: zet FONTS_DIR naar een map met lexend-latin-{400,600,700}-normal.woff2.
"""
import asyncio, functools, http.server, os, shutil, socketserver, sys, threading
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
KAST = ROOT / 'reflectiekast'
LEERLINGNAAM = {'f-half': 'halfjaar', 'f-ouder': 'oudergesprek'}  # namen op de leerlingsite


def server():
    class Stil(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Stil, directory=str(ROOT))
    s = socketserver.TCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


async def main():
    srv = server()
    base = f'http://127.0.0.1:{srv.server_address[1]}/reflectiekast/'
    fonts = os.environ.get('FONTS_DIR')
    chrome = shutil.which('google-chrome')
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=chrome, args=['--no-sandbox']) if chrome else await p.chromium.launch()
        pg = await b.new_page()

        async def route(r):
            u = r.request.url
            if fonts and 'fonts.googleapis.com' in u:
                css = ''.join(f"@font-face{{font-family:Lexend;font-weight:{w};src:url(/__fonts/lexend-latin-{w}-normal.woff2)}}" for w in (300, 400, 600, 700))
                await r.fulfill(body=css.replace('-300-', '-400-'), content_type='text/css')
            elif fonts and '/__fonts/' in u:
                await r.fulfill(path=str(Path(fonts) / u.split('/__fonts/')[1]), content_type='font/woff2')
            else:
                await r.continue_()
        if fonts:
            await pg.route('**/*', route)

        await pg.goto(base)
        laden = await pg.evaluate("window.RK_LADEN")

        async def pdf(query, uit):
            await pg.goto(base + '?' + query)
            await pg.wait_for_selector('body[data-ready]', state='attached', timeout=60000)
            await pg.evaluate("document.fonts.ready")
            uit.parent.mkdir(parents=True, exist_ok=True)
            await pg.pdf(path=str(uit), prefer_css_page_size=True, print_background=True)
            print('gemaakt:', uit.relative_to(ROOT))

        for lid, naam, formulier in laden:
            await pdf(f'print={lid}', KAST / 'pdf' / f'reflectiekast-{naam}.pdf')
            if formulier:
                kort = LEERLINGNAAM.get(lid, lid[2:])
                await pdf(f'print={lid}&coach=0', KAST / 'papier' / f'reflecteren-{kort}.pdf')
        await pdf('print=alles', KAST / 'pdf' / 'reflectiekast-compleet.pdf')
        await pdf('print=formulieren', KAST / 'pdf' / 'reflectiekast-formulieren-compleet.pdf')
        await pdf('print=formulieren&coach=0', KAST / 'papier' / 'reflecteren-alles.pdf')
        await b.close()
    srv.shutdown()


if __name__ == '__main__':
    asyncio.run(main())
