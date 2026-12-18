// The smiths share a ledger. Materials come from unique, cleared encounters,
// including clears recorded by the old save format.
Object.assign(enemies,{
 gild:['琥珀露珠',66,19,10,'先攻','amber'],
 frost:['霜燈蝠',248,51,26,'先攻','frost'],
 mimic:['貪食木箱',183,39,20,'連擊','maw'],
 keeper:['巡爐狸',140,32,18,'','tanuki'],
 beast:['銜月巨獸',427,71,37,'先攻','beast'],
 wyrm:['熔爐巨蜥',492,66,34,'連擊','wyrm'],
 moth:['夜渡蛾',105,18,17,'穿甲','moth'],
 warden:['忘名的執旗者',905,94,59,'連擊','warden']
});
const drops={
 '1':'凝膠核心','2':'夜翼膜','3':'幻毒孢子','4':'蒼白骨片','5':'赤鐵碎片','6':'古代岩心','7':'殘響結晶','8':'雙生獠牙','9':'黑曜鋼',
 b:'白鹿角',c:'月潮珠',y:'不滅灰燼',Y:'鐘衛齒輪',gild:'琥珀淚',frost:'霜晶',mimic:'寶箱銅舌',keeper:'爐心炭',beast:'銜月逆鱗',wyrm:'熔核',moth:'夢絲',warden:'破曉旗纓'
};
const slots=['武器','防具','飾品','飾品'];
const patterns={
 sprout:{name:'露滴小刀',slot:0,atk:2,cost:{1:1},text:'攻擊 +2。刀身裡的露珠不會乾。'},
 bone:{name:'骨刃',slot:0,atk:4,cost:{4:2},text:'攻擊 +4。'},
 mail:{name:'赤鐵胸甲',slot:1,def:4,cost:{5:2},text:'防禦 +4。'},
 dew:{name:'凝膠護符',slot:2,cost:{1:3},text:'每次擊殺後回復 5 HP。',find:'1'},
 wing:{name:'夜行斗篷',slot:1,def:1,cost:{2:2},text:'防禦 +1。暗處的視野擴大兩格。',find:'2'},
 thorn:{name:'骨針',slot:2,cost:{4:1,3:1},text:'攻擊時忽略敵人 3 點防禦。',find:'3'},
 fang:{name:'雙牙劍',slot:0,atk:2,cost:{8:2},text:'攻擊 +2。每第三次出手追加一擊，敵人來不及反擊。',find:'8'},
 basalt:{name:'岩心重甲',slot:1,def:8,cost:{6:2,5:2},text:'防禦 +8。裝備沉重，敵人會先出手。',station:1},
 soul:{name:'噬魂戒指',slot:2,cost:{7:2,1:2},text:'擊殺後回復對手最大生命的 8%，小數捨去。',find:'7'},
 hammer:{name:'破城槌',slot:0,atk:3,cost:{6:1,4:2},text:'攻擊 +3。裝備後走向裂牆，可永久打開牆後的路。',find:'6',station:1},
 veil:{name:'幽靈紗衣',slot:1,def:2,cost:{2:2,7:1},text:'防禦 +2。穿甲傷害每擊減半，小數捨去。',station:2},
 lamp:{name:'無光之燈',slot:2,cost:{2:2,7:1},text:'讓藏在陰影中的生物和道路現形。燈底刻著一座伸向海面的木棧橋。',station:2},
 scale:{name:'逆鱗之劍',slot:0,atk:4,cost:{beast:1,5:2},text:'攻擊 +4。每失去 10% 最大生命，額外增加 2 點攻擊。',find:'beast'},
 mute:{name:'靜默長劍',slot:0,atk:3,cost:{frost:1,4:2},text:'攻擊 +3。對天生先攻的敵人，每擊傷害加倍。',find:'frost'},
 mirror:{name:'鏡月之盾',slot:1,cost:{c:1,5:2},text:'交換最終攻擊與防禦，包含身上所有裝備的加成。',find:'c'},
 mask:{name:'亡者面具',slot:2,cost:{4:2,7:1},text:'白骨斥候與幽魂會讓開道路，你仍可回來挑戰牠們。',station:2},
 axe:{name:'斷界之斧',slot:0,atk:6,cost:{wyrm:1,6:1,5:2},text:'攻擊 +6。可以永久斬開金色的封印。',find:'wyrm'},
 time:{name:'時蝕懷錶',slot:2,cost:{mimic:1,7:1},text:'每場戰鬥免受一次敵方攻擊，可與風羽披肩疊加。',find:'mimic'},
 crown:{name:'無名王冠',slot:1,cost:{9:1,b:1,y:1},text:'每發現一種秘徑或打開一處封鎖，攻防各 +1，最多各 +8。',plan:'crown'},
 amber:{name:'蜜珀墜子',slot:2,cost:{gild:1,1:1},text:'受到的總傷害減少 7 HP。',find:'gild'},
 coal:{name:'暖爐手甲',slot:1,def:3,cost:{keeper:1,3:1},text:'防禦 +3。擊殺後回復 3 HP。',find:'keeper'},
 eclipse:{name:'無晝之刃',slot:0,atk:7,cost:{moth:1,Y:1},text:'攻擊 +7。忽略敵人 5 點防禦。',find:'moth'},
 banner:{name:'曙光披風',slot:1,def:7,cost:{warden:1,2:1},text:'防禦 +7。敵人的連擊只會命中一次。',find:'warden'}
};
const smiths=[
 ['暮溪村','伊芙','「帶一顆凝膠核心來，我替你做把小刀。按 F 翻配方，拆掉裝備，料也全還你。東邊那群人，連營火都能拿來打鐵。」'],
 ['東礦口','洛恩','「礦車鑿不穿的地方，你試試用岩心。村西有一堵裂開的牆，以前常聽見裡頭傳出刮擦聲。」'],
 ['地下船塢','芙蕾','「過去的船夫常說，真正的航道只有把燈點黑了才看得見。你可以去村南的棧橋試試。」']
];
const smithSites=[[0,57,64],[0,90,59],[1,14,31]];
for(const [station,[r,x,y]] of smithSites.entries()){
 put(rooms[r],x,y,'smith',{station});put(rooms[r],x-1,y,'kiln',{station})
}
rect(L,55,63,1,1,'.',1);put(L,55,61,'1');put(L,55,63,'1');put(L,61,66,'1');put(L,58,56,'2');
put(L,79,62,'gild');put(D,19,10,'frost');put(L,94,55,'mimic');
put(L,33,60,'keeper');
tale(L,54,58,'m','鐵匠的便條','旅店南邊那座小爐是我的。把魔物身上的材料交給我，我替你打成趁手的裝備。\n\n洞裡的岩心能震開石牆，礦口的老洛恩知道怎麼鍛。至於那盞不發光的燈，得去地下船塢問芙蕾。');
tale(L,31,61,'m','野營守則','獵屋外那隻狸，愛吃凝膠核心。聽到牠拍肚皮就別再靠近，先拿食物讓牠聞聞。');
tale(L,87,58,'m','裝貨清單','抬箱子前，先看鎖孔。要是看見它眨眼，先把重甲脫了。那東西總愛趁你慢半拍時連咬兩口。');
tale(D,14,29,'m','留在船塢的布樣','幽魂的手能直穿鎧甲。夜翼蝠的薄膜織成兩層，反倒能擋下一半傷害。探路時，把活人的臉遮起來也有用。');
tale(L,36,56,'grave','塌陷的獸欄','爪痕伸過籬笆，最深的一道有半個人高。\n\n「牠還是幼獸的時候，就比拉車的馬大了。霜燈蝠會封住回音，牠最討厭那種安靜。」');
// A glade, an old quarry and discoverable dead ends off existing trails.
oval(L,36,51,2,3,'.',0);rect(L,36,53,1,3,'.',0);
rect(L,37,56,1,2,'.',0);rect(L,37,54,1,2,'.',0);rect(L,36,56,1,1,'.',0);
put(L,36,51,'beast');scatter(L,'bloom',[35,50,37,52,36,54]);
named(L,36,51,3,4,'殘月獸徑','樹皮上的爪印比人還高。');
oval(L,99,55,4,3,'.',2);path(L,'+',0,[95,58,99,58,99,55],2);
put(L,99,54,'wyrm');
tale(L,97,57,'sign','封爐令','有頭大蜥蜴把半爐鐵漿吞進了肚子。聽說那團東西還沒熄，正好能熔斷北關驛站西邊的金色封印。');
tale(L,45,38,'m','最後一張王室訂單','以黑騎士的鋼、白鹿的角、主教的灰燼，為無名之人打造王冠。\n\n每踏入一條從未被寫進國史的路，冠上就會多一顆星。',{blueprint:'crown'});
function vault(r,x,y,k){rect(r,x,y,1,1,'.');put(r,x,y,k)}
rect(L,52,54,2,1,'.',2);rect(L,52,56,1,2,'.',2);vault(L,52,55,'crack');
put(L,52,54,'cache',{name:'紫銅錨',text:'攻擊 +2，防禦 +1',atk:2,def:1});
rect(L,78,49,5,4,'.',2);rect(L,80,53,1,1,'.',2);vault(L,80,54,'crack');
put(L,80,50,'cache',{name:'星砂鑄錠',text:'攻擊 +3',atk:3});
tale(L,79,52,'grave','學徒的鉛字','第二批鐵錠已存進船塢東側的石室。旁邊的牆有條大裂縫，請別在裡頭試錘子。');
rect(D,43,24,5,5,'.',5);rect(D,48,26,2,1,'.',5);vault(D,49,26,'crack');
put(D,44,25,'cache',{name:'深海甲片',text:'防禦 +3',def:3});
rect(L,45,26,4,5,'.',4);rect(L,46,31,1,2,'+',4);vault(L,46,33,'seal');
put(L,46,28,'warden');
tale(L,48,27,'grave','失蹤者的旗幟','布上密密麻麻繡著一串名字。最後一個和村裡那位鐵匠的名字一樣。旗角仍舊繡著那頂被主教帶走的王冠。');
named(L,46,29,3,4,'遺旗之庭','風穿過鏽蝕的金屬環。');
rect(D,4,32,3,1,'.');rect(D,4,28,3,5,'.');vault(D,7,32,'seal');
put(D,5,29,'cache',{name:'遺失的王印',text:'攻擊 +2，防禦 +2',atk:2,def:2});
const phantomRoad=new Set();
for(let x=61;x<=68;x++)phantomRoad.add(idAt(0,x,77));
for(let y=78;y<=80;y++)phantomRoad.add(idAt(0,68,y));
oval(L,68,83,4,3,'.',6);
put(L,68,82,'moth',{invisible:true});put(L,68,84,'cache',{name:'靛藍珊瑚',text:'最大生命 +60，回復 60 HP',hp:60});
put(D,38,37,'moth',{invisible:true});
tale(L,70,84,'sign','消失的渡口','「夜渡蛾在船頭停下，我也停下。牠們的翅膀比船帆還薄，只有熄滅一切光，才看得到那些絲。」');
named(L,68,83,5,4,'無燈島','光走到這裡，便沉了下去。');
const studies={
 1:[0,54,58,'凝膠會填滿金屬的細縫，最適合做旅人用的輕刃。','村口的個體只要防禦達 9。遠郊的大得多。'],
 2:[1,14,29,'牠靠回聲辨路。和你碰面前，早就聽見了腳步。','先攻可由風羽披肩或懷錶抵消。'],
 3:[0,31,61,'靠近樹根時會收起傘面。孢子可以蝕穿硬骨。','先看孢子的攻擊力，護甲足夠就能擋下。'],
 4:[1,14,29,'死後還沿著昔日的路線巡哨。','戴上亡者面具就能借道。'],
 5:[0,63,39,'他們在同一個傍晚守了好幾十年。','回到昨日，衛兵會向你行禮。'],
 6:[0,54,58,'空洞的胸腔靠一顆岩心震動。','不同洞窟的岩甲厚度不同。骨針和鹽晶都能幫上忙。'],
 7:[1,14,29,'碰不到金屬，只碰得到活人的影子。','引魂燈或面具可以借道。幽靈紗衣可減傷。'],
 8:[1,62,36,'兩顆頭為了爭食，分別盯著東西兩頭。','從正南方靠近，能通過牠的視線死角。'],
 9:[0,63,34,'鎧甲上有三枚挖空的印記。','集齊三印可以借道，靜默長劍對牠尤其有效。'],
 b:[0,28,31,'借來森林裡所有鹿的影子，只在祭典現身。','靜默長劍克制先攻。獵屋附近的鹿角髮夾能安撫牠。'],
 c:[0,20,12,'河燈沿她的長髮駛往湖心。','花瓣下藏著另一條路。海鹽指環能抵擋她的歌聲。'],
 y:[5,8,15,'燒掉所有寫下日期的紙張後，只剩主教記得時間。','防禦高達 49。船塢的燈芯能吸走餘火。'],
 Y:[0,63,34,'從來不曾離開過鐘橋。','曙光披風能擋下連擊。特別留意宮中的王家鳶盾。'],
 gild:[0,54,58,'凝膠裡封著一滴琥珀。','喜歡先出手。讓牠打在披肩上。'],
 frost:[1,14,29,'翅膀邊緣凝著不會融化的冰。','能免去第一擊的裝備特別有用。'],
 mimic:[0,87,58,'箱蓋只開合兩次。第二次是為了吞下鑰匙。','以防禦抵消每一下連擊。'],
 keeper:[0,31,61,'在爐灰裡打滾，把炭球藏進尾巴。','拿一顆凝膠交換，也能得到爐心炭。'],
 beast:[0,36,56,'吞過一口月亮的古獸，耳朵聽得見一整片森林。','牠會先攻。靜默長劍讓每擊傷害加倍。'],
 wyrm:[0,97,57,'礦工用廢鐵餵大的巨蜥，睡覺時像一座火爐。','每次反擊兩下，注意減傷與防禦。'],
 moth:[0,70,84,'在海與洞窟之間遷徙，身上沾著星砂。','無光之燈能讓牠顯形。紗衣可抵穿甲。'],
 warden:[0,48,27,'在帝國的旗幟下守著一座空庭園。','他對暮火之冠的主人仍然忠心。']
};
const gearSlots=[null,null,null,null];
function journalState(){
 return {crafted:[],gear:[...gearSlots],seen:{},spared:{},smiths:{},trades:{},discoveries:{},track:null}
}
function migrate(z){
 if(!z)return z;
 if(!z.powerVersion){z.oldPowers=true;z.powerVersion=15}
 if(z.gear)return z;
 Object.assign(z,journalState());
 // Prior saves stored both peaceful and defeated encounters as "taken".
 // Credit each cleared tile once without replaying the encounter.
 let count=0;
 for(let id in z.taken)if(enemies[things.get(+id)?.k]){z.seen[id]=1;count++}
 if(count)z.legacy=count;
 return z
}
function getHaul(z=s){
 let total={},free={},victories={};
 for(let id in z.taken){
  const k=things.get(+id)?.k;
  if(!enemies[k])continue;
  total[k]=(total[k]||0)+1;
  if(!z.trades[id])victories[k]=(victories[k]||0)+1
 }
 Object.assign(free,total);
 if(Object.keys(z.trades).length)free['1']=(free['1']||0)-Object.keys(z.trades).length;
 for(let pat of z.crafted)for(let [k,n] of Object.entries(patterns[pat].cost))free[k]=(free[k]||0)-n;
 return {total,free,victories}
}
function knownPlans(z=s){
 let {total}=getHaul(z);
 return Object.keys(patterns).filter(id=>{
  const p=patterns[id];
  if(!p.find&&!p.station&&!p.plan)return true;
  return z.crafted.includes(id)||!!total[p.find]||!!z.smiths[p.station]||!!(p.plan&&z.read[idAt(0,45,38)])
 })
}
function recipeReady(id){
 if(!patterns[id]||s.crafted.includes(id)||!knownPlans().includes(id))return false;
 const {free}=getHaul();
 return Object.entries(patterns[id].cost).every(([k,n])=>(free[k]||0)>=n)
}
function countSecrets(){
 return Object.keys(s.discoveries).length+['well','vine','tide','light','glass'].filter(k=>s.read[k]).length;
}
function stats(gear=s.gear,life=s.hp){
 let atk=s.atk,def=s.def,pierce=0;
 for(let id of gear){let p=patterns[id];if(!p)continue;atk+=p.atk||0;def+=p.def||0}
 if(gear.includes('scale'))atk+=2*Math.floor(10*(s.max-life)/s.max);
 if(gear.includes('crown')){let n=Math.min(8,countSecrets());atk+=n;def+=n}
 if(gear.includes('mirror'))[atk,def]=[def,atk];
 if(gear.includes('thorn'))pierce+=3;
 if(gear.includes('eclipse'))pierce+=5;
 if(s.bag.includes('pin'))pierce++;
 if(s.bag.includes('wave'))pierce+=2;
 if(s.bag.includes('coral'))pierce+=5;
 const ratio=(gear.includes('brine')?15:0)+(gear.includes('flint')?25:0)+(gear.includes('iceglass')?40:0);
 return {atk,def,pierce,ratio}
}
function wornWith(id,pos,kit=s.gear){
 const p=patterns[id];
 if(!p||![0,1,2,3].includes(pos)||p.slot!==Math.min(2,pos))return null;
 let out=kit.map(x=>x===id?null:x);out[pos]=id;return out
}
function commitGear(op,id,pos){
 if((op==='craft'||op==='break')&&!canForge())return false;
 let kit;
 if(op==='craft'){
  if(!recipeReady(id))return false;
  if(pos!=null){kit=wornWith(id,pos);if(!kit)return false}
  checkpoint();s.crafted.push(id);
  if(kit)s.gear=kit
 }else if(op==='break'){
  if(!s.crafted.includes(id))return false;
  checkpoint();s.crafted=s.crafted.filter(x=>x!==id);s.gear=s.gear.map(x=>x===id?null:x)
 }else if(op==='equip'){
  if(!s.crafted.includes(id)||s.gear[pos]===id)return false;
  kit=wornWith(id,pos);if(!kit)return false;checkpoint();s.gear=kit
 }else if(op==='remove'){
  if(!id||s.gear[pos]!==id)return false;
  checkpoint();s.gear[pos]=null
 }else return false;
 reveal();update();storeGame();if(op!=='craft')fx(op==='break'?'gear':'equip');return true
}
function findChanges(old){
 return knownPlans().filter(id=>!old.includes(id)).map(id=>patterns[id].name)
}
function markEncounter(o){
 if(!o||!enemies[o.k]||o.k==='mimic'&&!s.seen[o.id])return;
 if(!s.seen[o.id]){s.seen[o.id]=1;dirty=true}
}
function fieldGuide(species){
 return (habitats[species]||[]).filter(o=>s.seen[o.id]||s.taken[o.id]||atlas.passages?.[o.id]||atlas.field?.[o.k]?.[o.id])
}
function trackedSpecies(){
 if(!s.track||fieldGuide(s.track).length)return s.track;
 // Legacy tracking used the family; prefer a sighting the player has made.
 return Object.keys(bestiary).find(id=>bestiary[id].family===s.track&&fieldGuide(id).length)||null
}
function smithWelcome(o){
 let plans=knownPlans();if(!s.smiths[o.station]){
  checkpoint();s.smiths[o.station]=1;
  remember('smith'+o.station,smiths[o.station][1]+'的爐印',smiths[o.station][2]);storeGame()
 }
 let learned=findChanges(plans);
 forgeUI('forge',learned.length?knownPlans().find(id=>learned.includes(patterns[id].name)):null,learned.length?'新配方　'+learned.join('、'):'',o.station)
}
function breach(o){
 let crack=o.k==='crack',tool=crack?'hammer':'axe',name=crack?'龜裂的石壁':'金色封印';
 const use=()=>{
  if(!s.gear.includes(tool))return;
  closeDialog();checkpoint();s.discoveries[o.id]=1;collect(o.x,o.y);
  place(o.x,o.y);flash(o.x,o.y,'#ffe397');sceneryEvent(crack?'wall':'seal',o.x,o.y);fx('wall');toast(crack?'石縫後面露出一條路。':'封印碎成了金色的微光。');storeGame()
 };
 if(s.gear.includes(tool)){use();return}
 const info=crack?'石壁裡有空洞，裂紋沿著舊鑿痕往上爬。東礦口的鐵匠或許知道怎麼打開。':'金屬裡封著一道火。印記的形狀和東礦山的巨蜥一模一樣。';
 remember('barrier'+o.id,name,info);
 let opts=[['離開',closeDialog]];
 if(s.crafted.includes(tool))opts.unshift(['換上'+patterns[tool].name+'並打開',()=>{commitGear('equip',tool,0);use()}]);
 else if(knownPlans().includes(tool))opts.unshift(['查看'+patterns[tool].name,()=>forgeUI('forge',tool)]);
 openDialog(here(),name,paras(info),opts)
}
function takeCache(o){
 checkpoint();collect(o.x,o.y);s.discoveries[o.id]=1;
 s.atk+=o.atk||0;s.def+=o.def||0;s.max+=o.hp||0;s.hp+=o.hp||0;
 remember('cache'+o.id,o.name,o.text);place(o.x,o.y);flash(o.x,o.y);fx('loot');storeGame();
 rewardEffects({atk:o.atk,def:o.def,max:o.hp});
 openDialog('舊日的藏品',o.name,paras(o.text+'。已成為永久能力。'),[['收下',closeDialog]])
}
