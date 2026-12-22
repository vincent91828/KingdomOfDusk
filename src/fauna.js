// A family (o.k) owns the drop, recipe and ecological rules, including
// clears in pre-V14 saves. Species own the immutable portrait and stats.
// Coordinates choose a species once at map construction, never its power.
const bestiary=Object.create(null);
for(const [k,row] of Object.entries(enemies)){
 bestiary[k]={family:k,row:Object.freeze(row)}
}
function species(id,family,name,hp,atk,def,ability,shape,palette,note){
 if(bestiary[id]||!enemies[family])throw Error('Invalid species '+id);
 const row=Object.freeze([name,hp,atk,def,ability,'wild_'+id]);
 bestiary[id]={family,row,shape,palette,note}
}
function habitat(room,id,...places){
 const type=bestiary[id];
 if(!type||places.length%2)throw Error('Bad habitat '+id);
 for(let i=0;i<places.length;i+=2){
  const x=places[i],y=places[i+1],key=idAt(room.id,x,y);
  let o=things.get(key);
  if(!o){
   if(room.grid[y][x]!=='.'||room.past.has(key)||room===L&&stagTrail.some(([u,v])=>x===u&&y===v))throw Error('Not a clearing '+[room.id,x,y,id]);
   o=guard(room,x,y,type.family);o.newWild=true
  }
  if(o.k!==type.family||o.species)throw Error('Occupied habitat '+[room.id,x,y,id,o.k]);
  o.species=id
 }
}
function speciesAt(k,x,y,r){
 if(!Number.isInteger(x)||!Number.isInteger(y))return k;
 const o=fieldThing(idAt(r,x,y));
 return o?.k===k?o.species:k
}
const habitats=Object.create(null);
function registerFoe(o){
 o.species??=o.k;o.profile=bestiary[o.species].row;
 (habitats[o.species]??=[]).push(o);
 o.radius=radiusOf(o) // sorting the journal only
}
function bindFauna(){
 for(const o of things.values())if(enemies[o.k])registerFoe(o)
}

// North. Old weapons and flowers outlast the soldiers who carried them.
species('bellguard','4','銅鐘槍骨',166,35,21,'先攻','lance','ochre','頭盔裡有一枚空心的銅舌，舉槍時會響。');
species('oath','5','誓盾長衛',254,46,27,'鐵壁','pavise','blue','長盾上還看得見磨掉一半的城徽。');
species('quarry','6','斷柱石人',384,54,33,'鐵壁','column','chalk','身上每一道刻痕，都和城牆上的磚縫對得起來。');
species('howler','8','霜鬃雙狼',228,44,22,'連擊','mane','ice','風雪掩住了足音，兩對耳朵卻還豎著。');
species('gateknight','9','玄羽騎士',724,94,65,'先攻','wings','violet','披風下伸出一對翅膀，從來沒有拍動過。');
species('halberd','rime','雪線戟兵',555,71,54,'先攻','halberd','ice','雪地上有一道戟尖拖出的長痕。');
species('citadel','rime','城垛重衛',960,93,79,'鐵壁','rampart','blue','城垛有時也會換崗。');
species('glacier','6','冰川背山獸',1200,100,71,'鐵壁','summit','ice','肩頭那座雪山，幾十年間往西移了三尺。');
species('prism','1','稜晶史萊姆',64,15,17,'鐵壁','crystal','ice','外殼照得見人影，裡頭還是軟的。');
species('thorncap','3','針冠傘',94,23,10,'蝕毒','needles','moss','針尖掛著綠色的露。');
species('courier','7','驗信的亡魂',215,28,25,'穿甲','satchel','indigo','一條磨白的背帶懸在半空。');

