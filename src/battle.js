// Battle playback. A rehearsal never receives the encounter's settle closure.
let film=null,mapCut=null;
function playClash(d,done){
 if(film)return;
 if(playback===2){done();return}
 // Slay trivial foes on the field, without interrupting travel.
 if(!d.lethal&&!d.boss&&d.hits===1&&d.beats[0].kind==='hero'&&!['beast','wyrm'].includes(d.k)){
  const [dx,dy]=dirs[s.face];
  done();
  acoustic.strike(d,d.beats[0],dx*.38);
  if(d.heal)acoustic.play('drain',.24,dx*.45,1,'combat',.091,-dx*.24);
  if(!modal&&!still)mapCut={x:s.x,y:s.y,room:s.room,t:performance.now(),dx,dy,d};
  return
 }
 startFilm(d,{done,trial:false})
}
function fieldStrike(now){
 if(!mapCut)return;
 const {t,x,y,dx,dy,d}=mapCut,u=within01((now-t)/538);
 if(u===1||mapCut.room!==s.room||Math.hypot(s.x-x,s.y-y)>5){mapCut=null;return}
 const X=x*32+16,Y=y*32+14,heavy=d.beats[0].overkill;
 const id=d.skin,pic=sprites[id],edge=itemLooks[d.kit[0]]?.[1]||skyBlue;
 const q=within01((u-.17)/.75);
 if(u<.35){
  ctx.save();ctx.globalAlpha=(1-u/.35)*.88;
  paint(pic,X+dx*u*30,Y+12-u*20,tintPalette({...colors,...swatches[id]},u<.15));ctx.restore()
 }else if(q<1){
  ctx.save();ctx.translate(X,Y);ctx.globalAlpha=1-q*q;
  const p={...colors,...swatches[id]};
  for(let i=0;i<pic.length;i++)for(let j=0;j<pic[i].length;j++){
   if(!p[pic[i][j]])continue;
   let n=salt(i+1,j+32);
   box(j*2-pic[i].length+(n%41-20)*q+dx*q*13,2*(i-pic.length)+10-q*(n%34),2,2,n%4?edge:honey)
  }
  ctx.restore()
 }
 ctx.save();ctx.translate(X,Y);ctx.scale(.58,.58);ctx.globalAlpha=1-u;
 slash({frame:{style:weaponClass(d.kit[0]),event:d.beats[0]},d,edge,time:now},0,0,u,20);
 sparks(0,0,u,heavy?gold:edge,heavy);ctx.restore();
 ctx.save();ctx.font='bold 16px system-ui';ctx.textAlign='center';ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.globalAlpha=within01((1-u)*3);
 ctx.fillStyle=heavy?gold:ice;const tag=(heavy?'碾壓 ':'一擊 ')+d.strike+(d.heal?'　+'+d.heal:'');
 ctx.strokeText(tag,X,Y-16-19*u);ctx.fillText(tag,X,Y-16-19*u);ctx.restore()
}
function trialClash(d,back,other=null,name=''){
 if(film)return;
 if(!other&&d.kit.some(Boolean))other=duel(d.k,d.x,d.y,[...gearSlots],d.r);
 const choices=[d,other],labels=name?['試裝 · '+name,'目前裝備']:['目前裝備','卸裝對照'];
 startFilm(d,{trial:true,back,choices,labels,index:0})
}
function schedule(d,trial){
 const kind=weaponClass(d.kit[0]),boss=!!d.boss;
 const intro=boss?1250:trial?540:230;
 const events=d.beats.map(e=>{
  const mine=e.kind==='hero',next=e.extra||e.second;
  const style=mine?kind:'foe';
  const heavy=mine?['hammer','axe'].includes(style):boss||['6','beast','wyrm'].includes(d.k);
  let span=next?270:heavy?561:mine&&style==='knife'?310:mine&&style==='pair'?351:401;
  if(trial)span=Math.round(span*1.21);
  return {event:e,span,heavy,style,next}
 });
 const span=events.reduce((v,f)=>v+(['hero','foe'].includes(f.event.kind)?f.span:0),0);
 const pace=Math.min(1,(boss?11800:trial?8900:4400)/Math.max(1,span));
 let t=intro;
 const frames=events.map(({event:e,span,heavy,style,next})=>{
  const stop=e.finish?(boss?131:78):!e.damage?44:heavy||e.broken?67:next?30:47;
  const length=e.kind==='shift'?914:e.kind==='heal'?596:e.finish?Math.max(boss?889:452,span*pace):span*pace;
  const pct=e.kind==='shift'?.2:e.kind==='heal'?.7:e.finish&&boss?.32:heavy?.48:next?.31:.395;
  const impact=t+length*pct,release=impact+Math.min(stop,length*.16);
  const part={event:e,at:t,length,impact,release,heavy,style};
  t+=length;return part
 });
 return {frames,intro,end:t,total:t+(trial?405:boss?752:419)}
}
function weaponClass(id){
 return ({sprout:'knife',hammer:'hammer',axe:'axe',fang:'pair',gale:'pair',dawn:'pair',mute:'rune',eclipse:'rune',emberblade:'rune'})[id]||'sword'
}
function startFilm(d,options){
 acoustic.clear('combat');
 const {trial,index,labels}=options;
 stopWalk();modal=true;
 $('veil').hidden=true;$('game').inert=true;
 $('clash').hidden=false;$('clash').classList.toggle('stationary',still);
 const biome=battleBiome(d);
 const b=film={...options,d,biome,backdrop:backdrop(biome),edge:itemLooks[d.kit[0]]?.[1]||'#a4e2ff',
  accent:bossColors[d.k]||({b:'#a1ffa2',c:'#79d7ff',y:'#fd9754','7':'#85fff2','3':'#c7ff57',moth:'#a689ff',frost:'#7bdfff','1':'#73edd0'})[d.k]||'#ffac69',
  ...schedule(d,trial),time:0,last:0,hit:-1,paused:false,rush:false,speed:trial?1:playback===1?2:1,finished:false};
 $('battleMode').textContent=trial?'模擬戰鬥':d.boss?'首領戰':'交鋒';
 $('zoneName').textContent=trial?labels[index]:here();
 $('battleTag').textContent=trial?'不消耗生命':d.ability||'近戰';
 $('monsterTitle').textContent=d.name;
 $('playerMax').textContent=' / '+d.maximum;$('foeMax').textContent=' / '+d.hp;
 $('armName').textContent=patterns[d.kit[0]]?.name||'旅人之劍';
 $('pHit').hidden=$('mHit').hidden=$('phaseTitle').hidden=true;
 $('impactNote').textContent=foundField(d.k,d.field)?d.field.detail:(d.ward?d.boss.gift:trial?'模擬戰鬥':d.first?'敵方搶先出手':'旅人先手');
 $('compareClash').hidden=!trial||!options.choices[1];
 if(trial)$('compareClash').textContent=labels[1-index].replace('試裝 · ','試裝 ');
 $('backClash').hidden=!trial;
 $('againClash').hidden=$('traceClash').hidden=$('battleRecord').hidden=true;
 $('traceClash').textContent='逐擊明細';
 $('stepClash').hidden=$('skipClash').hidden=$('holdClash').hidden=$('speedClash').hidden=false;
 $('skipClash').textContent=trial?'看結果':'略過';
 $('battleDur').firstElementChild.style.width='0%';
 $('holdClash').textContent='暫停';$('speedClash').textContent=b.speed===2?'原速':'加速';
 $('clash').style.setProperty('--accent',b.accent);
 $('arena').classList.toggle('bossDuel',!!d.boss);
 $('introName').textContent=d.name;
 $('introRank').textContent=d.boss?.titles[0]||'';
 $('arrival').hidden=!d.boss;
 if(d.boss&&!options.seeking)acoustic.phase(d,0);
 updateMeters(b,null);
 $('holdClash').focus({preventScroll:true});
 paintClash(b)
}
function updateMeters(b,e){
 const d=b.d;
 const update=(id,val,max)=>{
  $(id+'Hp').textContent=val;
  let gauge=$(id+'Gauge'),bar=gauge.previousElementSibling;
  if(!e){gauge.style.transition=bar.style.transition='none';gauge.style.width=bar.style.width=val/max*100+'%';void bar.offsetWidth;gauge.style.transition=bar.style.transition=''}
  bar.style.width=gauge.style.width=val/max*100+'%'
 };
 update('player',e?.life??d.start,d.maximum);
 update('foe',e?.foe??d.hp,d.hp);
 $('roundNo').textContent=e?.round||1;
 $('playerAttack').textContent=e?.attack??d.initial.atk;$('playerDef').textContent=e?.guard??d.initial.def;
 $('foeAttack').textContent=e?.a??d.atk;$('foeDef').textContent=e?.f??d.def;
 $('foeStyle').textContent=d.boss?d.boss.titles[e?.phase||0]:d.ability||'近戰'
}
function impactLabel(b,e){
 const d=b.d;
 if(e.kind==='shift')return [e.title,'攻 '+e.a+'　防 '+e.f+(e.ward?'　·　'+relics[d.boss.relic][0]+' 生效':'')];
 if(e.kind==='heal')return [e.title,'擊殺回復 '+e.damage+' HP'];
 if(e.kind==='hero'){
  const tags=[];
  if(e.shed)return ['蛻殼','外殼碎了'];
  if(!e.damage)return ['無法破防','攻擊需達 '+d.threshold];
  if(e.extra)tags.push((patterns[d.kit[0]]?.name||'雙牙')+'追加');
  if(e.twice)tags.push('靜默反制 ×2');
  if(e.broken)tags.push('破防');
  if(e.pierce)tags.push('穿透 '+e.pierce);
  if(e.overkill)tags.push('碾壓');
  else if(e.finish&&d.hits===1)tags.push('一擊擊敗');
  if(d.kit[0]==='scale'&&e.attack>d.initial.atk)tags.push('逆鱗 +'+(e.attack-d.initial.atk));
  return [tags.join(' · ')||$('armName').textContent,'造成 '+e.damage+' 點傷害']
 }
 if(e.dodge)return [e.dodge,'閃避了這次攻擊'];
 const labels=[];
 if(e.opening)labels.push(d.ability==='先攻'?'先攻':'重甲遲滯');
 if(e.venom)labels.push('毒 +'+e.venom);
 if(e.saved)labels.push('減傷 '+e.saved);
 if(e.rage)labels.push('蓄力');
 if(e.stopCombo)labels.push('曙光截擊');
 if(e.combo)labels.push('連擊 '+(e.second?'Ⅱ':'Ⅰ'));
 if(e.piercing)labels.push(e.veil?'紗衣減半':'穿甲');
 if(e.absorb)labels.push('蜜珀 −'+e.absorb);
 if(e.sewn)labels.push('縫影 −'+e.sewn);
 return [labels.join(' · ')||d.name,e.damage?'旅人失去 '+e.damage+' HP':e.raw?'抵消傷害':'完全格擋']
}
function impact(b,e,quiet){
 b.current=e;updateMeters(b,e);
 let [label,desc]=impactLabel(b,e);
 $('impactNote').innerHTML='<strong>'+label+'</strong><span>'+desc+'</span>';
 if(e.kind==='shift'){
  $('phaseTitle').hidden=false;$('phaseTitle').textContent=e.title;
  if(!quiet)acoustic.strike(b.d,e);return
 }
 if(e.kind==='hero'&&e.finish)b.lastHit=e;
 const player=e.kind!=='hero',el=$(player?'pHit':'mHit');
 const msg=e.shed?'碎殼':e.kind==='heal'?'+'+e.damage:e.dodge?'閃避':!e.damage?player?'格擋':'彈開':(player?'−':'')+e.damage;
 const kind=e.kind==='heal'?'restore':e.dodge||!e.damage?'block':player?'loss':e.pierce||e.overkill?'crit':'';
 el.textContent=msg;el.className='hitText '+kind+(e.venom&&!e.dodge&&e.damage?' toxic':'');el.hidden=false;
 const tag=e.kind==='heal'?'回復':e.dodge||!e.damage?'':e.broken?'破防':e.extra?'追擊':e.twice?'反制':e.overkill?'碾壓':e.venom?'毒 +'+e.venom:e.piercing?'穿甲':e.second?'連擊':e.pierce?'穿透':'';
 if(tag){const sub=document.createElement('span');sub.textContent=tag;el.append(sub)}
 el.dataset.time=b.frames[b.hit].impact;el.dataset.index=b.hit;
 if(!quiet)acoustic.strike(b.d,e)
}
function stopFilm(finish){
 const b=film;if(!b)return;
 acoustic.clear('combat');film=null;$('clash').hidden=true;
 if(b.trial){b.back();return}
 if(finish)b.done()
}
function endTrial(b){
 b.finished=true;b.paused=true;
 const d=b.d,other=b.choices[1-b.index];
 if(d.kit.every((id,i)=>id===s.gear[i]))recordStudy(d,true);
 let bonus='';
 if(other&&!d.lethal&&!other.lethal){
  const delta=other.cost-d.cost;
  const label=b.labels[1-b.index].replace('卸裝對照','卸裝').replace('試裝 · ','');
  bonus='　·　'+(delta===0?'損血相同':'比'+label+(delta>0?'少損 ':'多損 ')+Math.abs(delta)+' HP')
 }
 $('impactNote').innerHTML='<strong>'+showLoss(d,true)+'</strong><span>'+combatFindings(d)+bonus+'</span>';
 $('stepClash').hidden=$('skipClash').hidden=$('holdClash').hidden=$('speedClash').hidden=true;
 $('againClash').hidden=$('traceClash').hidden=false;$('backClash').focus({preventScroll:true});
}
function advanceFilm(b,ms,quiet=false){
 b.time=Math.min(b.total,ms);
 const next=b.frames;
 while(next[b.hit+1]?.impact<=b.time){
  b.hit++;
  impact(b,next[b.hit].event,quiet||next[b.hit+1]?.impact<=b.time)
 }
 const frame=next.find(f=>b.time>=f.at&&b.time<f.at+f.length);
 if(frame?.event.kind!=='shift')$('phaseTitle').hidden=true;
 if(!quiet&&frame&&!frame.started&&b.time<frame.impact&&frame.length>=195&&['foe','hero'].includes(frame.event.kind)){
  frame.started=true;
  if(!b.rush&&b.speed===1)acoustic.windup(b.d,frame.event)
 }
 b.frame=frame;b.active=frame?.event;
 b.u=frame?(b.time-frame.at)/frame.length:0;
 for(let el of [$('pHit'),$('mHit')]){
  if(el.hidden)continue;
  const t=within01((b.time-Number(el.dataset.time))/535);
  el.style.opacity=t<.68?1:(1-t)/.32;
  el.style.transform=still?'translate(-50%,0)':'translate(-50%,'+(-t*68)+'%) scale('+(1+.36*Math.max(0,1-t*4))+')';
  if(t===1)el.hidden=true
 }
 $('battleDur').firstElementChild.style.width=b.time/b.total*100+'%';
 paintClash(b);
 if(b.time>=b.total){if(b.trial)endTrial(b);else stopFilm(true)}
}
function runClash(t){
 const b=film,elapsed=b.last?Math.max(0,Math.min(180,t-b.last)):0;
 b.last=t;if(!b.paused)advanceFilm(b,b.time+elapsed*(b.rush?4:b.speed))
}
function pauseFilm(){
 if(!film||film.finished)return;
 film.paused=!film.paused;if(film.paused)acoustic.clear('combat');$('holdClash').textContent=film.paused?'繼續':'暫停'
}
function stepFilm(){
 const b=film;if(!b||b.finished)return;
 if(!b.paused)pauseFilm();
 const part=b.frames[b.hit+1];advanceFilm(b,part?part.impact+part.length*.105:b.total)
}
function fastFilm(){
 if(!film||film.finished)return;
 film.speed=film.speed===1?2:1;
 $('speedClash').textContent=film.speed===1?'加速':'原速'
}
function replayFilm(other=false){
 const b=film;if(!b?.trial)return;
 const {back,choices,labels}=b,index=other?1-b.index:b.index;
 if(choices[index])startFilm(choices[index],{back,choices,labels,index,trial:true})
}
function skipFilm(){
 if(!film)return;
 acoustic.clear('combat');if(!film.trial)stopFilm(true);
 else if(!film.finished)advanceFilm(film,film.total,true)
}
function battleKeys(ev,k){
 const b=film;
 if(k==='enter'&&ev.target.tagName==='BUTTON'){if(ev.repeat)ev.preventDefault();return}
 ev.preventDefault();
 if(k===' '){b.rush=true;return}
 if(ev.repeat)return;
 if(k==='escape'){if(!$('battleRecord').hidden)toggleTrace();else if(b.trial)stopFilm(false);else skipFilm()}
 if(k==='p')pauseFilm();
 if(k==='arrowright')stepFilm()
}
$('holdClash').onclick=pauseFilm;$('stepClash').onclick=stepFilm;$('speedClash').onclick=fastFilm;
$('skipClash').onclick=skipFilm;$('againClash').onclick=()=>replayFilm();$('compareClash').onclick=()=>replayFilm(true);
$('backClash').onclick=()=>stopFilm(false);


