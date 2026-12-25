# Oyuna özel sesleri üretir: müzik, birleştirme notası, kutlama, pervane, jet, turbo.
# Çalıştırmak için: python3 uret.py  (numpy ve ffmpeg gerekir)
import os, subprocess
import numpy as np
SR = 44100
rng = np.random.default_rng(7)
BURASI = os.path.dirname(os.path.abspath(__file__))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
sn = lambda s: np.arange(int(s * SR)) / SR

def kaydet(ad, x, tepe=.8, kbps=96):
    x = np.asarray(x) / np.abs(x).max() * tepe
    k = 1 if x.ndim == 1 else 2
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(k), '-i', '-', '-map_metadata', '-1',
                    '-b:a', f'{kbps}k', f'{BURASI}/{ad}.mp3'], input=x.astype(np.float32).tobytes(), check=True)

def suz(x, lo=None, hi=None):  # yumuşak kenarlı frekans süzgeci
    F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    if lo: F *= 1 / (1 + (lo / f) ** 4)
    if hi: F *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(F, len(x))

# ---- Çalgılar ----
def marimba(m, s=.7, g=1.):
    t, f = sn(s), hz(m)
    y = np.sin(2*np.pi*f*t)*np.exp(-t*5.5) + .28*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*16) + .08*np.sin(2*np.pi*9.2*f*t)*np.exp(-t*38)
    y += .10*rng.standard_normal(len(t))*np.exp(-t*220)
    return g*y*np.minimum(1, t/.002)*np.minimum(1, (s-t)/.04)
def can(m, s=1.2, g=1.):  # çan / glockenspiel
    t, f = sn(s), hz(m)
    y = np.sin(2*np.pi*f*t)*np.exp(-t*4) + .35*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*9) + .12*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*18)
    return g*y*np.minimum(1, t/.002)*np.minimum(1, (s-t)/.05)
def tel(m, s=.6, g=1., parlak=.5):  # çekilen tel, ukulele gibi: tam akortlu harmonikler, tizler çabuk söner
    t, f = sn(s), hz(m)
    y = sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0002*h*h)*t)*np.sin(np.pi*h*.18)/h**(1.6-parlak)*np.exp(-t*(3.5+2.6*h)) for h in range(1, 9) if f*h < 12000)
    y += .05*rng.standard_normal(len(t))*np.exp(-t*300)
    return g*y*np.minimum(1, t/.0015)*np.minimum(1, (s-t)/.05)
def bas(m, s=.5, g=1.):
    t, f = sn(s), hz(m)
    return g*(np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)*np.exp(-t*6)+.3*np.sin(6*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*4.2)*np.minimum(1, t/.005)*np.minimum(1, (s-t)/.05)
def islik(m, s, g=1.):  # ıslık / flüt
    t, f = sn(s), hz(m)
    faz = 2*np.pi*np.cumsum(f*(1+.006*np.sin(2*np.pi*5.3*t)*np.minimum(1, t/.25) - .02*np.exp(-t*45)))/SR
    y = np.sin(faz)+.13*np.sin(2*faz)+.04*np.sin(3*faz)+.025*suz(rng.standard_normal(len(t)), 1500, 5000)
    return g*y*np.minimum(1, t/.035)*np.minimum(1, (s-t)/.07)
def davul(g=1.):
    t = sn(.22); return g*np.sin(2*np.pi*(52*t+7*(1-np.exp(-t*32))))*np.exp(-t*17)
def saklat(g=1.):  # parmak şıklatma
    t = sn(.12); return g*suz(rng.standard_normal(len(t)), 1400, 4200)*(np.exp(-t*70)+.6*np.exp(-np.abs(t-.012)*400))
def marakas(g=1., s=.07):
    t = sn(s); return g*suz(rng.standard_normal(len(t)), 5500, 12000)*np.minimum(1, t/.012)*np.exp(-t*50)

def yanki(x, s=1.1, oran=.16):
    t = sn(s); ir = suz(rng.standard_normal(len(t)), 300, 5000)*np.exp(-t*6); ir /= np.sqrt((ir**2).sum())
    n = len(x)+len(ir); y = np.fft.irfft(np.fft.rfft(x, n)*np.fft.rfft(ir, n), n)
    y[:len(x)] += x/oran
    return y*oran

