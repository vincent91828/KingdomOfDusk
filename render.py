"""Offline performance of the score. For normal builds, only pack.py is needed.
python render.py [name ...]   renders everything when no name is given.
"""
import os, sys, zlib, subprocess as sp
os.environ['OMP_NUM_THREADS']='1'
sys.dont_write_bytecode=True
from pathlib import Path
from multiprocessing import Pool
import numpy as np
from scipy import signal as sig
from instruments import SR, RINGS, midi, tone, stretch, choir, load

folder=Path(__file__).parent/'src'/'audio'
def sos(kind,hz,order=2):return sig.butter(order,hz,btype=kind,fs=SR,output='sos')
def loudness(a,longest=False):
    """ITU-R BS.1770 K-weighting. Returns gated or loudest 3-second LUFS."""
    f0,Q=1681.97,.7071752;K=np.tan(np.pi*f0/SR);V=10**(3.99984/20);B=V**.4996668;d=1+K/Q+K*K
    x=sig.lfilter([(V+B*K/Q+K*K)/d,2*(K*K-V)/d,(V-B*K/Q+K*K)/d],[1,2*(K*K-1)/d,(1-K/Q+K*K)/d],a,axis=0)
    f0,Q=38.1355,.5003270;K=np.tan(np.pi*f0/SR);d=1+K/Q+K*K
    x=sig.lfilter([1,-2,1],[1,2*(K*K-1)/d,(1-K/Q+K*K)/d],x,axis=0)
    p=np.concatenate([[0],np.cumsum((x**2).sum(axis=1))])
    size=int((3 if longest else .4)*SR);hop=int(.1*SR)
    at=np.arange(0,max(1,len(a)-size),hop);power=(p[np.minimum(at+size,len(a))]-p[at])/size+1e-12
    db=-.691+10*np.log10(power)
    if longest:return db.max()
    keep=power[db>-70];keep=keep[-.691+10*np.log10(keep)>-.691+10*np.log10(keep.mean())-10]
    return -.691+10*np.log10(keep.mean())

def space(seconds,dark,rng,pre=.03,size=1.):
    """A room response. High bands die sooner, both ears hear other walls."""
    n=int((seconds*1.25+pre)*SR);t=np.arange(n)/SR-pre;out=np.zeros((n,2))
    edges=[70,180,400,850,1700,3300,6000,11000]
    for i,(lo,hi) in enumerate(zip(edges,edges[1:])):
        rt=seconds*[1.06,1.1,1,.86,.66,.45,.28][i]*(1 if i<3 else dark**(i-2))
        band=sig.sosfilt(sos('bandpass',[lo,hi]),rng.normal(size=(n,2)),axis=0)
        out+=band/np.sqrt(np.mean(band**2))*np.exp(-6.91*np.clip(t,0,None)/rt)[:,None]*[.7,.95,1,.9,.7,.44,.22][i]
    out*=np.clip(t/(.05*size),0,1)[:,None]**.7
    out/=np.sqrt((out**2).sum(axis=0))
    for j in range(9):
        at=int((pre*.4+size*rng.uniform(.006,.09))*SR)
        out[at,j%2]+=rng.choice([-1,1])*.17*np.exp(-j*.12)
    return out

