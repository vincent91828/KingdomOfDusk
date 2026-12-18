// A wet pawprint turns out to be a stepping stone.
function paw(a,b,c,d=1){
 disk(a,b,3,2,c);
 for(let j=-1;j<=1;j++)box(a-1+j*3,b+d*(3+(j===0?2:0)),2,2,c)
}
function drawSeam(o,a,b,t){
 const side=o===innSeam?1:-1;
 if(hiddenDoor(o)){
  for(let j=0;j<3;j++)box(a+side*(9+j),b+5+j*2,3,1,'#d9b795');
  if(still||Math.sin(t/630)>.45)paw(a+side*22,b+6,'#e7d5b7a2');
  return
 }
 box(a-12,b-13,25,29,'#332639');disk(a,b-8,12,12,'#825340');
 box(a-10,b-9,21,23,'#182638');disk(a,b-8,10,10,'#182638');
 for(let n=0;n<5;n++)box(a-9,b+3+n*2,19,1,n%2?'#448e92':'#297485');
 box(a-11,b+12,23,3,bronze);box(a-10,b+12,21,1,gold);star(a,b-7,honey,1);
 glow(a,b+6,19,'#61ebf2',.31)
}
function innCat(t){
 // The cat is a reflection. Its path can be crossed without a collision.
 if(!nowVisible(7,8)&&!nowVisible(5,8))return;
 const q=still?.74:(t%11700)/11700;
 if(q>.89)return;
 const step=ramp((q-.16)/.7),x=Math.round(9*32+11-167*step),y=8*32+21;
 if(!nowVisible(Math.max(4,Math.floor(x/32)),8))return;
 ctx.save();ctx.globalAlpha=ramp(q*14)*(1-ramp((q-.78)/.11));
 for(let j=0;j<7;j++){
  const a=9*32-j*22;
  if(x>a-10||x<a-97)continue;
  paw(a,y+4+(j%2)*4,'#c3f3ec95')
 }
 ctx.translate(x,y);ctx.scale(-1,1);
 const stride=still||q<.16?0:Math.sin(t/77);
 for(const side of [-1,1]){
  box(side*6-1+3*stride,1,3,6,'#d49361');box(side*6-1+3*stride,6,4,2,honey)
 }
 const b=-Math.round(Math.abs(stride)*2),fur=s.phase?'#e8ebf7':'#f2b166';
 disk(-1,b,10,5,fur);disk(7,b-4,6,6,fur);
 box(2,b-12,3,5,fur);box(9,b-12,3,6,fur);
 box(6,b-5,2,2,ink);box(11,b-4,2,2,ink);box(8,b-1,5,2,ice);
 for(let j=0;j<9;j++)box(-9-j,b-Math.round(Math.sin(j*.34)*5+j*.68+Math.sin(t/380)),3,4,j>6?ice:fur);
 box(4,b+1,7,2,red);box(7,b+2,2,2,gold);
 ctx.restore()
}
function wharfTile(x,y,u,v,t){
 const a=u+16,b=v+16;
 const i=wetPrints.get(keyAt(x,y));
 if(i!==undefined){
  const lit=s.taken['path'+keyAt(x,y)]||s.discoveries.wharf;
  const index=s.wharfBank==='west'?12-i:i;
  const pulse=still?1:(t/330+18-index)%18;
  const glowNow=pulse<3.4?1-ramp(pulse/3.4):0;
  if(lit){
   disk(a,b+4,14,9,'#173953');disk(a,b+1,13,8,'#4a8e9b');
   disk(a,b,11,6,'#6bafae');box(a-7,b-5,9,1,'#b1e8d1')
  }
  ctx.save();ctx.globalAlpha=(lit?.6:.34)+glowNow*(lit?.4:.66);
  paw(a-2,b,lit?'#28445b':'#b7e9e3',-1);ctx.restore();
  if(glowNow){
   glow(a,b,15,'#87f7ff',.49*glowNow);star(a+6,b-6,ice,1);
   ctx.save();ctx.translate(a,b);ctx.scale(1,.57);ctx.globalAlpha=glowNow;
   arc(0,0,9+(1-glowNow)*7,0,6.29,'#c3ffff',1);ctx.restore()
  }
 }else if(ground(x,y)==='-'){
  if(y===9||y===11){
   const line=v+(y===9?2:29);
   box(u,line,32,2,'#502f37');box(u,line-1,32,1,'#daa968');
   if(x%2===0){
    box(u+12,line-7,7,10,ink);box(u+13,line-6,5,8,bronze);
    disk(u+15,line-6,3,2,'#e3b073');box(u+12,line-3,7,1,honey)
   }
  }
  if(y===10&&(x===12||x===22))paw(a,b,'#edddb9',-1)
 }
}
// The deck stays on the collision grid. The sky, town, sail, and foreground
// mooring lines move at different fractions of the actual camera movement.
function wharfVista(t){
 ctx.save();ctx.translate(camX,camY);
 const offset=camX-9*32,old=s.phase;
 const sky=ctx.createLinearGradient(0,0,0,99);
 sky.addColorStop(0,old?'#1e2b62':'#202044');sky.addColorStop(.48,old?'#597dad':'#9a527b');
 sky.addColorStop(1,old?'#92e7db':'#ffba79');box(0,0,544,101,sky);
 for(let j=0;j<51;j++){
  const x=(j*129+676-offset*.028)%582-15,y=(j*37)%58;
  if(j%8===0)star(x,y,'#ffeec2',1);else box(x,y,1,1,'#ffedc199')
 }
 const moonX=329-offset*.04;
 glow(moonX,45,59,old?'#87eeff':'#ffae6e',.42);
 disk(moonX,45,24,24,old?'#bdfaf4':'#ffe8b4');
 disk(moonX-3,42,21,21,old?'#d5fffb':'#fff3d2');
 for(let i=0;i<14;i++){
  const x=((i*151+t/290+671-offset*.11)%720)-89,y=33+i*19%43;
  box(x,y,53+(i%5)*10,2,old?'#a8fcf681':'#f3a97ca1');
  box(x+19,y-2,22,2,'#ffe0ae66')
 }
 for(let j=0;j<2;j++){
  const c=j?(old?'#2d5674':'#5c3d67'):(old?'#52859c':'#9c627f');
  for(let i=-4;i<=13;i++){
   const x=i*69-((offset*(j?.2:.12))%69),y=48+j*17+Math.round(18*Math.sin(i*9.1+j));
   polygon(c,x-92,101,x-17,y+8,x,y,x+48,y+32,x+93,101);
   if(!j)polygon(old?'#8dbdbd':'#dc9a90',x-19,y+10,x,y,x+18,y+12,x-1,y+6,x-8,y+10)
  }
 }
 // The tall central bell is lower than the distant moon. At dusk, the
 // rounded gap where its foundation stood fills with the light of the sea.
 const city=222-offset*.29;
 for(let i=-17;i<=17;i++){
  const x=city+i*14,h=5+salt(i,2)%16;
  if(Math.abs(i)<4&&!old)continue;
  box(x,98-h,13,h+3,'#27294b');polygon('#352947',x-2,98-h,x+6,91-h,x+15,98-h);
  if(i%3)box(x+6,101-h,2,3,'#f8c681')
 }
 if(old){
  box(city-6,39,15,59,'#242549');box(city-9,37,21,6,'#3d3454');
  polygon('#1c2346',city-10,37,city+1,13,city+12,37);
  box(city-2,45,7,8,'#ffc878');box(city-3,45,9,1,honey);box(city,9,2,8,gold);
  for(let j=0;j<5;j++)box(city-5,58+7*j,4,3,'#a0d1c6')
 }else{
  for(let side of [-1,1]){
   const x=city+side*45;box(x,78,10,22,'#372949');
   polygon('#372949',x,79,x+6,65,x+10,78);box(x+3,85,3,5,gold)
  }
 }
 const lighthouse=447-offset*.4;
 box(lighthouse,58,10,40,'#182341');box(lighthouse-4,56,18,4,ink);
 box(lighthouse-1,47,12,9,'#e6a659');polygon(ink,lighthouse-5,47,lighthouse+5,37,lighthouse+15,47);
 if(!s.shuttered){
  const sweep=still?-.64:Math.sin(t/2160);
  polygon('#ffdf9a43',lighthouse+5,51,lighthouse+5+215*sweep,20,lighthouse+5+215*sweep,63);
  glow(lighthouse+5,51,24,'#ffd479',.67);box(lighthouse+2,48,6,7,honey)
 }
 const ocean=(top,height,far)=>{
  const g=ctx.createLinearGradient(0,top,0,top+height);
  g.addColorStop(0,far?(old?'#499da4':'#8b6685'):'#103254');g.addColorStop(1,far?'#1e4762':'#09142f');
  box(0,top,544,height,g);
  for(let i=0;i<(far?76:130);i++){
   const x=((salt(i,13)%691+700+t/(far?108:64)-offset*(far?.4:.94))%690)-67;
   box(x,top+salt(i,63)%height,3+salt(i,73)%(far?18:34),1,far?'#ffe4b34f':'#68c6ca53')
  }
  for(let i=0;i<height;i+=3){
   const w=(far?7:21)*(1-i/height)+salt(i,7)%9;
   box(moonX-w+Math.sin(i+t/510)*8,top+i,w*2,1,old?'#a6fff9a1':'#ffd490a0')
  }
 };
 ocean(98,30,true);ocean(224,128,false);
 const boat=still?177:((t/97+650-offset*.53)%706)-66;
 skiff(boat,114,21,t);
 // Redraw the lantern caps above the horizon line.
 for(const x of [4,11,23,30])if(nowVisible(x,9)){
  ctx.save();ctx.translate(-camX,-camY);special(objectAt(x,9),t);ctx.restore()
 }
 if(s.discoveries.mill){
  const back=still?268:600-(t/59+1100+offset*.74)%751;
  skiff(back,276,62,t);paperBird(back+18,241+Math.sin(t/530)*4,ice,Math.sin(t/330)*2)
 }
 for(let i=-2;i<6;i++){
  const x=158*i-((camX*1.18)%158);
  for(let j=0;j<158;j+=2){
   const y=283+Math.sin(Math.PI*j/158)*28;
   box(x+j,y,3,3,'#070f23');if(j%10===0)box(x+j,y,2,1,'#975954')
  }
  box(x-6,266,13,86,'#0a1124');box(x-4,266,3,60,'#39283b');
  disk(x,266,7,3,'#825046');box(x-6,278,13,3,'#c18759');box(x-6,283,13,3,'#805550');
  if(i%2===0){
   box(x-5,252,11,14,ink);box(x-3,254,7,10,'#e88b42');box(x-2,256,4,7,honey);
   glow(x,259,27,'#ff9344',.58)
  }
 }
 ctx.restore()
}
