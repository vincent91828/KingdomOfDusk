// The court occupies uncharted sea in the original overworld. All three
// entrances have safe dry land on the far bank, including on an old save.
named(L,19,81,8,6,'沉鐘庭','從這裡抬頭，能看見村裡的屋頂。');
named(L,72,51,4,3,'風索隘口','雲縫裡的鐵索一路爬上雪山。');
const waterDoors=new Map();
function silverDoor(id,outside,bank,inside,landing,name){
 for(const [from,to,below] of [[outside,landing,false],[inside,bank,true]]){
  const [x,y]=from;
  if(L.grid[y][x]!=='~'||things.has(idAt(0,x,y)))throw Error('Mirror not over water '+id);
  const o=put(L,x,y,'silver',{link:id,below,to,name});
  waterDoors.set(o.id,o)
 }
}
silverDoor('pond',[66,62],[66,61],[26,83],[25,83],'倒映的屋簷');
silverDoor('cape',[29,81],[30,81],[13,83],[14,83],'倒映的燈塔');
silverDoor('keep',[62,21],[62,20],[14,79],[15,79],'倒映的王城');
const drownedBell=put(L,16,77,'underbell',{name:'水底的鐘'});
const waterPaths=new Set();
function glassRect(x,y,w,h){
 for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++){
  if(L.grid[j][i]!=='~'||things.has(idAt(0,i,j)))throw Error('Occupied court '+[i,j]);
  waterPaths.add(idAt(0,i,j))
 }
}
glassRect(20,83,6,1);glassRect(14,81,5,5);glassRect(15,79,3,1);glassRect(16,78,1,1);
const twins=[{key:'east',points:[[24,83],[20,83]],gap:[19,83]},{key:'north',points:[[16,84],[16,82]],gap:[16,80]}];
const gates=new Map(twins.map(t=>[idAt(0,...t.gap),t]));
const plates=new Map(twins.flatMap(t=>t.points.map(p=>[idAt(0,...p),t])));
const atCourt=(x=s.x,y=s.y)=>!s.room&&x>=13&&x<=26&&y>=77&&y<=85;
const beaconLit=()=>s.beacon&&!s.shuttered;
function silverOpen(o){
 if(o.link==='keep')return !!s.underbell;
 if(o.below||s.channels?.[o.link])return true;
 return o.link==='cape'?!beaconLit():!!s.dark[idAt(0,66,58)]
}
function onGlass(id){
 return waterPaths.has(id)||!!s.channels?.[gates.get(id)?.key]
}
function throughWater(o){
 checkpoint();
 const channels=s.channels??={};channels[o.link]=true;
 s.discoveries.mirrorSea=1;
 if(o.below)remember('seaReturn','沒有濕的鞋','我站在屋頂底下，看見自己從水面探出頭。');
 moveWorld(0,...o.to,s.phase);sceneryEvent('tide',s.x,s.y);fx('tide');flash(s.x,s.y,'#96ffed')
}
function turnBeacon(x,y){
 checkpoint();s.shuttered=!s.shuttered;
 fx(s.shuttered?'ivy':'click');flash(x,y,s.shuttered?'#88e6ff':'#ffcf76');
 reveal();update();storeGame()
}
// The oldest entry is the traveller's position four *moves* ago. Walking
// back over one's tracks counts. Hover, collision, saving and time do not.
function traceGlass(x,y){
 if(!atCourt(x,y)){delete s.wake;return}
 const trail=(s.wake||[]).slice(-3);
 trail.push([s.x,s.y]);const plate=plates.get(keyAt(x,y));
 const echo=trail.length===4?trail[0]:null;
 if(plate&&!s.channels?.[plate.key]){
  const [a,b]=plate.points,other=x===a[0]&&y===a[1]?b:a;
  if(echo&&echo[0]===other[0]&&echo[1]===other[1]){
   checkpoint();(s.channels??={})[plate.key]=true;
   flash(...plate.gap,'#b6ffed');sceneryEvent('tide',...plate.gap);fx('wall')
  }else fx('click')
 }
 s.wake=trail
}
function answerBelow(){
 if(!s.underbell){
  checkpoint();s.underbell=true;s.discoveries.below=1;
  remember('underbell','水底的鐘','我停下腳步。水下的孩子又走了四步，把手放在我的手裡。');
  toast('「這次，換你跟著我。」')
 }
 sceneryEvent('tide',16,77);flash(16,77,'#b2fff5');fx('copper');reveal();update();storeGame()
}