// Draw from the playback clock, including hit stop and boss reveals.
function paintClash(b){
 const prev=ctx;
 ctx=$('scene').getContext('2d');ctx.imageSmoothingEnabled=false;
 ctx.save();
 if(b.d.boss){
  const u=b.time/b.intro;
  $('arrival').hidden=u>=1;
  if(u<1){$('arrival').style.opacity=still?1:ramp(u*6)*(1-ramp((u-.74)*4));$('arrival').style.letterSpacing=(still?.2:.12+.16*u)+'em'}
 }
 try{drawExchange(b)}finally{ctx.restore();ctx=prev}
}
function drawExchange(b){
 const t=b.time,d=b.d,e=b.active,u=b.u||0,now=still?0:t,k=d.k;
 const boss=d.boss,hit=e&&['foe','hero'].includes(e.kind),mine=e?.kind==='hero',foe=e?.kind==='foe';
 const a=actionPose(b),stage=b.current?.phase||0,phase=e?.kind==='shift';
 const finish=b.frames.find(f=>f.event.finish),dead=finish&&t>=finish.impact;
 const death=dead?within01((t-finish.impact)/(boss?647:327)):0,failed=b.current?.life===0;
 const load=still?0:a.load,run=still?0:a.reach,swing=still?0:a.swing;
 const retreat=hit&&!e.damage&&!e.dodge;
 const kick=still||!a.contact||e.dodge?0:a.kick;
 const recoil=retreat?0:kick,evade=foe&&e.dodge?run:0;
 const flash=a.stop&&!still&&e.damage>0;
 const enter=still?1:ramp(t/(boss?600:210));
 const focus=phase?Math.sin(Math.PI*u):0;
 const accent=mine?b.edge:b.accent;
 const heavy=b.frame?.heavy;
 const shake=still||!a.contact||!e.damage?0:Math.round((e.finish?5:heavy?3:1.6)*Math.sin(t*.27)*(1-a.hit)**3);
 const zoom=still?1:1.02+(boss?.105*(1-ramp(t/b.intro)):0)+focus*.057+(dead&&boss?.094*Math.sin(death*Math.PI):0)+load*(heavy?.024:.009);
 ctx.save();ctx.translate(BW/2+shake,BH/2+Math.round(Math.abs(shake)*.5));ctx.scale(zoom,zoom);ctx.translate(-BW/2,-BH/2);
 ctx.drawImage(b.backdrop,0,0);skyMotion(b,now+40);
 const hover=['2','frost','moth','7','c','skate','phoenix'].includes(k);
 const small=['1','gild'].includes(k),magic=['b','c','y','3','nettle','hollow','mother','phoenix','abyss','sleeper'].includes(k);
 const ghost=k==='7',hands=k==='6';
 const gap=still?0:34*ramp(t/(boss?900:325));
 const hx=126+gap-(1-enter)*25,ex=354-gap+(1-enter)*25;
 const style=b.frame?.style,stagger=retreat?kick*23:0;
 const rise=mine?(style==='hammer'?22:style==='axe'?12:style==='knife'?1:4):0;
 const drift=still?0:death*(b.lastHit?.overkill?46:16);
 const playerX=hx+(mine?(ex-hx-(boss?77:style==='knife'?64:69))*run-load*(heavy?15:9)-stagger:0)-evade*37-(foe?recoil*16:0);
 const foeX=ex-(foe?(magic?12:ex-hx-(ghost?-25:50))*run-load*11-stagger:0)+(mine?recoil*13:0)+drift;
 const playerY=floorY-rise*Math.sin(run*Math.PI)-(evade?Math.sin(evade*Math.PI)*8:0)-(mine&&hover?run*19:0);
 const foeY=floorY-(hover?35+Math.sin(now/145)*4:0)+(foe&&hover?run*8:0)-(foe&&small?Math.sin(run*2.45)*24:0)-(still?0:death*20);
 const high=small?19:boss?43:hover?21:29;
 if(boss&&!dead)domain(b,now,foeX,foeY-high,stage,still?0:focus);
 if(phase||foe&&e.dodge==='時蝕懷錶')box(0,0,BW,BH,phase?'#19051c44':'#15274d86');
 if(dead&&boss&&!still)box(0,0,BW,BH,'rgba(6,12,32,'+.48*Math.sin(death*Math.PI)+')');
 if(!failed)disk(playerX,floorY+1,29,5,'#07122899');
 if(!dead)disk(foeX,floorY+1,boss?42:27,hover?3:5,'#0712288c');
 if(dead&&!still&&death<1)dissolve(b,death,ex+drift,foeY);
 if(!still&&hit){
  if(load>.1){
   const base=mine?hx:ex,dir=mine?-1:1;
   for(let j=0;j<5;j++)box(base+dir*(11+j*9*load),floorY-1-load*(j%3)*4,2+j,2,'#e3d5bb8c');
   if(mine&&style==='rune'){
    glow(playerX,playerY-40,49,b.edge,.43*load);
    halo(playerX+7,playerY-45,24*load,b.edge,t)
   }
  }
  if(run>.08&&!(foe&&magic)){
   const sx=mine?playerX:foeX,dir=mine?-1:1;
   for(let i=0;i<10;i++){
    const x=sx+dir*(20+(i*47)%69*run),y=floorY-((i*51)%48);
    box(x,y,4+run*16,1,i%2?accent+'94':'#fff5d293');
    if(i%3===0)box(x,floorY-(i*7)%12,6,3,'#ffdab477')
   }
   if(mine&&a.echo<.26&&run>.43){
    swordsman(b,playerX-41,playerY+2,now-43,{stride:run*.84,swing:swing*.57,hurt:0,blink:false,defend:0,fade:.16*run});
    swordsman(b,playerX-21,playerY+1,now-21,{stride:run,swing:swing*.73,hurt:0,blink:false,defend:0,fade:.26*run})
   }
  }
  if(foe&&magic&&(load>.08||run>.05)){
   const q=ramp((t-b.frame.at-b.frame.length*.14)/(b.frame.impact-b.frame.at-b.frame.length*.14));
   const x=ex-(ex-hx)*q,y=foeY-high+(floorY-31-foeY+high)*q-(18*Math.sin(q*Math.PI));
   ctx.save();ctx.globalAlpha=1-a.hit;
   glow(x,y,42,accent,.76*(1-a.hit));
   for(let j=0;j<10;j++){
    const xx=x+Math.cos(j*4+t/120)*17,yy=y+Math.sin(j+t/120)*10;
    beam(xx,yy,xx+10,yy-3,accent,2);star(xx,yy,ice,2)
   }
   if(k==='b'||k==='mother')for(let j=0;j<6;j++){
    let xx=hx-27+j*13;polygon('#79b665',xx-4,floorY,xx,floorY-60*run,xx+5,floorY)
   }
   if(k==='hollow')halo(x,y,24,accent,-t*3,12);
   if(k==='abyss')shockwave(x,floorY,q*.75,accent);
   ctx.restore()
  }
 }
 const heroPose={stride:mine?run:0,swing:mine?swing:0,load:mine?load:0,hurt:foe?recoil:0,blink:flash&&foe,defend:foe&&!e.damage&&!e.dodge?run:0,fade:failed?.46:1};
 const mobPose={stride:foe?run:0,swing:foe?swing:0,hurt:mine?recoil:0,blink:flash&&mine,defend:mine&&!e.damage?run:0,fade:dead?within01(1-death*3.3):1};
 if(evade){
  swordsman(b,hx,playerY,now,{...heroPose,fade:.21});swordsman(b,hx-17,playerY,now,{...heroPose,fade:.4});
  if(e.dodge==='時蝕懷錶'){
   ctx.save();ctx.globalAlpha=run;halo(hx,playerY-34,43,'#bdeaff',-t,12);
   beam(hx,playerY-34,hx+15,playerY-11,ice,2);beam(hx,playerY-34,hx,playerY-64,ice,2);ctx.restore()
  }
 }
 if(mobPose.fade>0)monster(b,foeX,foeY,now,mobPose);
 if(boss&&!dead)bossWard(b,foeX,foeY-high,now,stage,foe?load:0);
 swordsman(b,playerX,playerY,now,heroPose);
 if(phase&&!still)phaseWave(b,ex,foeY-high,u);
 if(a.contact&&!still&&!e.dodge){
  const x=mine?ex:hx,y=mine?foeY-high:playerY-32,v=a.hit;
  if(e.damage){
   if(mine)slash(b,x,y,v);
   else if(!magic&&!small&&!hands){
    sweep(x,y,e.second||e.round%2===0,accent,1-v);
    if(e.combo)beam(x-22,y-18+v*23,x+28,y+23,accent+'a0',2)
   }
   if(e.venom)venomCloud(x,y,v);
   if(e.pierce||e.piercing)fragments(x,y,v,e.broken?gold:skyBlue,e.broken?21:8,.87);
   if(foe&&hands)shockwave(x,floorY,v,sandColor(b))
  }
  if(e.absorb||e.sewn||!e.damage||e.stopCombo)shieldRipple(x,y,v,e.absorb?gold:skyBlue,mine);
  sparks(x,y,v,e.pierce||!e.damage?gold:accent,e.finish||e.broken||heavy)
 }
 if(e?.kind==='heal'&&!still){
  const drain=d.kit.includes('soul')||d.kit.includes('ashRing');
  for(let j=0;j<13;j++){
   const q=within01(u*1.66-j*.037),x=ex+(hx-ex)*q,y=floorY-28-(18+j*5)*Math.sin(q*Math.PI);
   const c=drain&&q<.69?'#ff4861':'#69ffc9';
   glow(x,y,13,c,.6);star(x,y,c,2);box(x,y,1,1,ice)
  }
  glow(hx,floorY-29,50,'#00eeac',.64*Math.sin(u*Math.PI))
 }
 if(dead&&!b.trial){
  const q=within01((t-b.end)/(b.total-b.end)),v=still?0:ramp(q);
  const x=ex-(ex-hx)*v,y=floorY-21-64*Math.sin(Math.PI*v);
  ctx.save();ctx.globalAlpha=ramp((death-.24)*2)*(1-v**5);
  glow(x,y,30,gold,.58*ctx.globalAlpha);ctx.drawImage(littleArt('part:'+k),x-24,y-24);ctx.restore()
 }
 if(t>=b.end&&!b.trial&&dead&&!b.reward){
  b.reward=true;
  $('impactNote').innerHTML='<strong>'+drops[k]+' ×1</strong><span>'+showLoss(d,true)+' · '+combatFindings(d)+'</span>'
 }
 ctx.restore()
}
function sandColor(b){return valley[b.biome][9]}

