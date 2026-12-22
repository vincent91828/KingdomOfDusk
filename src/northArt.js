// Light is drawn along the same sequence of squares that charges the
// rose windows. A moving bead shows which side of a mirror receives it.
function roseGlass(a,b,t,on,r=15){
 const shine=on?honey:'#7792bb',rim=on?'#d99c50':'#465673';
 disk(a,b,r,r,ink);disk(a,b,r-2,r-2,rim);disk(a,b,r-3,r-3,'#152041');
 for(let i=0;i<8;i++){
  const q=i*Math.PI/4,dx=Math.cos(q),dy=Math.sin(q);
  const x=a+dx*r*.63,y=b+dy*r*.63;
  disk(x,y,2,2,on?(i%2?'#fd8e52':honey):(i%2?'#427da8':'#9368a7'));
  box(x,y-1,1,1,shine);beam(a,b,a+dx*r*.39,b+dy*r*.39,shine)
 }
 disk(a,b,4,4,ink);disk(a,b,3,3,shine);star(a,b,on?ice:'#242e54',2);
 if(on)glow(a,b,30,'#ffb951',.31+.05*Math.sin(t/250))
}
function drawPriory(t){
 const a=14*32+16;
 if(s.y>=15){
  for(const side of [-1,1]){
   const x=a+side*8;
   for(let y=17;y<=30;y++)if(nowVisible(14,y))box(x,y*32,1,32,'#ffe1a569')
  }
  const path=sunPath().steps;
  for(let j=0;j<path.length;j++){
   const [x,y,u,v]=path[j];
   if(!nowVisible(x,y)||!nowVisible(u,v))continue;
   const ax=x*32+16,ay=y*32+15,dx=u-x,dy=v-y;
   for(const [width,color] of [[11,'#ffb45538'],[5,'#ff853e99'],[2,'#ffe89e']]){
    const off=Math.floor(width/2);
    box(ax+Math.min(0,dx)*32-(dx?0:off),ay+Math.min(0,dy)*32-(dy?0:off),dx?32:width,dy?32:width,color)
   }
   const n=(t/7+160-j*32)%128;
   if(n<32)star(ax+dx*n,ay+dy*n,ice,2)
  }
  if(windowsLit()&&nowVisible(14,20)){
   for(let j of [-1,1]){
    box(a+j*14-2,621,5,46,ink);box(a+j*14-1,621,3,46,bronze);
    box(a+j*14,624,1,39,gold);roseGlass(a+j*14,627,t,true,9)
   }
   for(let i=0;i<9;i++)box(a-7+salt(i,33)%15,671-(i*8+t/59)%44,2,2,honey)
  }
 }
 if(s.y<=22){
  // In the eye of the tower, two concentric brass scales turn at
  // different speeds. The telescope and the path above it stay still.
  const b=9*32+16;
  for(let i=0;i<2;i++){
   const r=64+31*i;
   for(let j=0;j<80;j++){
    const q=j*Math.PI/40+(i?1:-1)*t*.000043;
    const dx=Math.cos(q),dy=.63*Math.sin(q),x=a+r*dx,y=b+r*dy;
    if(!nowVisible(Math.floor(x/32),Math.floor(y/32)))continue;
    const len=j%10?j%5?3:6:10;
    beam(x,y,x+dx*len,y+dy*len,j%5?'#ffdc976b':gold,j%10===0?2:1)
   }
  }
  // An open dome above the north parapet. Curtains of light hang from
  // the same stars on both sides of the mirror.
  if(s.y<=11){
   const gradient=ctx.createLinearGradient(0,48,0,192);
   gradient.addColorStop(0,'#0e1437');gradient.addColorStop(.62,'#203565');gradient.addColorStop(1,'#5b5b99');
   box(6*32,0,17*32,127,gradient);
   for(let j=0;j<165;j++){
    const x=192+3.3*j,y=41+Math.sin(j/19+t/3000)*17+Math.sin(j/6)*3;
    box(x,y,4,13+Math.sin(j/8)*7,'#69ffe225');
    box(x,y+9,4,27+Math.sin(j/11)*12,'#8ea8ff31');
    box(x,y+3,4,4,'#b2ffde35')
   }
   for(let j=0;j<54;j++)star(192+salt(j,2)%540,11+salt(j,83)%109,ice,j%6?0:1)
  }
 }
}
function scopeBrass(a,b,t,lit){
 disk(a,b+11,15,4,'#112042b0');
 for(let d of [-1,1]){
  beam(a,b,a+9*d,b+11,ink,4);beam(a,b,a+9*d,b+11,'#d89b63',2)
 }
 ctx.save();ctx.translate(a,b-7);ctx.rotate(-.51);
 box(-13,-4,30,10,ink);box(-11,-3,23,7,'#b57344');box(-10,-2,23,2,honey);
 for(let j=0;j<3;j++){
  box(j*7-4,-5-j,4,12+2*j,ink);box(j*7-3,-4-j,2,9+j*2,gold)
 }
 disk(13,0,5,8,ink);disk(13,0,4,6,lit?'#6be3ed':'#454560');star(13,-1,ice,2);
 ctx.restore();disk(a,b,5,5,'#4a3143');disk(a,b,3,3,gold);
 if(lit)glow(a+11,b-15,21,'#9ef1ff',.35+.12*Math.sin(t/337))
}
function northObject(o,a,b,t){
 switch(o.k){
  case 'sunMirror':{
   const d=mirrorSlash(o)?-1:1;
   disk(a,b+7,15,8,'#292742');disk(a,b+4,14,8,bronze);
   disk(a,b+3,12,7,'#574559');arc(a,b,13,.21,Math.PI-1.08,gold,2);
   beam(a-11,b-2-11*d,a+11,b-2+11*d,ink,6);
   beam(a-10,b-1-10*d,a+10,b-1+10*d,'#308996',4);
   beam(a-10,b-1-10*d,a+10,b-1+10*d,'#c2ffff',2);
   for(let sign of [-1,1]){
    const u=a+sign*11,v=b+sign*11*d;
    disk(u,v,3,3,bronze);disk(u,v,2,2,gold);box(u,v-1,1,1,honey)
   }
   star(a,b-1,ice,2);break
  }
  case 'sunPort':case 'sunMouth':{
   const lit=o.k==='sunMouth'||(s.sunPorts&o.bit);
   box(a-14,b-20,29,31,'#111935');box(a-13,b-19,27,30,'#353459');
   roseGlass(a,b-5,t,lit);
   box(a-16,b+10,32,5,ink);box(a-16,b+10,32,2,lit?gold:'#778499');break
  }
  case 'irisGate':
   box(a-16,b-16,32,32,ink);
   for(let i of [-1,1]){
    const u=a+i*8;
    box(u-7,b-14,15,29,'#453c58');box(u-6,b-11,12,24,'#302c46');
    const c=s.sunPorts&(i===1?2:1)?honey:'#7c829b';
    arc(a,b,10,i===1?-1.5:1.68,i===1?1.5:4.6,c,3);
    box(u-5,b-14,11,2,c);box(u-5,b+11,11,2,c)
   }
   star(a,b,gold,4);break;
  case 'northGlass':scopeBrass(a,b,t,true);break;
  case 'northReturn':
   if(s.discoveries.pole)scopeBrass(a,b,t,true);
   else{
    disk(a,b+2,12,9,ink);disk(a,b+1,10,8,'#73634e');disk(a,b,8,6,'#382c3f');
    disk(a,b,3,3,'#0f1b30');box(a,b,1,1,'#bbd9ff');
    if(Math.cos(t/1300)>.74)star(a-4,b-3,'#d9bd96',1)
   }
   break;
  default:return false
 }
 return true
}
function echoSnow(a,b,t){
 const x=29*32-a,y=23*32-b;
 if(nowVisible(18,8))for(let j=0;j<6;j++){
  const age=(t/2100+j/6)%1;
  disk(613+Math.sin(j*1.6+t/777)*6*(1-age),158+age*58,Math.round(8-5*age),Math.round(6-3*age),'#f7ddff5c')
 }
 if(s.discoveries.twin)return;
 if(nowVisible(14,11)){
  const h=14*32+16,v=11*32+16;
  for(let i of [-1,1])for(let j=0;j<3;j++){
   box(h+i*(4+j*9),v-8+5*j,3,5,'#d3f7f6aa');
   box(h+i*(4+j*9),v-2+5*j,3,1,'#fde7ebbb')
  }
 }
 if(!nowVisible(Math.floor(x/32),Math.floor(y/32)))return;
 ctx.save();
 glow(x,y,29,'#b9f4ff',.38);
 ctx.globalAlpha=.72;
 paint(s.face==='N'?sprites.hero:sprites.back,x,y+12+Math.sin(t/468),
  {...colors,x:'#24396b',r:'#8eecec',g:'#deffff',m:'#3581a3',p:'#cffafa',b:'#6979a7'},2,s.face==='E');
 ctx.restore()
}
// Two nearly identical shorelines. The chimney smoke and the current move
// in opposite directions. The ground locations can be entered in either era.
function twoVillages(t,drift){
 const day=s.phase,sky=ctx.createLinearGradient(0,0,0,180);
 sky.addColorStop(0,day?'#273667':'#262354');sky.addColorStop(.39,day?'#84bbce':'#d07c8c');
 sky.addColorStop(.6,day?'#ffe7bc':'#ffba72');sky.addColorStop(1,'#202041');
 box(0,0,400,180,sky);
 for(let j=0;j<48;j++)star((j*51+26)%397,3+j*81%51,'#fff1d99c',j%7?0:1);
 glow(201,53,58,'#ffde9e',.48);disk(201,53,20,20,'#ffe8b9');
 for(let r=0;r<2;r++)for(let j=-1;j<9;j++){
  const x=j*64-drift*(.11+r*.09)-r*38,y=31+9*r+salt(j,57)%29;
  polygon(r?'#525078':'#847399',x-52,114,x-21,y+21,x,y,x+24,y+22,x+49,114);
  polygon(r?'#b399b1':'#f1c5b1',x-17,y+17,x,y,x+18,y+18,x+5,y+11,x,y+14,x-4,y+9)
 }
 const water=ctx.createLinearGradient(0,89,0,180);
 water.addColorStop(0,day?'#93d0d3':'#eea18c');water.addColorStop(.4,'#576689');water.addColorStop(1,'#132647');
 box(0,89,400,91,water);
 for(let j=0;j<29;j++){
  const w=17+j*.65+salt(j,27)%12;
  box(199-w+Math.sin(t/310+j)*6,90+j*3,2*w,1,'#ffedaf77')
 }
 for(let side of [-1,1]){
  const shift=side===1?1:-1,loc=200+side*101-drift*.67;
  ctx.save();ctx.translate(Math.round(loc),0);ctx.scale(-side,1);
  polygon('#2a3454',-103,139,-103,65,-63,74,-41,81,33,91,61,113,86,121,62,130,-12,143);
  polygon('#715369',-103,113,-29,90,36,99,74,121,30,125,-29,128);
  for(let i=-7;i<=6;i++){
   const x=i*11-14,y=98+Math.floor(Math.sin(i*.42)*6);
   alpinePine(x,y,19+salt(i,28)%25,'#192d49','#4b6281')
  }
  for(let j=0;j<5;j++){
   const x=[-66,-43,30,48,-9][j],y=[88,91,96,103,78][j],w=j===4?27:12,h=j===4?36:19;
   const wall=j===4?'#dbab82':'#b98870';
   box(x-w,y,2*w,h,wall);box(x,y,w,h,'#725166');
   box(x-w,y,2*w,4,'#54334c');
   if(j===4){box(x+11,y-17,8,18,ink);box(x+9,y-19,12,3,'#eda784')}
   polygon('#67253f',x-w-4,y+2,x-7,y-16,x+w-7,y-16,x+w+5,y+2);
   polygon('#ba4244',x-w-4,y,x-7,y-16,x+9,y,x+6,y+2);
   beam(x-w-4,y,x-7,y-16,'#ffc19a',2);box(x-7,y-16,w,2,'#f6ab81');
   for(let i of [-1,1]){
    box(x+i*(w-7)-3,y+6,7,8,ink);box(x+i*(w-7)-2,y+7,5,5,'#ffb750');
    box(x+i*(w-7),y+7,1,5,'#905448')
   }
   if(j===4){
    box(x-5,y+15,11,21,'#4a3245');box(x-2,y+17,6,19,'#84464a');star(x+1,y+10,gold,2);
    for(let i=0;i<9;i++){
     const q=(t/3550+i/9)%1,v=shift>0?1-q:q;
     const a=x+15-17*v+Math.sin(v*7+t/1170)*5*v;
     ctx.globalAlpha=.82-.63*v;
     disk(a,y-21-49*v,Math.round(3+v*7),Math.round(3+v*4),'#ffebd5');
    }
    ctx.globalAlpha=1
   }
  }
  for(let i=0;i<35;i++){
   const a=(t/100*(-side)+i*29)%93,y=133+salt(i,16)%35;
   box((a+93)%93-23,y,4+i%9,1,'#ffdfaa79')
  }
  for(let j=0;j<5;j++){
   const x=-75+25*j,y=131+Math.sin(j*.67)*4;
   box(x,y,2,13,'#383147');box(x-4,y-4,9,6,'#d67a4e');box(x-2,y-4,5,5,honey);
   glow(x,y-2,13,'#ffc25b',.37)
  }
  ctx.restore()
 }
 // Dark edges of the brass tube frame the view without hiding the chimneys.
 const glass=ctx.createRadialGradient(200,88,62,200,88,215);
 glass.addColorStop(0,'#0a112000');glass.addColorStop(.7,'#0c123133');glass.addColorStop(1,'#050c20ed');
 box(0,0,400,180,glass);
 for(let j=-8;j<=8;j++){
  const x=200+j*19;
  box(x,0,1,j%4?5:10,'#ffdea7a0');box(x,180-(j%4?5:10),1,j%4?5:10,'#ffdea7a0')
 }
 for(let sign of [-1,1]){
  const x=200+sign*12;
  beam(x,85,x+sign*5,90,honey);beam(x+sign*5,90,x,95,honey)
 }
}
