"""Offline instrumental render. For normal builds, only pack.py is needed."""
import os, sys, subprocess as sp, ctypes as ct
os.environ['OMP_NUM_THREADS']='1'
sys.dont_write_bytecode=True
from score import excerpt
import numpy as np
from pathlib import Path
from scipy import signal as sig

folder=Path(__file__).parent/'src'/'audio'
folder.mkdir(exist_ok=True)
sf=ct.CDLL('libfluidsynth.so.3')
P,I,F,S=ct.c_void_p,ct.c_int,ct.c_double,ct.c_char_p
def fn(name,ret,*params):
    f=getattr(sf,name)
    f.restype=ret
    f.argtypes=params
    return f
sr=32000
settings=fn('new_fluid_settings',P)()
fn('fluid_settings_setnum',I,P,S,F)(settings,b'synth.sample-rate',sr)
for setting in (b'synth.chorus.active',b'synth.reverb.active'):
    fn('fluid_settings_setint',I,P,S,I)(settings,setting,0)
def performance(key):
    rng=np.random.default_rng(267)
    synth=fn('new_fluid_synth',P,P)(settings)
    assert fn('fluid_synth_sfload',I,P,S,I)(synth,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)>=0
    for channel,instrument in enumerate([0,46,49,42,1]):
        fn('fluid_synth_program_change',I,P,I,I)(synth,channel,instrument)
        fn('fluid_synth_cc',I,P,I,I,I)(synth,channel,10,[69,54,64,52,60][channel])
    noteOn=fn('fluid_synth_noteon',I,P,I,I,I)
    noteOff=fn('fluid_synth_noteoff',I,P,I,I)
    write=fn('fluid_synth_write_float',I,P,I,P,I,I,P,I,I)
    notes,tempo=excerpt(key)
    def time(b):
        return int((.14+(b+.092*np.sin(.63*b)-.13*np.sin(.27*b))*60/tempo)*sr)
    events=[]
    for b,e,c,p,v in notes:
        v=round(v*(1+.09*np.sin(.34*b)+.039*np.cos(1.59*b))+rng.normal(0,.8))
        events.append((time(b)+int(sr*rng.normal(0,.006)),c,p,v,b))
        events.append((time(e),c,p,0,b))
    length=max(ev[0] for ev in events)+4*sr
    buf=np.zeros((length,2),'f')
    prev=0
    held={}
    for i,c,p,v,b in sorted(events)+[(length,0,0,0,-1)]:
        if i>prev:
            ptr=buf[prev:].ctypes.data
            assert write(synth,i-prev,ptr,0,2,ptr,1,2)==0
            prev=i
        if v:
            if (c,p) in held:noteOff(synth,c,p)
            held[c,p]=b
            noteOn(synth,c,p,v)
        elif held.get((c,p))==b:
            noteOff(synth,c,p)
            del held[c,p]
    fn('delete_fluid_synth',None,P)(synth)
    dry=sig.sosfilt(sig.butter(2,[44,4250 if key!='snow' else 5400],fs=sr,btype='bandpass',output='sos'),buf,axis=0)
    wet=np.zeros_like(dry)
    t=np.arange(4*sr)/sr
    for i in (0,1):
        a=rng.normal(size=len(t))*np.exp(-t*(1.9 if key in ['vault','coast','snow'] else 2.45))*np.clip((t-.026)/.08,0,1)
        a=sig.sosfilt(sig.butter(1,3100,fs=sr,output='sos'),a)
        a/=np.sqrt(np.sum(a*a))
        for delay,amp in [(.044,.32),(.085,.27),(.136,.21)]:
            a[int((delay+i*.006)*sr)]+=amp
        wet[:,i]=sig.fftconvolve(dry.mean(axis=1),a)[:length]
    def rms(a):return np.sqrt(np.mean(a*a))
    a=dry/rms(dry)+wet/rms(wet)*(.57 if key in ['wood','village'] else .74)
    a=np.tanh(.16*a/rms(a))*.86
    a*=np.minimum(1,np.arange(len(a))[:,None]/(sr*.28))
    a*=np.minimum(1,np.arange(len(a))[::-1,None]/(sr*3))**2
    print(key,len(notes),round(length/sr,1),'seconds',round(20*np.log10(rms(a)),1),'dB, peak',round(abs(a).max(),3),flush=True)
    sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','pipe:0','-codec:a','libmp3lame','-b:a','96k',str(folder/(key+'.mp3'))],input=a.astype('<f4').tobytes(),check=True)
if __name__=='__main__':
    for k in sys.argv[1:] or 'village woods coast snow vault kiln keep'.split():performance(k)
    fn('delete_fluid_settings',None,P)(settings)

