// Every room has a present and a remembered layer. Knowledge lives with the
// player. No read flags are used to decide whether a secret can be reached.
const packedJourney=typeof document!=='undefined'&&document.body.dataset.journey?JSON.parse(decodeURIComponent(document.body.dataset.journey)):null;
const slot='kbDusk.mirror.16'+(packedJourney?'.portable.'+packedJourney.id:''),START=idAt(0,58,59);
const WATCH_LIMIT=2;
const watchLeft=()=>s.winds??WATCH_LIMIT;
function newState(){
 return {...journalState(),fireside:START,winds:WATCH_LIMIT,roam:{},footfalls:[],room:0,phase:0,x:60,y:60,face:'S',hp:160,max:160,atk:10,def:5,keys:0,kills:0,taken:{},read:{},bag:[],marks:[],lit:{[START]:1},dark:{},stag:0,steps:0,beacon:false}
}
const copy=o=>JSON.parse(JSON.stringify(o));
let s=newState(),undoStack=[],endings=[],loaded=false,playing=false,canSave=true,atlas={},pins={},dirty=false;
// Set only while src/ghost.js walks a copy of the journey. Nothing is saved.
let ghost=null;
let target=null,autoPath=[],lastClick=0,lockUntil=0,held='',repeatAt=0,modal=false;
const defaultMix={music:24,combat:45,world:8,spots:12,walk:10,clue:27,loot:30,ui:20},mix={...defaultMix};
let subtitles=false,mapCut=null,fieldLoot=[],gainRows=[],mapEcho=null,passage=null,pendingPrize=null;
function clearFieldStrike(){shelterFlash=null;mapCut=null;fieldLoot=[];gainRows=[];mapEcho=null;passage=null}
let sound=true,confirmAll=false,selectedSave=null,visible=new Set(),lastArea='',rev=0;
const sheetId=()=>s.room*2+s.phase;
function readLocal(key){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function loadStore(){
 try{
  const old=readLocal(slot)||packedJourney?.game;
  if(old?.state){s=old.state;loaded=true;undoStack=old.stack||[];atlas=old.atlas||{};pins=old.pins||{}}
  const opts=readLocal(slot+'.opts')||packedJourney?.options;
  if(opts){sound=opts.sound!==false;subtitles=!!opts.subtitles;
   const legacy=opts.mix&&!('music' in opts.mix);
   for(const key in defaultMix){
    let n=opts.mix?.[key];
    if(legacy){
     // Respect quieter settings and muted V6 groups on first load.
     const parent=({spots:'world',walk:'world',clue:'world',loot:'ui'})[key]||key;
     n=Math.min(opts.mix[parent]??100,defaultMix[key])
    }
    mix[key]=Number.isFinite(n)?Math.max(0,Math.min(100,n)):defaultMix[key]
   }
   confirmAll=opts.confirmAll;endings=opts.endings||[]}
  selectedSave=readLocal(slot+'.save')||packedJourney?.manual;
 }catch{canSave=false}
}
function storeGame(){
 if(!loaded||ghost)return;
 try{
  localStorage.setItem(slot,JSON.stringify({state:s,stack:undoStack,atlas,pins}));canSave=true;
 }catch{
  try{localStorage.setItem(slot,JSON.stringify({state:s,stack:undoStack.slice(-16),atlas,pins}));canSave=true}catch{canSave=false}
 }
 dirty=false
}
function storeOptions(){try{localStorage.setItem(slot+'.opts',JSON.stringify({sound,confirmAll,endings,mix,subtitles}))}catch{canSave=false}}
function checkpoint(){undoStack.push(copy(s));s.footfalls=[];if(undoStack.length>160)undoStack.shift();dirty=true}
function stopWalk(){autoPath=[];held='';releaseBell()}
// Keep only the part of each walk nearest its origin. A longer rewind can
// join successive event trails. Never draw a straight line through a wall,
// across a fast-travel jump, or between layers of the world.
function rewindTo(index){
 if(!hasRelic('watch')||!watchLeft()||!Number.isInteger(index)||index<0||index>=undoStack.length)return;
 // The dial belongs to the traveler. A snapshot cannot give back a spent winding.
 const charge=watchLeft()-1;
 const [state,...later]=undoStack.splice(index),path=[[state.x,state.y]];
 for(const next of [...later,s]){
  if(next.room!==state.room||next.phase!==state.phase||!next.footfalls)break;
  for(const point of next.footfalls){
   const [x,y]=xy(point),[u,v]=path.at(-1);
   if(Math.abs(x-u)+Math.abs(y-v)!==1||path.length>=13)break;
   path.push([x,y])
  }
  if(path.length>=13||next.x!==path.at(-1)[0]||next.y!==path.at(-1)[1])break
 }
 state.winds=charge;recover(state);
 mapEcho={kind:'rewind',path,t:performance.now(),x:s.x,y:s.y};fx('rewind')
}
function campLanding(camp){
 const r=rooms[camp.r];
 return Object.values(dirs).map(([a,b])=>[camp.x+a,camp.y+b]).find(([x,y])=>{
  const o=fieldThing(keyAt(x,y,camp.r));
  return within(r,x,y)&&walkable(r.grid[y][x])&&(!o||o.phase===1||s.taken[o.id]||o.k==='bloom')
 })
}
function returnFire(){
 const last=things.get(s.fireside),village=things.get(START);
 return nearestCamp(s.room,s.x,s.y)||(last&&s.lit[last.id]?last:village)
}
function restAt(o){
 s.fireside=o.id;
 if(watchLeft()<WATCH_LIMIT){
  s.winds=WATCH_LIMIT;undoStack=[];s.footfalls=[];
  if(hasRelic('watch')){flash(o.x,o.y,'#8fe9ff');fx('copper')}
 }
}
function returnToCamp(camp,lost=false){
 let dest=campLanding(camp);
 if(!dest){camp=things.get(START);dest=campLanding(camp)||[60,60]}
 // Returning is a boundary even with a full watch. No jump back into the fight.
 undoStack=[];s.winds=WATCH_LIMIT;s.fireside=camp.id;
 closeDialog();moveWorld(camp.r,...dest,0,camp.name);
 if(lost){
  sceneryEvent('embers',s.x,s.y);fx('retreat')
 }else flash(camp.x,camp.y,'#ffe8a4')
}
function fallBack(d){
 if(!d.spar)return returnToCamp(returnFire(),true);
 target=null;closeDialog();stepAnim=null;burst=null;
 mapEcho={kind:'retreat',x:s.x,y:s.y,t:performance.now(),dx:d.x-s.x,dy:d.y-s.y};
 lockUntil=0;fx('retreat')
}
function recover(state){
 resetGrove();clearFieldStrike();pendingPrize=null;stopWalk();s=state;target=null;stepAnim=null;burst=null;lastArea='';reveal();closeDialog();update();storeGame();lockUntil=0
}
function undo(){
 if(!hasRelic('watch'))return;
 if(!watchLeft())return;
 if(!undoStack.length){toast('還沒有可回溯的事件');return}
 rewindTo(undoStack.length-1)
}
function keyAt(x,y,r=s.room){return idAt(r,x,y)}
function inside(x,y){return within(rooms[s.room],x,y)}
function here(){return label(rooms[s.room],s.x,s.y)}
function ground(x,y){
 const r=rooms[s.room];
 if(!within(r,x,y))return '#';
 const id=keyAt(x,y);
 const crossing=uplandGround(r,x,y)??worksGround(r,x,y);if(crossing)return crossing;
 if(r===highPass&&x===8&&y===11&&gateLit())return '-';
 if(!s.room){const altered=alteredGround(x,y,id);if(altered)return altered}
 if(phantomRoad.has(id)&&(s.gear.includes('lamp')||s.discoveries.seaway))return 'mist';
 return s.phase?r.past.get(keyAt(x,y))??r.grid[y][x]:r.grid[y][x]
}
function objectAt(x,y){
 if(!inside(x,y))return null;
 let key=keyAt(x,y),o=fieldThing(key);
 // Keep the traveler's tile free on a newly occupied clearing.
 if(o?.low&&!lakeLow())return null;
 if(o?.k==='sealIce'&&crownOpen())return null;
 if(o?.k==='irisGate'&&windowsLit()||o?.what==='felt'&&!s.discoveries.twin)return null;
 if(o?.newWild&&s.x===x&&s.y===y&&!s.spared[o.id])return null;
 if(key===mill.id&&!s.discoveries.mill)return mill;
 if(o?.k==='silver'&&!silverOpen(o))return null;
 if(o?.k==='draft'&&!s.dark[o.source]&&!s.shaft)return null;
 if(o?.k==='boat'&&(!activeFerry()||o.port===outpost&&!s.discoveries.post))return null;
 if(o?.k==='girl'&&!childPresent(o))return null;
 if(o===pearBank&&rootAwake())return null;
 if(o?.returnOf!=null&&s.towerWays?.[o.returnOf]==null)return null;
 if(o&&(!o.invisible||s.gear.includes('lamp'))&&!s.taken[o.id]&&(o.phase==null||s.phase===o.phase))return o;
 return null
}
function stagAt(x,y){
 return s.room===0&&!s.phase&&stagTrail[s.stag]?.[0]===x&&stagTrail[s.stag]?.[1]===y
}
function tile(x,y){
 if(waterStep(x,y))return 'footprint';
 if(atCourt(x,y)&&onGlass(keyAt(x,y)))return 'glass';
 return objectAt(x,y)?.k??(stagAt(x,y)?'stag':ground(x,y))
}
function collect(x,y){s.taken[keyAt(x,y)]=1}
const basic=new Set(['.','+','-','bloom','mist','glass','footprint']);
function walkable(k){return basic.has(k)||(k==='='&&s.bag.includes('boots'))}
function neighbors(x,y){return Object.values(dirs).map(([dx,dy])=>[x+dx,y+dy]).filter(p=>inside(...p))}
const opaque=new Set(['#','H','w','i','g','shelf','hearth','portal','crack','seal','kiln','irisGate','northReturn']);
function ray(x,y){
 let dx=x-s.x,dy=y-s.y,n=Math.max(Math.abs(dx),Math.abs(dy));
 let a=s.x,b=s.y;
 for(let j=1;j<=n;j++){
  let u=s.x+Math.round(dx*j/n),v=s.y+Math.round(dy*j/n);
  if(u!==a&&v!==b&&opaque.has(tile(a,v))&&opaque.has(tile(u,b)))return false;
  if(j<n&&opaque.has(tile(u,v)))return false;
  a=u;b=v
 }
 return true
}
function eyeRange(){return ghost?40:(rooms[s.room].dark?4.25+(s.gear.includes('wing')?2:0):8.65)+(s.bag.includes('wick')?1:0)+(rooms[s.room].dark&&s.bag.includes('lantern')?2:0)}
const nowVisible=(x,y)=>inside(x,y)&&visible.has(keyAt(x,y));
const known=(x,y)=>inside(x,y)&&!!atlas[sheetId()]?.[keyAt(x,y)];
// Keep short interiors in view while leaving longer passages free to scroll.
function focusTile(x,y){
 if(s.room===headland.id)return [Math.max(8,Math.min(22,x)),Math.max(9,y+2.8)];
 if(s.room===haulway.id)return [Math.max(8,Math.min(24,x)),Math.max(8,Math.min(15,y))];
 if(s.room===downs.id)return [Math.max(8,Math.min(36,x)),y+1];
 if(s.room===cleft.id)return [Math.max(8,Math.min(32,x)),y+.75];
 if(s.room===lodge.id)return [11,Math.max(8,Math.min(11,y))];
 if(s.room===highPass.id){
  // The lower half of the screen opens over the valley. The same focus is
  // used for drawing and sight. All input remains on the original grid.
  return [Math.max(8,Math.min(46,x)),Math.max(9,Math.min(16,y))+2]
 }
 if(s.room===winterCopy.id)return [Math.max(x-3,Math.min(x+3,14)),Math.max(y-2,Math.min(y+2,11))];
 const limits={2:[11,11,8,8],3:[11,11,8,8],4:[11,11,8,16],5:[12,22,9,28],6:[10,10,8,9],7:[12,12,8,26],[wharf.id]:[9,25,10,10]};
 let lim=limits[s.room];
 if(!lim)return [x,y];
 const clamp=(n,a,b)=>Math.max(n-3,Math.min(n+3,Math.max(a,Math.min(b,n))));
 return [clamp(x,lim[0],lim[1]),clamp(y,lim[2],lim[3])]
}
function reveal(onFoot=false){
 if(ghost)return ghostSight();
 if(s.room===tower.id&&!s.towerWays){
  // Pre-V7 journeys may already be upstairs without an entrance record.
  const prior=undoStack.slice().reverse().find(z=>z.room!==tower.id);
  s.towerWays={1:prior?.room===1?prior.phase:s.phase,8:1,0:prior?.room===0?prior.phase:s.phase}
 }
 const eye=eyeRange(),d=Math.ceil(eye),page=atlas[sheetId()]??={},[cx,cy]=focusTile(s.x,s.y);visible.clear();
 for(let v=s.y-d;v<=s.y+d;v++)for(let u=s.x-d;u<=s.x+d;u++){
  if(Math.abs(u-cx)>8||Math.abs(v-cy)>5||!inside(u,v)||Math.hypot(u-s.x,v-s.y)>eye||!ray(u,v))continue;
  let id=keyAt(u,v);visible.add(id);page[id]=1;markEncounter(objectAt(u,v))
 }
 for(let o of camps)if(o.r===s.room&&visible.has(o.id)&&Math.abs(o.x-s.x)+Math.abs(o.y-s.y)<=2){
  if(onFoot)restAt(o);
  if(s.lit[o.id])continue;
  s.lit[o.id]=1;
  if(watchFires.includes(o)&&s.read.dial&&!hasRelic('watch')){
   flash(o.x,o.y,'#ffd179');fx('copper');
   if(watchReady())toast('遠處，傳來了秒針的聲音。')
  }else{flash(o.x,o.y);fx('loot')}
 }
 // Chart the first departure automatically, including unmarked exits.
 if(!atlas.mapped&&(s.room||s.phase||Math.max(Math.abs(s.x-60),Math.abs(s.y-60))>=8||Object.keys(s.lit).length>1))atlas.mapped=true;
 rev++;dirty=true
}
function route(x,y){
 if(!inside(x,y)||!known(x,y))return null;
 const q=[[s.x,s.y]],links=new Map([[keyAt(s.x,s.y),null]]);
 for(let i=0;i<q.length;i++){
  let [a,b]=q[i];
  if(a===x&&b===y){let path=[],p=q[i];while(links.get(keyAt(...p))){path.push(p);p=links.get(keyAt(...p))}return path.reverse()}
  for(let p of neighbors(a,b)){
   let id=keyAt(...p);if(links.has(id)||!known(...p))continue;
   let k=tile(...p);
   if(k==='footprint'&&!s.discoveries.wharf&&!s.taken['path'+id]&&(p[0]!==x||p[1]!==y))continue;
   if(!(p[0]===x&&p[1]===y)&&!walkable(k)&&!s.spared[objectAt(...p)?.id]&&!trailPickup(k)&&!((k==='v'||k==='i')&&s.taken['path'+id]))continue;
   links.set(id,q[i]);q.push(p)
  }
 }
 return null
}
function focusInfo(x,y){
 if(!nowVisible(x,y))return null;
 let k=tile(x,y),o=objectAt(x,y);
 if(k==='mimic'&&!s.seen[o.id])return ['舊寶箱','銅扣底下傳來輕輕的碰撞聲。'];
 if(o?.trailDoor)return [o.name,''];
 if(frontierWorks.has(k))return worksFocus(o);
 if(highlandObjects.has(k))return uplandFocus(o);
 if(['sunMirror','sunMouth','sunPort','irisGate','northGlass','northReturn'].includes(k))return northFocus(o);
 if(k==='smith'||k==='kiln')return ['鐵匠 · '+smiths[o.station][1],s.smiths[o.station]?'走近委託鍛造或拆解裝備。':'走近拜訪，學習鍛造。'];
 if(k==='spring')return [o.name,'一次回復 '+springAmount(o)+' HP。滿血時留在原地。'];
 if(k==='portal'&&o.returnOf!=null)return [o.returnOf===1?'升降臺':'潮門',''];
 if(k==='portal'&&o.style==='mountain')return [o.name,''];
 if(k==='watchLamp')return ['守夜燈　·　'+((lampMask()&o.bit)?'明':'暗'),''];
 if(k==='basket')return [gateLit()?o.name:'結霜的滑輪',''];
 if(k==='portal'&&o.style==='border')return [o.name,'通往'+o.bearing+'境，踏入後可原路折返。'];
 if(o?.id===mailSlot.id)return ['紅色郵筒',''];
 if(o?.harvest)return ['金色的梨',''];
 if(k==='hem')return [hemOpen(o)?'曬衣場的近路':o.name,''];
 if(o?.linen!=null&&s.phase)return ['曬著的床單',''];
 if(k==='mill')return [mill.name,''];
 if(k==='forage')return [o.name,''];
 if(k==='cache')return o.trophy?[o.name,boonText(o)]:['封存的寶箱','灰塵下透出一點光。'];
 if(k==='g')return gateFocus(o);
 if(k==='altar')return [o.name,altarChoice(o)?'已選'+altarNames[altarChoice(o)]+'。'+altarText(altarChoice(o)):'劍、盾、心，只能選一道。'];
 if(k==='keeper')return ['巡爐狸','牠沒有敵意，似乎想交換什麼。'];
 if(k==='crack'||k==='seal')return [k==='crack'?'龜裂的石壁':'金色封印','走近調查，這裡似乎藏著一條路。'];
 if(enemies[k]){
  return observation(o)
 }
 if(items[k])return items[k];
 if(k==='cat')return ['曬太陽的貓','牠的一隻耳朵轉向了你。'];
 if(o?.story)return [o.role==='hunter'&&!s.phase?'空靴子':o.name,''];
 if(k==='portal')return hiddenDoor(o)?null:[({door:'半掩的門',mine:'黑黝黝的洞口',stairs:'石階',lift:'升降臺',out:'出口',ivy:'藤蔓後的小徑',arch:'浸水的拱門',seam:'牆裡的渡口'})[o.style],'靠近就可以通過。'];
 if(k==='silver'||k==='underbell'||k==='draft'||k==='clapper'||k==='car'||k==='boat'||k==='valve'||k==='furrow')return [o.name,''];
 if(k==='lamp')return [s.dark[o.id]?'熄滅的燈':'銅製油燈',s.dark[o.id]?'燈芯還帶著熱氣。':'火光倒映在附近的玻璃上。'];
 if(k==='tomb'&&hasRelic('knot'))return ['無名墓碑','一截紅繩恰好能繫在碑角。'];
 if(k==='tomb'&&hasRelic('lantern'))return ['無名墓碑','字跡在燈下浮了起來。'];
 if(k==='camp')return [o.name,s.lit[o.id]?'已記入地圖，可從遠處返回。':'靠近火堆記下歸途。'];
 if(k==='mirror')return ['落地鏡',s.phase||s.dark[o.lamp]?'鏡面像水一樣輕輕起伏。':'玻璃上映著不屬於這裡的景色。'];
 if(k==='r')return [o.what==='watch'&&!watchReady()?'停住的錶':relics[o.what][0],''];
 return ({'=':['淺灘',s.bag.includes('boots')?'靴子踏得住淺灘。':'水裡留著一行深深的鞋印。'],well:['老井','井壁的一側磨得很光滑。'],B:['終焉之鐘','鐘繩正隨風擺動。'],beacon:['燈塔的火盆',beaconLit()?'近海的船都能看見這道光。':'只剩一星微弱的火苗。'],stag:['白鹿','牠回過頭，等你跟上。']})[k]
}
// The rules only note that a border was crossed. Drawing owns the rest.
let crossing=null;
function facingAway(room,x,y,from){
 return Object.keys(dirs).find(k=>{
  const o=things.get(idAt(room,x-dirs[k][0],y-dirs[k][1]));
  return o?.k==='portal'&&o.to[0]===from
 })
}
function moveWorld(room,x,y,phase,msg){
 const away=facingAway(room,x,y,s.room);
 crossing={room,face:room===s.room?'':s.face,first:room!==s.room&&!atlas[room*2]&&!atlas[room*2+1]};
 resetGrove();clearFieldStrike();pendingPrize=null;stopWalk();target=null;stepAnim=null;burst=null;lastArea='';
 breakHunt();delete s.windward;s.footfalls=null;s.winding=0;delete s.wake;delete s.echo;delete s.chime;s.room=room;s.phase=phase;s.x=x;s.y=y;s.steps++;s.face=away||(room===tower.id?'N':'S');
 lockUntil=performance.now()+250;reveal();fx('page');update();storeGame()
}
function place(x,y,noise=false){
 const from=keyAt(s.x,s.y);
 let openedMill=false;
 if(x!==s.x||y!==s.y){
  meetReflection(x,y);openedMill=turnMill(x,y);
  traceGlass(x,y);crossPlate(x,y);followPrints(x,y);
  if(s.footfalls&&s.footfalls.length<12)s.footfalls.push(keyAt(x,y));
  stepAnim={dx:x-s.x,dy:y-s.y,time:performance.now()};s.x=x;s.y=y;s.steps++;fx('walk')
 }
 if(s.room===0&&!s.phase){
  const p=stagTrail[s.stag];
  if(p&&Math.hypot(x-p[0],y-p[1])<=1.45){
   s.stag++;fx('page')
  }
 }
 if(phantomRoad.has(keyAt(x,y))&&!s.discoveries.seaway){
  s.discoveries.seaway=1;remember('seaway','無光的渡船','海面上浮出一道石板路。即使收起燈，走過的路也不會再沉下去。');sceneryEvent('tide',x,y)
 }
 target=null;reveal(true);
 if(from!==keyAt(s.x,s.y)){arriveUnderCover(from);huntStep(from,noise&&!hasRelic('felt'))}
 update();if(openedMill)storeGame()
}
function flash(x,y,c=gold){burst={x:x*32+16,y:y*32+15,t:performance.now(),c}}
function springAmount(o){return o.amount+(hasRelic('fig')?15:0)}
const trailPickup=k=>!!items[k]||k==='spring'||k==='cache'||k==='forage';
const prizeTypes={
 atk:['攻擊','#ffab8e'],def:['防禦','#8fdcff'],max:['生命上限','#91ffd3'],
 hp:['生命','#ffaaaa'],keys:['黃銅鑰匙','#ffe18a']
};
// Award once in the rules layer. Labels and motes follow the traveler
// independently of walking speed, and cannot award anything on completion.
function trailReward(x,y,changes,material=null){
 const t=performance.now(),side=(s.steps%2?1:-1);
 const awards=Object.entries(changes).filter(([k,n])=>n>0);
 if(material){
  awards.push(['part:'+material,1]);
  fieldLoot.push({t,x:x*32+16,y:y*32+9,k:material,side})
 }
 for(const [key,n] of awards){
  const [name,color]=prizeTypes[key]||[drops[material],'#f6d697'];
  const prev=gainRows.find(row=>row.key===key&&t-row.t<870);
  gainRows=gainRows.filter(row=>row.key!==key&&t-row.t<1330).slice(-3);
  gainRows.push({key,name,color,n:n+(prev?.n||0),t});
  flash(x,y,color)
 }
 fx('gather')
}
function pickup(k,x,y){
 const o=objectAt(x,y);
 if(!o||s.taken[o.id])return;
 if(k==='r'){
  if(o.what==='watch'&&!watchReady())return inspectWatch();
  checkpoint();collect(x,y);grantRelic(o.what);place(x,y,true);storeGame();
  const [,,atk,def,max]=relics[o.what];
  rewardEffects({atk,def,max,bag:Number(!atk&&!def&&!max)});
  showRelic(o.what,'',null,o);return
 }
 if(k==='p'||k==='spring'){
  // Full bottles stay on the path for the journey back.
  if(s.hp>=s.max){place(x,y);return}
 }
 checkpoint();collect(x,y);
 const gains={};
 if(k==='a'){s.atk++;gains.atk=1}
 if(k==='d'){s.def++;gains.def=1}
 if(k==='k'){s.keys++;gains.keys=1}
 if(k==='p'||k==='spring'){
  gains.hp=Math.min(s.max-s.hp,k==='p'?75:springAmount(o));s.hp+=gains.hp
 }
 if(k==='h'){s.hp+=30;s.max+=30;gains.max=30}
 if(k==='cache'){
  if(!o.part){
   s.discoveries[o.id]=1;
   gains.atk=o.atk||0;gains.def=o.def||0;gains.max=o.hp||0;
   s.atk+=gains.atk;s.def+=gains.def;s.max+=gains.max;s.hp+=gains.max
  }
  remember('cache'+o.id,o.name,o.text)
 }
 place(x,y,true);trailReward(x,y,gains,o.part);storeGame()
}
function fight(k,x,y,clicked,review=false,intercept=false){
 stopWalk();
 const o=objectAt(x,y),id=o?.id;
 if(!o||o.k!==k||s.taken[id]||(intercept?currentHunter()!==o:Math.abs(x-s.x)+Math.abs(y-s.y)>1))return;
 if(o.invisible&&!s.gear.includes('lamp')){closeDialog();toast('燈光一滅，牠便隱去了。');return}
 atlas.lastEncounter=id;
 const mimic=k==='mimic'&&!s.seen[id];
 if(mimic){s.seen[id]=1;fx('deny');storeGame()}
 const d=duel(k,x,y),neutral=k==='keeper';
 if(k==='8'&&!review&&!d.pass){fx('warning');flash(x,y,'#fb8866')}
 let committed=false;
 // A defeat spends position, never life or materials.
 const mark=()=>{
  atlas.mapped=true;
  if(!s.spared[id]&&!s.challenges?.[id]){(s.challenges??={})[id]=1;dirty=true}
 };
 const engage=()=>playClash(d,()=>{
  if(!d.lethal)return settle('fight');
  if(committed||s.taken[id]||objectAt(x,y)!==o)return;
  committed=true;recordStudy(d);mark();fallBack(d)
 });
 const settle=action=>{
  if(committed)return;
  if(s.taken[id]||objectAt(x,y)!==o)return;
  let old=knownPlans(),prior=getHaul(),pass=action==='pass',trade=action==='trade';
  if(action==='quick'&&!canFinishQuickly(d))return;
  if(trade&&(!neutral||!(prior.free[1]>0))||pass&&!d.pass||!trade&&!pass&&d.lethal)return;
  committed=true;closeDialog();checkpoint();
  if(pass){
   logPassage(d);s.spared[id]=1;place(x,y);flash(x,y,'#87ecfc');fx('page');
   storeGame();return
  }
  delete s.spared[id];s.taken[id]=1;s.seen[id]=1;
  if(trade)s.trades[id]=1;else{recordStudy(d);s.hp=d.after;s.kills++}
  let seal=enemies[k][6];if(seal)s.marks.push(seal);
  if(intercept){
   breakHunt();reveal();update();flash(s.x,s.y,'#ffd0a0')
  }else place(x,y);
  if(action==='quick')quickCut(d);
  else{flash(x,y,trade?'#ffd889':'#ff7764');if(trade)fx('loot')}
  let learned=findChanges(old);
  if(!trade&&bosses[k])fx('rest');
  let reward=drops[k]+' ×1';
  if(!trade&&!d.boss)toast(reward+'　'+(d.cost?'−'+d.cost:'無傷')+(d.heal?'　+'+d.heal:'')+'　'+combatFindings(d));
  storeGame();lockUntil=performance.now()+160;
  if(seal||trade||farDrops.has(k)||k==='Y'||['beast','wyrm','warden','mimic','gild','frost','moth'].includes(k)&&!prior.total[k]){
   let scene=({winter:'王的雙手終於鬆開。掌心的冰裡，封著一枚春天的花苞。',phoenix:'牠最後一次振翅。爐谷下起短短一陣金色的雨。',mother:'樹根收攏，露出了林地深處的一粒種子。',abyss:'潮聲退去。海面上的月亮，第一次圓了。',sleeper:'山脈長長地嘆了一口氣。石縫後透出一點日光。',hollow:'「已經早上了嗎？」他放下工具。樓梯盡頭，發條還在輕輕轉動。',b:'白鹿低下頭，鹿角化作一地粉白花瓣。',c:'最後一盞河燈緩緩駛向岸邊。',y:'大堂的燭火一盞接一盞熄滅。',mimic:'木箱吐出一把生鏽的鑰匙，悄悄合上了蓋子。',beast:'巨獸沉入月色，留下一片發亮的鱗。',wyrm:'餘燼落定，石堆裡卻還有一團跳動的火。',warden:'最後一面旗幟垂了下來。',keeper:trade?'牠抱著凝膠滾了兩圈，從尾巴裡摸出一塊炭交給你。':''})[k]||'';
   let text=(scene?'<p>'+scene+'</p>':'')+'<p class="end">'+(seal?seal+'　·　':'')+reward+'</p>';
   if(!trade)text+='<p class="small">'+combatFindings(d)+'</p>';
   if(learned.length&&menus().forge)text+='<p>學會鍛造　'+learned.join('、')+'</p>';
   if(seal&&s.marks.length===3)text+='<p>三印齊聚。王城衛士將為你讓路。</p>';
   const plan=knownPlans().find(p=>patterns[p].cost[k]&&recipeReady(p))||knownPlans().find(p=>patterns[p].cost[k]);
   openDialog(here(),trade?'狸的回禮':seal||'取得素材',text,[['繼續探索',closeDialog],...(menus().forge?[[canForge()?'查看鍛造':'查看配方',()=>forgeUI('forge',plan)]]:[])])
  }
 };
 if(intercept){
  d.intercept=true;d.interceptName=tactics[o.tactic][0];
  return engage()
 }
 if(d.pass&&!review&&!clicked){settle('pass');return}
 if(!review&&!clicked&&!confirmAll&&canFinishQuickly(d)){settle('quick');return}
 const specialText=neutral?'牠捧著一顆還熱的炭球，眼睛直盯著你的行囊。':mimic?'寶箱忽然咧開嘴。':'';
 let msg=(specialText?paras(specialText):'')+fieldCard(d);
 if(getHaul().victories[k])msg+='<p class="small">戰利品　'+drops[k]+' ×1</p>';
 let opts=[];
 if(d.pass)opts.push(['和平借道',()=>settle('pass')]);
 if(neutral){
  opts.push(['與牠交談',()=>openDialog('巡爐狸','尾巴裡的火種','<p>「拿一顆凝膠核心來，我就把炭給你。公道吧？」</p><p>牠說，礦山那頭蜥蜴吞過一整座熔爐。</p>',[['回到狸身旁',()=>fight(k,x,y,true,true)]])]);
  if(getHaul().free[1]>0)opts.push(['用凝膠 ×1 交換',()=>settle('trade')])
 }
 opts.push(['迎戰',engage]);
 if(canFinishQuickly(d))opts.unshift(['無傷速決',()=>settle('quick')]);
 opts.push(['圖鑑',()=>forgeUI('book',o.species,'',null,{k,x,y})]);
 if(s.crafted.length)opts.push(['調整裝備',()=>forgeUI('gear',null,'',null,{k,x,y})]);
 opts.push(['先離開',()=>{mark();closeDialog();storeGame()}]);
 openDialog(mimic?'箱裡的怪物':d.pass?'借道或交戰':'荒野遭遇',d.name,msg,opts);paintIcons($('copy'))
}
function remember(id,title,body){
 if(!s.read[id]){s.read[id]=[here(),title,body];dirty=true}
}
function speak(o){
 const body=s.phase&&o.pastStory?o.pastStory:o.story;
 remember(o.id+(s.phase&&o.pastStory?'past':''),o.name,body);
 if(o.k==='m'){collect(o.x,o.y);place(o.x,o.y)}
 if(o.blueprint)toast('新配方　'+patterns[o.blueprint].name);
 storeGame();fx('page');
 openDialog(here(),o.name,paras(body)+(o.blueprint?'<p class="end">學會鍛造　'+patterns[o.blueprint].name+'</p>':''),[...mailChoice(o),['闔上手札',closeDialog]])
}
function portal(o){
 const concealed=hiddenDoor(o);
 checkpoint();atWharfDoor(o);
 if(o.style==='ivy'){s.taken['path'+o.id]=1;s.discoveries[o.id]=1}
 if(o.to[0]===tower.id){
  (s.towerWays??={})[s.room]=s.phase;
  s.towerFrom=s.room
 }
 const layer=o.r===tower.id?s.towerWays?.[o.to[0]]:undefined;
 moveWorld(...o.to,layer??o.mode??s.phase);
 if(concealed){sceneryEvent('door',s.x,s.y);fx('ivy')}
}
function reflect(o){
 if(s.phase||s.dark[o.lamp]){
  checkpoint();let next=1-s.phase;
  // The tile directly south of each glass is kept open on both sides.
  moveWorld(s.room,o.x,o.y+1,next,next?'有一片花瓣，從鏡子裡飄了出來。':'風又涼了下來。');flash(s.x,s.y,'#89faff');fx('mirror');sceneryEvent('mirror',s.x,s.y);
  remember('glass','在倒影裡','火光一消失，鏡子背後的她就向我伸出了手。手心裡全是粉筆灰。');reveal();update();storeGame()
 }else{
  remember('glass'+o.id,'鏡裡的風景',o.vision);
  openDialog(here(),'落地鏡',paras(o.vision),[['移開視線',closeDialog]])
 }
}
function well(){
 if(s.x===63&&s.y===63){
  checkpoint();remember('well','井壁上的梯子','井背後的石頭有腳踩過的痕跡。這裡藏著通往地下的梯子。');
  moveWorld(deep.id,33,6,1,'鞋底碰到了鐵梯。');return
 }
 openDialog(here(),'井裡的星空','<p>井水裡有一扇亮著的窗。你向前探身，指尖碰到對面石壁上的鐵環。</p>',[['退開',closeDialog]])
}
function interact(x,y,clicked=false,queued=false){
 if(modal||!playing||!inside(x,y))return;
 if(typeof dismissRide==='function'&&dismissRide())return;
 let dx=x-s.x,dy=y-s.y;
 if(Math.abs(dx)+Math.abs(dy)>1){stopWalk();return}
 let dir=Object.keys(dirs).find(k=>dirs[k][0]===dx&&dirs[k][1]===dy);
 if(dir)s.face=dir;
 const k=tile(x,y),o=objectAt(x,y);
 target=null;
 if((s.hunt||seams.has(keyAt(x,y)))&&perilAt(x,y,performance.now(),queued))return;
 if(o&&s.spared[o.id]&&(!clicked||autoPath.length)){place(x,y);return}
 if(walkable(k)||k==='stag'){place(x,y);return}
 if(k==='i'||k==='v'){
  if(!s.taken['path'+keyAt(x,y)]){
   s.taken['path'+keyAt(x,y)]=1;
   const id=k==='i'?'vine':'tide';fx(k==='i'?'ivy':'tide');sceneryEvent(k==='i'?'ivy':'tide',x,y);
   if(!s.read[id]){
    const words=k==='i'?['穿堂風','有些藤蔓後面是空的。它們的葉尖總是向外飄。']:['花下的路','白色花瓣沿著水下的石路飄浮。試著踩進花瓣之間。'];
    remember(id,...words)
   }
  }
  place(x,y);return
 }
 if(trailPickup(k)){pickup(k,x,y);return}
 stopWalk();target=[x,y];update();
 if(enemies[k]){fight(k,x,y,clicked);return}
 if(k==='r'){pickup(k,x,y);return}
 if(['witness','girl','host','priest'].includes(k)){visitPerson(o);return}
 if(k==='silver')return throughWater(o);
 if(k==='underbell')return answerBelow();
 if(k==='draft')return enterDraft(o);
 if(k==='clapper'&&letterFor(o))return openDialog(here(),o.name,paras('鐘架旁邊沒有人。'),[...mailChoice(o),['敲鐘',()=>{closeDialog();resonate(o)}],['離開',closeDialog]]);
 if(k==='clapper')return resonate(o);
 if(worksAction(o)||uplandAction(o)||northInteract(o))return;
 if(k==='watchLamp')return changeWatchLamp(o);
 if(k==='basket')return basketRide(o);
 if(k==='car')return cableRide(o);
 if(k==='boat')return takeFerry(o);
 if(k==='pool'||k==='picture')return glimpse(o);
 if(o?.story){speak(o);return}
 switch(k){
  case 'hem':return liftHem(o);
  case 'mill':return touchMill();
  case 'portal':
   if(o.to[0]===tower.id&&!clicked){flash(x,y,gold);return}
   return portal(o);
  case 'smith':case 'kiln':return smithWelcome(o);
  case 'crack':case 'seal':return breach(o);
  case 'camp':
   atlas.mapped=true;
   s.lit[o.id]=1;restAt(o);update();storeGame();return mapDialog();
  case 'furrow':return sow();
  case 'valve':case 'lamp':{
   checkpoint();s.dark[o.id]=!s.dark[o.id];reveal();fx(k==='valve'?'tide':'click');flash(x,y,'#9cecff');update();storeGame();
   return
  }
  case 'mirror':return reflect(o);
  case 'well':return well();
  case 'beacon':
   if(s.beacon)return turnBeacon(x,y);
   checkpoint();s.beacon=true;remember('light','一盞留給孩子的燈','光束掃過海面時，遠處閃了兩次。有人正從村口向我招手。');
   flash(x,y);storeGame();return openDialog('岬角孤燈','回信',paras(s.read.light[2]),[['守望片刻',closeDialog]]);
  case 'g':return openGate(o);
  case 'altar':return offerAltar(o);
  case 'B':return;
  case '=':toast('水有點深，站不穩。');return;
  case 'hearth':toast('灰燼裡還有火星。');return;
  case 'bed':toast('枕頭下壓著一片乾花。');return;
  case 'shelf':toast('書脊上的年份都被刮掉了。');return;
  case 'tomb':return listenAtGrave(x,y);
 }
}
const besideBell=()=>playing&&!modal&&!ghost&&s.room===tower.id&&Math.abs(s.x-12)+Math.abs(s.y-6)===1;
let bellPull=null;
function pullBell(input,t){
 if(!besideBell())return false;
 stopWalk();bellPull={input,t};return true
}
function releaseBell(input){
 if(input==null||bellPull?.input===input)bellPull=null
}
function ringProgress(t){
 if(!bellPull||!besideBell())return 0;
 return Math.min(1,Math.max(0,(t-bellPull.t)/860))
}
function tendBell(t){
 if(!besideBell()){bellPull=null;return}
 if(ringProgress(t)>=1){
  bellPull=null;fx('bell');atBell()
 }
}
function investigate(){
 const [dx,dy]=dirs[s.face],positions=[[s.x+dx,s.y+dy],[s.x,s.y],...neighbors(s.x,s.y)];
 const found=positions.find(([x,y])=>inside(x,y)&&(focusInfo(x,y)||objectAt(x,y)?.style==='seam')&&!walkable(tile(x,y)));
 if(found)interact(...found,true);else if(['hearth','bed','tomb','shelf'].includes(tile(s.x+dx,s.y+dy)))interact(s.x+dx,s.y+dy,true);
 else toast('靠近一格再調查')
}
