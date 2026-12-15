// Library of local performances and short dry foley, embedded by pack.py.
// Music is decoded lazily. The two most recent recordings stay in memory.
const recordings=/*BANK*/{};
const score=(()=>{
 const bank=new Map(),resumePoints=new Map(),waitUntil=new Map();
 let current=null,candidate=null,arrived=0,quietUntil=0,previewUntil=0,pending=null,sequence=0;
 function decode(key){
  if(bank.has(key))return bank.get(key);
  const bytes=Uint8Array.from(atob(recordings[key]),c=>c.charCodeAt(0));
  const result=ac.decodeAudioData(bytes.buffer);
  bank.set(key,result);
  if(bank.size>2)bank.delete(bank.keys().next().value);
  return result
 }
 function fade(time){
  if(!current)return;
  const old=current;
  current=null;
  const cursor=old.offset+ac.currentTime-old.started;
  // A short detour should not replay the opening bars.
  resumePoints.set(old.key,cursor<old.node.buffer.duration-9?Math.max(0,cursor-.55):0);
  old.level.gain.setTargetAtTime(0,ac.currentTime,time/5);
  old.node.stop(ac.currentTime+time)
 }
 function choose(key,now){
  if(candidate===key)return;
  candidate=key;arrived=now;sequence++;pending=null
 }
 async function start(key,bus,ticket){
  pending=key;
  try{
   const buffer=await decode(key);
   if(sequence!==ticket||!sound||!mix.music||document.hidden||ac.state!=='running')return;
   const node=ac.createBufferSource(),level=ac.createGain();
   const started=ac.currentTime,offset=resumePoints.get(key)||0;
   node.buffer=buffer;node.connect(level);level.connect(bus);
   level.gain.value=0;
   level.gain.setTargetAtTime(1,started,offset ? .88 : .51);
   node.onended=()=>{
    node.disconnect();level.disconnect();
    if(current?.node===node){
     current=null;resumePoints.delete(key);
     waitUntil.set(key,ac.currentTime+17+Math.random()*19)
    }
   };
   fade(3.3);
   node.start(started,offset);current={node,level,key,started,offset}
  }catch(err){
   bank.delete(key);waitUntil.set(key,ac.currentTime+30);
   console.warn('無法播放樂曲',key,err)
  }finally{if(sequence===ticket)pending=null}
 }
 function step(bus,danger){
  if(!ac?.decodeAudioData)return;
  const now=ac.currentTime,testing=now<previewUntil;
  const region=playing?soundRegion():'village',key=region==='mine'?'vault':region;
  const stop=!sound||!mix.music||document.hidden||ac.state!=='running';
  const quiet=!testing&&(!playing||s.room===tower.id||now<quietUntil);
  choose(stop||quiet?null:key,now);
  if(stop||quiet){fade(stop ? .18 : s.room===tower.id?2.35:1);return}
  if(current){
   const nearby=distanceToBell();
   const volume=testing?1:film?.d?.boss ? .13 : Math.min(1-.8*danger,nearby<9 ? .17+.09*nearby : 1,film ? .72 : 1);
   current.level.gain.setTargetAtTime(volume,now,.53)
  }
  if(current?.key===key||pending===key||now<(waitUntil.get(key)||0))return;
  if(testing||now-arrived>=(current?1.3:.17))start(key,bus,sequence)
 }
 function victory(){
  if(!ac)return;
  quietUntil=ac.currentTime+4.25;previewUntil=0
 }
 function preview(){
  if(!ac||!sound||!mix.music)return;
  waitUntil.clear();previewUntil=ac.currentTime+8
 }
 function cancelPreview(){previewUntil=0}
 return {step,victory,preview,cancelPreview}
})();
