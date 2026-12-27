// Keep the standalone document pristine for an in-game offline download.
const offlineHTML='<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>'+document.title+'</title><style id="visuals">'+document.getElementById('visuals').textContent+'</style></head><body>'+$('app').outerHTML+'<script>'+document.currentScript.textContent+'<\/script></body></html>';
function offline(withProgress=false){
 let html=offlineHTML;
 if(withProgress===true&&loaded){
  const journey={id:Date.now(),game:{state:s,stack:undoStack,atlas,pins},manual:selectedSave,options:{sound,confirmAll,endings,mix,subtitles}};
  html=html.replace('<body>', '<body data-journey="'+encodeURIComponent(JSON.stringify(journey))+'">')
 }
 let link=document.createElement('a'),url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
 link.download='KingdomOfDusk-'+(document.title.match(/V[\d.]+/)||[''])[0]+(withProgress===true?'-Save-'+Date.now():'')+'.html';link.href=url;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),25000)
}
let ac=null;
function updateLook(){
 const pt=target&&nowVisible(...target)?target:null;
 const cue=fieldCue(pt);
 if(cue){
  const [name,detail,tone]=cue;
  $('look').innerHTML='<strong class="'+tone+'">'+name+'</strong><div>'+detail+'</div>';
  return
 }
 if(!pt)return quietView();
 const k=tile(...pt),data=focusInfo(...pt);
 if(!data)return quietView();
 if(enemies[k]||k==='g'||k==='altar'||objectAt(...pt)?.trophy)$('look').innerHTML='<strong>'+data[0]+'</strong><div>'+data[1]+'</div>';
 else $('look').innerHTML='<div class="quietObject">'+data[0]+'</div>'
}
function update(){
 if(!playing)return;
 let name=here();
 $('location').textContent=name;$('notice').textContent=s.phase?'昨日':'';
 if(lastArea!==name){lastArea=name;$('location').animate?.([{opacity:.25},{opacity:1}],{duration:670})}
 const tracking=trackedSpecies();if(tracking)$('notice').textContent=bestiary[tracking].row[0];
 const access=menus();
 for(const el of document.querySelectorAll('#game [data-act]')){
  const act=el.dataset.act;
  if(act in access)el.hidden=!access[act]
 }
 if(access.map)drawAtlas($('mini'),true);
 $('kit').hidden=!access.gear;
 if(access.gear)updateGearBar();
 const retry=challenges(),mapBtn=$('retryCount');
 mapBtn.textContent=retry.length||'';mapBtn.hidden=!mapBtn.textContent;
 mapBtn.parentElement.title=retry.length?'再挑戰 · '+(mapBtn.textContent||0)+' 處足跡':'足跡地圖';
 const puzzled=freshWonders().length,badge=$('wonderCount');
 if(puzzled&&badge.textContent!==String(puzzled))badge.animate?.([{transform:'scale(2)'},{transform:'none'}],{duration:520,easing:'ease-out'});
 badge.textContent=puzzled||'';badge.hidden=!puzzled;
 badge.parentElement.title=puzzled?'多了 '+puzzled+' 件沒看懂的事':'手札';

 let values=stats();
 for(let k of ['hp','atk','def','keys']){
  $(k).textContent=values[k]??s[k];$(k).classList.toggle('safe',values[k]>s[k]);
  if(k==='atk'||k==='def')$(k).title='基礎 '+s[k]+'　裝備後 '+values[k]
 }
 $('max').textContent='/ '+s.max;$('life').style.width=s.hp/s.max*100+'%';
 const watch=document.querySelector('[data-act="rewind"]'),back=document.querySelector('[data-act="undo"]');
 const left=watchLeft(),hint=left?'剩餘 '+left+' 次，靠近營火補滿':'回到火邊為懷錶上弦';
 watch.disabled=back.disabled=!left||!undoStack.length;
 watch.title=back.title=hint;
 watch.setAttribute('aria-label','懷錶，'+hint);
 $('winding').textContent='◆'.repeat(left)+'◇'.repeat(WATCH_LIMIT-left);
 $('forgeAction').textContent=canForge()?'鍛造':'配方';
 updateLook();ghostStatus()
}
function titleState(){
 $('playtext').textContent=loaded?'繼續旅程':'開始旅程';$('newTitle').hidden=!loaded;
 $('app').classList.toggle('playing',playing);$('game').hidden=!playing;$('title').hidden=playing
}
function begin(fresh){
 resetGrove();clearFieldStrike();pendingPrize=null;
 if(fresh){score.begin();s=newState();undoStack=[];atlas={};pins={}}
 lastArea='';reveal();
 playing=true;loaded=true;target=null;stepAnim=null;burst=null;lockUntil=0;titleState();closeDialog();storeGame();
 paintGame(performance.now());fx('page');openMailbag(fresh)
}
function home(){
 leaveGhost();
 storeGame();playing=false;titleState();closeDialog();syncTools()
}
function nav(action){
 if(modal)return;
 if(!playing&&!['sound','full','settings','help'].includes(action))return;
 if(ghost&&!['sound','full','settings','help'].includes(action))return;
 if(playing&&menus()[action]===false)return;
 stopWalk();
 ({map:mapDialog,notes:notesDialog,bag:bagDialog,relics:()=>forgeUI('relics'),forge:()=>forgeUI(),gear:()=>forgeUI('gear'),book:()=>forgeUI('book'),undo,rewind:rewindMenu,settings:settingsDialog,help:helpDialog,sound:soundToggle,full:()=>{try{(document.fullscreenElement?document.exitFullscreen():$('app').requestFullscreen())?.catch(()=>{if(playing)toast('這個視窗無法切換全螢幕')})}catch{}}})[action]?.()
}
function dismissRide(){
 if(passage?.kind!=='cable')return false;
 passage=null;stopWalk();return true
}
function walkDir(key,queued=false){
 if(ghost)return ghostStep(key);
 if(dismissRide())return;
 if(performance.now()<lockUntil)return;
 const [dx,dy]=dirs[key];
 const auto=held,previousCut=mapCut;
 interact(s.x+dx,s.y+dy,false,queued);
 if(!modal&&mapCut&&mapCut!==previousCut)held=auto;
}
function pointing(ev){
 const r=board.getBoundingClientRect();
 const x=camX+(ev.clientX-r.left)*544/r.width,y=camY+(ev.clientY-r.top)*352/r.height;
 if(!s.room){
  const t=performance.now();
  for(const o of groveFolk){
   const anim=groveMotion.get(o.id);
   if(!anim?.from||t>=anim.arrive||!nowVisible(o.x,o.y)||s.taken[o.id]||s.spared[o.id])continue;
   const [a,b]=grovePose(o,anim,t);
   if(Math.abs(x-a)<14&&Math.abs(y-b)<15)return [o.x,o.y]
  }
 }
 return [Math.floor(x/32),Math.floor(y/32)]
}
board.addEventListener('pointermove',ev=>{
 if(ev.pointerType==='touch'||modal||autoPath.length)return;
 const a=pointing(ev);if(!inside(...a)||target&&target.join()===a.join())return;
 target=nowVisible(...a)?a:null;updateLook()
});
board.onpointerleave=()=>{target=null;updateLook()};
board.onpointerdown=ev=>{
 if(modal||ev.button!==0||!playing||performance.now()<lockUntil||dismissRide())return;
 ev.preventDefault();board.focus();stopWalk();
 let [x,y]=pointing(ev);if(!inside(x,y))return;
 if(ghost)return ghostTap(x,y);
 if(x===12&&y===5&&besideBell())y=6;
 if(!nowVisible(x,y)){target=null;return}
 target=[x,y];const k=tile(x,y);updateLook();
 if(k==='B'&&pullBell(ev.pointerId,performance.now())){board.setPointerCapture(ev.pointerId);return}
 if(['#','~','!','w','H','f','lily','pew','stool','table'].includes(k)){return}
 if(k==='='&&!walkable(k)){toast('這裡需要渡水靴');return}
 const path=route(x,y);
 if(!path){return}
 if(!path.length){if(!walkable(k))interact(x,y,true);return}
 autoPath=path;lastClick=0;tickWalk(performance.now())
};
function tickWalk(t){
 if(held&&t>repeatAt){walkDir(held,true);repeatAt=t+(ghost?96:122)}
 if(autoPath.length&&t-lastClick>=100){
  const queued=lastClick!==0||autoPath.length>1;
  let [x,y]=autoPath.shift();lastClick=t;interact(x,y,true,queued);
  if(autoPath.length){target=autoPath[autoPath.length-1];updateLook()}
 }
}
const dirKeys={arrowup:'N',w:'N',arrowdown:'S',s:'S',arrowleft:'W',a:'W',arrowright:'E',d:'E'};
document.addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
 const k=ev.key.toLowerCase();initFX();
 if(relicLift||performance.now()<relicReadUntil){ev.preventDefault();return}
 if(k==='tab')return;
 if(playing&&!modal&&passage?.kind==='cable'){if(!ev.repeat)dismissRide();ev.preventDefault();return}
 if(film){battleKeys(ev,k);return}
 if(modal){
  if($('dialog').classList.contains('acquired')&&['e','enter',' '].includes(k)&&!ev.repeat&&
     (k==='e'||document.activeElement.tagName!=='BUTTON')){
   ev.preventDefault();$('choices').firstElementChild.click();return
  }
  if(k==='b'&&!ev.repeat){
   const openBook=[...$('choices').children].find(btn=>btn.textContent==='圖鑑');
   if(openBook){ev.preventDefault();openBook.click();return}
  }
  if(ev.target.type==='range'&&k!=='escape')return;
  if(ev.repeat&&(dirKeys[k]||k==='escape'||k==='enter'||k===' '||$('dialog').classList.contains('acquired'))){ev.preventDefault();return}
  if(k==='escape'){ev.preventDefault();closeDialog();return}
  if(!ev.repeat&&$('dialog').classList.contains('ledger')){
   const other=({f:'forge',i:'gear',b:'book',g:'parts',l:'relics'})[k];
   if(other){ev.preventDefault();$('copy').querySelector('[data-page="'+other+'"]')?.click();return}
  }
  if(dirKeys[k]&&k.startsWith('arrow')){
   const buttons=[...$('dialog').querySelectorAll('button:not(:disabled),summary')];let i=buttons.indexOf(document.activeElement);
   let nx=(i+(['N','W'].includes(dirKeys[k])?-1:1)+buttons.length)%buttons.length;buttons[nx]?.focus();ev.preventDefault()
  }
  return
 }
 if(ghostKeys(ev,k)){ev.preventDefault();return}
 if(!playing){
  if(k==='enter'&&!ev.repeat&&document.activeElement.tagName!=='BUTTON'){ev.preventDefault();begin(!loaded)}
  if(k==='escape')settingsDialog();
  if(k==='arrowdown'||k==='arrowup'){
   ev.preventDefault();let choices=[...document.querySelectorAll('nav button:not([hidden])')];let idx=choices.indexOf(document.activeElement);
   choices[(idx+(k==='arrowdown'?1:-1)+choices.length)%choices.length].focus()
  }
  return
 }
 if(dirKeys[k]){
  releaseBell();ev.preventDefault();if(ev.repeat)return;
  board.focus({preventScroll:true});autoPath=[];held=dirKeys[k];repeatAt=performance.now()+260;walkDir(held);return
 }
 if(ev.repeat)return;
 if(['e',' ','enter'].includes(k)){
  if(document.activeElement.tagName==='BUTTON'&&k!=='e')return;
  ev.preventDefault();if(!pullBell(k,performance.now())){stopWalk();investigate()}return
 }
 let act=({z:'undo',r:'rewind',m:'map',j:'notes',i:'gear',b:'book',g:'bag',l:'relics',f:'forge',escape:'settings','?':'help'})[k];
 if(act){ev.preventDefault();nav(act)}
});
document.addEventListener('keyup',e=>{releaseBell(e.key.toLowerCase());if(dirKeys[e.key.toLowerCase()]===held)held=''});
document.addEventListener('pointerdown',initFX,{capture:true});
document.addEventListener('click',e=>{
 if(relicLift||performance.now()<relicReadUntil){e.preventDefault();e.stopImmediatePropagation();return}
 if(e.target.closest('button:not([data-check])'))fx('click')},true);
