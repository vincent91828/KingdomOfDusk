// Small silhouettes match the combat ledger. The surface carries the
// clue; a bright response only appears when the condition has changed.
const traitGlyphs={
 '蛻殼':['#ffb971','..xxx../.xx.xx./xx.xx.x/x.xx..x/x..xx.x/.xx.xx./..xxx..'],
 '先攻':['#ffdc73','...xx../..xx.../.xx..../xxxxxx./..xxx../..xx.../.x.....'],
 '連擊':['#ff9b7b','..xx..x/..xx..x/.xx..xx/.xx..xx/xx..xx./xx..xx./x...x..'],
 '穿甲':['#e3b0ff','.....xx/...xxxx/....xxx/...x.x./.xx..../.xx..../x......'],
 '鐵壁':['#a2deff','..xxx../xxxxxxx/xx...xx/xx...xx/.xx.xx./..xxx../...x...'],
 '蝕毒':['#c2ec7b','...x.../..xxx../..xxx../.xxxxx./.x.xxx./.xxxxx./..xxx..'],
 '逆時':['#ff9687','xxxxxxx/.x...x./..x.x../...x.../..xxx../.xxxxx./xxxxxxx'],
 '古龍':['#ff9173','..x.x../x.x.x.x/xxxxxxx/.xxxxx./.x.x.x./..xxx../...x...'],
 '順勢':['#94ffe0','......./......x/.....xx/x...xx./xx.xx../.xxx.../..x....']
};
function inkBadge(type,a,b){
 const stamp=traitGlyphs[type];if(!stamp)return;
 disk(a,b,7,7,ink);disk(a,b,6,6,stamp[0]);disk(a,b,5,5,'#192133');
 stamp[1].split('/').forEach((row,j)=>{for(let i=0;i<7;i++)if(row[i]==='x')box(a-3+i,b-3+j,1,1,stamp[0])})
}
function fieldResponse(o,t,a,b){
 if(!o?.profile||s.spared[o.id])return;
 if(['2','nettle','scarab'].includes(o.k)&&hiddenWay(o.k,o.x,o.y,o.r))return;
 const k=o.k;
 const field=battlefield(k,o.x,o.y,o.r,s.gear),cued=foundField(k,field);
 if(k==='Y'&&s.phase){
  for(let i=0;i<8;i++)box(a-11+i*3,b+13,2,2,i===s.steps%8?honey:i<2?'#72f8eb':bronze)
 }
 if(cued){
  glow(a,b,20,'#7cf8ec',.27);
  for(const j of [-1,1])box(a+j*10-2,b+10+Math.sin(t/300),5,1,'#a4ffea')
 }
}
function valveArt(o,a,b,t){
 const opened=s.dark[o.id],col=opened?'#84f7eb':'#f5b564';
 disk(a,b+9,13,4,ink);box(a-6,b,13,11,'#784941');box(a-4,b+1,2,10,bronze);
 disk(a,b-2,12,12,ink);disk(a,b-2,10,10,col);disk(a,b-2,8,8,'#2b2541');
 for(let i=0;i<6;i++){
  let rad=i*Math.PI/3+(opened ? .7 : 0);
  beam(a,b-2,a+10*Math.cos(rad),b-2+10*Math.sin(rad),col,2)
 }
 disk(a,b-2,4,4,bronze);disk(a,b-3,2,2,honey);
 box(a-3,b-(opened?12:16),7,4,col);glow(a,b,25,opened?'#75eefe':'#ee9753',.2)
}
function fieldTraces(x,y,u,v,t,o,k){
 // A broken line of shell chips leads away from the cape's white blossoms.
 if(!s.room&&((y===75&&x===46)||(y===76&&x>=46&&x<=52))){
  for(let i=0;i<3;i++){
   const a=u+6+i*9,b=v+13+(x*3+i*7)%9;
   box(a,b,3,2,'#f3bb83');box(a+1,b-1,2,1,'#ffe4b9')
  }
  if(Math.sin(t/390-x*1.2-y)>.86)star(u+15,v+13,honey,1)
 }
 const a=u+16,b=v+16;
 if(hasRelic('knot')&&s.echo&&s.echo.x===x&&s.echo.y===y&&listening(s.room,x,y)){
  const n=s.echo.until-s.steps;
  for(let j=0;j<n;j++){
   const q=j*Math.PI/7+t/1380;
   box(a+Math.sin(q)*14,b+10+Math.cos(q)*5,2,2,j%2?honey:'#ff6963')
  }
  glow(a,b+5,22,'#ff795d',.26)
 }
 if(o?.k==='camp'&&s.read.dial&&!hasRelic('watch')&&watchFires.includes(o)){
  const lit=s.lit[o.id];
  arc(a,b+3,14,0,6.29,lit?'#ffd179af':'#d8e6ff6b',1);
  for(let i=0;i<4;i++){
   const q=i*Math.PI/2;
   star(a+Math.sin(q)*14,b+3-Math.cos(q)*14,s.lit[watchFires[i].id]?honey:'#879ab5',1)
  }
 }
 if(s.room===0&&x>=81&&x<=83&&y===57){
  const wet=s.dark[idAt(0,81,57)];
  box(u,v+13,32,7,'#301e2c');box(u,v+13,32,2,'#be754a');box(u,v+18,32,2,bronze);
  if(x===83){box(u+12,v+14,8,18,ink);box(u+13,v+14,6,18,wet?skyBlue:bronze)}
  if(wet){box(u,v+15,x===83?17:32,3,'#4daebf');box(u+t/48%13,b,4,1,ice)}
 }
 if(s.room===0&&x===83&&y===58&&s.dark[idAt(0,81,57)]){
  disk(a,b+7,14,6,'#52b9d890');
  for(let i=0;i<4;i++)box(a-8+i*5,b-11-(t/102+i*5)%13,2,4,'#cef5ffb0')
 }
 if(o?.brazier&&!s.dark[o.id]){
  const col=o.r===ash.id?'#eb5a67':'#ffae42';glow(a,b-12,32,col,.38);
  for(let i=0;i<3;i++)box(a+Math.sin(i*4+t/350)*7,b-17-(t/75+i*6)%20,1,2,honey);
 }
 if(s.room===0&&x===60&&y<=33&&y>=21){
  for(let j of [-1,1]){
   const lit=!s.dark[idAt(0,60+2*j,34)],col=lit?'#fec26e':'#689cbc';
   box(a+j*14,v,1,32,lit?'#bc7c47':'#406081');
   if(y%2===0)disk(a+j*14,b,2,2,col);
   if(lit)box(a+j*14,v+30-(t/49)%30,1,2,honey)
  }
 }

 if(o?.k==='4'){box(a-3,b+11,7,1,bronze);box(a-2,b+12,5,1,gold);box(a-1,b+13,3,1,bronze)}
 if(o?.k==='2'&&battlefield(o.k,x,y,o.r,s.gear).quiet){
  for(let i=0;i<3;i++)box(a+3+i*3,b-12-i*3+Math.sin(t/350),2,1,ice)
 }
 if(o?.id===folio.id){glow(a,b,24,'#76e7e8',.48);star(a-8,b-14,honey)}
 if(!s.bag.includes('watch')||!walkable(k)||o)return;
 // The delayed reflection picks out a blind spot, but never labels a solution.
 const below=objectAt(x,y+1),above=objectAt(x,y-1);
 if(below?.k==='4'&&atlas.tactics?.['4/背襲']||below?.k==='Y'&&Object.keys(atlas.tactics||{}).some(n=>n.includes('繞背'))||above?.k==='8'&&atlas.ways?.tail){
  const c='#9ff3e0';
  disk(a,b,9,3,'#61f5f026');box(a-4,b-3,3,4,c);box(a+2,b,3,4,c);
  star(a+7,b-4+Math.sin(t/340),ice,1)
 }
}


