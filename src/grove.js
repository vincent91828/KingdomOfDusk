// "things" is a lifetime ledger keyed by spawn. Each lane reserves its own
// clear tiles. Position, direction and flight belong to the reversible world,
// while interpolation and the footprints below only live for a few frames.
const groveCells=new Map(),groveFolk=[],groveMotion=new Map();
function fieldThing(id){
 const animal=groveCells.get(id);
 if(!animal)return things.get(id);
 return id===idAt(animal.r,animal.x,animal.y)?animal:undefined
}
function territory(kind,path){
 const [x,y]=path[0],o=things.get(idAt(0,x,y));
 if(!o?.species||bosses[o.k])throw Error('Invalid forest animal');
 for(const [u,v] of path){
  const id=idAt(0,u,v);
  if(groveCells.has(id)||things.has(id)&&id!==o.id||!['.','+'].includes(L.grid[v][u])||
     L.past.has(id)||stagTrail.some(([a,b])=>a===u&&b===v))throw Error('Occupied trail '+[u,v]);
  groveCells.set(id,o)
 }
 o.roving=kind;o.trail=path;groveFolk.push(o);
 // The journal, atlas, tactics and portraits all refer to this same animal.
 const point=()=>path[s.roam[o.id]?.index??0];
 Object.defineProperties(o,{x:{get:()=>point()[0]},y:{get:()=>point()[1]}});
 return o
}
territory('graze',[[45,61],[45,62],[44,62],[44,61],[43,61],[43,60],[44,60]]);
territory('patrol',[[42,55],[43,55],[44,55],[45,55],[46,55]]);
const shyBud=territory('flee',[[46,56],[47,56],[48,56],[48,55],[48,53],[49,53]]);
function resetGrove(){groveMotion.clear()}
function advanceGrove(t){
 if(s.room||modal||document.hidden||s.x<33||s.x>58||s.y<46||s.y>68)return;
 let changed=false;
 for(const o of groveFolk){
  const {id,trail,roving}=o;
  if(s.taken[id]||s.spared[id])continue;
  const near=Math.hypot(s.x-o.x,s.y-o.y);
  if(near>9)continue;
  let anim=groveMotion.get(id);
  if(!anim){anim={next:t+300+id%510,prints:[]};groveMotion.set(id,anim)}
  const mode=s.roam[id]||{index:0,dir:1},i=mode.index;
  const shy=roving==='flee',guard=roving==='patrol';
  const startled=shy&&near<=2.85&&nowVisible(o.x,o.y)&&i<trail.length-1;
  if(t<anim.next&&(!startled||anim.from&&t<anim.arrive+45))continue;
  // Respect a selected target and the whole queued walk. A guard may stop
  // next to a player but can never initiate a fight, or walk onto them.
  const reserved=(a,b)=>a===s.x&&b===s.y||autoPath.some(([x,y])=>a===x&&b===y);
  if(reserved(o.x,o.y)||!shy&&near<=1.01){anim.next=t+210;continue}
  let dir=mode.dir;
  if(shy){
   if(startled||mode.running)dir=1;
   else if(i&&near>5.4)dir=-1;
   else continue
  }else if(!guard&&Math.random()<.32)dir=-dir;
  if(!trail[i+dir])dir=-dir;
  const [x,y]=trail[i+dir];
  if(reserved(x,y)||shy&&x===o.x&&Math.abs(o.y-y)===2&&reserved(x,54)){
   anim.next=t+210;continue
  }
  const running=shy&&dir>0;
  const duration=(running?176:guard?350:262)*Math.max(1,Math.abs(y-o.y));
  anim.from=[o.x,o.y];anim.start=t;anim.arrive=t+duration;
  anim.next=anim.arrive+(running?58:guard?(i+dir===0||i+dir===trail.length-1?1580:648):930+Math.random()*1080);
  anim.prints=anim.prints.filter(p=>t-p.time<3250);
  anim.prints.push({x:o.x,y:o.y,time:t,dx:x-o.x,dy:Math.sign(y-o.y)});
  if(Math.abs(y-o.y)===2)anim.prints.push({x,y:54,time:t+duration/2,dx:0,dy:Math.sign(y-o.y)});
  s.roam[id]={index:i+dir,dir,running:running&&i+dir<trail.length-1};
  if(nowVisible(x,y))markEncounter(o);
  changed=true
 }
 if(changed){dirty=true;rev++;update()}
}
