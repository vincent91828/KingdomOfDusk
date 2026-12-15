// Small silhouettes match the combat ledger. The surface carries the
// clue; a bright response only appears when the condition has changed.
const traitGlyphs={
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
function traitBadge(o,t,a,b){
 if(!o?.profile||s.spared[o.id])return;
 const k=o.k,hot=Math.abs(o.x-s.x)+Math.abs(o.y-s.y)===1||target&&o.x===target[0]&&o.y===target[1];
 const field=battlefield(k,o.x,o.y,o.r,s.gear),cued=field.name;
 if(k==='Y'&&s.phase){
  for(let i=0;i<8;i++)box(a-11+i*3,b+13,2,2,i===s.steps%8?honey:i<2?'#72f8eb':bronze)
 }
 if(cued){
  glow(a,b,20,'#7cf8ec',.27);
  for(const j of [-1,1])box(a+j*10-2,b+10+Math.sin(t/300),5,1,'#a4ffea')
 }
 if(!hot&&!cued&&!s.bag.includes('watch')&&Math.hypot(o.x-s.x,o.y-s.y)>4.5)return;
 const type=cued?'順勢':o.profile[4]||(k==='4'||k==='6'?'鐵壁':'');
 if(type)inkBadge(type,a+11,b-12);
}
function valveArt(o,a,b,t){
 const opened=s.dark[o.id],col=opened?'#84f7eb':'#f5b564';
 disk(a,b+9,13,4,ink);box(a-6,b,13,11,'#784941');box(a-4,b+1,2,10,bronze);
 disk(a,b-2,12,12,ink);disk(a,b-2,10,10,col);disk(a,b-2,8,8,'#2b2541');
 for(let i=0;i<6;i++){
  let rad=i*Math.PI/3+(opened?.7:0);
  beam(a,b-2,a+10*Math.cos(rad),b-2+10*Math.sin(rad),col,2)
 }
 disk(a,b-2,4,4,bronze);disk(a,b-3,2,2,honey);
 box(a-3,b-(opened?12:16),7,4,col);glow(a,b,25,opened?'#75eefe':'#ee9753',.2)
}
function fieldTraces(x,y,u,v,t,o,k){
 const a=u+16,b=v+16;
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
 if(o?.k==='8'){
  for(const j of [-1,1])for(let i=0;i<3;i++)box(a+j*(10+i*2),b-4+i,1,2,'#efb97d')
 }
 if(o?.k==='4'){box(a-3,b+11,7,1,bronze);box(a-2,b+12,5,1,gold);box(a-1,b+13,3,1,bronze)}
 if(o?.k==='2'&&battlefield(o.k,x,y,o.r,s.gear).quiet){
  for(let i=0;i<3;i++)box(a+3+i*3,b-12-i*3+Math.sin(t/350),2,1,ice)
 }
 if(o?.id===folio.id){glow(a,b,24,'#76e7e8',.48);star(a-8,b-14,honey)}
 if(!s.bag.includes('watch')||!walkable(k)||o)return;
 // The delayed reflection picks out a blind spot, but never labels a solution.
 const below=objectAt(x,y+1),above=objectAt(x,y-1);
 if(below?.k==='4'||below?.k==='Y'||above?.k==='8'){
  const c='#9ff3e0';
  disk(a,b,9,3,'#61f5f026');box(a-4,b-3,3,4,c);box(a+2,b,3,4,c);
  star(a+7,b-4+Math.sin(t/340),ice,1)
 }
}

