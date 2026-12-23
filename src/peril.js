// One body and one loot entry per sentry. Each family controls a different part of the road.
// Only a footstep ages the hunt. Terrain has its own clock and never hits an
// idle traveler. Neither visibility checks nor drawing can advance the hunt.
const sentries=new Map(),seams=new Map();
function sentry(room,x,y,reach=4){
 const o=things.get(idAt(room.id,x,y));
 if(!o?.profile||o.reach||o.roving||bosses[o.k])throw Error('Bad sentry '+[room.id,x,y]);
 o.reach=reach;
 o.tactic=({'1':'quake','2':'dive','3':'briar','4':'pike','5':'pike','6':'quake',
  '7':'shade','8':'jaws',rime:'pike',gild:'quake',scarab:'pike',nettle:'briar',skate:'dive',moth:'dive',wyrm:'quake'})[o.k]||'pike';
 if(!sentries.has(room.id))sentries.set(room.id,[]);
 sentries.get(room.id).push(o);
 return o
}
function seam(kind,owner,...coords){
 const room=rooms[owner.r];
 for(let j=0;j<coords.length;j+=2){
  const x=coords[j],y=coords[j+1],id=idAt(room.id,x,y);
  if(!within(room,x,y)||!['.','+','-','=','i','v'].includes(room.grid[y][x])||things.has(id)||seams.has(id))
   throw Error('Bad crossing '+[room.id,x,y,kind]);
  seams.set(id,{kind,owner,offset:owner.id%7*390})
 }
}
// West tower: the wind funnels between the two parapets. In the east
// the open trench admits a smaller, sheltered approach behind the wall.
seam('frost',sentry(ridge,13,35), 10,35, 11,35, 12,35, 9,34, 10,34);
seam('frost',sentry(ridge,19,32), 19,34, 19,33);
seam('frost',sentry(ridge,19,23), 19,26, 19,25, 19,24);
seam('frost',sentry(ridge,13,15), 12,14, 13,14, 14,14);
seam('frost',sentry(ridge,25,15), 24,14, 25,14, 26,14);
sentry(ridge,11,16,3);
sentry(ridge,24,19,3);
// The five-foot crossing is exactly as long as the pennant's protection.
seam('frost',sentry(highPass,38,15,5),42,16,41,16,40,16,39,16,38,16,40,15,39,15);
sentry(highPass,33,14,3);
seam('frost',sentry(highPass,25,12,4),26,15,26,14,26,13,26,12,26,11);
sentry(highPass,30,13,3);
sentry(highPass,18,10,4);
sentry(haulway,23,16,3);
seam('thorn',sentry(mere,16,6,3),14,7,15,7,16,7,17,7,18,7);
sentry(skerries,34,12,3);
sentry(birches,18,20,3);
seam('thorn',sentry(birches,34,17,3),34,16,34,15,34,14);
sentry(birches,20,14,3);
seam('frost',sentry(cleft,18,6,4),16,5,17,5,18,5,19,5,20,5);
sentry(cleft,32,13,3);
sentry(cleft,25,20,3);
seam('frost',sentry(icewalk,13,16,4),10,17,11,17,12,17,13,17,14,17);
sentry(icewalk,15,15,3);
// Mine vents run through the rails. The old valve cools the centre line.
seam('fire',sentry(forgeLand,12,16), 9,13, 9,12, 9,11);
seam('fire',sentry(forgeLand,19,18), 16,18, 17,18, 18,18);
seam('fire',sentry(forgeLand,19,26), 17,29, 18,29, 19,29, 19,28);
seam('fire',sentry(forgeLand,33,11), 30,11, 31,11, 32,11);
seam('fire',sentry(forgeLand,29,29), 26,26, 26,27, 26,28);
seam('fire',sentry(forgeLand,31,17,3), 30,17, 32,17, 33,17);
sentry(forgeLand,9,25,3);
sentry(forgeLand,22,20,4);
// A split root in the north, and overspilling pollen near the southern fruit.
seam('thorn',sentry(forest,31,13,5), 31,9, 32,9, 33,9, 34,9, 35,9);
seam('thorn',sentry(forest,32,27,5), 32,30, 33,30, 34,30, 35,30);
seam('thorn',sentry(forest,40,14), 40,15, 40,13);
seam('thorn',sentry(forest,17,12), 17,15, 17,14, 17,13);
seam('thorn',sentry(forest,16,26), 16,24, 16,25, 16,28);
sentry(forest,24,22,3);
sentry(forest,27,10,3);
// Each pier breaks on its own tide. The hidden white-flower
// ford and the stairs by the mill remain open even at high water.
seam('surf',sentry(sea,18,11,3), 18,8, 18,9, 18,10);
seam('surf',sentry(sea,28,7,3), 29,7, 30,7, 31,7);
seam('surf',sentry(sea,29,18,5), 30,14, 31,14, 32,14, 33,14);
seam('surf',sentry(sea,15,22), 13,24, 14,24, 15,24);
seam('surf',sentry(sea,20,30), 20,27, 20,28, 20,29);
seam('surf',sentry(sea,29,35), 31,33, 32,33, 33,33);
seam('surf',sentry(sea,31,41), 31,42, 31,43);
sentry(sea,14,34,5);
sentry(sea,12,41,3);
// The road home also passes through a handful of old hunting grounds.
// No sentries in the teaching grove, village, residential interiors or mill.
seam('shade',sentry(L,90,29), 89,30, 90,30, 91,30);
seam('shade',sentry(L,98,24), 96,24, 97,24, 97,25);
sentry(L,89,26,3);
sentry(L,95,26,3);
sentry(L,92,35,3);
seam('thorn',sentry(L,12,54), 13,54, 13,55, 13,56);
sentry(L,19,54,4);
sentry(L,24,30,3);
sentry(L,13,12,3);
seam('fire',sentry(L,94,60), 93,58, 94,58, 95,58, 96,58);
sentry(L,96,60,3);
sentry(L,99,54,3);
sentry(L,56,18,3);
sentry(L,64,18,3);
seam('shade',sentry(D,62,23), 60,23, 60,24, 60,25);
sentry(D,30,14,3);
sentry(D,12,31,3);
sentry(D,58,10,4);
seam('fire',sentry(ash,17,22), 16,23, 17,23, 18,23);
sentry(ash,22,14,4);
sentry(ash,14,15,4);
sentry(ash,25,28,3);