// A player can scrub back to an exact hit without touching the real save.
function toggleTrace(){
 const b=film,log=$('battleRecord');
 if(!b?.trial||!b.finished)return;
 log.hidden=!log.hidden;
 $('traceClash').textContent=log.hidden?'逐擊明細':'收起明細';
 if(log.hidden)return;
 log.innerHTML='<div>選擇一筆，從這一擊繼續看</div>';
 b.d.beats.forEach((e,i)=>{
  const [name,result]=impactLabel(b,e),button=document.createElement('button');
  let detail=result;
  if(e.kind==='hero'){
   const defense=e.f-e.pierce;
   detail='攻 '+e.attack+' − 防 '+defense;
   if(e.twice)detail='('+detail+') × 2';
   detail=e.shed?'外殼擋住第一擊':e.damage?detail+' = '+e.damage:'攻 '+e.attack+' 未超過防 '+defense;
  }
  if(e.kind==='foe'&&!e.dodge){
   detail=e.piercing?'穿甲 '+e.a+(e.veil?' 減半':''):'攻 '+e.a+' − 防 '+e.beforeDef;
   if(e.venom)detail='基礎 '+Math.max(0,e.a-e.beforeDef)+' + 毒 '+e.venom;
   if(e.saved)detail+=' − '+e.saved;
   if(e.absorb+e.sewn)detail+=' − '+(e.absorb+e.sewn);
   detail=e.raw===0?'完全格擋':detail+' = '+e.damage
  }
  button.innerHTML='<em>'+e.round+'</em><span>'+name+'<small>'+detail+'</small></span><b class="'+(e.kind==='foe'?'loss':'safe')+'">'+(e.kind==='hero'?'敵 '+e.foe:e.kind==='shift'?'轉階':'我 '+e.life)+'</b>';
  button.onclick=()=>{
   const {back,choices,labels,index}=b;
   startFilm(b.d,{trial:true,back,choices,labels,index,seeking:true});
   pauseFilm();
   const frame=film.frames[i];advanceFilm(film,frame.impact+frame.length*.105,true)
  };
  log.append(button)
 });
 log.scrollTop=0
}
$('traceClash').onclick=toggleTrace;
