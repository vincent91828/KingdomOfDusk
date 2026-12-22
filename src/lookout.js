// Painted on a 400 x 180 pixel grid. The water samples the skyline rather
// than using a second drawing. Parallax depends on the viewer's pointer.
let panorama=null;
function glimpse(o){
 const kind=o.vista||({0:'river',3:'grove',6:'cape',7:'west',9:'summit'})[o.r]||'river';
 const art='<canvas id="distance" width="400" height="180" role="img" aria-label="'+o.name+'"></canvas>';
 const body=s.phase&&o.pastStory?o.pastStory:o.story;
 remember(o.id+(s.phase?'past':''),o.name,body);storeGame();fx('page');
 openDialog(here(),o.name,art+'<p class="viewVerse">'+body+'</p>',[['離開',closeDialog]]);
 attachView(kind)
}
function attachView(kind){
 $('dialog').classList.add('panorama');
 const el=$('distance');
 panorama={el,kind,drift:0,want:0,last:0,start:performance.now()};
 el.onpointermove=e=>{
  const rect=el.getBoundingClientRect();if(rect.width&&panorama?.el===el)panorama.want=(e.clientX-rect.left)/rect.width-.5
 };
 el.onpointerleave=()=>{if(panorama)panorama.want=0};
 viewDistance(performance.now(),true)
}
function skyFort(x,y,c,sun,small=false){
 const height=small?19:47;
 for(let n=-5;n<=5;n++){
  const u=x+10*n,v=y-(n===0?height:Math.max(5,height*(1-Math.abs(n)/6)*.86+(n%2===0?5:-3)));
  box(u-5,v,11,Math.ceil(y-v+2),c);box(u-5,v,2,Math.ceil(y-v),sun+'35');
  polygon(c,u-8,v,u,v-(n===0?17:10),u+8,v);
  if(n%2===0){box(u,v-15,1,7,c);box(u,v-15,6,2,'#bf5b51')}
  for(let r=v+4;r<y-2;r+=7){box(u-2,r,1,3,sun);box(u+2,r,1,3,sun+'ac')}
  if(n===0){disk(u,v+5,6,6,sun);disk(u,v+5,5,5,c);box(u,v+1,1,5,sun);if(s.phase)box(u-3,v+5,4,1,sun);else box(u,v+5,4,1,sun)}
 }
}
function waterline(canvas,y,h,t,c){
 ctx.save();ctx.globalAlpha=.54;
 for(let j=0;j<h;j++){
  let shift=Math.round(Math.sin(t/580+j*.45)*(1+j/18)+2*Math.sin(t/310+j*1.88));
  ctx.drawImage(canvas,0,Math.max(0,y-1-j),400,1,shift,y+j,400,1)
 }
 ctx.restore();
 for(let n=0;n<112;n++){
  let u=n*137%399+Math.sin(t/720+n)*5,v=n*17%h;
  box(u,y+v,2+n%19,1,c+(n%8?'45':'b0'))
 }
}
function viewDistance(now,force=false){
 const p=panorama;
 if(!p||!force&&now-p.last<39)return;
 p.last=now;
 const old=ctx,prev=seed;
 ctx=p.el.getContext('2d');ctx.imageSmoothingEnabled=false;
 const t=now,kind=p.kind;
 p.drift+=(p.want-p.drift)*.09;
 const d=p.drift*22+Math.sin(t/5300)*2;
 if(kind==='twoHomes'){twoVillages(t,d);ctx=old;seed=prev;return}
 const grove=kind==='grove',seaView=kind==='cape'||kind==='west'||kind==='ferry',snow=kind==='summit';
 const [top,sky,lit,far,near,wall,tree,mid,leaf]=valley[snow?'snow':s.phase?'spring':grove?'grove':seaView?'lake':kind==='river'?'dusk':'void'];
 const grad=ctx.createLinearGradient(0,0,0,180);
 grad.addColorStop(0,top);grad.addColorStop(.44,sky);grad.addColorStop(.6,lit);grad.addColorStop(.61,near);grad.addColorStop(1,tree);
 box(0,0,400,180,grad);
 for(let i=0;i<64;i++)box((i*149)%397,1+i*79%52,1,1,ice+'99');
 const sun=seaView?269:116;
 glow(sun,55,65,lit,.47);disk(sun,55,23,23,lit);
 if(seaView&&s.phase)disk(sun+8,49,20,20,sky);
 for(let i=0;i<25;i++){
  const x=(i*167+450+t*(.001+i%3*.002))%530-78-d*.16,y=18+i*53%60;
  box(x,y,26+i*13%63,2+i%3,lit+'50');box(x+8,y-2,17+i%24,3,lit+'47')
 }
 for(let j=0;j<2;j++)for(let i=-2;i<19;i++){
  const x=i*27-(j+1)*d*.36,h=13+salt(i,4+j)%39;
  cliff(x,108,27+i%4*6,h+(snow?18:0),j?near:far,snow?'#eef6ffe0':j?far:sky)
 }
 if(!grove&&kind!=='west'&&kind!=='ferry'){
  const x=201-d*.67,y=90+(seaView?Math.sin(t/1400)*3:0);
  for(let i=-8;i<9;i++){
   let u=x+i*9,h=5+salt(i,5)%14;
   box(u,y,10,h,wall);polygon(wall,u,y+h,u+6,y+h+9,u+9,y+h);
   if(i%3===0)box(u+6,y+h,1,32,lit+'66')
  }
  skyFort(x,y,wall,lit);
  for(let i=-4;i<=4;i++){
   if(!s.phase&&!s.discoveries.causeway&&i===1)continue;
   let u=x+i*33-16;
   box(u,97,34,3,wall);box(u,99,5,15,wall);box(u,97,34,1,lit+'bb');
   box(u,91,2,6,tree);star(u,90,lit,1)
  }
 }else if(grove){
  for(let i=0;i<13;i++){
   const a=i*37-d,y=100-salt(i,0)%8;
   box(a-9,y,21,15,wall);polygon('#88323f',a-14,y,a,y-11,a+15,y);box(a-4,y+4,4,5,lit)
  }
  box(174-d,68,51,46,'#dfb683');box(193-d,52,13,26,'#a44648');
  polygon('#a93841',164-d,72,200-d,44,236-d,72);polygon('#613349',189-d,48,200-d,20,210-d,48);
  disk(200-d,69,7,7,wall);disk(200-d,69,4,4,lit);box(197-d,89,7,19,wall)
 }else{
  polygon(tree,76,113,127-d,89,177,111);
  box(119-d,52,12,45,'#a7c0c6');box(116-d,50,18,13,wall);box(118-d,52,14,6,beaconLit()?lit:near);
  polygon(wall,113-d,50,125-d,40,137-d,50);
  if(beaconLit()){
   const h=54+Math.sin(t/1300)*21;
   polygon(lit+'50',126-d,54,400,h-17,400,h+16);glow(126-d,55,33,lit,.69)
  }
 }
 if(kind==='footprints')twinSteps(d,t,p.start,lit);
 if(!grove&&!snow)waterline(p.el,110,70,t,lit);
 if(kind==='west'||kind==='cape'){
  for(let j=0;j<41;j++){let z=j/41;box(128+(1-z)*(92+Math.sin(z*6)*53)+Math.sin(j+t/840)*5,113+(1-z)*56,2+j%4,2,ice)}
 }
 if(kind==='ferry')skiff(211+Math.sin(t/3200)*42,122,75,t);
 if(snow||grove)for(let j=0;j<31;j++){
  const a=j*15-20-d,b=119+salt(j,1)%19,h=10+salt(j,0)%30;
  polygon(tree,a-17,b,a,b-h,a+17,b);box(a-10,b,22,60,tree);
  if(snow)polygon(ice,a-6,b-h+12,a,b-h,a+4,b-h+9)
 }
 for(const sign of [-1,1]){
  const a=sign>0?400:0;
  for(let i=0;i<31;i++){
   let x=a-sign*i*6-d*1.6,y=118+Math.sin(i*1.7)*5+i*2.37;
   box(x-20,y,41,70,tree);box(x-15,y-1,31,2,mid);box(x-9,y-2,12,1,leaf)
  }
  if(seaView){
   box(a-sign*12,0,15,180,ink);box(a-sign*21,0,3,180,bronze);
   for(let j=0;j<11;j++)box(a-sign*(17+2*j),0,7,54-j*4,ink)
  }else for(let j=0;j<45;j++){
   const x=a-sign*(j*47%82)-d*1.4,y=(j*37)%33;
   disk(x,y,13,9,tree);disk(x-1,y+4,8,5,mid)
  }
 }
 if(kind==='footprints')paperBird(201+Math.sin(t/1780)*6,131+Math.sin(t/700)*2,ice,1);
 for(let n=0;n<25;n++){
  const x=(n*107+t/71)%410-5,y=(n*83+t/97)%185;
  box(x,y,2,1,snow?ice:lit);if(n%5===0)star(x,y,lit,1)
 }
 ctx=old;seed=prev
}
// Quiet signs of depth that do not affect movement or fog of war.
function horizonSigns(x,y,t,k){
 const a=x*32+16,b=y*32+16;
 if(!s.room&&watery(k)&&x>=57&&x<=63&&y>=44&&y<=47){
  ctx.save();ctx.globalAlpha=.43;
  const col='#121d49',height=16+salt(x,81)%12;
  if(y===45||y===46){
   const w=Math.sin(t/720+x)*2;
   box(a-10+w,b-16,20,height,col);
   polygon(col,a-14+w,b+height-16,a+w,b+height-7,a+14+w,b+height-16);
   box(a-1+w,b-12,3,6,honey);box(a-14-w,b,23,1,ice)
  }
  ctx.restore()
 }
 if((s.room===vaultSky.id||s.room===shore.id)&&!oceanSolid(k)&&salt(x,y)%9===1){
  const j=(s.steps+salt(x,y))%6;
  box(a-4,b-6+j,3,6,'#bddcfe7a');box(a+3,b+3+j,3,5,'#bddcfe54')
 }
 if(s.room===ridge.id&&k==='#'&&y<10)box(a-14,b+Math.sin(t/750+x)*3,27,1,'#b2e8ff38')
}
function oceanSolid(k){return ['#','~','w'].includes(k)}