habitat(L,'courier',50,81);
habitat(L,'bellguard',72,35);
habitat(L,'quarry',56,18);
habitat(L,'howler',64,18);
habitat(ridge,'howler',8,26);
habitat(ridge,'gateknight',19,12);
habitat(ridge,'halberd',19,23);
habitat(ridge,'citadel',25,15);
habitat(ridge,'glacier',13,15);
// Side clearings and broken formations, never a second wall across a pass.
habitat(L,'prism',65,51);
habitat(L,'thorncap',56,40);
habitat(L,'1',63,40,54,33,62,17);
habitat(L,'oath',66,35);
habitat(L,'2',57,19);
habitat(ridge,'prism',13,35,22,19);
habitat(ridge,'1',10,33,16,18);
habitat(ridge,'2',27,14);
habitat(ridge,'4',24,36);
habitat(ridge,'bellguard',11,16);
habitat(ridge,'oath',24,19);

// The same silhouettes reappear across borders. Only the locations below
// are authored, so an old encounter never rerolls after a save or rewind.
species('moss','1','青苔史萊姆',44,14,7,'','sprout','moss','背上的嫩葉跟著日光轉，水退了就留在岸上。');
species('cinder','1','赤紅史萊姆',38,22,4,'先攻','flame','ember','火星縮回去的那一瞬，牠已經跳起來了。');
species('quicksilver','gild','白金史萊姆',12,5,60,'鐵壁','jewel','silver','滴落的金屬在地上滾了很遠，沒有散開。');
species('regent','1','王冠史萊姆',242,38,18,'連擊','crown','royal','兩團凝膠輪流頂著同一頂王冠。');

species('sickle','2','鉤爪蝠',72,23,9,'先攻','claws','coral','獵物還沒抬頭，就已經聽見布料撕開的聲音。');
species('mantle','2','斗篷蝠',150,37,17,'連擊','forktail','violet','收攏時像一件掛錯地方的外套，尾尖有兩支針。');
species('orebat','2','礦燈蝠',244,48,24,'先攻','lamp','ochre','工人數到多出一盞燈時，都會低下頭。');
species('veiled','3','垂紗鬼傘',211,40,20,'蝕毒','veil','lilac','菌褶垂到地上，像祭典那夜的新娘。');
species('logcap','3','古木寄生傘',382,56,27,'蛻殼','log','bark','枯樹上多一圈年輪，傘下就多一層空殼。');
species('duelist','4','雙刀遺骨',222,40,23,'連擊','scimitars','coral','其中一把刀比另一把晚鏽了一年。');
species('ossuary','4','背棺骸兵',377,59,34,'鐵壁','coffin','violet','棺木裡的敲擊聲，跟士兵的腳步剛好錯開。');
species('antler','4','鹿角葬衛',1450,124,84,'鐵壁','antlers','moss','鹿角上纏著最後一任獵人的腰帶。');
species('vigil','5','巡夜火兵',354,57,31,'先攻','torch','ember','城裡的火都熄了，只剩巡夜人的那一支。');
species('canon','5','白袍禁軍',505,71,41,'鐵壁','mitre','chalk','盔甲裡還穿著教堂的白袍。');
species('furnace','6','行爐巨像',515,63,40,'蛻殼','chimney','ember','胸口積了好幾十年的爐渣。');
species('tidewife','7','捧燭幽魂',211,24,24,'穿甲','candles','lilac','手裡的燭火朝下燃燒。');
species('mourner','7','黑紗哭靈',316,30,32,'穿甲','hood','violet','風從紗的內側吹出來，帶著潮濕的花香。');
species('choir','7','無面唱詩者',423,36,42,'穿甲','halo','chalk','禮拜堂空了很久，高音部卻還很整齊。');
species('deepghost','7','沉錨怨靈',752,46,58,'穿甲','anchor','indigo','鐵錨拖過石板，響聲卻從遠海傳來。');
species('chain','8','鎖鏈獄犬',409,57,34,'連擊','chain','ember','每顆頭都以為另一頭才是牽繩的人。');
species('groveking','beast','噬月森王',714,85,46,'先攻','bough','moss','背脊上的樹比樹海裡任何一株都要老。');
species('slagwyrm','wyrm','赤砂熔龍',705,84,53,'連擊','sails','coral','連背鰭都被熱風燒穿了。');
species('rivet','scarab','鉚釘金龜',581,87,38,'連擊','rivet','ochre','咬合兩次，鐵軌上就多一枚鉚釘。');
species('anvil','scarab','鐵砧兜蟲',1030,119,54,'蛻殼','pincers','blue','溫度降下來，鐵砧底下才伸出六隻腳。');
species('vine','nettle','絞藤花妖',342,49,28,'蝕毒','tendrils','coral','紅藤沿著最溫暖的脈搏往上爬。');
species('funeral','nettle','送葬大王花',1450,104,68,'蝕毒','bloom','violet','開花的時候，整座林子像在送葬。');
species('saw','skate','鋸吻飛鰩',148,33,18,'先攻','saw','ice','浪頭上總有一道筆直的切口。');
species('moonray','skate','滿月帆鰩',670,91,47,'先攻','moon','indigo','只有在牠經過的時候，海上才有兩輪月亮。');

