#!/usr/bin/env python3
"""Behaviour checks for the score in the built game: gesture start, transitions, pause, mute,
tab hiding, stings, touch and controller. Run `npm run build` first. Needs playwright and Chrome.
"""
import asyncio, socket, subprocess, sys, time
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
failures = []


def check(name, ok, detail=''):
    print(('PASS ' if ok else 'FAIL ') + name + (f'  [{detail}]' if detail else ''), flush=True)
    if not ok:
        failures.append(name)


M = "() => window.__game.music"
HIDE = """(hidden) => { Object.defineProperty(document, 'hidden', { value: hidden, configurable: true });
  document.dispatchEvent(new Event('visibilitychange')); }"""
FAKE_PAD = """() => { const b = () => ({ pressed: false, value: 0 });
  window.__pad = { index: 0, connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, b) };
  navigator.getGamepads = () => [window.__pad]; }"""


async def main():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        port = s.getsockname()[1]
    # a plain static server: Vite allows only one preview process per project
    server = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1', '--directory', str(ROOT / 'dist')],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    base = f'http://127.0.0.1:{port}/'
    try:
        time.sleep(1.5)
        async with async_playwright() as p:
            # default autoplay policy, so "needs a gesture" is really tested
            browser = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
            errors = []

            async def open_page(query='', **ctx):
                context = await browser.new_context(viewport={'width': 844, 'height': 390}, **ctx)
                page = await context.new_page()
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
                await page.goto(base + query)
                await page.wait_for_function('window.__game', timeout=90000)
                return page

            async def until(page, expr, timeout=30000):
                try:
                    await page.wait_for_function(f'() => {{ const m = window.__game.music; return {expr}; }}', timeout=timeout, polling=100)
                    return True
                except Exception:
                    print('   state:', {k: v for k, v in (await page.evaluate(M)).items() if k != 'raw'} if True else '')
                    return False

            async def state(page):
                return await page.evaluate("() => { const { raw, ...m } = window.__game.music; return m; }")

            page = await open_page()
            await page.wait_for_timeout(600)
            s = await state(page)
            check('no AudioContext before a gesture', s['ctx']['state'] == 'none', s['ctx']['state'])
            await page.keyboard.press('Shift')
            check('keydown on title starts the title theme', await until(page, "m.ctx.state === 'running' && m.ready && m.level === 0 && m.stats.notes > 5"))
            s = await state(page)
            check('music bus is conservative', abs(s['busGain'] - 0.25) < 0.01, s['busGain'])

            await page.keyboard.press('Enter')
            check('deploy moves to wave music, calm for the countdown', await until(page, "m.level === 1 && m.calm"))
            await page.evaluate('window.__game.godMode(true)')
            # software GL runs far below real time, so step the simulation directly
            await page.evaluate('window.__game.tick(0.05, 30)')
            s = await state(page)
            check('countdown starts a riser into wave 1', s['riser'] and s['stats']['risers'] >= 1, s['stats'])
            await page.evaluate('window.__game.tick(0.05, 60)')
            check('wave 1 drops with an impact', await until(page, "m.level === 1 && !m.calm && m.stats.drops >= 1"))
            # two waves share a music level; wave 11 is the core phase
            for n, level in ((3, 2), (5, 3), (7, 4), (9, 5), (11, 6)):
                await page.evaluate(f'window.__game.skipToWave({n})')
                check(f'wave {n} reaches level {level}', await until(page, f'm.level === {level} && !m.pending'))

            await page.evaluate('window.__game.skipToWave(5)')
            await until(page, 'm.level === 3 && !m.pending')
            await page.evaluate("(() => { const G = window.__game.raw; G.queue = []; G.enemies.length = 0; window.__game.tick(0.05, 1); })()")
            check('clearing a wave keeps the level and calms the drums', await until(page, 'm.level === 3 && m.calm'))

            await page.keyboard.press('KeyP')
            await page.wait_for_timeout(900)
            s = await state(page)
            check('pause ducks to 25% behind a lowpass with the context running', s['paused'] and s['ctx']['state'] == 'running' and abs(s['pauseGain'] - 0.25) < 0.03 and s['lowpass'] < 700,
                  (s['pauseGain'], s['lowpass'], s['ctx']['state']))
            check('pause silences effects', await page.evaluate('window.__game.raw.audio.master.gain.value === 0'))
            steps = s['stats']['steps']
            await page.wait_for_timeout(700)
            check('music keeps playing while paused', (await state(page))['stats']['steps'] > steps)
            await page.keyboard.press('KeyP')
            await page.wait_for_timeout(1200)
            s = await state(page)
            check('unpause restores level without restarting', not s['paused'] and s['pauseGain'] > 0.97 and s['lowpass'] > 15000 and s['level'] == 3 and s['stats']['steps'] > steps, (s['pauseGain'], s['lowpass']))
            check('unpause restores effects', await page.evaluate('Math.abs(window.__game.raw.audio.master.gain.value - 0.6) < 0.01'))

            await page.keyboard.press('KeyM')
            await page.wait_for_timeout(400)
            s = await state(page)
            steps = s['stats']['steps']
            await page.wait_for_timeout(600)
            check('mute zeroes the music and idles the scheduler', s['muted'] and s['muteGain'] < 0.001 and (await state(page))['stats']['steps'] == steps, s['muteGain'])
            await page.evaluate('window.__game.skipToWave(7)')
            await page.keyboard.press('KeyM')
            await page.wait_for_timeout(500)
            s = await state(page)
            check('unmute returns, at the wave reached while muted', not s['muted'] and s['muteGain'] > 0.99 and s['level'] == 4 and s['stats']['steps'] > steps, (s['muteGain'], s['level']))

            await page.evaluate("window.__game.raw.audio.play('explosion', null, 1)")
            await page.wait_for_timeout(80)
            dip = (await state(page))['duckGain']
            await page.wait_for_timeout(1500)
            check('explosions duck the music, which recovers', dip < 0.8 and (await state(page))['duckGain'] > 0.97, dip)

            await page.evaluate(HIDE, True)
            await page.wait_for_timeout(500)
            s = await state(page)
            check('hidden tab pauses the game and suspends audio', s['ctx']['state'] == 'suspended', s['ctx']['state'])
            await page.evaluate(HIDE, False)
            check('returning resumes audio', await until(page, "m.ctx.state === 'running'"))
            if await page.evaluate("window.__game.state === 'paused'"):
                await page.keyboard.press('KeyP')

            await page.evaluate("(() => { const g = window.__game; g.skipToWave(11); g.godMode(false); g.raw.hurtPlayer(9999, g.player.pos.clone()); })()")
            check('death plays the lose sting', await until(page, "m.sting === 'death'"))
            await page.evaluate('window.__game.tick(0.05, 60)')
            await page.evaluate("document.getElementById('restart').click()")
            check('restart after a loss brings the wave music back', await until(page, 'm.sting === null && m.level === 1'))
            await page.evaluate('window.__game.skipToWave(2); window.__game.setDecryption(99.99); window.__game.tick(0.05, 4)')
            check('decryption at 100% plays the cracked sting', await until(page, "m.sting === 'cracked'"))
            await page.evaluate('window.__game.tick(0.05, 80)')
            await page.evaluate("document.getElementById('restart').click()")
            await page.evaluate("(() => { const g = window.__game, G = g.raw; g.skipToWave(11); G.core.shielded = false; G.damageCore(1e9, G.core.aimPoint.clone(), g.player); })()")
            check('destroying the core plays the win sting', await until(page, "m.sting === 'win'"))
            await page.evaluate('window.__game.tick(0.05, 90)')
            await page.evaluate("document.getElementById('restart').click()")
            await page.keyboard.press('KeyP')
            await page.evaluate("document.getElementById('quit').click()")
            check('abandoning returns to the title theme', await until(page, "m.level === 0 && !m.paused && !m.pending && m.sting === null"))
            await page.context.close()

            page = await open_page('?autostart=1')
            await page.wait_for_timeout(500)
            check('autostart stays silent until a gesture', (await state(page))['ctx']['state'] == 'none')
            await page.mouse.click(400, 200)
            check('first click then starts the wave music', await until(page, "m.ctx.state === 'running' && m.ready && m.level >= 1"))
            await page.context.close()

            page = await open_page('?touch=1', has_touch=True, is_mobile=True)
            await page.touchscreen.tap(420, 330)
            check('a tap starts audio and deploys', await until(page, "m.ctx.state === 'running' && m.ready && m.level === 1"))
            await page.locator('#touch .mute').tap()
            await page.wait_for_timeout(400)
            s = await state(page)
            check('touch mute button mutes the music', s['muted'] and s['muteGain'] < 0.001)
            await page.context.close()

            page = await open_page()
            await page.evaluate(FAKE_PAD)
            await page.wait_for_timeout(500)
            press = "async (i) => { const b = window.__pad.buttons[i]; b.pressed = true; b.value = 1; window.__game.tick(0.016, 1); b.pressed = false; b.value = 0; window.__game.tick(0.016, 1); }"
            await page.evaluate(press, 3)
            await page.wait_for_timeout(500)
            s = await state(page)
            # headless Chrome may refuse to start audio from a synthetic pad; the context must at least be requested
            check('controller button creates the audio context', s['ctx']['state'] != 'none', s['ctx']['state'])
            await page.mouse.move(10, 10)
            await page.evaluate(press, 0)
            await page.evaluate(press, 8)
            check('controller View mutes the music', (await state(page))['muted'])
            await page.context.close()

            check('no console errors', not errors, errors[:5])
            await browser.close()
    finally:
        server.terminate()
    print(f'{len(failures)} failure(s)')
    sys.exit(1 if failures else 0)


asyncio.run(main())