class Stage:
    """Beats in, two buses out: the instruments and what the room hears."""
    def __init__(self,key,seconds,tempo=60,sway=.05):
        self.rng=np.random.default_rng(zlib.crc32(key.encode()));self.key=key
        self.seconds=seconds;self.n=int(seconds*SR);self.tempo=tempo;self.sway=sway
        self.dry=np.zeros((self.n,2));self.wet=np.zeros((self.n,2))
    def at(self,beat):
        return max(0,(beat+self.sway*np.sin(.71*beat)+self.sway*.7*np.sin(.33*beat+1))*60/self.tempo)
    def add(self,a,start,gain=1,pan=0,far=.4,low=None,high=None):
        i=int(start*SR);a=a[:max(0,self.n-i)]
        if not len(a):return
        if low:a=sig.sosfilt(sos('lowpass',low,1),a,axis=0)
        if high:a=sig.sosfilt(sos('highpass',high),a,axis=0)
        mid,side=a.mean(axis=1,keepdims=True),(a[:,:1]-a[:,1:])/2
        th=(pan+1)*np.pi/4;b=mid*np.array([[np.cos(th),np.sin(th)]])*1.414+side*np.array([[.6,-.6]])
        self.dry[i:i+len(b)]+=b*gain*np.cos(far*np.pi/2)
        self.wet[i:i+len(b)]+=b*gain*np.sin(far*np.pi/2)
    def note(self,name,beat,pitch,beats,vel=.5,pan=0,far=.4,attack=None,release=None,low=None,swell=.25,late=.012):
        start=self.at(beat)+abs(self.rng.normal(0,late));hold=self.at(beat+beats)-self.at(beat)
        ring=name in RINGS
        attack=attack if attack is not None else .003 if ring else .12
        release=release if release is not None else 1.6 if ring else .35
        a=tone(name,pitch,hold+release,self.rng).copy();n=len(a);t=np.arange(n)/SR
        env=np.sin(np.clip(t/max(attack,.001),0,1)*np.pi/2)
        env*=np.cos(np.clip((t-hold)/release,0,1)*np.pi/2)
        if not ring and swell:env*=1-swell+swell*np.sin(np.clip(t/max(hold,.2),0,1)*np.pi)**.8
        soft=low or (None if vel>.75 else 1500+9000*vel**1.3 if name=='piano' else None)
        self.add(a*env[:,None],start,vel*(1+self.rng.normal(0,.035)),pan,far,soft)
    def line(self,name,beat,text,vel=.5,legato=.12,**kw):
        """'D4/1.5 A4/1.5 -/1' . A dash rests, * marks a louder note."""
        count=len(text.split())
        for i,word in enumerate(text.split()):
            p,b=word.split('/');b=float(b);loud=p.endswith('*');p=p.rstrip('*')
            if p!='-':
                arc=.86+.14*np.sin(np.pi*(i+1)/(count+1))+(.12 if loud else 0)
                for q in p.split('+'):self.note(name,beat,q,b+(legato if name not in RINGS else 2.2),vel*arc,**kw)
            beat+=b
        return beat
    def wash(self,parts,start,seconds,gain=.4,pan=0,far=.55,fade=(3,3),low=None,high=None,window=.42,skip=.12,source=3.2):
        """Smear a chord into a held cloud. Times are in seconds."""
        raw=np.zeros((int(source*SR),2))
        for name,pitch,vel in parts:
            a=tone(name,pitch,source+skip,self.rng)[int(skip*SR):];raw[:len(a)]+=a[:len(raw)]*vel
        a=stretch(raw,seconds,self.rng,window);a/=np.sqrt(np.mean(a**2))/.1
        self.add(self.fade(a,*fade),start,gain,pan,far,low,high)
    def sing(self,pitch,start,seconds,gain=.3,vowel='oh',pan=0,far=.6,fade=(1.5,2),low=None,**kw):
        self.add(self.fade(choir(pitch,seconds,self.rng,vowel,**kw),*fade),start,gain,pan,far,low)
    def fade(self,a,rise,fall):
        t=np.arange(len(a))/SR;end=len(a)/SR
        return a*(np.sin(np.clip(t/max(rise,.01),0,1)*np.pi/2)*np.sin(np.clip((end-t)/max(fall,.01),0,1)*np.pi/2))[:,None]
    def hit(self,path,start,gain=.4,pan=0,far=.5,rate=1.,low=None,high=None,seconds=9,reverse=False,smear=0):
        a=load(path)
        if rate!=1:
            from instruments import bend
            a=bend(a,rate)
        a=a[:int(seconds*SR)]
        if smear:a=stretch(a,smear,self.rng,.5);a=self.fade(a,smear*.35,smear*.35)
        else:a=self.fade(a,0,min(1.5,len(a)/SR*.4))
        if reverse:a=a[::-1]
        a=a/np.sqrt(np.mean(a[:SR]**2 if not (smear or reverse) else a**2)+1e-12)*.1
        self.add(a,start,gain,pan,far,low,high)
    def air(self,start,seconds,gain=.05,centre=500,sweep=.5,width=1.6,period=7,pan=0):
        """Moving air or a swell of water, kept well below the instruments."""
        n=int(seconds*SR);t=np.arange(n)/SR;out=np.zeros((n,2));x=self.rng.normal(size=(n,2))
        for k,hz in enumerate(centre*2**np.linspace(-sweep,sweep,5)):
            w=np.exp(-.5*((np.sin(2*np.pi*t/period+self.rng.uniform(0,1))*2+2-k)/.9)**2)
            out+=sig.sosfilt(sos('bandpass',[hz/width**.5,hz*width**.5]),x,axis=0)*w[:,None]
        out/=np.sqrt(np.mean(out**2))/.1
        self.add(self.fade(out,min(5,seconds/3),min(5,seconds/3)),start,gain,pan,.35)
    def master(self,room,level,bed):
        rt,dark,size,mix=room;ir=space(rt,dark,self.rng,.018+.02*size,size)
        wet=np.stack([sig.fftconvolve(self.wet[:,c]+.25*self.wet[:,1-c],ir[:,c])[:self.n] for c in (0,1)],axis=1)
        a=self.dry+wet*mix
        a=sig.sosfilt(sos('highpass',32),a,axis=0)
        # The lowest octave stays centred, small speakers lose nothing else.
        low=sig.sosfiltfilt(sos('lowpass',110,1),a,axis=0);a=a-low+low.mean(axis=1,keepdims=True)
        edge=5 if bed else 3.2
        t=np.arange(self.n)/SR;end=self.n/SR
        rise=np.sin(np.clip(t/(edge if bed else .02),0,1)*np.pi/2);fall=np.sin(np.clip((end-t)/edge,0,1)*np.pi/2)
        a*=(rise*fall)[:,None]
        a*=10**((level-loudness(a,not bed))/20)
        peak=np.abs(a).max()
        if peak>.6:a=np.where(np.abs(a)>.45,np.sign(a)*(.45+.4*np.tanh((np.abs(a)-.45)/.4)),a)
        return a