function skiff(a,b,width,t){
 const q=Math.sin(t/490)*1.6;
 ctx.save();ctx.translate(a,b+q);ctx.scale(width/32,width/32);
 disk(0,7,15,3,'#031631a1');
 polygon('#412833',-16,0,16,0,9,8,-9,8);
 polygon('#b77548',-14,1,14,1,9,5,-9,5);
 box(-15,-1,30,2,'#fad083');box(-8,-17,1,16,bronze);
 polygon('#fff3c9',-7,-16,7,-4,-7,-3);
 beam(-8,-16,-15,-13+q,red,2);box(8,-8,1,7,ink);box(6,-10,5,5,bronze);box(7,-9,3,3,honey);
 glow(8,-8,10,'#ffa63e',.5);
 for(let n=0;n<6;n++)box(-17+(n*7+t/92)%31,7+n%3,4,1,'#bff7ffbc');
 ctx.restore()
}
function roadHome(x,y,t){
 if(!s.room&&x===60&&y===78){
  const a=x*32,b=y*32;
  beam(a,b+8,a-24,b-8,'#dc6866',2);box(a-3,b+3,3,6,red)
 }
 if(!s.room&&((x===58&&y===77)||(x===36&&y===84))&&!activeFerry()){
  box(x*32+13,y*32+6,6,13,bronze);box(x*32+11,y*32+7,10,3,red);box(x*32+10,y*32+10,3,7,red)
 }
}

// The child closes the same four-footfall gap that held the water gates.
function twinSteps(d,t,start,lit){
 const elapsed=Math.max(0,t-start);
 const span=Math.min(1,elapsed/3300),walk=Math.min(1,elapsed/2300);
 const xx=213-d*.67-24+26*ramp(walk),yy=xx-49+28*ramp((span-.36)/.64);
 box(84,105,232,5,'#31243a');box(84,105,232,1,lit);
 for(let i=0;i<9;i++){
  box(90+i*27,97,3,13,'#46273a');box(90+i*27,97,3,1,lit)
 }
 for(let i=0;i<8;i++){
  box(xx-17-i*10,106+i%2,4,1,'#b99c9a');
  box(yy-12-i*8,108-i%2,3,1,'#8ccaaa')
 }
 const step=walk===1?0:Math.round(Math.sin(elapsed/96));
 sprite('hero',xx,108+step);
 ctx.save();ctx.translate(yy,107+Math.round(step*.7));ctx.scale(.78,.78);
 personArt({k:'girl',x:0},0,-12,t);ctx.restore();
 if(span>.96){beam(yy+6,99,xx-8,98,'#ffdcac',2);star(yy+10,97,lit,1)}
 glow(xx-10,99,26,lit,.22)
}
