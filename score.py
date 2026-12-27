"""The score of 《暮鐘之國》. Original music, written for this game.

Lia's lullaby has seven notes and never reaches the eighth:
    D A Bb A F G E (D)
It returns everywhere, in other modes, on other instruments. Only the
ending 'dawn' plays the missing note.

Every place has a quiet bed and separate phrases. The bed leaves out the
third of the scale, so a dusk phrase (minor, worn) and a phrase from
yesterday (brighter, a music box, a flute) both rest on the same bed.
src/soundtrack.js decides when each one is heard.
"""
VCSL='VCSL/Idiophones/Struck Idiophones/'
GIANT='VSCO-2-CE/VSCO 1 Percussion/drums/other/ethnic/giant/mallet/EthnicLargeMallet_hit_'
BASSDRUM='VCSL/Membranophones/Struck Membranophones/Bass Drum 1/BDrumNew_hit_v2_rr1_Sum.wav'
FRAME='VCSL/Membranophones/Struck Membranophones/Frame Drum/HDrumL_Hand_rr1_Sum.wav'
GONG=VCSL+'Gong 1/gong_p.wav'
BOWCYM=VCSL+'Suspended Cymbal 1/susCymb1_bow_7.wav'
BOWCYM2=VCSL+'Suspended Cymbal 1/susCymb1_bow_17.wav'
ANVIL=VCSL+'Anvil/Anvil_Hit1_v1_rr1_Mid.wav'
ANVIL2=VCSL+'Anvil/Anvil_Hit2_v1_rr1_Mid.wav'
TEMPLE=VCSL+'Hand Bells, Nepalese/HB_2.wav'

SCORE={}
# Room: seconds of decay, brightness of the tail, size, level of the tail.
ROOMS=dict(village=(3.2,.8,.8,.55),woods=(4.2,.62,1.3,.7),coast=(4.6,.9,1.5,.65),snow=(6.4,.95,1.7,.85),
           vault=(7.2,.7,1.9,.95),kiln=(4.6,.6,1.4,.75),keep=(7.8,.8,2,.95),peril=(5.6,.6,1.6,.8),dawn=(5.6,.9,1.6,.75))
def cue(name,seconds,tempo=60,level=None,sway=.05):
    def keep(play):
        SCORE[name]=dict(play=play,seconds=seconds,tempo=tempo,sway=sway,room=ROOMS[name.split('_')[0]],
                         level=level if level is not None else -22.5 if name.endswith('_bed') else -16)
        return play
    return keep

# ---------------------------------------------------------------- 暮溪村
# D without a third. A felt piano, a folk harp, a recorder by the river.
@cue('village_bed',44)
def _(o):
    for t,d,ps in [(0,12,['D3','A3']),(10,12,['G2','D3']),(20,12,['C3','G3']),(30,14,['D3','A3'])]:
        for i,p in enumerate(ps):o.note('cello',t,p,d,.17-.02*i,-.3+.5*i,.55,attack=3.2,release=3.4,low=1500,swell=.4)
    for t,d,p in [(2,10,'E4'),(11,10,'A4'),(21,10,'E4'),(31,12,'D4')]:o.note('viola',t,p,d,.19,.3,.6,attack=3.4,release=3.6,low=2600,swell=.4)
    for t,d,p in [(6,9,'D5'),(17,9,'E5'),(28,12,'A4')]:o.note('violins',t,p,d,.1,-.35,.75,attack=3.5,release=4,low=3400,swell=.5)
    o.wash([('folkharp','D4',1),('folkharp','A4',.8),('folkharp','E5',.6)],0,23,.27,-.4,.7,(7,8),4800)
    o.wash([('folkharp','D4',1),('folkharp','G4',.8),('folkharp','A4',.5),('folkharp','D5',.6)],18,26,.27,.4,.7,(8,7),4800)
    o.wash([('glass','A5',1),('glass','D6',.4)],8,28,.07,.1,.8,(9,10),5600)

@cue('village_dusk1',21,52)
def _(o):
    o.line('piano',0,'D4/1.5 A4/1.5 Bb4/1 A4/1 F4/1 G4/1.5 E4/4.5',.52,far=.36,low=2600)
    o.line('piano',0,'D3/3 G2/2 D3/2 C3/1.5 A2/4',.34,far=.4,low=1500,pan=-.15)
    o.line('folkharp',9,'E5/1 A5/1 E6/3',.22,far=.7,pan=.45)
    o.line('cello',7.2,'C3+G3/1.6 A2+E3/5',.14,far=.6,low=1300,attack=1.2,release=1.8,pan=-.3)

