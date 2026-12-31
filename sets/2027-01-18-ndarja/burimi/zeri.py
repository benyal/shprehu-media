# python zeri.py <emri> <video> <kitara.mp3> : del ig-<emri>.mp4 (kitare CC0 e ngadalesuar + tinguj) dhe tiktok-<emri>.mp4 (vetem tinguj, per zerin e TikTok)
import sys, json, subprocess, wave, numpy as np
from scipy.signal import butter, lfilter
n, vid, mp3 = sys.argv[1:4]; SR = 44100; M = json.load(open('tinguj.json'))[n]; T = M['T']; N = int(T*SR)
u = lambda d: np.arange(int(d*SR))/SR
fx = np.zeros(N)
def add(t, x, v):
    i = int(t*SR)
    if 0 <= i < N: x = x[:N-i]; fx[i:i+len(x)] += v*x
b, a = butter(2, 1800/(SR/2)); rng = np.random.default_rng(2)
for t in M['pop']: x = u(.12); add(t, lfilter(b, a, np.sin(2*np.pi*(300*x+1100*x*x))*np.exp(-x*32)), .22)
x = u(.9); add(M['cut'], np.sin(2*np.pi*523*x)*np.exp(-x*5)+.6*np.sin(2*np.pi*784*x)*np.exp(-x*5), .1)
q = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', str(SR), '-af', 'asetrate=44100*0.9,aresample=44100,highpass=f=70,lowpass=f=7000,aecho=0.8:0.6:60|130|210:0.28|0.18|0.12', '-f', 'f32le', '-'], capture_output=True).stdout
g = np.frombuffer(q, np.float32).astype(float); h = 2205; r = np.sqrt([np.mean(g[i*h:(i+1)*h]**2) for i in range(len(g)//h)]); w = int(T*20)
best = max(range(0, max(1, len(r)-w-20), 5), key=lambda i: np.percentile(r[i:i+w], 10)/(np.percentile(r[i:i+w], 97)+1e-9)*min(1, r[i:i+w].mean()/(r.mean()+1e-9)))
j = max(range(best, best+20), key=lambda i: r[min(i+1, len(r)-1)]-r[i]); s = g[max(0, j*h-int(.03*SR)):][:N]; s = np.pad(s, (0, N-len(s))); s = s/np.abs(s).max()*.75
s[:int(.06*SR)] *= np.linspace(0, 1, int(.06*SR)); print(n, 'nga sekonda', round(j*.05*.9, 1))
def out(x, name, I):
    x = x/max(1, np.abs(x).max()*1.02); w = wave.open(name+'.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', vid, '-i', name+'.wav', '-map', '0:v', '-map', '1:a', '-t', f'{T:.2f}', '-c:v', 'copy', '-af', (f'loudnorm=I={I}:TP=-1.5,' if I else '')+f'afade=t=out:st={T-1.6:.2f}:d=1.6', '-ar', '44100', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', name+'.mp4'], check=True)
out(s+fx*.6, 'ig-'+n, -15); out(fx, 'tiktok-'+n, None)
