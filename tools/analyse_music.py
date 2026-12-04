#!/usr/bin/env python3
"""Measures the rendered score: loudness, peaks, spectrum balance, clicks, mix against effects.

Usage: python3 tools/analyse_music.py [DIR]   (DIR holds the MP3s and analysis/*.wav)
Writes spectrogram PNGs into DIR and analysis/report.json.
"""
import json, re, subprocess, sys
from pathlib import Path

import numpy as np

OUT = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parents[2] / 'bitcoin-singularity-shots' / 'music')
WORK = OUT / 'analysis'
BANDS = [('sub 20-60', 20, 60), ('bass 60-200', 60, 200), ('lowmid 200-600', 200, 600), ('mid 600-2k', 600, 2000), ('presence 2-6k', 2000, 6000), ('air 6-16k', 6000, 16000)]


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', '44100', 'pipe:1'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def part(a, t0, t1):
    return a[int(t0 * 44100):int(t1 * 44100)]


def ebur(path, extra=''):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', extra + 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    tail = log[log.rindex('Summary:'):]
    get = lambda key: float(re.search(key + r':\s+(-?[\d.]+|-?inf)', tail).group(1))
    return {'lufs': get('I'), 'lra': get('LRA'), 'true_peak': get('Peak')}


def db(x):
    return round(float(20 * np.log10(x + 1e-12)), 1)


def rms(x):
    return db(np.sqrt((x ** 2).mean()))


def spectrum(a):
    p = np.abs(np.fft.rfft(a.mean(axis=1))) ** 2
    f = np.fft.rfftfreq(len(a), 1 / 44100)
    total = p[(f >= 20) & (f < 16000)].sum()
    return {name: round(float(100 * p[(f >= lo) & (f < hi)].sum() / total), 1) for name, lo, hi in BANDS}


def clicks(a):
    """Isolated sample steps far larger than anything around them (drum hits are dense, so don't count)."""
    d = np.abs(np.diff(a, axis=0)).max(axis=1)
    found = []
    for i in np.flatnonzero(d > 0.1):
        around = np.concatenate([d[max(0, i - 400):max(0, i - 3)], d[i + 4:i + 400]])
        if len(around) and d[i] > 6 * np.percentile(around, 99):
            found.append(round(float(i) / 44100, 3))
    return found[:20]


report = {}
files = sorted(OUT.glob('*.mp3')) + [WORK / f'{n}.wav' for n in ('level-2', 'level-3', 'level-4', 'level-5', 'loop-title', 'loop-core')]
for path in files:
    a = load(path)
    raw = load(WORK / f'{path.stem}.wav') if path.suffix == '.mp3' else a
    mid, side = a.sum(axis=1) / 2, (a[:, 0] - a[:, 1]) / 2
    report[path.stem] = {
        'seconds': round(len(a) / 44100, 1), **ebur(path),
        'sample_peak_db': db(np.abs(raw).max()), 'clipped_samples': int((np.abs(raw) >= 0.999).sum()),
        'rms_db': rms(a), 'crest_db': round(db(np.abs(a).max()) - rms(a), 1),
        'side_vs_mid_db': round(rms(side) - rms(mid), 1), 'bands_pct': spectrum(a),
        'rms_3s_db': [rms(part(a, t, t + 3)) for t in range(0, int(len(a) / 44100) - 2, 3)], 'clicks_s': clicks(raw),
    }
    if path.suffix == '.mp3':
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(path), '-lavfi', 'showspectrumpic=s=1400x600:legend=1:fscale=log:color=magma:drange=90', str(OUT / f'spectrogram-{path.stem}.png')], check=True)

# loop seams: the first bar line of the second pass (grid starts at 0.08 s)
for name, level, seam in (('loop-title', 'title', 0.08 + 8 * 3.0), ('loop-core', 'core', 0.08 + 16 * 2.0)):
    a = load(WORK / f'{name}.wav')
    step = np.abs(np.diff(a, axis=0)).max(axis=1)
    i = int(seam * 44100)
    report[f'seam-{level}'] = {
        'at_s': seam, 'max_step_within_10ms': round(float(step[i - 441:i + 441].max()), 4), 'max_step_whole_file': round(float(step.max()), 4),
        'rms_half_second_before_db': rms(part(a, seam - 0.5, seam)), 'rms_half_second_after_db': rms(part(a, seam, seam + 0.5)),
        'quietest_100ms_after_first_bar_db': min(rms(part(a, t / 10, t / 10 + 0.1)) for t in range(40, int(len(a) / 4410) - 2)),
    }

if (WORK / 'mix-sfx.wav').exists():
    m, s, b = (load(WORK / f'mix-{k}.wav') for k in ('music', 'sfx', 'both'))
    report['game-mix'] = {
        'burst_window': {'music_rms_db': rms(part(m, 4, 6)), 'rifle_rms_db': rms(part(s, 4, 6)), 'both_rms_db': rms(part(b, 4, 6))},
        'quiet_window': {'music_rms_db': rms(part(m, 10.2, 11.8))},
        'peaks_db': {'music': db(np.abs(m).max()), 'sfx': db(np.abs(s).max()), 'both': db(np.abs(b).max())},
        'lufs': {k: ebur(WORK / f'mix-{k}.wav')['lufs'] for k in ('music', 'sfx', 'both')},
        'explosion_duck': {'music_before_db': rms(part(m, 6.4, 6.98)), 'music_during_db': rms(part(m, 7.03, 7.3))},
    }
for path in sorted(WORK.glob('stem-*.wav')):
    a = load(path)
    report[path.stem] = {'lufs': ebur(path)['lufs'], 'rms_db': rms(a), 'bands_pct': spectrum(a)}

(WORK / 'report.json').write_text(json.dumps(report, indent=1))
for k, v in report.items():
    print(k, json.dumps(v))
