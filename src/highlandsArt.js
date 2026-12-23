// Draw backgrounds in camera space, then ledges and moving parts on the
// world grid. A distant landmark is never a second click target.
function skyWash(top,mid,light,h=.61){
 const g=ctx.createLinearGradient(0,0,0,352);
 g.addColorStop(0,top);g.addColorStop(h,mid);g.addColorStop(1,light);box(0,0,544,352,g)
}
function sailsAt(x,y,t,r,turn){
 ctx.save();ctx.translate(x,y);ctx.scale(r/46,r/46);
 ctx.rotate(turn?t*.00055:.6);
 for(let j=0;j<4;j++){
  ctx.rotate(Math.PI/2);
  box(-2,-47,4,48,'#4e2b36');box(-1,-46,1,42,'#ffcd79');
  polygon('#6e4540',1,-46,15,-46,12,-15,1,-10);
  polygon('#ffe4a3',2,-45,14,-45,11,-16,2,-12);
  for(let i=0;i<5;i++)box(2,-44+i*6,12-i,1,'#bb7956');
  box(2,-41,11,4,'#d95540');box(6,-44,1,27,'#e2b675')
 }
 disk(0,0,6,6,ink);disk(0,0,4,4,'#dd7944');star(0,-1,honey,2);ctx.restore()
}
function valleyVillage(t){
 const old=s.phase,x0=378-Math.round(camX*.24),y0=271-Math.round((camY-240)*.10);
 if(old)skyWash('#244581','#94d8ec','#f7e2ab');else skyWash('#503464','#f49b75','#ffe496');
 const sun=451-camX*.04;
 glow(sun,191,99,'#ffbe6b',.68);disk(sun,191,25,25,'#fff0c2');
 for(let j=0;j<6;j++)highCloud((j*173+900+t/215-camX*.08)%840-180,64+j*23,j%3,old,true);
 for(let n=0;n<3;n++){
  const step=69-n*12,shift=camX*[.08,.15,.23][n];
  const cols=old?['#7da9bd','#4d839a','#39737e']:['#bc7479','#885c73','#554d6b'];
  for(let j=-1;j<20;j++){
   const x=j*step-Math.round(shift),y=y0-41+n*19-salt(j+19,15+n)%36;
   if(x>600||x< -100)continue;
   polygon(cols[n],x-step,y+41,x,y,x+step,y+40,x+step,352,x-step,352);
   if(n===0)polygon(old?'#e2fcff':'#ffce9e',x-step*.5,y+20,x,y,x+step*.4,y+17,x+5,y+11,x-9,y+19,x-6,y+11)
  }
 }
 const village=stamp('downs-village'+old,860,164,()=>{
  for(let j=0;j<58;j++){
   const x=j*16,y=75+Math.round(Math.sin(j*.35)*8);
   disk(x,y+63,35,80,old?'#59856c':'#885959');
   for(let k=0;k<5;k++)alpinePine(x+k*4,y,10+salt(j,k)%23,old?'#2f6961':'#493e55')
  }
  for(let y=0;y<140;y++){
   const x=345+Math.round(Math.sin(y*.043)*y*.97),w=Math.floor(5+y*.21);
   box(x-w,42+y,w*2,1,old?'#6ebdbb':'#cc8375');
   if(y%3===0)box(x-w+salt(y,21)%w,42+y,w,1,old?'#d5ffed':'#ffc47d')
  }
  for(let j=0;j<48;j++){
   const side=j%2?-1:1,x=350+side*(44+salt(j,22)%228),y=62+j*.95,w=6+j%6;
   box(x-w,y,w*2,8,old?'#fff2c9':'#e49666');
   box(x+2,y,w-2,8,'#834756');
   polygon(old?'#944759':'#693650',x-w-2,y+1,x-w+3,y-6,x+w-3,y-6,x+w+2,y+1);
   box(x-w+3,y-6,w*2-6,1,'#ffc16f');box(x-w+2,y+2,2,3,'#ffec9e')
  }
  box(383,45,13,34,'#ffe1a7');box(391,45,6,34,'#a15a5b');
  box(385,49,4,10,'#69405b');box(386,52,2,4,honey);
  polygon('#502f4a',379,46,389,19,401,46);beam(389,19,379,46,'#ffbf66',2);
  box(389,15,1,10,gold);box(390,16,8,3,red);
  box(340,76,47,6,'#603247');box(340,76,47,2,'#f7bc6c');
  for(let j=0;j<13;j++)box(340+j*4,75,1,4,'#86404d')
 });
 ctx.drawImage(village,x0-350,y0-62);
 for(const [x,y] of [[-79,8],[61,12],[125,24],[-168,21]]){
  const q=x0+x;
  box(q-5,y0+y-7,5,9,'#633345');box(q-6,y0+y-7,8,2,'#ffa56e');
  for(let j=0;j<7;j++){
   const u=(t/3700+j/7)%1;
   ctx.globalAlpha=(1-u)*.75;disk(q-3+u*15+Math.sin(9*u)*4,y0+y-8-u*42,2+Math.floor(u*6),2+j%2,'#ffebc8')
  }
  ctx.globalAlpha=1
 }
 for(let j=0;j<28;j++){
  const x=j*37-Math.round(camX*.46);
  alpinePine(x,370,29+salt(j,88)%51,old?'#1d4c4b':'#302d49')
 }
}
function splitWater(t){
 const old=s.phase;
 skyWash('#12182f',old?'#408b9e':'#484475',old?'#82d4dd':'#8f7d9e');
 const offset=camX*.21;
 for(let i=0;i<18;i++){
  const x=i*57-75-offset,y=36+salt(i,73)%110-camY*.19;
  polygon(old?'#24607a':'#302f57',x-46,y+38,x,y,x+41,y+36,x+14,352,x-12,352);
  for(let k=0;k<3;k++)box(x-13+10*k,y+44,4,39+salt(i,k)%131,'#b4cff517');
  for(let k=0;k<4;k++)alpinePine(x-15+k*9,y+19,15+salt(i,k)%25,'#112541')
 }
 const stream=332-(camX-240)*.37;
 for(let j=-12;j<12;j++){
  const a=stream+j*7,w=5+salt(j+25,52)%6;
  box(a,0,w,352,j%4?old?'#60c5d6':'#6093bf':'#b9def3');
  for(let k=0;k<6;k++)box(a+2,(k*76+j*j*33+t/(4+j*j%5))%400-49,2+k%3,11+k*7,'#eafdff8c')
 }
 for(let j=0;j<40;j++){
  const x=stream-112+(j*49)%230,y=309+Math.sin(j*4+t/411)*7;
  disk(x,y+j%9,12+j%6,5+j%9,'#c4efff65')
 }
 for(let j=0;j<4;j++)highCloud((j*218+900+t/93-camX*.58)%840-185,302-19*(j%3),j,true);
 // A colossal sword is visible through the missing section of the deck.
 const x=19*32-camX,y=16*32-camY+81;
 ctx.save();ctx.translate(x,y);ctx.rotate(.19);
 polygon('#213351',-17,0,17,0,14,131,4,122,-9,154,-17,112);
 polygon('#8eb5d8',-15,4,13,4,11,126,3,115,-7,143,-15,109);
 polygon('#476791',0,4,13,4,11,126,3,115,0,124);
 box(-15,3,3,109,'#d2eeea');box(-6,-67,12,65,ink);
 for(let j=0;j<8;j++)beam(-4,-64+j*7,4,-60+j*7,j%2?'#c5434a':'#f48358',5);
 disk(0,-67,10,9,bronze);disk(0,-69,6,6,gold);
 polygon('#764144',-48,-13,-31,-5,31,-5,48,-13,41,10,0,16,-41,10);
 box(-42,-4,84,5,'#f8ad5c');disk(0,3,12,12,gold);disk(0,3,8,8,'#244365');star(0,3,ice,4);
 ctx.restore()
}
function invertedKeep(t){
 skyWash('#071731','#3f7196','#152449');
 for(let j=0;j<90;j++)star((j*169+630-camX*.09)%610,32+salt(j,9)%310,j%3?'#acddea':'#5fd6eb',1);
 for(let i=-1;i<17;i++){
  const x=i*51-camX*.27,y=83+Math.cos(i*1.2)*14-camY*.16,h=25+salt(i,13)%134;
  box(x,y,42,h,'#162d50');box(x+6,y,19,h,'#20446a');box(x,y+h-2,42,4,'#6da3bf');
  for(let j=0;j<5;j++)box(x+4+j*8,y+h-12,2,6,j%2?'#66b1c6':'#c3f2fa');
  polygon('#132646',x,y+h,x+42,y+h,x+21,y+h+15+salt(i,21)%53)
 }
 for(let j=0;j<6;j++)highCloud((j*143+864+t/133-camX*.55)%863-175,246+25*Math.sin(t/1300+j),j%3,true)
}
function millTower(t){
 const x=13*32+16,y=13*32;
 polygon('#603646',x-46,y,x-33,y-66,x+34,y-66,x+47,y);
 polygon('#ffce87',x-43,y-3,x-31,y-61,x+31,y-61,x+41,y-3);
 polygon('#bd7150',x+13,y-61,x+30,y-61,x+42,y-3,x+19,y-3);
 for(let j=0;j<9;j++){
  box(x-34-j,y-55+j*6,64+j*2,1,'#a3524945');
  box(x-21+j%3*17,y-52+j*6,8,2,'#b6714b')
 }
 for(let u of [-30,27]){
  box(x+u-5,y-27,11,17,'#653340');box(x+u-3,y-25,7,12,'#ffae52');
  box(x+u-2,y-25,2,10,honey)
 }
 polygon('#502c45',x-43,y-60,x-28,y-83,x,y-98,x+28,y-83,x+44,y-60);
 for(let j=0;j<6;j++)box(x-6-j*6,y-95+j*6,10+j*12,5,j%2?'#c14249':'#e56248');
 box(x-41,y-64,82,3,'#ffba64');box(x-44,y-38,89,4,bronze);box(x-44,y-39,89,2,gold);
 sailsAt(x,y-67,t,43,s.discoveries.sails);
}
function ledgeTile(r,x,y,t){
 const a=x*32,b=y*32,k=ground(x,y),n=salt(x,y);
 if(k==='#'||k==='H')return;
 const grassy=r===downs,cold=r===icewalk,wood=k==='-'&&!cold;
 const tile=wood?'-':grassy?k==='+'?'road':'lawn':k==='w'?'masonry':'pave';
 const hue=r===haulway?10:r===headland?6:grassy?1:cold||r===cleft&&y>=20&&x>=24?9:4;
 if(ground(x,y+1)==='#'){
  const h=wood?8:grassy?16:25;
  box(a,b+32,32,h,'#201f36');
  for(let i=0;i<5;i++){
   const v=n>>(i*4)&7;
   box(a+6*i,b+32,5,h+v,wood?'#623639':grassy?'#493137':cold?'#2c628e':'#39364d');
   if(!wood&&grassy){
    const u=a+6*i;
    box(u,b+31,6,4+v,'#506237');box(u,b+31,4,3+v,'#a38e46');
    if(v>3)box(u+2,b+34,2,10+v,'#637238')
   }
   if(!wood&&!grassy)box(a+6*i+1,b+32,2,(cold?13:5)+v,cold?'#81d7e0':grassy?'#7c583b':'#80657a');
  }
 }
 ctx.drawImage(floorTile(tile,themes[hue],hue,n%7),a,b);
 if(cold&&k==='-'){
  box(a,b,32,32,'#83dae877');beam(a+3,b+31,a+21,b,'#d3f8ffac',2);
  beam(a+13,b+31,a+28,b+6,'#d5f2ff55',3)
 }
 if(!cold&&!grassy&&k==='+'){
  for(let j=0;j<5;j++)box(a+5+j*3,b+4+salt(n,j)%24,3+j,2,'#ba9b83')
 }
 for(const [dx,dy] of Object.values(dirs)){
  if(ground(x+dx,y+dy)!=='#')continue;
  const color=wood?'#d6995e':grassy?'#b9b859':cold?'#a2f5fb':'#bf9e9b';
  const u=a+(dx>0?30:0),v=b+(dy>0?30:0);
  box(u,v,dx?2:32,dy?2:32,color);
  if(wood&&dy){
   box(u+1,v-6,4,10,bronze);box(u+1,v-7,4,2,gold);box(u,v-4,32,1,'#f3c584')
  }
  if(grassy&&dy===-1)for(let i=0;i<8;i++){
   const h=4+salt(x*9+i,y)%11;
   box(a+i*4,b-h,3,h+3,i%2?'#789046':'#c99846');box(a+i*4,b-h,2,3,'#ffda77')
  }
 }
}
function deckProgress(key,t){
 return passage?.kind===key?ramp((t-passage.t)/540):1
}
function hangingDeck(x,y,len,on,key,t){
 const a=x*32,b=y*32,l=len*32;
 const q=on?deckProgress(key,t):0;
 if(q===1)return;
 const dip=(1-q)*48;
 for(const edge of [0,28]){
  for(let j=0;j<l;j+=3){
   const v=Math.sin(j/l*Math.PI);
   const y=b+edge+dip*v;
   // A frayed gap remains in the middle until the boards are hauled up.
   if(Math.abs(j-l/2)<l*.22*(1-q))continue;
   box(a+j,y,3,2,'#633741');box(a+j,y-1,3,1,'#eba864');
   if(q<.4&&j%9===0&&Math.abs(j-l/2)<l*.32){
    const sway=Math.sin(t/450+j);
    beam(a+j,y,a+j+4*sway,y+20,'#ffca77',1)
   }
   if(edge===0&&j%9===0){
    const d=(1-q)*(Math.sin(j*12)*7+v*v*19);
    box(a+j,y+d,8,30,'#492a35');box(a+j+1,y+d,6,27,'#a86742');
    box(a+j+2,y+d+4,4,1,gold)
   }
  }
 }
}
function drawUplands(r,t){
 ctx.save();ctx.translate(camX,camY);
 if(r===downs)valleyVillage(t);
 else if(r===cleft)splitWater(t);
 else invertedKeep(t);
 ctx.restore();
 const left=Math.floor(camX/32),top=Math.floor(camY/32);
 const raising=r===cleft?deckProgress('span',t)<1:r===downs&&deckProgress('sails',t)<1;
 for(let y=top-2;y<=top+12;y++)for(let x=left;x<=left+17;x++){
  if(!inside(x,y))continue;
  const lifting=raising&&(r===cleft?y===16&&x>=17&&x<=20:y===13&&x>=24&&x<=25);
  if(!lifting)ledgeTile(r,x,y,t)
 }
 if(r===downs){
  hangingDeck(24,13,2,s.discoveries.sails,'sails',t)
 }
 if(r===cleft){
  hangingDeck(17,16,4,s.discoveries.span,'span',t);
  for(let i=0;i<32;i++){
   const x=16*32+i*7,y=4*32+(t/6+i*157)%126-28;
   box(x,y,2,7,'#bef8ff90')
  }
 }
}
function drawCapstan(a,b,t,on){
 const angle=passage?.kind==='span'?(t-passage.t)/105:0;
 disk(a,b+8,15,6,ink);box(a-13,b+3,26,7,'#854032');box(a-14,b+3,28,2,gold);
 disk(a,b-5,13,13,ink);disk(a,b-5,11,11,bronze);disk(a,b-5,8,8,ink);
 for(let j=0;j<6;j++){
  const v=j*Math.PI/3+angle;
  beam(a,b-5,a+Math.cos(v)*13,b-5+Math.sin(v)*13,on?'#77dfca':gold,2)
 }
 disk(a,b-5,4,4,bronze);star(a,b-5,on?'#a2ffe0':honey,2);
 if(!on)glow(a,b-5,21,'#ff9e42',.45+.22*Math.sin(t/340))
}
function drawBirch(x,y,v){
 const img=stamp('silverBirch'+v+s.phase,46,63,()=>{
  const bark=s.phase?'#ffdbcb':'#ffedb9';
  seed=v*249+945;
  box(7,26,32,36,'#112e3e');
  for(let j=0;j<5;j++){
   const u=7+rn(32),h=33+rn(17);
   box(u,25,4,h-18,'#476868');box(u,25,1,h-18,'#98a686')
  }
  for(let j=0;j<2;j++){
   const u=12+j*19+rn(4),b=58-rn(7);
   disk(u,b,7,3,'#0f2934');box(u-4,13,9,b-13,'#805459');box(u-4,13,6,b-14,bark);
   beam(u,38,u+(j?9:-10),25,bark,2);
   for(let k=0;k<8;k++)box(u-(k%2?4:1),21+k*4+rn(3),rn(3)+2,1,'#392f40')
  }
  for(let k=0;k<10;k++){
   const a=9+rn(29),b=10+rn(17);
   disk(a,b,9,7,s.phase?'#984564':'#8d4937');
   disk(a-1,b-3,9,6,s.phase?'#e77e93':k%2?'#ce742b':'#c29036');
   box(a-4,b-8,7,2,s.phase?'#ffc0bc':'#ffce62')
  }
 });
 ctx.drawImage(img,x*32-7,y*32-31)
}
function woodlandDetails(r,t){
 if(r===lodge){
  for(let i=0;i<9;i++){
   const a=11*32+24+i*14,b=12*32+22-5*Math.sin(i*.45)+i%2*6;
   disk(a,b,4,2,s.phase?'#a2faff':'#6db9cb');box(a+4,b-1,2,3,'#183652')
  }
  return
 }
 for(const [x,y]of [[12,28],[17,26],[18,21],[21,16],[27,16],[29,11],[34,10],[36,7]]){
  const a=x*32+5,b=y*32+8;
  box(a,b-8,3,20,'#6f4236');box(a,b-8,1,18,honey);
  for(let j=0;j<14;j++)box(a+j,b-7+Math.sin(j/4+t/310)*j/7,1,5,j>10?'#ffdb87':'#ff752a')
 }
 const q=(t/7300)%1,f=ramp((q-.16)/.66),y=16*32-6-f*177,x=9*32+8+9*Math.sin(f*7);
 for(let i=0;i<9;i++){
  const u=9*32+8+9*Math.sin(i*.89),v=16*32-i*21;
  if(!nowVisible(9,Math.floor(v/32)))continue;
  for(const d of [-1,1]){disk(u+d*3,v+3,1,2,'#efe1c2');box(u+d*5,v-3,2,3,'#efe1c2')}
 }
 if(q>.9||!nowVisible(Math.floor(x/32),Math.floor(y/32)))return;
 const b=y-Math.abs(Math.sin(f*16))*6;
 disk(x,y+3,8,3,'#14253474');disk(x,b,6,6,'#c7d2cf');disk(x,b-3,5,5,ice);
 for(let j of [-1,1]){disk(x+j*3,b-10,2,5,ice);box(x+j*3,b-13,1,5,'#ffaca5')}
 disk(x,b+4,3,3,ice)
}
function birchWind(t,r){
 for(let j=0;j<(r===downs?11:24);j++){
  const x=(j*257+1200+t/(j%3*11+49)-camX*.6)%600-15,y=(j*67+t/104+Math.sin(t/650+j)*9+855-camY*.47)%394-15;
  if(Math.abs(x-272)<24&&Math.abs(y-176)<24)continue;
  box(x,y,3,2,s.phase?'#ffccc5':'#fec756');box(x+2,y-1,2,1,honey)
 }
}
function uplandObject(o,a,b,t){
 const {k,style}=o;
 if(k==='brake'){
  const on=s.discoveries.sails;
  box(a-11,b-6,23,19,'#492736');box(a-10,b-4,21,3,gold);
  beam(a,b+7,a+(on?7:-8),b-10,'#ebcca0',3);
  disk(a+(on?8:-7),b-9,5,5,on?'#46cdac':'#ff483b');star(a+(on?8:-7),b-10,honey,2);
  if(!on)glow(a-7,b-10,24,'#ff8e42',.39);return true
 }
 if(k==='winch'){drawCapstan(a,b,t,s.discoveries.span);return true}
 if(k==='rug'&&!s.discoveries.cellar&&!s.phase){
  box(a-15,b-13,30,27,'#351b35');box(a-14,b-12,28,25,'#99404a');
  for(const d of [-1,1])for(let j=0;j<11;j++)box(a+d*(10-Math.abs(j-5)),b+j*2-11,3,2,gold);
  polygon('#ffde92',a+3,b+13,a+14,b+3,a+14,b+13);star(a+9,b+9,honey,1);return true
 }
 if(k==='rug'||k==='burrow'){
  box(a-14,b-11,29,25,ink);
  for(const side of [-10,8])box(a+side,b-15,3,29,'#ab6139');
  for(let i=-2;i<3;i++)box(a-10,b-1+i*6,20,2,gold);
  glow(a,b-7,16,'#ffaa63',.4);return true
 }
 if(k==='sealIce'){
  box(a-16,b-18,32,34,'#35648d');
  for(let j=-14;j<16;j+=6)box(a+j,b-20,3,36,'#5998ae');
  polygon('#c5efff',a-16,b-19,a+16,b-18,a+7,b+6,a+3,b-6,a-7,b+12);
  for(const side of [-7,7]){
   disk(a+side,b,7,8,gold);disk(a+side,b-2,3,3,ink);box(a+side-1,b-1,3,6,ink)
  }
  return true
 }
 if(o.trailDoor&&style==='door'){
  box(a-11,b-9,22,25,'#4b2b33');box(a-8,b-7,16,21,'#251c31');
  box(a-6,b-5,10,19,'#98593b');box(a+5,b-5,2,19,'#fbc56d');box(a-11,b+13,22,3,'#ffbf7c');
  star(a+1,b+4,honey);glow(a+7,b+7,19,'#ff9942',.33);return true
 }
 if(!o.trailDoor||style==='mountain'||style==='out')return false;
 disk(a,b+3,15,11,'#11243b');
 for(let i=0;i<4;i++)box(a-8-i,b-2+i*4,16+2*i,3,['#755951','#bf8859','#dfb078','#ffe0a3'][i]);
 if(style==='sails'){
  box(a-2,b-19,5,20,bronze);sailsAt(a,b-14,t,14,true)
 }else if(style==='birch'){
  for(const j of [-12,10]){
   box(a+j,b-15,4,23,'#ffedc1');box(a+j,b-4,3,2,ink);
   disk(a+j,b-15,7,6,'#d87231');disk(a+j,b-19,6,4,'#ffbc44')
  }
 }else if(style==='sword'){
  beam(a-5,b+3,a+5,b-19,ice,4);beam(a-5,b-13,a+11,b-6,gold,3);
  beam(a+4,b-13,a+8,b-20,red,3);star(a-3,b+2,honey)
 }else if(style==='ice'){
  for(let i=-1;i<=1;i++)polygon(i?'#57a7ca':'#d5fcff',a+i*9-6,b-4,a+i*9,b-24+Math.abs(i)*7,a+i*9+6,b-4)
 }else return false;
 glow(a,b-3,24,style==='ice'?'#85fffb':'#ffd564',.26);return true
}