@cue('village_dusk2',25,50)
def _(o):
    o.line('recorder',1,'A4/2 C5/1 Bb4/1.5 A4/.5 F4/2 G4/1 A4/1 E4/4',.42,far=.5,pan=.18,low=3600,attack=.09)
    for b,ps in [(0,'D3 A3 D4 F4'),(4,'Bb2 F3 Bb3 D4'),(8,'G2 D3 G3 Bb3'),(12,'A2 E3 A3 B3')]:
        for i,p in enumerate(ps.split()):o.note('folkharp',b+i*.5,p,3.5,.36-.03*i,-.35+.1*i,.4)
    o.line('folkharp',14.6,'E4/.5 A4/.5 E5/2',.2,far=.7,pan=.4)

@cue('village_dusk3',19,48)
def _(o):
    o.line('cello',0,'D3/2 F3/1 E3/3 A3/1 G3/1 E3/3.5',.46,far=.44,pan=-.2,low=2300,attack=.35,release=1.2,legato=.3)
    o.line('viola',3,'A3/3 Bb3/2 B3/4',.14,far=.6,pan=.3,low=2200,attack=1.1,release=1.8)
    o.line('chimes',3.5,'A5/3 E5/1.5 D6/4',.16,far=.75,pan=.4)

@cue('village_past1',21,58)
def _(o):
    # The same lullaby on a small music box, before anything went wrong.
    o.line('vibes',0,'D5/1.5 A5/1.5 B5/1 A5/1 F#5/1 G5/1.5 E5/5',.42,far=.34,pan=.08)
    o.line('kalimba',.02,'D5/1.5 A4/1.5 B4/1 A4/1 F#4/1 G4/1.5 E4/4',.24,far=.34,pan=.16)
    o.line('folkharp',0,'D3/.75 A3/.75 D4/1.5 G3/1 D4/1 D3/1 A3/1 E3/.75 B3/.75 A2/.75 E3/.75 A3/3',.27,far=.4,pan=-.3)
    o.line('glass',8.4,'E6/5',.07,far=.8,attack=1.5,release=2)

@cue('village_past2',23,60)
def _(o):
    o.line('ocarina',1,'F#5/1.5 E5/.5 D5/1 A4/2 B4/1 D5/1 E5/1 F#5/1 E5/4',.36,far=.46,pan=.2,low=3800,attack=.07)
    for b,ps in [(0,'D3 A3 F#4'),(3,'G3 D4 A4'),(6,'B2 F#3 D4'),(9,'E3 B3 G4'),(12,'A2 E3 B3 D4')]:
        for i,p in enumerate(ps.split()):o.note('folkharp',b+i*.5,p,3.4,.34,-.4+.12*i,.36)
    o.line('viola',6,'D4/3 B3/3 A3/5',.12,far=.6,low=2400,attack=1.2,release=2,pan=-.1)

# ---------------------------------------------------------------- 林地
# A, with a flattened second hiding in the dusk. Bowed psaltery, low reeds.
@cue('woods_bed',46)
def _(o):
    for t,d,ps in [(0,13,['A2','E3']),(11,13,['G2','D3']),(22,13,['D3','A3']),(33,13,['A2','E3'])]:
        for i,p in enumerate(ps):o.note('cello',t,p,d,.2,-.35+.7*i,.55,attack=3.6,release=3.8,low=1200,swell=.4)
    o.wash([('psaltery','A5',.7),('psaltery','E5',1),('psaltery','B5',.5)],0,25,.14,.5,.8,(8,9),3800)
    o.wash([('psaltery','D5',.8),('psaltery','A5',.7),('psaltery','E6',.3)],20,26,.14,-.5,.8,(9,8),3800)
    o.wash([('bassrec','A3',1),('bassrec','E4',.7)],6,34,.17,-.1,.7,(10,10),1800)
    o.air(4,38,.035,620,.6,1.9,11,.2)

@cue('woods_dusk1',23,46)
def _(o):
    o.line('psaltery',.5,'A4/1.5 E5/2 F5/1 E5/1 C5/1 D5/1.5 Bb4/5',.5,far=.55,pan=.25,low=5200,attack=.25,release=1.6,legato=.4)
    o.line('bass',0,'A2/6 F2/3 G2/2 Bb2/5',.1,far=.5,low=420,attack=.8,release=1.6)
    o.line('plucked',9.8,'F5/.5 Bb5/3',.13,far=.85,pan=-.6)

