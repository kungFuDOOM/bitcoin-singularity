#!/usr/bin/env python3
"""Renders the score through headless Chrome (OfflineAudioContext) to WAV and MP3.

Starts its own Vite dev server. Usage: python3 tools/render_music.py [--out DIR] [name ...]
Needs playwright, numpy, ffmpeg and Chrome.
"""
import argparse, asyncio, base64, json, socket, subprocess, time
from pathlib import Path

import numpy as np
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
DELIVER = ['01-title', '02-wave1', '03-mid-waves', '04-late-waves', '05-core', '06-win-sting', '07-lose-sting', '07b-death-sting', 'buildup-preview']
ANALYSIS = ['loop-title', 'loop-core', 'level-2', 'level-3', 'level-4', 'level-5'] + [f'stem-core-{s}' for s in ('drums', 'strings', 'brass', 'choir', 'fx')]


def free_port():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]


def encode(pcm, rate, path, codec):
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '2', '-i', 'pipe:0', *codec, str(path)], input=pcm, check=True)


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=str(ROOT.parent / 'bitcoin-singularity-shots' / 'music'))
    ap.add_argument('names', nargs='*')
    args = ap.parse_args()
    out = Path(args.out)
    work = out / 'analysis'
    work.mkdir(parents=True, exist_ok=True)
    port = free_port()
    server = subprocess.Popen(['node', str(ROOT / 'node_modules/vite/bin/vite.js'), '--port', str(port), '--strictPort', '--host', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL)
    try:
        for _ in range(100):
            try:
                socket.create_connection(('127.0.0.1', port), 0.2).close()
                break
            except OSError:
                time.sleep(0.2)
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
            page = await browser.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
            await page.goto(f'http://127.0.0.1:{port}/tools/render-music.html')
            await page.wait_for_function('window.ready')
            for name in args.names or DELIVER + ANALYSIS:
                r = await page.evaluate('n => window.render(n)', name)
                pcm = base64.b64decode(r['pcm'])
                encode(pcm, r['rate'], work / f'{name}.wav', ['-c:a', 'pcm_f32le'])
                if name in DELIVER:
                    encode(pcm, r['rate'], out / f'{name}.mp3', ['-c:a', 'libmp3lame', '-b:a', '192k'])
                a = np.frombuffer(pcm, np.float32)
                print(f"{name:18s} peak {np.abs(a).max():.3f} rms {20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-12):6.1f} dB  render {r['ms']} ms  {json.dumps(r['stats'])}", flush=True)
            if not args.names:
                for tag, flags in (('mix-music', [True, False]), ('mix-sfx', [False, True]), ('mix-both', [True, True])):
                    r = await page.evaluate('f => window.mixCheck(...f)', flags)
                    encode(base64.b64decode(r['pcm']), r['rate'], work / f'{tag}.wav', ['-c:a', 'pcm_f32le'])
            await browser.close()
            print('page errors:', errors or 'none')
    finally:
        server.terminate()


asyncio.run(main())