def save(name,a,bed):
    folder.mkdir(exist_ok=True)
    sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','pipe:0','-ar','32000','-codec:a','libmp3lame',
            '-compression_level','0','-abr','1','-b:a','56k' if bed else '64k','-map_metadata','-1','-id3v2_version','0','-write_xing','0',
            str(folder/(name+'.mp3'))],input=a.astype('<f4').tobytes(),check=True)

def perform(name):
    from score import SCORE
    cue=SCORE[name];bed=name.endswith('_bed') or name=='peril'
    st=Stage(name,cue['seconds'],cue.get('tempo',60),cue.get('sway',.05))
    cue['play'](st)
    a=st.master(cue['room'],cue['level'],bed)
    if os.environ.get('DUSK_WAV'):
        out=Path(os.environ['DUSK_WAV']);out.mkdir(exist_ok=True);np.save(out/(name+'.npy'),a.astype('f4'))
    save(name,a,bed)
    return '%-12s %5.1fs  %6.1f LUFS  %6.1f max  peak %.2f'%(name,len(a)/SR,loudness(a),loudness(a,True),np.abs(a).max())

if __name__=='__main__':
    from score import SCORE
    names=sys.argv[1:] or list(SCORE)
    with Pool(min(4,os.cpu_count() or 1)) as pool:
        for text in pool.imap_unordered(perform,names):print(text,flush=True)