@cue('woods_dusk2',24,50)
def _(o):
    # One player calls. Something farther away answers, slightly wrong.
    o.line('bassrec',0,'A3/1 C4/.5 E4/2.5 D4/.5 C4/.5 A3/3',.5,far=.4,pan=-.45,low=2300,attack=.07)
    o.line('ocarina',7,'A4/1 C5/.5 E5/2.5 Eb5/.5 C5/.5 Bb4/4',.22,far=.92,pan=.65,low=1800,attack=.12)
    o.wash([('cello','A2',1),('cello','Eb3',.4)],9,14,.07,.1,.8,(5,8),900)

@cue('woods_dusk3',22,56)
def _(o):
    # A crooked five-beat step on plucked strings, like someone counting.
    seq=['A3 E4 A4 E4 Bb4','A3 E4 C5 E4 A4','F3 C4 A4 C4 G4','G3 D4 Bb4 D4 -']
    for j,bar in enumerate(seq):
        for i,p in enumerate(bar.split()):
            if p!='-':o.note('folkharp',j*3.4+i*.62,p,3,.36-.05*(i%2),-.3+.14*i,.42,low=3600)
    o.line('bassoon',2,'E3/3 F3/2.4 E3/2 D3/5',.26,far=.55,pan=.35,low=1500,attack=.4,release=1.6)

@cue('woods_past1',22,58)
def _(o):
    o.line('flute',.5,'A4/1 E5/2 F#5/1 E5/1 C5/1 D5/1.5 B4/4.5',.36,far=.46,pan=.2,low=4200,attack=.1,legato=.2)
    for b,ps in [(0,'A2 E3 A3 C4'),(3,'D3 A3 D4 F#4'),(6,'F3 C4 E4 A4'),(9,'G3 B3 D4 G4'),(12,'E3 B3 E4')]:
        for i,p in enumerate(ps.split()):o.note('folkharp',b+i*.4,p,3.4,.32,-.45+.15*i,.4)

@cue('woods_past2',20,62)
def _(o):
    for i,p in enumerate('A4 E4 B4 E4 C5 E4 D5 E4 A4 E4 F#4 D4 G4 D4 E4'.split()):o.note('kalimba',i*.75,p,3,.34 if i%2 else .44,.3 if i%2 else -.2,.35)
    o.line('clarinet',3,'E4/2 D4/1 C4/2 B3/1 A3/1.5 B3/4',.26,far=.55,pan=-.35,low=2200,attack=.2,release=1.4)

# ---------------------------------------------------------------- 海岸
# F, open to the horizon. Strings swell and withdraw like a slow tide.
@cue('coast_bed',48)
def _(o):
    for k in range(6):
        t=k*7.4;ps=[('F2','C3','G4'),('F2','C3','D4'),('D2','A2','E4'),('C2','G2','D4'),('D2','A2','E4'),('F2','C3','G4')][k]
        o.note('cello',t,ps[0],7.5,.27,-.2,.5,attack=3.4,release=4,low=1200,swell=.7)
        o.note('cello',t+.6,ps[1],7,.24,.2,.5,attack=3.4,release=4,low=1300,swell=.7)
        o.note('violins',t+1,ps[2],6.4,.17,.45-.3*(k%3),.7,attack=3.2,release=4,low=2700,swell=.7)
    o.wash([('oldorgan','C4',.8),('oldorgan','G4',.7),('oldorgan','D5',.4)],0,26,.11,-.4,.7,(8,9),2400)
    o.wash([('oldorgan','A3',.8),('oldorgan','E4',.7),('oldorgan','G4',.5)],21,27,.11,.4,.7,(9,8),2400)
    o.air(0,48,.06,430,1.1,2,7.4,-.1)

@cue('coast_dusk1',24,48)
def _(o):
    o.line('violin',.5,'F4/1.5 C5/2 D5/1 C5/1 A4/1 B4/1.5 G4/5',.34,far=.55,pan=.22,low=3300,attack=.3,release=1.4,legato=.35)
    o.line('oldorgan',0,'F3+C4/4 D3+A3/3 A2+E3/2.5 G2+D3/6',.11,far=.6,pan=-.25,low=1700,attack=1,release=2)

