// All surfaces are painted in world pixels. The crescent changes shape,
// not just colour, when the surface is still enough to step through.
function waterLens(o,a,b,t){
 const open=silverOpen(o),w=Math.round(Math.sin(t/370+o.x)*1.5);
 if(!open&&!o.below){
  if(o.link==='keep')return;
  glow(a,b,22,'#ffbd51',.36);
  for(let i=0;i<8;i++){
   const d=Math.round(Math.sin(t/400+i*1.7)*3),h=6-i*.6;
   box(a+d-h,b-11+i*3,2*Math.ceil(h),i%2?1:2,i%2?'#ffe3a4':'#e28b50')
  }
  box(a+4+w,b+3,6,1,'#9edddd');return
 }
 const light=open?'#abfff5':'#6885a6';
 glow(a,b,34,open?'#56e5ff':'#517abd',open?.48:.23);
 disk(a,b,15,13,'#0a1835');disk(a,b,13,11,'#255685');disk(a,b,11,10,'#0b223f');
 for(let i=0;i<10;i++){
  let edge=Math.round(Math.sqrt(100-i*i));
  box(a-edge,b+i,2,1,light);box(a+edge,b+i,2,1,light)
 }
 // Each exit contains the upside-down silhouette of its destination.
 const shape=o.link;
 if(shape==='pond'){
  box(a-5,b-6,11,7,light);box(a-2,b-6,4,6,'#38578c');
  for(let j=0;j<6;j++)box(a-6+j,b+j,13-2*j,1,light)
 }else if(shape==='cape'){
  box(a-3,b-6,7,6,light);box(a-2,b,5,4,light);box(a-4,b+3,9,1,light);box(a-1,b+5,3,2,honey)
 }else{
  for(let j=-1;j<=1;j++){const i=j*5;box(a+i-1,b-5,3,j?7:11,light);box(a+i,b+(j?2:6),1,2,light)}
  box(a-6,b-5,13,3,light)
 }
 box(a-10+w,b+1,16,1,'#4e87a8');box(a-4-w,b+5,14,1,'#4e87a8');
 if(open){star(a+10,b-7+w,ice,2);star(a-11,b+8-w,'#70fbff',1);box(a-6-w,b+12,13,1,ice)}
}
// An inverted city hangs above a second horizon. Keep the brightest
// cyan and gold for surfaces the traveller can actually touch.
function courtSky(t){
 const left=camX,top=camY,ax=16*32+16,ay=77*32+16;
 const dark=s.phase?'#181633':'#081531',light=s.phase?'#553761':'#154966';
 let sky=ctx.createLinearGradient(left,top,left,top+352);
 sky.addColorStop(0,light);sky.addColorStop(.46,dark);sky.addColorStop(1,'#050d21');
 box(left,top,544,352,sky);
 const hue=s.underbell?'#ffc68b':s.phase?'#f9aac5':'#76ddee';
 const height=79*32-5;
 const moonX=22*32+16,moonY=81*32+11;
 glow(moonX,moonY,102,hue,.35);
 for(let i=-34;i<=34;i+=2){
  const w=Math.round(Math.sqrt(34*34-i*i));
  const n=Math.sin(i*.36+t/970);
  if(n>.9&&i>3)continue;
  box(moonX-w+n*2,moonY+i,w*2,2,hue+(i<6?'97':'73'))
 }
 for(let i=0;i<42;i++){
  const x=i*26-30,h=height+6*Math.sin(t/2200+i*.93),w=salt(i,9)%23+31;
  box(x,h,26,w,'#0b203aa3');
  polygon('#102443b3',x-4,h+w,x+12,h+w+22,x+23,h+w)
 }
 for(const [x,y,scale] of [[10,78,1],[13,77,.75],[20,79,.83],[24,79,1.34],[28,78,.71],[11,85,.9],[20,85,1.3],[26,86,.76]]){
  ctx.save();ctx.translate(x*32,y*32);ctx.scale(scale,-scale);
  skyFort(0,0,'#0a1e3c',s.underbell?'#fecc8d':'#568fab');ctx.restore()
 }
 for(let i=0;i<190;i++){
  const x=(i*101)%1110,y=(73*32+i*163%619);
  const glint=1+Math.sin(t/700+i)*2;
  if(glint>2.4)star(x,y,hue,1);else box(x,y,1,1,'#8dbdd9');
  if(i%2===0)box(x+6*Math.sin(t/500+i),y+11,3+i%27,1,'#8cdaff30')
 }
 // The clock has no hands until its twin is rung.
 if(Math.abs(s.x-16)<11&&s.y<=82){
  glow(ax,ay,130,hue,.32);
  for(const r of [36,40,62]){
   for(let j=0;j<180;j++){
    const q=j*Math.PI/90,l=ax+r*Math.cos(q),m=ay+r*Math.sin(q);
    box(l,m,2,2,hue+'55');
    if(r===40&&j%15===0)beam(l,m,ax+(r+7)*Math.cos(q),ay+(r+7)*Math.sin(q),hue,2)
   }
  }
  if(s.underbell){
   beam(ax,ay,ax-17,ay-24,honey,2);beam(ax,ay,ax+23,ay+5,honey,2)
  }
  for(let j=0;j<12;j++){
   const q=j*Math.PI/6+t/26000;
   star(ax+62*Math.cos(q),ay+62*Math.sin(q),hue,2)
  }
 }
}
function glassFloor(x,y,u,v,t,id){
 box(u,v,32,32,'#0c294b');box(u+1,v+1,30,30,'#346181');box(u+2,v+2,28,26,'#214763');
 const relief=(salt(x,y)%4);
 for(let i=0;i<3;i++)box(u+4+(i*6+salt(x,y))%13,v+4+7*i,6+relief,1,'#507490');
 if(relief===0){beam(u+1,v+14,u+11,v+22,'#193948');beam(u+11,v+22,u+14,v+29,'#193948')}
 box(u+2,v+2,3,3,'#548b99');box(u+27,v+25,2,2,'#578a93');
 for(const d of [-1,1]){
  if(!onGlass(keyAt(x+d,y)))box(d<0?u:u+30,v,2,32,'#87dddc');
  if(!onGlass(keyAt(x,y+d)))box(u,d<0?v:v+30,32,2,'#87dddc')
 }
 const a=u+16,b=v+16,plate=plates.get(id),echo=s.wake?.length===4?s.wake[0]:null;
 if(plate){
  const on=s.x===x&&s.y===y||echo&&echo[0]===x&&echo[1]===y;
  const done=s.channels?.[plate.key],h=done?'#a6fff6':on?honey:'#ecae65';
  if(on||done)glow(a,b,31,done?'#36ffd7':'#ffbf62',.46);
  disk(a,b,13,12,ink);disk(a,b,12,11,h);disk(a,b,10,9,done?'#196979':'#462840');
  for(const j of [-1,1]){
   beam(a,b-7,a+j*6,b,h,2);beam(a+j*6,b,a,b+6,h,2)
  }
  if(on||done)star(a,b,ice,3);
  for(let i=0;i<4;i++)box(a-11+i*6,b+12,4,2,h)
 }else if(gates.has(id)){
  for(const j of [-1,1])star(a+8*j,b,'#a3ffe4',2)
 }else if(y===83&&x>20&&x<24)box(u,v+16,32,1,'#9c906d')
}
function waterArt(x,y,u,v,t,o,k){
 if(s.room)return;
 const id=keyAt(x,y),lens=waterDoors.get(id),a=u+16,b=v+16;
 if(!atCourt()&&atCourt(x,y))return true;
 if(lens){waterLens(lens,a,b,t);return true}
 if(!atCourt(x,y))return;
 if(o===drownedBell){
  glow(a,b,58,s.underbell?'#f8bc48':'#75ddff',.57);
  for(let i=-1;i<=1;i++)beam(a+i*11,b-30,a+i*8,b-4,'#ad8e66');
  ctx.save();ctx.translate(a,b);ctx.scale(1,-1);
  sprite('bell',0,13,s.underbell?{}:{g:'#59cdd8',y:'#bcfeff',o:'#466fa4'});ctx.restore();
  star(a+11,b-10+Math.sin(t/480)*2,honey,2);return true
 }
 if(onGlass(id)){glassFloor(x,y,u,v,t,id);return true}
 const gate=gates.get(id);
 if(gate){
  for(const j of [-1,1]){
   const yy=gate.key==='east';const l=a+(yy?0:j*13),m=b+(yy?j*13:0);
   disk(l,m,5,4,ink);disk(l,m,4,3,'#90634e');box(l-2,m-2,4,2,gold)
  }
  for(let i=-9;i<=9;i+=6){
   const l=a+(gate.key==='east'?0:i),m=b+(gate.key==='east'?i:0);
   box(l-2,m-2,5,5,ink);box(l-1,m-1,3,3,'#d4925a')
  }
  return true
 }
}
function drawWake(t){
 if(!atCourt())return;
 const trail=s.wake||[];
 for(let i=0;i<trail.length;i++){
  const [x,y]=trail[i],a=x*32+16,b=y*32+16;if(!nowVisible(x,y))continue;
  const old=i===0&&trail.length===4;
  if(old){
   glow(a,b,26,'#6afff0',.42);
   ctx.save();ctx.globalAlpha=.79;
   sprite('npc',a,b+11+Math.sin(t/440),{x:'#10485c',o:'#538dba',y:'#c0fff1',l:'#e4ffff',g:'#9bfff5',k:'#55c5cf',p:'#b8ffff',w:ice,r:'#bbfdfb',b:'#5499c3'});
   ctx.restore();box(a-11,b+12,22,1,'#90f3eb')
  }else{
   for(let j of [-1,1]){
    box(a+j*3-1,b+j*3-2,3,4,'#9ef4ea');box(a+j*3-1,b+j*3+3,3,1,'#77c5df')
   }
  }
 }
 if(s.underbell&&nowVisible(16,77))for(let j=0;j<8;j++){
  const off=(t/72+j*11)%37;
  star(16*32+15+Math.sin(j*7.2+t/800)*17,77*32+18-off,'#ffedac',1)
 }
}
