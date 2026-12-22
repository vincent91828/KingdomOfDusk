// The light path is traced from the room's geometry. A window stores the
// light it has received, so the two sides can be solved in either order.
const priory=region('雲上修道院',29,36,9);
const winterCopy=region('世界盡頭',29,23,3);
const sunPorts=new Map(),brassMirrors=new Map();
const sunMouth=put(priory,6,28,'sunMouth',{name:'西窗'});
{
 const r=priory;
 rect(r,6,20,17,11,'.');rect(r,6,20,17,1,'w');
 rect(r,14,15,1,7,'-');rect(r,13,18,3,1,'-');
 path(r,'+',0,[14,20,14,31],12);rect(r,7,24,15,1,'+',12);
 rect(r,8,6,13,10,'.',12);
 rect(r,9,6,11,4,'+',12);rect(r,14,12,1,4,'+',12);
 rect(r,12,4,5,2,'-',9);
 // A narrow lower vestibule keeps a clear return square on both sides.
 door(highPass,24,8,'mountain',r,14,30,{name:'雲上修道院'});
 door(r,14,31,'mountain',highPass,24,9,{name:'折風階'});
 fire(r,11,29,'修道院迴廊');
 for(const [x,y,bit] of [[14,28,1],[14,24,2],[8,24,4],[20,24,8]]){
  const o=put(r,x,y,'sunMirror',{bit,name:'能轉動的銅鏡'});
  brassMirrors.set(o.id,o)
 }
 for(const [x,bit] of [[8,1],[20,2]]){
  const o=put(r,x,20,'sunPort',{bit,name:bit===1?'西側花窗':'東側花窗'});
  sunPorts.set(o.id,o)
 }
 put(r,14,20,'irisGate',{name:'合攏的日輪'});
 for(const x of [10,12,16,18]){
  put(r,x,22,'pew');put(r,x,26,'pew')
 }
 for(const x of [7,21])for(const y of [21,25,29])put(r,x,y,'!');
 tale(r,16,30,'sign','擦鏡人的值日表','西窗，擦過了。四面銅鏡，擦過了。\n\n兩邊的花窗得各曬一次太陽，屋頂才肯打開。',{pastStory:'小的那個踩著椅子轉了四面鏡子，把半座山的星星都放進來了。'});
 tale(r,12,21,'m','折成三角的紙','「別擔心，這種玻璃會把光留住。先照左邊也行。」');
 put(r,6,22,'cache',{name:'廢棄的音管',text:'銀管裡倒出一顆仍在輕顫的結晶。',part:'7'});
 put(r,22,27,'k');
 named(r,14,10,9,7.4,'極北觀測所','一架長得能碰著星星的望遠鏡，鏡口朝著山腳下。');
 put(r,14,9,'northGlass',{name:'望鄉鏡'});
 tale(r,12,12,'sign','觀測簿的最後兩行','山下有兩座暮溪村。每天早晨，其中一座的炊煙會從雲裡落下來，鑽回煙囪。',{pastStory:'昨晚輪到小女孩值班。觀測簿上畫了兩座村子，一座有她，一座有你。'});
 tale(r,14,4,'picture','極光下的盡頭','路到這裡就沒了。透過鏡片，卻還能看見兩條回家的路。',{vista:'twoHomes',pastStory:'山下傳來兩遍一模一樣的鐘聲。'});
 lookingGlass(r,18,8,19,8,'兩道弧光在玻璃裡交疊，一道正在下雪，另一道正在開花。');
 // Side rooms pay for a detour, but no guard occupies a puzzle square.
 for(const [x,y,id] of [[9,11,'choir'],[19,12,'citadel']]){
  const o=guard(r,x,y,bestiary[id].family);
  habitat(r,id,x,y);registerFoe(o)
 }
 rect(r,6,11,3,1,'-');rect(r,8,11,1,1,'.');rect(r,8,10,1,1,'#');rect(r,8,12,1,1,'#');
 rect(r,20,12,3,1,'-');rect(r,20,11,1,1,'#');rect(r,20,13,1,1,'#');
 put(r,6,11,'cache',{name:'唱詩班的白手套',text:'十三雙白手套，只有最小的那雙補過指尖。攻擊 +2',atk:2});
 put(r,22,12,'cache',{name:'天球儀的配重',text:'拆下一塊刻著故鄉名字的隕鐵。防禦 +2，生命上限與目前生命 +20',def:2,hp:20})
}
const homeLens=put(L,63,56,'northReturn',{name:'嵌在石頭裡的銅盤'});
const windowsLit=()=>s.sunPorts===3;
const mirrorSlash=o=>!!((s.facets??4)&o.bit);
function sunPath(){
 let x=sunMouth.x,y=sunMouth.y,dx=1,dy=0;
 const steps=[],seen=new Set();
 while(within(priory,x+dx,y+dy)){
  const a=x+dx,b=y+dy,id=idAt(priory.id,a,b),tag=id+','+dx+','+dy;
  if(seen.has(tag))break;
  seen.add(tag);steps.push([x,y,a,b]);
  if(sunPorts.has(id))return {steps,receiver:sunPorts.get(id)};
  if(['#','w'].includes(priory.grid[b][a])||a===14&&(b===31||b===20))break;
  x=a;y=b;
  const mirror=brassMirrors.get(id);
  if(mirror)[dx,dy]=mirrorSlash(mirror)?[-dy,-dx]:[dy,dx]
 }
 return {steps}
}
function turnFacet(o){
 checkpoint();
 s.facets=(s.facets??4)^o.bit;
 const port=sunPath().receiver;
 if(port&&!(s.sunPorts&port.bit)){
  s.sunPorts=(s.sunPorts||0)|port.bit;
  flash(port.x,port.y,'#ffe77b');fx('copper');
  if(windowsLit()){
   remember('sunwheel','留住日光的花窗','西窗送來的同一束光，先後照亮了兩塊玻璃。石門展開，露出通往觀測所的狹橋。');
   sceneryEvent('door',14,20)
  }
 }else{flash(o.x,o.y,'#abeaff');fx('click')}
 reveal();update();storeGame()
}
function lookNorth(){
 const title='兩座暮溪村';
 const view='<canvas id="distance" width="400" height="180" role="img" aria-label="兩座村莊，左邊炊煙上升，右邊炊煙落進煙囪"></canvas>';
 openDialog('極北觀測所',title,view,[['望向左岸',()=>throughNorth('home')],['望向右岸',()=>throughNorth('copy')],['移開視線',closeDialog]]);
 attachView('twoHomes')
}
function throughNorth(dest){
 closeDialog();checkpoint();
 if(dest==='home'){
  s.discoveries.pole=1;
  remember('pole','一條直通山頂的路','鏡筒那頭，暮溪村的炊煙正往上飄。腳一落地，我就站在村中落地鏡西北方的銅盤前。');
  moveWorld(0,63,57,s.phase)
 }else if(dest==='copy'){
  if(!s.discoveries.farbank){
   s.discoveries.farbank=1;
   remember('farbank','炊煙向下的村子','我選了另一邊。井繩懸向天上，門上的數字全是反的。遠處有人跟我同時落腳。')
  }
  moveWorld(winterCopy.id,8,15,s.phase)
 }else moveWorld(priory.id,14,10,s.phase);
 sceneryEvent('mirror',s.x,s.y);fx('mirror')
}
function northInteract(o){
 switch(o?.k){
  case 'sunMirror':turnFacet(o);break;
  case 'sunMouth':flash(o.x,o.y,'#ffd68a');fx('click');break;
  case 'sunPort':case 'irisGate':flash(o.x,o.y,s.sunPorts&o.bit?'#ffdfa3':'#8cccff');fx('click');break;
  case 'northGlass':lookNorth();break;
  case 'northReturn':
   if(s.discoveries.pole)throughNorth('peak');
   else openDialog('暮溪村',homeLens.name,paras('銅盤正中間有個小孔。往裡看，明明是夏天，睫毛卻沾上了雪。'),[['起身',closeDialog]]);
   break;
  default:return false
 }
 return true
}
function northFocus(o){
 if(o.k==='sunPort')return [o.name,s.sunPorts&o.bit?'花瓣裡留著一束光。':'玻璃裡是空的。'];
 if(o.k==='irisGate')return [o.name,'日輪的兩側各缺半朵花。'];
 if(o.k==='northReturn')return [s.discoveries.pole?'極北觀測所':homeLens.name,''];
 return [o.name,'']
}
// A familiar village seen through the wrong end of the telescope. The
// returning footsteps are scenery, not a second traveler in the ledger.
{
 const r=winterCopy;
 oval(r,14,11,9,6,'.',3);rect(r,8,6,13,10,'.',3);
 path(r,'+',0,[7,11,21,11,21,12]);path(r,'+',0,[14,6,14,16,8,16,8,14]);
 rect(r,8,14,1,2,'+');rect(r,11,13,2,2,'~',6);
 structure(r,18,8,'house',3,2);
 tale(r,18,8,'sign','鹿小','牌子掛反了。屋裡的腳步聲從門縫裡走出去，再走回我腳下。');
 tale(r,10,8,'grave','倒過來的生辰','「等妳八歲，就帶妳去看下雪的地方。」',{pastStory:'「等雪停了，我去找妳。」'});
 tale(r,8,12,'sign','半張地圖','兩條一模一樣的路，在村子正中間交會。紙背畫著一只沒有聲音的鈴。');
 scatter(r,'bloom',[9,9,10,10,15,13,19,11,17,9,18,14]);
 door(r,8,16,'mountain',priory,14,10,{name:'極北觀測所'});
 treasure(r,14,10,'felt','裹絨小鈴',0,0,0,'拾取時不再驚動遠方的守衛');
 places[r.title]='腳印從另一頭接過來，剛好有一雙鞋的空隙。'
}
function meetReflection(x,y){
 if(s.room!==winterCopy.id||x!==14||y!==11||s.discoveries.twin)return;
 checkpoint();s.discoveries.twin=1;
 remember('twin','只剩下一雙鞋','走到村子正中間，那個人也剛好走到。兩串腳印合成了一串，雪地上留著一只裹著絨布的小鈴。');
 flash(14,10,'#fff2b3');fx('copper')
}