function crestFace(i,a,b,color){
 if(i===0){
  disk(a,b,4,4,color);disk(a,b,2,2,'#76353d');
  for(const j of [-1,1]){box(a-1,b+6*j,3,2,color);box(a+6*j,b-1,2,3,color)}
 }else if(i===1){
  for(let row=-1;row<=1;row++){
   box(a-7,b+row*4,4,2,color);box(a-3,b-2+row*4,6,2,color);box(a+3,b+row*4,4,2,color)
  }
 }else{
  disk(a,b,7,7,color);disk(a+3,b-3,6,6,'#15263e');star(a+4,b-2,color,1)
 }
}
function riverGlyphs(x,y,a,b,t){
 if(y===32&&seals.includes(x)){
  const i=seals.indexOf(x),lit=s.discoveries.causeway||s.phase&&procession.indexOf(i)<(s.chime||0);
  const color=lit?'#94ffed':s.phase?['#ffbc69','#96dffc','#d9adff'][i]:'#9c956f';
  disk(a,b+3,14,12,ink);disk(a,b+1,13,12,lit?'#38968e':bronze);disk(a,b,12,11,color);disk(a,b,11,10,'#15263e');
  crestFace(i,a,b,color);
  if(lit){glow(a,b,22,'#85ffec',.28);star(a+8,b-10,honey)}
 }
 if(x!==57||y>31||y<21)return;
 if(s.discoveries.causeway){
  for(const j of [-1,1]){
   box(a+j*13,b-16,2,32,ink);
   for(let n=0;n<4;n++)box(a+j*13,b-15+n*8,1,6,gold);
   disk(a+j*13,b+8,2,3,bronze);box(a+j*13-1,b+6,3,1,honey)
  }
  if(y%3===1)box(a-9,b+2,19,1,'#fffbd777');
  return
 }
 if(y<29)return;
 const n=31-y,i=procession[n],clr=['#ffbc69','#96dffc','#d9adff'][i];
 if(!s.phase){
  const w=Math.sin(t/485+n)*1.6;
  ctx.save();ctx.globalAlpha=.62+.31*Math.cos(t/512-n*1.56);
  disk(a,b+w,11,11,'#15263e');crestFace(i,a,b+w,clr);
  box(a-12+w,b+4,19,1,'#8dcdee');box(a-5-w,b-6,18,1,'#8dcdee');ctx.restore();
  box(a,b+12,1,8,'#d4b792');box(a-1,b+12,3,1,honey)
 }else{
  for(let j of [-1,1]){
   box(a+j*10,b,3,11,bronze);box(a+j*10,b,3,2,gold);box(a+j*10,b+8,4,1,'#9cd5ff');
  }
  if(n<(s.chime||0))crestFace(i,a,b,'#b0ffea')
 }
}
function pearTree(a,b,t){
 const seed=s.read[pearGrave.id]||s.read[pearGrave.id+'past'];
 disk(a,b+6,13,6,'#563831');disk(a,b+5,10,4,'#301e27');
 if(!rootAwake()){
  const planted=s.discoveries.orchard;
  for(const j of [-1,1])disk(a+j*4,b-(planted?6:0),4,2,planted?'#b7ff9b':'#cda15f');
  box(a,b-(planted?5:0),1,planted?12:6,'#b7ca74');
  if(s.phase&&seed&&!planted){glow(a,b,22,'#81faaf',.35);star(a,b-6+Math.sin(t/390)*2,honey)}
  return
 }
 for(const j of [-1,1])beam(a,b+13,a+7*j,b-9,'#674236',6);
 box(a-4,b-23,9,34,'#563441');box(a-3,b-20,3,29,'#bb7e50');
 for(let n=0;n<7;n++){
  const u=a+Math.sin(n*5)*14,v=b-21-Math.cos(n*5)*8;
  disk(u,v,11,8,'#34594c');disk(u,v-3,10,7,'#739953');
  disk(u-3,v-5,7,4,'#bdcf71');star(u+2,v-6,'#fff8c3')
 }
}
function changedLandscape(x,y,u,v,t){
 if(s.room!==0)return;
 const a=u+16,b=v+16;
 if(y>=21&&y<=32&&x>=55&&x<=59)riverGlyphs(x,y,a,b,t);
 if(x===67&&y===61)pearTree(a,b,t);
 if(rootAwake()&&roots.has(keyAt(x,y))&&y<68){
  const horizontal=y===64&&x>=68;
  ctx.save();ctx.translate(a,b);if(horizontal)ctx.rotate(Math.PI/2);
  for(let j=-1;j<=1;j++){
   const shift=Math.sin(j*3+t/1107)*2;
   box(j*9-4,-16,8,32,'#573e3d');box(j*9-3,-16,4,32,'#9e714a');
   beam(j*9-2,-16,j*9+shift,15,'#ce975f',1);
   disk(10*j+shift,6*j,4,2,'#659657');star(10*j+shift,6*j,honey,1)
  }
  ctx.restore()
 }
 if(x===72&&y===69)star(a+6,b-10+Math.sin(t/330),honey);
 if(rootAwake()&&x>=66&&x<=70&&y>=62&&y<=66){
  let i=salt(x,y);box(a+Math.sin(i+t/830)*10,v+(i%32+t/170)%32,2,2,'#fcfbc8')
 }
}

