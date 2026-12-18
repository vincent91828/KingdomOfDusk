// Execute the shipped animation and audio code with a virtual clock.
// Draw calls are checked for invalid arguments. Waveforms here are the actual
// generated dry samples, before browser panning, volume and compression.
const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('dist/index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const noop=()=>{};
let clock=0,depth=0,starts=0;
const samples=[];
const check=(...args)=>{if(args.some(n=>typeof n==='number'&&!Number.isFinite(n)))throw Error('Nonfinite draw/audio argument')};
const gradient=(...args)=>{check(...args);return {addColorStop:check}};
const canvas={save:()=>depth++,restore:()=>depth--,createLinearGradient:gradient,createRadialGradient:gradient,globalAlpha:1,
 beginPath:noop,closePath:noop,stroke:noop,fill:noop,clearRect:noop,fillRect:check,drawImage:check,translate:check,rotate:check,scale:check,
 lineTo:check,moveTo:check,arc:check,strokeText:check,fillText:check};
const el=()=>({style:{setProperty:noop},dataset:{},previousElementSibling:{style:{}},firstElementChild:{style:{}},
 classList:{remove:noop,add:noop,toggle:noop,contains:()=>false},addEventListener:noop,getContext:()=>canvas,focus:noop,
 animate:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,replaceChildren:noop});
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
const runtime=js.slice(0,js.indexOf('let lastFrame='));
const test=()=>{
 initFX();playing=true;loaded=true;
 const fight=(d)=>{startFilm(d,{done:()=>{modal=false}});assert.ok(film);return film};
 const shut=()=>{assert.equal(film,null);assert.equal(drawDepth(),0)};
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
 for(const low of [false,true]){
  still=low;playback=0;const clip=fight(d);pauseFilm();stepFilm();stepFilm();assert.equal(film.hit,1);
  fastFilm();assert.equal(film.speed,2);skipFilm();assert.equal(film,clip);pauseFilm();
  for(let i=0;i<240&&film;i++)runClash(advance(16.67));
  shut();assert.equal(clip.current.life,104);assert.equal(s.hp,132);
  grantRelic('pin');grantRelic('fang');s.taken[keyAt(55,61)]=1;s.def=20;
  const other=habitats['1'].find(o=>!s.taken[o.id]);
  let committed=0;playClash(atFoe(other),()=>committed++);fastFilm();
  assert.equal(film.speed,4);skipFilm();skipFilm();assert.equal(committed,1);
  playClash(d,()=>committed++);film.rush=true;
  while(film)runClash(advance(22));
  assert.equal(committed,2)
 }
 const icons=Object.keys(relics).map(id=>{littleArt('relic:'+id);return JSON.stringify(drawHeirloom(id))});
 assert.equal(new Set(icons).size,icons.length);
 console.log('Pause, step, 2x, 4x, quick settlement, reduced motion and relics passed');
 still=false;
 for(const o of camps){
  s=newState();s.room=o.r;s.x=o.x;s.y=o.y;s.hp=9;reveal();acoustic.world(advance(9000));
  for(const dir in dirs){s.face=dir;paintGame(advance(110));assert.equal(drawDepth(),0)}
 }
 for(const u of [0,.1,.4,.7,.95,1]){cableView(advance(90),u);assert.equal(drawDepth(),0)}
 for(const k in enemies)idleCreature(k,15,15,advance(1),!!bosses[k]);
 for(const [room,x,y] of [...witnesses,...girlSpots.map(([r,x,y])=>[r.id,x,y]),[0,66,61],[0,21,83],[0,16,81],[0,30,81],[0,57,55],[1,54,40],[0,36,58],[10,17,18],[0,71,51],[9,7,17],[0,57,33],[0,67,60],[0,82,58],[0,50,82],[0,58,76],[0,60,22],[4,11,7],[2,10,9]]){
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
new Function('document','assert','window','AudioContext','voiceCount','names','setTimeout','clearTimeout','requestAnimationFrame','drawDepth','advance',runtime+'\n('+test+')()')
 (document,assert,{addEventListener:noop},AudioContext,()=>starts,names,noop,noop,noop,()=>depth,dt=>(clock+=dt));
for(const wave of samples){
 let sum=0;
 for(const v of wave){assert.ok(Math.abs(v)<=1);sum+=v*v}
 assert.ok(Math.sqrt(sum/wave.length)>.001,'silent waveform')
}
assert.ok(names.length>28);
console.log('Audio samples within range, non-silent, mute verified.',names.length,'effects');