@cue('coast_dusk2',26,50)
def _(o):
    # A buoy keeps no time. A horn asks after a ship.
    for b,p,v in [(0,'C5',.3),(2.7,'G4',.22),(4.1,'C5',.27),(8.2,'E5',.18),(9.4,'C5',.26),(13.3,'G4',.2),(15,'C5',.2)]:
        o.note('chimes',b,p,4,v,.55,.72)
    o.line('horn',4,'C3/1 F3/3 E3/1 D3/1.5 A2/1.5 G2/5',.36,far=.68,pan=-.35,low=1100,attack=.25,release=1.6)

@cue('coast_dusk3',22,54)
def _(o):
    o.line('piano',0,'A4/1 G4/1 E4/2.5 D4/.5 E4/1 C4/3 B3/1 A3/1 G3/4',.42,far=.46,low=2500,pan=.1)
    o.line('piano',0,'F2/4.5 C3/4.5 D2/2 G2/4',.32,far=.42,low=1200,pan=-.2)
    o.line('viola',4,'E4/5 F4/2 D4/4',.12,far=.65,pan=.35,low=2200,attack=1.4,release=2)

@cue('coast_past1',23,66)
def _(o):
    for k,ps in enumerate(['F3 C4 A4 G4 C4 A3','D3 A3 F4 E4 A3 F3','Bb2 F3 D4 C5 F4 D4','C3 G3 E4 D4 G3 E4']):
        for i,p in enumerate(ps.split()):o.note('harp',k*3.4+i*.55,p,3,.34-.02*i,-.4+.14*i,.4)
    o.note('harp',13.6,'F2',5,.3,-.3,.4);o.note('harp',14.1,'C4',5,.24,0,.45);o.note('harp',14.6,'G4',5,.22,.2,.5)
    o.line('flute',1.1,'C5/1.6 A5/1.8 G5/1.7 F5/1.7 E5/1.7 D5/1.7 E5/1.7 G5/4.5',.3,far=.5,pan=.25,low=4300,attack=.14,legato=.25)

@cue('coast_past2',21,54)
def _(o):
    o.line('vibes',0,'F4/1.5 C5/1.5 D5/1 C5/1 A4/1 Bb4/1.5 G4/5',.38,far=.44,pan=.12)
    o.line('viola',0,'F3+A3/4 Bb3+D4/3 A3+C4/2.5 C4+E4/5',.14,far=.55,pan=-.3,low=2400,attack=.9,release=1.8)
    o.line('glass',9,'C6/6',.07,far=.8,attack=1.8,release=2.4)

# ---------------------------------------------------------------- 雪嶺
# E and B, far apart. Glass, wind, a piano leaving footprints.
@cue('snow_bed',48)
def _(o):
    for t,d,p in [(0,18,'E3'),(15,18,'A2'),(30,18,'E3')]:o.note('cello',t,p,d,.2,-.2,.6,attack=5,release=5,low=900)
    o.wash([('glass','B5',.8),('glass','E6',.6)],0,28,.15,-.45,.85,(9,10),6000)
    o.wash([('glass','F#5',.8),('glass','B5',.6)],20,28,.13,.45,.85,(10,9),6000)
    o.wash([('violins','B4',1),('violins','F#5',.7)],4,24,.12,.3,.85,(9,9),3800)
    o.wash([('violins','A4',1),('violins','E5',.7)],22,24,.12,-.3,.85,(9,9),3800)
    o.air(0,24,.1,700,.7,1.35,13,-.35);o.air(18,30,.1,820,.7,1.35,17,.35)

@cue('snow_dusk1',25,40)
def _(o):
    # Single prints in the snow, then a stop.
    o.line('piano',0,'E5/1.5 B5/1.5 C6/1 B5/1 G5/1 A5/1.5 F#5/5',.38,far=.62,low=4200,pan=.15)
    o.line('piano',4,'E2/4.5 B2/5',.25,far=.5,low=800,pan=-.2)
    o.line('bowedvibe',8,'F#5/6',.1,far=.85,pan=-.4,attack=1.5)

@cue('snow_dusk2',25,46)
def _(o):
    o.line('violin',0,'B4/3 C5/1 G4/2.5 A4/1.5 F#4/3 E5/1 D#5/4',.27,far=.68,pan=.3,low=2900,attack=.6,release=1.8,legato=.4)
    o.sing('E3',3,17,.13,'oo',-.3,.8,(4,6),900);o.sing('B3',5,15,.1,'oo',.3,.85,(4,6),1100)

