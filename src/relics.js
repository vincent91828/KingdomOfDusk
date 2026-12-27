// V15. All relicPowers follow physical possession, including in rewound states.
// No second collection of unlock flags to go stale after a manual load.
const heirlooms={
 knot:['送行結','在墓碑或銅鈴上繫下紅繩，讓附近的守衛安歇。'],
 hearth:['掌中爐','離開營火也能鍛造、拆解。'],
 whistle:['雙孔骨哨','雙首獵犬會認出獵人的哨音，為你讓路。'],
 pilot:['引航燈芯','靠近未踏過的暗道時，會有一點暖火替你照路。'],
 orders:['退役軍令','黃昏的赤盔衛兵也會向你行禮，讓出道路。']
};
for(const [key,row] of Object.entries(heirlooms))relics[key]=[...row,0,0,0];
treasure(hut,6,6,'windback','返風羽',0,0,0,'交戰途中可逃跑');
const relicPowers={
 tern:['寄物','展開足跡地圖，已看過的寶箱留金色菱記，其他沿路補給留粉色菱記。','信送到的那天，白鷺在窗沿抖了抖腳。信封上多了一對紅腳印。'],
 floe:['碎冰','敵人先攻時，第一擊的傷害減半，小數捨去。','耳墜裡有一個小小的冬天。每次遇襲，它都比你先碎一次。'],
 felt:['斂聲','撿起素材、寶物和補給時，守衛的警戒距離與攻勢和普通走路相同。','她剪下半截衣袖，仔細裹住鈴舌。「這樣就吵不醒睡著的我了。」'],
 swallow:['乘風','走進青盾旗下，能帶走的掩護從五步延長為八步。','織帶末端分成兩岔。穿針的人，連燕子尾巴都沒忘記。'],
 knot:['繫念','調查無名墓碑或銅鈴，七格內的守衛與地面異動會安靜十四步。','她把最後一個結打得很鬆。小孩子的手也解得開。'],
 frostglass:['凝火','紅光穿過玻璃，地上的火隙不再噴發。','隔著玻璃看火，火舌停在半空。'],
 rivets:['踏霜','寒鐵咬住冰面，冰刺不再將你推回。','鎖扣合上，風雪都留在了外頭。'],
 saltrose:['息蕊','讓林間的棘刺收攏。','退潮後，沙灘留下一圈白色的刺。'],
 windback:['乘風脫身','勝負決定前，按 Q 或點「逃跑」回到交手前的位置與生命。敵人不受傷，也不會掉落素材。','獵人把這根羽毛縫在靴跟。出門兩行腳印，回來只有一陣風。'],
 pin:['逐潮','從原速起步，交鋒到第五回合加快至 1.8 倍。','海潮停了，針尖還往前走了三格。'],
 ratchet:['逆流','需搭配潮針。兩者咬合後，第五回合起繼續加速，到第十二回合達 3.5 倍。','兩排細小的齒痕，恰好容得下一根針。'],
 fang:['獵手直覺','步行遇到能無傷擊敗的普通魔物時直接出手。點選仍可避戰，能借道時優先讓路。','被咬過的地方，留下了下一次咬合的痕跡。'],
 buckler:['叩盾邀戰','回訪東礦、昨日的西林、北關、岬角與暮鴉墓園，向故人舉盾切磋。','盾緣有一道鎬印、一道箭痕和一記軍刀。最外圈留著一抹燈油。'],
 file:['借火','靠近已點亮的營火，按 F 即可鍛造、拆解。','銼齒裡的鐵屑，一靠近火便亮起來。'],
 pick:['隨身鍛造','隨時按 F 鍛造、拆解，鐵匠仍會傳授新配方。','鎚頭輕輕一碰，石頭就紅了。'],
 hearth:['隨身鍛造','隨時按 F 鍛造、拆解，鐵匠仍會傳授新配方。','他從掌心倒出一爐火，手套卻沒燒穿。'],
 watch:['撥回指針','按 Z 回到上一次事件之前，或按 R 挑選最近十二件事之一。共用兩次，靠近營火補滿。','那根總是遲到的秒針，終於追上了你。'],
 whistle:['雙聲','從任何方向都能借道雙首獵犬。','高的那一聲喚左耳，低的那一聲喚右耳。'],
 pilot:['引航','走近尚未踏過的藤蔓暗道、薄牆或水路，暖色的火苗會在入口浮起。','燈芯上繞了七個結，最小的那一個出自孩子的手。'],
 orders:['免檢','赤盔衛兵在黃昏也會讓路。','「我守了半輩子的關。今天，換我送一個人出去。」'],
 lantern:['聽墓','能走過地面伸出的鬼手。調查無名墓碑，聽見死者留下的話。','燈罩的霧氣裡，慢慢浮出一行字。'],
 boots:['涉水','可以踏過淺灘與漲潮的棧橋。','泥裡還留著前一個人的腳印。'],
 letter:['紙鳥','有人在等你伸出手。','信紙變成了一隻停在肩上的鳥。'],
 tomorrow:['最後一刻','把發條帶回暮鐘塔，還給她。','那一小截明天，正躺在你手心。']
};
const relicLines={
 sabre:'刀柄太短，握久了會在掌心印出一頭小鹿。',mail:'每一環都穿過了另外四環。',bow:'弦上沾著一根白得透亮的毛。',
 soul:'木頭裡傳來另一顆心的聲音。',rapier:'花瓣落盡了，刺還留在劍上。',shield:'盾背的凹槽，正好能托住一面舊旗。',
 feather:'肩上的風先替你側了一下身。',glass:'耳邊響起冰面裂開的細聲。',crown:'很久以前，這頂冠冕曾掛在旗尖。',
 heart:'你捧住了它。它回握了一下。',salt:'海風凝在一枚指環裡。',wick:'它以黑暗為油。',thread:'最後一道傷口裡，穿過了一根銀線。',
 locket:'髮帶裡縫著一行字。「給八歲的妳。」',shell:'把它貼上耳朵，遠方的潮水正拍著你的影子。',
 fig:'果皮底下，封著一整個午後。',pauldron:'肩甲上有一塊被手掌磨亮的地方。',lance:'槍尖還嵌著山腹裡的星砂。',plum:'咬開果肉，裡面竟又是一片嫩葉。',
 sundial:'眠龍翻了個身。山脊的影子也跟著動了。',visor:'掀起面罩，細雪簌簌落在鞋尖。',aegis:'盾緣磨著兩條車轍，一座城從上面逃了出去。',
 starhelm:'缺的那一顆星，落在你胸前。',flux:'石上最後一道弧，是一柄未完的刀。',crucible:'鍋底凝著一滴赤紅的汗。',spark:'熄了幾代人的爐火，還記得鑰匙的形狀。',bellows:'風箱吐出一口春天的暖氣。',
 obsidian:'刀背映出你，刃口映出夜。',heartfire:'掌心浮起一團沒有影子的火。',ginseng:'它打了個呵欠，把根鬚纏上你的手腕。',acorn:'搖一搖，能聽見一整片森林。',fruitline:'圍巾的兩端都縫著小小的藥袋。',bark:'你劃過樹皮的紋路，遠方有千萬片葉子顫動。',elder:'黃昏過了這麼久，它才剛剛綻開。',seed:'一千個春天，還沒有一個用掉。',
 wave:'每一股叉尖都挑著一朵浪花。',silk:'帆上最後一塊布，裁成了護腕。',wind:'風從螺口鑽出，繞著你的腳踝轉。',saltrose:'第一片花瓣落下時，竟有碎玻璃的聲音。',coral:'退潮後，礁石留下這一小段骨頭。',tusk:'牙尖上還掛著半彎月亮。',sunhour:'打開摺頁，日影又多走了一刻。'
};
const relicSite=new Map([...things.values()].filter(o=>o.k==='r').map(o=>[o.what,o]));
function relicSource(id){
 const o=relicSite.get(id);
 return o?label(rooms[o.r],o.x,o.y):Object.values(contenders).find(c=>c.reward===id)?.from||'沿途拾得'
}
function relicRank(id){
 if(['tomorrow','sunhour','crown','sundial','seed','heartfire','starhelm','tusk','watch','ratchet'].includes(id))return 2;
 return relicPowers[id]||Object.values(bosses).some(b=>b.relic===id)||['feather','thread','wind','plum','fruitline','coral'].includes(id)?1:0
}
function grantRelic(id){
 if(s.bag.includes(id))return false;
 const [,,a,d,h]=relics[id];
 s.atk+=a;s.def+=d;s.max+=h;s.hp+=h;s.bag.push(id);
 return true
}
const hasRelic=id=>s.bag.includes(id);
const highSpeed=()=>hasRelic('pin');
const fullTide=()=>highSpeed()&&hasRelic('ratchet');
function tideEffect(){
 return fullTide()?'潮針與逆流齒輪已經咬合。第五回合達 1.8 倍，之後繼續加速，到第十二回合達 3.5 倍。':
  relicPowers[highSpeed()?'pin':'ratchet'][1]
}
const travelForge=()=>hasRelic('hearth')||hasRelic('pick');
// The dial looks outward from the village. Arrival is enough, in either
// time layer, and the two flames need not follow a prescribed order.
const watchFires=[[58,38],[88,59],[35,82],[32,59]].map(([x,y])=>things.get(idAt(0,x,y)));
function watchReady(){return watchFires.filter(o=>s.lit[o.id]).length>=2}
function watchTrace(){
 const lit=watchFires.filter(o=>s.lit[o.id]).map(o=>o.name);
 if(!lit.length)return '四圈刻痕都是冷的。';
 if(lit.length===1)return lit[0]+'的刻痕亮了，錶針輕輕顫了一下。';
 return lit.slice(0,2).join('與')+'的火光交疊了。禮拜堂裡，那根秒針又走了一格。'
}
function inspectWatch(){
 const line='錶蓋上刻著四座營火。底下有一行小字。「讓兩處遠方的火光在這裡相遇。」';
 remember('dial','鐘匠的錶蓋',line+'\n\n北關、東礦、岬角、獵屋。');
 const fires=watchFires.map((o,i)=>'<span class="'+(s.lit[o.id]?'burning':'')+'">'+icon('flame')+
  (s.lit[o.id]?o.name:['北關','東礦','岬角','獵屋'][i])+'</span>').join('');
 openDialog('紅頂禮拜堂','停在黃昏的錶','<div class="watchSeal">'+pix('relic:watch')+fires+'</div>'+paras(line),[['放回去',closeDialog]]);
 paintIcons($('copy'));storeGame()
}
function menus(foe=null){
 const hasParts=Object.keys(getHaul().total).length>0,hasGear=s.crafted.length>0;
 const time=hasRelic('watch'),relics=s.bag.length>0;
 return {
  map:!!atlas.mapped,notes:!!s.mail||Object.keys(s.read).length>0,bag:hasParts||relics,
  parts:hasParts,relics,book:!!(foe||atlas.lastEncounter||challenges().length),
  forge:canForge()||!!Object.keys(s.smiths).length||hasGear,gear:hasGear,
  undo:time,rewind:time
 }
}
function nearbyStation(){
 return smithSites.findIndex(([r,x,y])=>s.room===r&&Math.abs(y-s.y)+Math.min(Math.abs(x-s.x),Math.abs(x-1-s.x))<=1)
}
function byFire(){
 return hasRelic('file')&&camps.some(o=>o.r===s.room&&s.lit[o.id]&&Math.abs(s.x-o.x)+Math.abs(s.y-o.y)<=2)
}
function canForge(){return travelForge()||nearbyStation()>=0||byFire()}
// A drain is not protection. A passage, a bargain, an ambush, a unique
// guardian or a story reward always keeps its own interaction.
const deliberateFoes=new Set(['keeper','mimic','beast','wyrm','gild','frost','moth','9','Y','warden']);
function canFinishQuickly(d){
 return hasRelic('fang')&&!d.pass&&!d.boss&&!d.spar&&!d.lethal&&d.cost===0&&
  !deliberateFoes.has(d.k)&&!!enemies[d.k]&&!enemies[d.k][6]&&d.beats.some(e=>e.finish)
}
function rewindMenu(){
 if(!hasRelic('watch')||!watchLeft()||!undoStack.length)return;
 const history=undoStack.slice(-12).reverse();
 const body=history.map((z,i)=>{
  const next=history[i-1]||s;
  const gained=next.bag.find(k=>!z.bag.includes(k));
  const what=gained?relics[gained][0]:next.kills>z.kills?'交戰':z.phase!==next.phase?'鏡面':z.room!==next.room?'穿越':z.crafted.length!==next.crafted.length?'鍛造':z.gear.join()!==next.gear.join()?'換裝':'探索';
  return '<button class="memoryRow"><span>'+label(rooms[z.room],z.x,z.y)+' · '+what+'</span><small>第 '+z.steps+' 步　'+z.hp+' HP</small></button>'
 }).join('');
 openDialog('遲了一秒的懷錶','撥回指針','<p class="small">剩餘 '+watchLeft()+' / '+WATCH_LIMIT+'。選一件事，花一次回到它發生之前。之後取得的物品會一併歸還。</p>'+body,[['收起懷錶',closeDialog]]);
 $('copy').querySelectorAll('.memoryRow').forEach((btn,i)=>btn.onclick=()=>{
  const z=history[i];
  openDialog('回溯 '+(i+1)+' 次事件',label(rooms[z.room],z.x,z.y),'<p>回到第 '+z.steps+' 步，生命 '+z.hp+' / '+z.max+'。'+(!z.bag.includes('watch')?'懷錶也會回到原處。':'')+'</p>',[['取消',rewindMenu],['回到這裡',()=>{
   rewindTo(undoStack.length-1-i)
  }]])
 })
}

