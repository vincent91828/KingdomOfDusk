"""Real instrument recordings from two CC0 libraries by Versilian Studios.
VSCO-2-CE and VCSL are only needed to render the score again. Set
DUSK_SAMPLES to the folder that holds both clones. See SOUND.md.
tuning.json lists every recording with its measured pitch in semitones.
"""
import os, json, subprocess as sp
from functools import lru_cache
from pathlib import Path
import numpy as np
from scipy import signal as sig, ndimage as nd

SR=44100
LIB=Path(os.environ.get('DUSK_SAMPLES',Path.home()/'dusk-samples'))
TUNING=json.loads((Path(__file__).parent/'tuning.json').read_text(encoding='utf-8'))
RINGS={'bowedvibe','plucked','folkharp','harp','piano','vibes','bells','chimes','marimba','kalimba'}
STEPS={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}

def midi(n):
    """C4 is 60. Accepts numbers, sharps (#) and flats (b)."""
    if not isinstance(n,str):return n
    return STEPS[n[0]]+n.count('#')-n[1:].count('b')+12*(int(n.lstrip('ABCDEFG#b'))+1)

@lru_cache(maxsize=24)
def load(path):
    raw=sp.run(['ffmpeg','-v','error','-i',str(LIB/path),'-f','f32le','-ac','2','-ar',str(SR),'pipe:1'],stdout=sp.PIPE,check=True).stdout
    a=np.frombuffer(raw,'<f4').reshape(-1,2).astype('f8')
    m=np.abs(a).max(axis=1)
    return a[max(0,np.flatnonzero(m>m.max()*.02)[0]-180):]