@cue('snow_dusk3',24,44)
def _(o):
    # A bell from the far side of the pass, almost lost in the weather.
    for b,p,v in [(0,'E4',.4),(4.5,'E4',.27),(9,'C4',.33)]:o.note('bells',b,p,7,v,-.45,.88,low=1500)
    o.line('chimes',2,'B5/1 G5/3 F#5/1.4 E5/3 G5/1 A5/4',.17,far=.8,pan=.4)

@cue('snow_past1',22,58)
def _(o):
    o.line('chimes',0,'E5/1.5 B5/1.5 C#6/1 B5/1 G#5/1 A5/1.5 F#5/5',.36,far=.58,pan=.1)
    for b,ps in [(0,'E3 B3 E4'),(3,'A3 E4 C#5'),(6,'C#3 G#3 E4'),(8.5,'B2 F#3 B3 E4')]:
        for i,p in enumerate(ps.split()):o.note('harp',b+i*.5,p,3.5,.28,-.4+.13*i,.45)

@cue('snow_past2',23,54)
def _(o):
    o.line('oboe',.5,'B4/1.5 E5/1.5 F#5/1 G#5/2 F#5/1 E5/1 C#5/1.5 B4/4',.26,far=.55,pan=-.2,low=3400,attack=.18,release=1.2,legato=.2)
    o.line('viola',0,'E3+G#3/4 A3+C#4/4 C#4+E4/3 B3+F#4/4',.13,far=.6,pan=.25,low=2300,attack=1.1,release=2)

# ---------------------------------------------------------------- 礦坑與地脈
# C sharp under a great weight of stone. Bowed metal, drops, a lost shift.
@cue('vault_bed',48)
def _(o):
    for t,d,p,q in [(0,19,'C#2','C#3'),(15,19,'A1','E3'),(30,18,'C#2','G#3')]:
        o.note('bass',t,p,d,.24,0,.4,attack=5,release=5,low=420);o.note('pedal',t+1,q,d-1,.1,-.2,.6,attack=5,release=5,low=600)
    o.wash([('bowedvibe','G#4',.8),('bowedvibe','D#5',.5)],0,28,.19,.4,.85,(9,10),3200)
    o.wash([('bowedvibe','C#4',.8),('bowedvibe','A4',.35)],22,26,.18,-.4,.85,(10,9),2800)
    o.hit(GONG,3,.1,-.2,.8,.75,900,smear=24);o.hit(BOWCYM,25,.035,.5,.9,.5,3200,smear=19)

@cue('vault_dusk1',26,42)
def _(o):
    o.line('bowedvibe',0,'C#4/2 G#4/2 A4/1.5 G#4/1.5 E4/1.5 F#4/2 D#4/5',.36,far=.68,pan=.2,attack=.3,release=2.2,low=3200)
    o.line('bass',3.5,'A1/3.5 C#2/1.5 G#1/6',.19,far=.5,low=380,attack=1.2,release=2)

@cue('vault_dusk2',21,60)
def _(o):
    # Water keeps falling in the dark. Each drop comes back twice.
    for t,p,v in [(0,'G#5',.42),(1.7,'D#5',.33),(2.3,'C#5',.3),(5.1,'E5',.4),(6.9,'G#5',.3),(9.4,'A5',.4),(10.2,'D#5',.34),(12.9,'C#4',.36)]:
        for k,(d,g) in enumerate([(0,1),(.43,.34),(.91,.15)]):
            o.note('marimba',t+d,p,2,v*g,(-.5,.55,-.7)[k]*(1 if t%2<1 else -1),.55+.16*k,late=.002)
    o.hit(BOWCYM2,6.5,.022,-.4,.85,.42,2500,seconds=10,reverse=True)
    o.sing('C#3',8,12,.032,'mm',.1,.9,(4,6),700)

@cue('vault_dusk3',24,46)
def _(o):
    o.line('cello',0,'C#3/3 E3/1 D#3/3 A2/3 G#2/5',.38,far=.55,pan=-.25,low=1100,attack=.7,release=1.8,legato=.3)
    o.line('vibes',4,'G#4/.7 D#5/3 A4/.7 E5/3 D#5/4',.18,far=.75,pan=.45)
    o.hit(BASSDRUM,0,.24,0,.7,.8,200)

