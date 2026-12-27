// Execute the shipped animation and audio code with a virtual clock.
// Draw calls are checked for invalid arguments. Waveforms here are the actual
// generated dry samples, before browser panning, volume and compression.
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('dist/index.html','utf8');
assert.doesNotMatch(html,/prefers-reduced-motion|減少動態|#clash\.stationary|#dialog\.quiet/);
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
assert.doesNotMatch(js.replace(/^\s*\/\/.*$/gm,''),/\bstill\b/);
const noop=()=>{};
let clock=0,depth=0,starts=0;
const samples=[];
const check=(...args)=>{if(args.some(n=>typeof n==='number'&&!Number.isFinite(n)))throw Error('Nonfinite draw/audio argument')};
const gradient=(...args)=>{check(...args);return {addColorStop:check}};
const canvas={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:noop,save:()=>depth++,restore:()=>depth--,createLinearGradient:gradient,createRadialGradient:gradient,globalAlpha:1,
 beginPath:noop,closePath:noop,stroke:noop,fill:noop,clearRect:noop,fillRect:check,drawImage:check,translate:check,rotate:check,scale:check,
 lineTo:check,moveTo:check,rect:check,arc:check,strokeText:check,fillText:check};
const el=()=>({parentElement:{},style:{setProperty:noop},dataset:{},previousElementSibling:{style:{}},firstElementChild:{style:{}},
 classList:{remove:noop,add:noop,toggle:noop,contains:()=>false},addEventListener:noop,getContext:()=>canvas,focus:noop,scrollIntoView:noop,
 animate:noop,querySelectorAll:()=>[],querySelector:()=>null,append(child){this.firstElementChild??=child},setAttribute:noop,replaceChildren(){this.firstElementChild=null}});
const nodes=new Map();
const document={currentScript:{textContent:''},body:el(),createElement:el,querySelector:el,querySelectorAll:()=>[],
 getElementById:id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)},addEventListener:noop};
const node=()=>{
 const mock={connect:noop,disconnect:noop,start(t){check(t);starts++},stop:noop};
 for(const k of ['frequency','gain','Q','attack','threshold','ratio','release','knee','playbackRate','pan'])
  mock[k]={setTargetAtTime:check,linearRampToValueAtTime:check};
 return mock
};
class AudioContext{
 state='running';
 get currentTime(){return clock/1000}
 createStereoPanner=node;createDynamicsCompressor=node;createGain=node;createBiquadFilter=node;createBufferSource=node;
 createBuffer(_,n,hz){
  const wave=new Float32Array(n);samples.push(wave);
  return {duration:n/hz,getChannelData:()=>wave}
 }
}
const hotfix=process.argv.includes('--v181');
const runtime=js.slice(0,js.indexOf(hotfix?"for(let el of document.querySelectorAll('[data-dir]'))":'let lastFrame='));
// Re-enter both underground fires from the walking loop after forging.
// Keep the real map, door, and frame handlers in this small regression.
const campTest=()=>{
 playing=loaded=true;sound=false;
 Object.assign($('mini'),{width:220,height:80});
 Object.assign($('chartMap'),{width:880,height:440});
 let nextFrame;
 requestAnimationFrame=fn=>{nextFrame=fn};
 for(const [x,y] of [[54,28],[15,33]]){
  s=newState();atlas={};undoStack=[];
  Object.assign(s,{room:deep.id,x,y,bag:['file']});
  s.taken[idAt(0,55,61)]=1;reveal(true);
  assert.ok(byFire());forgeUI('forge','sprout');
  assert.ok(commitGear('craft','sprout',0));closeDialog();
  held='N';repeatAt=0;run(lastFrame+400);
  assert.ok(modal&&$('copy').innerHTML.includes('chartMap'));
  assert.equal(held,'');closeDialog();
  held='S';repeatAt=0;nextFrame(lastFrame+400);stopWalk();
  assert.equal(s.y,y+1);assert.equal(s.gear[0],'sprout')
 }
 Object.assign(s,{x:64,y:37,keys:2});reveal();
 autoPath=[[65,37]];lastClick=0;nextFrame(lastFrame+400);
 assert.equal($('heading').textContent,'金鎖門');
 const click=(control,down=true)=>{
  let blocked=false;
  control.closest=()=>null;
  const ev={target:control,detail:1,pointerId:9,stopImmediatePropagation(){blocked=true},preventDefault(){}};
  if(down)startDialogPress(ev);
  finishDialogPress(ev);
  if(!blocked)control.onclick?.();
  return blocked
 };
 const button=$('choices').firstElementChild;
 assert.ok(click($('veil'),false));assert.ok(click(button,false));
 click($('veil'));assert.ok(modal);assert.equal(s.keys,2);
 closeDialog();assert.equal(tile(65,37),'g');
 interact(65,37);const use=$('choices').firstElementChild;
 assert.ok(!click(use));use.onclick();
 assert.equal(s.keys,1);assert.equal(s.x,65);assert.ok(!modal&&walkable(tile(65,37)));
 mapDialog();click($('veil'));assert.ok(!modal);
 assert.equal(drawDepth(),0);
 console.log('V18.1 · both camp maps, walking after crafting, gate dismissal and single key use passed')
};

