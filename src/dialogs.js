const $=id=>document.getElementById(id);
const paras=str=>str.split('\n\n').map(a=>'<p>'+a+'</p>').join('');
const icons={
music:'<path d="M9 18V6l12-3v12M9 10l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.6"/><ellipse cx="18" cy="15" rx="3" ry="2.6"/>',
hammer:'<path d="m12 4 8 8 3-3-8-8-3 3zm-5 1 4-3 10 10-3 4-3-3L5 23l-4-4L11 9 7 5zm-3 14 1 1"/>',
claw:'<path d="M6 19c-2-2 2-8 6-8s8 6 6 8-4 0-6 0-4 2-6 0Z"/><ellipse cx="4" cy="10" rx="1.7" ry="2.6"/><ellipse cx="9" cy="6" rx="1.7" ry="2.8"/><ellipse cx="15" cy="6" rx="1.7" ry="2.8"/><ellipse cx="20" cy="10" rx="1.7" ry="2.6"/>',
ring:'<circle cx="12" cy="14" r="7"/><path d="M10 8 7 4l3-2h4l3 2-3 4m-7-4h10"/>',
gem:'<path d="M2 9l5-6h10l5 6-10 13L2 9Z M2 9h20M9 4 7 9l5 13 5-13-3-5"/>',

gear:'<circle cx="12" cy="12" r="3"/><path d="M9 5l1-3h4l1 3 2 1 3-.4 1.8 3.2-2.1 2.4v2l2 2.4-2 3.3-3-.8-1.7 1-1 3H10l-1-3-2-1-3 .7-2-3.3 2.2-2.4v-2L2 8.8l2-3.3 3 .6Z"/>',
volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8Q20 12 16 16M19 5Q26 12 19 19"/>',
mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
shrink:'<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
pin:'<path d="M12 22C-14-4 38-4 12 22Z"/><path d="M12 6l3 4-3 4-3-4Z" fill="currentColor"/>',
heart:'<path d="M12 21C-8 7 6-2 12 6 18-2 32 7 12 21Z" fill="currentColor"/>',
shield:'<path d="M12 2L3 6c1 10 3 12 9 16 6-4 8-6 9-16ZM12 6v11"/>',
sword:'<path d="M9 13l9-10 4-1-1 5-10 9M5 11l8 8M3 21l6-6M2 19l3 3"/>',
key:'<circle cx="16" cy="8" r="5.5"/><path d="M12 12 3 21m2-2 3 3m0-6 2 2"/>',
map:'<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17"/>',
book:'<path d="M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 1-5-3-10-1ZM12 5v16"/>',
bag:'<path d="M8 7V5a4 3 0 0 1 8 0v2M5 7h14l2 14H3ZM4 11q8 6 16 0M12 13v3"/>',
undo:'<path d="M10 5L3 11l7 6M4 11h11q7 0 6 9"/>',
close:'<path d="M6 6l12 12M6 18 18 6"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3v.1"/>',
deer:'<path d="M3 3v5l5 4V5M3 6l5 3m13-6v5l-5 4V5m5 1-5 3M8 12l4-2 4 2-4 9Z"/>',
wave:'<path d="M2 9Q6 5 10 9T21 9M2 14Q6 10 10 14T21 14M2 19Q6 15 10 19T21 19"/>',
flame:'<path d="M10 22C2 18 3 13 7 8q0 3 3 4-1-4 3-10c7 8 11 15 2 20q2-5-3-7l-2 7Z"/>',
save:'<path d="M4 3h13l4 4v14H3V3ZM8 3v6h8V3M7 21v-8h10v8"/>',
download:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6"/>',
home:'<path d="M2 11 12 2l10 9m-17-3v13h14V8M10 21v-7h4v7"/>',
load:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>'
}
function icon(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[k]+'</svg>'}
function syncTools(){
 for(let el of document.querySelectorAll('[data-act="sound"]')){el.innerHTML=icon(sound?'volume':'mute');el.title=sound?'關閉聲音':'開啟聲音';el.setAttribute('aria-label',el.title)}
 for(let el of document.querySelectorAll('[data-act="full"]')){el.innerHTML=icon(document.fullscreenElement?'shrink':'full');el.title=document.fullscreenElement?'退出全螢幕':'全螢幕';el.hidden=!document.fullscreenEnabled}
}
let hideTimer;
function toast(str){
 clearTimeout(hideTimer);$('toast').textContent=str;$('toast').style.opacity='1';
 hideTimer=setTimeout(()=>{$('toast').style.opacity='0'},1550)
}
function numberFX(x,y,n){
 let el=$('damage'),[cx,cy]=focusTile(s.x,s.y);el.textContent='−'+n;el.style.left=(8.5+x-cx)/17*100+'%';el.style.top=(5.18+y-cy)/11*100+'%';el.style.animation='none';void el.offsetWidth;el.style.animation='rise .86s ease-out'
}
// Movement can open a dialog between pointerdown and the resulting click.
// Accept a physical click only on the control pressed in this dialog.
let dialogPress=null,explicitChoice=false;
function dialogControl(e){return e.target.closest('button')||e.target}
function startDialogPress(e){
 dialogPress={control:dialogControl(e),id:e.pointerId}
}
function finishDialogPress(e){
 const press=dialogPress;dialogPress=null;
 const control=dialogControl(e);
 if(e.detail>0&&(!press||press.control!==control||
    (e.pointerId!=null&&e.pointerId!==press.id))){
  e.preventDefault();e.stopImmediatePropagation();return
 }
 if(control===$('veil')&&press&&!explicitChoice&&!$('dialog').classList.contains('acquired'))closeDialog()
}
function openDialog(tag,title,html,options=[],{explicit=false}={}){
 dialogPress=null;explicitChoice=explicit;
 panorama=null;$('dialog').classList.remove('chart','ledger','panorama','reliquary','acquired','relicShelf');stopWalk();modal=true;$('veil').hidden=false;$('eyebrow').textContent=tag;$('heading').textContent=title;
 $('copy').innerHTML=html;$('choices').replaceChildren();
 for(let [label,action] of options){
  let btn=document.createElement('button');btn.textContent=label;btn.onclick=action;$('choices').append(btn)
 }
 $('dialog').scrollTop=0;
 for(let sec of [$('title'),$('game'),document.querySelector('.titletools')])sec.inert=true;
 const btn=$('choices').firstElementChild||$('copy').querySelector('button:not([disabled])')||$('close');
 btn.focus({preventScroll:true})
}
function closeDialog(){
 dialogPress=null;explicitChoice=false;
 panorama=null;score.cancelPreview();
 $('veil').hidden=true;modal=false;stopWalk();
 for(let sec of [$('title'),$('game'),document.querySelector('.titletools')])sec.inert=false;
 if(playing){board.focus({preventScroll:true});update();if(pendingPrize)requestAnimationFrame(sendPrize)}else $('play').focus({preventScroll:true})
}
const endStory=[
 ['遲來的清晨','鐘聲越過群山，河面上的星星一顆接一顆熄滅。\n\n村口的麵包店終於掛出了「明日再來」。莉亞跑回家，替明天圈起第一個日子。'],
 ['守夜人','你把鐘繩繫回窗邊，坐在鐘匠原來的位置。\n\n此後每當有人爬上塔頂，你都會留出一半窗臺，陪他一起看這場漫長的日落。'],
 ['第八個春天','你將三枚印記沿鐘座排好，莉亞從水光中探出頭。她抱著鐘繩，踮起腳尖，一口氣拉了三次。\n\n「明天我們去看海，好嗎？」\n\n多年以後，村裡的鐘匠每逢生日，仍會把手上的活放下，搭最早一班船去海邊。']
,
 ['潮聲來信','你把懷錶帶回村子，牽著莉亞的手，沿開滿白花的小路往海裡走去。\n\n她屏住呼吸，等浪花沒過鞋尖。這回，秒針越過了它曾經退回的那一格。\n\n許多年後，岬角的守燈人收到一張明信片。背面只寫了一行字。「爸爸，海真的很大。」']
,['王國之外','莉亞把發條裝進父親的懷錶，等它走完一圈。窗外，早班的渡船第一次準時離開了碼頭。\n\n她攤開那張寫滿註記的地圖，越過王城，又往紙外比了比。「這次，換我帶你走吧。」']
,['岸上的人','你把鐘繩往水裡放。四步之外，小小的手把它接住。\n\n村人醒來時，池塘邊多了兩排濕漉漉的腳印。一排大，一排小。\n\n多年以後，每次回鄉，你都會在橋頭慢下來。這一次，莉亞也慢了下來。']
];
function atBell(){
 const all=s.marks.length===3;
 const tide=s.bag.includes('watch')&&s.beacon;
 openDialog('暮鐘塔　·　最後的選擇','終焉之鐘','<div class="bellMarks">'+[0,1,2].map(i=>i<s.marks.length?'◆':'◇').join('　')+'</div>',[
  ...(s.underbell?[['把鐘繩垂進水裡',()=>finish(5)]]:[]),...(s.bag.includes('tomorrow')?[['把發條還給莉亞',()=>finish(4)]]:[]),...(tide?[['帶莉亞去海邊',()=>finish(3)]]:[]),['敲響暮鐘',()=>finish(0)],['留下守夜',()=>finish(1)],...(all?[['把鐘繩交給莉亞',()=>finish(2)]]:[]),['先離開',closeDialog]
 ])
}
function finish(i){
 if(!endings.includes(i))endings.push(i);
 storeGame();storeOptions();fx('page');
 const picture=i===5?'<canvas id="distance" width="400" height="180" role="img" aria-label="一大一小兩排腳印，在橋上並在一起"></canvas>':'<div class="viewpoint finale"></div>';
 openDialog('暮鐘之國　·　終章',endStory[i][0],picture+paras(endStory[i][1])+(s.discoveries.post&&[2,3,4].includes(i)?'<p>父親摺下第一個角，莉亞接過來，摺完剩下的。小船的船底有一枚郵戳，日期是今天。</p>':'')+'<div class="entry end">足跡 '+s.steps+' 步　｜　遺物 '+s.bag.length+' 件　｜　交戰 '+s.kills+' 次</div>',[['繼續探索',closeDialog],['回到標題',home]])
 if(i===5)attachView('footprints')
}
// Only the area seen with the player's own eyes is charted. The map grows
// around these observations and never discloses the remaining world bounds.
function drawAtlas(canvas,mini=false){
 const page=atlas[sheetId()]||{},r=rooms[s.room],c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 let points=[],loX=s.x-8,hiX=s.x+8,loY=s.y-5,hiY=s.y+5;
 if(mini){
  for(let j=-8;j<=8;j++)for(let i=-22;i<=22;i++)if(known(s.x+i,s.y+j))points.push([s.x+i,s.y+j])
 }else{
  for(let id in page){let [x,y]=xy(+id);points.push([x,y]);loX=Math.min(loX,x);hiX=Math.max(hiX,x);loY=Math.min(loY,y);hiY=Math.max(hiY,y)}
 }
 let scale=mini?6:Math.min(22,Math.floor(Math.min((w-45)/(hiX-loX+1),(h-35)/(hiY-loY+1))));
 let left=Math.floor(w/2-scale*(mini?s.x+.5:(loX+hiX+1)/2)),top=Math.floor(h/2-scale*(mini?s.y+.5:(loY+hiY+1)/2));
 c.fillStyle='#081624';c.fillRect(0,0,w,h);
 for(let [x,y] of points){
  let k=ground(x,y),id=keyAt(x,y);
  let fill=({'#':'#213c41',H:'#85736a',w:'#4e6071',f:'#435255','+':'#c9a672','-':'#ac8054','=':'#4695a8'})[k]||(watery(k)?'#214f71':s.phase?'#846887':'#50817b');
  if(atCourt(x,y)&&onGlass(id)&&known(x,y))fill='#529ca5';
  if(k==='i')fill='#213c41';
  if(s.taken['path'+id])fill='#94bfc0';
  if(k==='#'&&r.id!==0)fill='#253448';
  c.fillStyle=fill;c.fillRect(left+x*scale,top+y*scale,scale,scale)
 }
 function badge(x,y,color,n,shape){
  let a=left+(x+.5)*scale,b=top+(y+.5)*scale;
  c.fillStyle=color;c.lineWidth=mini?1:2;c.strokeStyle='#122032';
  c.beginPath();
  if(shape==='diamond'){c.moveTo(a,b-n);c.lineTo(a+n,b);c.lineTo(a,b+n);c.lineTo(a-n,b);c.closePath()}
  else if(shape==='square')c.rect(a-n,b-n,n*2,n*2);
  else c.arc(a,b,n,0,6.29);
  c.fill();c.stroke()
 }
 for(let [x,y] of points){
  let o=objectAt(x,y);
  if(o&&(hemOpen(o)||o.k==='portal'&&!hiddenDoor(o)))badge(x,y,'#fff2c1',mini?2:5,'square');
  if(o?.k==='silver'&&s.channels?.[o.link])badge(x,y,'#93fcf3',mini?3:6,'diamond');
  if(o?.k==='car'&&s.read.skycar||o?.k==='draft'&&s.shaft)badge(x,y,'#ffe3a1',mini?2:5,'square');
  if(o===homeLens&&s.discoveries.pole||o?.k==='northGlass')badge(x,y,'#b7fdff',mini?3:5,'square');
  if(!mini&&hasRelic('tern')&&o&&trailPickup(o.k))badge(x,y,o.k==='cache'?'#ffd473':'#fcacba',Math.max(2,Math.min(4,scale*.32)),'diamond');
  if(o?.k==='coaster'||o?.k==='towline'&&s.discoveries.hawser)badge(x,y,'#ee8952',mini?2:5,'square');
  if(o?.k==='pawl'||o?.k==='sluice'||o?.k==='dispatch'||o?.k==='mooring'||o?.k==='lakeBell')badge(x,y,'#87e0f9',mini?2:4,'diamond');
  if(o?.k==='burrow'||o?.k==='rug'&&s.discoveries.cellar)badge(x,y,'#ffd599',mini?2:5,'square');
  if(o?.k==='winch'||o?.k==='sealIce'||o?.k==='brake')badge(x,y,'#ffbd5e',mini?2:5,'diamond');
  if(o?.k==='basket'&&gateLit())badge(x,y,'#ffba64',mini?2:5,'square');
  if(o?.k==='boat')badge(x,y,'#e66155',mini?2:5,'square');
  if(o?.k==='altar'&&!altarChoice(o))badge(x,y,'#d9e4ff',mini?3:6,'diamond');
  if(o?.k==='g')badge(x,y,'#ffce59',mini?2:5,'square');
  if(havens.has(keyAt(x,y)))badge(x,y,'#61eac9',mini?2:4,'diamond');
  if(o?.k==='camp'&&s.lit[o.id])badge(x,y,'#ffb044',mini?3:7,'diamond');
  if(o?.k==='smith')badge(x,y,'#ec995e',mini?3:6,'square');
  if(o?.species&&s.track&&o.species===trackedSpecies()&&s.seen[o.id])badge(x,y,'#ff7c9d',mini?3:7);
  if(o?.k==='r'&&!mini){
   const size=Math.max(9,Math.min(24,scale+3)),a=left+(x+.5)*scale,b=top+(y+.5)*scale;
   c.save();c.imageSmoothingEnabled=false;c.shadowColor=radiance[o.what].color;c.shadowBlur=5;
   c.drawImage(relicArt(o.what),Math.round(a-size/2),Math.round(b-size/2),size,size);c.restore()
  }
  if(o?.k==='mirror')badge(x,y,'#8aebff',mini?3:6,'diamond');
  if(o&&s.challenges?.[o.id]&&!s.spared[o.id]&&o.profile)badge(x,y,'#ceb3ee',mini?3:6,'diamond');
  if(pins[sheetId()+':'+keyAt(x,y)])badge(x,y,'#ff89b1',mini?3:6)
 }
 badge(s.x,s.y,'#fff6c1',mini?5:9,'diamond');badge(s.x,s.y,'#ff6360',mini?2:5,'diamond');
 return {left,top,scale}
}
function backToFire(camp){
 if(!s.lit[camp.id])return;
 returnToCamp(camp)
}
function retryDialog(){
 const list=challenges();
 let html='<p class="small">曾經折返的地方。可從附近的營火再出發。</p><div class="retryList">';
 for(const o of list){
  const c=nearestCamp(o.r,o.x,o.y);
  html+='<div class="retryItem">'+pix('enemy:'+o.species)+'<div><strong>'+o.profile[0]+'</strong><small>'+bearingLabel(o)+'　'+o.x+' · '+o.y+'</small></div><div class="retryTools">'+(c?'<button data-go="'+c.id+'">'+icon('flame')+c.name+'</button>':'')+'</div></div>'
 }
 html+='</div>';
 openDialog('足跡地圖','再挑戰',html,[['回到地圖',mapDialog],['繼續探索',closeDialog]]);
 $('dialog').classList.add('chart');paintIcons($('copy'));
 for(let btn of $('copy').querySelectorAll('[data-go]'))btn.onclick=()=>backToFire(things.get(+btn.dataset.go))
}
function mapDialog(){
 const list=challenges(),tracking=trackedSpecies();
 let html='<canvas id="chartMap" width="880" height="440" aria-label="踏查過的地形"></canvas><div class="legend"><span>◆ 所在地</span><span>◆ 營火</span><span>◆ 鏡子</span><span>■ 出入口</span><span>■ 鐵匠</span>'+(Array.from(havens).some(id=>Math.floor(id/16384)===s.room&&known(...xy(id)))?'<span class="sheltered">◆ 避風處</span>':'')+'<span>● 標記與追蹤</span></div><p class="small">'+(tracking?'追蹤 '+bestiary[tracking].row[0]+'　'+monsterRoute(tracking)+'<br>':'')+'點圖可加上或取消標記。'+(list.length?'淡紫菱形是曾經折返的地方。':'')+'選擇營火，回到火光所在的黃昏。'+(hasRelic('watch')?'懷錶補滿，舊記憶消散。':'')+'</p><div class="campRow">';
 for(let o of [...camps].sort((a,b)=>Number(b.r===s.room)-Number(a.r===s.room)))if(s.lit[o.id])html+='<button class="option" data-camp="'+o.id+'">'+o.name+'</button>';
 html+='</div>';
 if(list.length)html='<button class="retryOpen" id="retryOpen">'+icon('sword')+' 再挑戰　'+list.length+' 處</button>'+html;
 openDialog('足跡地圖　·　'+(s.phase?'昨日':'黃昏')+'　'+s.x+' · '+s.y,here(),html,[['返回',closeDialog]]);
 if(list.length)$('retryOpen').onclick=retryDialog;
 $('dialog').classList.add('chart');
 let cv=$('chartMap'),{left,top,scale}=drawAtlas(cv);
 cv.onclick=e=>{
  let b=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-b.left)*cv.width/b.width-left)/scale),y=Math.floor(((e.clientY-b.top)*cv.height/b.height-top)/scale);
  if(!known(x,y))return;
  let id=sheetId()+':'+keyAt(x,y);if(pins[id])delete pins[id];else pins[id]=1;
  drawAtlas(cv);drawAtlas($('mini'),true);storeGame();fx('click')
 };
 for(let btn of document.querySelectorAll('[data-camp]'))btn.onclick=()=>backToFire(things.get(+btn.dataset.camp))
}
function bagDialog(){forgeUI(menus().parts?'parts':'relics')}
function notesDialog(){
 let notes=Object.values(s.read);
 if(s.read.dial&&!hasRelic('watch'))notes=notes.map(n=>n===s.read.dial?[n[0],n[1],n[2]+'\n\n'+watchTrace()]:n);
 let list=notes.reverse().map(([area,title,n])=>'<details class="entry"><summary><span>'+area+'</span>'+title+'</summary>'+paras(n)+'</details>').join('');
 let history=endings.map(i=>endStory[i][0]).join('　·　');
 openDialog('旅人手札','黃昏裡的筆記','<div class="journal">'+openNotebook()+mailPages()+wonderPages()+(list?'<details class="fold"><summary>沿途的見聞<span>'+notes.length+'</span></summary><div class="rows">'+list+'</div></details>':'')+'</div>'+(history?'<p class="entry"><b>見過的結局</b>'+history+'</p>':''),[['返回',closeDialog]]);
 update();storeGame()
}
function helpDialog(){
 const a=playing?menus():{},lines=[];
 const tip=(title,text)=>lines.push('<p><b>'+title+'</b><br>'+text+'</p>');
 tip('讓王城的鐘再次響起','用方向鍵或 WASD 移動，靠近物件按 E 調查，也能直接點選看得見的地方。紅晶加攻，藍晶加防。');
 tip('送信','郵袋裡的信沒有先後順序，只寫了地址。找到收件的地方，調查那裡就能交件。');
 tip('離開暮溪村','沿路靠近營火，記下回家的路。斷橋的另一頭、白花與藤蔓之間，偶爾會有小徑。');
 tip('交手','主動接近魔物時可以先離開，踩進紅色雙劍格則直接交戰。落敗會回到本區最近的營火。這裡若還沒有火光，就回到上次停靠處。保留原有生命和收穫。有些魔物願意借道，往後仍能靠近調查。P 暫停，方向鍵右逐擊觀看。');
 if(playing&&hasRelic('windback'))tip('返風羽','交鋒中按 Q 或點「逃跑」，回到交手前的狀態。勝負決定後無法脫身。');
 if(a.map)tip('荒野','槍尖掃過直線，飛鰩會撲到前方，幽魂的影子會跟著你。退回上一步可以避開紅色雙劍。走進青盾旗下，接下來 '+windLength()+' 步可穿過攔截和地面陷阱。');
 if(a.map)tip('歸途','按 M 標記地點、尋找上次折返的對手，或回到點亮過的營火。');
 if(a.notes)tip('手札','按 J 翻閱。上面記著要送的信、還沒看懂的事，以及沿途的見聞。');
 if(a.book)tip('魔物圖鑑','按 B 追蹤魔物。交手後才會記下攻防與傷勢。');
 if(a.bag)tip('行囊','按 G 翻看行囊。'+(a.relics?'按 L 可重看遺物的特性與搭配。':''));
 if(a.forge)tip('鍛造','按 F 翻配方。鐵匠和爐臺可鍛造、拆解。'+(hasRelic('file')?'也能借用點亮的營火。':'')+(travelForge()?'你已能在任何地方開爐。':'')+(a.gear?'按 I 換裝。':''));
 if(a.undo)tip('撥回指針','按 Z 回到上一件事之前，按 R 選擇更早的記憶。兩者共用兩次，回到火邊補滿。敗退或傳送回營火後，從那裡重新記錄。');
 if(playing&&highSpeed())tip('逐潮',tideEffect());
 if(playing&&hasRelic('fang'))tip('獵手直覺','步行遇見確定能無傷取勝的普通魔物時可直接擊破。點選對手仍可避戰，設定中也能改為每戰詢問。');
 if(playing&&hasRelic('buckler'))tip('叩盾邀戰','向願意應戰的人舉盾。切磋不計入擊殺。');
 if(playing&&hasRelic('pilot'))tip('引航','小火苗會浮在附近的暗道和水路上。');
 tip('暮鐘塔','在鐘紋前按 E 或點擊入口。靠近鐘繩後按住 E、調查鍵或鐘本身，放開就會停下。');
 openDialog('旅人的第一頁','遊玩指南',lines.join(''),[['知道了',closeDialog]])
}
function askRestart(){
 openDialog('新的旅程','重新出發？','<p>新的旅程會覆蓋自動存檔。手動存檔與看過的結局將保留。</p>',[['取消',closeDialog],['從頭開始',()=>begin(true)]])
}
function soundToggle(){sound=!sound;initFX();acoustic.refresh();storeOptions();syncTools();if(sound)fx('click')}
function settingsDialog(){
 const actions=[
  [sound?'關閉聲音':'開啟聲音',sound?'volume':'mute',()=>{soundToggle();settingsDialog()}],
  ['音量與提示','wave',mixerDialog],
  ...(hasRelic('fang')?[[confirmAll?'開啟無傷速決':'改為每戰詢問','sword',()=>{confirmAll=!confirmAll;storeOptions();settingsDialog()}]]:[]),
  ['遊玩指南','book',helpDialog],
  ['下載離線版','download',offline],
 ];
 if(loaded&&!ghost)actions.push(['備份遊戲與進度','save',()=>offline(true)]);
 if(playing&&!ghost)actions.push(['手動存檔','save',()=>{try{localStorage.setItem(slot+'.save',JSON.stringify({...s,chart:atlas,labels:pins}));selectedSave=copy({...s,chart:atlas,labels:pins});closeDialog();toast('已手動存檔')}catch{openDialog('存檔','儲存空間無法使用','<p>請允許瀏覽器使用本機儲存空間。</p>',[['返回',settingsDialog]])}}]);
 if(selectedSave&&!ghost)actions.push(['讀取存檔','load',()=>openDialog('手動存檔',label(rooms[selectedSave.room],selectedSave.x,selectedSave.y),'<p>讀取第 '+selectedSave.steps+' 步的紀錄？目前的自動存檔將被覆蓋。</p>',[['取消',settingsDialog],['讀取',()=>{s=copy(selectedSave);atlas=s.chart||{};pins=s.labels||{};delete s.chart;delete s.labels;undoStack=[];loaded=true;begin(false)}]])]);
 if(!playing&&location.protocol!=='file:')actions.push(['回到初版','undo',()=>{storeGame();location.href='./classic/index.html'}]);
 if(playing)actions.push([ghost?'離開幽靈模式':'幽靈模式（除錯）','map',()=>{if(ghost)leaveGhost();else{closeDialog();enterGhost()}}]);
 if(playing)actions.push(['回到標題','home',home]);
 let info=canSave?'進度存在這個瀏覽器。':'無法寫入本機儲存空間，關閉前請先備份。';
 if(loaded)info+='「備份遊戲與進度」會下載一份包含目前進度的網頁。開啟後可離線接著玩，進度與原版分開儲存。';
 openDialog('旅程選單','遊戲設定','<div class="options">'+actions.map(([label,ic])=>'<button class="option">'+icon(ic)+label+'</button>').join('')+'</div><p class="small">'+(hasRelic('fang')?confirmAll?'每戰都會詢問。':'步行碰到能無傷擊敗的普通魔物時直接速決。點選可避戰。':'')+info+'</p>'+(selectedSave?'<p class="small">手動存檔　'+label(rooms[selectedSave.room],selectedSave.x,selectedSave.y)+' · '+selectedSave.steps+' 步</p>':''),[['返回',closeDialog]]);
 document.querySelectorAll('.options button').forEach((b,i)=>b.onclick=actions[i][2])
}