@cue('vault_past1',21,60)
def _(o):
    # The day shift walks down, still in step.
    for i,p in enumerate('C#4 G#4 E4 G#4 B3 F#4 D#4 F#4 A3 E4 C#4 E4 G#3 D#4 G#4'.split()):o.note('marimba',i*.8,p,2.6,.34+.1*(i%4==0),(-.3,.1,.35,.1)[i%4],.42)
    for b in (0,3.2,6.4,9.6):o.hit(FRAME,b,.05,-.1,.5,.9,420,seconds=1.2)
    o.line('clarinet',3.2,'E4/3.2 D#4/3.2 C#4/3.2 D#4/4',.2,far=.6,pan=.3,low=1900,attack=.4,release=1.8)

@cue('vault_past2',22,50)
def _(o):
    o.line('horn',0,'C#3/1.5 G#3/2 A3/1 G#3/1 E3/1 F#3/1.5 D#3/5',.36,far=.6,pan=-.2,low=1300,attack=.2,release=1.4,legato=.2)
    o.line('cello',0,'A2+E3/4.5 C#3+G#3/3 G#2+D#3/6',.14,far=.55,pan=.25,low=1100,attack=1.2,release=2)

# ---------------------------------------------------------------- 熔爐
# G, with a half step that never cools. A bellows, chains, a far anvil.
@cue('kiln_bed',44)
def _(o):
    for k,p in enumerate(['G2','G2','C3','G2','D3']):o.note('cello',k*8.6,p,9.4,.25,-.2,.45,attack=3.2,release=3.6,low=900,swell=.75)
    for k,p in enumerate(['G1','G1','C2','G1','D2']):o.note('bass',k*8.6+.4,p,9,.24,.1,.4,attack=3.2,release=3.6,low=330,swell=.75)
    o.wash([('horn','D3',1),('horn','G3',.7)],3,24,.23,.35,.7,(8,8),1200)
    o.wash([('horn','C3',.9),('horn','G3',.8)],20,23,.23,-.35,.7,(8,8),1200)
    o.hit(ANVIL,2,.045,.5,.9,.38,1500,smear=21);o.hit(ANVIL2,21,.045,-.5,.9,.33,1500,smear=21)
    o.air(0,44,.06,190,.5,1.8,8.6,0)
    for t in (6.4,15,23.6,32.2):o.hit(BASSDRUM,t,.17,0,.6,.72,150)

@cue('kiln_dusk1',23,46)
def _(o):
    o.line('horn',0,'G2/1.5 D3/2 Eb3/1 D3/1 Bb2/1 C3/1.5 Ab2/5',.44,far=.55,pan=-.2,low=950,attack=.18,release=1.5,legato=.2)
    o.line('cello',4.5,'C3/3 Ab2+Eb3/6',.16,far=.55,pan=.3,low=900,attack=1.1,release=2)
    o.hit(GIANT+'pp_1.wav',0,.22,0,.6,.8,300);o.hit(GIANT+'pp_1.wav',11.6,.18,.1,.7,.75,260)

@cue('kiln_dusk2',21,60)
def _(o):
    # Three uneven blows from a forge nobody is standing at.
    for t0 in (0,6.6,13):
        for d,r,g in [(0,.62,.15),(1.15,.62,.1),(1.75,.55,.13)]:o.hit(ANVIL if d!=1.15 else ANVIL2,t0+d,g,.45,.86,r,1900,seconds=5)
    o.line('bassoon',2.4,'D3/2.5 Eb3/1 Bb2/3 C3/1 Ab2/2 G2/5',.32,far=.52,pan=-.3,low=1100,attack=.3,release=1.6)

@cue('kiln_dusk3',22,48)
def _(o):
    o.line('viola',0,'G3/3 Ab3/1.5 G3/2 F3/1 Eb3/2 D3/4',.3,far=.55,pan=.3,low=1700,attack=.5,release=1.6,legato=.3)
    o.line('plucked',1.5,'D5/.5 Ab5/3.5 D5/.5 G5/3.5 C5/.5 Ab5/3',.16,far=.8,pan=-.45,low=2600)
    o.sing('G2',2,17,.13,'mm',-.1,.75,(5,6),600)

