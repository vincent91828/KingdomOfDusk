// A brass bell marks the three ways in. No passage or secret is drawn
// on the atlas until the explorer sees it.
const towerPaths=portals.filter(o=>o.to[0]===tower.id);
function distanceToBell(){
 if(s.room===tower.id)return Math.abs(s.y-6);
 const p=towerPaths.find(o=>o.r===s.room&&(o.phase==null||s.phase===o.phase));
 return p?Math.hypot(s.x-p.x,s.y-p.y):Infinity
}
function insignia(x,y,col,scale=1){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 box(-1,-6,3,2,col);box(-3,-4,7,2,col);box(-4,-2,9,5,col);
 box(-5,3,11,1,col);box(-1,5,3,1,col);box(-2,-2,1,3,'#edf6ff95');
 ctx.restore()
}
function threshold(o,x,y,t){
 const inside=o.r===tower.id;
 const path=inside?o.to[0]:o.r;
 const tone=path===8?'#7feef1':path===1?'#e4af63':'#ffdc94';
 const show=inside&&path===s.towerFrom;
 if(path===0&&!inside){
  glow(x,y-12,39,'#ffc974',.33);insignia(x,y-35,gold);return
 }
 ctx.save();ctx.translate(x,y);
 const wet=path===8,lift=path===1;
 const shaft=ctx.createLinearGradient(0,-20,0,16);
 shaft.addColorStop(0,'#091227');shaft.addColorStop(1,wet?'#35a3c0':lift?'#915534':'#ce8059');
 disk(0,0,15,15,ink);box(-16,0,32,16,ink);disk(0,0,11,13,shaft);box(-11,-2,23,15,shaft);
 for(const side of [-1,1]){
  for(let j=0;j<5;j++){
   const X=side*13-3,Y=j*6-14;
   box(X,Y,6,5,wet?'#547889':'#756366');box(X+1,Y,4,1,j===0?tone:'#b9af9e')
  }
  box(side*13-4,11,8,4,'#3c384e');box(side*13-4,11,8,1,tone);
  for(let j=0;j<5;j++)box(side*(12-j*2)-2,-13-j*2,5,4,wet?'#83b4ba':'#b99768');
  if(lift){
   box(8*side,-13,1,25,honey);
   for(let j=0;j<6;j++)box(8*side-1,-13+j*4,3,2,bronze)
  }
 }
 for(let j=0;j<4;j++){
  const k=inside?j:3-j;
  box(-6-k,2+j*3,13+2*k,2,j%2?'#494553':'#332a39');
  box(-6-k,1+j*3,13+2*k,1,tone)
 }
 if(wet)for(let j=0;j<6;j++)box(Math.sin(j*37+t/718)*8,12-(t/251+7*j)%19,2,1,'#cbffff');
 polygon(ink,0,-29,8,-21,0,-13,-8,-21);
 if(!inside)insignia(0,-21,tone,.81);
 else if(lift){box(-4,-24,9,7,bronze);box(-3,-23,7,5,ink);box(0,-26,1,8,gold);box(-3,-20,7,1,honey)}
 else if(wet){for(let i=-1;i<=1;i++)box(-3,-20+i*3,7,1,tone)}
 else{box(-4,-24,9,7,tone);box(-2,-24,1,2,ink);box(2,-24,1,2,ink);box(-1,-20,3,3,ink)}
 glow(0,-3,27,tone,.32);
 if(show){
  for(let j=0;j<9;j++){const a=t/1250+j*.7;box(Math.cos(a)*18,1+Math.sin(a)*17,2,2,tone)}
 }
 ctx.restore()
}
function nave(t){
 const X=400,Y=208;
 ctx.save();
 const sky=ctx.createLinearGradient(0,100,0,1000);
 sky.addColorStop(0,'#171633');sky.addColorStop(.5,'#163053');sky.addColorStop(1,'#25213f');
 box(223,127,354,862,sky);
 const dark='#090f27',brass='#b9915c',stone='#455273',tile='#232e4c';
 // Three galleries, each with a different source of light.
 for(let j=0;j<=26;j++){
  let y=128+j*32;if(y<camY-110||y>camY+400)continue;
  for(let i=-5;i<=5;i++){
   const x=X+i*32-16;
   box(x,y,31,31,(i+j)%2===0?'#273250':'#242d48');
   box(x,y,31,1,'#3d4966');box(x,y,1,31,'#32415e')
  }
  box(X-39,y,79,32,dark);box(X-36,y,73,32,j%5?'#582944':'#63314a');
  for(let h of [-1,1]){
   box(X+34*h,y,2,32,brass);box(X+29*h,y,1,32,'#925253');
   for(let i=0;i<4;i++)box(X+h*(29-i),y+i*2,1,2,gold+'90')
  }
  if(j%5===0)insignia(X,y+15,'#bc8762');
 }
 for(let side of [-1,1]){
  const x=X+side*159;
  for(let j=0;j<5;j++){
   const y=161+j*160;
   if(y<camY-150||y>camY+400)continue;
   const c=j===1?'#ffb770':j===3?'#81f5fa':j===0?'#ffdfaf':'#a5baff';
   box(x-15,y-31,31,160,dark);box(x-13,y-31,26,160,'#333e63');
   box(x-11,y+14,23,69,dark);disk(x,y+14,11,17,dark);
   disk(x,y+14,8,13,c);box(x-8,y+14,17,66,c);
   for(let i=-2;i<=2;i++){
    box(x-8,y+39+i*14,17,2,'#384066');
    polygon('#644b77ad',x-7,y+40+i*14,x,y+32+i*14,x+7,y+40+i*14,x,y+48+i*14)
   }
   box(x-1,y+2,3,78,stone);box(x-16,y+80,33,5,brass);
   box(x-16,y+83,33,6,stone);glow(x,y+43,57,c,.29);
   for(let k=0;k<2;k++)polygon(c+'19',x-8,y+23+k*25,x+8,y+12+k*25,x-135*side,y+86+k*25,x-163*side,y+127+k*25)
  }
 }
 if(camY<360){
  for(let radius of [84,73,59,41])arc(X,Y,radius,0,6.29,radius===84?brass:'#af856288',1);
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12;
   const x=X+79*Math.cos(a),y=Y+79*Math.sin(a);
   if(j%3===0)star(x,y,honey,3);
   else box(x,y,2,2,gold)
  }
  glow(X,Y-26,112,'#ffc675',.43);
  for(let h of [-1,1]){
   box(X+57*h-3,113,6,77,ink);for(let j=0;j<10;j++)box(X+57*h-2,113+j*8,4,5,brass)
  }
  box(X-63,127,127,8,dark);box(X-64,129,128,2,brass);
  polygon('#ffe6a425',X-13,132,X+13,132,X+57,282,X-57,282)
 }
 const edge=ctx.createLinearGradient(216,0,584,0);
 for(const [u,c] of [[0,'#050824bb'],[.39,'#060b1f00'],[.61,'#060b1f00'],[1,'#050824bb']])edge.addColorStop(u,c);
 box(216,123,368,864,edge);
 ctx.restore()
}
function greatBell(x,y,t){
 const v=ringProgress(performance.now()),pull=v*10;
 ctx.save();ctx.translate(x,y);
 for(let j=0;j<7;j++){
  box(-3,-75+j*5,6,4,bronze);box(-2,-75+j*5,2,4,honey)
 }
 glow(0,-25,48,'#ffd683',.31+.47*v);
 ctx.save();ctx.translate(0,-48);ctx.rotate((still?0:Math.sin(t/1228))*(.023+.13*v));
 disk(0,42,5,6,bronze);disk(0,42,3,4,gold);
 disk(0,13,16,14,ink);
 polygon(ink,-16,13,16,13,18,31,25,40,24,44,-24,44,-25,40,-18,31);
 disk(0,13,14,12,'#c18a44');
 polygon('#b67538',-14,13,14,13,16,32,22,40,-22,40,-16,32);
 polygon('#75432b',5,3,13,9,15,31,21,40,9,40);
 polygon('#f7c76b',-10,8,-5,4,-7,31,-14,38,-18,38,-13,31);
 for(let j of [12,16,32,39]){let w=j>=39?23:j>=32?17:15;box(-w,j,w*2,2,bronze);box(-w,j-1,w*2,1,honey)}
 star(0,24,honey,5);box(-1,18,3,3,gold);box(-1,28,3,2,gold);
 ctx.restore();
 const d=(still?0:3*Math.sin(t/790))*(1-v);
 beam(0,-3,d,11+pull,bronze,2);beam(0,-3,d,11+pull,honey);
 disk(d,11+pull,3,3,red);box(d-2,13+pull,5,3,'#a73642');box(d-2,12+pull,5,1,gold);
 ctx.restore()
}
function gestureMark(now){
 if(modal)return;
 const bell=besideBell(),door=!bell&&towerPaths.find(o=>o.r===s.room&&objectAt(o.x,o.y)===o&&Math.abs(o.x-s.x)+Math.abs(o.y-s.y)===1);
 if(!bell&&!door)return;
 const x=(bell?12:door.x)*32+16-camX,y=Math.max(17,(bell?6:door.y)*32-(bell?48:31)-camY);
 const q=bell?ringProgress(now):0;
 ctx.save();disk(x,y,12,12,'#0b1227ed');arc(x,y,11,0,Math.PI*2,'#cbab72',1);
 if(bell)arc(x,y,13,-Math.PI/2,-Math.PI/2+Math.PI*2*(q||.08),honey,2);
 if(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches){
  disk(x,y,3,3,gold);arc(x,y,6,0,6.29,honey,1)
 }else{
  ctx.fillStyle=honey;ctx.textAlign='center';ctx.font='bold 13px Georgia';ctx.fillText('E',x,y+4)
 }
 ctx.restore()
}
function traces(x,y,u,v,t,o,k){
 if(!s.room&&x===60&&y>16&&y<45&&y%3===0&&!o&&!watery(k)){
  insignia(u+16,v+16,'#ebbc7096');box(u+2,v+16,5,1,'#dab97993');box(u+26,v+16,5,1,'#dab97993')
 }
 if(o?.k==='crack'){
  glow(u+16,v+14,15,'#f9b974',.19+.07*Math.sin(t/608));
  for(let j=6;j<21;j++)box(u+16+Math.sin(j*.44)*3,v+j,1,1,honey)
 }
 if(o?.k==='cache'||o?.k==='r'&&salt(x,y)%3===0){
  for(let j=0;j<4;j++){
   const a=t/1253+j*1.57,px=u+16+Math.cos(a)*17,py=v+5+Math.sin(a*2.36)*7;
   box(px,py,1,1,honey);glow(px,py,5,'#daff93',.33)
  }
 }
 if(k==='i'||o?.style==='ivy'){
  const sign=(x%2?1:-1);
  for(let j=0;j<2;j++){
   const h=u+16+sign*(j?11:-11),a=v+21+j*2;
   box(h-2,a,5,7,'#452740');box(h-1,a,3,6,'#edce8e');
   const lean=sign*(4+Math.sin(t/207+j));
   polygon('#ff9428',h-2,a,h+lean,a-8,h+2,a);box(h-1,a-3,2,3,honey);glow(h,a,12,gold,.22)
  }
 }
}
// Render a tiny, text-free horizon in the inspection panel while travelling.
function vista(){
 const region=soundRegion(),past=s.phase;
 const theme=s.room===tower.id?'void':({woods:'grove',vault:'grotto',kiln:'ash',mine:'mine',coast:'lake',snow:'snow',keep:'keep'})[region]||(past?'spring':'dusk');
 const range=!s.room?Math.max(0,Math.min(4,4-Math.floor(Math.hypot(s.x-60,s.y-16)/12))):0;
 const img=stamp('vista-'+theme+'-'+range,220,66,()=>{
  const [top,sky,sun,far,near,town,leaf,mid,tips]=valley[theme];
  let g=ctx.createLinearGradient(0,0,0,51);
  g.addColorStop(0,top);g.addColorStop(.8,sky);g.addColorStop(1,sun);box(0,0,220,66,g);
  for(let i=0;i<48;i++)box(i*71%220,i*83%29,1,1,ice+'88');
  disk(67,32,14,14,sun);glow(67,32,32,sun,.35);
  for(let i=0;i<16;i++)box((i*33)%209,22+i*11%18,7+i%29,1,sun+'82');
  for(let j=0;j<2;j++)for(let i=0;i<18;i++){
   const x=i*16-14,h=(salt(i+1,j+4)%18)+8+j*-6;
   polygon(j?near:far,x-24,50,x,44-h,x+21,50)
  }
  const sea=theme==='lake',cave=theme==='grotto';
  if(cave){
   for(let i=0;i<34;i++)polygon(leaf,i*7,0,i*7+10,0,i*7+4,4+salt(i,1)%21)
  }else if(!sea||theme==='void'){
   const x=137,y=31-range*4;
   for(let i=-8;i<=8;i++){let h=42-(salt(i+9,15)%8);box(x+i*5,h,6,52-h,town);polygon(town,x+i*5-1,h,x+i*5+2,h-4,x+i*5+7,h)}
   for(let d of [-1,0,1]){
    const a=x+d*15,h=y+(d===0?0:9);
    box(a-5,h,11,53-h,leaf);box(a-5,h,2,52-h,mid);
    polygon(leaf,a-7,h,a,h-11,a+7,h);box(a,h-13,1,5,sun);
    if(d===0){box(a-3,h+1,7,8,sky);insignia(a,h+5,sun,.53);box(a-6,h+10,13,1,tips)}
    for(let j=h+13;j<49;j+=5)box(a+1,j,1,2,sun)
   }
  }
  box(0,49,220,17,mid);
  for(let i=0;i<110;i++)box(i*83%221,49+i*33%17,1+i%13,1,i%9?near:sun);
  for(let x=0;x<220;x+=3)if(x<38||x>175){
   const h=(salt(x,29)%20)+Math.max(0,19-Math.min(x,220-x)*.5);
   polygon(leaf,x-h*.3,64,x,58-h,x+h*.3,64)
  }
  for(let x=0;x<220;x++)box(x,65-salt(x,7)%4,1,6,leaf)
 });
 return img
}
function quietView(){
 let root=$('look'),el=root.querySelector('canvas');
 if(!el){root.replaceChildren();el=document.createElement('canvas');el.width=220;el.height=66;el.setAttribute('aria-hidden','true');root.append(el)}
 el.getContext('2d').drawImage(vista(),0,0)
}