document.addEventListener('fullscreenchange',syncTools);
window.addEventListener('blur',()=>{stopWalk();storeGame()});
window.addEventListener('pagehide',storeGame);
document.addEventListener('visibilitychange',()=>{acoustic.refresh();if(document.hidden){stopWalk();storeGame()}if(film)film.last=0});
let titleCanvas=$('stars'),sky=titleCanvas.getContext('2d');
function titleFrame(t){
 const w=titleCanvas.clientWidth,h=titleCanvas.clientHeight;
 if(w!==titleCanvas.width||h!==titleCanvas.height){titleCanvas.width=w;titleCanvas.height=h}
 sky.clearRect(0,0,w,h);
 for(let i=0;i<58;i++){
  let x=((i*257.13)%1000)/1000*w+Math.sin(i+t/2100)*14,y=h-((i*37.7+t*.009)%h),a=Math.max(0,Math.sin(i*23+t/980));
  if(y<h*.32||a<=.04)continue;
  sky.globalAlpha=a*.35;sky.fillStyle='#ffc75a';sky.fillRect(x-1,y-1,4,4);sky.globalAlpha=a;sky.fillStyle='#fff6b4';sky.fillRect(x,y,2,2)
 }
 sky.globalAlpha=1
}
let lastFrame=0;
function run(t){
 // A failed world interaction must not silently cancel all later frames.
 requestAnimationFrame(run);
 tendBell(t);acoustic.world(t);
 if(film){runClash(t)}else if(t-lastFrame>22){
  lastFrame=t;
  if(playing){if(!modal){tickWalk(t);if(!modal&&!ghost)advanceGrove(t);paintGame(t)}else if(relicLift)paintGame(t);else if(panorama)viewDistance(t)}
  else titleFrame(t)
 }
}
for(let el of document.querySelectorAll('[data-dir]')){
 el.onpointerdown=ev=>{
  if(!playing||modal)return;
  ev.preventDefault();el.setPointerCapture(ev.pointerId);
  stopWalk();held=el.dataset.dir;repeatAt=performance.now()+300;walkDir(held)
 };
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>{if(held===el.dataset.dir)held=''};
 el.onclick=e=>{if(e.detail===0)walkDir(el.dataset.dir)}
}
$('search').onpointerdown=e=>{
 if(pullBell(e.pointerId,performance.now())){e.preventDefault();$('search').setPointerCapture(e.pointerId)}
};
for(const evt of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(evt,e=>releaseBell(e.pointerId),true);
$('search').onclick=()=>{if(ghost&&!modal)ghostScenes();else if(!modal&&!besideBell()){stopWalk();investigate()}};
for(let el of document.querySelectorAll('[data-icon]'))el.innerHTML=icon(el.dataset.icon);
for(let el of document.querySelectorAll('[data-act]'))el.onclick=()=>nav(el.dataset.act);
$('play').onclick=()=>begin(!loaded);$('newTitle').onclick=askRestart;$('close').onclick=closeDialog;
$('veil').addEventListener('pointerdown',startDialogPress,true);
$('veil').addEventListener('pointercancel',()=>{dialogPress=null},true);
$('veil').addEventListener('click',finishDialogPress,true);
document.documentElement.style.setProperty('--vista',getComputedStyle($('landscape')).backgroundImage);loadStore();titleState();syncTools();requestAnimationFrame(run);

setInterval(()=>{if(playing&&dirty)storeGame()},2200);
