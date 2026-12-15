"""Render non-musical foley. Source and attribution in SOUND.md."""
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
import subprocess as sp
F=24000
out=Path(__file__).parent/'src'/'audio'
out.mkdir(exist_ok=True)
rng=np.random.default_rng(23)
def read(k):
    name='/usr/share/sounds/freedesktop/stereo/'+k+'.oga'
    return np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',name,'-ac','1','-ar',str(F),'-f','f32le','pipe:1']),'<f4')
paper,bell=read('trash-empty'),read('bell')
def filtered(a,lo,hi):
    return sosfilt(butter(2,[lo,hi],fs=F,output='sos',btype='bandpass'),a)
def tline(seconds):return np.arange(round(F*seconds))/F
def make(name,dur,*layers):
    t=tline(dur)
    mix=t*0
    for onset,source,offset,rate,lo,hi,attack,decay,level in layers:
        x=t-onset
        if source is None:a=rng.standard_normal(len(t))
        else:a=np.interp((offset+x*rate)*F,np.arange(len(source)),source,left=0,right=0)
        a=filtered(a,lo,hi)
        a*=np.clip(x/attack,0,1)**1.23*np.exp(-np.maximum(0,x-attack)/decay)
        mix+=level*a/(np.max(abs(a))+1e-9)
    # Short early reflections, damped late field. No pure tone on a hit.
    ir=filtered(rng.standard_normal(len(t)),110,3100)*np.exp(-t/(.48 if name=='bell' else .053))*(t>.018)
    mix+=fftconvolve(mix,ir)[:len(t)]*(.43 if name=='bell' else .105)/np.linalg.norm(ir)
    mix=filtered(mix,42,5750)*np.clip((dur-t)/min(.09,.24*dur),0,1)**2
    mix=.88*np.tanh(1.42*mix/np.max(abs(mix)))
    mix[:36]*=np.linspace(0,1,36)
    (out/('fx_'+name+'.pcm')).write_bytes((mix*32767).astype('<i2').tobytes())
def body(level=1):return (0,None,0,1,66,186,.008,.048,level)
def strike(level=1):return (0,paper,.52,.91,410,2550,.003,.017,level)
def edge(level,rate):return (.006,bell,.021,rate,360,3980,.0009,.033,level)
def grain(pitch,level):return (.005,paper,.29,pitch,180,2000,.002,.043,level)
def drag(level=1):return (0,paper,.134,.74,144,1370,.044,.049,level)
make('thump',.26,body(),grain(.45,.26),strike(.21))
make('chop',.27,strike(.98),grain(.79,.82),body(.94),drag(.39))
make('stone',.37,body(),grain(.52,1),strike(.48),(.061,paper,.72,.72,290,1720,.004,.065,.4))
make('bone',.245,strike(1),grain(1.3,.72),body(.68),(.044,paper,.51,.7,300,1590,.002,.015,.41))
make('gel',.28,body(.87),grain(.67,1),(.026,paper,.51,.75,270,1800,.016,.031,.62))
make('crush',.61,body(1.4),strike(.59),grain(.42,.71),(.018,None,0,1,54,101,.011,.114,1),(.05,paper,.54,.81,270,1670,.013,.11,.41))
make('metal',.32,strike(.84),body(.8),grain(1,.81),edge(.44,1.18),edge(.16,.79))
make('guard',.34,strike(.76),body(.57),grain(.6,.83),edge(.43,.93),edge(.26,1.51))
make('break',.55,strike(),grain(1.24,.82),edge(.4,1.35),(.045,paper,.275,1.11,1190,4290,.004,.105,.66))
make('forge',.54,body(.73),strike(1),edge(.81,1.23),edge(.26,.64),grain(.49,.6))
make('loot',.33,edge(.54,1.44),grain(1.45,.43),(.014,paper,.16,1.22,1800,4620,.012,.05,.57))
for name,lo,hi,rise,tail in [('heave',90,480,.079,.066),('air',170,990,.05,.041),('fast',360,1790,.025,.026),('veil',190,1360,.085,.073),('venom',590,2400,.06,.065),('chill',570,2750,.106,.095)]:
    make(name,.38,(0,None,0,0,lo,hi,rise,tail,1),(0,paper,.26,.6,lo,hi*1.2,rise,tail*1.12,.64))
make('bell',3.9,body(.59),strike(.38),(.001,bell,.02,.36,60,1610,.002,.17,1),(.009,bell,.02,.245,70,1670,.006,.201,.52))