def clean(a):
    """Take out the room and tape hiss that soft recordings bring along."""
    f,t,S=sig.stft(a,SR,nperseg=2048,noverlap=1536,axis=0);m=np.abs(S).mean(axis=1)
    quiet=np.argsort(m.sum(axis=0))[2:max(6,m.shape[1]//7)]
    floor=nd.median_filter(np.median(m[:,quiet],axis=1),9)*1.9
    gain=np.clip(1-(floor[:,None]/(nd.uniform_filter(m,(1,3))+1e-9))**2,.03,1)
    gain=nd.uniform_filter(gain,(3,5))
    return sig.istft(S*gain[:,None,:],SR,nperseg=2048,noverlap=1536,time_axis=2,freq_axis=0)[1].T[:len(a)]

@lru_cache(maxsize=24)
def recording(name,path):
    a=load(path)[:24*SR]
    if name in RINGS or name=='glass':a=clean(a)
    if name in RINGS:level=np.sqrt(np.mean(a[:int(.6*SR)]**2))
    else:
        body=a[int(.3*SR):max(int(.7*SR),int(.7*len(a)))];level=np.sqrt(np.mean(body**2))
    return a/level*.1

def bend(a,ratio):
    if abs(ratio-1)<1e-5:return a
    at=np.arange(0,len(a)-2,ratio)
    return np.stack([nd.map_coordinates(a[:,c],[at],order=3,mode='nearest') for c in (0,1)],axis=1)

def tone(name,pitch,seconds,rng):
    """One note. A bow or breath that is too short is taken again mid-note."""
    pitch=midi(pitch);bank=TUNING[name]
    path=min(bank,key=lambda p:abs(bank[p]-pitch))
    assert abs(bank[path]-pitch)<7.6,(name,pitch,'is out of range')
    a=bend(recording(name,path),2**((pitch-bank[path])/12))
    # Below the note there is only bow rumble, key noise and the room.
    a=sig.sosfilt(sig.butter(4,max(28,440*2**((pitch-69)/12)*(.45 if name=='bells' else .72)),btype='highpass',fs=SR,output='sos'),a,axis=0)
    need=int(seconds*SR)
    if name in RINGS or len(a)>=need:return a[:need]
    lo,hi=int(.16*len(a)),int(.74*len(a));fade=min(int(.8*SR),(hi-lo)//3)
    out=np.zeros((need+len(a),2));w=np.sin(np.linspace(0,np.pi/2,fade))[:,None]
    first=a[:hi].copy();first[-fade:]*=w[::-1];out[:hi]=first;at=hi-fade
    while at<need:
        start=lo+int(rng.uniform(0,.12)*(hi-lo));piece=a[start:hi].copy()
        piece[:fade]*=w;piece[-fade:]*=w[::-1]
        out[at:at+len(piece)]+=piece;at+=len(piece)-fade
    return out[:need]

def stretch(a,seconds,rng,window=.42):
    """Long spectral smear. Attacks dissolve and only the colour remains."""
    n=int(window*SR)//2*2;hop=n//2;count=int(seconds*SR)//hop+2
    w=(1-np.linspace(-1,1,n)**2)**1.25
    a=np.pad(a,((n,n),(0,0)));out=np.zeros((count*hop+n,2));norm=np.zeros(len(out))
    for i in range(count):
        at=int((len(a)-n)*i/(count-1))
        s=np.fft.rfft(a[at:at+n]*w[:,None],axis=0)
        turn=np.exp(2j*np.pi*rng.random(len(s)))[:,None]*np.exp(1j*rng.normal(0,.5,s.shape))
        out[i*hop:i*hop+n]+=np.fft.irfft(np.abs(s)*turn,n,axis=0)*w[:,None]
        norm[i*hop:i*hop+n]+=w**2
    return (out/np.maximum(norm,.2)[:,None])[:int(seconds*SR)]

VOWELS={'ah':[(700,110,1),(1150,120,.5),(2700,190,.16),(3400,250,.08)],
        'oh':[(430,90,1),(820,100,.42),(2600,180,.07),(3300,240,.035)],
        'oo':[(310,80,1),(700,90,.2),(2500,170,.025)],
        'mm':[(240,70,1),(1100,160,.05),(2200,200,.018)]}
def choir(pitch,seconds,rng,vowel='oh',singers=7,spread=11,glide=0):
    """A few singers per note, each with its own drift, vibrato and breath."""
    pitch=midi(pitch);n=int(seconds*SR);t=np.arange(n)/SR;out=np.zeros((n,2))
    knots=np.linspace(0,seconds,max(4,int(seconds*2)))
    for i in range(singers):
        drift=np.interp(t,knots,nd.gaussian_filter1d(rng.normal(0,1,len(knots)),1.1))*spread
        cents=rng.normal(0,spread*.55)+drift+np.clip((t-.7)/1.6,0,1)*rng.uniform(5,13)*np.sin(2*np.pi*rng.uniform(4.3,5.6)*t+rng.uniform(0,6))
        f=440*2**((pitch+glide*t/seconds+cents/100-69)/12)
        phase=2*np.pi*np.cumsum(f)/SR;base=f.mean();v=np.zeros(n)
        shift=rng.uniform(.93,1.08)
        for k in range(1,int(min(46,5200/base))+1):
            hz=k*base
            amp=sum(g/(1+((hz-c*shift)/b)**2) for c,b,g in VOWELS[vowel])/k**.62
            if amp>.0008:v+=amp*np.sin(k*phase+rng.uniform(0,6.28))
        late=int(rng.uniform(0,.35)*SR);env=np.clip((t*SR-late)/(SR*rng.uniform(.7,1.4)),0,1)
        air=np.zeros(n);x=rng.normal(size=n)
        for c,b,g in VOWELS[vowel]:air+=g*sig.sosfilt(sig.butter(1,[max(60,c-b),c+b],btype='bandpass',fs=SR,output='sos'),x)
        v=v/np.sqrt(np.mean(v**2))+.04*air/np.sqrt(np.mean(air**2))*(1+.4*np.sin(2*np.pi*.23*t+i))
        v*=np.sin(env*np.pi/2)**2
        pan=(i/(max(1,singers-1))-.5)*1.3
        out[:,0]+=v*np.cos((pan+1)*np.pi/4);out[:,1]+=v*np.sin((pan+1)*np.pi/4)
    return out/np.sqrt(np.mean(out**2)+1e-12)*.1
