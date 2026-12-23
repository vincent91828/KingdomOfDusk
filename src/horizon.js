// Pixel landscape for a side-on view of the tile where the fight began.
// Pre-render the scenery once. Particles, pennants and water move independently.
const BW=480,BH=196,floorY=151;
function battleBiome(d){
 const r=rooms[d.r],h=r.style[(d.y??s.y)*r.w+(d.x??s.x)];
 if(snowCountry(r))return 'snow';
 if(r===forgeLand||r===haulway)return 'mine';
 if(r===mere||r===forest||r===birches)return 'grove';
 if(r===sea)return 'lake';
 if(r===vaultSky)return 'void';
 if(d.k==='sleeper')return 'ash';
 if(d.k==='y'||r.id===5)return 'ash';
 if(d.k==='c'||r.id===8||h===6)return 'lake';
 if(r.dark||h===5)return 'grotto';
 if(h===2||d.k==='wyrm')return 'mine';
 if(s.phase||h===3||d.k==='b')return 'spring';
 if(d.boss||[4,7].includes(h))return 'keep';
 return 'dusk'
}
const valley={
 snow:['#253665','#85adc9','#effffe','#6488b5','#425980','#283e66','#152d50','#637c93','#d5ebef','#b7ddf2'],
 grove:['#0f2948','#7aaf86','#fcfbc5','#3c7168','#325455','#203e4b','#09252f','#226150','#87bc61','#bc9f5d'],
 void:['#0d0e32','#605baf','#f3ceff','#63558c','#383669','#1e2653','#140d31','#35295d','#8872a7','#a998d7'],
 // zenith, horizon, light, far peaks, near peaks, town, trees, mid leaves, grass, bank
 dusk:['#344d89','#ff9970','#ffec9c','#c27175','#875875','#493f65','#15334a','#29605d','#69a262','#d69a67'],
 spring:['#574b91','#ec91a3','#fff1bb','#b46f9b','#775a8b','#4c3c68','#252746','#8a4563','#ed859b','#e3b183'],
 lake:['#132552','#409cc3','#9afff3','#466999','#374675','#263664','#09243f','#16526a','#4c9f98','#699ea2'],
 keep:['#292c65','#c77782','#ffdb8b','#904e75','#564471','#343154','#131f39','#413f68','#8c7a81','#bf9373'],
 mine:['#29263e','#ea6a47','#ffcc62','#a35757','#784354','#4a334e','#20192e','#614244','#a9603a','#bb7551'],
 grotto:['#0c1435','#286f98','#8af2ff','#384574','#243860','#17274d','#0c1835','#163766','#286899','#518da8'],
 ash:['#251a43','#ef5248','#ffbe60','#9c3e52','#67314f','#402445','#170f28','#5b2e4d','#b34345','#c56753']
};
function polygon(c,...points){
 ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(points[0],points[1]);
 for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
 ctx.closePath();ctx.fill()
}
function cliff(x,y,w,h,c,light){
 polygon(c,x-w,y,x-w*.45,y-h*.67,x,y-h,x+w*.64,y-h*.46,x+w,y);
 polygon(light,x,y-h,x+w*.64,y-h*.46,x+w,y,x+w*.33,y-h*.33,x+w*.28,y-h*.48,x+w*.18,y-h*.5);
}
function backdrop(biome){
 const pic=document.createElement('canvas');pic.width=BW;pic.height=BH;
 const old=ctx,prev=seed;ctx=pic.getContext('2d');seed=1544;
 const [top,sky,sun,far,near,town,leaf,mid,tips,sand]=valley[biome];
 const cave=biome==='grotto',fire=['mine','ash'].includes(biome),lake=['lake','void'].includes(biome),pink=biome==='spring',fort=['keep','ash','snow','void'].includes(biome);
 const deep='#081327',sunX=lake?247:193,sunY=lake?45:65;
 const fill=ctx.createLinearGradient(0,0,0,120);
 fill.addColorStop(0,top);fill.addColorStop(.5,sky);fill.addColorStop(.88,sun);fill.addColorStop(1,sky);box(0,0,480,145,fill);
 for(let i=0;i<80;i++)box(rn(480),rn(46),1,1,pick([sun+'bb',ice+'77']));
 if(!cave){
  glow(sunX,sunY,90,sun,.66);glow(sunX,sunY,56,'#ffefa2',.4);
  disk(sunX,sunY,lake?27:21,lake?27:21,lake?'#befbff':'#fff5c9');
  for(let i=0;i<45;i++){
   let x=rn(530)-25,y=rn(72),w=rn(26)+8;
   ctx.globalAlpha=.18+rand()*.32;
   let c=y<27?near:sky;
   for(let n=0;n<8;n++)disk(x+rn(w),y-rn(5),rn(19)+4,rn(5)+1,c);
   box(x-w/2,y,w*2,1,sun);box(x-w/2+rn(18),y+2,w,1,sun)
  }
  ctx.globalAlpha=1;
  for(let i=0;i<30;i++)box(rn(480),40+rn(50),rn(51),1,sun+'99')
 }
 for(let j=0;j<2;j++){
  for(let x=-40;x<560;x+=12+rn(40)){
   let h=(40+rn(28)+Math.abs(x-202)*.12)*(j?.65:1);
   cliff(x,121,28+rn(52),h,j?near:far,j?far:sky+'99')
  }
 }
 function pine(x,y,h,col){
  box(x,y-h,1,h,col);
  for(let i=2;i<h*.95;i+=2){
   const w=Math.floor(i*.28+rn(3));
   box(x-w,y-h+i,w*2,2,col);box(x-w+rn(3)-1,y-h+i+2,w*2+1,1,col)
  }
 }
 function tower(x,y,w,h,c){
  const left=x-Math.floor(w/2);
  box(left,y,w,h,c);box(left,y,2,h,near);
  for(let a=-1;a<=w;a+=4)box(left+a,y-2,2,3,c);
  box(left-1,y+2,w+2,2,c);box(left-1,y+3,w+1,1,near);
  const peak=y-w*1.4;
  for(let i=0;i<=w*1.4;i++){
   let l=Math.floor(i*.39);
   box(x-l,peak+i,l*2+1,1,c);box(x-l,peak+i,1,1,sky)
  }
  box(x,peak-5,1,6,c);box(x+1,peak-5,5,2,fire?gold:'#c0374d');
  for(let i=7;i<h;i+=8)for(let m=3;m<w-2;m+=4)if(rand()>.36)box(left+m,y+i,1,3,sun)
 }
 if(cave){
  for(let i=0;i<3;i++){
   for(let x=0;x<500;x+=rn(15)+5){
    const v=rn(35)+Math.abs(x-232)*.23,span=6+rn(25);
    polygon([near,town,leaf][i],x-span,0,x+span,0,x,Math.max(0,v-i*11))
   }
  }
  for(let i=0;i<20;i++){
   let x=rn(480);box(x,0,2,110,near+'77');
   if(i%4===1){box(x,0,1,110,sun+'66');glow(x,80,26,sun,.16)}
  }
 }else{
  for(let x=0;x<480;x+=3)if(x<125||x>310)pine(x,118,8+rn(12)+Math.abs(x-200)*.11,town);
  // The keep and lower town on a high promontory.
  polygon(town,181,122,235,98,251,83,309,70,331,84,384,108,452,121);
  for(let x=232;x<371;x+=4+rn(9)){
   const y=70+Math.floor(Math.abs(287-x)*.48)+rn(12);
   box(x,y,9,13,town);polygon(town,x-2,y,x+4,y-6,x+11,y);box(x+2,y+4,1,2,sun)
  }
  tower(265,63,8,31,town);tower(313,62,9,36,town);tower(300,45,8,43,town);
  tower(277,51,11,35,town);tower(288,39,13,47,town);tower(294,67,11,37,town);
  box(277,68,25,18,town);
  for(let j=0;j<8;j++)box(276+rn(23),71+rn(11),1,2,sun);
  for(let n=0;n<7;n++){
   const x=115+n*19;box(x,96,4,28,town);box(x-1,96,22,3,town);
   box(x-2,98,8,4,town);box(x-4,98,12,2,town);box(x,97,1,25,far);
   box(x,93,1,4,town)
  }
  tower(134,83,6,15,town);tower(248,79,6,19,town)
 }
 box(0,112,480,39,lake?'#1e517d':near);
 for(let i=0;i<390;i++){
  let x=rn(480),y=112+rn(27);
  box(x,y,rn(20)+2,1,Math.abs(sunX-x)<24+rn(50)?pick([sun,sky,far]):pick([sky+'40',town+'88',leaf+'66']))
 }
 if(cave||fire){
  function crystal(x,b,h){
   polygon(town,x-8,b,x-6,b-h+9,x,b-h,x+6,b-h+7,x+5,b);
   polygon(sky,x-6,b-h+9,x,b-h,x+4,b-h+7,x,b-4);
   polygon(sun,x-6,b-h+9,x,b-h,x-3,b-h*.46);glow(x,b-h/2,h*.6,sun,.3)
  }
  for(let j=0;j<34;j++){
   let x=rn(510)-15;crystal(x,149,rn(26)+4+Math.abs(x-244)*.16)
  }
 }
 function foliage(x,y,w,h,c){
  disk(x,y,w,h,c);
  for(let i=0;i<w*2;i++){
   let angle=rand()*6.28;disk(x+w*Math.cos(angle),y+h*Math.sin(angle),rn(6)+1,rn(5)+1,c)
  }
 }
 for(let side of [0,1]){
  ctx.save();if(side){ctx.translate(BW,0);ctx.scale(-1,1)}
  for(let i=0;i<57;i++){
   let x=rn(173),y=140-Math.round((170-x)*.2)+rn(6);
   pine(x,141,142-y+rn(19),leaf)
  }
  if(fort||cave){
   for(let j=0;j<2;j++){
    let x=20+55*j,w=31-j*10;
    box(x,0,w,137,leaf);box(x+w-4,0,4,133,mid);
    for(let a=0;a<130;a+=19){box(x,a,w,2,deep);box(x+w-1,a+3,1,12,sand)}
    for(let [a,b] of [[3,7],[10,3],[118,6],[127,9]]){box(x-4,a,w+8,b,leaf);box(x-4,a,w+8,1,tips)}
    if(fort){
     box(x+5,0,w-10,59,'#732839');polygon('#732839',x+5,59,x+w-5,59,x+w/2,72);
     box(x+7,0,1,57,sand);box(x+w-8,0,1,57,sand);star(x+w/2,42,gold,4)
    }
   }
  }else{
   polygon(leaf,0,151,8,98,27,43,11,0,54,0,45,41,93,11,101,15,56,59,33,102,62,140);
   polygon(mid,50,132,28,102,37,82,56,59,35,103);
   for(let j=0;j<19;j++){
    let x=rn(150),y=rn(44)-x*.24;
    foliage(x,y+2,24,14,pink?tips:mid);foliage(x-4,y-5,23,13,pink?mid:leaf);
   }
   for(let j=0;j<26;j++){let x=rn(137);box(x,rn(6),1,52+rn(33)-x*.42,leaf)}
  }
  for(let i=0;i<15;i++){
   let x=rn(171);foliage(x,136+rn(10),12,5,mid)
  }
  ctx.restore()
 }
 // Stone causeway and the grassy banks.
 box(0,136,BW,60,leaf);box(0,137,BW,23,mid);
 for(let row=0;row<5;row++){
  let y=138+row*4+row*row,high=4+row*2;
  for(let x=-15;x<480;){
   const w=rn(24)+16+row*6;
   box(x,y,w-2,high-1,pick([town,near,mid]));box(x+1,y,Math.min(w-3,rn(30)+4),1,sand+'c0');
   box(x+w-2,y+1,1,high-1,leaf);box(x+rn(w),y+2,3,1,sand+'66');x+=w
  }
 }
 for(let x=0;x<480;x++){
  let h=rn(6),h2=rn(9)+Math.abs(x-240)*.053;
  box(x,138-h,1,h+3,pick([tips,mid,leaf]));box(x,196-h2,1,h2+1,pick([leaf,mid,deep]));
  if(rn(10)===2)box(x,137-h,2,2,pick([sun,pink?'#ffcae8':ice,tips]));
 }
 for(let i=0;i<95;i++){
  let x=rn(480),y=193-rn(12)-Math.abs(x-240)*.03;
  box(x,y,1,24,deep);box(x-1,y-2,3,3,pick([tips,sand,sun,ice]))
 }
 for(let x of [51,429]){
  box(x-3,99,6,45,deep);box(x-6,137,12,7,leaf);box(x-7,137,14,2,mid);
  box(x-6,94,12,15,deep);box(x-4,96,8,11,sun);box(x-2,98,4,7,ice);
  box(x-8,92,16,3,leaf);box(x-5,90,10,2,leaf);box(x-1,86,2,5,sand);
  glow(x,101,34,sun,.65)
 }
 let shade=ctx.createRadialGradient(240,92,81,240,105,260);
 shade.addColorStop(0,'#02091c00');shade.addColorStop(1,'#03082199');box(0,0,BW,BH,shade);
 seed=prev;ctx=old;return pic
}
function skyMotion(b,t){
 const light=valley[b.biome][2],petal=['spring','snow'].includes(b.biome);
 for(let j=0;j<39;j++){
  let x=(552+j*47-t*.012+Math.cos(t/600+j)*7)%498,y=185-((j*157+t*.009)%162);
  if(petal)y=186-y;
  ctx.globalAlpha=.5+Math.cos(j+t/300)*.35;
  if(j%9===0)star(x,y,light,2);else box(x,y,petal?3:1,petal?2:1,petal&&b.biome==='spring'?'#ffbfd5':light);
  if(j%3===0)box(150+((t/93+j*47)%143),115+(j%16),6,1,light+'88')
 }
 ctx.globalAlpha=1;
 for(let x of [51,429])glow(x,101,25+Math.sin(t/117)*3,light,.41)
}
