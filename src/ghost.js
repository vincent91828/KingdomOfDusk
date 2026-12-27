// V19.7. A debugging walk through the scenery. The traveller becomes a copy
// that touches nothing. Saving is refused in core.js for as long as `ghost`
// is set, so closing the page halfway leaves the real journey as it was.
const ghostSpeeds=[1,2,4],ghostWorks=['照存檔','全開','全關'];
const ghostFlags=['belfry','causeway','cellar','farbank','hawser','hemlock','mill','mirrorSea','northSeal','orchard','pole','post','rails','sails','seaway','sluice','span','twin','watchfire','wharf'];
const ghostTour=[
 ['中央',[land,inn,hut,abbey,loft,wharf,deep,ash,shore,tower,vaultSky]],
 ['北境',[downs,birches,lodge,cleft,highPass,ridge,priory,icewalk,winterCopy]],
 ['東礦',[forgeLand,haulway]],['西林',[forest,mere]],['南海',[sea,headland,skerries]]
];
const ghostOrder=ghostTour.flatMap(([,list])=>list);
function ghostLanding(r){
 if(r===land)return [60,60];
 const way=portals.find(p=>p.to[0]===r.id);
 return way?way.to.slice(1):r===winterCopy?[8,15]:[r.w>>1,r.h>>1]
}
function enterGhost(){
 if(ghost||!playing)return;
 stopWalk();storeGame();
 const keep={s,undoStack,atlas,pins};
 s=copy(s);atlas=copy(atlas);pins=copy(pins);undoStack=[];
 s.hp=s.max;ghost={keep,speed:1,works:0};
 breakHunt();closeDialog();ghostRefresh();toast('幽靈模式。這裡的一切都不會存檔')
}
function leaveGhost(){
 if(!ghost)return;
 const {keep}=ghost;
 ghost=null;atlas=keep.atlas;pins=keep.pins;undoStack=keep.undoStack;crossing=null;
 recover(keep.s);ghostRefresh();toast('回到原本的位置')
}
function ghostRefresh(){
 stepAnim=null;target=null;crossing=null;lockUntil=0;
 $('app').classList.toggle('ghostly',!!ghost);$('ghostBar').hidden=!ghost;
 $('search').textContent=ghost?'場景':'調查';
 reveal();update()
}
// Everything on the screen is in sight. Nothing is charted, lit or met.
function ghostSight(){
 const [cx,cy]=focusTile(s.x,s.y),u=Math.floor(cx)-10,v=Math.floor(cy)-7;
 visible.clear();
 for(let y=v;y<v+16;y++)for(let x=u;x<u+22;x++)if(inside(x,y))visible.add(keyAt(x,y));
 rev++
}
// Doors open on contact. Those of the other era stay shut, or empty grass
// at dusk would drop the ghost into a church that only stands yesterday.
function ghostDoor(x,y){
 const o=things.get(keyAt(x,y));
 if(!o||o.phase!=null&&o.phase!==s.phase)return false;
 if(o.k==='portal')ghostGo(rooms[o.to[0]],o.to[1],o.to[2],o.mode??s.phase);
 else if(o.k==='rug')ghostGo(cleft,10,5);
 else if(o.k==='burrow')ghostGo(lodge,14,12);
 else return false;
 fx('ivy');return true
}
// A tap on any part of a building finds its door.
function ghostTap(x,y){
 const home=rooms[s.room].decor.find(d=>(d.phase==null||d.phase===s.phase)&&Math.abs(x-d.x)<=d.w>>1&&y<=d.y&&y>d.y-d.h);
 if(!(home&&ghostDoor(home.x,home.y)||ghostDoor(x,y)))ghostMove(x,y)
}
function ghostMove(x,y){
 const r=rooms[s.room],u=Math.max(0,Math.min(r.w-1,x)),v=Math.max(0,Math.min(r.h-1,y));
 if(u===s.x&&v===s.y)return;
 stepAnim={dx:u-s.x,dy:v-s.y,time:performance.now()};s.x=u;s.y=v;reveal();ghostStatus()
}
function ghostStep(key){
 const [dx,dy]=dirs[key],n=ghostSpeeds[ghost.speed];
 s.face=key;
 // A long stride must not jump over a doorway.
 for(let i=1;i<=n;i++)if(inside(s.x+dx*i,s.y+dy*i)&&ghostDoor(s.x+dx*i,s.y+dy*i))return;
 ghostMove(s.x+dx*n,s.y+dy*n)
}
function ghostGo(r,x,y,phase=s.phase){
 closeDialog();moveWorld(r.id,x,y,phase);crossing=null;lockUntil=0;stepAnim=null
}
function ghostNext(n){
 const i=ghostOrder.indexOf(rooms[s.room]),r=ghostOrder[(i+n+ghostOrder.length)%ghostOrder.length];
 ghostGo(r,...ghostLanding(r))
}
// Shows a scene with its mechanisms as saved, all worked, or never touched.
function ghostMechanisms(){
 const from=ghost.keep.s,n=ghost.works=(ghost.works+1)%3;
 for(const k of ['catches','freight','sunPorts','facets','beacon','shuttered'])if(from[k]===undefined)delete s[k];else s[k]=from[k];
 s.discoveries=copy(from.discoveries);
 if(n){
  for(const k of ghostFlags)if(n===1)s.discoveries[k]=1;else delete s.discoveries[k];
  s.catches=n===1?3:0;s.sunPorts=n===1?3:0;s.beacon=n===1;s.shuttered=false;if(n===2)s.freight=0
 }
 reveal();update()
}
function ghostScenes(){
 if(!ghost)return;
 const button=(label,data,on)=>'<button class="option'+(on?' here':'')+'" data-ghost="'+data+'">'+label+'</button>';
 const html='<div class="ghostScenes">'+ghostTour.map(([name,list])=>'<h3>'+name+'</h3><div>'+list.map(r=>button(r.title,'r'+r.id,r.id===s.room)).join('')+'</div>').join('')+
  '<h3>風行原各處</h3><div>'+land.landmarks.map((a,i)=>button(a.name,'m'+i)).join('')+'</div></div>';
 openDialog('幽靈模式','去哪裡看',html,[['返回',closeDialog],['離開幽靈模式',leaveGhost]]);
 for(const el of $('copy').querySelectorAll('[data-ghost]'))el.onclick=()=>{
  const id=+el.dataset.ghost.slice(1);
  if(el.dataset.ghost[0]==='r')ghostGo(rooms[id],...ghostLanding(rooms[id]));
  else ghostGo(land,Math.round(land.landmarks[id].x),Math.round(land.landmarks[id].y))
 }
}
const ghostActions={
 prev:()=>ghostNext(-1),next:()=>ghostNext(1),scenes:ghostScenes,
 era:()=>ghostGo(rooms[s.room],s.x,s.y,1-s.phase),
 speed:()=>{ghost.speed=(ghost.speed+1)%ghostSpeeds.length;ghostStatus()},
 works:ghostMechanisms,leave:leaveGhost
};
function ghostStatus(){
 if(!ghost)return;
 const set=(id,text)=>{$('ghostBar').querySelector('[data-ghost-act="'+id+'"] span').textContent=text};
 $('ghostWhere').textContent=rooms[s.room].title+'　'+s.x+', '+s.y;
 set('era',s.phase?'昨日':'黃昏');set('speed',ghostSpeeds[ghost.speed]+' 格');set('works',ghostWorks[ghost.works])
}
// Returns true when the key belonged to the ghost.
function ghostKeys(ev,k){
 if(ev.code==='Backquote'||k==='`'){
  if(!ev.repeat&&!modal){ghost?leaveGhost():enterGhost()}
  return playing&&!modal
 }
 if(!ghost||modal||dirKeys[k])return false;
 const act=({'[':'prev',']':'next',m:'scenes',t:'era',v:'speed',k:'works'})[k];
 if(act){if(!ev.repeat)ghostActions[act]();return true}
 if(['e',' ','enter'].includes(k)){if(!ev.repeat)ghostScenes();return true}
 return k!=='escape'&&k!=='?'
}
for(const el of document.querySelectorAll('[data-ghost-act]'))el.onclick=()=>{if(ghost&&!modal){stopWalk();ghostActions[el.dataset.ghostAct]();if(!modal)board.focus({preventScroll:true})}};