@cue('kiln_past1',21,66)
def _(o):
    # A working song. The drum still has hands on it.
    for b in range(0,15,3):
        o.hit(FRAME,o.at(b),.09,-.15,.45,.95,600,seconds=1.2);o.hit(FRAME,o.at(b+2),.04,-.1,.5,1.2,700,seconds=.9)
    o.line('clarinet',0,'G3/1.5 D4/1.5 E4/1 D4/1 B3/1 C4/1.5 A3/1.5 B3/1 G3/1 A3/4.5',.36,far=.46,pan=.2,low=2300,attack=.1,legato=.15)
    o.line('folkharp',0,'G2/1 D3/1 G3/1 C3/1 G3/1 C4/1 E3/1 B3/1 E4/1 D3/1 A3/1 D4/1 D3/1 A3/3',.27,far=.4,pan=-.35)

@cue('kiln_past2',21,48)
def _(o):
    for name,text,pan in [('horn','D3/2 E3/2 G3/2 F#3/2 E3/2 D3/4',-.3),('horn','B2/2 C3/2 B2/2 A2/2 C3/2 A2/4',.1),('cello','G2/2 C3/2 E2/2 D3/2 A2/2 D2/4',.3)]:
        o.line(name,0,text,.28,far=.55,pan=pan,low=1300,attack=.4,release=1.5,legato=.3)

# ---------------------------------------------------------------- 王城與教堂
# C. An old organ, a choir that has forgotten what it was praying for.
@cue('keep_bed',48)
def _(o):
    for t,d,p,q in [(0,19,'C2','C3'),(15,19,'F2','C3'),(30,18,'C2','C3')]:o.note('pedal',t,p,d,.2,0,.6,attack=5,release=5,low=420);o.note('oldorgan',t,q,d,.12,-.1,.7,attack=5,release=5,low=900)
    o.sing('C3',0,26,.15,'oo',-.35,.8,(7,8),900,spread=15);o.sing('G3',6,24,.12,'oo',.35,.8,(7,8),1200,spread=15)
    o.sing('C3',24,24,.15,'oh',.3,.8,(8,7),900,spread=15);o.sing('F3',26,20,.1,'oo',-.3,.85,(7,8),1100,spread=17)
    o.wash([('organ','G4',1),('organ','D5',.5)],10,30,.11,.1,.85,(10,10),2800)

@cue('keep_dusk1',27,40)
def _(o):
    # The lullaby as a hymn. Every chord is a true chord, none belong together.
    o.line('oldorgan',0,'C4/1.5 G4/1.5 Ab4/1 G4/1 Eb4/1 F4/1.5 D4/5',.34,far=.6,pan=.05,low=3000,attack=.09,release=.7)
    o.line('oldorgan',0,'C3+G3+Eb4/3 Ab2+Eb3+B3/2 C3+G3/1 B2+F#3+D4/1.5 G2+D3+Bb3/5',.12,far=.65,pan=-.15,low=1500,attack=.2,release=.9)
    o.line('pedal',0,'C2/3 Ab2/2 C2/1 B2/1.5 G2/5',.14,far=.55,low=500,attack=.3,release=1.2)

@cue('keep_dusk2',26,60)
def _(o):
    # A chant in one voice. The last breath sinks out of tune.
    t=0
    for p,d in [('C3',2.2),('Db3',1.1),('C3',2.6),('Eb3',1.2),('F3',1.3),('Eb3',1.1),('Db3',2.4),('C3',3)]:
        o.sing(p,t,d+.8,.34,'oh',-.1,.62,(.35,.8),1900,singers=9,spread=13);t+=d
    o.sing('C3',t,7.5,.26,'oo',.1,.75,(.8,4.5),1000,singers=9,spread=22,glide=-1.1)
    o.sing('G2',5,17,.16,'mm',.15,.75,(4,7),600)

@cue('keep_dusk3',25,60)
def _(o):
    for t,p,v in [(0,'C4',.42),(5.2,'C4',.32),(10.4,'Db4',.36)]:o.note('bells',t,p,9,v,-.2,.78,low=2000)
    o.wash([('oldorgan','C4',1),('oldorgan','Eb4',.8),('oldorgan','F#4',.6)],3,15,.15,.3,.8,(6,7),1700)
    o.sing('Eb4',8,12,.09,'ah',-.4,.92,(5,6),1700,spread=20,glide=-.5)