const seamTypes={
 frost:{cycle:3800,warn:820,closed:1190,tint:'#acdeff'},
 fire:{cycle:3210,warn:780,closed:1060,tint:'#ff944d'},
 thorn:{cycle:4650,warn:1100,closed:1510,tint:'#c3ef72'},
 surf:{cycle:4180,warn:920,closed:1550,tint:'#6feaff'},
 shade:{cycle:5100,warn:1150,closed:1730,tint:'#d4a2ff'}
};
function wardQuiet(o){
 if(!o||s.taken[o.id]||s.spared[o.id])return true;
 if(hasRelic('knot')&&listening(o.r,o.x,o.y))return true;
 switch(o.k){
  case '7':return hasRelic('lantern')||s.gear.includes('mask');
  case '4':return s.gear.includes('mask');
  case '5':return s.phase||hasRelic('orders');
  case '8':return hasRelic('whistle')||!!listening(o.r,o.x,o.y);
  case '2':return shadeAt(o.r,o.x,o.y);
  case 'scarab':return wetAt(o.r,o.x,o.y);
  case 'nettle':return s.phase
 }
 return false
}
// Wind carried off the flag protects actual movement. Neither a menu nor a
// blocked move uses it. A second pennant refreshes it without stacking.
const windLength=()=>hasRelic('swallow')?8:5;
function windLeft(){
 const w=s.windward;
 return w&&w.room===s.room&&w.phase===s.phase?Math.max(0,w.until-s.steps):0
}
function takeWind(){
 s.windward={room:s.room,phase:s.phase,until:s.steps+windLength()}
}
function crossingState(line,t){
 if(!line||wardQuiet(line.owner))return null;
 const {kind,offset}=line;
 const safe=windLeft()>0||kind==='thorn'&&(s.phase||hasRelic('saltrose')||s.gear.includes('mosscloak')||s.gear.includes('eclipseMail'))||
  kind==='surf'&&hasRelic('boots')||kind==='fire'&&hasRelic('frostglass')||
  kind==='frost'&&hasRelic('rivets')||kind==='shade'&&(s.phase||hasRelic('lantern'));
 const {cycle,warn,closed,tint}=seamTypes[kind];
 const left=cycle-(t+offset)%cycle;
 return {kind,tint,safe,shut:!safe&&left<=closed,rise:safe?0:Math.max(0,Math.min(1,(closed+warn-left)/warn))}
}
function refuge(x,y){
 return havens.has(keyAt(x,y))||camps.some(o=>o.r===s.room&&Math.abs(x-o.x)+Math.abs(y-o.y)<=2)
}
function preyTile(x,y){
 const k=tile(x,y);
 return walkable(k)||trailPickup(k)||k==='r'||k==='stag'||k==='m'||k==='i'||k==='v'||s.spared[objectAt(x,y)?.id]
}
function shadowPath(x,y,o,tx=s.x,ty=s.y){
 // Seek on the actual paths. Never cut through another encounter, a locked
 // gate or the wall that the traveler is using as cover.
 const q=[[x,y,[]]],seen=new Set([keyAt(x,y)]);
 for(let i=0;i<q.length;i++){
  const [u,v,path]=q[i];
  if(Math.abs(tx-u)+Math.abs(ty-v)<=1)return path;
  if(path.length>o.reach+2)continue;
  for(const [a,b] of neighbors(u,v)){
   const id=keyAt(a,b);
   if(seen.has(id))continue;
   seen.add(id);
   if(!visible.has(id)||!preyTile(a,b)||refuge(a,b)||['i','v'].includes(ground(a,b)))continue;
   q.push([a,b,[...path,[a,b]]])
  }
 }
}
// Short-lived effects stay out of saves, encounter resolution and rewind snapshots.
let shadeSlide=null,shelterFlash=null;
function arriveUnderCover(from){
 const id=keyAt(s.x,s.y),line=seams.get(id),t=performance.now();
 const hunter=currentHunter(),sheltered=refuge(s.x,s.y);
 if(havens.has(id))takeWind();
 const protectedStep=!windLeft()&&line&&crossingState(line,t)?.safe&&!crossingState(seams.get(from),t)?.safe;
 if(havens.has(id)||hunter&&sheltered||protectedStep){
  shelterFlash={id,t,phase:s.phase,ward:!!protectedStep,
   repelled:hunter&&sheltered?[s.hunt.x,s.hunt.y]:null}
 }else shelterFlash=null
}
function breakHunt(){
 delete s.hunt;delete s.lastStep;shadeSlide=null
}
const tactics={
 pike:['直刺','繞到槍尖的側面，或趁收槍通過。'],
 quake:['震地','裂痕逐圈向外散開。繞進裂痕背後。'],
 briar:['纏根','荊棘纏住前路，沿兩側繞過。'],
 dive:['俯衝','牠撲向你原先的方向。轉彎甩開牠。'],
 jaws:['夾擊','兩張嘴分守左右。尾巴在南面。'],
 shade:['影襲','退回上一步，或讓追影跟錯方向。']
};
function currentHunter(){
 const h=s.hunt,o=h&&things.get(h.id);
 return o?.r===s.room&&h.phase===s.phase&&!windLeft()&&!wardQuiet(o)?o:null
}
function exposed(x,y){
 return nowVisible(x,y)&&preyTile(x,y)&&!refuge(x,y)&&!['i','v'].includes(ground(x,y))
}
// A threat is drawn from the same list that resolves the next input.
// Lock the aim between beats so a sidestep really leaves a spear behind.
function prepareStrike(o,h,from,noise){
 const kind=o.tactic,[u,v]=xy(from),mx=s.x-u,my=s.y-v;
 const dx=s.x-o.x,dy=s.y-o.y,range=o.reach+(noise?1:0);
 const aimX=Math.abs(dx)>=Math.abs(dy)?Math.sign(dx):0,aimY=aimX?0:Math.sign(dy);
 h.cells=[];h.rush=noise;
 const mark=(x,y)=>{
  if(!exposed(x,y))return false;
  if(x!==s.x||y!==s.y)h.cells.push(keyAt(x,y));
  return true
 };
 const line=(x,y,a,b,n)=>{
  for(let i=1;i<=n;i++)if(!mark(x+i*a,y+i*b))break
 };
 if(kind==='pike'){
  const beat=(h.age-1)%3;
  if(!beat||noise||!h.aim)h.aim=[aimX,aimY];
  if(beat!==2||noise)line(o.x,o.y,...h.aim,range);
 }else if(kind==='jaws'){
  // The two heads watch opposite approaches. The bell still turns both.
  for(const side of [-1,1]){
   line(o.x,o.y,side,0,range);
   if(noise&&exposed(o.x+side,o.y))mark(o.x+side,o.y-1)
  }
  if(dy<0||noise)line(o.x,o.y,0,-1,2)
 }else if(kind==='quake'){
  // Follow the ground, not a circle that cuts through a wall or a chasm.
  const ring=(h.age-1)%4+1;
  if(ring===4&&!noise)return;
  let front=[[o.x,o.y]];
  const seen=new Set([o.id]),radius=noise?Math.min(3,ring+1):ring;
  for(let i=1;i<=radius;i++){
   const next=[];
   for(const [x,y] of front)for(const [a,b] of neighbors(x,y)){
    const id=keyAt(a,b);
    if(seen.has(id)||!exposed(a,b))continue;
    seen.add(id);next.push([a,b]);
    if(i===radius||noise&&i===radius-1)mark(a,b)
   }
   front=next
  }
 }else if(kind==='briar'){
  // A rooted patch stays where it budded. It cannot pivot after the player.
  const beat=(h.age-1)%4;
  if(!beat||noise||!h.bud)h.bud=[s.x+mx,s.y+my,mx,my];
  const [x,y,a,b]=h.bud;
  if(beat===3&&!noise)return;
  if(mark(x,y)){
   if(beat===1||noise)line(x,y,a,b,1);
   if(beat===2||noise)for(const sign of [-1,1])mark(x+sign*b,y-sign*a)
  }
 }else if(kind==='dive'){
  if(h.age%2||noise)line(s.x,s.y,mx,my,noise?3:2)
 }
}
function pursueShade(o,h,noise){
 const path=shadowPath(h.x,h.y,o);
 if(!path){delete s.hunt;return}
 const stride=noise?3:h.age===1?0:h.age%3===0?2:1;
 if(stride&&path.length){
  const steps=path.slice(0,stride);
  shadeSlide={h,points:[[h.x,h.y],...steps],t:performance.now()};
  [h.x,h.y]=steps.at(-1)
 }
 h.rush=noise
}
function huntStep(from,noise){
 const list=sentries.get(s.room);
 s.lastStep=from;
 if(!list||windLeft()||refuge(s.x,s.y)||['i','v'].includes(ground(s.x,s.y))){delete s.hunt;return}
 // The last protected step may land on a prize without alarming distant foes.
 if(s.windward?.until===s.steps)noise=false;
 let o=currentHunter(),h=s.hunt;
 const dist=p=>Math.abs(s.x-p.x)+Math.abs(s.y-p.y);
 const sees=(p,extra)=>dist(p)<=p.reach+extra&&nowVisible(p.x,p.y)&&!wardQuiet(p);
 if(o&&h.x===s.x&&h.y===s.y){delete s.hunt;return}
 if(!o||!sees(o,o.tactic==='shade'?2:1)||!nowVisible(h.x,h.y)||h.kind!==o.tactic){
  delete s.hunt;
  o=list.filter(p=>sees(p,noise?2:0)).sort((a,b)=>dist(a)-dist(b))[0];
  if(!o)return;
  h=s.hunt={id:o.id,kind:o.tactic,x:o.x,y:o.y,phase:s.phase,age:0};
  shadeSlide=null
 }
 if(!h.age){fx('warning');flash(o.x,o.y,'#ff9663')}
 h.age++;
 if(o.tactic==='shade')pursueShade(o,h,noise);
 else prepareStrike(o,h,from,noise);
 const next=autoPath[0]||(held&&[s.x+dirs[held][0],s.y+dirs[held][1]]);
 if(next&&ambush(...next)){stopWalk();target=next}
}
function ambush(x,y){
 const o=currentHunter();
 if(!o||!exposed(x,y))return null;
 const h=s.hunt,id=keyAt(x,y);
 if(s.lastStep===id)return null;
 if(o.tactic!=='shade')return h.cells?.includes(id)?o:null;
 const d=Math.abs(x-h.x)+Math.abs(y-h.y);
 if(d>1&&!(h.rush&&d===2&&Math.abs(x-s.x)+Math.abs(y-s.y)===1))return null;
 if(d===2&&x!==h.x&&y!==h.y&&!preyTile(x,h.y)&&!preyTile(h.x,y))return null;
 return o
}
function perilAt(x,y,t,queued){
 if(x===s.x&&y===s.y)return false;
 const line=seams.get(keyAt(x,y)),pulse=crossingState(line,t);
 if(pulse?.shut){
  stopWalk();target=null;flash(x,y,pulse.tint);fx(line.kind==='surf'?'tide':'deny');
  // Recoil only along the step actually taken. No push into a bottle, a
  // closed gate, a monster, or across an entrance that has since changed.
  if(s.lastStep!=null){
   const [u,v]=xy(s.lastStep);
   if(Math.abs(s.x-u)+Math.abs(s.y-v)===1&&walkable(tile(u,v))&&!crossingState(seams.get(s.lastStep),t)?.shut){
    const dx=u-s.x,dy=v-s.y;
    s.x=u;s.y=v;s.steps++;s.footfalls=null;breakHunt();
    stepAnim={dx,dy,time:t};reveal(true);update()
   }
  }
  mapEcho={kind:'retreat',x:s.x,y:s.y,dx:Math.sign(x-s.x),dy:Math.sign(y-s.y),t};
  lockUntil=t+140;return true
 }
 const o=ambush(x,y);
 if(!o)return false;
 stopWalk();target=null;flash(x,y,'#ff6552');
 if(queued){target=[x,y];update()}else fight(o.k,o.x,o.y,true,false,true);
 return true
}
// The pennants mark windbreaks at exposed crossings and turns.
const havens=new Set();
function shelter(r,...pairs){
 for(let i=0;i<pairs.length;i+=2){
  const x=pairs[i],y=pairs[i+1],id=idAt(r.id,x,y);
  if(!['.','+','-'].includes(r.grid[y][x])||things.has(id)||seams.has(id))throw Error('Occupied shelter '+[r.id,x,y]);
  havens.add(id)
 }
}
// Narrow blind corners in the old sentry walk; the east turret has an
// exposed flank. The middle line on the river is left entirely intact.
rect(ridge,10,12,1,2,'w',9);
rect(ridge,16,13,1,3,'w',9);
rect(ridge,22,12,1,4,'w',9);
rect(ridge,28,14,1,2,'w',9);
shelter(haulway,19,15);
shelter(mere,13,7,19,7);
shelter(skerries,32,14,32,9);
shelter(birches, 18,22, 17,16, 22,17, 34,19, 34,13);
shelter(cleft, 15,5, 21,5, 32,10, 26,17, 26,23);
shelter(icewalk, 9,17, 15,17, 21,17);
shelter(highPass,43,16, 26,16, 23,9, 14,9, 36,16);
shelter(ridge, 9,35, 15,36, 15,14, 27,15, 29,20);
// A broken ash chute rejoins the line on the far side of the first vent.
path(forgeLand,'.',0,[7,13,7,10,8,10],10);
rect(forgeLand,7,11,1,1,'i',10);
shelter(forgeLand,7,12, 14,18, 20,18, 15,29, 26,25);
// Crawl out of the spring into the grove of the old tree. The route
// breaks sight twice, but opens at the feet of the thorncap.
rect(forest,30,14,1,2,'i',11);
rect(forest,31,14,1,1,'.',11);
shelter(forest, 30,20, 36,10, 35,29, 19,20, 16,30);
// A submerged line of mooring stones lies just off the main pier.
path(sea,'v',0,[27,23,27,22,29,22,29,21,29,20],6);
shelter(sea, 18,7, 31,12, 27,24, 34,32, 11,35);
shelter(L, 94,34, 92,28, 97,26, 96,57, 23,30, 16,54);
shelter(D, 61,25, 31,14, 56,10);
shelter(ash, 15,24, 22,16);
// Weathered bellposts on the far roads. A chime will carry the red knot
// across a ravine, but tying it is never needed to cross the border.
for(const [r,x,y] of [[ridge,20,36],[forgeLand,10,15],[forest,37,28],[sea,23,22],[L,92,61]]){
 put(r,x,y,'clapper',{name:'風裡的銅鈴'})
}

