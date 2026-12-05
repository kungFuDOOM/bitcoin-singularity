"""
Social clips: vertical (9:16) and square (1:1) cuts of the trailers, with a title band and an
end slate. Uses the clean frames a full make_trailer.cjs render leaves in its work folder
(../bitcoin-singularity-<cut>/sequence) and the audio of the finished trailer.

    python3 tools/trailer/social/build.py            # every clip in clips.json, both formats
    python3 tools/trailer/social/build.py 02-warden-boss
"""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '../../..'))
T = os.path.join(ROOT, 'trailer'); OUT = os.path.join(T, 'social')
work = lambda cut: os.environ.get(f'WORK_{cut.upper()}', os.path.join(ROOT, '..', f'bitcoin-singularity-{cut}'))
clips = json.load(open(os.path.join(HERE, 'clips.json')))
if len(sys.argv) > 1: clips = [c for c in clips if c['id'] in sys.argv[1:]]
os.makedirs(OUT, exist_ok=True)
cards = tempfile.mkdtemp()
subprocess.run(['node', os.path.join(HERE, 'cards.cjs'), cards], check=True, cwd=ROOT)

def loudness(f):
    out = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float([l for l in out.splitlines() if 'I:' in l][-1].split()[1])

def build(c, fmt):
    f0, f1 = round(c['t0'] * 30), round(c['t1'] * 30); dur = (f1 - f0) / 30; slate, xf = 2.6, 0.35; total = dur + slate - xf
    if fmt == 'vertical': vf, W, H, rate = 'crop=810:1080:595:0,scale=1080:1440:flags=lanczos,unsharp=5:5:0.4,pad=1080:1920:0:480', 1080, 1920, '10M'
    else: vf, W, H, rate = 'crop=1496:1080:212:0,scale=1080:780:flags=lanczos,pad=1080:1080:0:300', 1080, 1080, '7M'
    fc = (f'[0]{vf},setsar=1[f];[f][2]overlay,fps=30,format=yuv420p,fade=in:0:6[m];'
          f'[3]scale={W}:{H},setsar=1,fps=30,format=yuv420p[e];[m][e]xfade=transition=fade:duration={xf}:offset={dur - xf:.3f}[v];'
          f'[1:a]atrim=0:{total:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.12,afade=t=out:st={total - 1.4:.3f}:d=1.4[a]')
    tmp, out = os.path.join(cards, f'{c["id"]}-{fmt}.mp4'), os.path.join(OUT, f'bvs-{c["id"]}-{fmt}.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', '30', '-start_number', str(f0), '-i', os.path.join(work(c['cut']), 'sequence', '%05d.jpg'),
                    '-ss', f'{c["t0"]:.3f}', '-i', os.path.join(T, c['mp4']), '-i', os.path.join(cards, f'{fmt}-{c["id"]}.png'),
                    '-loop', '1', '-framerate', '30', '-t', str(slate), '-i', os.path.join(cards, f'{fmt}-slate.png'),
                    '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-frames:v', str(round(total * 30)),
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', rate, '-bufsize', '16M', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
                    '-c:a', 'aac', '-b:a', '192k', tmp], check=True)
    # every clip plays at the same level, about -14 LUFS
    gain = -14 - loudness(tmp)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-c:v', 'copy', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.84:level=false',
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
    print('wrote', out)

with ThreadPoolExecutor(4) as pool:
    list(pool.map(lambda a: build(*a), [(c, f) for c in clips for f in ('vertical', 'square')]))