// A match leaves the witness on the map. The prize and the HP spent are
// one reversible event, separate from monster drops and the kill counter.
const contenders={
 digger:{from:'掘墓人',row:['掘墓人',742,88,68,'穿甲','npc'],reward:'knot',line:'「鏟刃向下，鐵一樣的土也掘得動。她曬床單的那一面，我可捨不得。」',won:'「把繩子搭在石碑或銅鈴上。聽見送行的聲音，影子就會合眼。」'},
 watchman:{from:'岬角守燈人',row:['岬角守燈人',628,88,61,'巡燈','npc'],reward:'pilot',line:'「三步，轉一圈。燈火照到的地方，連鐵甲都會透光。」',won:'「老啦。往後就讓你替我照一段路。」'},
 miner:{from:'交班的礦工',row:['交班的礦工',530,86,54,'鐵壁','npc'],reward:'hearth',line:'「我打了十年的石頭。你若敲得動我這雙手，爐子給你帶走。」',won:'「爐子歸你了。別燙著手啊。」'},
 hunter:{from:'昨日的獵人',row:['獵人',690,97,61,'先攻','npc'],reward:'whistle',line:'「弓弦一響，就算開始。那兩個腦袋可從來不等人。」',won:'「那支哨子啊，兩個孔得一起吹。」'},
 officer:{from:'北關老軍官',row:['北關老軍官',770,98,65,'連擊','npc'],reward:'orders',line:'「當年教新兵，這一刀總要補第二下。擋得住，就拿走我的軍令。」',won:'「我已經下令，黃昏也得給你讓道。」'}
};
function inviteMatch(o){
 return hasRelic('buckler')&&contenders[o.role]&&(o.role!=='hunter'||s.phase)
}
function offerMatch(o){
 const c=contenders[o.role];
 if(!inviteMatch(o)||hasRelic(c.reward))return;
 const {row,line}=matchGround(o);
 const d=duel('spar',o.x,o.y,s.gear,s.room,row);
 openDialog('叩盾邀戰　·　'+row[4],o.name,paras(line)+'<div class="encounterBand">'+pix('witness:'+o.role)+'<div>血 '+row[1]+'　攻 '+row[2]+'　防 '+row[3]+'<small>勝時扣除傷勢，敗時保留生命。</small></div></div>',[
  ['切磋',()=>playClash(d,()=>{
   if(d.lethal){
    fallBack(d);return
   }
   if(hasRelic(c.reward))return;
   checkpoint();s.hp=d.after;grantRelic(c.reward);remember('spar'+o.role,c.from+'的贈禮',c.won);
   reveal();update();storeGame();stepAnim=null;showRelic(c.reward,'切磋勝出　·　'+(d.cost?'生命 −'+d.cost:'無傷'),null,o)
  })],['收起盾牌',()=>visitPerson(o)]
 ]);
 paintIcons($('copy'))
}
function listenAtGrave(x,y){
 if(hasRelic('knot')){
  resonate(objectAt(x,y));
  if(!hasRelic('lantern'))return
 }
 if(!hasRelic('lantern')){toast('名字已經被雨水沖淡了。');return}
 const voices=s.room===tower.id?
  ['「下樓的門，還會記得你從哪一面鏡子來。」','「鐘繩垂進水裡時，我在下面也聽見了。」']:
  s.room===shore.id?
  ['「我見過一個提黑燈的船夫，腳下的石板一塊一塊浮了起來。」','「鞋尖向南。她說，這樣就能看見海。」']:
  ['「那孩子的紙鳥，還在找一隻肯伸出來的手。」','「教堂裡的錶慢了一秒。從那天起，他再也沒上過發條。」','「入夜以前，先熄了祭壇兩旁的火。灰裡就沒東西可燒了。」'];
 const i=(x+2*y)%voices.length,line=voices[i];
 remember('grave-'+s.room+'-'+i,'引魂燈下的低語',line);storeGame();
 openDialog('引魂燈　·　'+here(),'石上浮出的字',paras(line),[['放下燈',closeDialog]])
}
