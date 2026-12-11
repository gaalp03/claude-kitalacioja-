#!/usr/bin/env python3
"""Builds assets/audio/ from the downloaded source recordings.

Every sound in the game is a real recording (see CREDITS.md for sources and licences).
This script documents exactly how each file was cut, looped, filtered and levelled.

Usage: python3 tools/make_audio.py <raw-dir>
  <raw-dir> must contain:
    fs/fs<ID>.<ext>                                   Freesound CC0 previews (IDs below)
    meta/corpora/oculus-audio-pack/ogg/*.ogg          Oculus Audio Pack 01 (CC BY 4.0)
    Boyquotes_kenney-impact-sounds-for-godot/...      Kenney Impact Sounds (CC0)
    Calinou_kenney-interface-sounds/...               Kenney Interface Sounds (CC0)
    wyzowl_sfx-kit/sounds/...                         Wyzowl SFX Kit (CC0)
    music/freepd.com/*.mp3                            FreePD music (CC0)
Needs ffmpeg and numpy.
"""
import glob
import os
import subprocess
import sys
import wave

import numpy as np

RAW = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'raw')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'audio')
os.makedirs(OUT, exist_ok=True)


def src(name):
    if name.startswith('fs:'):
        hits = glob.glob(os.path.join(RAW, 'fs', 'fs' + name[3:] + '.*'))
        hits = [h for h in hits if not h.endswith('.tsv')]
        return hits[0]
    if name.startswith('oculus:'):
        return os.path.join(RAW, 'meta/corpora/oculus-audio-pack/ogg', name[7:] + '.ogg')
    if name.startswith('kimpact:'):
        return glob.glob(os.path.join(RAW, 'Boyquotes_kenney-impact-sounds-for-godot/addons/*', name[8:] + '.ogg'))[0]
    if name.startswith('kui:'):
        return glob.glob(os.path.join(RAW, 'Calinou_kenney-interface-sounds/addons/*', name[4:] + '.wav'))[0]
    if name.startswith('wyz:'):
        return glob.glob(os.path.join(RAW, 'wyzowl_sfx-kit/sounds/**', name[4:] + '.wav'), recursive=True)[0]
    if name.startswith('music:'):
        return os.path.join(RAW, 'music/freepd.com', name[6:] + '.mp3')
    raise ValueError(name)


def load(name, ss=0.0, t=None, sr=22050, af=None, rate=1.0):
    """Decode to mono float32. rate != 1 re-pitches (plays faster/slower)."""
    filters = []
    if rate != 1.0:
        filters.append(f'asetrate={int(44100 * rate)},aresample=44100')
    if af:
        filters.append(af)
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(ss)] + (['-t', str(t * rate)] if t else []) + ['-i', src(name), '-ac', '1', '-ar', '44100']
    if filters:
        cmd += ['-af', ','.join(filters)]
    cmd += ['-ar', str(sr), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).copy()
    return x


