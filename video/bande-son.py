#!/usr/bin/env python3
"""Bande-son originale, synthétisée (aucun échantillon tiers) : nappe, arpège, basse, rythme léger à 120 BPM,
plus un petit son à chaque apparition à l'écran. Usage : bande-son.py <durée_s> <sortie.wav> [instants des sons...]"""
import sys, numpy as np, wave
SR=44100
def env(n,a=.005,r=.25):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def note(f,d,a=.005,r=.25,h=(1,.3,.1)):
    n=int(d*SR); t=np.arange(n)/SR
    return sum(k*np.sin(2*np.pi*f*(i+1)*t) for i,k in enumerate(h))*env(n,a,r)
def add(buf,x,t0,g=1.0,pan=0.0):
    i=int(t0*SR)
    if i>=len(buf): return
    x=x[:len(buf)-i]; buf[i:i+len(x),0]+=x*g*(1-max(0,pan)); buf[i:i+len(x),1]+=x*g*(1+min(0,pan))
def midi(m): return 440*2**((m-69)/12)
def main(dur,out,pops):
    N=int(dur*SR); buf=np.zeros((N,2)); beat=.5
    prog=[[57,60,64,67],[53,57,60,64],[48,52,55,60],[55,59,62,65]]  # Am7 Fmaj7 Cmaj7 G7
    rng=np.random.default_rng(7)
    for bar in range(int(dur/2)+1):
        t0=bar*2.0; ch=prog[bar%4]
        n=int(2.2*SR); t=np.arange(n)/SR; padenv=np.minimum(1,t/.5)*np.minimum(1,(2.2-t)/.5)
        pad=sum(np.sin(2*np.pi*midi(m)*t+ph)+.5*np.sin(2*np.pi*midi(m)*1.004*t) for m,ph in zip(ch,(0,1,2,3)))*padenv
        add(buf,pad,t0,.035)
        add(buf,note(midi(ch[0]-24),1.8,.01,.9,(1,.4)),t0,.22)                       # basse
        if t0>=2.5:
            for k in range(8):                                                          # arpège en croches
                m=ch[[0,1,2,3,2,1,2,3][k]]+12; add(buf,note(midi(m),.4,.004,.16,(1,.25)),t0+k*.25,.09,pan=(-.4 if k%2 else .4))
            for b in range(4):
                tk=t0+b*beat; n=int(.25*SR); tt=np.arange(n)/SR
                kick=np.sin(2*np.pi*(45*tt+ (110-45)*.03*(1-np.exp(-tt/.03))))*np.exp(-tt/.09)
                add(buf,kick,tk,.33)
                hat=rng.standard_normal(int(.05*SR))*np.exp(-np.arange(int(.05*SR))/SR/.012); hat=np.diff(hat,prepend=0)
                add(buf,hat,tk+.25,.035,pan=.3)
    for i,p in enumerate(pops):                                                         # sons d'apparition
        low=p<0; p=abs(p)
        x=note(midi(52),.5,.003,.2,(1,.5,.2)) if low else note(midi([84,86,88,91,88,86][i%6]),.35,.002,.09,(1,.2))
        add(buf,x,p,.16 if low else .13)
    fade=np.minimum(1,np.arange(N)/(SR*.4))*np.minimum(1,(N-np.arange(N))/(SR*1.2))
    buf*=fade[:,None]; buf=np.tanh(buf*1.6)/np.max(np.abs(np.tanh(buf*1.6)))*.7
    w=wave.open(out,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((buf*32767).astype('<i2').tobytes()); w.close()
main(float(sys.argv[1]),sys.argv[2],[float(x) for x in sys.argv[3:]])