// Open country. A royal slime lives in a hollow close to home. Its small
// relatives still live in the deep forest and the last courtyard.
habitat(L,'moss',45,61,40,54,74,60,35,66,18,56);
habitat(L,'cinder',77,65,85,57,94,57);
habitat(L,'regent',13,63,51,66);
habitat(L,'quicksilver',19,54,86,27);
habitat(L,'1',15,51,24,64,26,31,91,27,96,55);
habitat(L,'sickle',32,63,39,52,81,64);
habitat(L,'mantle',27,64,90,53,94,60);
habitat(L,'thorncap',43,52,89,63);
habitat(L,'veiled',25,65,96,60);
habitat(L,'logcap',12,54,19,51);
habitat(L,'bellguard',37,66);
habitat(L,'duelist',30,42,40,33);
habitat(L,'ossuary',24,30,32,29);
habitat(L,'oath',40,28);
habitat(L,'canon',21,26,90,29);
habitat(L,'vigil',92,35);
habitat(L,'mourner',89,26);
habitat(L,'choir',98,24);
habitat(L,'deepghost',13,12);
habitat(L,'chain',95,26);
habitat(L,'4',96,31);
habitat(L,'3',21,58,42,62);
habitat(L,'5',19,25);
habitat(L,'2',32,32,92,62);

// Under the mountain and in the ash cathedral.
habitat(D,'mantle',57,36);
habitat(D,'orebat',10,26,18,33);
habitat(D,'veiled',60,32,55,37);
habitat(D,'logcap',12,31,26,19);
habitat(D,'bellguard',50,42,60,37);
habitat(D,'duelist',16,32,54,26,62,23);
habitat(D,'oath',34,27,26,29,15,11);
habitat(D,'quarry',22,11,59,17);
habitat(D,'tidewife',53,21,30,14);
habitat(D,'mourner',58,10);
habitat(D,'howler',56,29);
habitat(D,'chain',60,15);
habitat(D,'prism',16,10,23,13,53,40);
habitat(D,'cinder',18,13);
habitat(D,'1',21,14);
habitat(D,'4',51,37);
habitat(D,'3',56,36);
habitat(ash,'canon',14,15,17,25);
habitat(ash,'furnace',17,22);
habitat(ash,'choir',22,14,11,13);
habitat(ash,'mourner',8,26,25,28);
habitat(ash,'chain',17,18);
habitat(ash,'2',13,16,23,13);
habitat(ash,'4',19,15);
habitat(ash,'tidewife',21,16);

