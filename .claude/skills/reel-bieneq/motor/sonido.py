"""Efectos de sonido y música originales para reels (sin derechos de terceros).
Requiere numpy y scipy:  python3 -m venv sv && sv/bin/pip install numpy scipy
Uso típico (ver SKILL.md, sección Sonido):
    from sonido import *
    fx = lienzo(32)
    put(fx, whoosh(.6, 400, 2500), 3.3, .32)   # (sonido, segundo, volumen)
    mu = musica(32, prog=AM_F_C_G, bpm=92, entra=2.6)
    guardar('audio.wav', fx*.6 + mu*.32)
"""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(SR * d)) / SR
def lienzo(dur): return np.zeros(int(SR * dur))
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    return e * np.exp(-np.maximum(0, np.arange(n) / SR - a) / r)
def put(buf, x, t, g=1.0):
    """Suma el sonido x en el segundo t (acepta t negativo)."""
    a = int(t * SR)
    if a < 0: x = x[-a:]; a = 0
    if a >= len(buf): return
    b = min(len(buf), a + len(x)); buf[a:b] += x[:b - a] * g

# ---------- efectos ----------
def thump(d=.45):
    """Latido o golpe grave."""
    t = t_(d); f = 55 + 35 * np.exp(-t * 30)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), .004, .12)
    return lp(x + .3 * lp(rng.standard_normal(len(t)), 200) * env(len(t), .002, .03), 300)
def whoosh(d=.6, f0=500, f1=3000):
    """Aire que pasa; f0→f1 sube o baja según el orden."""
    n = int(SR * d); x = rng.standard_normal(n + 512); out = np.zeros(n); fc = np.geomspace(f0, f1, n)
    for i in range(0, n, 256):
        c = fc[i]; out[i:i + 256] = bp(x[i:i + 768], c * .7, min(c * 1.4, 20000), 1)[:len(out[i:i + 256])]
    return out * np.sin(np.pi * np.clip(np.arange(n) / n, 0, 1)) ** 1.6
def pop(f=900, d=.09):
    """Pop de interfaz (tarjetas, botones)."""
    t = t_(d); fr = f * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(t), .002, .025)
def tick(f=2400, d=.05):
    t = t_(d)
    return np.sin(2 * np.pi * f * t) * env(len(t), .0008, .012) + .3 * hp(rng.standard_normal(len(t)), 4000) * env(len(t), .0005, .004)
def shimmer(d=1.0):
    """Brillo (destellos de luz)."""
    t = t_(d)
    x = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * (.5 + .5 * np.sin(2 * np.pi * (3 + k) * t)) for k, f in enumerate([2637, 3136, 3520, 3951, 4699]))
    return x * np.sin(np.pi * t / d) ** 2 * .25
def clang(d=1.8):
    """Golpe metálico con retumbe (herradura, objetos que caen)."""
    t = t_(d); x = np.zeros(len(t))
    for f, a, r in [(420, 1, .5), (1130, .7, .35), (1987, .5, .25), (2810, .35, .18), (3650, .25, .12), (5200, .15, .08)]:
        x += a * np.sin(2 * np.pi * f * t) * np.exp(-t / r)
    x += .6 * hp(rng.standard_normal(len(t)), 2000) * env(len(t), .0005, .02)
    return x * .5 + np.sin(2 * np.pi * (48 + 30 * np.exp(-t * 18)) * t) * env(len(t), .003, .25) * 1.4
def nail(f=1800):
    t = t_(.18)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t / .04) + .5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .02) + .4 * hp(rng.standard_normal(len(t)), 3000) * env(len(t), .0004, .006)) * .6
def chime():
    """Campanita positiva (CTA)."""
    t = t_(1.6); x = np.zeros(len(t))
    for k, f in enumerate([1046.5, 1318.5, 1568, 2093]):
        tt = np.clip(t - k * .07, 0, None); x += np.sin(2 * np.pi * f * tt) * np.exp(-tt / .5) * (tt > 0) * (1 - .15 * k)
    return x * .35
