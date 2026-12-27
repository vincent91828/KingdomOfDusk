// The score is assembled while the traveller walks. Every place has a quiet
// bed and short phrases, embedded by pack.py. See score.py for the music.
const recordings=/*BANK*/{};
// Which music a place has, and what stands between it and the listener.
// "cut" is a lowpass in Hz. "rate" bends pitch and time together.
function musicScene(){
 const r=rooms[s.room],h=r.style[s.y*r.w+s.x];
 if(r===tower)return null;
 // The drowned street is the village again, heard through the sea.
 if(r===shore)return {key:'village',cut:640,rate:.92};
 if(atCourt())return {key:'coast',cut:560,rate:.92};
 // The village at the end of the world knows the same tune, only lower.
 if(r===winterCopy)return {key:'village',cut:1700,rate:.84};
 if(r===ash||r===abbey||r===priory||r!==cleft&&h===4)return {key:'keep',cut:9000,rate:1};
 if(r===cleft)return {key:'snow',cut:9000,rate:1};
 const key=soundRegion();
 return {key:key==='mine'?'vault':key,cut:r===inn||r===lodge||r===hut?2600:9000,rate:1}
}
const score=(()=>{
 const bank=new Map(),seam=5,span=(lo,hi)=>lo+Math.random()*(hi-lo);
 const phrases={};
 for(const name in recordings){
  const m=name.match(/^([a-z]+)_(dusk|past)\d$/);
  if(m)((phrases[m[1]]??={dusk:[],past:[]})[m[2]]).push(name)
 }
 let stage=null,dread=null,finale=null,elsewhere=0,restUntil=0,resting='',opening=2,quietUntil=0,previewUntil=0;
 function decode(name){
  let result=bank.get(name);
  if(result)bank.delete(name);
  else{
   const bytes=Uint8Array.from(atob(recordings[name]),c=>c.charCodeAt(0));
   result=ac.decodeAudioData(bytes.buffer);
   result.catch(()=>bank.delete(name))
  }
  bank.set(name,result);
  if(bank.size>5)bank.delete(bank.keys().next().value);
  return result
 }
 const glide=(param,value,slow)=>param.setTargetAtTime(value,ac.currentTime,slow);
 function layer(key,bus,cut=9000,rate=1){
  const out=ac.createGain(),veil=ac.createBiquadFilter();
  veil.type='lowpass';veil.Q.value=.4;veil.frequency.value=cut;out.gain.value=0;
  veil.connect(out);out.connect(bus);
  return {key,out,veil,rate,voices:new Set(),beds:0,busy:false,closed:false}
 }
 function play(into,buffer,name){
  const node=ac.createBufferSource(),level=ac.createGain(),v={node,level,name,ends:ac.currentTime+buffer.duration/into.rate};
  node.buffer=buffer;node.playbackRate.value=into.rate;level.gain.value=1;
  node.connect(level);level.connect(into.veil);into.voices.add(v);
  node.onended=()=>{into.voices.delete(v);node.disconnect();level.disconnect();if(into.phrase===v)into.phrase=null};
  node.start();return v
 }
 function leave(v,seconds){
  glide(v.level.gain,0,seconds/4);v.node.stop(ac.currentTime+seconds)
 }
 function close(into,seconds){
  if(!into||into.closed)return;
  into.closed=true;glide(into.out.gain,0,seconds/4);
  for(const v of into.voices)v.node.stop(ac.currentTime+seconds);
  setTimeout(()=>{into.veil.disconnect();into.out.disconnect()},seconds*1000+300)
 }
 // Decoding takes a moment. A layer that closed meanwhile stays closed.
 function fetchInto(into,name,then){
  into.busy=true;
  decode(name).then(buffer=>{if(!into.closed&&!muted())then(buffer)},err=>{
   console.warn('無法播放樂曲',name,err);into.nextPhrase=into.nextBed=ac.currentTime+20
  }).finally(()=>into.busy=false)
 }
 function stopAll(seconds){
  close(stage,seconds);close(dread,seconds);close(finale,seconds);stage=dread=finale=null
 }
 const muted=()=>!sound||!mix.music||document.hidden||ac.state!=='running';
 function begin(){
  if(ac)stopAll(1.2);
  opening=5;quietUntil=previewUntil=restUntil=elsewhere=0
 }
 function enter(key,bus,scene,now){
  stage=layer(key,bus,scene.cut,scene.rate);
  // Two or three rounds, then the place is left to its own sounds for a while.
  stage.rounds=2+(Math.random()<.5);stage.nextBed=now;stage.phase=s.phase;
  stage.nextPhrase=now+opening+span(2,5);opening=2
 }
 function phraseOf(into){
  const set=phrases[into.key][s.phase&&playing?'past':'dusk'],left=set.filter(n=>n!==into.lastPhrase);
  return left[Math.floor(Math.random()*left.length)]||set[0]
 }
 function step(bus,danger){
  if(!ac?.decodeAudioData)return;
  const now=ac.currentTime,testing=now<previewUntil;
  if(muted()){previewUntil=0;stopAll(.2);return}
  let scene=playing?musicScene():{key:'village',cut:9000,rate:1};
  if(!scene&&testing)scene={key:'village',cut:9000,rate:1};
  if(finale){
   const over=finale.voices.size===0&&!finale.busy;
   glide(finale.out.gain,1,.3);
   if(over){close(finale,.1);finale=null;resting='';restUntil=now+4}
   if(stage){close(stage,3);stage=null}
   if(dread){close(dread,2);dread=null}
   return
  }
  if(!scene){close(stage,3.5);close(dread,2);stage=dread=null;restUntil=0;return}
  // Crossing a border for a few steps does not turn the page.
  if(stage&&stage.key!==scene.key){
   if(testing){}
   else if(!elsewhere)elsewhere=now;
   else if(now-elsewhere>1.6){close(stage,5);stage=null;elsewhere=0;restUntil=0}
  }else elsewhere=0;
  if(!stage){
   // The silence belongs to one place. The next one speaks up at once.
   if(now<restUntil&&!testing&&(!resting||resting===scene.key))return dreadful(bus,danger,now);
   enter(scene.key,bus,scene,now)
  }
  const boss=!!film?.d?.boss,fear=boss?1:Math.min(1,danger*1.25),here=stage.key===scene.key?scene:null;
  // The closer something waits, the lower and duller the music sinks.
  if(here){
   stage.rate=here.rate;
   glide(stage.veil.frequency,here.cut*(1-.72*fear),.9);
   for(const v of stage.voices)glide(v.node.playbackRate,here.rate*(1-.055*fear),1.3)
  }
  const distance=distanceToBell();
  glide(stage.out.gain,now<quietUntil?0:testing?1:Math.min(boss?.1:1-.6*fear,distance<9?.18+.09*distance:1,film?.55:modal?.74:1),now<quietUntil?.25:.8);
  if(stage.phase!==s.phase){
   // Stepping into the other era ends the sentence. The next voice is older.
   stage.phase=s.phase;
   if(stage.phrase){leave(stage.phrase,2.4);stage.phrase=null}
   stage.nextPhrase=now+span(1.2,2.4)
  }
  if(!stage.busy&&now>=stage.nextBed-.4&&stage.beds<stage.rounds){
   const into=stage;
   fetchInto(into,into.key+'_bed',buffer=>{
    play(into,buffer,'bed');into.beds++;
    into.nextBed=ac.currentTime+(buffer.duration-seam)/into.rate
   })
  }else if(!stage.busy&&!stage.phrase&&(testing||now>=stage.nextPhrase&&!modal&&!film&&fear<.5&&now>=quietUntil&&stage.beds<=stage.rounds&&now<stage.nextBed-(stage.beds<stage.rounds?0:9))){
   const into=stage,name=phraseOf(into);
   fetchInto(into,name,buffer=>{
    if(into.phase!==s.phase)return;
    into.phrase=play(into,buffer,name);into.lastPhrase=name;into.phrase.sample=testing;
    into.nextPhrase=ac.currentTime+buffer.duration/into.rate+span(4,13)
   })
  }else if(stage.beds>=stage.rounds&&now>stage.nextBed+seam&&!stage.voices.size&&!stage.busy){
   resting=stage.key;close(stage,.1);stage=null;restUntil=now+span(12,24)
  }
  // Waiting time does not run while a page or a duel is open.
  if((modal||film)&&!testing)stage&&(stage.nextPhrase=Math.max(stage.nextPhrase,now+1.5));
  dreadful(bus,danger,now)
 }
 // A pulse with no tune, for whatever stands ahead.
 function dreadful(bus,danger,now){
  const boss=!!film?.d?.boss,want=boss?.95:danger>.12&&!film?Math.min(.8,danger*1.1):0;
  if(!want){if(dread){close(dread,4);dread=null}return}
  if(!dread){dread=layer('peril',bus);dread.nextBed=now}
  glide(dread.out.gain,now<quietUntil?0:modal?want*.6:want,boss?.35:.9);
  if(!dread.busy&&now>=dread.nextBed-.4){
   const into=dread;
   fetchInto(into,'peril',buffer=>{play(into,buffer,'peril');into.nextBed=ac.currentTime+buffer.duration-seam})
  }
 }
 function victory(){
  if(!ac)return;
  quietUntil=ac.currentTime+4.25;previewUntil=0;
  close(dread,.8);dread=null
 }
 // Six ways to end the story. Only the watchman never hears the eighth note.
 function ending(kind,bus=lastBus){
  if(!ac?.decodeAudioData||!bus||muted())return;
  close(finale,1);finale=layer('finale',bus);
  const into=finale;fetchInto(into,kind==='vigil'?'village_dusk1':'dawn',buffer=>play(into,buffer,'finale'))
 }
 let lastBus=null;
 function preview(){
  if(!ac||!sound||!mix.music)return;
  previewUntil=ac.currentTime+8
 }
 function cancelPreview(){
  previewUntil=0;
  if(stage?.phrase?.sample){leave(stage.phrase,.8);stage.phrase=null}
 }
 return {begin,step(bus,danger){lastBus=bus;step(bus,danger)},victory,ending,preview,cancelPreview,
  now:()=>({key:stage?.key||null,beds:stage?.beds||0,phrase:stage?.phrase?.name||null,dread:!!dread,finale:!!finale,voices:(stage?.voices.size||0)+(dread?.voices.size||0)})}
})();
