'use strict';
const enemies={
'1':['露珠史萊姆',23,9,3,'','slime'],
'2':['夜翼蝠',29,12,4,'先攻','bat'],
'3':['毒傘精',52,16,6,'','shroom'],
'4':['白骨斥候',68,20,9,'','skull'],
'5':['赤盔衛兵',110,30,15,'','knight'],
'6':['岩心魔像',140,36,19,'','golem'],
'7':['幽魂',76,17,11,'穿甲','ghost'],
'8':['雙首獵犬',145,34,19,'連擊','dog'],
'9':['黑騎士',180,44,22,'先攻','black'],
b:['白鹿之靈',168,38,18,'先攻','deer','白鹿印'],
c:['沉湖的歌者',248,49,24,'','siren','潮汐印'],
y:['燼火主教',275,51,25,'','bishop','餘燼印'],
Y:['王城鐘衛',230,47,23,'連擊','king']
};
const relics={
fang:['琥珀獠牙','每次擊敗敵人回復 6 HP',0,0,0,'tooth'],
sabre:['獵人的短劍','攻擊 +3',3,0,0,'sword'],
mail:['秘銀鎖甲','防禦 +3',0,3,0,'armor'],
pick:['隕鐵戰鎚','攻擊 +3',3,0,0,'hammer'],
bow:['鹿角長弓','攻擊 +4',4,0,0,'bow'],
soul:['森靈護符','生命上限 +65，回復 65 HP',0,0,65,'heart'],
rapier:['銀薔薇之劍','攻擊 +5',5,0,0,'sword'],
shield:['王家鳶盾','防禦 +4',0,4,0,'shield'],
boots:['渡水靴','可踏過淺灘，防禦 +1',0,1,0,'boots'],
lantern:['引魂燈','照亮更遠的洞穴，幽魂會為你讓路',0,0,0,'lantern'],
feather:['風羽披肩','每場戰鬥免受第一擊',0,0,0,'feather'],
glass:['冰晶耳墜','防禦 +3，攻擊 +2',2,3,0,'crystal'],
crown:['暮火之冠','攻擊 +5，防禦 +3',5,3,0,'crown'],
heart:['不熄的心','生命上限 +80，回復 80 HP',0,0,80,'heart']
};
const items={a:['緋色晶石','攻擊 +1'],d:['蒼藍晶石','防禦 +1'],h:['生命果實','生命上限 +30，回復 30 HP'],p:['薔薇藥水','回復 75 HP'],k:['黃銅鑰匙','打開一扇金鎖門']};
Object.assign(relics,{
 watch:['遲了一秒的懷錶','最大生命 +45，攻擊 +2。錶蓋內夾了一幅粉筆畫。能看見慢一拍的足跡。',2,0,45],
 salt:['海鹽指環','海風凝在一枚指環裡。攻擊 +4，防禦 +2',4,2,0],
 wick:['夜行者的燈芯','擴大視野。生命上限 +25',0,0,25],
 thread:['縫影針','每次戰鬥最終損傷減少 12 HP',0,0,0],
 locket:['鹿角髮夾','縫在髮帶裡的小字「給八歲的妳」。防禦 +3',0,3,0]
});
const dirs={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
const rooms=[],camps=[],sheets={},places={},things=new Map(),portals=[];
const idAt=(r,x,y)=>r*16384+y*128+x;
const xy=id=>[id%128,(id>>7)&127];
function region(title,w,h,theme,base='#',dark=false){
 const id=rooms.length,area={id,title,w,h,dark,grid:Array.from({length:h},()=>Array(w).fill(base)),style:new Uint8Array(w*h).fill(theme),past:new Map(),landmarks:[],decor:[]};
 rooms.push(area);return area
}
const within=(r,x,y)=>x>=0&&y>=0&&x<r.w&&y<r.h;
function rect(r,x,y,w,h,k,t){
 for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++)if(within(r,u,v)){
  if(k!==null)r.grid[v][u]=k;
  if(t!==undefined)r.style[v*r.w+u]=t
 }
}
function oval(r,x,y,a,b,k,t,rag=.055){
 for(let v=-b;v<=b;v++)for(let u=-a;u<=a;u++){
  if((u/a)**2+(v/b)**2<=1+rag*(Math.sin(u*3+v)+Math.cos(x+v*4)))rect(r,x+u,y+v,1,1,k,t)
 }
}
function path(r,k,rad,coords,t){
 let [x,y]=coords;
 const dot=()=>rect(r,x-rad,y-rad,2*rad+1,2*rad+1,k,t);
 dot();
 for(let a=2;a<coords.length;a+=2){
  let X=coords[a],Y=coords[a+1],dx=X-x,dy=Y-y,steps=Math.max(Math.abs(dx),Math.abs(dy)),x0=x,y0=y;
  for(let j=1;j<=steps;j++){
   x=x0+Math.round(dx*j/steps);dot();y=y0+Math.round(dy*j/steps);dot()
  }
 }
}
function trail(r,points,rad=1,t){
 path(r,'.',rad,points,t);path(r,'+',0,points,t)
}
function future(r,x,y,k){r.past.set(idAt(r.id,x,y),k)}
function put(r,x,y,k,opts={}){
 let id=idAt(r.id,x,y);
 if(!within(r,x,y)||things.has(id))throw Error('Overlapping object '+[r.title,x,y,k]);
 let o={r:r.id,x,y,k,id,...opts};things.set(id,o);return o
}
function scatter(r,k,points){for(let i=0;i<points.length;i+=2)put(r,points[i],points[i+1],k)}
function loot(r,x,y,what,phase){put(r,x,y,'r',{what,phase})}
function tale(r,x,y,kind,name,story,more={}){
 const o=put(r,x,y,kind,{name,story,...more});
 sheets[o.id]=o;return o
}
function fire(r,x,y,name){
 let o=put(r,x,y,'camp',{name});camps.push(o);return o
}
function lookingGlass(r,x,y,tx,ty,vision){
 let lamp=put(r,tx,ty,'lamp');put(r,x,y,'mirror',{lamp:lamp.id,vision})
}
function door(r,x,y,style,dest,dx,dy,opts={}){
 let o=put(r,x,y,'portal',{style,to:[dest.id,dx,dy],...opts});portals.push(o);return o
}
function pair(r,x,y,kind,b,u,v,other,opts={}){
 door(r,x,y,kind,b,u,v-1,opts);door(b,u,v,other,r,x,y+1)
}
function structure(r,x,y,style,w,h,phase){
 for(let u=x-(w>>1);u<=x+(w>>1);u++)for(let v=y-h+1;v<=y;v++){
  if(u===x&&v===y)continue;
  if(phase===1)future(r,u,v,'H');else rect(r,u,v,1,1,'H')
 }
 r.decor.push({x,y,style,w,h,phase})
}
function named(r,x,y,w,h,name,description){
 r.landmarks.push({x,y,w,h,name,description});places[name]=description
}
function label(r,x,y){
 for(let j=r.landmarks.length-1;j>=0;j--){let a=r.landmarks[j];if(((x-a.x)/a.w)**2+((y-a.y)/a.h)**2<=1)return a.name}
 return r.title
}
const land=region('風行原',116,91,0);
const deep=region('星砂地脈',73,53,5,'#',true);
const inn=region('小鹿旅店',23,17,1);
const hut=region('林中空屋',23,17,0);
const abbey=region('舊日禮拜堂',23,25,3);
const ash=region('焚香大教堂',35,37,8,'#',true);
const loft=region('岬角燈室',21,18,6);
const tower=region('暮鐘塔',25,35,7);
const shore=region('沉在海裡的街',39,23,6,'~');
// Surface. The river runs east, below the old capital. Most of the road network
// is laid before the river, so that crossings must be drawn individually.
const L=land;
rect(L,0,0,116,91,null,0);
oval(L,60,62,21,16,null,1);
oval(L,28,28,23,18,null,3);oval(L,19,16,19,10,null,6);
oval(L,91,58,17,13,null,2);oval(L,96,26,18,15,null,8);
rect(L,48,3,26,32,null,4);
rect(L,0,0,116,6,'~',6);rect(L,0,0,6,91,'~',6);
rect(L,107,0,9,91,'~',6);
rect(L,0,76,116,15,'~',6);oval(L,73,78,28,8,'~',6);
oval(L,30,78,19,9,'~',6);
oval(L,61,60,13,9,'.',1);oval(L,61,55,9,7,'.',1);
oval(L,54,63,7,5,'.',1);oval(L,57,70,6,6,'.',1);
trail(L,[60,73,60,65,60,56,60,38],1,1);
trail(L,[42,61,48,61,51,60,60,60,71,60,77,58],1,1);
path(L,'+',0,[56,57,56,60]);path(L,'+',0,[60,64,63,64,63,63]);
path(L,'+',0,[60,55,65,55,68,53]);path(L,'+',0,[51,60,51,64,48,64]);
path(L,'+',0,[60,60,60,64]);rect(L,57,59,6,3,'.',1);
path(L,'+',0,[57,60,62,60]);path(L,'+',0,[60,59,60,61]);
oval(L,68,64,4,3,'~',6);oval(L,53,54,2,2,'#',0);
rect(L,57,53,2,2,'#');rect(L,61,55,2,2,'#');rect(L,63,56,2,1,'#');
rect(L,54,63,2,1,'#');rect(L,51,56,2,2,'#');
path(L,'f',0,[54,59,55,59]);path(L,'f',0,[62,62,65,62]);
rect(L,63,62,1,1,'.');rect(L,67,56,2,1,'f');
rect(L,64,51,1,3,'#');rect(L,70,51,1,3,'#');
rect(L,55,67,2,1,'#');rect(L,62,68,2,1,'#');
rect(L,48,63,2,1,'.');
trail(L,[59,69,52,70,47,74,42,74],1,1);
oval(L,43,74,4,2,'.',1);path(L,'+',0,[48,74,43,74]);
rect(L,60,72,1,7,'-',6);
oval(L,34,81,5,4,'.',6);path(L,'+',0,[34,80,34,82,38,82]);
path(L,'~',0,[42,82,39,82]);
for(let y=76;y<=82;y++)rect(L,42,y,1,1,'v');
rect(L,39,82,3,1,'v');
scatter(L,'lily',[41,76,43,78,41,80,43,82,40,83,39,81]);
scatter(L,'bloom',[41,75,43,75,38,81]);
structure(L,34,80,'light',3,3);
pair(L,34,80,'door',loft,10,13,'out');
tale(L,42,74,'grave','一塊朝南的墓碑','「在這裡，旅人第一次走到了海的另一邊。」\n\n碑腳壓著一雙乾透的鞋，鞋底沾滿白色花瓣。');
tale(L,60,78,'sign','退潮時刻','一排日子，全都寫著昨天。刻字的人在最後一行留了句話。\n\n「西邊的岬角又亮燈了。自從船翻了，他每天都從白花中間走回去。」');
put(L,44,73,'1');put(L,51,71,'h');put(L,56,73,'k');
fire(L,35,82,'岬角孤燈');
// The western forest has more than one route out. A line of vines
// conceals a tiny grove, and an old cellar links back to town.
oval(L,42,61,5,4,'.',0);oval(L,31,60,6,5,'.',0);
trail(L,[48,61,43,61,40,58,36,58,35,60,30,60,30,57],1,0);
trail(L,[40,62,40,66,35,66,30,66,26,64,26,60],1,0);
path(L,'.',0,[32,60,32,65]);path(L,'.',0,[40,58,40,53,44,52]);
oval(L,43,52,3,2,'.',0);
oval(L,23,65,4,3,'.',0);oval(L,21,58,3,3,'.',0);
rect(L,20,61,5,2,'#');rect(L,22,61,1,2,'i');
rect(L,22,63,1,1,'.');
trail(L,[25,65,16,65,14,63,14,55,19,55,19,50,23,49,30,49],1,0);
oval(L,14,54,6,5,'.',0);oval(L,12,65,3,3,'.',0);
trail(L,[30,57,30,51,30,42,29,38,29,31],1,0);
path(L,'+',0,[29,60,30,60,30,57]);
rect(L,30,53,1,2,'#');rect(L,31,52,1,3,'#');
path(L,'.',0,[33,59,33,50,30,50]);
put(L,33,54,'g');
structure(L,30,57,'cabin',3,2);pair(L,30,57,'door',hut,11,13,'out');
fire(L,32,59,'獵人的屋簷');
lookingGlass(L,14,52,12,52,'鏡子裡，獵人的窗子還亮著，一頭白鹿伏在門邊。');
tale(L,38,58,'sign','纏著白線的樹枝','白線在樹皮上勒出一道深痕，朝南方延伸，斷在一對小小的蹄印前。');
tale(L,44,52,'grave','兩塊石頭','大的那塊寫著「伴我十六年」。小的那塊上面有個狗爪印。');
tale(L,15,56,'grave','無名的界石','明明沒有風，石縫裡的藤蔓卻往外飄。背面刻著鹿角和一扇很窄的門。');
loot(L,21,57,'locket');loot(L,43,51,'fang');loot(L,11,54,'bow');
loot(L,35,65,'sabre');
scatter(L,'1',[45,61,40,54,34,66,13,63]);
scatter(L,'2',[32,63,27,64,30,49,39,52]);scatter(L,'3',[42,52,12,54,19,51,25,65]);
scatter(L,'a',[37,58,13,65,28,58]);scatter(L,'d',[15,54,41,66]);
scatter(L,'p',[32,51,15,66]);scatter(L,'k',[11,64,22,49]);scatter(L,'h',[23,66,44,59]);
const stagTrail=[[39,62],[38,65],[34,66],[30,66],[26,65],[22,63],[22,60]];
// Road east, shore orchard and the sunken bridge.
oval(L,79,59,7,5,'.',1);trail(L,[72,60,79,60,84,57,90,57],1,1);
oval(L,90,57,6,5,'.',2);oval(L,95,60,5,4,'.',2);
trail(L,[91,57,91,48,91,36,92,32],1,2);
trail(L,[78,60,78,66,75,69,71,69],1,1);
path(L,'.',0,[81,62,85,65,89,65,90,62]);
rect(L,84,62,2,2,'#');rect(L,88,55,5,2,'#',2);
door(L,90,56,'mine',deep,60,39);door(deep,60,40,'out',L,90,57);
fire(L,88,59,'東礦口');
rect(L,88,58,1,1,'+');
tale(L,80,59,'sign','交班板','東礦工人由山腹入坑。\n\n渡口的木橋已斷，去大教堂的信請交給下層的掘墓人。');
tale(L,72,69,'grave','種梨人的石碑','「春天再來吧。」石碑周圍結滿一圈硬邦邦的梨，果實和枝條早已長成一塊。');
tale(L,92,47,'sign','船匠的抱怨','「早上明明還有橋的。想回對岸，還得去借礦工那雙鞋。」');
loot(L,97,60,'mail');scatter(L,'1',[75,60,77,65,85,57]);scatter(L,'2',[81,64,94,60,90,53]);scatter(L,'3',[89,63,96,60]);
scatter(L,'a',[75,69,91,59]);scatter(L,'d',[79,57,86,65]);scatter(L,'k',[95,62]);scatter(L,'p',[81,61]);scatter(L,'h',[92,55]);
path(L,'~',1,[15,40,22,42,29,44,41,44,49,46,60,46,68,45,76,43,91,44,108,42],6);
rect(L,60,43,1,7,'-',6);rect(L,30,42,1,5,'-',6);
rect(L,91,42,1,5,'=',6);for(let y=42;y<=46;y++)future(L,91,y,'-');
scatter(L,'4',[30,42,60,43]);scatter(L,'2',[60,50]);
// High road and citadel
oval(L,60,38,9,5,'.',4);
trail(L,[32,33,42,33,46,38,60,38,68,38,73,35,83,35,91,35],1,0);
path(L,'+',0,[60,43,60,37,60,32]);
oval(L,48,36,4,3,'.',4);oval(L,74,35,4,5,'.',0);
rect(L,52,10,17,24,'.',4);
rect(L,49,21,23,11,'~',6);
rect(L,60,20,1,13,'+',4);rect(L,59,33,3,5,'+',4);
rect(L,52,10,17,7,'#',4);
rect(L,59,19,3,2,'+',4);rect(L,60,16,1,3,'+',4);
structure(L,60,16,'castle',9,5);
pair(L,60,16,'door',tower,12,31,'out');
put(L,60,28,'9');put(L,60,21,'Y');
scatter(L,'!',[58,34,62,34,58,19,62,19]);
fire(L,58,38,'北關驛站');
tale(L,63,34,'sign','封城令','鐘衛已不再聽命於王室。牠只認得舊日的契約。\n\n浮雕刻了三幅畫：白鹿跪在花叢中，歌者從湖水裡升起，戴冠的主教手捧灰燼。畫框下刻著一面鳶盾，旁邊兩個字依稀可辨。「止怒」。');
lookingGlass(L,47,35,49,35,'斷橋上有一支趕集的隊伍，從東邊礦山往北走。');
scatter(L,'5',[45,36,54,37,76,35]);scatter(L,'4',[72,35,40,33]);
scatter(L,'a',[46,37,65,36,75,32]);scatter(L,'h',[73,38,53,38]);scatter(L,'d',[56,34,67,39]);
scatter(L,'p',[49,37,78,35]);scatter(L,'k',[66,38]);
loot(L,54,18,'shield');put(L,56,18,'6');loot(L,66,18,'heart');
// Western basin
oval(L,29,31,8,6,'.',3);oval(L,35,30,6,4,'.',3);
trail(L,[29,37,29,30,23,30,22,26,17,25],1,3);
path(L,'.',0,[32,29,35,27,41,27,41,33]);
rect(L,26,25,7,3,'#',3);rect(L,29,26,1,5,'+',3);
rect(L,26,25,1,2,'#');rect(L,32,25,1,2,'#');
scatter(L,'!',[28,28,30,28]);put(L,29,28,'b');
fire(L,31,32,'花見坡');
tale(L,28,31,'sign','春祭木牌','在這片林子裡走散了，就跟著那頭白鹿。\n\n今年的祭典已經過了九十三個黃昏，花瓣還沒落完。木牌的背面，有人畫了戴髮夾的女孩，和低頭伏在她身邊的鹿。');
loot(L,29,26,'soul');put(L,41,30,'g');loot(L,40,27,'thread');
scatter(L,'4',[24,30,32,29]);scatter(L,'5',[35,27,21,26]);
scatter(L,'a',[34,30,26,32]);scatter(L,'d',[31,34,39,30]);scatter(L,'p',[25,29]);scatter(L,'h',[36,28]);
oval(L,18,17,14,11,'~',6);
oval(L,17,25,6,3,'.',6);oval(L,17,12,6,4,'.',6);
path(L,'+',0,[23,30,23,26,21,26,20,25]);
path(L,'-',0,[17,24,17,15]);put(L,17,19,'c');
path(L,'=',0,[19,24,21,21,21,15,20,14]);
path(L,'v',0,[14,24,12,24,12,14,14,14]);
scatter(L,'lily',[11,24,11,21,13,19,11,17,11,14]);scatter(L,'bloom',[14,25,15,24,14,13]);
fire(L,16,11,'映月洲');loot(L,17,10,'feather');loot(L,12,12,'glass');
put(L,15,12,'7');put(L,17,23,'p');put(L,19,10,'a');put(L,18,25,'d');
tale(L,20,12,'grave','水下的祭文','潮水藏得住石階，藏不住花。\n\n守塔人走過白花時，從來不去看自己的腳。他只把指環貼在耳邊，等那歌聲過去。');
tale(L,15,26,'sign','船費','告示上貼了張小孩的塗鴉。有人從棧橋往西走，沿一排碎花拐向北方。鞋底沒有沾水。');
door(L,22,12,'stairs',shore,6,15);door(shore,6,16,'stairs',L,21,12);
rect(L,22,12,1,1,'.');
// The ember parish and its forgotten graveyard
oval(L,93,32,8,7,'.',8);oval(L,95,24,7,6,'.',8);oval(L,87,25,5,4,'.',8);
trail(L,[91,36,91,31,95,30,95,23],1,8);
structure(L,95,23,'church',5,4);pair(L,95,23,'door',ash,17,33,'out');
fire(L,97,29,'暮鴉墓園');lookingGlass(L,86,25,88,25,'沒有墓碑，只有一排曬得暖烘烘的白床單。');
scatter(L,'tomb',[87,23,89,23,90,25,98,27,99,27,91,33,93,33,95,33,97,33]);
tale(L,94,33,'grave','鐘匠之妻','「蕾娜。教堂的最後一位司鐘人。女兒滿八歲那天，我們約好去看海。」');
scatter(L,'5',[90,29,92,35]);scatter(L,'7',[98,25,89,26]);scatter(L,'8',[95,26]);
scatter(L,'d',[99,29,87,26]);scatter(L,'a',[93,29,90,23]);scatter(L,'h',[97,31]);scatter(L,'p',[94,24]);
loot(L,98,23,'rapier');
// Village objects and the first mystery.
structure(L,56,57,'house',3,2);pair(L,56,57,'door',inn,11,13,'out');
structure(L,68,53,'chapel',5,4,1);
pair(L,68,53,'door',abbey,11,21,'out',{phase:1});
tale(L,66,54,'grave','野地裡的門檻','一條生鏽的門軸，豎在草叢裡。你輕輕一推，聽見一聲木門的吱呀。',{phase:0});
lookingGlass(L,64,58,66,58,'從這個角度，鏡子正好照見後山。草地上竟然有座紅頂的小教堂。\n\n鏡面覆著一團跳動的火光。');
fire(L,58,59,'暮溪村');
tale(L,58,61,'girl','莉亞','「明天就滿八歲了，爸爸答應要帶我去看海。」\n\n她用樹枝在地上畫出一口井。你問她在哪兒，她指著東南邊，兩個人一起望向一圈白花。',{pastStory:'「你也能看見井了？爸爸下班都從井背後爬出來，衣服上一點水都沒有。」'});
tale(L,62,59,'sign','褪色的指路牌','往北過橋，順著石路去王城。往西的獵人已經兩年沒下山。東邊的礦車還在跑，偶爾會送來一袋海鹽。');
tale(L,63,63,'flowers','沒有水的地方','一圈白花圍著幾塊石頭。泥土底下傳來木桶碰撞石壁的聲響。',{phase:0});
put(L,63,64,'well',{phase:1});future(L,63,64,'+');
put(L,58,52,'a');put(L,52,61,'d');put(L,71,59,'a');put(L,55,65,'h');
put(L,66,60,'d',{phase:1});
scatter(L,'bloom',[62,63,64,63,63,65,57,58,53,62,69,61,61,65]);scatter(L,'!',[55,58,61,57,54,65]);
scatter(L,'1',[50,60,69,60]);scatter(L,'2',[59,53]);put(L,53,58,'k');
rect(L,47,64,2,1,'.');rect(L,47,63,1,1,'i');
door(L,47,63,'ivy',deep,38,43);door(deep,38,44,'out',L,47,64);
named(L,61,60,13,10,'暮溪村','女孩每天都在同一個地方等人。');
named(L,30,59,18,11,'螢燈森','枝葉深處傳來輕輕的蹄聲。');
named(L,59,75,22,6,'候潮灘','浪花一遍遍漫過石階。');
named(L,34,81,6,5,'岬角孤燈','風吹過空空的窗框。');
named(L,91,57,10,10,'回聲礦坑','廢礦車的輪軸還是熱的。');
named(L,60,34,14,9,'王城外郭','從這裡已能望見鐘塔。');
named(L,60,18,11,12,'無人王城','城裡一戶人家也沒有。');
named(L,29,30,12,9,'白鹿祠','沒有風，櫻花卻一直在落。');
named(L,17,17,12,12,'天鏡湖','一行花瓣在水面逆流。');
named(L,94,27,13,12,'暮鴉墓園','每塊墓碑都刻著相同的日期。');
named(L,61,46,13,4,'長暮川','水裡的魚都朝著鐘塔。');
// Beneath the village. Broad caverns are joined by narrow seams.
const D=deep;
oval(D,60,37,8,6,'.',2);
trail(D,[60,39,60,31,56,31,56,26,53,26,53,21,59,21,59,14,60,14,60,7],0,5);
oval(D,54,26,5,4,'.');oval(D,60,10,6,5,'.',8);
oval(D,62,23,4,3,'.');path(D,'.',0,[58,25,61,25,61,23]);
trail(D,[57,38,52,38,51,42,45,42,45,36,40,36,40,32,35,32,35,27,29,27],1);
oval(D,38,41,5,5,'.');path(D,'.',0,[38,43,38,36,42,36]);
path(D,'.',0,[42,41,45,41]);path(D,'.',0,[38,34,38,30,35,30]);
oval(D,28,25,6,5,'.');oval(D,14,32,6,5,'.');
trail(D,[29,26,27,32,17,32,10,32,10,23],0);
oval(D,10,22,5,4,'.',2);
trail(D,[9,22,8,18,12,18,12,11,22,11,22,15,26,15,26,24],0);
oval(D,20,11,5,4,'.');oval(D,32,13,5,4,'.');path(D,'.',0,[26,15,32,15,32,13]);
path(D,'.',0,[35,12,47,12,47,19,53,19,53,23]);
rect(D,39,12,5,1,'=');for(let x=39;x<=43;x++)future(D,x,12,'-');
path(D,'~',1,[22,29,21,35,25,40,32,40]);path(D,'-',0,[19,32,24,32]);
lookingGlass(D,29,23,31,23,'礦工提著一盞熄滅的油燈，走過北方水道上早已斷裂的棧橋。');
scatter(D,'!',[58,39,57,32,52,25,28,26,12,32,19,12,40,42,61,9,46,41]);
fire(D,54,27,'紫晶礦脈');fire(D,15,32,'地下船塢');
tale(D,62,36,'m','工頭的備忘','把最亮的那盞燈留在礦口。\n\n下層工人總把雙頭犬餵得太飽，兩顆腦袋各盯著東西兩邊。我把桶子擱在牠尾巴下，回來時，肉還在裡頭。');
tale(D,58,11,'grave','掘墓人的身高線','「今天也是七歲。」一百多道鉛筆痕緊緊疊在一起。');
tale(D,37,41,'sign','舊礦道的岔口','井壁上有一段梯子，通往村西的藤架。\n\n另一口井已經封死，蓋子上刻了「鐘匠專用」。');
tale(D,11,20,'m','潮濕的便箋','拖著最後一車銅礦回來時，我差點撞上自家的酒桶。地底的路比繞過樹林近得多。');
tale(D,32,11,'sign','工地素描','兩幅炭筆畫。一幅畫著點亮的油燈和一個站在鏡子前的男孩。另一幅裡，燈熄了。男孩站在鏡子裡面。');
scatter(D,'2',[57,36,51,40,10,26,18,33]);scatter(D,'3',[60,32,55,37,12,31,26,19]);
scatter(D,'4',[50,42,16,32,60,37,54,26]);scatter(D,'5',[34,27,26,29,15,11]);
scatter(D,'6',[22,11,59,17]);scatter(D,'7',[53,21,41,36,30,14,58,10]);scatter(D,'8',[56,29,60,15]);
scatter(D,'a',[64,37,53,28,40,39,11,24,18,11,27,24]);scatter(D,'d',[61,35,57,27,46,42,13,34,28,28]);
scatter(D,'h',[63,38,17,30,60,9]);scatter(D,'p',[59,36,46,36,9,21,61,24,21,10]);
scatter(D,'k',[54,23,39,44,16,34]);scatter(D,'g',[65,37,32,14,8,32]);
loot(D,66,37,'pick');loot(D,63,23,'boots');loot(D,34,12,'lantern');loot(D,9,33,'wick');
rect(D,65,36,1,1,'#');rect(D,65,38,1,1,'#');rect(D,66,34,2,3,'#');rect(D,66,38,2,3,'#');
rect(D,31,13,1,1,'#');rect(D,33,13,1,1,'#');
named(D,60,37,11,9,'銅脈斜坑','頭頂有車輪輾過碎石的聲音。');
named(D,60,9,10,8,'白骨隧道','熏香的氣味從上方滲下。');
named(D,13,31,11,9,'地下船塢','水帶著鹽味。');
// An isolated service shaft can be reached only from the right side of the old well.
rect(D,32,5,15,3,'.');rect(D,44,2,4,5,'.');
rect(D,41,5,1,3,'#');rect(D,41,6,1,1,'i');
tale(D,34,5,'sign','薪水袋','「鐘樓升降臺，沿著穿牆的風走。門上那把鎖早就壞了。」');
door(D,32,7,'stairs',L,63,63,{mode:1});
door(D,46,3,'lift',tower,11,13);
named(D,39,5,11,4,'井底的工房','鼓風機已經停轉，牆縫卻吹來了風。');
function interior(r,x,y,w,h){
 rect(r,x,y,w,h,'w');rect(r,x+1,y+1,w-2,h-2,'.')
}
interior(inn,4,3,15,11);rect(inn,11,13,1,1,'.');
rect(inn,9,8,5,5,'+');rect(inn,5,5,2,2,'f');
scatter(inn,'shelf',[5,4,6,4,7,4,15,4,16,4,17,4]);scatter(inn,'bed',[16,6,16,9]);
scatter(inn,'table',[7,9,13,7,14,7]);scatter(inn,'stool',[6,9,8,9,14,8]);put(inn,10,4,'hearth');
tale(inn,8,6,'host','旅店主人','「井？村裡哪來的井。水都是我自己從長暮川挑的。」\n\n他轉頭喊了一聲：「莉亞，別再把街上的燈吹熄了！」',{pastStory:'「你從鏡子那邊來的？稍等，給你盛碗熱湯。你帶來的風聞起來好老。」'});
tale(inn,13,4,'clock','走慢的掛鐘','每過一會兒，秒針就會往後退一下。\n\n背面貼著一張紙。鐘匠先生，修好之後請送到後山禮拜堂。',{pastStory:'絕大多數鐘都停在黃昏。只有這一只在走，聽起來像有個人正下樓。'});
tale(inn,17,11,'m','旅店的住宿簿','一整頁都是同一個人的簽名，日期卻分毫不差。\n\n最後一欄寫著「父女二人，等天亮就搭船」。');
loot(inn,5,11,'letter',1);
interior(hut,4,3,15,11);rect(hut,11,13,1,1,'.');rect(hut,9,9,4,4,'+');
scatter(hut,'bed',[5,5,7,5]);put(hut,11,4,'hearth');
tale(hut,10,8,'supper','桌上的晚餐','兩張床，桌上卻有三套餐具。小碗裡的湯還冒著白氣。',{pastStory:'今天的晚餐是兩份肉湯，另一只碗裡裝著切好的蘋果。椅墊上有一對蹄印。'});
scatter(hut,'stool',[9,8,10,9,11,8]);scatter(hut,'shelf',[16,4,17,4,16,5]);
tale(hut,14,4,'picture','畫框背面','畫裡的暮溪村多了一間紅頂教堂。小女孩提著燈走到鏡子前，下一格，她用手把火捏熄了。\n\n畫框外伸出半片粉紅色的花瓣。');
tale(hut,6,11,'m','獵人的遺囑','別把那頭白鹿關起來。牠知道哪些樹叢後面是空的。風吹過的時候，看藤蔓就知道了。');
door(hut,16,10,'stairs',D,10,22);door(D,10,23,'stairs',hut,16,11);
put(hut,5,9,'a');put(hut,14,11,'p');
interior(abbey,5,3,13,19);rect(abbey,11,21,1,1,'.');rect(abbey,10,5,3,16,'+');
for(let y=10;y<=18;y+=3)for(let x of [7,8,9,13,14,15])put(abbey,x,y,'pew');
scatter(abbey,'!',[8,6,14,6,9,19,13,19]);loot(abbey,11,6,'watch');
tale(abbey,8,8,'priest','鐘匠','「我把她的明天鎖進了鐘裡。這樣一來，送走她母親的那天就永遠不會到。」\n\n他低頭絞著袖子。「她昨天問我，海到底有多大。」');
tale(abbey,14,8,'m','鐘匠的班表','不用從王城大門上班。每天先來這一側的村子，站在井的北邊，往南跨一步。梯子只裝在靠山的那面。\n\n下去以後，別讓垂下來的藤蔓擋了路。');
interior(ash,5,4,25,30);rect(ash,17,33,1,1,'.');
rect(ash,6,17,23,2,'#');rect(ash,17,17,1,2,'.');
rect(ash,16,6,3,11,'+');rect(ash,16,19,3,14,'+');
for(let y of [21,24,27,30])for(let x of [10,11,12,13,14,20,21,22,23,24])put(ash,x,y,'pew');
for(let y of [7,12,20,26,31])scatter(ash,'!',[15,y,19,y]);
rect(ash,6,9,23,1,'~');rect(ash,17,9,1,1,'-');put(ash,17,9,'y');loot(ash,17,6,'crown');
put(ash,17,18,'8');scatter(ash,'7',[22,14,11,13,8,26,25,28]);scatter(ash,'5',[14,15,17,25]);put(ash,17,22,'6');
scatter(ash,'d',[10,19,8,23,26,11]);scatter(ash,'a',[27,23,12,11,22,29]);scatter(ash,'p',[24,19,8,10]);put(ash,26,29,'h');
tale(ash,8,15,'grave','溶化的銀像','教堂的司鐘人死去那晚，鐘匠剪斷了鐘繩，從此再也沒有人老去。\n\n三枚印記能使鐘衛屈膝。但要讓時間重新走動，還有別的方法。\n\n銀像的掌心黏著半截燈芯。「船塢的守夜人用這個收火，主教再也點不燃第二炷香。」');
door(ash,8,31,'stairs',D,60,8);door(D,60,7,'stairs',ash,8,30);
fire(ash,25,25,'長明祭壇');
interior(loft,5,4,11,10);rect(loft,10,13,1,1,'.');
loot(loft,13,10,'salt');put(loft,10,6,'beacon');
tale(loft,7,8,'m','守塔人的信','莉亞，妳說想看看大海，我替妳留了一盞燈。\n\n天鏡湖也有這樣一條白花小徑，穿過北岸廢墟，那座沉沒的城還停在鐘響前的一刻。');
tale(loft,13,5,'picture','窗外的城堡','海面映著山那邊的城堡。只有從這裡看，懸空的鐘塔才與它的倒影接在一起。');
scatter(loft,'shelf',[6,5,7,5,6,6]);put(loft,6,11,'bed');
rect(shore,4,12,10,7,'.');rect(shore,24,4,11,9,'.');rect(shore,17,8,3,4,'.');
path(shore,'v',0,[13,14,18,14,18,11]);path(shore,'v',0,[19,9,24,9]);
scatter(shore,'lily',[14,13,16,15,19,14,17,12,21,8,23,10]);
scatter(shore,'bloom',[13,13,13,15,17,10,24,8]);scatter(shore,'tomb',[7,13,10,15,9,16,26,10,32,7]);
lookingGlass(shore,28,7,30,7,'海水退去，石拱門的另一頭是王城。');
door(shore,32,9,'arch',tower,12,23,{phase:1});
tale(shore,9,13,'sign','街角的報紙','通往鐘樓的迴廊將在明日拆除。\n\n油墨印在你的指尖，還沒有乾。');
loot(shore,32,11,'shell');
interior(tower,6,3,13,29);rect(tower,12,31,1,1,'.');rect(tower,11,6,3,25,'+');
for(let y of [9,14,19,24,29]){scatter(tower,'!',[10,y,14,y]);scatter(tower,'tomb',[7,y,17,y])}
put(tower,12,6,'B');tale(tower,15,12,'m','沒寄出的生日卡','莉亞，我的手藏在每一只鐘裡。我總想替妳抓住時間，卻忘了問妳想去哪裡。\n\n假如還有機會，帶上妳的錶，去看一眼岬角的光。');
tale(tower,9,26,'picture','西向的窗','窗外，有一條漂著白色花瓣的路，從漁村一直延伸到海裡。');
fire(tower,15,22,'王城鐘廊');
// Shortcuts open from the far side. Remember the time layer of each trip.
door(tower,10,13,'lift',D,46,4,{returnOf:1});
door(tower,13,23,'arch',shore,31,9,{returnOf:8});
relics.shell=['遠潮貝殼','潮聲包裹住你的影子。防禦 +5',0,5,0];
relics.letter=['寄不出的信','信紙變成了一隻停在肩上的鳥。攻擊 +3',3,0,0];
for(const o of things.values()){
 let r=rooms[o.r],k=r.grid[o.y][o.x];
 if(k==='#'&&o.k!=='portal')rect(r,o.x,o.y,1,1,'.')
}
// Walls shape actual approaches to the treasure. Alternate routes include
// walking among the living guard, reading the shoreline, and the mine lifts.
function barrier(r,k,...coords){
 for(let n=0;n<coords.length;n+=2){
  let x=coords[n],y=coords[n+1];if(things.has(idAt(r.id,x,y)))throw Error('blocked object '+[r.id,x,y]);
  rect(r,x,y,1,1,k)
 }
}
function shift(r,x,y,u,v){
 const id=idAt(r.id,x,y),o=things.get(id);things.delete(id);
 const p=put(r,u,v,o.k);if(o.what)p.what=o.what
}
barrier(L,'#',42,51,44,51,43,53,44,53);
shift(L,42,52,43,52);
barrier(L,'#',34,65,36,65);
shift(L,34,66,35,66);
barrier(L,'f',10,53,11,53,12,53,10,54,10,55,11,55);
barrier(L,'f',96,59,97,59,98,59,98,60,98,61,97,61);
barrier(L,'~',50,59,50,61,50,62,50,58,50,57,50,56,50,55,50,54);
rect(L,50,60,1,1,'-');
barrier(L,'#',74,58,74,59,74,61,74,62,74,63,74,64);
shift(L,75,60,74,60);
barrier(L,'~',59,43,61,43,31,42,28,42,29,42,22,25,22,26,21,27,20,27);
rect(L,22,26,1,1,'-');rect(L,23,27,1,1,'+');
barrier(L,'#',41,32,41,31,40,31,39,31,38,31,38,30,38,29,38,28,38,27);
rect(L,41,31,1,1,'+');rect(L,41,32,1,1,'+');
shift(L,35,27,40,28);
barrier(L,'#',39,28,41,28);
barrier(L,'~',56,17,56,19,56,20,64,17,64,19,64,20);
put(L,64,18,'8');
barrier(L,'#',98,22,99,23,99,24);
shift(L,98,25,98,24);
barrier(L,'~',13,11,12,11,11,12,12,13,13,13);
shift(L,15,12,13,12);
barrier(D,'#',8,33,10,33,9,34);
shift(D,8,32,9,32);
barrier(D,'~',32,13,31,12,31,11,31,10,31,9,31,8,33,13,34,13,35,13,36,13,37,13);
rect(D,32,13,1,1,'.');
barrier(D,'#',62,22,63,22,64,22,64,23,63,24,64,24);
put(D,62,23,'4');
barrier(D,'~',50,41,50,43,34,26,34,28,16,31,16,30,16,29,16,28,16,33,16,35);
rect(D,16,32,1,1,'-');
barrier(ash,'~',15,22,16,22,18,22,19,22,14,22,20,22,13,22,21,22,12,22,22,22,11,22,23,22,10,22,24,22);
barrier(ash,'w',9,22,8,22,7,22,6,22,25,22,26,22,27,22,28,22);
tale(L,63,39,'grave','軍人的家書','「穿紅盔的都是我的老部下。昨天還對我行禮，今天卻將我視為仇敵。要是還能回到昨天……」');
tale(L,58,49,'pool','河上的倒影','河底映著一座懸在空中的城堡。最上層有一口金鐘，鐘下的長橋已從中間斷開。');
tale(L,84,58,'m','礦車上的旅人','北方湖畔有一列古舊的石階，通往一條只有魚群出入的街。\n\n我走到街的盡頭，明明只有空地，水面卻映出一扇敞開的門。');
tale(L,56,62,'cat','曬太陽的貓','牠把爪子搭在你的鞋尖上，過了好一會兒才鬆開。',{pastStory:'一隻小奶貓躲在籃子裡，連眼睛都還沒有睜開。'});
