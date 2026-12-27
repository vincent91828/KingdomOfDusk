// Headless playthroughs. Extract the shipped rules. Paths are planned from
// world data, but all steps, victories, switches and travel use game actions.
const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('dist/index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];new Function(source);
const part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b));
const rules=part("'use strict';","// All world art")+part('const packedJourney=',"const icons=")+part("const endStory","// Only the area")+part("function backToFire","function bagDialog")+part("function tideRate(round)","function startFilm(d,options)");
const test=()=>{
 let d,stepAnim,burst,gold='gold',lastToast,backing={};
 const localStorage={setItem:(k,v)=>backing[k]=v,getItem:k=>backing[k]??null};
 var document={getElementById:()=>({classList:{add(){}},querySelectorAll:()=>[]}),querySelectorAll:()=>[]};
 function icon(){return ''} function pix(){return ''} function paintIcons(){}
 function attachView(kind){d.view=kind}
 function drawAtlas(){return {left:0,top:0,scale:1}}
 function openDialog(tag,title,body,options){d={tag,title,body,options};modal=true;stopWalk()}
 function closeDialog(){modal=false;d=null}
 function playClash(plan,done){assert.ok(plan.beats.length);done()}
 function fx(){}
 function showRelic(id){openDialog('遺物',relics[id][0],'',[['收下',closeDialog]])}
 function rewardEffects(){} function quickCut(){}
 function sceneryEvent(){}
 function toast(n){lastToast=n}
 function home(){}
 function update(){}
 function numberFX(){}
 // Inspect historical states in isolation, including pre-watch fixtures.
 function restoreLastEvent(){assert.ok(undoStack.length);recover(undoStack.pop())}
 function fireAt(x,y,r=0){let c=things.get(keyAt(x,y,r));assert.ok(c&&c.k==='camp'&&s.lit[c.id],JSON.stringify(c));backToFire(c);assert.equal(s.room,r)}
 function choose(n){assert.ok(d,n);let b=d.options.find(a=>a[0]===n);assert.ok(b,n+' '+d.title);b[1]()}
 // Try a short sidestep or return to cover when a shadow cuts off the next
 // tile. Preview walks on plain floor only; replay the chosen steps for real.
 function avoid(p){
  const blocked=()=>{const o=ambush(...p);return o&&atFoe(o).cost>0};
  if(!blocked())return [];
  const origin=s,seen=visible,slide=shadeSlide,oldBurst=burst;
  const q=[[origin,[]]],visited=new Set();
  try{
   for(let i=0;i<q.length&&i<550;i++){
    const [node,route]=q[i];s=node;
    const h=s.hunt,sig=[s.x,s.y,s.lastStep,h?.id,h?.x,h?.y,h?.age%3,h?.rush].join();
    if(visited.has(sig))continue;visited.add(sig);
    visible=new Set();
    for(const o of sentries.get(s.room)||[]){
     if(Math.abs(o.x-s.x)+Math.abs(o.y-s.y)>o.reach+2)continue;
     for(let dx=-6;dx<=6;dx++)for(let dy=-5;dy<=5;dy++){
      const x=s.x+dx,y=s.y+dy,id=keyAt(x,y);
      if(!visible.has(id)&&inside(x,y)&&Math.hypot(dx,dy)<=eyeRange()&&ray(x,y))visible.add(id)
     }
     break
    }
    if(route.length)huntStep(s.lastStep,false);
    if(Math.abs(s.x-p[0])+Math.abs(s.y-p[1])===1&&!blocked())return route;
    if(route.length>9)continue;
    for(const [x,y]of neighbors(s.x,s.y)){
     if(x===p[0]&&y===p[1]||!walkable(tile(x,y))||ambush(x,y))continue;
     q.push([{...s,x,y,steps:s.steps+1,lastStep:keyAt(s.x,s.y),hunt:s.hunt&&{...s.hunt}},[...route,[x,y]]])
    }
   }
  }finally{s=origin;visible=seen;shadeSlide=slide;burst=oldBurst}
  return []
 }
 function waitFor(...p){
  const line=seams.get(keyAt(...p));
  while(crossingState(line,performance.now())?.shut)performance.wait()
 }
 function go(x,y){
  // Prefer quiet trails, then paths with monsters that can be beaten.
  let path;
  for(let combat of [false,true]){
   let q=[[s.x,s.y,[]]],seen=new Set([keyAt(s.x,s.y)]);
   for(let i=0;i<q.length&&!path;i++){
    let [u,v,p]=q[i];if(u===x&&v===y){path=p;break}
    for(let pt of neighbors(u,v)){
     let id=keyAt(...pt);if(seen.has(id))continue;
     let k=tile(...pt);
     if((x===pt[0]&&y===pt[1])||walkable(k)||['i','v','a','d','h','k','m','r','stag'].includes(k)||(combat&&(k==='spring'||k==='p'||k==='g'&&s.keys||enemies[k]&&!duel(k,...pt).fatal))){
      seen.add(id);q.push([...pt,[...p,pt]])
     }
    }
   }
   if(path)break
  }
  assert.ok(path,'unreachable '+[s.room,x,y,'from',s.x,s.y,s.hp,s.atk,s.def]);
  for(let [j,p]of path.entries()){
   let k=tile(...p);assert.equal(Math.abs(s.x-p[0])+Math.abs(s.y-p[1]),1);
   // Wait for the gap, as a player would. An interception settles at the
   // current tile, so the original walk still has to be made afterward.
   for(const step of avoid(p)){waitFor(...step);interact(...step);assert.deepEqual([s.x,s.y],step)}
   waitFor(...p);
   if(ambush(...p)){
    const guard=ambush(...p);
    assert.ok(!atFoe(guard).lethal,'detour required '+[s.room,s.x,s.y,p,guard.species,x,y]);
    interact(...p);if(d)closeDialog();assert.ok(s.taken[guard.id])
   }
   interact(...p,k==='portal'&&objectAt(...p)?.to[0]===tower.id);
   if(k==='B'){
    assert.ok(!d&&pullBell('e',0));tendBell(859);assert.ok(!d);releaseBell('e');tendBell(900);assert.ok(!d);
    assert.ok(pullBell('e',1000));tendBell(1860);assert.ok(d)
   }
   if(d?.options.some(a=>a[0]==='和平借道'))choose('和平借道');
   else if(k!=='keeper'&&d?.options.some(a=>a[0]==='迎戰'))choose('迎戰');
   if(d?.options.some(a=>a[0]==='使用鑰匙'))choose('使用鑰匙');
   if(d&&k==='keeper'&&d.options.some(a=>a[0]==='用凝膠 ×1 交換'))choose('用凝膠 ×1 交換');
   if(d&&k!=='B')closeDialog();
   if(j<path.length-1||enemies[k]||items[k]||k==='r')assert.ok(s.x===p[0]&&s.y===p[1],'blocked '+[k,s.room,p,s.x,s.y,lastToast]);
   assert.ok(s.hp>0&&s.hp<=s.max)
  }
 }
 function trip(...route){for(let i=0;i<route.length;i+=2)go(route[i],route[i+1])}
 function status(n){console.log(n,JSON.stringify({room:s.room,phase:s.phase,hp:s.hp,max:s.max,atk:s.atk,def:s.def,relics:s.bag.length,marks:s.marks.length,kills:s.kills,steps:s.steps}))}
 function start(){s=newState();modal=false;d=null;playing=true;loaded=true;undoStack=[];atlas={};pins={};reveal()}
 // The last fire visited may be in a different room. Return to the nearest
 // lit camp in this room first, even when the approach was from the far end.
 for(const phase of [0,1]){
  start();s.room=cleft.id;s.phase=phase;s.x=7;s.y=22;reveal(true);
  const west=things.get(keyAt(6,21));
  assert.equal(s.fireside,west.id);
  backToFire(things.get(START));assert.equal(s.fireside,START);
  moveWorld(highPass.id,48,16,phase);interact(48,17);assert.equal(s.room,cleft.id);
  trip(34,22);s.hp=1;interact(33,22);choose('迎戰');
  assert.deepEqual([s.room,s.x,s.y,s.phase,s.hp,s.fireside],[cleft.id,...campLanding(west),0,1,west.id]);
  assert.equal(s.kills,0);assert.ok(!undoStack.length);
  // With both camps lit, distance wins. With none lit, use the last fire.
  const north=things.get(idAt(ridge.id,21,17)),south=things.get(idAt(ridge.id,18,40));
  s.lit[north.id]=s.lit[south.id]=1;
  moveWorld(ridge.id,19,20,phase);assert.equal(returnFire().id,north.id);
  moveWorld(ridge.id,19,38,phase);assert.equal(returnFire().id,south.id);
  moveWorld(lodge.id,11,13,phase);assert.equal(returnFire().id,west.id)
 }
 // A drained lake must leave real floor under both caches after pickup.
 start();grantRelic('watch');moveWorld(mere.id,6,15,0);interact(7,15);
 trip(6,13,13,13);interact(13,14);
 const petals=()=>getHaul().total.nettle||0;
 assert.equal(petals(),1);storeGame();loadStore();
 assert.deepEqual([s.x,s.y],[13,14]);assert.ok(walkable(tile(s.x,s.y)));
 undo();assert.equal(petals(),0);assert.equal(tile(13,14),'cache');
 interact(13,14);interact(13,13);interact(13,14);assert.equal(petals(),1);
 trip(13,13,20,13,20,11);assert.ok(walkable(tile(s.x,s.y)));
 // Check the actual return squares, including the back of the throne.
 const trails=portals.filter(o=>o.trailDoor);assert.equal(trails.length,26);
 for(const phase of [0,1])for(const exit of trails){
  start();moveWorld(...exit.to,phase);
  assert.ok(walkable(tile(s.x,s.y)),exit.name+' landing');
  assert.ok(neighbors(s.x,s.y).some(([x,y])=>objectAt(x,y)?.to?.[0]===exit.r),exit.name+' return')
 }
 console.log('V19.1 · local defeat, camp priority, lake cache, reload and trail landings passed');
 // V19.3. Whoever steps out of a doorway looks away from it, in both eras,
 // and a second push in that direction never walks straight back inside.
 let turned=0;
 for(const phase of [0,1])for(const exit of portals){
  start();atlas={};s.room=exit.r;s.phase=phase;s.face='W';moveWorld(...exit.to,phase);
  const back=Object.keys(dirs).find(k=>{const o=things.get(keyAt(s.x-dirs[k][0],s.y-dirs[k][1]));return o?.k==='portal'&&o.to[0]===exit.r});
  assert.equal(crossing.room,s.room);assert.equal(crossing.first,true);
  if(!back)continue;
  turned++;assert.equal(s.face,back,exit.name||exit.style);
  const [dx,dy]=dirs[s.face];assert.notEqual(objectAt(s.x+dx,s.y+dy)?.to?.[0],exit.r);
  moveWorld(...exit.to,phase);assert.equal(crossing.first,false);assert.equal(crossing.face,'')
 }
 assert.ok(turned>=130);console.log('V19.3 · every doorway faces outward, first visits noted',turned);
 // V19.4. Every address can be reached on foot from a doorway of its map and
 // accepts its letter once. Letters move no tile, and a rewind returns them.
 const addressed=Object.entries(postbag).filter(([,l])=>l.at);
 assert.equal(Object.keys(postbag).length,7);assert.equal(addressed.length,6);
 for(const [key,l] of addressed){
  const o=things.get(l.at);let served=0;
  for(const phase of key==='bell'?[1]:[0,1]){
   const ways=key==='twin'?[{to:[winterCopy.id,8,15]}]:portals.filter(p=>p.to[0]===o.r&&(p.phase===undefined||p.phase===phase));assert.ok(ways.length,key);
   let landed=false;
   for(const way of ways){
    start();s.mail={};s.atk=s.def=900;s.hp=s.max=9000;grantRelic('watch');moveWorld(...way.to,phase);
    const side=neighbors(o.x,o.y).find(([x,y])=>walkable(tile(x,y))&&!objectAt(x,y));
    if(!side)continue;
    try{go(...side)}catch{continue}
    landed=true;break
   }
   assert.ok(landed,key+' cannot be reached');
   const was=[s.atk,s.def,s.max],grid=rooms.map(r=>r.grid.map(q=>q.join('')).join('/')).join('|');
   assert.equal(mailCount(),0);interact(o.x,o.y,true);choose(l.hand);
   assert.ok(s.mail[key]&&mailCount()===1);assert.ok(d.body.includes(l.from));
   const b=l.boon;assert.deepEqual([s.atk,s.def,s.max],[was[0]+(b.atk||0),was[1]+(b.def||0),was[2]+(b.hp||0)]);
   closeDialog();deliver(o);assert.equal(mailCount(),1);assert.equal(s.atk,was[0]+(b.atk||0));
   interact(o.x,o.y,true);assert.ok(!d?.options.some(q=>q[0]===l.hand));if(d)closeDialog();
   assert.equal(rooms.map(r=>r.grid.map(q=>q.join('')).join('/')).join('|'),grid);
   while(s.mail[key])undo();assert.deepEqual([s.atk,s.def,s.max],was);served++
  }
  assert.ok(served)
 }
 // The seventh is the letter that already waited at the inn.
 start();s.mail={};assert.ok(mailList().includes('袋子裡沒有這一封'));
 grantRelic('letter');assert.ok(!mailList().includes('袋子裡沒有這一封'));assert.ok(!mailed('dawn'));
 s.discoveries.post=1;assert.ok(mailed('dawn'));
 // Questions appear with their first sign, collect clues, then close. The
 // list reports the journey and is never consulted by it.
 start();s.mail={};assert.equal(pondering().length,0);assert.equal(freshWonders().length,0);
 go(66,54);assert.deepEqual(pondering().map(w=>w.id),['hinge']);assert.equal(freshWonders().length,1);
 const calm=copy(s);let pages=wonderPages();assert.deepEqual(s,calm);
 assert.ok(pages.includes('<i>新</i>')&&pages.includes('野地裡的門檻'));assert.equal(freshWonders().length,0);
 trip(66,58,64,58,68,53);assert.equal(s.room,abbey.id);
 assert.ok(!pondering().some(w=>w.id==='hinge')&&understood().some(w=>w.id==='hinge'));
 for(const w of wonders){
  start();s.mail={};assert.ok(!w.done(),w.id+' starts solved');
  s.read[w.sign[0]]=['x','y','z'];assert.ok(pondering().includes(w),w.id);assert.ok(cluesOf(w).length);
  assert.ok(!(w.q+postbagText()).match(/[;；]/));
 }
 function postbagText(){return Object.values(postbag).map(l=>l.to+(l.text||'')).join('')}
 // An older save gains the bag once, in the present and in every snapshot.
 start();delete s.mail;undoStack=[copy(s)];openMailbag(false);assert.ok(d.body.includes('mailbag'));closeDialog();
 assert.ok(s.mail&&undoStack[0].mail);openMailbag(false);assert.ok(!d);
 console.log('V19.4 · seven letters, reachable addresses, open questions and older saves passed');
 // V19.7. While the debugging ghost is out, nothing reaches the save.
 start();storeGame();const sealed=backing[slot];ghost={};s.hp=1;s.x=3;storeGame();assert.equal(backing[slot],sealed);
 ghost=null;storeGame();assert.notEqual(backing[slot],sealed);
 const listed=ghostSource.match(/const ghostTour=\[([\s\S]*?)\n\];/)[1].match(/\b[a-zA-Z]+\b/g);
 assert.equal(new Set(listed).size,rooms.length,'a map is missing from the ghost tour');
 console.log('V19.7 · ghost never saves, every map listed');
 // V15. Only the learned powers may change the rules, never a menu visit.
 // Four new journeys, each walking out from the village and returning by fire.
 for(const [x,y,loot] of [[62,50,''],[72,58,''],[47,60,'fig'],[58,70,'']]){
  start();assert.ok(!Object.values(menus()).some(Boolean));go(x,y);
  assert.equal(s.bag.join(),loot);assert.ok(!highSpeed()&&!menus().undo&&!travelForge()&&!inviteMatch({role:'miner'}));
  if(x===72){assert.equal(getHaul().free[1],1);assert.ok(!getHaul().victories[1]&&!s.kills)}
  assert.ok(menus().map);fireAt(58,59);assert.ok(s.room===0&&walkable(tile(s.x,s.y)));
 }
 start();trip(53,76);assert.ok(highSpeed()&&!menus().undo&&!s.kills);
 undo();assert.ok(highSpeed());fireAt(58,59);
 trip(66,58,64,58,68,53,11,7);interact(11,6);
 assert.ok(!menus().undo&&!hasRelic('watch')&&s.read.dial);closeDialog();fireAt(58,59);
 trip(42,75,42,82,36,82);assert.ok(!watchReady());fireAt(58,59);
 trip(64,58,48,64,36,58,33,59);assert.ok(watchReady()&&!s.kills);fireAt(58,59);
 trip(64,58,68,53,11,6);assert.ok(menus().undo&&menus().rewind&&!s.kills);
 undo();assert.ok(!menus().undo&&tile(11,6)==='r');
 start();s.taken[keyAt(55,61)]=1;
 assert.ok(!canForge()&&!commitGear('craft','sprout'));assert.ok(!highSpeed());
 checkpoint();grantRelic('pin');assert.ok(highSpeed());restoreLastEvent();assert.ok(!highSpeed());
 s.x=57;s.y=63;assert.ok(canForge()&&commitGear('craft','sprout'));
 s.x=58;s.y=60;assert.ok(!commitGear('break','sprout'));grantRelic('file');
 assert.ok(byFire()&&commitGear('break','sprout'));s.x=70;assert.ok(!canForge());
 grantRelic('pick');assert.ok(canForge());
 s.atk=120;s.def=85;
 const second=atFoe(habitats['1'].find(o=>!s.taken[o.id]));
 assert.ok(!canFinishQuickly(second));grantRelic('fang');
 assert.ok(canFinishQuickly(second)&&canFinishQuickly(atFoe(habitats.moss[0])));
 for(const k of ['mimic','keeper','winter'])assert.ok(!canFinishQuickly(atFoe(habitats[k][0])));
 const beforeBattle=()=>{
  start();s.x=55;s.y=60;s.hp=120;s.atk=18;s.def=19;s.bag=['pin','fang','watch'];reveal()
 };
 beforeBattle();interact(55,61);
 assert.equal(s.kills,1);assert.equal(s.hp,126);assert.equal(getHaul().free[1],1);
 const settled=copy({s,atlas,undoStack});undo();assert.ok(!s.kills&&!getHaul().total[1]);
 beforeBattle();interact(55,61,true);choose('先離開');assert.ok(!s.kills);
 beforeBattle();interact(55,61,true);choose('迎戰');assert.deepEqual({s,atlas,undoStack},settled);
 beforeBattle();confirmAll=true;interact(55,61);assert.ok(!s.kills&&d);choose('無傷速決');confirmAll=false;
 assert.deepEqual({s,atlas,undoStack},settled);
 beforeBattle();s.atk=10;s.def=8;
 assert.ok(!canFinishQuickly(duel('1',55,61))); // healing cannot disguise incoming damage
 s.x=72;s.y=52;s.def=99;s.atk=190;interact(72,51);
 assert.ok(!s.kills&&s.spared[keyAt(72,51)]);
 start();s.atk=150;s.def=110;s.hp=s.max=420;
 for(const [r,x,y,role] of witnesses){
  const o=things.get(idAt(r,x,y)),match=contenders[role];if(!match)continue;
  s.room=r;s.x=x;s.y=y+1;s.phase=+(role==='hunter'||role==='digger');
  assert.ok(!inviteMatch(o));grantRelic('buckler');visitPerson(o);choose('叩盾邀戰');choose('切磋');
  assert.ok(hasRelic(match.reward)&&!s.taken[o.id]&&!s.kills);closeDialog();
  restoreLastEvent();assert.ok(!hasRelic(match.reward));s.bag=[]
 }
 for(const layer of [0,1]){
  start();s.room=inn.id;s.phase=layer;s.x=5;s.y=8;reveal();
  assert.ok(hiddenDoor(innSeam));go(4,8);assert.equal(s.room,wharf.id);
  go(22,10);for(const pt of catSteps)interact(...pt);
  go(12,10);assert.ok(s.discoveries.wharf);go(3,10);
  assert.equal(s.room,loft.id);assert.ok(!hiddenDoor(capeSeam));go(15,10);
  go(12,10);for(const pt of [...catSteps].reverse())interact(...pt);
  go(22,10);go(31,10);assert.equal(s.room,inn.id);assert.equal(s.phase,layer);assert.equal(s.kills,0);
  restoreLastEvent();assert.equal(s.room,wharf.id)
 }
 assert.equal(relicSite.size,60);
 start();s.room=sea.id;s.x=18;s.y=45;reveal();grantRelic('watch');
 const reachMill=()=>trip(18,46,...tideWalk.flat(),11,49,10,49,9,49);
 const turnWheel=()=>trip(9,48,8,48,7,48,7,49,7,50,8,50,9,50,9,49);
 reachMill();assert.equal(tile(8,49),'mill');trip(9,48,9,49);assert.equal(s.winding,0);
 turnWheel();assert.equal(tile(8,49),'r');go(8,49);
 assert.ok(hasRelic('ratchet')&&!highSpeed()&&tideRate(12)===1&&!s.kills);
 undo();assert.equal(tile(8,49),'r');undo();assert.equal(tile(8,49),'mill');assert.equal(s.winding,7);
 trip(9,49,8,49);assert.ok(grantRelic('pin')&&fullTide()&&tideRate(12)===3.5);
 trip(9,49,11,49,...[...tideWalk].reverse().flat(),18,46,18,45);
 console.log('V16 · counter-rotation, pickup before pin, rewind and return passed');
 start();
 for(const id of Object.keys(relics)){
  assert.ok(grantRelic(id)&&!grantRelic(id));assert.ok(relicSource(id))
 }
 assert.equal(s.bag.length,65);
 console.log('V16 · four departures, camp returns, zero-kill tide and watch, powers, forge and NPC rewards passed');
 {
 // V17: the two inputs spend the same dial. Loading, reaching backward over
 // a pickup and restoring the dial itself cannot create another winding.
 start();grantRelic('watch');s.x=42;s.y=58;reveal();
 for(let i=0;i<4;i++){checkpoint();s.keys++}
 undo();assert.equal(watchLeft(),1);rewindTo(1);assert.equal(s.keys,1);
 storeGame();loadStore();undo();rewindTo(0);
 assert.equal(watchLeft(),0);assert.equal(s.keys,1);
 interact(42,59);assert.equal(watchLeft(),2);assert.equal(undoStack.length,0);
 start();grantRelic('watch');grantRelic('fig');s.room=ridge.id;s.x=19;s.y=40;reveal(true);
 s.taken[idAt(0,55,61)]=1;s.discoveries.orchard=1;
 checkpoint();s.hp=7;s.x=19;s.y=33;reveal();interact(19,32);choose('迎戰');
 assert.deepEqual([s.room,s.x,s.y,s.hp],[ridge.id,18,39,7]);
 assert.ok(hasRelic('fig')&&s.discoveries.orchard&&getHaul().free[1]===1);
 assert.ok(!undoStack.length&&!s.hunt&&s.challenges[keyAt(19,32)]);
 s.room=shore.id;assert.equal(returnFire().r,ridge.id);
 start();s.x=93;s.y=34;reveal();interact(93,35);
 assert.equal(s.room,shore.id);assert.ok(!s.discoveries.hemlock);
 interact(18,7);assert.ok(s.discoveries.hemlock&&s.room===0&&s.x===93&&s.y===34);
 interact(93,35);assert.ok(s.room===shore.id&&!s.kills);
 start();s.room=ridge.id;s.x=15;s.y=36;reveal();
 interact(14,36);const foe=currentHunter();assert.equal(foe.species,'prism');
 assert.equal(ambush(13,36),foe);
 const loot=()=>getHaul().free[foe.k]||0;
 interact(13,36,true,true);assert.ok(!loot()&&s.x===14);
 s.atk=120;s.def=120;interact(13,36);
 assert.ok(!currentHunter()&&s.x===14&&s.taken[foe.id]&&loot()===1);
 interact(13,36);assert.equal(s.x,13);
 assert.equal(crossingState(seams.get(keyAt(10,35)),200),null);
 start();
 for(const [id,line] of seams){
  const {cycle,closed,warn}=seamTypes[line.kind];
  const peak=2*cycle-line.offset-closed/2;
  assert.ok(crossingState(line,peak).shut);
  assert.ok(!crossingState(line,peak-closed/2-warn/2).shut);
  assert.ok(crossingState(line,peak-closed/2-warn/2).rise>0);
  assert.ok(!crossingState(line,peak+closed).shut)
 }
 s.room=forgeLand.id;s.x=9;s.y=14;reveal();s.lastStep=keyAt(9,15);
 const vent=seams.get(keyAt(9,13)),ventHeat=2*seamTypes.fire.cycle-vent.offset-200;
 assert.ok(perilAt(9,13,ventHeat,false));assert.equal(s.y,15);assert.equal(s.hp,160);
 grantRelic('frostglass');assert.ok(!perilAt(9,13,ventHeat,false));
 start();s.x=93;s.y=34;grantRelic('knot');interact(93,33);
 assert.ok(wardQuiet(things.get(keyAt(92,35))));s.steps+=14;
 assert.ok(!wardQuiet(things.get(keyAt(92,35))));
 console.log('V17 · camp, rewind charges, living shadows, five terrain cycles, bell knot and two-way passage passed');
 }
 if(relicsOnly)return;
 // V14. Every individual must share its species row with its neighbours,
 // even on a return trip at the other end of the world.
 start();
 const types=Object.keys(bestiary),all=Object.values(habitats).flat();
 assert.ok(types.length>=60&&all.length>=180);
 assert.equal(new Set(types.map(id=>bestiary[id].row[0])).size,types.length);
 assert.deepEqual(new Set(types),new Set(Object.keys(habitats)));
 const concealed=/致命|無傷|重創|吃力|輕傷|擊敗|戰後|損失|無法承受|破防| HP|class="(loss|costly|safe)"/;
 for(const o of all){
  assert.equal(o.k,bestiary[o.species].family);assert.equal(o.profile,bestiary[o.species].row);assert.ok(Object.isFrozen(o.profile));
  assert.ok(drops[o.k]);assert.ok(!o.fixed);
  for(const phase of [0,1]){
   s.room=o.r;s.phase=phase;
   const a=atFoe(o);assert.equal(a.hp,o.profile[1]);assert.ok(!concealed.test(fieldCard(a)));
   assert.equal(insight(a),0);assert.equal(observation(o)[1],'');
   if(o.newWild)assert.ok(neighbors(o.x,o.y).some(p=>walkable(tile(...p))));
  }
 }
 for(const p of portals)assert.ok(!things.get(idAt(...p.to))?.newWild);
 // Compare open components on either side of every added encounter.
 // A group of neighbouring additions is treated as a single obstacle.
 for(const r of rooms)for(const phase of [0,1]){
  const extra=all.filter(o=>o.newWild&&o.r===r.id);
  if(!extra.length)continue;
  start();Object.assign(s,{room:r.id,phase});
  for(const o of extra){
   s.x=o.x;s.y=o.y;assert.ok(walkable(tile(o.x,o.y)),'old save overlaps '+o.id)
  }
  s.x=s.y=0;
  const pass=(x,y)=>walkable(tile(x,y))||['a','d','h','k','m','r','i','v','stag'].includes(tile(x,y));
  const zones=new Map();
  function flood(x,y){
   const id=keyAt(x,y);
   if(!zones.has(id)){
    const q=[[x,y]];zones.set(id,id);
    for(const [u,v] of q)for(const pt of neighbors(u,v)){
     const next=keyAt(...pt);if(!pass(...pt)||zones.has(next))continue;
     q.push(pt);zones.set(next,id)
    }
   }
   return zones.get(id)
  }
  const todo=new Set(extra);
  for(const o of todo){
   const group=[o],exits=new Set();todo.delete(o);
   for(const {x,y} of group)for(const pt of neighbors(x,y)){
    const other=objectAt(...pt);
    if(todo.delete(other))group.push(other);
    else if(pass(...pt))exits.add(flood(...pt))
   }
   assert.equal(exits.size,1,'new encounter closes trail '+[s.room,o.x,o.y,phase])
  }
 }
 for(const r of [9,10,11,12]){
  const row=all.filter(o=>o.r===r);
  assert.ok(row.some(o=>o.profile[1]<=40)&&row.some(o=>o.profile[1]>=900));
 }
 // Moving a character from helpless to overwhelming must not alter the
 // first encounter menu. Losing is safe and does not yield materials.
 start();s.x=55;s.y=60;s.hp=1;reveal();
 const encounter=()=>{interact(55,61,true);return [d.tag,d.title,d.body,d.options.map(a=>a[0])]};
 const frail=encounter();assert.ok(!s.challenges);closeDialog();
 s.hp=s.max;s.atk=90;assert.deepEqual(encounter(),frail);closeDialog();
 s.atk=10;s.hp=1;encounter();choose('迎戰');
 assert.ok(!modal&&s.challenges[keyAt(55,61)]);assert.deepEqual([s.x,s.y,s.hp,s.kills,undoStack.length],[...campLanding(things.get(START)),1,0,0]);
 assert.ok(!getHaul().total[1]);assert.ok(pastResult(duel('1',55,61)).includes('敗退'));
 for(const o of habitats['1'])assert.ok(insight(o)>0&&observation(o)[1].includes('血 23'));
 assert.equal(insight(duel('1',45,61)),0);assert.ok(!concealed.test(fieldCard(duel('1',55,61))));
 assert.equal(duel('1',55,61).hp,duel('1',16,18,s.gear,9).hp);
 s.x=55;s.y=60;s.atk=100;s.hp=s.max;interact(55,61);choose('迎戰');assert.equal(s.kills,1);assert.equal(s.hp,s.max);
 s.x=45;s.y=60;reveal();go(45,61);assert.equal(getHaul().total[1],2);
 assert.ok(fieldGuide('moss').some(o=>o.x===45));
 restoreLastEvent();assert.equal(getHaul().total[1],1);assert.ok(insight(duel('1',45,61)));
 start();s.atk=180;s.def=0;s.max=s.hp=1000;
 const shell=atFoe(habitats.logcap[0]);
 assert.ok(shell.beats[0].shed&&!shell.beats[0].damage&&!shell.blocked&&shell.beats[1].kind==='foe');
 assert.equal(shell.beats.filter(e=>e.shed).length,1);
 console.log('Fixed species, mixed clearings, hidden outcomes, fallback and shared drops passed',types.length,all.length);
 start();s.x=55;s.y=50;const glade=keyAt(55,50);assert.ok(quietGrove(glade));
 checkpoint();s.taken[keyAt(55,49)]=1;assert.ok(!quietGrove(glade));
 restoreLastEvent();assert.ok(quietGrove(glade));
 // The hound must offer a real attempt without disclosing the outcome.
 start();go(70,51);assert.ok(nowVisible(75,51));
 interact(71,51);interact(72,51);
 assert.ok(d&&!d.body.includes('盲側')&&d.options.some(a=>a[0]==='迎戰'));
 closeDialog();assert.equal(s.hp,160);assert.equal(s.x,71);
 trip(70,53,72,53,72,52);
 const hound=()=>atFoe(keeperDog);
 assert.ok(hound().pass&&!fieldCard(hound(),true).includes('盲側'));
 assert.equal(foundField('8',hound().field),false);
 interact(72,51,true);choose('和平借道');assert.ok(!modal&&atlas.ways.tail);assert.equal(s.x,72);assert.equal(s.y,51);
 assert.equal(s.kills,0);assert.ok(!getHaul().total[8]);
 go(75,51);assert.equal(s.room,ridge.id);interact(7,16,true);assert.equal(s.room,0);
 assert.equal(s.x,74);go(70,51);assert.equal(s.hp,160);
 start();s.phase=1;reveal();trip(72,52,72,51,75,51);assert.equal(s.room,ridge.id);
 trip(7,25,7,26,8,25,8,26);assert.ok(atlas.ways.echo);assert.equal(s.kills,0);
 trip(7,16,72,52,71,54);assert.equal(s.phase,1);assert.equal(s.room,0);
 start();trip(71,49,72,49);assert.ok(s.echo);go(71,51);
 assert.ok(hound().pass);storeGame();delete s.echo;loadStore();assert.ok(hound().pass);
 interact(72,51);assert.ok(atlas.ways.echo&&!atlas.ways.tail);restoreLastEvent();
 assert.ok(!s.spared[keeperDog.id]&&atlas.ways.echo);
 for(let i=0;i<4;i++)trip(70,51,71,51);
 assert.ok(!hound().pass);assert.equal(s.hp,160);
 console.log('Ore car, two quiet approaches, expiration, no preview leak and rewind passed');
 start();trip(61,57,58,56);assert.equal(s.kills,0);assert.ok(atlas.ways.wings);
 go(57,54);assert.equal(s.room,1);assert.ok(s.shaft);interact(54,41);
 assert.equal(s.room,0);assert.equal(s.hp,160);restoreLastEvent();assert.equal(s.room,1);
 restoreLastEvent();assert.ok(!s.shaft);assert.equal(s.room,0);assert.equal(s.x,57);
 start();s.x=81;s.y=58;reveal();trip(81,57,83,58);assert.ok(atlas.ways.drain);assert.equal(s.kills,0);
 go(84,58);assert.equal(s.hp,160);assert.equal(s.x,84);
 start();s.x=37;s.y=58;s.phase=1;reveal();go(36,58);assert.ok(atlas.ways.bud);assert.equal(s.hp,160);
 assert.equal(s.kills,0);assert.ok(!getHaul().total.nettle);
 console.log('Dark shaft, sleeping bats, water gate and yesterday buds passed');
 // Step into a dark reflection from a new game; traverse both sides
 // without handing out any equipment, map flags or monster drops.
 for(const phase of [0,1]){
  start();s.phase=phase;reveal();assert.equal(tile(66,62),'~');
  trip(66,58,66,61);assert.equal(tile(66,62),'silver');interact(66,62,true);
  assert.deepEqual([s.x,s.y,s.phase],[25,83,phase]);assert.equal(tile(19,83),'~');
  assert.equal(route(18,83),null);go(21,83);
  storeGame();s.wake=[];loadStore();assert.equal(s.wake.length,4);
  interact(20,83);assert.ok(s.channels.east);restoreLastEvent();assert.ok(!s.channels.east);
  go(20,83);trip(16,83,16,84,16,82);assert.ok(!s.channels.north);
  interact(16,81);interact(16,80);assert.equal(s.y,81);
  trip(16,84,15,84,15,82,16,82);assert.ok(s.channels.north);
  assert.equal(tile(14,79),'~');trip(16,78,16,77);assert.ok(s.underbell);
  restoreLastEvent();assert.ok(!s.underbell);interact(16,77,true);
  trip(14,79);assert.deepEqual([s.x,s.y,s.phase],[62,20,phase]);
  interact(62,21);assert.equal(s.x,15);assert.equal(s.y,79);
  trip(16,83,13,83);assert.deepEqual([s.x,s.y],[30,81]);interact(29,81);
  go(26,83);assert.deepEqual([s.x,s.y],[66,61]);assert.equal(s.kills,0);
  assert.equal(s.hp,160);assert.equal(s.bag.length,0);assert.ok(!s.wake);
  interact(66,62);trip(16,83,14,79,60,16,12,6);
  choose('把鐘繩垂進水裡');assert.equal(d.title,'岸上的人');assert.equal(d.view,'footprints');assert.ok(endings.includes(5));
  closeDialog();assert.equal(s.kills,0)
 }
 endings=[];storeOptions();
 start();s.room=loft.id;s.x=10;s.y=7;reveal();interact(10,6);closeDialog();
 assert.ok(beaconLit());interact(10,6);assert.ok(!beaconLit()&&activeFerry());
 restoreLastEvent();assert.ok(beaconLit());interact(10,6);interact(10,6);assert.ok(beaconLit());
 console.log('Both water layers, step echo, failed attempt, undo, exits, lighthouse and sixth ending passed');
 // Field observations belong to this journey, not the rewound inventory.
 start();s.x=55;s.y=60;reveal();
 const slime=()=>duel('1',55,61);
 assert.equal(insight(slime()),0);assert.ok(!fieldCard(slime()).includes('12 HP'));
 recordStudy(slime());assert.equal(insight(slime()),2);
 assert.equal(s.hp,160);assert.equal(s.kills,0);assert.equal(insight(duel('1',50,60)),1);
 interact(55,61,true);choose('迎戰');assert.equal(s.hp,148);assert.ok(atlas.field[1][keyAt(55,61)].last);
 restoreLastEvent();assert.equal(s.hp,160);assert.equal(s.kills,0);assert.equal(getHaul().total[1],undefined);
 assert.equal(insight(slime()),2);storeGame();atlas={};loadStore();assert.equal(insight(slime()),2);
 s.read[folio.id]=['','',''];assert.equal(insight(duel('1',50,60)),2);
 start();s.x=60;s.y=57;reveal();assert.ok(duel('2',58,56).first);interact(61,57);
 assert.ok(!duel('2',58,56).first);restoreLastEvent();assert.ok(duel('2',58,56).first);
 start();s.x=81;s.y=58;reveal();s.atk=23;s.hp=s.max=900;
 const iron=()=>duel('scarab',83,58),hot=iron();interact(81,57);
 assert.ok(iron().cost<hot.cost&&!iron().beats.some(e=>e.second));restoreLastEvent();assert.equal(iron().cost,hot.cost);
 start();s.x=60;s.y=42;assert.equal(duel('4',60,43).def,7);
 s.y=44;assert.equal(duel('4',60,43).def,13);
 start();s.x=60;s.y=20;s.phase=1;s.steps=8;s.atk=70;s.hp=s.max=3000;
 const checkKing=()=>duel('Y',60,21);assert.equal(checkKing().def,38);assert.ok(!checkKing().beats.some(e=>e.second));
 s.dark[idAt(0,58,34)]=s.dark[idAt(0,62,34)]=1;assert.equal(checkKing().def,30);
 s.steps=10;assert.ok(checkKing().beats.some(e=>e.second));
 console.log('Journal, rehearsal, rewinds, field effects and directional attacks passed');
 // Two time-layer puzzles. Visit on foot from a normal save, including
 // the return to the same camp and reconstruction of the cached terrain.
 start();s.x=67;s.y=60;reveal();
 interact(67,61);assert.equal(ground(67,62),'~');assert.ok(!s.discoveries.orchard);
 trip(72,69);assert.ok(s.read[pearGrave.id]);homeSeed();
 function homeSeed(){fireAt(58,59);trip(66,58,64,58,67,61)}
 assert.equal(s.phase,1);assert.ok(s.discoveries.orchard);assert.equal(ground(67,62),'~');
 restoreLastEvent();assert.ok(!s.discoveries.orchard);interact(67,61);
 fireAt(58,59);assert.equal(ground(67,62),'-');let oldDef=s.def;
 trip(68,64);assert.equal(s.def,oldDef+2);storeGame();loadStore();
 assert.equal(ground(69,69),'+');assert.equal(tile(68,64),'-');
 restoreLastEvent();assert.equal(s.def,oldDef);assert.equal(tile(68,64),'cache');
 start();s.x=57;s.y=33;s.phase=1;reveal();
 trip(57,32,57,33,59,33,59,32);assert.ok(!s.chime);assert.equal(ground(57,31),'~');
 trip(59,33,57,33,57,32,57,33,55,33,55,32,55,33,59,33,59,32);
 assert.equal(ground(57,31),'-');restoreLastEvent();assert.equal(ground(57,31),'~');assert.equal(s.chime,2);
 go(59,32);storeGame();loadStore();trip(57,32,57,20,60,20);
 assert.ok(duel('Y',60,21).field.name.includes('繞背'));assert.equal(s.kills,0);
 s.phase=0;assert.equal(ground(57,31),'+');trip(57,20,57,32);assert.equal(s.kills,0);
 console.log('Yesterday planting, orchard shortcut, mirrored procession and royal detour passed');
 // A traveller who missed the village can meet the daughter elsewhere first.
 start();trip(66,58,64,58,68,53,13,7);assert.ok(s.meet[1]&&!s.meet[0]);fireAt(58,59);trip(58,61);assert.ok(s.meet[0]);
 // Meetings are independent. Delivery changes the notebook, not the relic.
 start();trip(58,61);assert.equal(stops(s),1);trip(66,58,64,58);
 assert.equal(objectAt(58,61),null);assert.equal(objectAt(96,32).visit,2);
 trip(56,57,5,11,11,13,68,53,13,7);
 assert.equal(stops(s),2);interact(13,7,true);choose('伸出停著紙鳥的手');closeDialog();
 assert.ok(s.discoveries.post&&s.bag.includes('letter'));storeGame();loadStore();
 assert.ok(s.discoveries.post);restoreLastEvent();assert.ok(!s.discoveries.post&&s.bag.includes('letter'));
 for(const [room,x,y,role] of witnesses){
  const npc=things.get(idAt(room,x,y));s.phase=0;const line=witnessLine(npc);s.phase=1;assert.notEqual(line,witnessLine(npc),role)
 }
 console.log('NPC timelines, visits, letter delivery and undo passed');
 start();s.x=58;s.y=76;s.phase=1;reveal();assert.equal(objectAt(58,77),null);
 s.discoveries.post=1;interact(58,77);choose('岬角孤燈');
 assert.deepEqual([s.x,s.y,s.phase],[36,83,1]);assert.ok(walkable(tile(36,83)));
 interact(36,84);choose('候潮碼頭');assert.deepEqual([s.x,s.y,s.phase],[58,76,1]);
 restoreLastEvent();assert.equal(s.x,36);
 console.log('Ferry docks, return layer and rewind passed');
 start();s.x=58;s.y=76;s.beacon=true;reveal();
 interact(58,77);assert.ok(!d.options.some(a=>a[0]==='回信礁'));closeDialog();
 s.discoveries.post=1;interact(58,77);choose('回信礁');assert.equal(here(),'回信礁');
 trip(50,82);const inspectorPlan=()=>duel('7',50,81);
 assert.ok(inspectorPlan().beats[0].kind==='hero');assert.equal(inspectorPlan().ability,'穿甲');
 trip(53,84,50,82);assert.equal(inspectorPlan().ability,'');
 for(let n=0;n<7&&!inspectorPlan().pass;n++)trip(50,83,50,82);
 assert.ok(inspectorPlan().pass);
 const a0=s.atk;trip(50,81,50,78);assert.equal(s.kills,0);assert.equal(s.atk,a0+2);
 restoreLastEvent();assert.equal(s.atk,a0);go(50,78);assert.equal(s.atk,a0+2);
 trip(50,86);interact(50,87);choose('候潮碼頭');assert.deepEqual([s.x,s.y],[58,76]);
 console.log('Mail island, light, porter timing, zero-kill reward and return passed');
 // A plausible early kit and late kit should each be able to overturn a
 // lethal prediction with information, without changing the inventory.
 start();Object.assign(s,{hp:300,max:300,atk:19,def:17});
 const choke=()=>duel('scarab',83,58);
 assert.ok(choke().lethal);s.dark[idAt(0,81,57)]=1;
 assert.equal(choke().cost,182);assert.equal(choke().after,118);
 const bud=()=>duel('nettle',36,58);
 assert.ok(bud().lethal);s.phase=1;assert.equal(bud().cost,126);
 start();Object.assign(s,{hp:900,max:900,atk:72,def:52,x:60,y:22});
 assert.ok(checkKing().lethal);
 s.y=20;s.phase=1;s.dark[idAt(0,58,34)]=1;s.dark[idAt(0,62,34)]=1;
 assert.equal(checkKing().cost,414);
 start();s.x=55;s.y=60;reveal();const locked=slime();
 assert.ok(!fieldCard(locked).includes('23'));recordStudy(locked);
 assert.ok(fieldCard(locked).includes('血 23')&&!fieldCard(locked).includes('12 HP'));
 assert.ok(showLoss(locked,true).includes('12 HP'));
 s.atk+=2;assert.ok(!fieldCard(slime()).includes('上次交手'));assert.ok(pastResult(slime()).includes('上次交手'));
 console.log('Three lethal routes overturned and cost display verified');
 // A gate is an object on ordinary ground. Every open gate costs exactly
 // its price, survives a reload and disappears in both time layers.
 const locks=[...things.values()].filter(o=>o.k==='g');
 assert.equal(locks.length,15);assert.equal(locks.filter(o=>!o.hoard).length,5);
 assert.ok(locks.every(o=>o.hoard||gatePrice(o)===1));
 for(const r of rooms)assert.ok(!r.grid.some(row=>row.includes('g')));
 for(const o of locks)for(const phase of [0,1]){
  start();s.room=o.r;s.phase=phase;
  const [x,y]=neighbors(o.x,o.y).find(p=>walkable(tile(...p))||tile(...p)==='a');
  if(tile(x,y)==='a')collect(x,y);s.x=x;s.y=y;reveal();assert.ok(nowVisible(o.x,o.y));assert.equal(objectAt(o.x,o.y),o);
  interact(o.x,o.y);assert.equal(tile(o.x,o.y),'g');
  assert.equal(!!d,!!o.hoard);if(d){assert.deepEqual(d.options.map(a=>a[0]),['先離開']);assert.ok(d.body.includes(boonText(things.get(o.hoard))));closeDialog()}
  s.keys=1+gatePrice(o);
  interact(o.x,o.y);choose('使用鑰匙');assert.equal(s.keys,1);
  storeGame();loadStore();assert.ok(walkable(tile(o.x,o.y)));
  interact(x,y);interact(o.x,o.y);assert.equal(s.keys,1);
  s.phase=1-phase;assert.ok(walkable(tile(o.x,o.y)));restoreLastEvent();assert.equal(s.keys,1+gatePrice(o));assert.equal(tile(o.x,o.y),'g')
 }
 // V19.2. The keys must fall short, and nothing new may stand in a road.
 {
  const all=[...things.values()],hoards=locks.filter(o=>o.hoard),trophies=all.filter(o=>o.trophy);
  const supply=all.filter(o=>o.k==='k').length,asked=locks.reduce((n,o)=>n+gatePrice(o),0);
  assert.equal(supply,15);assert.equal(asked,19);assert.equal(hoards.length,10);assert.equal(trophies.length,9);assert.equal(altars.length,4);
  const solid=(r,x,y)=>['#','~','w','H'].includes(r.grid[y][x])&&!things.has(idAt(r.id,x,y));
  const openSides=o=>[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[o.x+a,o.y+b]).filter(p=>!solid(rooms[o.r],...p));
  // Each prize is a dead end behind its own gate or guard. A gate or guard
  // has one way in and one way on, so taking it away joins no two roads.
  for(const g of hoards){
   const box=things.get(g.hoard);assert.deepEqual(openSides(box),[[g.x,g.y]]);assert.equal(openSides(g).length,2)
  }
  const wardenOf=o=>{const [side,...rest]=openSides(o);assert.ok(!rest.length);return things.get(idAt(o.r,...side))};
  for(const o of trophies){
   const foe=wardenOf(o);assert.ok(foe.profile);assert.equal(openSides(foe).length,2);
   for(const phase of [0,1]){
    // Too strong for a new traveller, and no relic or mask talks it aside.
    start();s.room=o.r;s.phase=phase;assert.ok(atFoe(foe).lethal);
    s.bag=Object.keys(relics);s.marks=['a','b','c'];s.gear=[null,null,'mask',null];
    assert.ok(!atFoe(foe).pass,o.name)
   }
  }
  const rich=(o,phase)=>{
   start();Object.assign(s,{atk:400,def:400,hp:9000,max:9000,keys:50,phase});s.bag=['boots','lantern','wick'];
   if(o.r===priory.id)s.sunPorts=3; // the observatory still asks for its light puzzle
   if(o.r){const p=portals.find(p=>p.to[0]===o.r);s.room=o.r;s.x=p.to[1];s.y=p.to[2]}
   reveal()
  };
  let gained={atk:0,def:0,hp:0};
  for(const phase of [0,1])for(const prize of [...hoards.map(g=>things.get(g.hoard)),...trophies]){
   rich(prize,phase);go(...openSides(prize)[0]);
   const {atk,def,max}=s;go(prize.x,prize.y);
   assert.ok(s.taken[prize.id]);
   assert.equal(s.atk,atk+(prize.atk||0));assert.equal(s.def,def+(prize.def||0));assert.equal(s.max,max+(prize.hp||0));
   storeGame();loadStore();assert.ok(s.taken[prize.id]&&walkable(tile(s.x,s.y)));
   if(!phase)for(const k in gained)gained[k]+=prize[k]||0;
   restoreLastEvent();assert.deepEqual([s.atk,s.def,s.max],[atk,def,max]);assert.equal(tile(prize.x,prize.y),'cache')
  }
  for(const phase of [0,1])for(const o of altars)for(const [k,name] of Object.entries(altarNames)){
   rich(o,phase);const [x,y]=openSides(o).find(p=>walkable(tile(...p)));go(x,y);
   assert.equal(s.altars,undefined); // journeys saved before V19.2 have no such field
   const before=[s.atk,s.def,s.max,s.hp],pick=name+'　'+altarText(k);
   interact(o.x,o.y);assert.equal(d.options.length,4);choose(pick);choose('再想想');choose('先離開');
   assert.deepEqual([s.atk,s.def,s.max,s.hp],before);assert.ok(!altarChoice(o));
   interact(o.x,o.y);choose(pick);const yes=d.options.find(a=>a[0]==='確定')[1];yes();yes();
   const after=[before[0]+(k==='atk'?6:0),before[1]+(k==='def'?6:0),before[2]+(k==='hp'?120:0),before[3]+(k==='hp'?120:0)];
   assert.deepEqual([s.atk,s.def,s.max,s.hp],after);assert.deepEqual([s.x,s.y],[x,y]);
   storeGame();loadStore();interact(o.x,o.y);assert.deepEqual(d.options.map(a=>a[0]),['離開']);closeDialog();
   assert.deepEqual([s.atk,s.def,s.max,s.hp],after);
   restoreLastEvent();assert.ok(!altarChoice(o));assert.deepEqual([s.atk,s.def,s.max,s.hp],before)
  }
  console.log('V19.2 · 15 keys against 19, ten hoards, nine guarded prizes and four altars passed',JSON.stringify(gained))
 }
 for(const [r,x,y,u,v,backX,backY,phase] of [[0,60,16,60,17,12,31,0],[1,46,3,46,4,10,13,1],[8,32,9,31,9,13,23,1]]){
  start();Object.assign(s,{room:r,x:u,y:v,phase});reveal();interact(x,y);assert.equal(s.room,r);
  interact(x,y,true);assert.equal(s.room,7);assert.ok(nowVisible(backX,backY));
  storeGame();loadStore();interact(backX,backY);assert.deepEqual([s.room,s.x,s.y,s.phase],[r,u,v,phase]);
  restoreLastEvent();delete s.towerWays;reveal();assert.equal(tile(backX,backY),'portal')
 }
 console.log('Locks in both layers, three tower returns, legacy recovery and incidental contact passed');
 // Run the real map and retry menus on old saves and on both sides of a stat threshold.
 start();mapDialog();assert.ok(d.body.includes('chartMap')&&!d.body.includes('retryOpen'));closeDialog();
 const first=keyAt(55,61);
 s.challenges={[first]:1};s.hp=1;
 mapDialog();const lowMap=d.body;assert.ok(lowMap.includes('再挑戰　1 處')&&!lowMap.includes('可擊敗'));closeDialog();
 s.hp=s.max;mapDialog();assert.equal(d.body,lowMap);closeDialog();
 retryDialog();assert.ok(!d.body.includes('data-sim='));closeDialog();
 s.read[folio.id]=['','冊',''];s.read[idAt(0,54,58)]=['','頁',''];
 retryDialog();assert.ok(!d.body.includes('data-sim='));closeDialog();
 s.x=55;s.y=60;reveal();recordStudy(slime());
 retryDialog();assert.ok(!d.body.includes('data-sim="'+first+'"')&&d.body.includes('data-go='));closeDialog();
 s.taken[first]=1;mapDialog();assert.ok(!d.body.includes('retryOpen'));closeDialog();
 console.log('Map, retry state and camp shortcuts passed.');
 start();assert.equal(duel('2').loss,35);assert.ok(!known(30,57));assert.equal(route(43,51),null);
 assert.equal(focusInfo(43,51),null);
 trip(66,58,64,58);assert.equal(s.phase,1);restoreLastEvent();assert.equal(s.phase,0);
 trip(64,58,63,63,63,64);assert.equal(s.room,1);trip(46,3);assert.equal(s.room,7);go(12,6);choose('敲響暮鐘');closeDialog();assert.equal(s.kills,0);assert.equal(s.bag.length,0);status('secret');
 function forgeUI(){} // only the DOM ledger is omitted here
 function need(k,n=1){return (getHaul().free[k]||0)>=n}
 function hunt(x,y){
  const id=keyAt(x,y),k=things.get(id)?.k;
  if(s.taken[id])return;
  go(x,y);
  if(!s.taken[id]&&s.spared[id]){
   interact(x,y,true);
   choose('迎戰');if(d)closeDialog()
  }
  assert.ok(s.taken[id],'monster not defeated '+[x,y,k,s.hp,lastToast]);
 }
 function create(id,pos=patterns[id].slot){
  assert.ok(recipeReady(id),id+' missing '+JSON.stringify(getHaul().free));
  assert.ok(commitGear('craft',id,pos));assert.ok(!recipeReady(id));assert.equal(s.gear[pos],id)
 }
 function scrap(id){assert.ok(commitGear('break',id));assert.ok(!s.gear.includes(id));assert.ok(!commitGear('break',id))}
 function testplan(id){let before=JSON.stringify(getHaul());create(id);scrap(id);assert.equal(JSON.stringify(getHaul()),before)}
 function homeFire(){fireAt(58,59)}
 function basics(mirror=false){
  start();
  // Extended late-game equipment sweeps assume a portable forge.
  grantRelic('hearth');
  trip(52,61,53,58,55,65,58,52,71,59,72,58,62,50,58,70,56,73,51,71,53,76);
  trip(55,61,55,63,61,66,50,60,69,60,45,61,47,60,44,59,41,66,37,58);
  create('sprout');create('dew');homeFire();trip(61,58,42,57,41,57,49,52);
  if(mirror){trip(66,58,64,58,66,60,56,57,5,11,11,13,68,53,11,7,11,21);homeFire()}
 }
 function north(){homeFire();trip(60,43,61,39,60,38,53,38,56,34,65,36,67,39,66,38,64,32);trip(15,36,9,31,23,37)}
 function south(){homeFire();trip(56,76,18,11,10,12);create('brine',3)}
 function west(){homeFire();if(!s.dark[keyAt(66,58)])go(66,58);trip(64,58,36,58,31,58,28,58,30,57,6,6,5,9,14,11,11,13)}
 function east(){homeFire();trip(74,60,75,69,79,57,81,61,81,57,83,58,87,57,91,59,92,59,92,55,91,55,104,58,7,19,8,6)}
 function openings(order,mirror){
  basics(mirror);
  for(const v of order)({N:north,E:east,W:west,S:south})[v]();
  fireAt(32,59);hunt(36,58);fireAt(88,59);hunt(83,58);scrap('brine');create('emberblade');homeFire();trip(58,56,59,53);create('mosscloak');
 }
 function gather(){
  fireAt(58,38);trip(46,37,49,37,75,32,73,38,78,35,93,29,99,29,97,31,94,24,91,23,87,22,87,26);
  homeFire();if(!s.dark[keyAt(66,58)])go(66,58);trip(64,58,68,53,11,6,11,21);
  fireAt(32,59);trip(35,65,43,51,23,66,21,57,13,65,15,54,15,66,8,65);
  trip(30,16);
  fireAt(88,59);trip(86,65,97,60,90,59,90,56);
  trip(61,35,64,37,66,37,63,38,59,36,57,27,53,28,63,23,61,24);
  trip(46,42,40,39,34,12,27,24,28,28,18,11,17,30,16,34,14,31,13,34,11,24,9,33,21,10);
  fireAt(58,38);trip(49,35,47,35,26,32,34,30,31,34,39,30,40,27,36,28,25,29,18,25,17,10);
  trip(19,10,22,12,32,11,6,16);
  fireAt(23,6,12);trip(33,13,30,16,20,22,18,24,32,32);
 }
 function prepare(){
  fireAt(42,21,11);trip(33,7,33,31,29,30,21,18);
  fireAt(18,40,9);hunt(19,32);create('thornmail');
  fireAt(88,59);hunt(99,54);hunt(94,55);create('time',3);
  fireAt(58,38);hunt(54,37);
  fireAt(54,27,1);hunt(59,17);hunt(22,11);create('axe');create('hammer');
  fireAt(18,40,9);trip(15,32,16,29);
  homeFire();trip(52,55,52,54,80,54,80,50);
  fireAt(54,27,1);trip(49,26,44,25);
  assert.ok(commitGear('equip','axe',0));fireAt(15,32,1);trip(7,32,5,29);
  fireAt(7,20,10);trip(14,8,22,6,16,28,24,20);
 }
 function king(){
  fireAt(58,38);hunt(60,28);hunt(60,21);trip(54,18,66,18,60,16);
  assert.equal(s.room,7);go(12,6);choose('敲響暮鐘');closeDialog();
 }
 const routes=['NSWE','SNEW','NSEW','SNWE','SWEN','SENW','NWES','NESW'];
 for(const [i,order] of routes.entries()){
  openings(order,i>=4);gather();prepare();king();
  assert.ok(s.kills>0&&s.room===7&&s.taken[idAt(0,60,21)]);
  console.log('Cross-region route to the bell',order,'ok')
 }
 fireAt(58,38);trip(45,38,29,28,29,26,17,19);
 fireAt(97,29);trip(98,23,90,23,95,23,10,19,8,23,12,11,26,11,22,29,26,29,17,9,17,6);
 assert.equal(s.marks.length,3);
 fireAt(58,38);trip(60,16,12,6);choose('把鐘繩交給莉亞');closeDialog();go(12,6);choose('留下守夜');closeDialog();
 homeFire();trip(42,75,42,82,34,80,10,6,13,10,10,13);
 fireAt(58,38);trip(60,16,12,6);choose('帶莉亞去海邊');closeDialog();assert.equal(endings.length,4);
 homeFire();trip(36,51,32,51);fireAt(58,38);trip(46,33);hunt(46,28);
 fireAt(7,20,10);hunt(19,18);trip(18,15,41,27);
 fireAt(18,25,12);hunt(11,20);create('brine',2);trip(10,35);
 fireAt(18,40,9);hunt(19,23);scrap('hammer');create('flint',3);trip(13,13,25,13);
 fireAt(7,20,10);trip(37,7);
 fireAt(21,17,9);trip(19,12,19,9,19,5,26,6,8,16);
 fireAt(19,18,11);trip(14,27,11,30);assert.ok(commitGear('equip','mosscloak',1));trip(14,7);
 trip(14,20,12,20,6,20);create('eclipseMail');
 fireAt(18,25,12);trip(31,41,24,45,18,45);reachMill();turnWheel();go(8,49);
 trip(11,49,...[...tideWalk].reverse().flat(),18,46,18,45,22,49,22,53);
 fireAt(7,20,10);trip(31,17,35,17,41,17);create('dawn');
 hunt(19,18);fireAt(15,32,1);hunt(30,14);hunt(41,36);hunt(58,10);hunt(53,21);create('soul',2);
 fireAt(18,40,9);hunt(13,15);hunt(25,15);fireAt(42,21,11);hunt(27,10);hunt(23,29);fireAt(32,59);trip(11,54);fireAt(16,11);trip(12,12);homeFire();trip(55,49,55,47,55,46);
 create('dragon',2);
 fireAt(15,32,1);trip(2,22,16,18);assert.equal(s.room,13);
 trip(12,12,12,6);
 fireAt(58,38);trip(60,16,12,6);choose('把發條還給莉亞');closeDialog();assert.equal(endings.length,5);
 for(const id of [...s.crafted])scrap(id);
 homeFire();hunt(79,62);
 fireAt(15,32,1);hunt(19,10);hunt(15,11);hunt(34,27);
 create('lamp',3);
 homeFire();trip(60,77);assert.equal(tile(61,77),'mist');
 trip(61,77);scrap('lamp');assert.equal(tile(61,77),'mist');create('lamp',3);
 hunt(68,82);trip(68,84);scrap('lamp');
 // The four newer finds also have to be picked up, not injected into the bag.
 fireAt(42,21,forest.id);trip(42,25,29,18,28,18,25,18,25,17,21,17,20,17,20,18,18,18);
 assert.ok(hasRelic('tern'));
 fireAt(21,17,ridge.id);trip(4,17,6,8,10,8,8,13,24,8);
 assert.ok(hasRelic('swallow'));
 trip(14,28,8,24,14,24,20,24);assert.ok(windowsLit());
 trip(21,7,7,17,15,17,15,14,4,10);assert.ok(hasRelic('floe'));
 go(14,10);interact(14,9);choose('望向右岸');trip(14,11,14,10);assert.ok(hasRelic('felt'));
 assert.deepEqual(new Set(s.bag),new Set([...relicSite.keys(),'hearth']));
 for(const p of Object.keys(patterns))testplan(p);
 console.log('All plans earned, forged and reclaimed',knownPlans().length);
 const expected=copy(s);storeGame();s=newState();loadStore();assert.deepEqual(s,expected);
// Only this edition's automatic and manual journeys use this storage key.
 start();s.x=57;s.y=63;s.taken[keyAt(55,61)]=1;
 selectedSave=copy(s);backing[slot+'.save']=JSON.stringify(selectedSave);
 create('sprout');assert.equal(getHaul().free[1],0);assert.equal(stats().atk,12);
 assert.equal(duel('1',55,61).cost,8);
 storeGame();loadStore();assert.equal(getHaul().free[1],0);
 assert.equal(getHaul(selectedSave).free[1],1);
 scrap('sprout');assert.equal(getHaul().free[1],1);
 restoreLastEvent();assert.equal(s.gear[0],'sprout');assert.equal(getHaul().free[1],0);
 console.log('Auto/manual, gear persistence and damage prediction passed.');
// Every playback path, at early to late stats, with all recipes.
 start();
 const predict=(k,gear=gearSlots)=>duel(k,undefined,undefined,gear);
 const plain=predict('1'),blade=predict('1',['sprout']);
 assert.deepEqual([plain.strike,plain.cost,plain.turns,plain.counters],[7,12,4,3]);
 assert.deepEqual([blade.strike,blade.cost,blade.turns,blade.counters],[9,8,3,2]);
 assert.equal(predict('2').beats[0].kind,'foe');
 assert.equal(predict('4').beats[0].broken,false);
 assert.equal(predict('6').blocked,true);
 s.atk=18;assert.equal(predict('6',[null,null,'thorn']).beats[0].broken,true);
 s.atk=26;assert.equal(predict('1').hits,1);
 s.atk=49;assert.equal(predict('1').beats[0].overkill,true);
 s.hp=s.max=1600;s.atk=25;s.def=10;
 assert.ok(predict('8',['fang']).beats.some(e=>e.extra));
 assert.equal(predict('8',[null,'banner']).counters*2,predict('8').counters);
 assert.equal(predict('7',[null,'veil']).beats.find(e=>e.kind==='foe').damage,8);
 assert.equal(predict('5',[null,null,'amber']).cost,predict('5').cost-7);
 assert.equal(predict('2',['mute']).strike,48);
 assert.equal(predict('1',[null,'basalt']).beats[0].kind,'foe');
 assert.ok(predict('1',[null,'basalt']).beats[0].damage===0);
 s.bag=['feather'];
 assert.deepEqual(predict('8',[null,null,'time']).beats.filter(e=>e.dodge).map(e=>e.dodge),['風羽披肩','時蝕懷錶']);
 s.bag=[];s.hp=1400;
 assert.equal(predict('8',[null,'coal','dew','soul']).heal,19);
 s.max=s.hp=200;s.atk=29;
 const powers=predict('8',['scale']).beats.filter(e=>e.kind==='hero').map(e=>e.attack);
 assert.ok(powers.at(-1)>powers[0]);
 for(const k in bosses){
  s.hp=s.max=99999;s.atk=enemies[k][3]+Math.max(15,Math.floor(enemies[k][1]/12));s.def=26;s.bag=[];
  const normal=predict(k);
  assert.deepEqual(normal.beats.filter(e=>e.kind==='shift').map(e=>e.phase),[1,2]);
  s.bag=[bosses[k].relic];
  const calm=predict(k);
  assert.ok(calm.ward&&calm.cost<normal.cost,k+' ward should help');
 }
 let checked=0;
 for(const [species,roster] of Object.entries(habitats))for(const p in patterns)for(const [atk,def,hp] of [[10,5,160],[16,18,8],[38,32,505],[55,47,534],[75,51,420]]){
  s.atk=atk;s.def=def;s.hp=hp;s.max=hp+20;s.bag=hp>500?['thread','feather','fang']:[];
  const gear=wornWith(p,patterns[p].slot,gearSlots);
  const stateBefore=JSON.stringify(s),d=atFoe(roster[0],gear);assert.equal(d.species,species);
  let me=s.hp,enemy=d.hp,round=0;
  for(const hit of d.beats){
   if(hit.kind==='hero')enemy=Math.max(0,enemy-hit.damage);
   if(hit.kind==='foe')me=Math.max(0,me-hit.damage);
   if(hit.kind==='heal')me+=hit.damage;
   assert.ok(hit.round>=round);
   round=hit.round;
   assert.equal(hit.life,me);assert.equal(hit.foe,enemy);
  }
  assert.equal(d.after,me);assert.equal(d.lethal,me===0||enemy>0);
  if(!d.lethal)assert.equal(d.after,s.hp-d.cost+d.heal);
  {
   const events=schedule(d);
   assert.ok(events.total>0&&Number.isFinite(events.total));
   assert.equal(events.frames.length,d.beats.length);
   assert.ok(events.frames.every(v=>v.impact>v.at&&v.impact<v.at+v.length));
  }
  assert.equal(JSON.stringify(s),stateBefore);checked++
 }
 console.log('Impact projections, loadouts, survival and battle timing passed',checked);

 function isolated(side,goal){
  start();
  const free={};
  for(let o of things.values()){
   const dx=o.x-60,dy=o.y-60;
   const heading=Math.abs(dx)>Math.abs(dy)?dx>0?'東':'西':dy>0?'南':'北';
   const included=o.r===0?Math.hypot(dx,dy)<=12||heading===side:
     (o.r===2||o.r===4||o.r===3&&side==='西'||o.r===5&&side==='東'||o.r===6&&side==='南'||o.r===8&&side==='西'||rooms[o.r].axis?.bearing===side);
   if(!included||['sunhour','sundial','seed','starhelm','tusk','heartfire','tomorrow'].includes(o.what))continue;
   if(o.what){
    const [,,a,d,h]=relics[o.what];s.bag.push(o.what);
    s.atk+=a;s.def+=d;s.max+=h
   }
   if(o.k==='a')s.atk++;if(o.k==='d')s.def++;if(o.k==='h')s.max+=30;
   if(o.k==='cache'){s.atk+=o.atk||0;s.def+=o.def||0;s.max+=o.hp||0}
   if(enemies[o.k]&&!farDrops.has(o.k))free[o.k]=(free[o.k]||0)+1;
  }
  for(let j=0;j<8;j++)s.discoveries[j]=1;
  const plainStats=[s.atk,s.def,s.max],shrine=altars.some(o=>rooms[o.r].axis?.bearing===side);
  const available=i=>[null,...Object.keys(patterns).filter(k=>patterns[k].slot===i&&Object.entries(patterns[k].cost).every(([kind,n])=>free[kind]>=n))];
  const trinkets=available(2),foe=[...things.values()].find(o=>o.k===goal);
  let trials=0,peak=0;
  for(const wep of available(0))for(const mail of available(1))for(const [i,r] of trinkets.entries())for(const extra of trinkets.slice(i)){
   if(r&&r===extra)continue;
   const kit=[wep,mail,r,extra];
   assert.ok(shrine);
   for(const pick of Object.keys(altarBoons)){
    [s.atk,s.def,s.max]=plainStats;
    if(pick==='hp')s.max+=altarBoons.hp;else s[pick]+=altarBoons[pick];
    s.hp=s.max;
    const outcome=atFoe(foe,kit);
    assert.ok(outcome.lethal,side+' cleared alone '+kit+' '+pick);
    peak=Math.max(peak,outcome.hp-outcome.beats.at(-1).foe);trials++
   }
  }
  console.log('Single sector',side,'blocked',trials,'kits, maximum damage',peak,'/',foe.profile[1])
 }
 for(const pair of [['北','winter'],['東','phoenix'],['西','mother'],['南','abyss']])isolated(...pair);

 console.log('All tests passed.')
};
let clock=0;
new Function('assert','relicsOnly','ghostSource','performance',rules+'\n'+test.toString().slice(5,-1))(assert,process.argv.includes('--relics'),source,{now:()=>clock,wait:()=>clock+=80})