function mixerDialog(){
 const rows=[['music','配樂','music'],['combat','戰鬥','sword'],['world','環境','wave'],['spots','水火','flame'],
  ['walk','腳步','claw'],['clue','異響','pin'],['loot','發現','gem'],['ui','介面','book']];
 const html='<div class="mixBox">'+rows.map(([key,name,ic])=>'<div class="mixRow"><label for="mix-'+key+'">'+icon(ic)+name+'</label><output id="level-'+key+'">'+mix[key]+'%</output><input id="mix-'+key+'" type="range" min="0" max="100" step="1" value="'+mix[key]+'"><button class="option" data-check="'+key+'" aria-label="試聽'+name+'" '+(sound?'':'disabled')+'>試聽</button></div>').join('')+'</div>'+
  '<div class="options"><button id="master" class="option">'+icon(sound?'volume':'mute')+(sound?'關閉聲音':'開啟聲音')+'</button><button id="caption" class="option" aria-pressed="'+subtitles+'">'+icon('pin')+'方位字幕　'+(subtitles?'開':'關')+'</button></div>'+
  '<details class="credits small"><summary>樂曲與音效來源</summary><p>公版樂譜選段改編　·　鋼琴、豎琴與弦樂</p>'+
  '<p>薩替　Gymnopédie nº 1（1895 版）、Gnossienne nº 1（1913 版）<br>德布西　Clair de lune（1905）、Des pas sur la neige（1910）<br>蕭邦　前奏曲作品 28 第 4、20 首（1839 版）<br>巴赫　無伴奏大提琴組曲前奏曲 BWV 1007（1879 版）</p>'+
  '<p>音色　Tim Brechbill · TimGM6mb<br>音效　Dr. Richard Boulanger et al · <a href="https://archive.org/details/Berklee44v10" target="_blank" rel="noopener noreferrer">trash-empty</a> / <a href="https://archive.org/details/Berklee44v12" target="_blank" rel="noopener noreferrer">bell</a>（擷取、變調、濾波與混音） · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a></p></details>';
 openDialog('遊戲設定','音量與提示',html,[['返回設定',settingsDialog],['重設音量',()=>{Object.assign(mix,defaultMix);storeOptions();acoustic.refresh();mixerDialog()}]]);
 for(const [key] of rows){
  const range=$('mix-'+key);
  const demo=()=>{
   if(!sound)return;
   initFX();
   if(key==='music')score.preview();
   if(key==='combat'){acoustic.play('air',.17,-.32,1,key,0,.3);acoustic.play('metal',.71,.28,1,key,.095);acoustic.play('thump',.32,.08,1,key,.095)}
   if(key==='world')acoustic.play('surf',.43,-.64,1,key,0,.4);
   if(key==='spots')acoustic.play('twig',.41,.29,.84,key);
   if(key==='clue')acoustic.play('drop',.46,-.64,.84,key);
   if(key==='walk')fx('walk');
   if(key==='loot')fx('loot');
   if(key==='ui')fx('page')
  };
  range.oninput=()=>{mix[key]=+range.value;$('level-'+key).textContent=range.value+'%';acoustic.refresh();storeOptions()};
  range.onchange=demo;
  $('copy').querySelector('[data-check="'+key+'"]').onclick=demo
 }
 $('master').onclick=()=>{soundToggle();mixerDialog()};
 $('caption').onclick=()=>{subtitles=!subtitles;storeOptions();$('caption').setAttribute('aria-pressed',subtitles);$('caption').innerHTML=icon('pin')+'方位字幕　'+(subtitles?'開':'關')}
}
