"""
Synthesize a cohesive 40-second Apple-style minimalist ambient & UI SFX soundtrack
synced to the 7-scene Beat Map (40.00s @ 44100 Hz stereo PCM WAV).
"""
import os
import wave
import numpy as np

SR = 44100
DURATION = 40.0
N = int(SR * DURATION)

t = np.arange(N, dtype=np.float64) / SR
L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)


def add_mono_event(start_s: float, sig: np.ndarray, pan: float = 0.0, gain: float = 1.0):
    i0 = int(round(start_s * SR))
    if i0 >= N:
        return
    end = min(N, i0 + len(sig))
    chunk = sig[: end - i0] * gain
    gl = np.sqrt(0.5 * (1.0 - pan))
    gr = np.sqrt(0.5 * (1.0 + pan))
    L[i0:end] += chunk * gl
    R[i0:end] += chunk * gr


def synth_pad_chord(freqs, dur_s: float, attack_s: float = 0.35, release_s: float = 0.8, amp: float = 0.12):
    m = int(round(dur_s * SR))
    lt = np.arange(m, dtype=np.float64) / SR
    sig = np.zeros(m, dtype=np.float64)
    for k, f in enumerate(freqs):
        detune = 1.0 + (k % 2 - 0.5) * 0.0022
        tone = (
            0.72 * np.sin(2 * np.pi * f * lt)
            + 0.20 * np.sin(2 * np.pi * f * 2 * detune * lt)
            + 0.08 * np.sin(2 * np.pi * f * 3 * lt)
        )
        sig += tone
    sig /= max(1, len(freqs))
    env = np.ones(m, dtype=np.float64)
    atk = min(m, int(round(attack_s * SR)))
    rel = min(m, int(round(release_s * SR)))
    if atk > 0:
        env[:atk] = np.sin(0.5 * np.pi * np.linspace(0, 1, atk)) ** 2
    if rel > 0:
        env[-rel:] *= np.cos(0.5 * np.pi * np.linspace(0, 1, rel)) ** 2
    return sig * env * amp


def synth_pluck(freq: float, dur_s: float = 0.85, amp: float = 0.14):
    m = int(round(dur_s * SR))
    lt = np.arange(m, dtype=np.float64) / SR
    sig = (
        0.65 * np.sin(2 * np.pi * freq * lt)
        + 0.25 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 8.0)
        + 0.10 * np.sin(2 * np.pi * freq * 3.0 * lt) * np.exp(-lt * 14.0)
    )
    atk = min(m, int(0.006 * SR))
    env = np.exp(-lt * 4.8)
    env[:atk] *= np.linspace(0, 1, atk)
    return sig * env * amp


def synth_sub_drop(start_f: float = 95.0, end_f: float = 42.0, dur_s: float = 1.2, amp: float = 0.28):
    m = int(round(dur_s * SR))
    lt = np.arange(m, dtype=np.float64) / SR
    f = end_f + (start_f - end_f) * np.exp(-lt * 5.0)
    phase = 2 * np.pi * np.cumsum(f) / SR
    env = np.exp(-lt * 2.6)
    atk = min(m, int(0.012 * SR))
    env[:atk] *= np.linspace(0, 1, atk)
    return np.sin(phase) * env * amp


def synth_whoosh(dur_s: float = 0.55, amp: float = 0.08):
    m = int(round(dur_s * SR))
    rng = np.random.default_rng(42)
    noise = rng.normal(0, 1, m)
    # Softened smoothed band-like whoosh using moving average & cosine window
    k = 28
    smooth = np.convolve(noise, np.ones(k) / k, mode="same")
    lt = np.linspace(0, 1, m)
    env = np.sin(np.pi * lt) ** 1.8
    return smooth * env * amp


def synth_ui_tap(amp: float = 0.22):
    m = int(round(0.07 * SR))
    lt = np.arange(m, dtype=np.float64) / SR
    sig = np.sin(2 * np.pi * (1450 * np.exp(-lt * 32) + 420) * lt) * np.exp(-lt * 65)
    return sig * amp


def synth_success_chime(amp: float = 0.16):
    # Clean Cmaj9 / Dmaj sparkle: two quick harmonic pings
    out = np.zeros(int(1.6 * SR), dtype=np.float64)
    n1 = synth_pluck(1046.50, 1.1, amp)  # C6
    n2 = synth_pluck(1318.51, 1.2, amp * 0.9)  # E6
    n3 = synth_pluck(1567.98, 1.3, amp * 0.8)  # G6
    out[: len(n1)] += n1
    off2 = int(0.085 * SR)
    out[off2 : off2 + len(n2)] += n2
    off3 = int(0.175 * SR)
    out[off3 : off3 + len(n3)] += n3
    return out


# 1. Scene 1 (0 - 5s): Deep atmospheric intro pulse + tension build
add_mono_event(0.02, synth_sub_drop(92, 40, 1.8, 0.26), pan=0.0)
add_mono_event(0.0, synth_pad_chord([130.81, 196.00, 293.66], 4.8, 0.4, 1.0, 0.11), pan=0.0)
add_mono_event(2.4, synth_sub_drop(80, 44, 1.4, 0.20), pan=0.0)
add_mono_event(4.45, synth_whoosh(0.65, 0.12), pan=-0.15)
add_mono_event(4.95, synth_ui_tap(0.20), pan=0.0)

