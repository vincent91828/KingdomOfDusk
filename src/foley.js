// The mixer shares one local output. Layers and events have independent gains.
function soundRegion(){
 const r=rooms[s.room],h=r.style[s.y*r.w+s.x];
 if(snowCountry(r))return 'snow';
 if(r===mere||r===forest||r===birches||r===hut||(!s.room&&[0,3].includes(h)))return 'woods';
 if(r===haulway||r===forgeLand||r===ash||h===8)return 'kiln';
 if(r===skerries||r===headland||r===wharf||r===sea||r===loft||r===shore||h===6||!s.room&&s.y>=74)return 'coast';
 if(r===deep||r===vaultSky||r===tower||h===5||h===7)return 'vault';
 return h===2?'mine':h===4?'keep':'village'
}
function nearbySounds(){
 const out={},x=s.x,y=s.y;
 function hear(type,dx,dy,r,name){
  const distance=Math.hypot(dx,dy);
  if(distance>=r)return;
  const gain=(1-distance/r)**1.35;
  if(!out[type]||gain>out[type].gain)out[type]={gain,pan:Math.max(-.88,Math.min(.88,dx/Math.max(2.2,distance))),dx,dy,name}
 }
 if(s.room===cleft.id)hear('water',19-x,5-y,11,'瀑布');
 for(let u=x-8;u<=x+8;u++)for(let v=y-8;v<=y+8;v++){
  if(!inside(u,v))continue;
  const dx=u-x,dy=v-y,k=ground(u,v),o=objectAt(u,v);
  if(watery(k))hear(s.room===10?'lava':'water',dx,dy,7);
  if((k==='v'||k==='i')&&!s.taken['path'+keyAt(u,v)])hear('secret',dx,dy,4.6,k==='v'?'石板下的水聲':'葉隙裡的風聲');
  if(!o)continue;
  if(o.k==='camp'||o.k==='hearth'||o.k==='kiln'||o.k==='beacon'&&beaconLit())hear('fire',dx,dy,5.5);
  if(bosses[o.k]&&!s.spared[o.id])hear('danger',dx,dy,8);
  if(o.k==='crack'||o.k==='seal')hear('secret',dx,dy,5.6,'牆後的金屬碰撞聲');
  if(o.k==='portal'&&o.style==='ivy'&&!s.taken['path'+o.id])hear('secret',dx,dy,5,'藤蔓後的滴水聲');
  if(o.k==='well'&&!s.read.well)hear('secret',dx,dy,4.2,'井壁裡的回音');
  if(o.k==='mirror'&&s.dark[o.lamp]&&!s.phase)hear('secret',dx,dy,5,'鏡面上的水聲')
 }
 return out
}
function surfaceSound(){
 const r=rooms[s.room],k=ground(s.x,s.y);
 if(k==='mist'||watery(k))return 'splash';
 if(k==='-'||[2,3,6].includes(s.room))return 'wood';
 if(snowCountry(r))return 'snow';
 if(k==='.'&&[0,1,3,6,11].includes(r.style[s.y*r.w+s.x]))return 'grass';
 return 'sole'
}
const acoustic=(()=>{
 let output,channels,scenery={},nextScan=0,nextSpot=0,nextSecret=0,nextFire=0,restUntil=0;
 let lastGather=null;
 let heardBell=false,place='',lastCaption='',lastHit=-1,lastHint='';
 const buffers=new Map(),voices=new Set();
 function random(lo,hi){return lo+Math.random()*(hi-lo)}
 function connectPan(source,x=0){
  if(!ac.createStereoPanner)return source;
  const p=ac.createStereoPanner();p.pan.value=x;source.connect(p);return p
 }
 function ease(param,value,duration=.04){
  param.setTargetAtTime(value,ac.currentTime,duration)
 }
 function volume(){
  if(!channels)return;
  for(const name in channels){
   const n=mix[name]/100;
   ease(channels[name].gain,n**1.24,.045)
  }
  ease(output.gain,sound&&!document.hidden ? .84 : 0,.012)
 }
 function init(){
  if(!sound)return;
  try{
   if(!ac){
    ac=new AudioContext({latencyHint:'interactive'});
    const limit=ac.createDynamicsCompressor();
    limit.threshold.value=-10;limit.knee.value=10;limit.ratio.value=6;
    limit.attack.value=.003;limit.release.value=.15;
    output=ac.createGain();output.gain.value=0;output.connect(limit);limit.connect(ac.destination);
    channels={};
    for(const key in defaultMix){
     const g=ac.createGain();channels[key]=g;g.connect(output)
    }
    volume()
   }
   if(ac.state==='suspended'||ac.state==='interrupted')ac.resume().catch(()=>{})
  }catch{ac=null;channels=null}
 }
 // Render surface and object sounds from short band-limited noise, swept
 // pressure pulses and the inharmonic resonances of individual materials.
 function render(name){
  if(buffers.has(name))return buffers.get(name);
  const sr=24000,clip=recordings['fx_'+name];
  if(clip){
   const bytes=atob(clip),buf=ac.createBuffer(1,bytes.length/2,sr),data=buf.getChannelData(0);
   for(let i=0;i<data.length;i++)data[i]=((bytes.charCodeAt(2*i)|(bytes.charCodeAt(2*i+1)<<8))<<16>>16)/32768;
   buffers.set(name,buf);return buf
  }
  const tmp=new Float32Array(sr*1.6);
  let end=0;
  function layer(at,dur,gain,attack,decay,gen){
   const a=Math.round(at*sr),count=Math.floor(dur*sr);
   end=Math.max(end,a+count);
   for(let i=0;i<count;i++){
    const u=i/count,v=i/sr;
    tmp[a+i]+=gen(u,v)*gain*Math.min(1,v/attack)*((1-u)**decay)
   }
  }
  function rub(at,dur,vol,low,high,rise=.002,tail=2,drift=0){
   let a=0,b=0;
   const l=1-Math.exp(-6.28*low/sr),h=1-Math.exp(-6.28*high/sr);
   layer(at,dur,vol,rise,tail,u=>{
    a+=(Math.random()*2-1-a)*Math.min(1,h*(1+drift*u));b+=l*(a-b);
    return a-b
   })
  }
  function bump(at,dur,vol,from,to,fall=3,rise=.001){
   let p=0;
   layer(at,dur,vol,rise,fall,u=>{
    p+=6.283185*(to+(from-to)*(1-u)**3)/sr;
    return Math.sin(p)
   })
  }
  function grit(n,span,lo,tone,vol){
   for(let j=0;j<n;j++)rub(random(.001,span),random(.009,.048),vol*random(.4,1),lo,tone)
  }
  switch(name){
   case 'drain':rub(0,.42,.84,240,640,.18,.92,3.1);rub(.14,.3,.27,950,5600,.12,1.6);break;
   case 'page':rub(0,.185,.58,400,2900,.03);rub(.06,.16,.38,1100,5100,.027);break;
   case 'click':rub(0,.04,.72,410,5400);bump(0,.036,.3,700,250);break;
   case 'deny':rub(0,.16,.6,200,2200);bump(0,.102,.37,163,80);break;
   case 'grass':rub(0,.14,.64,520,3850,.008);grit(7,.083,900,4600,.29);bump(0,.083,.3,157,64);break;
   case 'snow':rub(0,.198,.59,730,6800,.027);grit(11,.11,2100,7400,.26);rub(.008,.16,.83,37,553);break;
   case 'wood':bump(0,.116,.43,265,149);rub(0,.09,.81,180,2650);bump(.023,.088,.18,487,338);break;
   case 'sole':rub(0,.113,.92,240,2210);rub(.036,.08,.5,600,4600);bump(0,.071,.36,173,89);break;
   case 'splash':rub(0,.34,.72,590,4300,.012);grit(13,.18,550,7000,.34);bump(0,.088,.28,226,110);break;
   case 'granite':grit(14,.53,530,2900,.35);rub(0,.57,1.54,32,550);break;
   case 'twig':grit(4,.073,2320,7530,.65);rub(0,.079,.92,570,3300);break;
   case 'bird':bump(0,.147,.32,1960,3527,1.24,.038);rub(.003,.117,.16,1800,6500,.05);break;
   case 'insect':for(let j=0;j<4;j++)rub(j*.035,.038,.53,3980,6310,.011);break;
   case 'drop':bump(.001,.099,.39,568,1497,2,.003);rub(0,.096,.31,260,2250);rub(.061,.32,.17,480,980);break;
   case 'gust':rub(0,1.46,1.34,160,1040,.47,1.12,-.66);rub(.022,1.25,.8,35,348,.32,1.05);break;
   case 'rustle':rub(0,.74,.5,650,4320,.22,1.46);grit(19,.58,2100,6700,.15);break;
   case 'surf':rub(0,1.52,1.1,160,1120,.31,1.21,-.54);rub(.027,1.244,.41,650,5260,.31,1.27);break;
   default:return null
  }
  const buf=ac.createBuffer(1,end,sr),data=buf.getChannelData(0);
  for(let i=0;i<end;i++)data[i]=Math.tanh(tmp[i]);
  buffers.set(name,buf);return buf
 }
 function play(name,gain=.4,pan=0,rate=1,bus='combat',delay=0,wide=0){
  if(!sound||!channels||document.hidden||ac.state!=='running'||gain<.001||voices.size>=40)return;
  if(!mix[bus])return;
  const data=render(name);if(!data)return;
  const node=ac.createBufferSource(),amp=ac.createGain(),when=ac.currentTime+delay;
  node.buffer=data;node.playbackRate.value=rate*random(.94,1.059);
  amp.gain.value=gain;
  const out=connectPan(amp,pan);
  if(wide&&out.pan)out.pan.linearRampToValueAtTime(wide,when+data.duration*.71/rate);
  node.connect(amp);out.connect(channels[bus]);
  const v={node,amp,bus};voices.add(v);
  node.onended=()=>{voices.delete(v);node.disconnect();amp.disconnect();out.disconnect()};
  node.start(when);return v
 }
 function clear(bus){
  if(!bus||bus==='combat')lastHit=-1;
  for(const v of voices)if(!bus||v.bus===bus){ease(v.amp.gain,0,.006);v.node.stop(ac.currentTime+.03);voices.delete(v)}
 }
 function strike(d,e,pan,speed=1){
  if(e.kind==='shift'){phase(d,e.phase);return}
  const mine=e.kind==='hero',id=d.kit[0],heavy=mine?['hammer','axe','scale'].includes(id):!!(d.boss||['6','8','9','beast'].includes(d.k));
  const p=pan??(mine?.38:-.38),chain=e.extra||e.second;
  const rate=(chain?1.21:heavy?.78:mine&&id==='sprout'?1.25:1)*(1+.075*(speed-1));
  const soften=e.finish?1:1/Math.pow(speed,.27);
  const volume=Math.min(.9,.45+Math.sqrt(e.damage/(mine?d.hp:d.maximum))*.44)*(chain?.91:1);
  if(e.kind==='heal'){play('drain',.38,.35,1,'combat',0,-.48);return}
  if(e.dodge){play('veil',.37*soften,p,1.26,'combat',0,-.92);return}
  const gap=ac?ac.currentTime-lastHit:1;
  if(gap<.085&&!e.finish)return;
  if(ac)lastHit=ac.currentTime;
  if(!e.damage){play('guard',.63*soften,p,mine?1.03:.89);return}
  const texture=mine?['1','gild','3','nettle','mother'].includes(d.k)?'gel':
   ['5','9','Y','rime','winter','warden','scarab','hollow'].includes(d.k)?'metal':
   ['6','beast'].includes(d.k)?'stone':['4','mimic'].includes(d.k)?'bone':
   ['7','moth','c'].includes(d.k)?'veil':'chop':d.kit[1]&&!e.piercing?'metal':'chop';
  const gain=volume*soften*(gap<.165&&!e.finish ? .71 : 1),hard=e.broken||e.overkill||d.boss&&e.finish;
  const impact=hard?'crush':mine&&id==='hammer'?'stone':texture;
  play(impact,gain*1.08,p,rate);
  if(hard||e.finish||heavy&&speed<2.2)play('thump',gain*.51,p*.45,heavy ? .83 : 1.02);
  if(speed>=2.5&&!e.finish&&!e.broken)return;
  if(e.pierce||e.broken||e.piercing)play('break',e.broken ? .39 : .23,p,1,'combat',.018);
  else if(e.sewn||e.absorb||e.stopCombo)play('guard',.24,p,1.15);
  else if(e.venom)play('venom',.26,p,1,'combat',.04);
  else if(mine&&['emberblade','eclipse','mute'].includes(id))play('chill',.18,p,1)
 }
 function phase(d,n){
  const sound=({winter:'chill',phoenix:'surf',mother:'venom',abyss:'splash',hollow:'metal',sleeper:'stone',b:'rustle',c:'surf',y:'granite',Y:'guard',warden:'break'})[d.k];
  play('crush',n===2?.6:.44,.22,n===2?.77:.94);
  play(sound||'gust',.54,.48,n===1?.88:.72,'combat',.031,-.4)
 }
 function windup(d,e,speed=1){
  const hero=e.kind==='hero',p=hero?-.42:.42,id=d.kit[0],rapid=e.extra||e.second||hero&&id==='sprout',heavy=hero?['hammer','axe','scale'].includes(id):d.boss||d.k==='6';
  if(ac&&ac.currentTime-lastHit<.095)return;
  play(rapid?'fast':heavy?'heave':'air',.17/Math.sqrt(speed),p,(rapid?1.26:heavy?.85:1.1)*(1+.12*(speed-1)),'combat',0,-p)
 }
 function fx(type){
  if(!sound||!channels)return;
  switch(type){
   case 'dawn':case 'vigil':score.ending(type);break;
   case 'rest':score.victory();restUntil=ac.currentTime+4.25;break;
   case 'walk':if(atCourt()){play('drop',.22,0,.81,'walk');break}play(surfaceSound(),.31,s.steps%2?.07:-.07,s.steps%2?.94:1.03,'walk');break;
   case 'mill':play('wood',.32,-.08,.88,'clue');play('drop',.22,.12,1.1,'clue',.056);break;
   case 'retreat':play('rustle',.33,0,1.24,'walk');break;
   case 'rewind':play('veil',.25,-.2,1.1,'clue',0,.08);play('drop',.18,.1,.92,'clue',.17);break;
   case 'gather':{
    if(voices.has(lastGather)){
     ease(lastGather.amp.gain,0,.011);
     lastGather.node.stop(ac.currentTime+.045);voices.delete(lastGather)
    }
    lastGather=play('loot',.33,s.steps%2?.08:-.08,.98+(s.steps%5)*.035,'loot');break
   }
   case 'loot':play('loot',.49,0,.92,'loot');break;
   case 'bell':play('bell',.85,0,.85,'loot');break;
   case 'hit':play('thump',.38);break;
   case 'forge':play('forge',.6,0,.93,'ui');break;
   case 'wall':play('stone',.52,0,.82,'world');play('granite',.46,0,.83,'world',.08);break;
   case 'ivy':play('rustle',.5,0,1.36,'world');break;
   case 'copper':play('metal',.32,0,1.2,'clue');play('bell',.21,0,1.32,'clue',.022);break;
   case 'warning':play('granite',.38,0,.62,'clue');play('rustle',.25,0,.73,'clue',.08);break;
   case 'tide':case 'mirror':play('splash',.31,-.26,.8,'world');play('drain',.38,.22,.8,'world');break;
   case 'equip':play('metal',.22,0,1.34,'ui');break;
   case 'gear':play('break',.39,0,.95,'ui');break;
   default:play(type,type==='click'?.18:.24,0,1,'ui')
  }
 }

 const regions={
  village:['bird','rustle'],woods:['rustle','twig'],vault:['drop','granite'],coast:['surf','splash'],
  kiln:['granite','twig'],snow:['gust','rustle'],keep:['gust','wood'],mine:['stone','drop']
 };
 function caption(o){
  let str='';
  if(o&&playing&&subtitles&&!modal){
   const vert=Math.abs(o.dy)>.48*Math.abs(o.dx),hori=Math.abs(o.dx)>.48*Math.abs(o.dy);
   const label=(vert?o.dy<0?'北':'南':'')+(hori?o.dx<0?'西':'東':'');
   str=(label.length===2?label[1]+label[0]:label||'腳下')+'　·　'+o.name
  }
  if(str!==lastCaption){$('murmur').textContent=lastCaption=str;$('murmur').hidden=!str}
 }
 function world(now){
  if(now<nextScan)return;
  nextScan=now+146;
  const key=sheetId()+'/'+rev;
  if(playing&&key!==place){place=key;scenery=nearbySounds()}
  const {water,lava,secret,fire,danger}=scenery,threat=danger?.gain||0;
  if(channels)score.step(channels.music,threat);
  const idle=!playing||film||modal||document.hidden;
  caption(idle?null:secret);
  if(atCourt()||idle||!sound||!channels||ac.state!=='running'||s.room===tower.id||ac.currentTime<restUntil)return;
  // No looping noise. A single breath of air or surf, followed by real silence.
  const dist=distanceToBell();
  if(dist>14)heardBell=false;
  if(dist<=8&&!heardBell){
   const entrance=towerPaths.find(o=>o.r===s.room&&(o.phase==null||o.phase===s.phase));
   if(entrance){
    const pan=Math.max(-.79,Math.min(.79,(entrance.x-s.x)/6));
    play('bell',.24,pan,.7,'clue');heardBell=true
   }
  }
  const region=soundRegion();
  if(!nextSpot){nextSpot=now+random(5500,9600);nextFire=now+random(1600,5100)}
  if(now>=nextSpot&&!danger&&!quietGrove(keyAt(s.x,s.y))){
   const [one,two]=regions[region];
   const close=water&&water.gain>.35&&!['snow','coast'].includes(region);
   play(close?'splash':Math.random()<.7?one:two,close ? .32 : .43,close?water.pan:random(-.68,.68),random(.78,1.07),'world');
   nextSpot=now+random(16500,32500)
  }
  if(now>=nextFire&&(fire||lava||water)&&threat<.18){
   const f=fire||lava||water;
   play(fire?'twig':lava?'stone':'drop',.42*f.gain,f.pan,random(.66,1.06),'spots');
   nextFire=now+random(7400,16500)
  }
  if(secret&&now>=nextSecret&&secret.name!==lastHint){
   const effect=secret.name.includes('金屬')?'metal':secret.name.includes('風')?'rustle':'drop';
   play(effect,.21+secret.gain*.31,secret.pan,effect==='metal'?.64:.84,'clue');
   lastHint=secret.name;nextSecret=now+6200
  }
  if(!secret)lastHint=''
 }
 function refresh(){
  if(!sound||document.hidden){clear();if(channels)score.step(channels.music,0)}
  volume();nextScan=0
 }
 return {init,fx,world,refresh,play,strike,phase,windup,clear}
})();
function initFX(){acoustic.init()}
function fx(type){acoustic.fx(type)}