// Frontier landings have food chains of their own. Small prey shares
// the shelters with the late-game guardians, off the critical route.
habitat(forgeLand,'rivet',19,18);
habitat(forgeLand,'anvil',33,11,31,17);
habitat(forgeLand,'furnace',19,26);
habitat(forgeLand,'slagwyrm',29,29);
habitat(forgeLand,'mourner',9,25);
habitat(forgeLand,'cinder',14,19,27,21,37,15);
habitat(forgeLand,'scarab',12,16,29,15);
habitat(forgeLand,'orebat',22,20,38,20);
habitat(forgeLand,'6',24,23);
habitat(forgeLand,'2',28,18);
habitat(forest,'vine',40,14);
habitat(forest,'funeral',14,20,27,10);
habitat(forest,'antler',16,26);
habitat(forest,'chain',40,26);
habitat(forest,'groveking',23,29);
habitat(forest,'moss',18,22,34,11);
habitat(forest,'1',33,12);
habitat(forest,'3',22,17,32,27);
habitat(forest,'thorncap',19,21,31,13);
habitat(forest,'nettle',24,22);
habitat(forest,'veiled',21,24);
habitat(sea,'saw',11,20,20,30);
habitat(sea,'moonray',31,41);
habitat(sea,'deepghost',12,41);
habitat(sea,'skate',15,22,28,33,24,46);
habitat(sea,'1',21,23,16,27,19,46);
habitat(sea,'moth',29,18,29,35);
habitat(sea,'2',14,34);
// Two silhouettes found only in the shade of the western herb garden.
species('moonbud','1','月芽史萊姆',28,10,4,'','moonbud','lilac','花瓣沾了水就發亮。受到驚嚇時，牠總往老藥圃跑。');
species('woodward','4','巡林骨兵',82,20,12,'','woodward','moss','枝條穿過了空著的眼窩。走到小徑盡頭，總會停下來看看花。');
rect(L,42,55,7,2,'.',0);
path(L,'+',0,[40,57,47,57,47,59],0);
rect(L,47,52,3,2,'.',0);
path(L,'.',0,[42,53,47,53],0);
rect(L,48,54,1,1,'i',0);
rect(L,44,53,1,1,'i',0);
rect(L,46,54,1,1,'~',0);
named(L,44,56,5,2.7,'採藥小徑','樹枝間晾著一束束淡紫色的傘。');
named(L,48,52,3,2.3,'月白藥圃','石槽裡的水珠，正沿著苔痕往高處爬。');
for(const x of [46,45,44])put(L,x,57,'forage',{name:'風乾的紫傘',part:'3'});
put(L,43,57,'p');put(L,42,57,'d');
put(L,41,57,'cache',{name:'藥師的樺皮箱',text:'一排比小指還細的玻璃瓶。瓶口還留著蜂蜜的甜味。生命上限與生命 +15',hp:15});
put(L,49,52,'cache',{name:'月白花蜜',text:'盛花蜜的小杯子底下，有人刻了兩個字。給妳。攻擊 +1，生命上限與生命 +10',atk:1,hp:10});
tale(L,47,52,'sign','倒著走的水','「把月白花帶到落潮燈，種在西岸。等水珠往回跑，就知道你的齒輪落在哪兒了。」\n\n小字擠在最下面。「爸，花沒有沉下去耶。」');
habitat(L,'moonbud',46,56);
habitat(L,'woodward',42,55);
bindFauna();

// Each predator owns a quiet patch of habitat. Recheck the occupants
// at draw time so retreat, victory and rewind require no terrain writes.
const rookeries=new Map();
for(const o of [...things.values()].filter(o=>o.profile&&(bosses[o.k]||['beast','wyrm'].includes(o.k)))){
 for(let dx=-5;dx<=5;dx++)for(let dy=-5;dy<=5;dy++){
  if(dx*dx+dy*dy>25||!within(rooms[o.r],o.x+dx,o.y+dy))continue;
  const key=idAt(o.r,o.x+dx,o.y+dy);
  if(!rookeries.has(key))rookeries.set(key,[]);
  rookeries.get(key).push(o.id)
 }
}
function quietGrove(id){
 return rookeries.get(id)?.some(n=>!s.taken[n]&&!s.spared[n])||false
}
