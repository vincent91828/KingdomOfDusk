"""Excerpts from historical public-domain scores, for the seven locations.
Game reductions: octave transfers, phrase repeats, tempo, articulation and
orchestration. Only material from the stated passage is used in each cue.
See SOUND.md for editions. No sampled performance of a piece is used.
"""
from math import sin

def excerpt(key):
    notes=[]
    def add(beat, pitches, duration, ch=0, velocity=51):
        if isinstance(pitches,int):pitches=[pitches]
        for i,p in enumerate(pitches):
            notes.append((beat+i*.014,beat+duration,ch,p,velocity))
    # 0 soft piano, 1 harp, 2 slow strings, 3 cello, 4 warm piano.
    if key=='village':
        # E. Satie, Gymnopédie 1. Introduction and first phrase, bars 1-9.
        tempo=48
        for m in range(16):
            t=3*m
            bass,upper=(43,[59,62,66]) if m%2==0 else (38,[57,61,66])
            add(t,bass,2.95,0,46)
            add(t+1,upper,1.96,0 if m<10 else 1,42)
            if m>=4:add(t,bass,2.97,2,27)
        for j,t in enumerate((13,31)):
            for i,p in enumerate([78,81,79,78,73,71,73,74,69]):
                add(t+i,p,1.37 if i!=8 else 5.6,0 if j==0 else 4,[57,53,58,55,51,49,53,56,49][i])
    elif key=='woods':
        # E. Satie, Gnossienne 1. F minor pedal and opening arabesque.
        tempo=52
        for n in range(12):
            t=n*4
            add(t,41,3.9,0,44)
            add(t+1,[60,65,68],2.92,1,39)
            if n>3:add(t+1,[60,65,68],2.87,2,22)
        for n,t in enumerate((4,20,36)):
            for b,p,d in [(0,72,1.9),(2,75,.85),(3,74,.37),(3.45,71,.5),(4,72,1.97),
                          (6,75,.85),(7,74,.43),(7.45,71,.48),(8,65,3.9)]:
                add(t+b,p,d,0 if n!=1 else 1,52 if b<7 else 46)
    elif key=='coast':
        # C. Debussy, Clair de lune, first four bars (9/8).
        tempo=77 # eighths
        for i in range(2):
            base=i*36
            for j,(left,mel) in enumerate([
                ([65,68],[(2,[77,80]),(6,[73,77])]),
                ([66,69],[(0,[73,77]),(1,[72,75]),(2,[73,77]),(3,[72,75])]),
                ([65,68],[(0,[72,75]),(1,[70,73]),(2,[72,75]),(3,73),(4.5,77),(6,77),(7.5,73)]),
                ([63,66],[(0,[70,73]),(1,[68,72]),(2,[70,73]),(3,[68,72])])]):
                t=base+j*9
                add(t+int(j==0),left,8.98-int(j==0),1 if not i else 0,41)
                add(t+int(j==0),left,8.9-int(j==0),2,24)
                for (b,p),(b2,_) in zip(mel,mel[1:]+[(9,None)]):
                    add(t+b,p,b2-b+.36,0 if not i else 1,48)
    elif key=='snow':
        # C. Debussy, Des pas sur la neige. Opening ostinato over D pedal.
        tempo=41
        for j in range(9):
            t=j*4
            add(t,50,3.97,2 if 2<=j<=6 else 0,30 if 2<=j<=6 else 42)
            for i in [0,2]:
                for b,p,d,v in [(0,62,.24,41),(.25,64,.74,47),(1,64,.24,39),(1.25,65,.74,44)]:
                    add(t+i+b,p,d,1 if 3<=j<=5 else 0,v)
    elif key=='vault':
        # J. S. Bach, BWV 1007 Prelude, bars 1-4. Lowered by a fifth.
        tempo=41
        for j in range(8):
            a,b,c=[(50,59,57),(52,60,59),(54,60,59),(50,59,57)][j%4]
            for i,p in enumerate([43,a,b,c,b,a,b,a]*2):
                t=j*4+i/4
                add(t,p-7,.52,1 if j<4 else 4,48 if i%8 else 57)
                if i%8==0:add(t,p-7,1.99,3,39)
    elif key=='kiln':
        # F. Chopin, Op. 28 no.20, opening phrase. Chordal reduction.
        tempo=38
        for repeat in (0,16):
            for beat,(root,notes1) in enumerate([
                    (36,[55,60,63,67]),(41,[56,60,63,68]),(43,[55,59,62,65]),(36,[55,60,63]),
                    (32,[51,56,60,63]),(37,[53,56,61,65]),(39,[55,58,61,63]),(32,[51,56,60]),
                    (43,[53,55,59,62]),(36,[52,55,58,60]),(41,[53,56,60]),(36,[51,55,60]),
                    (38,[50,54,57,60]),(31,[50,55,59]),(38,[50,54,57,60]),(31,[50,55,59])]):
                t=repeat+beat
                add(t,root,.99,3 if repeat else 0,42)
                add(t,notes1,.99,0 if repeat else 4,42 if repeat else 47)
                add(t,notes1,.98,2,23)
    elif key=='keep':
        # F. Chopin, Op.28 no.4, an expanded opening sigh with the first
        # four bars of descending inner voices, in half-time.
        tempo=41
        for start in (0,17):
            add(start,59,.74,0,43)
            add(start+.75,71,.26,0,47)
            for j,harmony in enumerate([
                [[55,59,64]]*8,
                [[54,57,64]]*4+[[54,57,63]]*4,
                [[53,57,63]]*2+[[53,57,62]]*4+[[53,56,62]]*2,
                [[52,56,62]]*4+[[52,55,62]]*2+[[52,55,61]]*2]):
                t=start+1+4*j
                for i,chord in enumerate(harmony):
                    add(t+.5*i,chord,.49,0 if not start else 1,35 if i%2 else 39)
                add(t,71,2.98,0,50)
                add(t+3,72,.99,0,45)
                if start:add(t,harmony[0][0],3.94,2,27)
    else:raise KeyError(key)
    return notes,tempo