# ---- Müzik: Do majör, 108 bpm, 16 ölçü; kendi üstüne sarıldığı için ek yeri duyulmaz ----
def muzik():
    V = 60/108; N = int(round(16*4*V*SR)); L, R = np.zeros(N), np.zeros(N)
    def ekle(vurus, y, pan=0.):
        i = (int(round(vurus*V*SR)) + np.arange(len(y))) % N
        np.add.at(L, i, y*np.sqrt((1-pan)/2)); np.add.at(R, i, y*np.sqrt((1+pan)/2))
    A = {'C': [60, 64, 67, 72], 'Am': [57, 60, 64, 69], 'F': [57, 60, 65, 69], 'G': [59, 62, 67, 71], 'Em': [59, 64, 67, 71], 'Dm': [57, 62, 65, 69]}
    K = {'C': 36, 'Am': 45, 'F': 41, 'G': 43, 'Em': 40, 'Dm': 38}
    dizi = 'C Am F G C Am Dm G F G Em Am F G C G'.split()
    for o, ad in enumerate(dizi):
        b = o*4; a = A[ad]; k = K[ad]
        for v, nt in ((0, k), (1.5, k+7 if k < 43 else k), (2, k+12 if k < 41 else k), (3.5, k+7 if k < 43 else k-5)): ekle(b+v, bas(nt, .55, .55))
        for v in (0, 2): ekle(b+v, davul(.55))
        for v in (1, 3): ekle(b+v, saklat(.26), .15)
        for v in range(8): ekle(b+v/2+(.04 if v % 2 else 0), marakas(.13 if v % 2 else .075), -.4)
        for v in (.5, 1.5, 2.5, 3.5):  # ukulele, aksak vuruşlarda
            for j, nt in enumerate(a): ekle(b+v+j*.018, tel(nt+12, .3, .13, .4), .35)
        sira = (0, 2, 1, 3, 2, 3, 1, 2) if o % 2 == 0 else (3, 2, 1, 2, 3, 1, 2, 0)
        for v, j in enumerate(sira): ekle(b+v/2, marimba(a[j]+12, .5, .15 if v % 2 else .20), -.3)
    # Ezgi: (vuruş, nota, süre). İlk sekiz ölçü ıslık, sonraki sekiz çan + ıslık
    ezgi = [(0,79,.9),(1,76,.45),(1.5,79,.9),(3,81,.9), (4,79,.9),(5,76,.45),(5.5,72,1.8), (8,77,.9),(9,76,.45),(9.5,77,.9),(11,81,.9), (12,79,1.8),(14.5,74,.45),(15,76,.9),
            (16,79,.9),(17,76,.45),(17.5,79,.9),(19,84,.9), (20,81,.9),(21,79,.45),(21.5,76,1.8), (24,77,.9),(25,76,.45),(25.5,74,.9),(27,77,.9), (28,74,2.6)]
    ezgi2 = [(32,81,.45),(32.5,81,.45),(33.5,84,.9),(35,81,.9), (36,83,.45),(36.5,83,.45),(37.5,86,.9),(39,83,.9), (40,83,.9),(41,79,.45),(41.5,76,1.4), (44,81,.9),(45,79,.45),(45.5,76,1.4),
             (48,77,.45),(48.5,81,.45),(49.5,84,.9),(51,81,.9), (52,79,.45),(52.5,83,.45),(53.5,86,1.8), (56,84,.9),(57,79,.45),(57.5,76,.45),(58,79,.45),(58.5,84,1.2), (61,79,.45),(61.5,81,.45),(62,83,.45),(62.5,79,.9)]
    for v, n, s in ezgi: ekle(v, islik(n, s*V+.05, .17), .08)
    for v, n, s in ezgi2: ekle(v, islik(n, s*V+.05, .11), .08); ekle(v, can(n, 1., .13), -.1)
    # Yankı da döngüye sarılır
    t = sn(1.2); cikti = []
    for x in (L, R):
        ir = np.zeros(N); r = suz(rng.standard_normal(len(t)), 400, 5000)*np.exp(-t*5.5); ir[:len(r)] = r/np.sqrt((r**2).sum())
        cikti.append(x + .13*np.fft.irfft(np.fft.rfft(x)*np.fft.rfft(ir), N))
    y = np.tanh(np.stack(cikti, 1)*1.1)
    # Başına ve sonuna döngünün devamı eklenir: oyun ortadaki N örneği döndürür, mp3'ün baş boşluğu önemsizleşir
    p = SR//2
    kaydet('muzik', np.concatenate([y[-p:], y, y[:p]]), .7, 96)
    print('müzik döngüsü', N/SR, 'sn, baş payı', p/SR)

