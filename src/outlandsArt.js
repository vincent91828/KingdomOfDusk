// The car is a counterweight on an independent rail. Its animation follows
// the saved position, never the other way round.
function shaftDepth(t){
 skyWash('#1c142c','#342139','#ce5436',.7);
 for(let i=0;i<15;i++){
  const x=i*64-Math.floor(camX*.36),off=camY*.33;
  box(x-9,0,15,352,'#140f21');box(x-4,0,2,352,'#884132');
  box(x+12,0,1,352,'#0f0e21');
  for(let j=0;j<9;j++){
   const y=j*70-Math.floor(off);
   box(x-9,y,66,5,'#1d1120');beam(x,y+2,x+58,y+56,'#231422',4);
   if((i+j)%3)continue;
   box(x+22,y,2,12,ink);box(x+18,y+12,10,6,'#ffd277');
   glow(x+23,y+15,19,'#ff7d33',.4)
  }
  const y=(i*163+t/51)%430-30;
  box(x+9,y,12,9,'#35162a');box(x+10,y,10,2,gold);box(x+7,y-1,16,1,bronze);
  glow(x+15,y-2,21,'#ff9331',.37)
 }
 for(let j=0;j<45;j++){
  const u=(t/(1670+j*68)+j*.614)%1;
  box((j*137+Math.sin(u*7)*12+64)%544,356-u*160,1+j%2,2,'#ffb141')
 }
}
function freightCart(a,b,t){
 ctx.save();ctx.translate(a,b);
 for(const d of [-8,8]){disk(d,5,5,5,ink);disk(d,5,3,3,'#8e8791');star(d,5,ice,1)}
 for(let j=-2;j<3;j++)disk(j*5,-10+Math.abs(j),5,5,j%2?'#ee6437':'#ffad4b');
 polygon(ink,-17,-10,17,-10,13,4,-13,4);
 polygon('#8d4838',-15,-9,15,-9,11,1,-11,1);
 box(-17,-11,34,3,'#ffc36d');box(-14,-7,28,2,'#a67a5e');
 for(let j of [-10,8])box(j,-8,2,9,'#503341');
 box(-3,-6,7,5,gold);star(0,-4,honey,1);glow(0,-12,24,'#ff6e39',.34+.07*Math.sin(t/74));
 ctx.restore()
}
function freightScene(t){
 const x=12*32+12,y=11*32+16;
 const junction=14*32+16,last=18*32+14,run=passage?.kind==='freight'?passage:null;
 const aim=freightAim(),bit=run?.run||s.freight||aim;
 for(const {bit:k,y:deck,rail} of wagons){
  const b=rail*32+16,c=k===1?'#70def0':'#ffae47',selected=aim===k;
  const track=selected?c:'#735868';
  for(const offset of [-4,4]){
   beam(junction,y+offset,junction+42,b+offset,ink,4);
   beam(junction,y+offset,junction+42,b+offset,track,2);
   box(junction+42,b+offset,last-junction-28,4,ink);
   box(junction+42,b+offset,last-junction-28,2,track)
  }
  for(let i=0;i<10;i++)box(junction+44+i*10,b-5,3,12,'#734d42');
  if(selected){
   const p=(t/920)%1;
   box(junction+43+94*p,b-4,5,2,honey);
   box(junction+43+94*p,b+4,5,2,honey)
  }
  box(last-14,b-3,30,8,'#673938');box(last-12,b-2,25,3,c);
  if(!deckHeld(k)){
   const v=deck*32+16;
   for(let i=0;i<28;i++)box(12*32+i*8,v+Math.sin(i*.117)*10,5,2,'#a18b77');
   for(let u of [12*32,19*32-10])box(u,v-16,10,32,'#966553')
  }
  if(!freightThrough()){
   const a=23*32+16,v=(k===1?10:12)*32+16;
   box(a-12,v-10,25,21,ink);box(a-11,v-9,23,18,'#603339');
   for(let i=-1;i<2;i++)box(a-6+i*7,v-7,3,14,bronze);
   disk(a,v,4,4,s.catches&k?'#76f5c9':c)
  }
 }
 box(x-16,y-6,junction-x+17,13,'#4c2a32');
 for(let v of [-5,4])box(x-16,y+v,junction-x+17,2,'#c88b66');
 const q=run?ramp((t-run.t)/970):1,u=run?(run.recall?1-q:q):s.freight?1:0;
 const dx=(junction-x)*within01(u*3)+42*within01(u*3-1)+(last-junction-42)*within01(u*3-2);
 freightCart(x+dx,y+96*(bit===1?-1:1)*within01(u*3-1),t)
}
function islandShape(style,x,y,t,near=false){
 ctx.save();ctx.translate(x,y);
 if(near)ctx.scale(1.5,1.5);
 const rock=near?'#253956':'#333462',rim=near?'#90acc5':'#ffbb8e';
 if(style==='archSea'){
  for(const d of [-1,1]){
   polygon(rock,d*39,0,d*28,-15,d*24,-29,d*11,-38,0,-40,0,-30,d*8,-28,d*14,-18,d*16,0);
   beam(0,-40,d*11,-38,rim,2);beam(d*11,-38,d*24,-29,rim,2);
   beam(d*13,-16,d*18,-2,'#747090',2)
  }
  if(!near){disk(1,-14,9,9,honey);glow(1,-14,27,'#ffce7a',.57)}
 }else{
  polygon(rock,-36,0,-28,-6,-16,-10,4,-13,25,-9,38,0);
  if(style==='teeth'){
   for(const [a,h] of [[-11,36],[11,49]]){
    polygon(rock,a-12,-7,a-6,-h+9,a+2,-h,a+8,-h+16,a+11,-6);
    beam(a-6,-h+9,a+2,-h,rim,2);beam(a-6,-h+9,a-9,-18,'#8386a8',2)
   }
  }else{
   polygon('#76384e',-10,-11,-6,-42,7,-42,10,-11);
   box(-6,-39,8,28,'#f55340');box(-7,-31,14,5,'#ffefbd');
   box(-6,-46,13,7,'#ffe888');polygon('#b02a49',-10,-45,0,-54,11,-45);
   star(0,-43,honey,4);glow(0,-42,25,'#ffd966',.46+.28*Math.sin(t/640))
  }
 }
 if(!near)for(let j=0;j<7;j++)box(-33+j*10,1+Math.sin(j+t/305),9,1,ice);
 ctx.restore()
}
function seaLine(t){
 const old=s.phase;
 if(old)skyWash('#2f467f','#9ecfe2','#ffedca');
 else skyWash('#31225e','#f49578','#ffda8b');
 const horizon=247+Math.min(55,Math.max(0,Math.round((288-camY)*.77))),pan=camX-224;
 for(let j=0;j<7;j++)highCloud((j*116+920+t/237-pan*.08)%810-182,164+12*(j%4),j%3,old);
 const g=ctx.createLinearGradient(0,horizon,0,352);
 g.addColorStop(0,old?'#74bac2':'#c38090');g.addColorStop(.45,old?'#4379a6':'#69619b');g.addColorStop(1,'#243b71');
 box(0,horizon,544,352-horizon,g);
 for(const {style,moor} of landfalls){
  const x=272+(moor-15)*23-pan*.71875;
  islandShape(style,x,horizon,t);
  for(let j=0;j<22;j++){
   const w=2+salt(j,moor)%16;
   box(x-w+Math.sin(j*41+t/620)*(j+3),horizon+2+j*3,w*2,1+j%2,style==='archSea'?'#ffeba392':'#47446d72')
  }
 }
 for(let i=0;i<85;i++){
  const a=(i*101+1170+t/(40+i%3*22)-camX*.6)%573-20;
  box(a,254+salt(i,32)%98,3+i%15,1,'#caf6fc8e')
 }
 for(let j=0;j<3;j++){
  const a=(t/86+37*j)%620-31,b=209+Math.sin(t/1512+j)*9;
  for(const d of [-1,1])beam(a,b,a+5*d,b-2+3*Math.sin(t/211+j),'#fff4ca')
 }
}
function drawCrossroads(r,t){
 ctx.save();ctx.translate(camX,camY);
 if(r===haulway)shaftDepth(t);else seaLine(t);
 ctx.restore();
 const u=Math.floor(camX/32),v=Math.floor(camY/32);
 for(let y=v-2;y<v+13;y++)for(let x=u;x<u+18;x++)if(inside(x,y))ledgeTile(r,x,y,t);
 if(r===haulway)freightScene(t)
}
function landmarkShore(t){
 for(const {x,style} of landfalls){
  if(Math.abs(s.x-x)>11)continue;
  // Leave all of the approach, including the stairs under the arch, clear.
  const a=x*32+16;
  // Smaller stone teeth below the tide line repeat the skyline at landing.
  if(style!=='archSea'){
   for(const d of [-1,1]){
    const px=a+d*191,py=13*32+8;
    polygon('#172842',px-26,py,px-10,py-55,px+3,py-69,px+23,py);
    beam(px-12,py-51,px+2,py-69,'#9bcee5',2);
    box(px-25,py+2,48,2,'#7ad8e5')
   }
  }
  islandShape(style,a,5*32+23,t,true);
  if(style==='archSea')for(let j of [-1,1]){
   box(a-2+j*26,5*32+20,6,17,'#4d4965');box(a-2+j*26,5*32+20,6,3,gold)
  }
 }
}
function lakePost(a,b,t){
 disk(a,b,6,3,'#1f394a');disk(a,b-2,5,3,'#cf986c');box(a-3,b-4,6,1,honey);
 box(a-9+Math.sin(t/400+b)*3,b+4,13,1,'#91e6e7')
}
function lakeside(t){
 const dry=lakeLow();
 for(const [x,y] of lakeHouses){
  const a=x*32+16,b=y*32+(dry?30:7);
  if(Math.abs(x-s.x)>11||Math.abs(y-s.y)>8)continue;
  if(dry){
   box(a-45,b-40,90,40,'#615055');box(a-42,b-35,83,32,'#ad7851');
   for(const d of [-1,1]){
    box(a+d*28-7,b-28,14,16,ink);box(a+d*28-1,b-28,2,16,'#65857e')
   }
   box(a-10,b-26,20,26,'#302a3d');
   box(a-45,b-14,90,5,'#568774');box(a-45,b-14,90,1,'#acc897');
   for(let i=0;i<12;i++)box(a-43+i*7,b-11,4,2+salt(i,x)%7,'#537c6b')
  }
  const top=b-(dry?36:0);
  polygon('#29304c',a-47,top,a-30,top-23,a+28,top-23,a+46,top);
  for(let i=0;i<5;i++){
   const w=28+3*i;
   box(a-w,top-23+i*4,2*w,4,i%2?'#594256':'#854e54');box(a-w,top-23+i*4,2*w,1,'#c17d5e')
  }
  box(a-22,top-32,8,14,'#684757');box(a-24,top-33,12,3,'#c48154');
  if(!dry)for(let j=0;j<18;j++){
   const px=a-44+salt(j,x)%73,py=b+Math.sin(j+t/365)*2+j*1.1;
   box(px,py,6+j%8,2,j%2?'#c4f7f085':'#4c557999')
  }
 }
 if(dry)for(let x=8;x<=28;x++)for(let y=9;y<=19;y++){
  if(!nowVisible(x,y)||ground(x,y)!=='.')continue;
  const a=x*32,b=y*32,n=salt(x,y);
  box(a,b,32,32,'#98695355');
  for(let j=0;j<3;j++)box(a+3+(n>>j&15),b+3+(n>>(j+5)&15),3+n%7,2,'#cba276')
  if(n%5===0){disk(a+8,b+17,4,2,'#eac9a3');box(a+8,b+16,2,2,'#99745c')}
 }
 // Waterline remains at the original height even after opening the sluice.
 for(let i=0;i<6;i++){
  const x=8*32+8+i*20;
  box(x,14*32+2,4,24,'#694335');box(x,14*32+3,4,3,honey);
  box(x,14*32+10,4,5,'#64ada0')
 }
}
function worksObject(o,a,b,t){
 const {k,style}=o;
 if(k==='switchRail'){
  const north=freightAim()===1,c=north?'#7ce4ff':'#ffc060',d=north?-1:1;
  disk(a,b,13,12,ink);disk(a,b,10,10,'#74433b');
  box(a-10,b-3,21,6,bronze);beam(a-4,b,a+6,b+10*d,c,3);
  disk(a+6,b+10*d,5,5,c);star(a+6,b+10*d,honey,1);
  glow(a+6,b+10*d,17,c,.47)
 }else if(k==='dispatch'){
  box(a-12,b-15,24,5,bronze);box(a-11,b-15,23,2,gold);
  for(let j=0;j<4;j++){disk(a,b-11+4*j,3,3,ink);box(a-1,b-12+4*j,2,3,'#cac5a8')}
  disk(a,b+6,8,8,ink);disk(a,b+6,6,6,s.freight?'#81f7ea':gold);disk(a,b+6,3,3,ink)
 }else if(k==='pawl'){
  const fixed=s.catches&o.bit;
  box(a-12,b-9,24,19,ink);box(a-11,b-7,22,15,'#835345');
  box(a-7,b-11,14,21,'#422838');box(a-6,b+(fixed?3:-10),12,8,fixed?'#79f9ba':gold);
  if(!fixed)star(a,b-7+Math.sin(t/274)*2,honey,3)
 }else if(k==='sluice'){
  for(const d of [-12,9])box(a+d,b-11,4,25,'#503345');
  const open=s.discoveries.sluice;
  for(let j=0;j<4;j++)box(a-10,b+7-j*5-(open?11:0),20,4,'#ae7950');
  if(open)for(let j=0;j<3;j++)box(a-9+6*j,b+3+((t/62+j*5)%8),4,5,'#80d3ef');
  drawCapstan(a,b-9,t,open)
 }else if(k==='lakeBell'){
  box(a-14,b-18,4,32,bronze);box(a+11,b-18,4,32,bronze);
  polygon(ink,a-18,b-16,a,b-31,a+18,b-16);box(a-17,b-17,35,3,'#83ae92');
  disk(a,b+5,3,4,gold);disk(a,b-5,7,7,'#df8c3a');box(a-7,b-5,15,9,'#c47b4a');
  box(a-10,b+1,21,4,gold);star(a-3,b-4,honey,2)
 }else if(k==='coaster'||k==='towline'&&s.discoveries.hawser){
  skiff(a,b+3,33,t);
  if(k==='coaster')box(a-12,b-11,7,4,['#89f2ff','#ffe681','#ff6b52'][o.index])
 }else if(k==='towline'||k==='mooring'){
  disk(a,b+8,14,5,ink);box(a-5,b-9,10,21,bronze);box(a-9,b-11,19,5,gold);
  for(let j=0;j<3;j++)box(a-7,b-2+j*3,14,2,'#e9b677');
  if(k==='mooring'){
   disk(a,b-13,8,8,honey);disk(a,b-14,5,5,ink);
   if(!s.discoveries.hawser)glow(a,b-11,24,'#fff8a6',.5)
  }
 }else if(o.trailDoor&&style==='track')freightCart(a,b+5,t);
 else if(o.trailDoor&&style==='conch'){
  disk(a,b+3,13,11,'#225075');skiff(a,b+3,32,t);star(a,b-10,honey,2)
 }else if(o.trailDoor&&style==='reeds'){
  disk(a,b+5,15,8,'#236384');
  for(let i=0;i<5;i++)lakePost(a-8+i*4,b+10-i*4,t);
  for(const j of [-12,8,12]){
   const h=22+j%5;box(a+j,b+7-h,2,h,'#b1b951');disk(a+j,b+8-h,2,5,'#f5be77')
  }
 }else return false;
 return true
}