def bubbles(d=2.0, n=14):
    x = np.zeros(int(SR * d))
    for i in range(n):
        t = t_(.12); f = rng.uniform(600, 1400)
        put(x, np.sin(2 * np.pi * np.cumsum(f * (1 + t * 6)) / SR) * env(len(t), .003, .03) * .4, rng.uniform(0, d - .15))
    return x
def click(f=None):
    """Clic seco (granos, piedritas); usa muchos con tiempos de impacto exportados del HTML."""
    f = f or rng.uniform(1800, 3800); t = t_(.04)
    return (np.sin(2 * np.pi * f * t) * .6 + hp(rng.standard_normal(len(t)), 3000)) * env(len(t), .0004, .006)

# ---------- música ----------
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
AM_F_C_G = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [48, 52, 55]), (55, [55, 59, 62])]
DM_BB_F_C = [(50, [50, 53, 57]), (46, [46, 50, 53]), (53, [53, 57, 60]), (48, [48, 52, 55])]
def _note(f, d, v, kind):
    t = t_(d)
    if kind == 'pad':
        x = sum(np.sign(np.sin(2 * np.pi * f * (1 + dt) * t)) * .15 + np.sin(2 * np.pi * f * (1 + dt) * t) for dt in (-.004, 0, .005)) / 3
        return lp(x, 1400) * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .8) * v
    if kind == 'pluck':
        return (np.sin(2 * np.pi * f * t) + .4 * np.sin(4 * np.pi * f * t) + .15 * np.sin(6 * np.pi * f * t)) * env(len(t), .004, .35) * v
    return lp(np.sin(2 * np.pi * f * t) + .2 * np.sin(4 * np.pi * f * t), 300) * np.minimum(1, t / .02) * np.exp(-t / 1.2) * v
def musica(dur, prog=AM_F_C_G, bpm=92, entra=2.6):
    """Fondo suave: acordes desde el inicio; bajo, arpegio y batería ligera desde `entra` (después del hook)."""
    N = int(SR * dur); mu = np.zeros(N); beat = 60 / bpm; bar = 4 * beat; i = 0; t0 = 0.0
    while t0 < dur:
        r, ch = prog[i % len(prog)]
        for m in ch: put(mu, _note(hz(m), bar + .4, .18, 'pad'), t0)
        if t0 >= entra:
            put(mu, _note(hz(r - 12), bar, .5, 'bass'), t0)
            arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]
            for k in range(8): put(mu, _note(hz(arp[k % 4]), .6, .16, 'pluck'), t0 + k * beat / 2)
        i += 1; t0 += bar
    kick = lambda: np.sin(2 * np.pi * np.cumsum(50 + 90 * np.exp(-t_(.35) * 35)) / SR) * env(int(SR * .35), .002, .1)
    hat = lambda: hp(rng.standard_normal(int(SR * .05)), 7000) * env(int(SR * .05), .001, .012)
    t0 = entra
    while t0 < dur - .8:
        for k in range(4):
            if k in (0, 2): put(mu, kick(), t0 + k * beat, .55)
            put(mu, hat(), t0 + k * beat + beat / 2, .12)
            if k in (1, 3): put(mu, bp(rng.standard_normal(int(SR * .15)), 900, 4000) * env(int(SR * .15), .001, .05), t0 + k * beat, .12)
        t0 += bar
    mu /= np.abs(mu).max()
    f = np.ones(N); f[-int(SR * 2.2):] = np.linspace(1, 0, int(SR * 2.2)); f[:int(SR * .8)] = np.linspace(0, 1, int(SR * .8))
    return mu * f
def guardar(nombre, x):
    """Limita suave y guarda WAV estéreo 48 kHz. Después: ffmpeg loudnorm=I=-14 y mux con el video."""
    x = np.tanh(x * 1.05) / np.tanh(1.05); x = x / np.abs(x).max() * .93
    w = wave.open(nombre, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.stack([x, x], 1) * 32767).astype(np.int16).tobytes()); w.close()