// Share the intercept predicate with movement, including its free step back.
// The danger on a distant tile is not knowable before the next step.
function threatTile(x,y){
 return Math.abs(x-s.x)+Math.abs(y-s.y)===1&&nowVisible(x,y)?ambush(x,y):null
}
const terrainCues={
 frost:['冰刺','等冰刺縮回雪裡。','冰刺已經伏下。'],
 fire:['火隙','火光熄滅後就能通過。','石縫已經冷卻。'],
 thorn:['棘叢','等荊棘收攏再走。','荊棘已經伏倒。'],
 surf:['浪頭','等海水退下棧橋。','浪花打不動你的腳步。'],
 shade:['鬼手','等手指縮回地下。','伸出的手已經沉寂。']
};
function fieldCue(pt){
 if(!pt){
  if(windLeft())return ['避風　·　還有 '+windLeft()+' 步','攔截與地面陷阱暫時失效。','sheltered'];
  if(havens.has(keyAt(s.x,s.y)))return ['避風處','踏入青盾旗下，帶走 '+windLength()+' 步掩護。','sheltered'];
  if(!currentHunter())return;
  pt=neighbors(s.x,s.y).find(p=>threatTile(...p));
  if(!pt)return
 }
 const [x,y]=pt,id=keyAt(x,y),foe=threatTile(x,y);
 if(foe){
  const groundRisk=crossingState(seams.get(id),performance.now());
  const [name,move]=tactics[foe.tactic];
  const tip=groundRisk?.shut?'等地面平息，踏入仍會交戰。':'踏入即交戰。'+move;
  return [foe.profile[0]+'　·　'+name,tip,'hostile']
 }
 if(havens.has(id))return ['避風處','離旗後 '+windLength()+' 步內，可穿過攔截和地面陷阱。','sheltered'];
 if(s.hunt?.cells?.includes(id)&&currentHunter()&&s.lastStep!==id)
  return [tactics[s.hunt.kind][0],tactics[s.hunt.kind][1],'hostile'];
 if(s.hunt?.x===x&&s.hunt.y===y&&currentHunter()?.tactic==='shade'&&!objectAt(x,y))
  return [currentHunter().profile[0]+'的影子','你走一步，影子就會跟上。','hostile'];
 const crossing=crossingState(seams.get(id),performance.now());
 if(crossing){
  const [name,warning,quiet]=terrainCues[crossing.kind];
  return [name,crossing.safe?quiet:warning,crossing.safe?'sheltered':'']
 }
}
