// Only the settlement path changes inventory. These samples are visual
// receipts: a new encounter cannot cancel an earlier drop or pay it twice.
let film=null;
function playClash(d,done){
 if(film)return;
 clearFieldStrike();
 startFilm(d,{done})
}
function quickCut(d){
 const [dx,dy]=dirs[s.face],hit=d.beats.find(e=>e.finish);
 acoustic.strike(d,hit,dx*.38);
 if(d.heal)acoustic.play('drain',.24,dx*.45,1,'combat',.091,-dx*.24);
 const t=performance.now();
 mapCut={x:s.x,y:s.y,room:s.room,t,dx,dy,d,hit};
 fieldLoot.push({t,x:d.x*32+16+dx*11,y:d.y*32+4+dy*9,k:d.k,side:dx||dy})
}
function drawFieldLoot(now,heroX,heroY){
 fieldLoot=fieldLoot.filter(drop=>now-drop.t<685);
 for(const {x,y,t,k,side} of fieldLoot){
  const u=within01((now-t-80)/605);if(u<=0)continue;
  const reach=ramp((u-.21)/.79),arc=Math.sin(Math.PI*u);
  const a=x+(heroX-x)*reach+side*arc*14,b=y+(heroY-y-6)*reach-arc*32;
  const size=Math.round(12+arc*18),alpha=ramp(u*6)*(1-ramp((u-.81)/.19));
  ctx.save();ctx.globalAlpha=alpha;
  glow(a,b,18,honey,.4*alpha);
  for(let j=1;j<=3;j++)star(a+side*j*3,b+(u<.5?1:-1)*j*3,j===2?ice:gold,1);
  ctx.drawImage(littleArt('part:'+k),Math.round(a-size/2),Math.round(b-size/2),size,size);
  ctx.restore()
 }
}
function fieldStrike(now){
 if(!mapCut)return;
 const {t,x,y,dx,dy,d,hit}=mapCut,u=within01((now-t)/538);
 if(u===1||mapCut.room!==s.room||Math.hypot(s.x-x,s.y-y)>5){mapCut=null;return}
 const X=x*32+16,Y=y*32+14,heavy=hit.overkill;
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
 slash({frame:{style:weaponClass(d.kit[0]),event:hit},d,edge,time:now},0,0,u,20);
 sparks(0,0,u,heavy?gold:edge,heavy);ctx.restore();
 ctx.save();ctx.font='bold 16px system-ui';ctx.textAlign='center';ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.globalAlpha=within01((1-u)*3);
 ctx.fillStyle=heavy?gold:ice;const tag=(heavy?'碾壓':d.hits===1?'一擊':'速決')+(d.heal?'　+'+d.heal:'');
 ctx.strokeText(tag,X,Y-16-19*u);ctx.fillText(tag,X,Y-16-19*u);ctx.restore()
}
// Each fight owns its clock. Interpolate the round anchors with matching
// slopes so successive attacks gather speed without a jump at a milestone.
function tideRate(round){
 if(round<=1||!highSpeed())return 1;
 const geared=fullTide();
 if(round>=5&&!geared)return 1.8;
 if(round>=12)return 3.5;
 const knots=[[1,1,0],[3,1.3,.19],[5,1.8,geared?.24:0],[8,2.5,.27],[12,3.5,0]];
 const i=knots.findIndex(row=>round<=row[0]);
 const [a,va,ma]=knots[i-1],[b,vb,mb]=knots[i],span=b-a;
 const t=(round-a)/span;
 return va+(vb-va)*t*t*(3-2*t)+span*t*(1-t)*((1-t)*ma-t*mb)
}
function schedule(d){
 const kind=weaponClass(d.kit[0]),boss=!!d.boss,tide=highSpeed();
 const intro=boss?1250:230,counts=new Map();
 const attack=e=>e.kind==='hero'||e.kind==='foe';
 for(const e of d.beats)if(attack(e))counts.set(e.round,(counts.get(e.round)||0)+1);
 let t=intro,round=0,strike=0;
 const frames=d.beats.map(e=>{
  if(e.round!==round){round=e.round;strike=0}
  const mine=e.kind==='hero',next=e.extra||e.second,style=mine?kind:'foe';
  const heavy=mine?['hammer','axe'].includes(style):boss||['6','beast','wyrm'].includes(d.k);
  const span=next?270:heavy?561:mine&&style==='knife'?310:mine&&style==='pair'?351:401;
  const progress=strike/(counts.get(round)||1);
  if(attack(e))strike++;
  const speed=tide?tideRate(round+(round>1?progress:0)):1;
  // Keep phase names, the finishing blow and healing readable even at full tide.
  const defeat=d.lethal&&e===d.beats.at(-1),decisive=e.finish||!e.life||defeat;
  const length=defeat?483:e.kind==='shift'?914:e.kind==='heal'?596:decisive?Math.max(boss?889:452,span/speed):
   Math.max(next?82:94,span/speed);
  const pct=e.kind==='shift'?.2:e.kind==='heal'?.7:e.finish&&boss?.32:heavy?.48:next?.31:.395;
  const stop=decisive?(boss?131:78):!e.damage?44:heavy||e.broken?67:next?30:47;
  const impact=t+length*pct,release=impact+(defeat?98:Math.min(stop,length*.18));
  const part={event:e,at:t,length,impact,release,heavy,style,speed,progress,step:attack(e)?1/counts.get(round):0};
  t+=length;return part
 });
 return {frames,intro,end:t,total:t+(d.lethal?92:boss?752:419),tide}
}
function weaponClass(id){
 return ({sprout:'knife',hammer:'hammer',axe:'axe',fang:'pair',gale:'pair',dawn:'pair',mute:'rune',eclipse:'rune',emberblade:'rune'})[id]||'sword'
}
function startFilm(d,options){
 acoustic.clear('combat');
 stopWalk();modal=true;
 $('veil').hidden=true;$('game').inert=true;
 $('clash').hidden=false;
 const biome=battleBiome(d);
 const b=film={...options,d,biome,backdrop:backdrop(biome),edge:itemLooks[d.kit[0]]?.[1]||'#a4e2ff',
  accent:bossColors[d.k]||({b:'#a1ffa2',c:'#79d7ff',y:'#fd9754','7':'#85fff2','3':'#c7ff57',moth:'#a689ff',frost:'#7bdfff','1':'#73edd0'})[d.k]||'#ffac69',
  ...schedule(d),time:0,last:0,hit:-1,paused:false,skippable:canFinishQuickly(d)};
 $('battleMode').textContent=d.spar?'叩盾切磋':d.intercept?d.interceptName:d.boss?'首領戰':'交鋒';
 $('zoneName').textContent=here();
 $('battleTag').textContent=d.ability||'近戰';
 $('monsterTitle').textContent=d.name;
 $('playerMax').textContent=' / '+d.maximum;$('foeMax').textContent=' / '+d.hp;
 $('armName').textContent=patterns[d.kit[0]]?.name||'旅人之劍';
 $('pHit').hidden=$('mHit').hidden=$('phaseTitle').hidden=true;
 $('impactNote').textContent=foundField(d.k,d.field)?d.field.detail:(d.ward?d.boss.gift:d.first?'敵方搶先出手':'旅人先手');
 $('skipClash').hidden=!b.skippable;
 $('escapeClash').hidden=!hasRelic('windback');
 $('escapeClash').disabled=false;
 $('clash').classList.toggle('tide',b.tide);
 $('clash').classList.remove('geared');
 $('clash').style.setProperty('--tide-angle','0deg');
 $('clash').style.setProperty('--tide-glow','0');
 $('battleDur').firstElementChild.style.width='0%';
 $('holdClash').textContent='暫停';
 $('clash').style.setProperty('--accent',b.accent);
 $('arena').classList.toggle('bossDuel',!!d.boss);
 $('introName').textContent=d.name;
 $('introRank').textContent=d.boss?.titles[0]||'';
 $('arrival').hidden=!d.boss;
 if(d.boss)acoustic.phase(d,0);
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
 if(e.chilled&&!e.dodge)labels.push('浮冰耳墜');
 if(e.saved&&!e.chilled)labels.push('減傷 '+e.saved);
 if(e.rage)labels.push('蓄力');
 if(e.stopCombo)labels.push('曙光截擊');
 if(e.combo)labels.push('連擊 '+(e.second?'Ⅱ':'Ⅰ'));
 if(e.piercing)labels.push((e.sweepLight?'巡燈 · ':'')+(e.veil?'紗衣減半':'穿甲'));
 if(e.absorb)labels.push('蜜珀 −'+e.absorb);
 if(e.sewn)labels.push('縫影 −'+e.sewn);
 return [labels.join(' · ')||d.name,e.damage?'旅人失去 '+e.damage+' HP':e.raw?'抵消傷害':'完全格擋']
}
function impact(b,e,quiet){
 b.current=e;updateMeters(b,e);
 if(!canEscape(b))$('escapeClash').disabled=true;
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
 if(!quiet)acoustic.strike(b.d,e,undefined,b.frames[b.hit].speed)
}
function stopFilm(finish){
 const b=film;if(!b)return;
 acoustic.clear('combat');film=null;$('clash').hidden=true;
 if(finish)b.done()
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
  acoustic.windup(b.d,frame.event,frame.speed)
 }
 b.frame=frame;b.active=frame?.event;
 b.u=frame?(b.time-frame.at)/frame.length:0;
 if(b.tide&&frame){
  const power=(frame.speed-1)/(fullTide()?2.5:.8);
  $('clash').classList.toggle('geared',frame.speed>1.8);
  $('clash').style.setProperty('--tide-glow',String(power));
  const clock=frame.event.round-1+frame.progress;
  const turn=clock+(frame.step||0)*b.u;
  $('clash').style.setProperty('--tide-angle',(turn*90)+'deg')
 }
 for(let el of [$('pHit'),$('mHit')]){
  if(el.hidden)continue;
  const life=Math.max(212,535/Math.sqrt(b.frames[Number(el.dataset.index)].speed));
  const t=within01((b.time-Number(el.dataset.time))/life);
  el.style.opacity=t<.68?1:(1-t)/.32;
  el.style.transform='translate(-50%,'+(-t*68)+'%) scale('+(1+.36*Math.max(0,1-t*4))+')';
  if(t===1)el.hidden=true
 }
 $('battleDur').firstElementChild.style.width=b.time/b.total*100+'%';
 paintClash(b);
 if(b.time>=b.total)stopFilm(true)
}
function runClash(t){
 const b=film,elapsed=b.last?Math.max(0,Math.min(72,t-b.last)):0;
 b.last=t;if(!b.paused)advanceFilm(b,b.time+elapsed)
}
function pauseFilm(){
 if(!film)return;
 film.paused=!film.paused;if(film.paused)acoustic.clear('combat');$('holdClash').textContent=film.paused?'繼續':'暫停'
}
function stepFilm(){
 const b=film;if(!b)return;
 if(!b.paused)pauseFilm();
 const part=b.frames[b.hit+1];advanceFilm(b,part?part.impact+part.length*.105:b.total)
}
function skipFilm(){
 if(film?.skippable)stopFilm(true)
}
// The planner hasn't spent HP or granted rewards yet. End playback without
// invoking the outcome callback, even when paused or inside a sparring match.
function canEscape(b){
 return !!b&&hasRelic('windback')&&b.current?.foe!==0&&b.current?.life!==0&&
  !(b.d.blocked&&b.hit===b.frames.length-1)
}
function escapeClash(){
 if(!canEscape(film))return;
 const {d}=film;
 stopFilm(false);target=null;stepAnim=null;burst=null;
 if(!d.spar&&!s.spared[d.id]){
  atlas.mapped=true;(s.challenges??={})[d.id]=1
 }
 closeDialog();sceneryEvent('windback',s.x,s.y);fx('ivy');storeGame()
}
function battleKeys(ev,k){
 const b=film;
 if(k==='enter'&&ev.target.tagName==='BUTTON'){if(ev.repeat)ev.preventDefault();return}
 ev.preventDefault();
 if(ev.repeat)return;
 if(k==='q')escapeClash();
 if(k==='escape')skipFilm();
 if(k==='p')pauseFilm();
 if(k==='arrowright')stepFilm()
}
$('holdClash').onclick=pauseFilm;$('stepClash').onclick=stepFilm;
$('skipClash').onclick=skipFilm;
$('escapeClash').onclick=escapeClash;

