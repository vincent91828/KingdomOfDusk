// The people already named in the village's papers. Their own words change
// with events, while a fixed actor ID keeps older notebooks usable.
const witnesses=[
 [0,63,34,'officer','北關老軍官','「我守的是橋，不是水。水裡那班人，還照舊日的次序走。從前夜裡練補刀，我靠的就是左右那兩道火照出來的影子。」','「送葬隊再過一次。記牢水裡的倒影，從腳邊數起。」'],
 [0,80,59,'miner','交班的礦工','「左手這隻手套缺兩根指頭。右手這隻一碰水，裡面墊的鐵片就掉。」','「等我把上頭那圈銅輪轉開，底下的鐵就不燙啦。」'],
 [0,38,58,'hunter','獵人','白線被什麼東西咬斷了。樹下有一雙長靴，鞋底朝天。','「看見鹿脖子上的線沒有？我女兒繫的。她戴著那枚鹿角髮夾時，我從不先放箭。」'],
 [0,95,33,'digger','掘墓人','「蕾娜就睡在這塊石頭下。我埋的。只有那雙小鞋朝南，腳尖再往前兩步，就是海了。」','「往南站吧。從那邊過來，我從不亮鏟刃。怕劃破她晾的床單。」'],
 [6,8,7,'watchman','岬角守燈人','「有隻紙鳥每晚來撞窗。送信的，你肩上怎麼也黏著一片紙？」','「蕾娜訂了三張船票，還托我打個結，教她家小的認出回家的船。」']
];
for(const [r,x,y,role,name,story,pastStory] of witnesses){
 const id=idAt(r,x,y),o=things.get(id)||put(rooms[r],x,y,'witness');
 Object.assign(o,{k:'witness',role,name,story,pastStory})
}
const girlSpots=[
 [L,58,61,'村口','「你送信會走到明天嗎？那你可以先替我看看海嗎？」','「井後面有爸爸爬過的梯子。你不信？我把他掉的鈕扣撿來了。」'],
 [abbey,13,7,'紅頂禮拜堂','「爸爸讓我低頭，數到八。數到七的時候，繩子就掉下來了。」','「他們把媽媽的鞋擺反了。她喜歡看海，不喜歡看山。」'],
 [L,96,32,'暮鴉墓園','「去年我有這麼高。前年也這麼高。後來我就沒削過鉛筆了。」','「兩個大人，一個小孩。我的那條最矮，媽媽還在上面打了個紅結。」'],
 [loft,11,9,'岬角','「我在鏡子背面畫了好多門。燈一熄掉，就能走進去。」','「爸爸說我只能選一個明天。那我就選有風的。」'],
 [tower,14,8,'鐘繩下','「原來那麼響的東西，只要一根這麼細的線。」','「再等我一下。我想記住今天的你。」']
];
for(const [i,[room,x,y,place,story,pastStory]] of girlSpots.entries()){
 const o=things.get(idAt(room.id,x,y))||put(room,x,y,'girl');
 Object.assign(o,{name:'莉亞',visit:i,place,story,pastStory})
}
const stops=z=>Object.keys(z.meet||{}).length;
const followedMirror=()=>!!(s.read.glass||s.bag.includes('watch')||s.beacon);
function childPresent(o){
 if(o.visit===0)return !followedMirror()||!s.meet?.[0];
 if(o.visit===2)return followedMirror()&&!!s.meet?.[0];
 return followedMirror()||o.visit===1||o.visit===4
}
function witnessLine(o){
 const yesterday=s.phase&&o.pastStory,home=o.visit===0;
 if(home&&s.underbell)return s.phase?'「你走得太快了。等等我嘛。」':'「我數到四，你真的就回頭了。」';
 if(home&&s.discoveries.orchard)return '「樹真的照我畫的那樣子長了！我在最中間留了一顆，給你。」';
 if(o.visit===3&&s.shuttered)return '「剛剛海上的光一熄，水裡那盞就亮了。」';
 if(o.visit===3&&s.beacon)return '「你看，海上也有人眨眼！我就知道那邊還有人。」';
 if(o.visit===4&&s.taken[mailSlot.id])return '「我把你畫得高了一點點，這樣才看得到海。」';
 if(o.visit===4&&s.discoveries.post)return '「信上有媽媽畫的船。這次我想自己拉繩子。」';
 if(o.k==='host'){
  if(s.discoveries.wharf&&!s.discoveries.post)return '「西邊那間房？以前租給一位守燈人。他天天回家睡，房裡卻總有海水。」';
  if(s.discoveries.post)return '「退房了？好，父女二人……咦，這頁我終於寫完了。」';
  if(s.bag.includes('letter'))return '「你的信袋空了，肩上倒長出一隻鳥。還認得自己的郵戳吧？」';
  return yesterday?'「王國外來的郵差？蕾娜把信擱在樓下西窗了。她交代那封得明早才送。」':'「水是我從河裡挑來的。莉亞！別再把街上的燈吹熄啦！」'
 }
 if(o.r===abbey.id&&o.k==='priest')return s.bag.includes('watch')?
  '「這錶是我太太的。主教說，只借我一晚。後來我每天都得去給那爐火添一張日曆。」':
  '「我剪了鐘繩。我想，只要送葬的時辰沒到，她就還能當一天有媽媽的孩子。」';
 switch(o.role){
  case 'officer':
   if(s.discoveries.causeway)return '「我數了這麼多年，頭一次聽見隊伍走完。謝謝你。」';
   if(s.marks.length===3)return '「大人，印信齊了。請從正門走。」';
   if(!royalLights())return '「沒了那兩道火，盔甲就只剩空殼。」';
   break;
  case 'miner':
   if(s.taken[idAt(0,83,58)])return '「跟你借那截斷顎瞧瞧。嘿，拿來剪車票剛剛好。」';
   if(s.dark[idAt(0,81,57)])return '「聽見沒有？喀一聲。以前是兩聲。」';
   break;
  case 'hunter':
   if(!s.phase)return o.story;
   if(s.marks.includes('白鹿印'))return '「原來連你也聽過牠的心跳。把這根線留在這兒吧，我不再追了。」';
   break;
  case 'digger':
   if(s.discoveries.hemlock)return '「我把鞋子擺了好多年。今天一看，鞋底終於濕了。」';
   if(s.marks.includes('餘燼印'))return '「主教的爐子滅了。今天總算有一片葉子，落到她墓上。」';
   break;
  case 'watchman':
   if(s.discoveries.hemlock)return '「票剪過了。奇怪，怎麼還有一張沾著泥？」';
   if(s.discoveries.wharf)return s.phase?'「把三張船票收好。船開了，我叫你們。」':'「我補了三回牆，牠還是每天從旅店帶一條魚來。」';
   if(s.discoveries.post)return '「碼頭那隻小艇修好了。紅繩還照我教她的樣子打著結。」';
   if(s.shuttered)return '「我在海上守了三十年。今天才知道，塔底下也有一片天。」';
   if(s.beacon)return '「那不是星。是我把燈打向了王城，讓那個孩子看得見。」';
   break
 }
 return yesterday||o.story
}
function visitPerson(o){
 const child=o.k==='girl',first=child&&!s.meet?.[o.visit];
 if(first){
  checkpoint();(s.meet??={})[o.visit]=1;reveal();update()
 }
 const line=witnessLine(o),name=child?'莉亞 · '+o.place:o.role==='hunter'&&!s.phase?'空靴子':o.name;
 // Update this person's entry instead of appending a copy on every visit.
 const key=o.id+(s.phase?'past':'');
 s.read[key]=[here(),name+(s.phase?'〔昨日〕':''),line];storeGame();
 const buttons=[['離開',closeDialog]];
 if(child&&s.bag.includes('letter')&&!s.discoveries.post){
  buttons.unshift(['伸出停著紙鳥的手',()=>{
   if(s.discoveries.post)return;
   checkpoint();s.discoveries.post=1;
   remember('post','給八歲的妳','莉亞，這張紙摺成鳥，飛到海邊就摺成船。要是爸爸忘記怎麼摺，把第一個角交給他，他就會想起來。\n\n媽媽');
   reveal();update();storeGame();fx('page');
   openDialog(o.place,'紙上有一點鹽','<div class="foldedBird" aria-hidden="true"></div>'+paras(s.read.post[2]),[['把第一個角摺好',closeDialog]])
  }])
 }
 let after='';
 if(inviteMatch(o)){
  const c=contenders[o.role];
  if(hasRelic(c.reward))after=paras(c.won);
  else buttons.unshift(['叩盾邀戰',()=>offerMatch(o)])
 }
 buttons.unshift(...mailChoice(o));
 openDialog(s.phase?'昨日':here(),name,paras(line)+mailRemark(o)+after,buttons)
}
function openNotebook(){
 const pieces=girlSpots.map((p,i)=>s.meet?.[i]?'<span title="'+p[3]+'">◆</span>':'<span class="dim">◇</span>');
 return stops(s)?'<div class="postmarks" aria-label="莉亞的畫，已收集 '+stops(s)+' 處">'+pieces.join(' ')+'</div>':''
}