def nota():  # Do5; kombo büyüdükçe oyun bunu tizleştirir
    x = np.zeros(int(.75*SR)); 
    for y, i in ((marimba(72, .6, 1.), 0), (can(84, .7, .35), 0), (can(91, .6, .12), .03)): j = int(i*SR); x[j:j+len(y)] += y
    kaydet('nota', yanki(x, .4, .12)[:int(.8*SR)]*np.minimum(1, (0.8-sn(.8))/.1), .8, 80)

def fanfar():
    x = np.zeros(int(3.2*SR))
    def ekle(s, y): j = int(s*SR); y = y[:len(x)-j]; x[j:j+len(y)] += y
    def boru(m, s, g):  # parlak nefesli
        t = sn(s); f = hz(m); y = sum(np.sin(2*np.pi*f*h*t*(1+.0012*(h % 2)))/h*np.exp(-t*h*.35)*(1-np.exp(-t*60/h)) for h in range(1, 9))
        return g*y*np.minimum(1, t/.015)*np.minimum(1, (s-t)/.18)
    for s, m, d in ((0, 67, .13), (.14, 72, .13), (.28, 76, .13), (.42, 79, .30), (.74, 76, .13), (.88, 84, 1.5)):
        ekle(s, boru(m, d+.12, .30)); ekle(s, boru(m-12, d+.12, .16)); ekle(s, can(m+12, 1.2, .2)); ekle(s, marimba(m, .5, .3))
    for m in (60, 64, 67, 72): ekle(.88, boru(m, 1.6, .13))
    ekle(.88, bas(36, 1.2, .5)); ekle(.88, davul(.7)); ekle(0, davul(.4))
    t = sn(1.6); ekle(.88, .16*suz(rng.standard_normal(len(t)), 4500, 14000)*np.exp(-t*3))  # zil
    for i, m in enumerate((84, 88, 91, 96, 100, 103)): ekle(1.05+i*.07, can(m, 1., .10))
    kaydet('fanfar', np.tanh(yanki(x, 1.2, .16)[:int(3.4*SR)]*np.minimum(1, (3.4-sn(3.4))/.4)*6)/6, .8, 96)

def gecis(s, tepe, k):  # yaklaşan ve uzaklaşan ses için şiddet ve Doppler eğrisi
    t = sn(s); u = (t-tepe)*k
    return t, (1/(1+u**2))*np.minimum(1, t/.05)*np.minimum(1, (s-t)/.25), 1-.11*u/np.sqrt(1+u**2)
def pervane():
    t, z, d = gecis(1.5, .55, 3.2); f = 2*np.pi*np.cumsum(92*d)/SR
    y = sum(np.sin(h*f+h*.7)/h**.75 for h in range(1, 15))*(1+.35*np.sin(f/2)) + .5*suz(rng.standard_normal(len(t)), 250, 1800)*(1+np.sin(f))
    kaydet('pervane', suz(y, 90, 2600)*z, .8, 80)
def jet():
    t, z, d = gecis(1.7, .6, 3.6); g = rng.standard_normal(len(t))
    alt, orta_, ust = suz(g, 90, 500), suz(g, 400, 1500), suz(g, 1500, 5200)
    y = alt*1.0 + orta_*(.5+.7*z) + ust*z**1.5*.9 + .05*np.sin(2*np.pi*np.cumsum(2100*d)/SR)
    kaydet('jet', y*z, .8, 80)
def turbo():
    t = sn(1.5); u = np.minimum(1, t/.55); g = rng.standard_normal(len(t))
    f = 2*np.pi*np.cumsum(140+760*u**2)/SR
    sivi = suz(g, 120, 900)*(.3+u)+suz(g, 900, 5500)*u**2
    y = sivi*.9+.35*(np.sin(f)+.5*np.sin(2*f)+.25*np.sin(3*f))*np.minimum(1, t/.05)*np.exp(-np.maximum(0, t-.55)*7)
    v = np.where(t < .55, .25+.75*u**2, np.exp(-(t-.55)*3.2)); pat = np.zeros(len(t)); b = davul(1.); j = int(.55*SR); pat[j:j+len(b)] = b
    kaydet('turbo', (y*v*.6+pat*1.1)*np.minimum(1, (1.5-t)/.1), .85, 80)

for f in (muzik, nota, fanfar, pervane, jet, turbo): f()