// Draw from the playback clock, including hit stop and boss reveals.
function paintClash(b){
 const prev=ctx;
 ctx=$('scene').getContext('2d');ctx.imageSmoothingEnabled=false;
 ctx.save();
 if(b.d.boss){
  const u=b.time/b.intro;
  $('arrival').hidden=u>=1;
  if(u<1){$('arrival').style.opacity=ramp(u*6)*(1-ramp((u-.74)*4));$('arrival').style.letterSpacing=(.12+.16*u)+'em'}
 }
 try{
  const last=b.frames.at(-1),defeat=b.d.lethal&&b.time>=last.impact;
  if(defeat&&b.time<last.release){
   drawExchange({...b,time:last.impact,u:(last.impact-last.at)/last.length})
  }else drawExchange(b);
  if(defeat)retreatShade(BW,BH,ramp((b.time-last.impact)/204))
 }finally{ctx.restore();ctx=prev}
}
function drawExchange(b){
 const t=b.time,d=b.d,e=b.active,u=b.u||0,now=t,k=d.k;
 const boss=d.boss,hit=e&&['foe','hero'].includes(e.kind),mine=e?.kind==='hero',foe=e?.kind==='foe';
 const a=actionPose(b),stage=b.current?.phase||0,phase=e?.kind==='shift';
 const finish=b.frames.find(f=>f.event.finish),dead=!d.spar&&finish&&t>=finish.impact;
 const death=dead?within01((t-finish.impact)/(boss?647:327)):0,failed=b.current?.life===0;
 const load=a.load,run=a.reach,swing=a.swing;
 const retreat=hit&&!e.damage&&!e.dodge;
 const kick=!a.contact||e.dodge?0:a.kick;
 const recoil=retreat?0:kick,evade=foe&&e.dodge?run:0;
 const flash=a.stop&&e.damage>0&&!(d.lethal&&e===d.beats.at(-1));
 const enter=ramp(t/(boss?600:210));
 const focus=phase?Math.sin(Math.PI*u):0;
 const accent=mine?b.edge:b.accent;
 const heavy=b.frame?.heavy;
 const shake=!a.contact||!e.damage||d.lethal&&e===d.beats.at(-1)?0:Math.round((e.finish?5:heavy?3:1.6)*Math.sin(t*.27)*(1-a.hit)**3);
 const zoom=1.02+(boss?.105*(1-ramp(t/b.intro)):0)+focus*.057+(dead&&boss?.094*Math.sin(death*Math.PI):0)+load*(heavy?.024:.009);
 ctx.save();ctx.translate(BW/2+shake,BH/2+Math.round(Math.abs(shake)*.5));ctx.scale(zoom,zoom);ctx.translate(-BW/2,-BH/2);
 ctx.drawImage(b.backdrop,0,0);skyMotion(b,now+40);
 const hover=['2','frost','moth','7','c','skate','phoenix'].includes(k);
 const small=['1','gild'].includes(k),magic=['b','c','y','3','nettle','hollow','mother','phoenix','abyss','sleeper'].includes(k);
 const ghost=k==='7',hands=k==='6';
 const gap=34*ramp(t/(boss?900:325));
 const hx=126+gap-(1-enter)*25,ex=354-gap+(1-enter)*25;
 const style=b.frame?.style,stagger=retreat?kick*23:0;
 const rise=mine?(style==='hammer'?22:style==='axe'?12:style==='knife'?1:4):0;
 const drift=death*(b.lastHit?.overkill?46:16);
 const playerX=hx+(mine?(ex-hx-(boss?77:style==='knife'?64:69))*run-load*(heavy?15:9)-stagger:0)-evade*37-(foe?recoil*16:0);
 const foeX=ex-(foe?(magic?12:ex-hx-(ghost?-25:50))*run-load*11-stagger:0)+(mine?recoil*13:0)+drift;
 const playerY=floorY-rise*Math.sin(run*Math.PI)-(evade?Math.sin(evade*Math.PI)*8:0)-(mine&&hover?run*19:0);
 const foeY=floorY-(hover?35+Math.sin(now/145)*4:0)+(foe&&hover?run*8:0)-(foe&&small?Math.sin(run*2.45)*24:0)-(death*20);
 const high=small?19:boss?43:hover?21:29;
 if(boss&&!dead)domain(b,now,foeX,foeY-high,stage,focus);
 if(phase||foe&&e.dodge==='時蝕懷錶')box(0,0,BW,BH,phase?'#19051c44':'#15274d86');
 if(dead&&boss)box(0,0,BW,BH,'rgba(6,12,32,'+.48*Math.sin(death*Math.PI)+')');
 if(!failed)disk(playerX,floorY+1,29,5,'#07122899');
 if(!dead)disk(foeX,floorY+1,boss?42:27,hover?3:5,'#0712288c');
 if(dead&&death<1)dissolve(b,death,ex+drift,foeY);
 if(hit){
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
 if(foe&&e.sweepLight){
  const width=4+38*run,lightY=foeY-41;
  ctx.save();ctx.globalAlpha=.18+.35*run;
  polygon('#ffe8a6',foeX,lightY,playerX-38,lightY-width,playerX-38,lightY+width);
  beam(foeX,lightY,playerX-38,lightY,honey,1);ctx.restore()
 }
 if(mobPose.fade>0)monster(b,foeX,foeY,now,mobPose);
 if(boss&&!dead)bossWard(b,foeX,foeY-high,now,stage,foe?load:0);
 swordsman(b,playerX,playerY,now,heroPose);
 if(phase)phaseWave(b,ex,foeY-high,u);
 if(a.contact&&!e.dodge){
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
 if(e?.kind==='heal'){
  const drain=d.kit.includes('soul')||d.kit.includes('ashRing');
  for(let j=0;j<13;j++){
   const q=within01(u*1.66-j*.037),x=ex+(hx-ex)*q,y=floorY-28-(18+j*5)*Math.sin(q*Math.PI);
   const c=drain&&q<.69?'#ff4861':'#69ffc9';
   glow(x,y,13,c,.6);star(x,y,c,2);box(x,y,1,1,ice)
  }
  glow(hx,floorY-29,50,'#00eeac',.64*Math.sin(u*Math.PI))
 }
 if(dead){
  const q=within01((t-b.end)/(b.total-b.end)),v=ramp(q);
  const x=ex-(ex-hx)*v,y=floorY-21-64*Math.sin(Math.PI*v);
  ctx.save();ctx.globalAlpha=ramp((death-.24)*2)*(1-v**5);
  glow(x,y,30,gold,.58*ctx.globalAlpha);ctx.drawImage(littleArt('part:'+k),x-24,y-24);ctx.restore()
 }
 if(t>=b.end&&dead&&!b.reward){
  b.reward=true;
  $('impactNote').innerHTML='<strong>'+drops[k]+' ×1</strong><span>'+showLoss(d,true)+' · '+combatFindings(d)+'</span>'
 }
 ctx.restore()
}
function sandColor(b){return valley[b.biome][9]}
