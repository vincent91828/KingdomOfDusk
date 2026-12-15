// Fixed encounter profiles. Stable tile IDs preserve old progress and loot.
const beyond={
 rime:['雪甲衛',265,49,38,'鐵壁','霜銀甲片'],
 scarab:['焦鐵蟲',137,33,14,'連擊','焦金殼'],
 nettle:['瘴花妖',125,23,13,'蝕毒','瘴花髓'],
 skate:['逐浪鰩',62,16,7,'先攻','潮光翅'],
 winter:['極北的霜王',1520,115,97,'鐵壁','霜王鐵冠'],
 phoenix:['焚日不死鳥',1450,143,68,'先攻','不死火羽'],
 mother:['千根之母',2130,106,69,'蝕毒','萬年樹心'],
 abyss:['吞月鯨',1480,68,76,'穿甲','蝕月鯨骨'],
 sleeper:['眠龍伊薩',2360,180,106,'古龍','眠龍心鱗'],
 hollow:['無星的鐘匠',4100,195,128,'逆時','遺失的明日']
};
for(const [id,row] of Object.entries(beyond)){enemies[id]=[...row.slice(0,5),id];drops[id]=row[5]}
const farDrops=new Set(['winter','phoenix','mother','abyss','sleeper','hollow']);
Object.assign(bosses,{
 winter:{titles:['冰鎧','冰瀑','極寒'],hint:'六成時再覆一層冰甲。三成時冰甲碎裂，改為連擊。',relic:'bellows',gift:'東境的風箱使第二層冰甲無法凝結。'},
 phoenix:{titles:['火羽','燎原','焚日'],hint:'六成起每輪加攻，三成時開始雙擊。',relic:'frostglass',gift:'霜玻璃封住升溫，最後一階段只會攻擊一次。'},
 mother:{titles:['花苞','毒針','孢子雨'],hint:'每次反擊附加毒傷，六成後毒性增強，三成起連擊。',relic:'saltrose',gift:'南海的鹽薔薇吸走了所有毒素。'},
 abyss:{titles:['暗潮','月落','葬舟'],hint:'穿甲，六成時開始連擊，三成時單次重擊。',relic:'bark',gift:'萬根樹皮吸收鯨鳴，使穿甲失效。'},
 sleeper:{titles:['閉目','龍息','振翼'],hint:'六成後提升攻擊。三成起每次反擊兩下。',relic:'tusk',gift:'鯨牙封住了龍息，龍的攻擊降低 32。'},
 hollow:{titles:['停擺','逆行','最後一秒'],hint:'六成時攻防同升。三成時卸甲連擊，攻擊逐輪增加。',relic:'sunhour',gift:'日晷為你爭取最後一秒，終段不再連擊。'}
});
Object.assign(patterns,{
 emberblade:{name:'煉霞刀',slot:0,atk:9,cost:{scarab:1,skate:1},text:'攻擊 +9。潮光和焦金交織的薄刃。',find:'scarab'},
 mosscloak:{name:'千葉衣',slot:1,def:8,cost:{nettle:1,2:1},text:'防禦 +8，免疫蝕毒。',find:'nettle'},
 brine:{name:'鹽晶耳環',slot:2,cost:{skate:1,1:2},text:'無視敵人 15% 防禦，向下取整。',find:'skate'},
 thornmail:{name:'冬棘鎧',slot:1,def:13,cost:{rime:1,nettle:1},text:'防禦 +13，每次所受傷害降低 15%，小數捨去。',find:'rime'},
 flint:{name:'碎星戒',slot:2,cost:{rime:1,scarab:1,6:1},text:'無視敵人 25% 防禦，可與其他穿透相加。',find:'rime'},
 gale:{name:'海鳴弓刃',slot:0,atk:13,cost:{skate:2,8:1,nettle:1},text:'攻擊 +13，每第四次出手再追擊一次。',find:'8'},
 eclipseMail:{name:'長夜聖衣',slot:1,def:18,cost:{winter:1,mother:1},text:'防禦 +18，免疫蝕毒，受到的傷害降低 25%。',find:'winter'},
 dawn:{name:'破曉雙劍',slot:0,atk:22,cost:{phoenix:1,abyss:1},text:'攻擊 +22，每第三次出手再追擊一次。',find:'phoenix'},
 ashRing:{name:'返魂指環',slot:2,cost:{mother:1,phoenix:1},text:'攻擊、防禦各 +12。擊殺後回復 60 HP。',def:12,atk:12,find:'mother'},
 iceglass:{name:'碎月之鏡',slot:2,cost:{winter:1,abyss:1},text:'無視敵人 40% 防禦。',find:'abyss'},
 dragon:{name:'龍心墜',slot:2,cost:{sleeper:1,scarab:1},text:'防禦 +10，所有傷害降低 20%，可與其他減傷相乘。',def:10,find:'sleeper'},
 forever:{name:'第八日',slot:2,atk:23,def:23,cost:{hollow:1},text:'攻擊、防禦各 +23。鐘錶背面刻著她的生日。',find:'hollow'}
});
const radiusSteps=[[10,23,9,3],[15,47,15,6],[20,78,20,10],[26,126,28,15],[32,185,39,21],[40,310,54,28],[48,505,72,38],[58,835,93,54],[68,1390,122,73],[80,2460,157,99]];
function radialCurve(radius){
 const i=radiusSteps.findIndex(t=>radius<=t[0]);
 if(i===0)return radiusSteps[0].slice(1);
 if(i<0)return radiusSteps.at(-1).slice(1);
 const a=radiusSteps[i-1],b=radiusSteps[i],v=(radius-a[0])/(b[0]-a[0]);
 return [a[1]*Math.pow(b[1]/a[1],v),a[2]+(b[2]-a[2])*v,a[3]+(b[3]-a[3])*v]
}
function radiusOf({x,y,r}){
 if(!r)return Math.hypot(x-60,y-60);
 if(r===1)return Math.min(29+Math.hypot(x-60,y-40)*.52,24+Math.hypot(x-38,y-44)*.57,36+Math.hypot(x-16,y-10)*.45);
 if(r===5)return 42+(33-y)*.47;
 const a=rooms[r].axis;
 return a?a.start+Math.hypot(x-a.x,y-a.y)*a.slope:42
}
const breeds={
 1:[1,1,1],2:[.88,1.05,.92],3:[1.16,1.02,.97],4:[1,1,1.12],5:[1.13,1.07,1.15],
 6:[1.27,1,1.23],7:[.74,.46,.98],8:[.96,.86,.97],9:[1.6,1.35,1.48],
 gild:[1,1,1],frost:[.92,1,.96],mimic:[.85,.89,.88],moth:[.91,.44,.91],
 rime:[1.04,.96,1.34],scarab:[.88,1.06,.78],nettle:[1.26,.88,1],skate:[.83,1.06,.93]
};
function bindRanks(){
 for(const o of things.values()){
  const mon=enemies[o.k];if(!mon)continue;
  o.radius=radiusOf(o);
  const f=breeds[o.k],curve=radialCurve(o.radius);
  const vals=o.fixed||(f&&o.radius>10?curve.map((n,i)=>Math.max(mon[i+1],Math.round(n*f[i]))):mon.slice(1,4));
  o.profile=[mon[0],...vals,...mon.slice(4)]
 }
}
function specimen(k,x,y,r=s.room){
 const o=Number.isInteger(x)&&Number.isInteger(y)?things.get(idAt(r,x,y)):null;
 return o?.k===k?o.profile:enemies[k]
}
function atFoe(o,kit=s.gear){return duel(o.k,o.x,o.y,kit,o.r)}
function treasure(r,x,y,key,name,a,d,h,extra=''){
 const reward=[a?'攻擊 +'+a:'',d?'防禦 +'+d:'',h?'生命上限與目前生命 +'+h:'',extra].filter(Boolean).join('，');
 relics[key]=[name,reward,a,d,h];loot(r,x,y,key)
}
function guard(r,x,y,k,...fixed){return put(r,x,y,k,fixed.length?{fixed}:{})}
function setGuard(r,x,y,...fixed){things.get(idAt(r.id,x,y)).fixed=fixed}
function supply(r,x,y,n){put(r,x,y,'spring',{amount:n,name:'泉水瓶'})}
function frontierGate(x,y,r,u,v,dx,dy){
 const gate=door(L,x,y,'border',r,u,v);
 gate.name=r.title;gate.bearing=r.axis.bearing;
 door(r,u-dx,v-dy,'out',L,x-dx,y-dy)
}
things.get(idAt(0,62,59)).story='北橋的雪甲擋得住爪子。東礦的赤鐵割得開硬殼。西邊有救命的果子，南邊有穿得透盔甲的潮針。\n\n四個送信的孩子分頭去，黃昏前總會在火旁重逢。';
things.get(idAt(0,60,78)).story='東邊那段棧橋在霧裡。往西走到繫船的石柱，腳下的船會把你帶到沉月群島。';
treasure(L,62,50,'buckler','北關圓盾',0,2,0);
treasure(L,72,58,'file','礦工的銼刀',2,0,0);
treasure(L,47,60,'fig','蜜色山果',0,0,45);
treasure(L,58,70,'pin','潮針',0,0,0,'無視 1 點防禦');
treasure(L,61,39,'pauldron','舊軍團肩甲',0,4,0);
treasure(L,87,57,'lance','貫岩槍',5,0,0);
treasure(L,31,58,'plum','長青果',0,0,80,'擊殺後回復 3 HP');
supply(L,61,58,65);
for(const g of [[60,43,78,21,13],[74,60,46,15,6],[35,66,108,24,14],[60,28,390,61,40],[60,21,735,82,50],[29,28,515,73,40],[17,19,800,87,49],[36,51,427,71,37],[99,54,492,66,34],[46,28,905,94,59],[79,62,66,19,10],[33,60,140,32,18]])setGuard(L,...g);
setGuard(ash,17,9,805,87,49);
for(let y of [55,56,57,59,60,61,62,63,65,66])if(!things.has(idAt(0,83,y)))rect(L,83,y,1,1,'#',2);
rect(L,83,58,1,1,'+',2);path(L,'.',0,[81,64,85,64,85,65],2);
guard(L,83,58,'scarab',126,31,14);guard(L,83,64,'6',153,28,21);
for(let y of [57,60,61,62,63,64,65,67])rect(L,37,y,1,1,'#',0);
guard(L,36,58,'nettle',132,23,13);guard(L,37,66,'4',116,27,17);
rect(L,37,59,1,1,'.',0);barrier(L,'#',36,59,36,57);
tale(L,40,59,'sign','藥師的木牌','瘴花的毒會越積越深。等東礦的快刀送到，再回來也不遲。南側林間還有一支白骨巡隊。');
tale(L,78,58,'m','沾灰的包裹','焦鐵蟲每次都咬兩口。到北橋後面領副肩甲再過來吧，或者試試南邊那條舊礦軌。');
tale(L,61,47,'sign','守橋人的筆記','骨甲把薄刃都崩出了缺口。我把東邊帶來的銼刀留在園子裡了。船上的潮針也能穿過骨縫。');
fire(L,77,61,'梨園');fire(L,41,60,'林邊小徑');fire(L,59,48,'南岸哨火');
rect(L,56,76,4,1,'-',6);fire(L,59,75,'候潮碼頭');
tale(L,57,75,'sign','航路牌','棧橋西端的小渡船每天都往南走。島上的人習慣把鰩翅磨成薄片，專門拿來對付重甲。');
rect(L,54,46,3,4,'#',0);rect(L,55,46,1,5,'.',0);
guard(L,55,49,'sleeper');
treasure(L,55,47,'sundial','眠龍的寶玉',11,9,90);
tale(L,54,51,'grave','山背的鱗片','村子靠著的山，每過一百年就會翻身。孩童說牠怕海裡那根白色的長牙。');
rect(L,64,32,1,2,'+',4);
path(L,'+',0,[97,58,104,58],2);path(L,'+',0,[12,65,8,65],0);
const ridge=region('霜冠長城',39,47,9),forgeLand=region('赤砂爐谷',49,37,10),forest=region('萬根樹海',49,41,11),sea=region('沉月群島',45,58,6,'~'),vaultSky=region('第零鐘樓',25,28,12);
ridge.axis={start:28,x:19,y:41,slope:1.23,bearing:'北'};
forgeLand.axis={start:44,x:5,y:18,slope:.83,bearing:'東'};
forest.axis={start:52,x:43,y:20,slope:.69,bearing:'西'};
sea.axis={start:21,x:22,y:4,slope:1.07,bearing:'南'};
frontierGate(64,32,ridge,19,41,0,-1);frontierGate(104,58,forgeLand,5,18,1,0);
frontierGate(8,65,forest,43,20,-1,0);frontierGate(56,76,sea,22,4,0,1);
things.get(idAt(sea.id,22,3)).to=[0,57,76];
// Branching fortress, broken service rails, living forest and tidal crossings.
{
 const r=ridge;
 rect(r,7,35,25,8,'.');path(r,'+',0,[19,42,19,36,9,36,9,31]);
 rect(r,6,29,8,6,'.');rect(r,25,29,8,6,'.');path(r,'+',0,[28,37,28,30,33,30]);
 rect(r,4,21,31,7,'~',6);rect(r,18,20,3,15,'w');rect(r,19,20,1,15,'+',9);
 rect(r,8,20,1,9,'-',9);rect(r,30,20,1,9,'=',6);
 rect(r,5,15,29,6,'.');path(r,'+',0,[8,20,8,17,30,17,30,20]);
 rect(r,10,12,7,4,'.');rect(r,22,12,7,4,'.');
 rect(r,17,11,5,5,'w');rect(r,19,6,1,12,'+',9);
 rect(r,15,4,9,5,'.');rect(r,19,4,1,5,'+',9);
 path(r,'.',0,[13,32,16,32,16,29],9);put(r,15,32,'crack');
 fire(r,18,40,'凍土營盤');fire(r,21,17,'北風堡');
 scatter(r,'!',[16,39,22,39,7,30,11,30,27,32,31,32,11,18,27,18,17,6,21,6,18,10,20,10]);
 tale(r,21,39,'sign','長城輪值表','破不開雪甲，就往東尋赤鐵、往南尋鰩翅。\n\n西塔的木橋還在，東塔下卻只剩淺水。');
 tale(r,27,31,'grave','鑲在城垛的玻璃','鐵匠洛恩曾用谷底的風箱熔化王的冰甲。有人問他怎麼還留著一塊冰，他說是要拿去滅火的。');
 tale(r,9,19,'m','無星夜哨','凌晨之前，地下船塢西北的礦道常傳出第零聲鐘響。送貨的孩子說，他在紫晶裡找到了通往那裡的階梯。');
 guard(r,19,32,'rime',216,42,34);guard(r,8,26,'8',228,44,22);guard(r,30,24,'frost',248,51,26);
 guard(r,19,23,'rime');guard(r,13,15,'6');guard(r,25,15,'rime');guard(r,19,12,'9',724,94,65);guard(r,19,9,'winter');
 treasure(r,9,31,'visor','雪盔',0,4,0);treasure(r,16,29,'rivets','寒鐵扣',0,5,0);
 treasure(r,13,13,'aegis','城門大盾',0,8,25);treasure(r,25,13,'frostglass','霜玻璃',0,6,25);
 treasure(r,19,5,'starhelm','星紋甲',2,10,60);
 supply(r,23,37,90);supply(r,8,16,140);
 named(r,19,11,10,9,'冰封王座','冰層底下像是有一座倒過來的王城。');
 named(r,19,25,15,5,'結霜的護城河','東邊的水淺得看得清靴印。')
}
{
 const r=forgeLand;
 oval(r,8,18,5,6,'.');rect(r,12,16,5,5,'.');trail(r,[5,18,15,18],0);
 path(r,'.',0,[9,14,9,8,22,8,22,14]);rect(r,6,5,7,5,'.');rect(r,19,5,7,5,'.');
 path(r,'+',0,[9,22,9,29,19,29,19,23,24,23]);oval(r,16,29,5,3,'.');rect(r,22,14,8,11,'.');
 rect(r,16,12,6,11,'~',10);rect(r,16,18,7,1,'-',10);
 rect(r,30,17,8,1,'+');rect(r,36,12,8,12,'.');
 path(r,'.',0,[26,14,26,11,33,11,33,7,37,7],10);
 path(r,'.',0,[26,24,26,29,36,29,36,26,40,26],10);
 rect(r,35,5,5,5,'.');rect(r,38,25,6,6,'.');
 fire(r,7,20,'熔爐西口');fire(r,27,16,'絞盤台');
 scatter(r,'!',[7,15,7,22,12,17,12,19,15,28,21,20,25,19,27,19,37,14,37,20,42,16,42,18]);
 tale(r,8,16,'m','礦車班次','北線的爐門熔死了，要用斷界之斧。南線鬧鬼，中線正在餵蟲。三班都停開。');
 tale(r,23,15,'sign','餵鳥須知','北邊城牆東塔的霜玻璃，能讓火鳥的羽毛結冰。牠飛得比影子還快。');
 tale(r,10,29,'grave','技師的墓誌','當年替他下葬時，有人聽見礦井最深處又傳來了推車聲。');
 put(r,14,8,'seal');guard(r,19,18,'scarab');guard(r,9,25,'7',305,39,31);
 guard(r,19,26,'6',498,65,41);guard(r,33,11,'scarab');guard(r,29,29,'wyrm',705,84,53);
 guard(r,31,17,'scarab');guard(r,35,17,'phoenix');
 treasure(r,8,6,'flux','紅銅砥石',4,0,0);treasure(r,16,28,'crucible','迷你坩堝',5,0,0);
 treasure(r,22,6,'spark','爐心鑰',6,0,0);treasure(r,37,7,'bellows','矮人的風箱',8,0,0);
 treasure(r,41,27,'obsidian','黑曜刃',6,2,0);treasure(r,41,17,'heartfire','白焰',10,2,60);
 supply(r,24,20,150);
 named(r,37,16,9,10,'白焰巢','火山口有兩排羽毛織成的吊床。');
 named(r,16,29,10,5,'葬車道','礦車只往山谷裡走，沒有回程的軌道。')
}
{
 const r=forest;
 oval(r,40,20,5,5,'.');oval(r,33,29,6,5,'.');oval(r,34,10,6,5,'.');oval(r,21,20,5,5,'.');
 path(r,'+',0,[44,20,40,20,40,10,33,10,24,10,24,18]);
 path(r,'+',0,[40,21,40,29,32,29,20,29,20,23]);
 rect(r,27,18,9,5,'#');rect(r,25,20,12,1,'i');rect(r,29,20,4,1,'.');
 path(r,'.',0,[30,20,30,16],11);rect(r,30,17,1,2,'i');
 path(r,'+',0,[21,20,9,20],11);oval(r,8,20,4,6,'.');
 path(r,'.',0,[17,20,17,9,12,9,12,6],11);
 path(r,'.',0,[16,20,16,32,10,32,10,29],11);
 oval(r,13,7,4,3,'.');oval(r,11,31,4,3,'.');
 fire(r,42,21,'樹洞茶屋');fire(r,19,18,'百年杉');
 scatter(r,'bloom',[36,19,36,21,29,19,31,21,26,19,26,21,11,23,7,18,7,22,23,18,40,23,34,8,14,30]);
 tale(r,39,18,'sign','迷路的藥師','向北採藥，向南取水。如果方向全忘了，找找成雙的白花，撥開它們中間的藤就好。');
 tale(r,22,22,'m','藥師的處方','這裡的毒無視鐵甲。把千葉衣披好，或把沉月群島上的鹽薔薇別在胸前，花母就傷不了你的肺。');
 tale(r,12,7,'grave','鯨鳴','樹皮捲起來，把尖端貼在耳朵上。連鯨魚都唱不穿百年杉。');
 guard(r,40,14,'nettle',365,53,30);guard(r,27,10,'nettle');guard(r,40,26,'8',388,58,34);
 guard(r,23,29,'beast',714,85,46);guard(r,17,12,'nettle');
 guard(r,16,26,'4');guard(r,14,20,'nettle');guard(r,12,20,'mother');
 treasure(r,30,16,'ginseng','人參精',0,0,85);treasure(r,33,7,'acorn','老樹果實',0,0,95);
 treasure(r,33,31,'fruitline','藥師的圍巾',0,2,65,'每次擊殺後回復 7 HP');
 treasure(r,14,7,'bark','萬根樹皮',2,3,85);treasure(r,11,30,'elder','晚開的花',4,0,55);
 treasure(r,6,20,'seed','千年種子',2,3,160);supply(r,21,18,200);supply(r,29,30,90);
 named(r,8,20,7,7,'樹海的胎心','土壤一明一暗，像一個睡著的孩子。');
 named(r,31,19,5,5,'雙花泉','白花之間，樹根托住了整片天空。')
}
{
 const r=sea;
 for(const [x,y,w,h] of [[22,6,6,4],[11,14,6,4],[31,15,6,5],[20,24,7,4],[31,34,5,5],[11,36,6,4],[22,45,5,3],[22,52,5,3]])oval(r,x,y,w,h,'.',6);
 path(r,'-',0,[22,3,22,7,18,7,18,14,11,14]);path(r,'-',0,[24,7,31,7,31,14]);
 path(r,'-',0,[11,15,11,24,20,24,31,24,31,17]);path(r,'-',0,[20,25,20,35,11,35]);
 path(r,'=',0,[34,18,38,18,38,34,31,34]);path(r,'v',0,[25,25,29,25,29,31]);
 path(r,'-',0,[12,36,12,45,22,45,31,45,31,35]);path(r,'-',0,[22,47,22,50]);
 scatter(r,'lily',[17,10,19,12,12,20,26,26,28,24,30,27,28,30,30,29,23,49,20,49]);
 scatter(r,'bloom',[25,24,25,26,28,31,30,31,20,43,23,43,11,37]);
 fire(r,23,6,'繫舟灣');fire(r,18,25,'月讀港');fire(r,23,44,'落潮燈');
 tale(r,20,6,'sign','三艘渡船','西船運鰩翅，東船運鹽，外海的船只在白花開時回來。小心，鰩總比你先動一步。');
 tale(r,12,13,'m','船員的耳環','一片潮光翅配兩顆凝膠，做成能穿過甲片的耳環。北方的士兵從來不讓我們把它帶進城。');
 tale(r,22,23,'grave','港口的葬歌','老船夫彎腰拾起漂浮的花。把鹽薔薇帶到西方，換一卷能遮住鯨鳴的樹皮。');
 guard(r,18,11,'skate',62,16,7);guard(r,28,7,'7',75,12,10);
 guard(r,11,20,'skate',145,34,19);guard(r,31,21,'8',190,35,19);
 guard(r,20,30,'skate');guard(r,12,41,'7');guard(r,31,41,'skate');guard(r,22,49,'abyss');
 treasure(r,10,12,'wave','白浪叉',2,0,0,'無視 2 點防禦');treasure(r,33,13,'silk','帆布護帶',0,2,30);
 treasure(r,20,22,'wind','順風貝',0,0,35,'每場戰鬥閃過一次攻擊');
 treasure(r,10,35,'saltrose','鹽薔薇',2,0,30,'毒傷減半');
 treasure(r,32,32,'coral','海蝕珊瑚',3,2,55,'無視 5 點防禦');
 treasure(r,22,53,'tusk','吞月鯨牙',4,5,75);supply(r,30,16,80);supply(r,24,45,180);
 named(r,22,49,11,8,'吞月海溝','海裡傳來一陣又一陣鐘聲。');
 named(r,20,24,8,6,'月讀港','退潮後，碼頭伸向兩個不同方向。')
}
rect(D,4,22,2,1,'i');rect(D,2,22,2,1,'.');
door(D,2,22,'lift',vaultSky,12,22);door(vaultSky,12,23,'out',D,3,22);
rect(vaultSky,5,16,15,9,'.');rect(vaultSky,7,4,11,7,'.');rect(vaultSky,12,9,1,14,'+');
fire(vaultSky,10,20,'零時廳');guard(vaultSky,12,12,'hollow');
for(const [x,y] of [[7,17],[17,17],[9,8],[15,8],[11,6],[13,6]])put(vaultSky,x,y,'!');
tale(vaultSky,14,20,'grave','磨掉的刻度','「四方的材料可以鑄成兩種截然不同的命運。別忘了，拆解時鐵匠會退還所有材料。」\n\n石板上有一個小小的日晷凹痕。');
treasure(vaultSky,12,6,'tomorrow','明日的發條',0,0,100,'帶回暮鐘塔，還給她');
treasure(L,55,46,'sunhour','折疊日晷',0,0,30);supply(vaultSky,16,18,320);bindRanks();
Object.assign(places,{'霜冠長城':'兩側的箭塔早已空了。寒風從橋下的碎冰間吹上來。','赤砂爐谷':'紅光從岩縫透出來。三條礦軌都通向東側爐心。','萬根樹海':'腳下的樹根彼此交疊，白花在陰影裡成對開放。','沉月群島':'群島之間有長長的棧橋，水下還有一條漁船的影子。','第零鐘樓':'牆上每一根秒針都往回走。'});
Object.assign(studies,{
 rime:[9,21,39,'城牆斑駁，甲片上卻還留著新雪。','用南方的鹽晶耳環、碎星戒來穿透厚甲。'],
 scarab:[0,78,58,'大顎有兩截，咬合時像剪斷了鐵軌。','護甲對每一下攻擊都有效。'],
 nettle:[0,40,59,'這種花以來訪的人當做土壤。','每輪毒傷增加 2，最高 28，千葉衣可以解毒。'],
 skate:[12,12,13,'鰩翅掃過水面，你才聽見船板落地的聲音。','先攻。戴上時蝕懷錶或順風貝能避開。'],
 winter:[9,27,31,'霜王將自己的心封在冰裡。','去東方爐谷找一具風箱。'],
 phoenix:[10,23,15,'新羽燙得能把它自己的巢點燃。','北境冰塔的玻璃能降低牠的溫度。'],
 mother:[11,22,22,'藥師採了一朵小花，地下的根鬚便全都醒了。','鹽薔薇與千葉衣都能解毒。'],
 abyss:[11,12,7,'牠在水底唱歌，月亮就開始缺角。','用西境的樹皮隔絕鯨鳴。'],
 sleeper:[0,54,51,'牠翻身時，村裡每一只碗都響了起來。','去南海尋找吞月鯨的牙齒。'],
 hollow:[13,14,20,'丟了明天的人，只能一直修補昨天。','盡量提高穿透和減傷，留意日晷的刻痕。']
});
const bearingLabel=o=>label(rooms[o.r],o.x,o.y);
function challenges(){
 return Object.keys(s.challenges||{}).map(id=>things.get(+id)).filter(o=>o?.profile&&!s.taken[o.id]&&!s.spared[o.id]).map(o=>({o,d:atFoe(o)})).sort((a,b)=>Number(a.d.lethal)-Number(b.d.lethal)||a.d.cost-b.d.cost)
}
function nearestCamp(o){
 const dist=p=>Math.hypot(o.x-p.x,o.y-p.y);
 return camps.filter(c=>c.r===o.r&&s.lit[c.id]).sort((a,b)=>dist(a)-dist(b))[0]
}
function crossingHint(k){
 return ({nettle:'毒傷逐輪上升，無視防禦。千葉衣可以解毒。',rime:'甲片極厚，試試南海的鹽晶。',scarab:'每次連咬兩下，北方的護甲能擋下兩次傷害。',skate:'牠會先攻。',4:'攻擊不足時，可先往東找武器，或向南尋找穿甲飾品。'})[k]
}
