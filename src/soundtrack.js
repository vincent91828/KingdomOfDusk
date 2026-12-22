// Local performances, embedded by pack.py. One shared clock across regions.
// Scene changes only affect which recording the NEXT opening will sample.
const recordings=/*BANK*/{};
const score=(()=>{
 const bank=new Map(),cursors=new Map();
 // Count only active exploration. Doors and biome boundaries never restart a gap.
 const gap=()=>30+Math.random()*30,opening=()=>20+Math.random()*15;
 let current=null,pending=null,last=null,remaining=opening(),quietUntil=0,previewUntil=0;
 function decode(key){
  if(bank.has(key))return bank.get(key);
  const bytes=Uint8Array.from(atob(recordings[key]),c=>c.charCodeAt(0));
  const result=ac.decodeAudioData(bytes.buffer);
  bank.set(key,result);
  if(bank.size>2)bank.delete(bank.keys().next().value);
  return result
 }
 function retire(piece,now){
  if(current!==piece)return;
  current=null;
  if(piece.sample)return;
  const cursor=piece.offset+Math.min(piece.duration,Math.max(0,now-piece.began));
  cursors.set(piece.key,cursor<=piece.node.buffer.duration-19.99?cursor:0);
  remaining=gap()
 }
 function hush(seconds){
  pending=null;
  if(!current)return;
  const piece=current,now=ac.currentTime;
  retire(piece,now);
  piece.level.gain.setTargetAtTime(0,now,seconds/5);
  piece.node.stop(now+seconds)
 }
 function begin(){
  if(ac)hush(.4);
  remaining=opening();last=null;quietUntil=previewUntil=0;cursors.clear()
 }
 const muted=()=>!sound||!mix.music||document.hidden||ac.state!=='running';
 const sheltered=()=>!playing||s.room===tower.id||ac.currentTime<quietUntil;
 async function start(key,bus,sample){
  const ticket=pending={sample};
  try{
   const buffer=await decode(key),now=ac.currentTime;
   if(ticket!==pending||muted()||(sample?now>=previewUntil:sheltered()||modal))return;
   const offset=sample?0:cursors.get(key)||0,left=buffer.duration-offset;
   // Leave at least twenty seconds for a return visit. A short tail can
   // play to its natural end. No slice is looped or stitched to the next.
   const duration=sample?Math.min(8,previewUntil-now):left<=45?left:20+Math.random()*Math.min(25,left-40);
   const node=ac.createBufferSource(),envelope=ac.createGain(),level=ac.createGain();
   node.buffer=buffer;node.connect(envelope);envelope.connect(level);level.connect(bus);
   const gain=envelope.gain;
   gain.setValueAtTime(0,now);gain.linearRampToValueAtTime(1,now+(sample ? .28 : 2.9));
   gain.setValueAtTime(1,now+duration-(sample ? .55 : 4.6));gain.linearRampToValueAtTime(0,now+duration);
   const piece={key,node,level,offset,sample,began:now,duration};
   node.onended=()=>{
    node.disconnect();envelope.disconnect();level.disconnect();
    retire(piece,ac.currentTime)
   };
   node.start(now,offset,duration);current=piece
  }catch(err){
   bank.delete(key);
   if(ticket===pending){if(sample)previewUntil=0;else remaining=gap()}
   console.warn('無法播放樂曲',key,err)
  }finally{if(ticket===pending)pending=null}
 }
 function step(bus,danger){
  if(!ac?.decodeAudioData)return;
  const now=ac.currentTime,elapsed=last===null?0:Math.max(0,Math.min(1,now-last));
  last=now;
  const testing=now<previewUntil;
  if(muted()){previewUntil=0;hush(.15);return}
  if(!testing&&sheltered()){hush(s.room===tower.id?2.2:.85);return}
  if(!testing&&(pending?.sample||current?.sample)){hush(.24);return}
  if(current){
   const distance=distanceToBell();
   const volume=testing ? 1 : film?.d?.boss ? .14 :
    Math.min(1-.76*danger,distance<9 ? .18+.09*distance : 1,film ? .6 : modal ? .74 : 1);
   current.level.gain.setTargetAtTime(volume,now,.48);
   return
  }
  if(pending||!testing&&(modal||film))return;
  if(!testing){
   remaining-=elapsed;
   if(remaining>0)return
  }
  const region=playing?soundRegion():'village';
  start(region==='mine'?'vault':region,bus,testing)
 }
 function victory(){
  if(!ac)return;
  quietUntil=ac.currentTime+4.25;previewUntil=0;hush(.7)
 }
 function preview(){
  if(!ac||!sound||!mix.music)return;
  previewUntil=ac.currentTime+8
 }
 function cancelPreview(){
  previewUntil=0;
  if(current?.sample||pending?.sample)hush(.25)
 }
 return {begin,step,victory,preview,cancelPreview}
})();