// The score, with recordings replaced by their known lengths. Every map in
// both eras, the borders between them, a boss, the endings and mute.
const scoreTest=async()=>{
 const flush=async()=>{for(let i=0;i<6;i++)await null};
 for(const n of Object.keys(recordings))assert.ok(recordings[n].length>4000,n);
 let live=[];
 AudioContext.prototype.decodeAudioData=async function(){return {duration:AudioContext.next}};
 const source=()=>{
  const n={buffer:null,playbackRate:{value:1,setTargetAtTime(v){if(!(v>.5&&v<=1.001))throw Error('rate '+v);this.value=v}},connect(){},disconnect(){},
   start(){n.began=clockNow();n.ends=n.began+n.buffer.duration/n.playbackRate.value;live.push(n)},stop(t){n.ends=Math.min(n.ends,t)}};
  return n
 };
 playing=loaded=true;s=newState();sound=true;initFX();ac.createBufferSource=source;
 let danger=0,silence=0,heard=new Set(),most=0;
 const pass=async seconds=>{
  for(let t=0;t<seconds;t+=.15){
   advance(150);AudioContext.next=22;
   const before=score.now();
   // Beds are decoded first in a round, so give them their longer length.
   if(before.phrase===null&&before.voices===0)AudioContext.next=48;
   score.step({},danger);await flush();
   for(const n of live.filter(n=>n.ends<=clockNow())){live=live.filter(m=>m!==n);n.onended?.()}
   const now=score.now();if(now.phrase)heard.add(now.phrase);
   silence+=now.voices?0:.15;most=Math.max(most,live.length)
  }
 };
 const go=(r,x,y,phase=0)=>{s.room=r.id;s.x=x;s.y=y;s.phase=phase};
 const keys=new Set(['village','woods','coast','snow','vault','kiln','keep']),used=new Set();
 for(const r of rooms)for(let y=0;y<r.h;y++)for(let x=0;x<r.w;x++){
  go(r,x,y);const m=musicScene();
  if(r===tower){assert.equal(m,null);continue}
  assert.ok(keys.has(m.key),r.title);assert.ok(m.cut>=500&&m.rate>.8&&m.rate<=1);used.add(m.key)
 }
 assert.equal(used.size,7);
 for(const k of keys)for(const e of ['dusk','past'])assert.ok(recordings[k+'_'+e+'1']&&recordings[k+'_'+e+'2'],k+e);
 go(land,58,60);score.begin();await pass(6);
 assert.equal(score.now().key,'village');assert.ok(score.now().voices>0,'the first bed comes within seconds');
 heard.clear();silence=0;await pass(420);
 assert.ok(heard.size>=2&&[...heard].every(n=>n.includes('_dusk')));
 assert.ok(silence>8&&silence<170,'the place has to breathe '+silence);
 assert.ok(most<=5,'voices piled up '+most);
 // Two steps over a border change nothing, staying there does.
 const until=async(test,what)=>{for(let i=0;i<400;i++){if(test(score.now()))return;await pass(.5)}assert.fail(what)};
 await until(n=>n.key&&n.voices,'music returns after a rest');
 go(ridge,7,35);await pass(.9);assert.notEqual(score.now().key,'snow');
 await pass(4);assert.equal(score.now().key,'snow');
 // Leaving during a rest does not carry the silence into the next place.
 await until(n=>!n.key,'every place rests');
 go(land,58,60);await pass(1.5);assert.equal(score.now().key,'village');
 go(ridge,7,35);await pass(4);
 // The other era speaks within a few seconds, and only in its own voice.
 heard.clear();s.phase=1;await pass(12);assert.ok(heard.size&&[...heard].every(n=>n.startsWith('snow_past')),[...heard]+'');
 s.phase=0;danger=.8;await pass(3);assert.ok(score.now().dread);danger=0;await pass(1);assert.ok(!score.now().dread);
 film={d:{boss:{}}};await pass(3);assert.ok(score.now().dread);film=null;await pass(1);assert.ok(!score.now().dread);
 go(tower,12,20);await pass(6);assert.equal(score.now().voices,0);
 for(let i=0;i<6;i++){finish(i);closeDialog();await flush();await pass(1);assert.ok(score.now().finale);await pass(60);assert.ok(!score.now().finale)}
 go(land,58,60);await pass(8);assert.ok(score.now().voices);
 mix.music=0;await pass(1);assert.equal(score.now().voices,0);await pass(40);assert.equal(score.now().voices,0);
 mix.music=24;await pass(6);assert.ok(score.now().voices);
 sound=false;await pass(1);assert.equal(live.length,0);
 console.log('V19.9 · every map has its music, both eras, borders, dread, six endings and mute passed')
};

