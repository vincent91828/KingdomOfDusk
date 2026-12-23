// Keep the village crossroads and both original northern approaches intact.
// The climbs are independent rooms, with a clear landing beside every door.
const downs=region('風車丘陵',45,24,1);
const birches=region('白樺林',43,36,0);
const lodge=region('獵人的小屋',23,19,1);
const cleft=region('斷劍峽谷',41,31,4);
const icewalk=region('倒懸王道',31,23,9);
const royalGuard=idAt(ridge.id,19,9);
const crownOpen=()=>s.taken[royalGuard]||s.discoveries.northSeal;
function newTrail(a,x,y,b,u,v,style='trail',name=b.title){
 rect(a,x,y,1,1,'+');
 return door(a,x,y,style,b,u,v,{name,trailDoor:true})
}
function trailFoes(r,...sites){
 for(const [x,y,id] of sites){
  const o=guard(r,x,y,bestiary[id].family);
  habitat(r,id,x,y);registerFoe(o)
 }
}
{
 const r=downs;
 r.axis={x:6,y:14,start:8,slope:.4,bearing:'北'};
 rect(r,4,11,12,4,'.');rect(r,7,10,5,1,'.');
 rect(r,16,12,2,3,'.');rect(r,18,12,6,3,'.');
 rect(r,21,7,3,6,'.');rect(r,24,7,14,3,'.');
 rect(r,34,10,5,2,'.');rect(r,32,6,4,1,'.');
 // The well-worn route curves uphill around the deep cut. When the
 // mill starts up, a second, lower path unfolds to the picnic ledge.
 path(r,'+',0,[6,14,6,13,22,13,22,8,36,8,36,10]);
 rect(r,26,12,4,3,'.');rect(r,28,11,3,2,'.');
 rect(r,12,10,3,2,'H');rect(r,12,12,3,1,'H');
 newTrail(L,58,54,r,6,13,'sails');
 newTrail(r,6,14,L,59,54,'sails','暮溪村北郊');
 newTrail(r,37,10,birches,6,28,'birch');
 named(r,13,13,6,3,'磨坊坡','風正吹向河對岸。風輪下吊著三塊厚木板。');
 named(r,28,13,3,1.8,'野餐臺','溪水和村裡的屋頂都小得能放進口袋。');
 places[r.title]='從這裡能看見小鹿旅店的煙囪，屋頂補過的地方換了新瓦。';
 put(r,13,12,'brake',{name:'風車的手煞'});
 tale(r,10,10,'sign','一袋蕎麥','今天的麵粉還沒磨。拔起紅色的木栓，風車就會把送餐的小橋也捲上來。',{pastStory:'孩子把第一張烙餅捲成了筒，說用它就看得見全村的人。'});
 scatter(r,'bloom',[5,12,8,14,11,14,17,12,20,14,25,7,28,14,33,6,36,11]);
 put(r,16,14,'a');put(r,27,13,'cache',{name:'兩人份的烙餅',text:'一大一小兩張餅，夾著帶酸味的野果。生命上限與生命 +15',hp:15});
 put(r,30,11,'cache',{name:'麵粉袋底的鐵扣',text:'咬了一口才知道是金屬。防禦 +1',def:1});
 put(r,35,6,'k');supply(r,23,12,45);
 trailFoes(r,[9,11,'1'],[18,13,'1'],[26,7,'moss'],[30,8,'2'],[34,6,'regent']);
}
{
 const r=birches;
 r.axis={x:6,y:28,start:16,slope:.38,bearing:'北'};
 oval(r,8,27,5,4,'.');oval(r,18,26,5,4,'.');
 trail(r,[8,28,18,28,18,22,18,16,29,16,29,10,36,10,36,6]);
 // Two distinct ways around the central hunt. Close white trunks and
 // parted fern tips signal the otherwise unmarked path to the lodge.
 trail(r,[8,27,8,16,12,16]);path(r,'+',0,[12,16,18,16]);
 oval(r,9,15,5,4,'.');rect(r,8,11,3,3,'.');
 path(r,'i',0,[9,10,9,9]);oval(r,10,6,5,3,'.');
 rect(r,8,7,4,2,'.');rect(r,9,8,1,1,'+');
 structure(r,10,6,'cabin',3,2);
 path(r,'+',0,[9,12,9,15,8,15,8,16]);
 rect(r,13,4,6,1,'i');rect(r,19,4,3,3,'.');
 oval(r,28,26,5,5,'.');path(r,'+',0,[18,26,28,26,28,20,34,20,34,10]);
 rect(r,23,22,3,3,'~',6);rect(r,32,12,5,4,'.');oval(r,36,7,4,3,'.');
 oval(r,21,16,4,3,'.');rect(r,6,19,4,2,'~',6);rect(r,8,19,1,2,'-');
 path(r,'.',0,[21,13,21,7,28,7,28,10]);oval(r,22,9,3,2,'.');
 newTrail(r,5,28,downs,36,10,'sails');
 newTrail(r,36,5,cleft,7,23,'sword');
 newTrail(r,10,6,lodge,11,13,'door');
 named(r,9,6,6,4,'獵屋前庭','草叢裡有兩排耳朵，一排在左，一排在右。');
 named(r,9,16,5,5,'兔徑','一對一對的小腳印往北鑽進了蕨叢。');
 named(r,27,26,6,5,'鹽沼','獵人曾在這裡給野鹿撒鹽。');
 places[r.title]='有些樹繫著橙色的布，有些樹的皮被小小的門牙啃得發亮。';
 fire(r,16,27,'樺林南口');
 put(r,17,23,'clapper',{name:'獵犬的銅鈴'});
 tale(r,10,26,'sign','鹿皮路標','橙布往斷劍橋。獵人回家走西邊，怕狗兒跟來，總拿蕨草掩住腳印。',{pastStory:'白兔不認得回家的路。爸爸說，牠只要記得在哪裡吃過蘋果就好。'});
 tale(r,32,13,'grave','獵犬的木牌','「雪還沒停。再睡一會兒。」');
 scatter(r,'bloom',[7,26,7,17,8,11,10,11,12,4,11,7,15,25,21,24,22,10,24,7,34,8,37,9,30,28]);
 put(r,5,15,'cache',{name:'半籃蘋果',text:'每一顆都缺了小小的兩口。生命上限與生命 +10',hp:10});
 put(r,20,5,'d');put(r,23,8,'cache',{name:'沉甸甸的箭袋',text:'獵人還留了兩支鐵箭。攻擊 +2',atk:2});
 put(r,25,28,'p');put(r,30,24,'k');put(r,38,6,'a');
 trailFoes(r,[8,22,'2'],[13,16,'moss'],[18,20,'howler'],[20,14,'thorncap'],[21,10,'duelist'],
  [24,16,'4'],[29,13,'sickle'],[28,25,'3'],[30,25,'prism'],[34,17,'logcap'],[37,8,'1']);
}
{
 const r=lodge;
 rect(r,6,5,11,9,'.');rect(r,6,5,11,1,'w');
 path(r,'+',0,[11,13,11,7]);
 newTrail(r,11,14,birches,10,7,'out','獵屋前庭');
 put(r,7,6,'hearth');put(r,15,6,'bed');put(r,16,6,'bed');
 put(r,8,9,'table');put(r,8,10,'stool');put(r,9,9,'supper');
 tale(r,7,8,'sign','壁爐上的字條','傍晚回來，靴底乾的睡床，濕的睡地板。\n\n最小的一雙，怎麼又去瀑布後面踩水了？',{pastStory:'爸，我把地毯鋪回去了。可是兩排濕腳印怎麼擦也擦不掉。'});
 tale(r,15,10,'m','油紙包著的信','樓梯下去就能到瀑布背面。從那裡往東走到頭，再往南。拉橋的絞盤留在雪那邊了。');
 lookingGlass(r,12,6,14,6,'玻璃上印著兩隻小手，屋裡的地毯卻捲了起來。');
 put(r,6,12,'cache',{name:'曬乾的磨刀石',text:'一面已經磨平。攻擊 +1',atk:1});
 put(r,15,12,'rug',{name:'沾濕的長毯'});
 places[r.title]='壁爐裡還有餘溫。靠牆一雙大靴子，一雙小靴子。'
}
{
 const r=cleft;
 r.axis={x:7,y:23,start:26,slope:.36,bearing:'北'};
 // West bridgehead, old ascent and switchbacks, crossing behind the falls.
 rect(r,5,20,6,5,'.');rect(r,8,15,3,6,'.');
 rect(r,10,14,6,4,'.');rect(r,15,15,2,2,'-');
 rect(r,6,10,4,6,'.');rect(r,6,9,8,3,'.');rect(r,11,5,3,5,'.');
 rect(r,9,4,7,3,'.');rect(r,16,5,7,2,'-');rect(r,23,4,7,4,'.');
 rect(r,27,8,7,3,'.');rect(r,31,10,3,5,'.');rect(r,25,12,7,3,'.');
 rect(r,23,14,6,4,'.');rect(r,21,15,3,2,'-');
 rect(r,25,18,2,5,'-');rect(r,25,22,11,3,'.');
 path(r,'+',0,[7,23,9,23,9,16,14,16]);path(r,'+',0,[8,16,8,10,12,10,12,5,15,5]);
 path(r,'+',0,[23,5,28,5,28,9,32,9,32,13,26,13,26,16,23,16]);
 path(r,'+',0,[26,22,26,23,35,23]);
 // A blade projects over the water below the western climb.
 rect(r,4,12,3,1,'-');rect(r,13,10,3,1,'-');
 rect(r,3,11,2,3,'.');rect(r,14,9,2,3,'.');
 newTrail(r,7,24,birches,36,6,'birch');
 newTrail(r,35,23,highPass,48,16,'mountain','雪線驛站');
 newTrail(highPass,48,17,r,34,23,'sword');
 put(r,10,4,'burrow',{name:'獵屋地窖'});
 named(r,18,16,9,3,'斷劍橋','繩子繃得筆直，另一端通向雪地裡的黃銅齒輪。');
 named(r,18,5,10,3,'白練瀑布','水幕後有一條棧道。往下看，溪裡還掛著斷橋的影子。');
 named(r,29,23,7,3,'候雪臺','鞋印漸漸變深，前方的路已經白了。');
 places[r.title]='劍折在水裡，露出半截纏了紅繩的劍柄。';
 fire(r,6,21,'斷劍西營');put(r,22,15,'winch',{name:'吊橋絞盤'});
 tale(r,14,14,'sign','沒送到的木料','「橋板沒掉，攏在底下。往北繞過瀑布，到對岸搖起來就好。」',{pastStory:'「修橋那天，妳站在對岸等我。別把手伸進齒輪裡。」'});
 tale(r,24,7,'grave','北境最後一把劍','將軍把長劍擱在溪上，讓最後一個孩子爬了過來。');
 put(r,4,11,'k');put(r,15,10,'cache',{name:'斷劍的黃銅護手',text:'護手擋下過兩枝箭。防禦 +2',def:2});
 put(r,12,4,'p');put(r,30,8,'d');put(r,23,17,'a');supply(r,28,24,90);
 put(r,32,14,'cache',{name:'摺斷的戟尖',text:'刃口上還有一層霜。',part:'rime'});
 trailFoes(r,[10,20,'2'],[5,12,'bellguard'],[14,10,'quarry'],[18,6,'sickle'],[27,6,'oath'],
  [31,11,'prism'],[32,13,'halberd'],[25,20,'howler'],[33,22,'1']);
}
{
 const r=icewalk;
 rect(r,4,7,6,6,'.');rect(r,10,9,11,1,'-');rect(r,21,7,6,6,'.');
 rect(r,7,13,1,4,'-');rect(r,23,13,1,4,'-');rect(r,7,16,17,2,'-');
 rect(r,13,14,5,5,'.');rect(r,14,11,3,4,'-');
 rect(r,14,10,3,1,'-');
 path(r,'+',0,[4,10,7,10,7,9,9,9]);path(r,'+',0,[21,9,23,9,23,10,26,10]);
 newTrail(priory,21,7,r,5,10,'ice');
 newTrail(r,4,10,priory,20,7,'mountain','極北觀測所');
 newTrail(ridge,14,7,r,25,10,'ice');
 newTrail(r,26,10,ridge,15,7,'ice','冰封王座背面');
 put(r,24,10,'sealIce',{name:'雙孔王印'});
 rect(r,24,7,1,3,'w');rect(r,24,11,1,2,'w');
 tale(r,6,7,'grave','王的過路錢','「往王座背面送花的人，留下兩把鑰匙。若我不在，就把門敞著。」');
 treasure(r,15,14,'floe','浮冰耳墜',0,0,0,'受先攻時，第一擊傷害減半');
 put(r,17,17,'d');put(r,22,7,'p');
 trailFoes(r,[15,9,'citadel'],[13,16,'prism'],[15,15,'choir'],[17,18,'glacier']);
 places[r.title]='腳下的冰封住了城裡最後一場雪。王座的背面有兩個空著的鎖眼。'
}
const highlandObjects=new Set(['brake','rug','burrow','winch','sealIce']);
function uplandGround(r,x,y){
 if(r===downs&&y===13&&x>=24&&x<=25&&s.discoveries.sails)return '-';
 if(r===cleft&&y===16&&x>=17&&x<=20&&s.discoveries.span)return '-'
}
function uplandFocus(o){
 switch(o.k){
  case 'brake':return [s.discoveries.sails?'送餐的小橋':'拔起風車木栓',''];
  case 'winch':return [s.discoveries.span?'斷劍橋':'拉起斷劍橋',''];
  case 'rug':return [s.discoveries.cellar||s.phase?'瀑布後的棧道':o.name,''];
  default:return [o.name,'']
 }
}
function wakeRoad(key,o,title,story,sound){
 if(s.discoveries[key])return;
 checkpoint();s.discoveries[key]=1;remember(key,title,story);stopWalk();target=null;
 reveal();flash(o.x,o.y,'#ffe198');sceneryEvent(key,o.x,o.y);fx(sound);update();storeGame()
}
function throughCellar(o){
 checkpoint();
 const down=o.k==='rug';
 s.discoveries.cellar=1;
 remember('cellar','一雙濕靴子','掀開獵屋東南角的地毯，梯子一直伸到白練瀑布後面。');
 if(down)moveWorld(cleft.id,10,5,s.phase);
 else moveWorld(lodge.id,14,12,s.phase);
 fx('ivy')
}
function unlockCrown(o){
 const price=2;
 openDialog('倒懸王道','雙孔王印',paras('門縫裡看得見霜王的背影。兩把鑰匙會永遠留在鎖裡。擊敗霜王，冰門也會自行消融。')+
  '<p class="end">黃銅鑰匙　'+s.keys+' ／ '+price+'</p>',[
   ...(s.keys>=price?[['嵌入兩把鑰匙',()=>{
    if(!modal||crownOpen()||s.keys<price||objectAt(o.x,o.y)!==o||Math.abs(s.x-o.x)+Math.abs(s.y-o.y)!==1)return;
    closeDialog();checkpoint();s.keys-=price;s.discoveries.northSeal=1;
    remember('northSeal','沒見過的背影','兩柄鑰匙留在王印裡。我從觀測所走到了王座背後。霜王還在，鐵冠也還在他頭上。');
    reveal();flash(o.x,o.y,'#dbfcff');sceneryEvent('gate',o.x,o.y);fx('wall');update();storeGame()
   }]]:[]),['先離開',closeDialog]
  ],{explicit:true})
}
function uplandAction(o){
 switch(o?.k){
  case 'brake':if(!s.discoveries.sails)wakeRoad('sails',o,'風做的早餐','風輪轉起來，坡下升起通往野餐臺的木橋。','mill');
   else{flash(o.x,o.y);fx('mill')}break;
  case 'rug':case 'burrow':throughCellar(o);break;
  case 'winch':if(!s.discoveries.span)wakeRoad('span',o,'一座橋的兩端','雪線那端的齒輪終於咬住鐵索。從前要繞過整座瀑布的路，今天只要跨過四塊板。','wall');
   else{flash(o.x,o.y);fx('click')}break;
  case 'sealIce':unlockCrown(o);break;
  default:return false
 }
 return true
}