def fades(x, sr, fin=0.005, fout=0.05):
    n_in, n_out = min(int(fin * sr), len(x) // 4), min(int(fout * sr), len(x) // 3)
    if n_in > 0:
        x[:n_in] *= np.linspace(0, 1, n_in)
    if n_out > 0:
        x[-n_out:] *= np.linspace(1, 0, n_out) ** 1.5
    return x


def loopify(x, sr, xfade=0.25):
    """Equal-power crossfade of the tail into the head so the clip loops seamlessly."""
    n = int(xfade * sr)
    body = x[:-n].copy()
    tail = x[-n:]
    t = np.linspace(0, np.pi / 2, n)
    body[:n] = body[:n] * np.sin(t) + tail * np.cos(t)
    return body


def level(x, rms_db=None, peak_db=-1.0):
    if rms_db is not None:
        rms = np.sqrt(np.mean(x ** 2)) + 1e-9
        x = x * (10 ** (rms_db / 20) / rms)
    peak = np.max(np.abs(x)) + 1e-9
    lim = 10 ** (peak_db / 20)
    if peak > lim:
        # soft-knee limiter on the loudest peaks
        x = np.tanh(x / lim * 0.9) * lim / np.tanh(0.9) if peak / lim > 1.3 else x * (lim / peak)
    return x.astype(np.float32)


def write_wav(name, x, sr):
    path = os.path.join(OUT, name + '.wav')
    pcm = np.clip(x, -1, 1)
    pcm = (pcm * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    return path


def write_mp3(name, x, sr, kbps=96):
    tmp = write_wav('_tmp_' + name, x, sr)
    path = os.path.join(OUT, name + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', path], check=True)
    os.remove(tmp)
    return path


def oneshot(name, source, ss=0.0, t=None, rms=None, peak=-1.0, fin=0.004, fout=0.08, rate=1.0, af=None, sr=44100, kbps=96):
    x = load(source, ss, t, sr, af, rate)
    x = fades(x, sr, fin, fout)
    x = level(x, rms, peak)
    return write_mp3(name, x, sr, kbps)


def loop(name, source, ss, t, rms=-18.0, xfade=0.3, rate=1.0, af=None, sr=22050):
    x = load(source, ss, t + xfade, sr, af, rate)
    x = loopify(x, sr, xfade)
    x = level(x, rms, -1.0)
    return write_wav(name, x, sr)


def long_loop(name, source, ss, t, rms=-22.0, xfade=1.5, af=None, sr=32000, kbps=80):
    x = load(source, ss, t + xfade, sr, af)
    x = loopify(x, sr, xfade)
    x = level(x, rms, -2.0)
    return write_mp3(name, x, sr, kbps)


def granular_bed(name, source, regions, seconds=3.0, density=55, rms=-18.0, sr=22050, seed=1, lowpass=None):
    """A continuous pouring texture built from many short grains of a real recording,
    overlapped on a circular buffer so it loops without a seam."""
    rng = np.random.default_rng(seed)
    pool = np.concatenate([load(source, a, b - a, sr) for a, b in regions])
    n = int(seconds * sr)
    out = np.zeros(n, np.float32)
    g = int(0.09 * sr)
    win = np.hanning(g).astype(np.float32)
    for _ in range(int(density * seconds)):
        s = rng.integers(0, len(pool) - g)
        grain = pool[s:s + g] * win * rng.uniform(0.4, 1.0)
        p = rng.integers(0, n)
        idx = (np.arange(g) + p) % n
        out[idx] += grain
    if lowpass:
        tmp = write_wav('_tmp_bed', out, sr)
        out = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', tmp, '-af', f'lowpass=f={lowpass}', '-f', 'f32le', '-'], capture_output=True).stdout, dtype=np.float32).copy()
        os.remove(tmp)
    out = level(out, rms, -1.0)
    return write_wav(name, out, sr)


def music(name, source, kbps=96):
    path = os.path.join(OUT, name + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src(source), '-af', 'loudnorm=I=-20:TP=-2:LRA=11', '-ac', '2', '-ar', '44100', '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', '-map_metadata', '-1', path], check=True)
    return path


def build():
    # ---------- engines (Freesound CC0) ----------
    # idle: kyles "tractor idle engine motor close2" (#637884) - steady 4-cylinder diesel at ~830 rpm
    loop('engine_idle', 'fs:637884', 6.0, 2.6, rms=-16)
    # load layer: qubodup "Truck Engine Idle Loops" (#187564), first loop - a rougher truck diesel
    loop('engine_load', 'fs:187564', 1.0, 3.0, rms=-16)
    # start: DAVESTALKER "Diesel Start-Idle-Revs" (#443319): crank and catch
    oneshot('engine_start', 'fs:443319', 0.0, 2.6, rms=-17, fout=0.8)
    oneshot('engine_stop', 'fs:443319', 0.0, 0.9, rms=-20, fout=0.6, rate=0.8)
    # ---------- tracks & hydraulics ----------
    # christerljung "tracks moving" (#849062): steel track clatter
    loop('tracks', 'fs:849062', 0.1, 3.0, rms=-17, xfade=0.25)
    # cognito perceptu "construction equipment tracked" (#88422): heavy machine moving, used as a work layer
    loop('machine_work', 'fs:88422', 10.0, 4.0, rms=-17)
    # mpuffenbarger "SFX Electric Actuator Under Load" (#683806): pump whine, pitched down for hydraulics
    loop('hydraulic', 'fs:683806', 3.0, 3.0, rms=-19, rate=0.72, af='lowpass=f=2600')
    # MillennialGhost "Hydraulic Dump Truck Dumping Dirt" (#872390): PTO hydraulics while tipping
    loop('tip_hydraulic', 'fs:872390', 30.5, 3.0, rms=-18)
    # Oculus "MACHInd_Hydraulic_OS_01": outrigger / lever hydraulics
    oneshot('hydraulic_hit', 'oculus:MACHInd_Hydraulic_OS_01', 0, None, rms=-18)
    oneshot('lever', 'oculus:MECHLvr_LeverPull_OS_01', 0, None, rms=-20)
    # ---------- dirt ----------
    # dr19 "Shovel_dirt" (#353907): four separate digs, pitched down for a big bucket
    for i, (a, b) in enumerate([(0.25, 0.95), (3.12, 3.8), (4.88, 5.6), (6.88, 7.6)]):
        oneshot(f'dig_{i}', 'fs:353907', a, b - a, rms=-17, rate=0.62, fout=0.15)
    # kyles "construction backhoe digger scoop shovel dirt into dumptruck" (#453820): a load hitting a truck body
    oneshot('dirt_drop_0', 'fs:453820', 2.9, 1.7, rms=-17, fout=0.4)
    oneshot('dirt_drop_1', 'fs:453820', 8.6, 1.4, rms=-17, fout=0.4)
    # AlanCat "RockFall1b" (#381645): three rock slides for tipping trucks and big dumps
    oneshot('rockslide_0', 'fs:381645', 0.15, 2.8, rms=-17, fout=0.6)
    oneshot('rockslide_1', 'fs:381645', 19.8, 2.5, rms=-17, fout=0.6)
    oneshot('rockslide_2', 'fs:381645', 27.9, 2.6, rms=-17, fout=0.6)
    # a continuous pouring-dirt bed made of grains from the same rock fall recording
    granular_bed('dirt_pour', 'fs:381645', [(0.2, 2.8), (19.8, 22.2), (27.9, 30.4)], seconds=3.0, density=70, rms=-18, lowpass=3500)
    # ---------- concrete ----------
    # Breviceps "Concrete Mixer" (#464647): rotating drum
    loop('mixer_drum', 'fs:464647', 8.0, 4.0, rms=-19)
    # Oculus "WATRPlmb_FaucetWaterRun_LOOP_01" slowed down and darkened: thick concrete sliding down the chute
    loop('concrete_pour', 'oculus:WATRPlmb_FaucetWaterRun_LOOP_01', 1.0, 3.0, rms=-18, rate=0.55, af='lowpass=f=1400')
    # ---------- trucks ----------
    oneshot('air_brake', 'fs:504865', 0.0, 2.4, rms=-19, fout=0.9)  # rabbydaw "air_brakes_loud_fade_out"
    oneshot('horn', 'fs:637923', 1.62, 1.15, rms=-15, fout=0.12)  # kyles "truck real horn honk quick polite warning"
    oneshot('door', 'oculus:VEHDoor_CarDoorClose_OS_01', 0, None, rms=-19, rate=0.85)
    # ---------- crane ----------
    oneshot('chain_0', 'fs:401622', 1.8, 0.75, rms=-18, fout=0.2)  # Roxis_Boy "Chain Rattling - 1"
    oneshot('chain_1', 'fs:401622', 3.45, 0.85, rms=-18, fout=0.2)
    loop('winch', 'fs:683806', 6.0, 2.5, rms=-20, rate=0.95, af='highpass=f=180')
    # ---------- impacts (Kenney Impact Sounds, CC0) ----------
    oneshot('bump', 'kimpact:impact_metal_heavy_002', 0, None, rms=-14, rate=0.8)
    oneshot('clunk', 'kimpact:impact_metal_heavy_000', 0, None, rms=-15, rate=0.7)
    oneshot('bucket_thud', 'kimpact:impact_plate_heavy_001', 0, None, rms=-16, rate=0.6)
    oneshot('panel_down', 'kimpact:impact_plate_heavy_003', 0, None, rms=-14, rate=0.55)
    oneshot('panel_down_1', 'kimpact:impact_mining_002', 0, None, rms=-16, rate=0.6)
    # ---------- footsteps ----------
    for i in range(4):
        oneshot(f'step_grass_{i}', f'kimpact:footstep_grass_00{i}', 0, None, rms=-22, kbps=64)
        oneshot(f'step_concrete_{i}', f'kimpact:footstep_concrete_00{i}', 0, None, rms=-22, kbps=64)
        oneshot(f'step_dirt_{i}', f'oculus:FEETHmn_ShoeDirtWalk_OS_0{i + 1}', 0, None, rms=-22, kbps=64)
    # ---------- interface ----------
    oneshot('ui_click', 'kui:click_002', 0, None, rms=-22, kbps=64)
    oneshot('ui_open', 'kui:open_002', 0, None, rms=-22, kbps=64)
    oneshot('ui_close', 'kui:close_002', 0, None, rms=-22, kbps=64)
    oneshot('ui_error', 'kui:error_004', 0, None, rms=-22, kbps=64)
    oneshot('ui_tick', 'kui:tick_002', 0, None, rms=-24, kbps=64)
    oneshot('ui_confirm', 'kui:confirmation_002', 0, None, rms=-21, kbps=64)
    oneshot('cash', 'wyz:money-coin-stack', 0, None, rms=-20)
    oneshot('cash_big', 'wyz:money-register', 0, None, rms=-19)
    oneshot('placed', 'wyz:notification-success-pluck', 0, None, rms=-20)
    oneshot('perfect', 'wyz:notification-success-sparkle', 0, None, rms=-19)
    oneshot('stage_done', 'wyz:notification-success-flourish', 0, None, rms=-19)
    oneshot('fanfare', 'wyz:notification-success-fanfare', 0, None, rms=-17)
    oneshot('confetti', 'wyz:celebration-confetti', 0, None, rms=-20)
    # ---------- ambience ----------
    # nickmaysoundmusic "Woods ambience summer UK birds light wind" (#523372)
    long_loop('amb_birds', 'fs:523372', 20.0, 40.0, rms=-27)
    # Oculus "AMBCnst_ConstructionSiteMedium_LOOP_01": the rest of the site working in the distance
    long_loop('amb_site', 'oculus:AMBCnst_ConstructionSiteMedium_LOOP_01', 0.0, 28.0, rms=-30)
    # ---------- music (FreePD, CC0) ----------
    music('music_construction', 'music:Construction')
    music('music_funshine', 'music:Funshine')
    music('music_keep_moving', "music:Gotta Keep On Movin")


if __name__ == '__main__':
    build()
    total = 0
    for f in sorted(os.listdir(OUT)):
        s = os.path.getsize(os.path.join(OUT, f))
        total += s
        print(f'{s:>9}  {f}')
    print(f'{total:>9}  total')