// Focused entry point for the switchback, its shared sight/cursor camera
// and its one-way changes. No long route or audio run is required.
const passTest=()=>{
 playing=loaded=true;s=newState();sound=false;
 Object.assign($('mini'),{width:220,height:80});
 const draw=()=>{paintGame(performance.now()+180);assert.equal(drawDepth(),0)};
 const at=(x,y)=>{s.x=x;s.y=y;breakHunt();stepAnim=null;reveal();draw()};
 s.room=ridge.id;at(7,35);interact(6,35);draw();
 assert.equal(s.room,highPass.id);
 at(44,16);interact(43,16);assert.equal(windLeft(),5);
 for(let x=42;x>=38;x--)interact(x,16);
 assert.equal(s.x,38);assert.equal(windLeft(),0);
 at(26,13);at(26,9);
 s.phase=1;at(45,16);s.phase=0;at(6,9);
 interact(6,8);at(10,9);interact(10,8);draw();
 assert.ok(gateLit()&&walkable(tile(8,11)));
 at(8,10);interact(8,11);interact(8,12);assert.equal(tile(8,13),'r');draw();
 grantRelic('swallow');at(13,9);interact(14,9);assert.equal(windLeft(),8);
 at(6,9);interact(6,10);assert.equal(s.x,46);draw();
 interact(46,17);assert.equal(s.x,6);at(5,9);interact(4,9);assert.equal(s.room,ridge.id);
 interact(4,17);at(24,9);interact(24,8);assert.equal(s.room,priory.id);
 at(14,29);interact(14,28);draw();
 at(8,25);interact(8,24);assert.equal(s.sunPorts,1);
 at(14,25);interact(14,24);
 at(20,25);interact(20,24);assert.ok(windowsLit());
 at(14,21);interact(14,20);assert.equal(s.y,20);draw();
 at(14,10);interact(14,9);assert.equal(panorama.kind,'twoHomes');
 throughNorth('home');assert.equal(s.room,0);interact(63,56);assert.equal(s.room,priory.id);
 throughNorth('copy');at(14,12);interact(14,11);draw();assert.equal(tile(14,10),'r');
 at(8,15);interact(8,16);assert.equal(s.room,priory.id);
 console.log('V18 · pass, windbreak, lights, basket, priory and both villages passed')
};
// Walk individual squares. The route starts in the village with no gear,
// bypasses the guards on foot, and returns across the restored deck.
const trailTest=()=>{
 playing=loaded=true;sound=false;
 Object.assign($('mini'),{width:220,height:80});
 const draw=(dt=150)=>{paintGame(advance(dt));assert.equal(drawDepth(),0)};
 const at=(r,x,y)=>{moveWorld(r.id,x,y,s.phase);draw()};
 const walk=(...list)=>{
  for(let n=0;n<list.length;n+=2){
   const x=list[n],y=list[n+1];assert.ok(x===s.x||y===s.y);
   while(x!==s.x||y!==s.y){
    const p=[s.x+Math.sign(x-s.x),s.y+Math.sign(y-s.y)];
    advance(142);interact(...p);
    assert.deepEqual([s.x,s.y],p,[here(),tile(...p),s.x,s.y,'towards',x,y].join(' '));
    assert.ok(!modal)
   }
   draw()
  }
 };
 // Moving enemies also have a path. Their names and learned stats must
 // come from the same observation as a stationary encounter.
 s=newState();atlas={};
 for(const o of groveFolk){
  for(const index of [0,1]){
   s.roam[o.id]={index,dir:1};at(L,o.x+1,o.y);
   assert.deepEqual(focusInfo(o.x,o.y),observation(o));
   recordStudy(atFoe(o));target=[o.x,o.y];updateLook();
   assert.ok($('look').innerHTML.includes(o.profile[0])&&$('look').innerHTML.includes(baseNumbers(o)));
   assert.equal(uplandObject(o,0,0,0),false)
  }
 }
 for(const layer of [0,1]){
  for(const o of portals.filter(p=>p.trailDoor)){
   s=newState();s.phase=layer;s.room=o.r;
   at(rooms[o.r],...neighbors(o.x,o.y).find(p=>walkable(tile(...p))));
   assert.equal(focusInfo(o.x,o.y)?.[0],o.name)
  }
 }
 for(const layer of [0,1]){
  s=newState();s.phase=layer;undoStack=[];atlas={};reveal();
  walk(60,54,59,54);interact(58,54);assert.equal(s.room,downs.id);draw();
  walk(13,13);interact(13,12);assert.equal(ground(24,13),'-');draw();draw(700);
  walk(17,13,17,12,22,12,22,8,28,8,28,9,36,9,36,10);
  interact(37,10);assert.equal(s.room,birches.id);
  walk(7,28,7,22,7,21,8,21,8,15,9,15,9,8,10,8,10,7);
  interact(10,6);assert.equal(s.room,lodge.id);
  walk(11,12,14,12);interact(15,12);assert.equal(s.room,cleft.id);draw();
  interact(10,4);assert.equal(s.room,lodge.id);interact(15,12);
  walk(12,5,12,10,8,10,8,16,16,16);interact(17,16);assert.equal(s.x,16);
  walk(8,16,8,10,12,10,12,5,15,5,21,5,28,5,28,9,32,9,32,12,26,12,26,16,22,16);
  interact(22,15);draw();draw(620);assert.ok(s.discoveries.span&&walkable(tile(18,16)));
  walk(16,16,26,16,26,23,34,23);interact(35,23);assert.equal(s.room,highPass.id);
  interact(48,17);assert.equal(s.room,cleft.id);
  walk(26,23,26,16,9,16,9,23,7,23);interact(7,24);assert.equal(s.room,birches.id);
  walk(36,10,29,10,29,12,28,12,28,16,25,16,25,17,17,17,17,16,17,22,18,22,18,28,6,28);
  interact(5,28);walk(36,9,22,9,22,14,17,14,17,13,6,13);
  interact(6,14);assert.deepEqual([s.room,s.x,s.y,s.phase,s.kills],[0,59,54,layer,0]);
  at(priory,20,7);interact(21,7);assert.equal(s.room,icewalk.id);
  walk(7,10,7,17,15,17,16,17,16,16,23,16,23,10);
  s.keys=1;interact(24,10);assert.equal($('choices').firstElementChild.textContent,'先離開');closeDialog();
  grantRelic('watch');s.keys=2;interact(24,10);const pay=$('choices').firstElementChild.onclick;
  pay();pay();assert.ok(s.keys===0&&crownOpen());draw();
  undo();assert.ok(s.keys===2&&!crownOpen());interact(24,10);$('choices').firstElementChild.onclick();
  walk(25,10);interact(26,10);assert.equal(s.room,ridge.id);assert.ok(!s.taken[royalGuard]);
  interact(14,7);assert.equal(s.room,icewalk.id);
  delete s.discoveries.northSeal;s.taken[royalGuard]=1;assert.ok(walkable(tile(24,10)));
  const first=()=>duel('2',58,56,s.gear,0).beats[0].damage;
  const normal=first();grantRelic('floe');assert.equal(first(),Math.floor(normal/2))
 }
 for(const layer of [0,1]){
  s=newState();s.phase=layer;atlas={};undoStack=[];grantRelic('watch');
  at(forgeLand,5,14);interact(5,13);assert.equal(s.room,haulway.id);draw();
  walk(10,11,11,11);assert.ok(!walkable(tile(15,7)));
  interact(11,10);assert.equal(freightAim(),2);interact(11,12);draw();draw(420);draw(580);
  assert.ok(deckHeld(2)&&!deckHeld(1));interact(11,10);assert.equal(freightAim(),2);
  walk(10,11,10,15,20,15);interact(20,16);walk(10,15,10,11,11,11);
  interact(11,12);draw();draw(1020);assert.ok(!s.freight&&deckHeld(2)&&!freightThrough());
  interact(11,10);interact(11,12);draw(1200);walk(10,11,10,7,20,7);
  interact(20,6);assert.ok(freightThrough());undo();assert.ok(!freightThrough());interact(20,6);
  walk(23,7,23,11,27,11);interact(28,11);assert.equal(s.room,forgeLand.id);interact(24,13);
  walk(23,11,23,7,10,7,10,11,5,11);interact(4,11);assert.equal(s.room,forgeLand.id);
  at(forest,42,24);interact(42,25);assert.equal(s.room,mere.id);
  walk(32,13,31,13,31,7,23,7,23,8,19,8,19,7,13,7,6,7,6,15);
  assert.equal(ground(13,13),'~');interact(7,15);draw();assert.equal(lakeLow(),!layer);
  undo();assert.ok(!s.discoveries.sluice);interact(7,15);
  if(!layer){
   walk(6,13,19,13,19,16);assert.equal(tile(20,11),'cache');interact(19,17);
   walk(20,16,20,18,29,18,31,18,31,11);interact(30,11);walk(31,12,32,12);interact(32,11);
   assert.ok(s.phase&&!lakeLow()&&!objectAt(20,11)&&ground(25,18)==='-');draw();
   interact(32,11);assert.ok(lakeLow());walk(32,15);interact(33,15)
  }else{
   walk(6,14,5,14);interact(4,14);assert.equal(s.room,forest.id)
  }
  at(sea,16,7);interact(15,7);assert.equal(s.room,headland.id);walk(15,9);
  for(const i of [0,2,1]){
   const {x,moor}=landfalls[i];walk(moor,9,moor,12);interact(moor,13);draw();
   assert.deepEqual([s.room,s.x,s.y],[skerries.id,x,17]);
   if(i!==1){walk(x,13,x,17);interact(x,18);walk(moor,9)}
  }
  walk(32,10,31,10);interact(30,10);assert.ok(s.discoveries.hawser);
  walk(32,10,32,7);interact(32,6);assert.equal(s.room,sea.id);
  walk(19,26);interact(19,27);assert.equal(s.room,headland.id);
  interact(25,10);assert.deepEqual([s.room,s.x,s.y,s.kills,s.phase],[sea.id,19,26,0,layer])
 }
 console.log('V19 · both rails, permanent catches, two water levels, three boats and return trips passed')
 console.log('V19 · village to snowline, both ways across the gorge, wet boots, ice gate, rewind and first strike passed')
};
// The climate must agree on both sides of every northern doorway. Paint all
// maps through a crossing, early, late and interrupted, in both eras.
const climateTest=()=>{
 playing=loaded=true;sound=false;
 Object.assign($('mini'),{width:220,height:80});
 const north=[land,downs,birches,cleft,ridge]; // the pass paints its own snow
 for(const layer of [0,1]){
  s=newState();s.phase=layer;
  for(const o of portals.filter(o=>north.includes(rooms[o.r])&&north.includes(rooms[o.to[0]]))){
   const a=snowDepth(rooms[o.r],o.x,o.y),b=snowDepth(rooms[o.to[0]],o.to[1],o.to[2]);
   assert.ok(Math.abs(a-b)<=.33,[rooms[o.r].title,rooms[o.to[0]].title,a,b].join())
  }
  for(const x of [8,14,20,26,32])assert.ok(snowDepth(cleft,x+6,14)>=snowDepth(cleft,x,14));
  for(const o of portals){
   s=newState();atlas={};s.room=o.r;s.phase=layer;
   const near=neighbors(o.x,o.y).find(p=>walkable(tile(...p)));if(!near)continue;
   [s.x,s.y]=near;reveal();paintGame(advance(400));
   moveWorld(...o.to,layer);
   for(const dt of [0,60,120,90,200,600,1900]){paintGame(advance(dt));assert.equal(drawDepth(),0)}
   assert.ok(!crossing);
   moveWorld(o.r,...near,layer);paintGame(advance(20));moveWorld(...o.to,layer);paintGame(advance(20));assert.equal(drawDepth(),0)
  }
 }
 console.log('V19.3 · one snow line, every crossing painted in both eras')
};
// Paint every hoard, trophy and altar, before and after, in both layers.
const hoardTest=()=>{
 playing=loaded=true;sound=false;
 Object.assign($('mini'),{width:220,height:80});
 const draw=()=>{for(let n=0;n<4;n++){paintGame(advance(190));assert.equal(drawDepth(),0)}};
 const look=o=>{target=[o.x,o.y];updateLook();return $('look').innerHTML};
 for(const layer of [0,1])for(const o of [...things.values()].filter(o=>o.hoard||o.trophy||o.k==='altar')){
  s=newState();atlas={};undoStack=[];s.keys=2;s.atk=s.def=300;s.hp=s.max=5000;s.bag=['wick','lantern'];s.sunPorts=3;
  const guard=o.trophy&&[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[o.x+a,o.y+b]).map(([x,y])=>things.get(idAt(o.r,x,y))).find(g=>g?.profile);
  const at=guard||o;
  const side=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[at.x+a,at.y+b]).find(([x,y])=>['.','+','-'].includes(rooms[o.r].grid[y][x])&&!things.has(idAt(o.r,x,y)));
  moveWorld(o.r,...side,layer);draw();
  assert.ok(nowVisible(o.x,o.y),'hidden '+o.name);
  if(o.trophy)assert.ok(look(o).includes(o.name)&&look(o).includes(boonText(o)));
  if(o.hoard)assert.ok(look(o).includes(boonText(things.get(o.hoard))));
  if(o.k==='altar'){
   assert.ok(look(o).includes('只能選一道'));
   interact(o.x,o.y);assert.ok(modal);closeDialog();
   for(const k of Object.keys(altarBoons)){s.altars={[o.id]:k};draw();assert.ok(look(o).includes(altarText(k)))}
  }else{s.taken[at.id]=1;reveal();draw()}
 }
 console.log('V19.2 · hoards, guarded prizes and altars painted in both layers')
};
const quickTest=()=>{
 playing=true;loaded=true;s=newState();sound=false;
 Object.assign($('mini'),{width:220,height:80});
 Object.assign(s,{x:47,y:57,hp:40});
 reveal();
 autoPath=route(40,57);assert.equal(autoPath.length,7);
 const startGrove=performance.now();
 for(let n=0;n<7;n++){
  const tick=startGrove+125*(n+1);tickWalk(tick);advanceGrove(tick);paintGame(tick+30);
  assert.equal(s.x,46-n);assert.equal(s.y,57);assert.ok(!modal)
 }
 assert.equal(getHaul().free[3],3);assert.equal(s.kills,0);assert.equal(s.hp,130);
 assert.ok(gainRows.some(row=>row.n===3)&&s.def===6&&s.max===175);
 held='E';for(let n=1;n<=7;n++)walkDir(held);
 assert.equal(s.x,47);assert.equal(held,'E');assert.equal(getHaul().total[3],3);
 for(let n=1;n<8;n++){advanceGrove(startGrove+900+n*500);paintGame(startGrove+940+n*500)}
 assert.ok(shyBud.y===53&&!modal);
 const guard=groveFolk.find(o=>o.roving==='patrol');
 assert.notEqual(keyAt(guard.x,guard.y),guard.id);
 s.x=guard.x;s.y=guard.y+1;s.atk=s.def=90;s.bag=['watch','fang'];reveal();
 const id=guard.id,x=guard.x,y=guard.y;
 assert.equal(duel('4',x,y).species,'woodward');interact(x,y);
 assert.ok(s.taken[id]&&getHaul().free[4]===1&&atlas.field[4][id]);undo();
 assert.ok(!s.taken[id]&&objectAt(x,y)===guard&&s.y===y+1);
 s.gear[1]='mask';interact(x,y);
 assert.ok(s.spared[id]&&s.kills===0);undo();stopWalk();
 assert.equal(drawDepth(),0);console.log('V16 · foraging, flight, patrol, single settlement, undo and peaceful passage passed');
 undoStack=[];atlas={};resetGrove();clearFieldStrike();
 playing=true;loaded=true;s=newState();sound=false;
 Object.assign($('mini'),{width:220,height:80});
 assert.deepEqual(Object.keys(radiance).sort(),Object.keys(relics).sort());
 assert.ok(!fieldCard(duel('1',55,61)).includes('abilitySeal'));
 assert.ok(fieldCard(duel('2',58,56)).includes('先攻'));
 // Hold a direction into the first ordinary pickup, then try to take it twice.
 const o=relicSite.get('fig');s.x=o.x+1;s.y=o.y;s.room=o.r;reveal();
 assert.equal(relicRank(o.what),0);paintGame(0);
 held='W';autoPath=[[o.x,o.y]];interact(o.x,o.y);
 assert.ok(relicLift&&modal&&!held&&!autoPath.length);assert.equal(s.max,205);
 const start=relicLift.last;
 for(let i=1;i<=20;i++){interact(o.x,o.y);paintGame(start+i*50)}
 assert.ok(relicLift&&modal);
 for(let i=21;i<=24&&relicLift;i++)paintGame(start+i*50);
 assert.ok(!relicLift&&modal);assert.equal($('heading').textContent,relics.fig[0]);
 assert.equal(s.bag.join(),'fig');assert.equal(undoStack.length,1);
 assert.equal(drawDepth(),0);closeDialog();
 console.log('V16 · pickup, single award and active traits passed');
 s=newState();s.x=55;s.y=60;s.atk=4;s.def=15;s.hp=113;reveal();
 const long=duel('1',55,61),base=schedule(long);
 assert.ok(base.frames.every(f=>f.speed===1)&&long.turns>=12);
 const record=JSON.stringify(long);
 grantRelic('ratchet');assert.ok(schedule(long).frames.every(f=>f.speed===1));
 assert.ok(relicDescription('ratchet').includes('需搭配潮針'));
 s.bag=[];grantRelic('pin');
 const firstTide=schedule(long);
 assert.equal(firstTide.frames[0].speed,1);
 assert.equal(firstTide.frames.find(f=>f.event.round===3).speed,1.3);
 assert.ok(firstTide.frames.filter(f=>f.event.round>=5).every(f=>f.speed===1.8));
 grantRelic('ratchet');const timed=schedule(long);
 assert.ok(firstTide.total>timed.total&&firstTide.total<base.total);
 assert.ok(relicDescription('ratchet').includes('已經咬合'));
 assert.ok(timed.total<base.total&&JSON.stringify(long)===record);
 for(const [round,rate] of [[1,1],[3,1.3],[5,1.8],[8,2.5],[12,3.5]])assert.equal(timed.frames.find(f=>f.event.round===round).speed,rate);
 let finished=0;
 for(const d of [long,duel('2',58,56)]){
  playClash(d,()=>{finished++;modal=false});
  const b=film;assert.equal(b.frames[0].speed,1);pauseFilm();stepFilm();pauseFilm();
  for(let n=0;n<500&&film;n++)runClash(advance(40));
  assert.ok(!film);assert.equal(b.current.life,d.after)
 }
 assert.equal(finished,2);
 s.atk=40;grantRelic('fang');interact(55,61);
 assert.ok(!film&&mapCut&&fieldLoot.length===1&&s.kills===1);
 const time=mapCut.t;paintGame(time+100);paintGame(time+320);paintGame(time+720);
 assert.ok(!mapCut&&!fieldLoot.length&&getHaul().free[1]===1);
 assert.equal(drawDepth(),0);
 console.log('V16 · smooth tempo, new encounter reset and field loot passed');
 s=newState();s.x=46;s.y=57;undoStack=[];reveal();grantRelic('watch');
 interact(45,57);interact(44,57);interact(44,56);rewindTo(0);
 assert.deepEqual(mapEcho.path,[[46,57],[45,57],[44,57],[44,56]]);
 for(const t of [65,193,402,580])paintGame(mapEcho?.t+t||performance.now());
 assert.ok(!mapEcho);
 for(const [x,y] of [[42,55],[45,61]]){
  s.x=x;s.y=y+1;s.hp=1;reveal();
  const d=atFoe(objectAt(x,y));assert.ok(d.lethal);
  playClash(d,()=>fallBack(d));
  const last=film.frames.at(-1);
  advanceFilm(film,last.impact);advanceFilm(film,last.release);advanceFilm(film,film.total);
  assert.equal(passage.kind,'embers');paintGame(passage.t+110);paintGame(passage.t+600);
  assert.ok(!modal&&!mapEcho&&s.hp===1&&!undoStack.length);
  assert.deepEqual([s.x,s.y],campLanding(things.get(START)))
 }
 s.room=sea.id;s.x=9;s.y=49;reveal();touchMill();paintGame(performance.now()+155);
 for(const [dx,dy] of [...rim.slice(1),rim[0]])interact(dx+8,dy+49);
 assert.equal(tile(8,49),'r');paintGame(performance.now()+105);
 interact(8,49);assert.equal(relicLift.id,'ratchet');
 for(let i=1;i<35&&relicLift;i++)paintGame(relicLift.last+60);
 assert.ok(!relicLift&&modal);assert.equal(drawDepth(),0);
 console.log('V16 · retreat, winding the wheel, gear lift and rewind trail passed');
 closeDialog();s=newState();grantRelic('pilot');grantRelic('buckler');drawHeirloom('pilot');
 for(const phase of [0,1]){
  s.phase=phase;s.discoveries.mill=phase;
  for(const [r,x,y] of [[inn,8,8],[wharf,29,10],[wharf,17,10],[wharf,6,10],[loft,9,7]]){
   s.room=r.id;s.x=x;s.y=y;reveal();paintGame(advance(219));assert.equal(drawDepth(),0)
  }
 }
 s.atk=140;s.hp=s.max=460;
 const guide=duel('spar',8,7,s.gear,s.room,contenders.watchman.row);
 const shine=guide.beats.find(e=>e.sweepLight);
 assert.ok(shine&&shine.round===3&&shine.piercing);
 playClash(guide,()=>{modal=false});advanceFilm(film,film.frames.find(f=>f.event===shine).impact);
 advanceFilm(film,film.total);assert.equal(drawDepth(),0);
 s=newState();s.room=hut.id;s.x=6;s.y=7;undoStack=[];reveal();
 assert.equal(objectAt(6,6).what,'windback');interact(6,6);
 for(let i=0;i<35&&relicLift;i++)paintGame(relicLift.last+60);
 closeDialog();assert.ok(hasRelic('windback'));const bag=[...s.bag];recover(undoStack.pop());
 assert.ok(!hasRelic('windback'));s.room=0;s.x=55;s.y=60;reveal();
 const foe=duel('1',55,61);let paid=0;
 playClash(foe,()=>paid++);escapeClash();assert.ok(film&&$('escapeClash').hidden);stopFilm(false);
 s.bag=bag;playClash(foe,()=>paid++);pauseFilm();stepFilm();stepFilm();
 assert.ok(film.current.life<s.hp);$('escapeClash').onclick();paintGame(performance.now()+70);
 assert.ok(!film&&!modal&&!paid&&s.hp===160&&!s.kills&&!s.taken[foe.id]&&objectAt(55,61));
 playClash(foe,()=>paid++);advanceFilm(film,film.frames.at(-1).impact);escapeClash();
 assert.ok(film&&$('escapeClash').disabled);advanceFilm(film,film.total);assert.equal(paid,1);
 playClash(guide,()=>paid++);escapeClash();assert.ok(!film&&paid===1);
 console.log('V16 · escape unlock, pause, damage rollback, spar and final hit passed');
 console.log('V16 · harbor views, pawprints, lighthouse duel and lantern passed');
};
const test=()=>{
 initFX();playing=true;loaded=true;
 const fight=(d)=>{startFilm(d,{done:()=>{modal=false}});assert.ok(film);return film};
 const shut=()=>{assert.equal(film,null);assert.equal(drawDepth(),0)};
 Object.assign($('mini'),{width:220,height:80});
 for(const [id,line] of seams){
  s=newState();s.room=line.owner.r;
  const {cycle,closed,warn}=seamTypes[line.kind];
  for(const gap of [200,closed+warn/2,closed+warn+100])
   drawCrossing(line,16,16,2*cycle-line.offset-gap);
  assert.equal(drawDepth(),0)
 }
 s=newState();s.room=ridge.id;s.x=15;s.y=36;reveal();interact(14,36);
 assert.ok(currentHunter());paintGame(advance(105));assert.equal(drawDepth(),0);
 s.bag=['windback'];interact(13,36);
 assert.ok(film?.d.intercept);escapeClash();
 assert.ok(!modal&&s.x===14&&s.y===36&&ambush(13,36)&&!s.kills);
 interact(15,36);assert.ok(!currentHunter());
 console.log('V17 · terrain, shadow interception, escape and cover passed');
 s=newState();
 const modes=new Set(),phases=new Set(),clips=new Set();
 // Sample every monster at charge, contact, hit stop and resolution.
 const images=new Set();
 for(const [species,roster] of Object.entries(habitats)){
  const o=roster[0],k=o.k;assert.equal(o.species,species);
  const skin=o.profile[5],pic=sprites[skin],pal={...colors,...swatches[skin]};
  assert.ok(pic.length&&pic.every(row=>[...row].every(i=>i==='.'||pal[i])),skin);
  images.add(JSON.stringify([pic,pal]));littleArt('enemy:'+species);
  s=newState();s.room=o.r;s.x=o.x;s.y=o.y;s.hp=9000;s.max=9400;
  s.atk=o.profile[3]+Math.max(4,Math.ceil(o.profile[1]/6));s.def=8;
  const id=['hammer','axe','sprout','bone','fang','dawn','eclipse','gale','mute','scale'][modes.size%10];
  s.gear=[id,null,'soul','time'];modes.add(id);
  reveal();paintGame(advance(130));assert.equal(drawDepth(),0);
  const original=JSON.stringify(s);
  const d=atFoe(o),clip=fight(d);
  for(const f of film.frames){
   assert.ok(f.at<f.impact&&f.impact<f.release&&f.release<f.at+f.length);
   for(const t of [(f.at+f.impact)/2,f.impact,f.release-.1,f.release+(f.at+f.length-f.release)*.57]){
    advance(70);advanceFilm(film,t);assert.equal(drawDepth(),0)
   }
   if(f.event.kind==='shift')phases.add(k);
   clips.add(f.event.kind)
  }
  advanceFilm(film,film.total);
  assert.equal(clip.current.life,d.after);
  assert.equal(JSON.stringify(s),original);shut()
 }
 assert.deepEqual([...clips].sort(),['foe','heal','hero','shift']);
 assert.equal(phases.size,Object.keys(bosses).length);
 assert.equal(images.size,Object.keys(bestiary).length);
 console.log('Rendered',images.size,'monsters,',phases.size,'bosses and',modes.size,'loadouts');
 s=newState();s.hp=132;s.gear[0]='sprout';
 const d=duel('2',58,56);assert.equal(d.cost,28);
 {
  const clip=fight(d);pauseFilm();stepFilm();stepFilm();assert.equal(film.hit,1);
  assert.equal(film.frames[0].speed,1);skipFilm();assert.equal(film,clip);pauseFilm();
  for(let i=0;i<480&&film;i++)runClash(advance(16.67));
  shut();assert.equal(clip.current.life,104);assert.equal(s.hp,132);
  grantRelic('pin');grantRelic('fang');s.taken[keyAt(55,61)]=1;s.def=20;
  const other=habitats['1'].find(o=>!s.taken[o.id]);
  let committed=0;playClash(atFoe(other),()=>committed++);
  assert.ok(film.tide&&film.frames[0].speed===1);skipFilm();skipFilm();assert.equal(committed,1);
  playClash(d,()=>committed++);
  while(film)runClash(advance(22));
  assert.equal(committed,2)
 }
 const icons=Object.keys(relics).map(id=>{littleArt('relic:'+id);return JSON.stringify(drawHeirloom(id))});
 assert.equal(new Set(icons).size,icons.length);
 console.log('Pause, step, tide, quick settlement and relics passed');
 for(const o of camps){
  s=newState();s.room=o.r;s.x=o.x;s.y=o.y;s.hp=9;reveal();acoustic.world(advance(9000));
  for(const dir in dirs){s.face=dir;paintGame(advance(110));assert.equal(drawDepth(),0)}
 }
 for(const u of [0,.1,.4,.7,.95,1]){cableView(advance(90),u);assert.equal(drawDepth(),0)}
 for(const k in enemies)idleCreature(k,15,15,advance(1),!!bosses[k]);
 for(const [room,x,y] of [...witnesses,[shore.id,18,8],[0,93,34],...girlSpots.map(([r,x,y])=>[r.id,x,y]),[0,66,61],[0,21,83],[0,16,81],[0,30,81],[0,57,55],[1,54,40],[0,36,58],[10,17,18],[0,71,51],[9,7,17],[0,57,33],[0,67,60],[0,82,58],[0,50,82],[0,58,76],[0,60,22],[4,11,7],[2,10,9]]){
  for(const phase of [0,1])for(const alternate of [0,1]){
   s=newState();Object.assign(s,{room,x,y,phase});s.bag=['letter','watch'];
   if(alternate){s.wake=[[16,84],[15,84],[15,83],[15,82]];s.underbell=true;s.shaft=true;s.channels={north:true,east:true};for(const [rr,u,v] of [[0,66,58],[0,61,57],[10,15,17]])s.dark[idAt(rr,u,v)]=true;s.echo={x:72,y:49,r:0,phase,until:10};s.meet={0:1};s.discoveries={orchard:1,causeway:1};s.dark[idAt(0,81,57)]=1}
   reveal();paintGame(advance(210));assert.equal(drawDepth(),0)
  }
 }
 for(const kind of ['river','cape','grove','west','summit','ferry','footprints'])for(const phase of [0,1]){
  s.phase=phase;panorama={el:document.createElement('canvas'),kind,drift:0,want:.32,last:0,start:0};
  viewDistance(advance(140),true);assert.equal(drawDepth(),0);panorama=null
 }
 s=newState();s.x=45;s.y=63;
 const source=nearbySounds().secret;assert.ok(source?.pan>0);
 s.x=49;assert.ok(nearbySounds().secret?.pan<0);
 console.log('Field, idle sprites, low life, camps and directional cues passed');
 sound=false;acoustic.refresh();
 const count=voiceCount();fx('loot');acoustic.strike(d,d.beats[0]);assert.equal(voiceCount(),count);
 sound=true;acoustic.refresh();
 for(const n of names){acoustic.clear();const before=voiceCount();acoustic.play(n);assert.equal(voiceCount(),before+1,n)}
};
const names=Array.from(js.slice(js.indexOf('function render(name)'),js.indexOf('function play(name,')).matchAll(/case '(\w+)'/g),m=>m[1]);
names.push(...Array.from(js.matchAll(/"fx_(\w+)":"/g),m=>m[1]));
const outcome=new Function('document','assert','window','AudioContext','voiceCount','names','setTimeout','clearTimeout','requestAnimationFrame','drawDepth','advance','clockNow',runtime+'\nreturn ('+(process.argv.includes('--v199')?scoreTest:hotfix?campTest:process.argv.includes('--v193')?climateTest:process.argv.includes('--v192')?hoardTest:process.argv.includes('--v19')?trailTest:process.argv.includes('--v18')?passTest:process.argv.includes('--v16')?quickTest:test)+')()')
 (document,assert,{addEventListener:noop},AudioContext,()=>starts,names,noop,noop,noop,()=>depth,dt=>(clock+=dt),()=>clock/1000);
if(process.argv.includes('--v199')){outcome.catch(err=>{console.error(err);process.exit(1)});return}
if(hotfix||process.argv.includes('--v193')||process.argv.includes('--v192')||process.argv.includes('--v19')||process.argv.includes('--v16')||process.argv.includes('--v18'))process.exit(0);
for(const wave of samples){
 let sum=0;
 for(const v of wave){assert.ok(Math.abs(v)<=1);sum+=v*v}
 assert.ok(Math.sqrt(sum/wave.length)>.001,'silent waveform')
}
assert.ok(names.length>28);
console.log('Audio samples within range, non-silent, mute verified.',names.length,'effects');