@cue('keep_past1',25,50)
def _(o):
    o.line('organ',0,'C4/1.5 G4/1.5 A4/1 G4/1 E4/1 F4/1.5 D4/1.5 E4/1.5 D4/4',.3,far=.6,low=3600,attack=.1,release=.7)
    o.line('organ',0,'E3+C4/3 F3+C4/2 G3+C4/1 A3+C4/1.5 G3+B3/1.5 A3+C4/1.5 G3+B3/4',.12,far=.65,pan=-.1,low=2300,attack=.2,release=.9)
    o.line('pedal',0,'C2/3 F2/2 E2/1 D2/1.5 G2/1.5 A2/1.5 G2/4',.12,far=.55,low=600,attack=.2,release=1)

@cue('keep_past2',24,60)
def _(o):
    for t,d,chord in [(0,5,'C4 E4 G4'),(4.4,5,'A3 E4 C5'),(8.8,5,'F3 C4 A4'),(13.2,8,'G3 D4 B4')]:
        for i,p in enumerate(chord.split()):o.sing(p,t,d+.6,.17,'ah',(-.45,.05,.5)[i],.72,(1.2,1.6),2600,singers=6,spread=8)
    for t,p in [(1.4,'G5'),(2,'E5'),(5.8,'C6'),(6.4,'A5'),(10.2,'A5'),(10.8,'F5'),(14.8,'D5'),(15.4,'G5')]:o.note('harp',t,p,4,.2,.35,.65)

# ---------------------------------------------------------------- 魔物逼近
# No tune at all. A pulse, a wrong interval, breath behind you.
@cue('peril',40,level=-17)
def _(o):
    for t,d in [(0,17),(13,17),(26,14)]:
        o.note('bass',t,'D1',d,.42,0,.35,attack=4,release=4,low=300);o.note('cello',t,'D2',d,.3,-.3,.45,attack=4,release=4,low=520)
        o.note('cello',t+3,'Eb2',d-3,.24,.3,.5,attack=5,release=4,low=520)
    o.sing('D3',2,17,.14,'oo',-.5,.8,(7,7),900,spread=30,glide=1.2);o.sing('Ab3',9,17,.1,'ah',.5,.85,(8,7),1200,spread=32,glide=-1.4)
    o.sing('D3',21,18,.14,'mm',.4,.8,(7,7),900,spread=30,glide=1.6)
    o.hit(BOWCYM,0,.05,.6,.8,.5,3800,smear=20);o.hit(BOWCYM2,19,.05,-.6,.8,.45,3400,smear=20);o.hit(GONG,6,.14,0,.7,.55,700,smear=28)
    t=1.5
    while t<37:
        o.hit(GIANT+'pp_1.wav',t,.36,0,.4,.62,190,seconds=3);o.hit(GIANT+'pp_1.wav',t+.42,.2,0,.45,.58,170,seconds=3);t+=2.7

# ---------------------------------------------------------------- 第八個音
@cue('dawn',38,54,-15.5)
def _(o):
    o.line('piano',0,'D4/1.5 A4/1.5 B4/1 A4/1 F#4/1 G4/1.5 E4/3',.46,far=.36,low=3000)
    o.line('folkharp',0,'D3/.75 A3/.75 D4/1.5 G3/1 D4/1 D3/1 A3/1 E3/.75 B3/.75 A2/.75 E3/.75 A3/1.5',.28,far=.4,pan=-.35)
    b=10.5
    o.line('flute',b,'D5/1.5 A5/1.5 B5/1 A5/1 F#5/1 G5/1.5 E5/3 D5/6',.36,far=.46,pan=.2,low=4600,attack=.09,legato=.2)
    o.line('violins',b,'D4+F#4/3 G4+B4/2 F#4+A4/1 E4+B4/1.5 E4+A4/3 D4+F#4/6.5',.17,far=.5,pan=-.2,low=3200,attack=.7,release=2)
    o.line('cello',b,'D3/3 G2/2 B2/1 E2/1.5 A2/3 D2+A2/6.5',.22,far=.45,pan=.15,low=1500,attack=.5,release=2)
    o.line('piano',b,'D3/1 A3/1 F#4/1 G3/1 D4/1 B3/1 E3/1.5 A2/1 E3/1 A3/1 D3/.5 A3/.5 D4/.5 F#4/.5 A4/4',.32,far=.4,low=2600)
    end=o.at(b+10.5)
    for p,g,x in [('D3',.13,-.3),('A3',.1,.3),('F#4',.08,0)]:o.sing(p,end-3,o.seconds-end+2,g,'ah',x,.8,(4,5),2400)
    o.note('bells',b+10.5,'D4',8,.42,-.1,.7);o.note('bells',b+10.52,'D5',8,.2,.2,.8)