# 2. Scene 2-6 (5.0 - 36.0s): Warm minimalist lo-fi marimba + pad progression (Fmaj7 - G6 - Em7 - Am9)
# Beat = 0.6s (100 BPM)
progression = [
    [174.61, 220.00, 261.63, 329.63],  # Fmaj7
    [196.00, 246.94, 293.66, 329.63],  # G6
    [164.81, 196.00, 246.94, 293.66],  # Em7
    [220.00, 261.63, 329.63, 392.00, 493.88],  # Am9
]

arp_notes = [
    [349.23, 440.00, 523.25, 659.25],  # F4 A4 C5 E5
    [392.00, 493.88, 587.33, 659.25],  # G4 B4 D5 E5
    [329.63, 392.00, 493.88, 587.33],  # E4 G4 B4 D5
    [440.00, 523.25, 659.25, 783.99],  # A4 C5 E5 G5
]

bar_dur = 2.4  # 4 beats * 0.6s
cur = 5.0
bar_idx = 0
while cur < 35.5:
    chord = progression[bar_idx % 4]
    arp = arp_notes[bar_idx % 4]
    add_mono_event(cur, synth_pad_chord(chord, min(bar_dur + 0.3, 36.8 - cur), 0.25, 0.75, 0.13), pan=0.0)
    # Subtle soft kick pulse on beats 0 and 2
    add_mono_event(cur, synth_sub_drop(84, 48, 0.35, 0.14), pan=0.0)
    if cur + 1.2 < 35.5:
        add_mono_event(cur + 1.2, synth_sub_drop(80, 48, 0.30, 0.11), pan=0.0)
    # Minimalist Apple-keynote bell plucks every half beat / beat
    for step_i, offset in enumerate([0.0, 0.6, 1.2, 1.5, 1.8]):
        nt = cur + offset
        if nt < 36.2:
            pan = -0.25 if step_i % 2 == 0 else 0.25
            add_mono_event(nt, synth_pluck(arp[step_i % len(arp)], 0.9, 0.085), pan=pan)
    cur += bar_dur
    bar_idx += 1

# Scene 2 UI tap ("一键签到") at 7.2s + success chime at 7.4s
add_mono_event(7.20, synth_ui_tap(0.26), pan=0.0)
add_mono_event(7.42, synth_success_chime(0.16), pan=0.1)

# Scene 3 transition whoosh + submit tap
add_mono_event(11.85, synth_whoosh(0.50, 0.09), pan=-0.2)
add_mono_event(15.40, synth_ui_tap(0.22), pan=0.1)
add_mono_event(15.65, synth_success_chime(0.13), pan=0.15)

# Scene 4 transition whoosh
add_mono_event(17.85, synth_whoosh(0.50, 0.09), pan=0.2)

# Scene 5 HUT Schedule import tap & shimmer
add_mono_event(23.85, synth_whoosh(0.50, 0.09), pan=-0.2)
add_mono_event(26.40, synth_ui_tap(0.24), pan=0.0)
add_mono_event(27.20, synth_success_chime(0.15), pan=-0.1)

# Scene 6 Day -> Night seasonal morph shimmer
add_mono_event(29.80, synth_whoosh(0.75, 0.11), pan=0.0)
add_mono_event(32.50, synth_ui_tap(0.20), pan=0.0)

# Scene 7 Finale resolving warm Fmaj9 -> Cmaj9 pad + smooth tail fade
add_mono_event(35.80, synth_whoosh(0.65, 0.10), pan=0.0)
add_mono_event(36.00, synth_pad_chord([130.81, 196.00, 246.94, 293.66, 329.63], 3.9, 0.35, 1.8, 0.16), pan=0.0)
add_mono_event(36.10, synth_success_chime(0.15), pan=0.0)

# Master soft limiter & fade out last 1.2s
fade_samples = int(1.2 * SR)
fade_curve = np.cos(0.5 * np.pi * np.linspace(0, 1, fade_samples)) ** 2
L[-fade_samples:] *= fade_curve
R[-fade_samples:] *= fade_curve

peak = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-6)
target_peak = 0.68
scale = target_peak / peak
L *= scale
R *= scale

L_i16 = np.clip(L * 32767.0, -32768, 32767).astype(np.int16)
R_i16 = np.clip(R * 32767.0, -32768, 32767).astype(np.int16)
interleaved = np.empty(N * 2, dtype=np.int16)
interleaved[0::2] = L_i16
interleaved[1::2] = R_i16

import sys
OUT_WAV = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.getcwd(), "bgm.wav")
os.makedirs(os.path.dirname(os.path.abspath(OUT_WAV)), exist_ok=True)
with wave.open(OUT_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(interleaved.tobytes())

print(f"Generated {OUT_WAV}: {os.path.getsize(OUT_WAV)} bytes, peak={peak:.3f}")
