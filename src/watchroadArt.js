// The skyline and the playable deck share a single camera. Cliffs, snow
// cornices and arches are cached, moving light is painted at frame time.
function forkedFlag(x,y,t,size=1,flip=1){
 ctx.save();ctx.translate(x,y);ctx.scale(size*flip,size);
 box(-2,-4,4,27,'#26314b');box(-1,-4,1,26,'#fac98a');
 disk(0,-4,2,2,gold);star(0,-5,honey,1);
 for(let i=1;i<37;i++){
  const f=i/36,top=Math.round(2.8*f*Math.sin(t/345-i*.24)+1.5*f*f);
  const cut=Math.max(0,Math.floor((i-22)*.43));
  box(i,top,1,7-cut,'#a62c4b');box(i,top+7+cut,1,7-cut,'#a62c4b');
  box(i,top,1,1,'#ffd39a');box(i,top+13,1,1,'#6f2443');
  if(i<23)box(i,top+1,1,4,'#f4544e');
  if(i<14&&i>4)box(i,top+6-Math.round(Math.sin((i-5)*.38)*3),1,2,'#fff3c8')
 }
 ctx.restore()
}
function alpinePine(x,y,h,c,lit){
 box(x-1,y-h,3,h,c);
 for(let j=0;j<6;j++){
  const w=Math.round(h*(.07+.03*j)),v=Math.round(y-h+h*j*.125);
  polygon(c,x-w,v+h*.33,x-2,v+5,x,v,x+3,v+8,x+w,v+h*.32,x,v+h*.28);
  if(lit)polygon(lit,x-w+1,v+h*.31,x,v,x+1,v+7,x-w*.4,v+h*.23,x-w*.47,v+h*.18)
 }
}
function highCloud(x,y,k,old,light=false){
 const puff=stamp('passCloud'+k+old+light,184,44,()=>{
  const cols=light?(old?['#accbe3','#effff4']:['#d3a6bf','#ffdfc1']):
   old?['#6585a7','#94bed3']:['#79658f','#d7a3ac'];
  for(let i=0;i<11;i++){
   const n=salt(i+17,k+3),dx=32+i*12,r=11+n%20,h=4+Math.round(Math.sin(i*.31)*(n%10+6));
   disk(dx,24,r,h,cols[1]);disk(dx+4,27,r+1,h-1,cols[0])
  }
  for(let j=0;j<7;j++)box(7+j*22,35+(j*3+k)%6,14+j,1,cols[1])
 });
 ctx.drawImage(puff,Math.round(x),Math.round(y))
}
function distantWatch(x,y,t,old){
 const cliff=old?'#324e73':'#4b4063',stone=old?'#557a9b':'#715978';
 const snow=old?'#b5e2ee':'#ffccae',lit=old?lightsAnswer:lampMask();
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 polygon(cliff,-102,92,-74,17,-44,0,40,-5,53,11,72,14,98,82);
 polygon(stone,4,0,45,-3,54,13,66,17,75,42,40,25,29,12,19,34);
 for(let j=-1;j<=1;j+=2){
  const a=j*44;
  box(a-9,-40,18,54,cliff);box(a,-40,8,42,stone);
  box(a-11,-42,22,6,cliff);box(a-11,-42,22,2,snow);
  polygon(cliff,a-13,-43,a,-62,a+13,-43);
  polygon(stone,a,-62,a+14,-43,a+3,-44);box(a-1,-66,2,7,snow);
  for(let i=-1;i<=1;i++)box(a+i*5-1,-31,2,7,i===0?gold:'#27233d')
 }
 box(-39,-30,78,35,cliff);
 for(let i=-4;i<=4;i++){box(i*8-4,-35,5,6,cliff);box(i*8-4,-36,5,2,snow)}
 box(-40,-29,80,2,stone);
 for(let i=0;i<3;i++){
  const a=(i-1)*21,on=(lit>>i)&1;
  disk(a,-17,7,7,stone);box(a-7,-17,15,13,stone);
  disk(a,-16,5,6,'#212043');box(a-5,-16,11,12,'#212043');
  if(on){
   disk(a,-16,4,5,'#ffac54');box(a-4,-16,9,11,'#ffbd71');
   box(a-2,-18,5,12,'#fff6c0');glow(a,-12,18,'#ff9d42',.65)
  }else if(i===1)star(a,-13,ice,1)
 }
 box(-55,0,110,3,snow);box(-34,4,71,2,stone);
 forkedFlag(-12,-54,t,1);
 for(let j=0;j<7;j++)box(-35+j*12,10,2,9+salt(j,1)%21,stone);
 ctx.restore()
}
function valleyLayers(t){
 const old=s.phase,dist=camX,fall=camY-192;
 const turn=ramp((28-dist/32+(224-fall)*.025)/24);
 const pan=dist+280*turn,horizon=236-Math.round(10*turn);
 const colors=old?['#1c3269','#609ac2','#ffe4af','#8bbfd6','#395b85']:
  ['#261b53','#a85b8a','#ffc894','#c48399','#493e6f'];
 const sky=ctx.createLinearGradient(0,5,0,352);
 for(let i=0;i<5;i++)sky.addColorStop([0,.39,.64,.76,1][i],colors[i]);
 box(0,0,544,352,sky);
 for(let i=0;i<71;i++){
  const a=(salt(i,6)%600+621-pan*.03)%600-22,b=salt(i,61)%195;
  if(i%9===0)star(a,b,'#ffeacb9c',1);else box(a,b,1,1,'#fff1dd8c')
 }
 const sunX=439-.03*pan-65*turn,sunY=horizon-34;
 glow(sunX,sunY,83,old?'#bdffff':'#ffbc77',.47);
 disk(sunX,sunY,29,29,old?'#e5fffe':'#fff3ce');
 disk(sunX-4,sunY-4,23,23,old?'#f8ffff':'#fff6dc');
 for(let i=0;i<24;i++){
  const x=(620+i*157+t/405-pan*.08)%690-73,y=158+salt(3,i)%64;
  box(x,y,15+i*19%61,1+i%2,'#fff4de6e');box(x+11,y+4,13,1,'#fff2dc87')
 }
 // The peaks never wrap independently of their snow faces.
 for(let row=0;row<2;row++){
  const face=old?(row?'#54799e':'#89a8be'):(row?'#876784':'#ba8396');
  const top=old?(row?'#a4ccdb':'#d3e2dc'):(row?'#efafa4':'#ffd4b2');
  const off=pan*(row?.13:.08)+row*73;
  for(let i=-1;i<10;i++){
   const x=Math.round(i*104-off);
   if(x< -120||x>664)continue;
   const y=Math.round(horizon+row*19-salt(i+5,row+8)%38-7);
   polygon(face,x-105,302,x-64,y+38,x-49,y+32,x-31,y+19,x-24,y+17,x-7,y+3,x,y,x+26,y+24,x+39,y+28,x+116,303);
   polygon(top,x-50,y+32,x-24,y+17,x,y,x+26,y+24,x+11,y+19,x+8,y+22,x,y+8,x-8,y+21,x-15,y+18,x-21,y+25,x-22,y+21);
   polygon(top+'6e',x,y+7,x+4,y+39,x+11,y+32,x+50,y+68,x+31,y+29)
  }
 }
 // A city and its hollow occupy the same basin at different hours.
 const city=532-Math.round(.18*pan),level=horizon+38;
 disk(city,level,110,13,old?'#56729c':'#4e385f');
 if(old){
  for(let i=-11;i<=11;i++){
   const x=city+i*9,h=9+salt(i,44)%19,y=level-h;
   box(x-4,y,10,h,'#34476e');polygon('#4e5175',x-6,y,x,y-7,x+6,y);
   box(x+1,y+4,2,3,'#ffcf85');if(i%2)box(x-2,y+9,2,2,'#ffc298')
  }
  box(city-6,level-51,15,49,'#2d3658');
  box(city-9,level-54,21,6,'#4c5269');
  polygon('#272b52',city-11,level-54,city+1,level-76,city+14,level-54);
  disk(city+1,level-43,4,4,'#ffd08a');star(city+1,level-43,honey,2)
 }else{
  disk(city,level-1,92,12,'#302542');disk(city,level,70,8,'#1a2351');
  for(let i=-1;i<=1;i+=2){
   const a=city+i*84;
   box(a-5,level-23,10,25,'#45335c');box(a-6,level-26,6,6,'#45335c');
   box(a-3,level-21,2,6,'#fbb782')
  }
  for(let i=0;i<15;i++){
   const f=(i*7+t/178)%23;
   box(city-49+(i*17)%98,level+2-f,1,2,i%3?'#ffbd91':'#fff0af')
  }
 }
 for(let i=0;i<45;i++){
  const w=i*.54+3,dx=city+Math.sin(i*.12)*i*.83;
  box(dx-w,level+5+i*2,w*2,2,i%4?'#7fb1cd':'#f1cad1')
 }
 // Scored cliff faces and meltwater on the far side of the ravine.
 for(let j=0;j<4;j++){
  const x=Math.round(j*341+82-pan*.35),y=269+(j%3)*13;
  if(x< -170||x>714)continue;
  const c=old?'#33547a':'#50446a',rim=old?'#a6d4e4':'#e3afaf';
  polygon(c,x-147,352,x-116,y+34,x-74,y+32,x-53,y+5,x+39,y,x+49,y+19,x+97,y+25,x+141,352);
  polygon(rim,x-57,y+7,x-24,y-2,x+40,y-2,x+41,y+2,x+5,y+4);
  for(let i=-3;i<5;i++){
   const a=x+i*10;
   box(a,y+6+i%3,5,24+salt(j,i)%34,'#171d4049');
   if(i!==2)alpinePine(a,y+3,8+salt(i,j+3)%17,c)
  }
  box(x+12,y+2,14,83,'#7d9cc1');
  for(let i=0;i<12;i++)box(x+12+i,y+2+(t/20+i*21)%64,2,9+i%5,'#dbfaffb8')
 }
 if(turn<.995)distantWatch(103+(1216-dist)*.18-418*turn,272-24*turn,t,old);
 for(let layer=0;layer<2;layer++){
  ctx.save();ctx.globalAlpha=layer?.89:.47;
  const drift=(t/(layer?94:195)-pan*(layer?.65:.42));
  for(let i=0;i<7;i++){
   const x=(i*114+1800+drift)%798-188;
   highCloud(x,layer?298+(i*31)%21:267+(i*17)%26,i,old,!!layer)
  }
  ctx.restore()
 }
 for(let i=0;i<5;i++){
  const x=602-(t/55+pan*.65+21*i)%676,y=235+Math.sin(t/1110+i*.46)*12+i*6;
  const tilt=Math.sin(t/153+i*.75)*4;
  for(let j of [-1,1]){
   beam(x,y,x+j*4,y-3+tilt,'#1e2a47');
   beam(x+j*4,y-3+tilt,x+j*8,y-2+tilt,'#1e2a47')
  }
 }
}
// Draw the underside first so the switchback has a continuous edge, even
// around the bends. Its irregular icicles never change the walkable mask.
function passDeck(){
 const open=(x,y)=>within(highPass,x,y)&&highPass.grid[y][x]!=='#';
 const color=s.phase?'#83a9bf':'#858ead',edge=s.phase?'#cae9ed':'#e4dbe8';
 const deep=s.phase?'#233856':'#302d51',snow=s.phase?'#edffff':'#ffe9de';
 for(let y=8;y<=17;y++)for(let x=4;x<=50;x++){
  if(!open(x,y))continue;
  const u=x*32,v=y*32,n=salt(x,y),wood=highPass.grid[y][x]==='-';
  if(!open(x,y-1)&&!wood&&!(y===12&&x<10)){
   // Windward shelf cut into the mountain, with sunlit fracture planes.
   const h=37+n%28;
   polygon(deep,u-28,v+2,u-7,v-h*.73,u+13,v-h,u+38,v-h*.69,u+54,v+2);
   polygon('#4f547a',u-11,v,u+13,v-h,u+18,v-h*.6,u+31,v);
   polygon(color,u-7,v-h*.73,u+13,v-h,u+30,v-h*.76,u+19,v-h*.83,u+19,v-h*.56,u+12,v-h*.75);
   polygon(edge,u+2,v-h*.84,u+13,v-h,u+32,v-h*.76,u+10,v-h*.88);
   if(n%3!==0)alpinePine(u+7,v+4,36+n%39,'#182945','#7094aa');
   if(n%2===0)alpinePine(u+27,v,24+n%20,'#263459','#6892a0')
  }
  if(open(x,y+1))continue;
  const feet=v+32;
  if(!wood){
   const h=(x<6||x>47?61:24)+n%17;
   polygon(deep,u-4,feet-1,u+37,feet-1,u+29,feet+h*.48,u+22,feet+h,u+7,feet+h*.68);
   polygon('#495579',u,feet,u+17,feet,u+8,feet+h*.68,u+6,feet+14);
   polygon('#1e284a',u+17,feet,u+32,feet,u+22,feet+h);
   for(let j=0;j<5;j++){
    const a=u+2+j*6,h=8+salt(x*9+j,y)%22;
    polygon(j%2?'#9bb1c9':'#718cab',a,feet+4,a+5,feet+3,a+1,feet+h);
    box(a+1,feet+4,1,h*.5,edge)
   }
   box(u,feet,32,5,'#394460');box(u,feet,32,2,'#7390b2')
  }else{
   box(u,feet-1,32,7,ink);box(u,feet,32,2,'#905949');
   beam(u,feet+3,u+16,feet+17,'#533c47',3);beam(u+29,feet+3,u+16,feet+17,'#392e47',3)
  }
 }
 // Planks run across the direction of travel. The warm route stones on
 // both landings are the same width as the northbound run of steps.
 for(let y=8;y<=17;y++)for(let x=4;x<=50;x++){
  if(!open(x,y))continue;
  const a=x*32,b=y*32,n=salt(x,y),k=highPass.grid[y][x];
  const stairs=x===26&&y>=11&&y<=15;
  if(k==='-'){
   const vertical=x>=28&&x<=29;
   ctx.save();ctx.translate(a,b);if(vertical){ctx.translate(32,0);ctx.rotate(Math.PI/2)}
   box(0,0,32,32,'#392839');
   for(let j=0;j<4;j++){
    const u=j*8;
    box(u,0,7,32,['#89554a','#865449','#ad7050','#976445'][(n+j)%4]);
    box(u,0,1,32,'#df9c65');box(u+5,2,1,26,'#6d433a');
    box(u+2,4,2,2,'#402739');box(u+2,27,2,2,'#402739');
    box(u+1,1,2+n%4,1+(j+n)%8,edge)
   }
   ctx.restore()
  }else{
   const road=k==='+';
   box(a,b,32,32,road?'#8f797b':color);
   for(let j=0;j<4;j++){
    const u=a+((j%2)*16),v=b+16*Math.floor(j/2);
    const patch=road?['#b18c7b','#c0957b','#ae8981']:['#94a4bc','#acbcd0','#99afc7'];
    box(u,v,15,15,patch[(n+j)%3]);box(u,v,15,1,road?'#d9ac86':edge)
   }
   if(stairs)for(let j=0;j<5;j++){
    box(a,b+j*6,32,6,'#46516e');box(a+1,b+j*6,30,4,'#929bae');box(a,b+j*6,32,1,edge);
    box(a+6,b+j*6,20,4,'#92604e');box(a+8,b+j*6,16,2,'#db9d69')
   }
   for(let j=0;j<12;j++){
    const d=salt(23*x+j,y+4);box(a+d%29,b+(d>>>8)%31,1+d%3,1,j%3?'#f3faf654':'#29254844')
   }
  }
  if(!open(x,y-1)){
   box(a,b,32,4,'#2c3755');box(a,b+1,32,2,'#6287a3');
   for(let i=0;i<8;i++)box(a+i*4,b-1,4,1+salt(x,i+4)%4,snow)
  }
  if(!open(x,y+1)){
   box(a,b+29,32,3,deep);
   for(let j=0;j<8;j++){
    const h=(n+j*3)%4+1;
    box(a+j*4,b+29-h,4,h+1,edge);box(a+j*4,b+29-h,4,1,snow)
   }
  }
  if(!open(x-1,y)){box(a,b,2,32,'#38496b');box(a+2,b,2,32,edge)}
  if(!open(x+1,y)){box(a+29,b,3,32,'#4c5476');box(a+29,b,1,32,snow)}
 }
 for(const [x,y,len] of [[15,9,6],[37,15,6]]){
  for(let j=0;j<=len;j++){
   const a=(x+j)*32,b=y*32;
   if(j%2===0)for(const side of [-1,1]){
    const top=b+(side===1?63:1);
    box(a-3,top-11,7,19,ink);box(a-2,top-10,4,16,bronze);box(a-3,top-7,7,2,gold);
    box(a-4,top-12,9,3,edge);
    if(j<len)for(let v=0;v<64;v++){
     const bend=5*Math.sin(v*Math.PI/64);
     box(a+v,top-6+bend,1,3,'#4a3542');box(a+v,top-6+bend,1,1,'#d89462')
    }
   }
  }
 }
 // The middle arch is a real unlit window, even when the signal is solved.
 for(let x=4;x<13;x++){
  const a=x*32,b=256;
  box(a,b-36,32,37,'#233650');
  for(let j=0;j<4;j++){
   const v=b-36+j*9;
   box(a+1,v,31,8,j%2?'#3d4d69':'#495777');box(a+1,v,30,1,'#596984');
   box(a+(j%2?7:20),v,1,8,deep)
  }
  box(a,b-40,32,5,'#a3b9ca');
  for(let j=0;j<2;j++){
   box(a+j*16,b-48,9,10,'#3e546f');box(a+j*16,b-49,10,3,edge)
  }
 }
 for(const side of [-1,1]){
  const x=272+side*124;
  box(x-19,202,38,56,'#1a2d51');box(x-16,202,17,53,'#55617e');
  box(x-23,201,46,6,'#263651');box(x-22,201,44,2,ice);
  polygon('#203352',x-26,202,x,172,x+26,202);polygon('#586783',x-26,202,x,172,x+4,201);
  polygon(edge,x-26,202,x,172,x+16,189,x,180,x-5,191,x-8,189);
  box(x-2,167,4,12,gold);
  for(let j=-1;j<=1;j++)box(x+j*10-1,218,3,15,j===0?'#ffc979':ink)
 }
 for(const o of watchLamps){
  const x=o.x*32+16;
  for(let i=0;i<3;i++){
   const r=18-3*i,c=['#25324b','#99a9b7','#112342'][i];
   disk(x,242,r,r,c);box(x-r,242,2*r+1,15,c)
  }
  box(x-16,256,33,3,'#485b79')
 }
 // Brass guide rails run down both sides of the stairs.
 for(const i of [-1,1]){
  const a=26*32+16+i*18;
  box(a-2,352,5,134,'#473648');box(a-1,352,2,134,'#dfab74');
  for(let j=0;j<5;j++){
   box(a-3,351+j*32,7,7,ink);box(a-2,351+j*32,5,4,gold)
  }
 }
}
function guardWindow(x,y,on,t){
 if(on){
  disk(x,y,10,10,'#b75034');box(x-10,y,21,12,'#b75034');
  disk(x,y,8,9,'#ffab47');box(x-8,y,17,11,'#ffab47');
  box(x-4,y-6,8,16,'#ffea8c');
  glow(x,y,32,'#ff9b42',.49+.07*Math.sin(t/225))
 }else{
  star(x,y+1,'#d7f3ff',2);box(x-6,y-3,1,1,ice);box(x+4,y+7,1,1,ice)
 }
 box(x-1,y-9,2,22,'#48374d');box(x-11,y,22,2,'#48374d')
}
function drawSnowRoad(t){
 ctx.save();ctx.translate(camX,camY);valleyLayers(t);ctx.restore();
 const deck=stamp('watchroad'+s.phase,highPass.w*32,highPass.h*32,passDeck);
 ctx.drawImage(deck,0,0);
 // The old windows show the original signal. The three braziers on the walk
 // below reflect only what the player has done, in either period.
 if(camX<436){
  forkedFlag(252,196,t,1.15);
  for(const o of watchLamps)guardWindow(o.x*32+16,242,(s.phase?lightsAnswer:lampMask())&o.bit,t);
  for(let side of [-1,1]){
   const x=272+side*13;
   box(x-2,348,4,38,'#26203c');box(x-1,348,2,39,'#b9804b');
   box(x-4,346,8,7,bronze);disk(x,348,3,3,gold)
  }
  if(gateLit()){
   const dt=passage?.kind==='watchfire'?ramp((t-passage.t)/395):1;
   const h=32*dt;
   box(256,352,32,h,'#302136');
   for(let j=0;j<Math.round(6*dt);j++){
    box(258,352+5*j,28,4,'#8e543a');box(258,352+5*j,28,2,'#e49a55');
    for(let i of [-1,1])box(271+i*10,352+5*j,2,2,honey)
   }
  }else{
   for(let j=0;j<3;j++)box(260+j,350-j*2,24-j*2,2,j%2?bronze:gold);
   for(let j=0;j<2;j++)box(269+j*5,350,2,6,'#553147')
  }
 }
 for(const [x,y] of [[44,14],[31,15],[27,8],[14,8]]){
  forkedFlag(x*32+6,y*32-11,t,.65);
 }
}
function roadFog(){
 // Keep the valley visible without charting remote cells. Unknown deck
 // segments stay dim, with no pickups or monsters painted outside sight.
 const u=Math.floor(camX/32),v=Math.floor(camY/32);
 for(let y=v;y<=v+11;y++)for(let x=u;x<=u+17;x++){
  if(!inside(x,y)||ground(x,y)==='#'||nowVisible(x,y))continue;
  box(x*32,y*32,32,32,known(x,y)?'#10163872':'#101638b3')
 }
}
function mountainDoor(a,b,t){
 disk(a,b-5,16,16,'#27334d');box(a-15,b-4,31,18,'#25314b');
 disk(a,b-6,11,12,'#0b162b');box(a-11,b-6,23,18,ink);
 for(let j=0;j<4;j++){
  box(a-8-j,b+j*4,16+j*2,3,'#5f7290');box(a-8-j,b+j*4,16+j*2,1,ice)
 }
 for(let d of [-1,1]){
  box(a+d*13-2,b-10,5,23,'#7588a0');box(a+d*13-3,b-11,7,3,gold)
 }
 box(a-12,b-21,24,4,'#accee0');box(a-6,b-23,13,3,ice);
 forkedFlag(a-8,b-29,t,.6);glow(a,b-5,20,'#ffac50',.34);star(a,b-6,honey,2)
}
function passObject(o,a,b,t){
 if(o.style==='mountain'){mountainDoor(a,b,t);return true}
 if(o.k==='watchLamp'){
  const on=lampMask()&o.bit;
  disk(a,b+10,11,4,'#263052');box(a-6,b+6,13,5,bronze);
  box(a-3,b,6,9,'#583443');box(a-1,b,2,9,gold);
  polygon(ink,a-12,b-5,a+12,b-5,a+7,b+4,a-7,b+4);
  box(a-11,b-4,22,3,gateLit()?'#80ffe1':'#eeab62');
  if(on){flame(a,b-10,t,'#ffa04c');glow(a,b-7,25,'#ffba60',.31)}
  else for(let j=-1;j<=1;j++)box(a+j*5-2,b-6,5,2,'#7d839c');
  return true
 }
 if(o.k==='basket'){
  const on=gateLit(),d=o===skyBaskets[0]?-1:1;
  beam(a,b-15,a+d*22,b-23,ink,2);
  for(let j of [-1,1])beam(a,b-16,a+j*12,b,bronze,2);
  disk(a,b-15,5,5,ink);disk(a,b-15,3,3,on?gold:'#7788a9');
  if(on){
   const lift=Math.sin(t/386)*1.6;
   box(a-13,b-3+lift,27,15,ink);
   for(let j=0;j<4;j++)box(a-12+j,b-2+lift+j*3,25-j*2,3,j%2?'#bf7141':'#935036');
   box(a-13,b-2+lift,27,2,honey);box(a-3,b+1+lift,7,6,'#993744');
   star(a,b+4+lift,honey,2);glow(a,b+3,18,'#ffbe65',.31)
  }else{
   box(a-10,b+2,20,6,'#3e4969');box(a-9,b,18,3,ice);
   for(let j=-1;j<=1;j++)box(a+j*6-1,b+5,2,5+Math.abs(j)*3,'#87bbd9')
  }
  return true
 }
 return false
}
function alpineForeground(a,b,t){
 // Sweep close boughs across the outer sill. Thin the needles before they
 // can mask a route, the traveler, or an interactive landing.
 const top=(camY-192)*.1,px=a-camX,py=b-camY;
 ctx.save();
 for(let j=0;j<8;j++){
  const x=Math.round(j*318+42-camX*1.25);
  if(x< -140||x>676)continue;
  const h=86+salt(j,99)%86,y=380-top;
  const canopy=stamp('fir'+j,180,220,()=>{
   alpinePine(87,212,h,'#0b182e','#315075');
   alpinePine(121,218,h*.63,'#10223d','#41627d');
   alpinePine(44,213,h*.55,'#0d1b33','#253f65')
  });
  ctx.globalAlpha=.95-.73*(1-ramp((Math.abs(px-x)-25)/76))*ramp((py+65-y+h)/45);
  ctx.drawImage(canopy,x-87,Math.round(y-212))
 }
 ctx.globalAlpha=1;
 // Slender snow-loaded branches at the upper edge move faster than the deck.
 for(let j=0;j<6;j++){
  const x=Math.round(j*391+8-camX*1.25),y=Math.round(3+Math.sin(t/1260+j)*2);
  if(x< -140||x>670)continue;
  const d=j%2?1:-1;
  ctx.globalAlpha=.96-.75*(1-ramp((Math.abs(px-x)-60)/98))*(1-ramp((py-45)/58));
  polygon('#0b172f',x-21*d,-7,x+17*d,y+19,x+72*d,y+28,x+125*d,y+22,x+64*d,y+19,x+19*d,y+9,x+12*d,-8);
  for(let i=0;i<14;i++){
   const a=x+(17+i*7)*d,b=y+Math.min(i*2+11,20),n=salt(i+4,j);
   beam(a,b,a+(6+n%13)*d,b+9+n%20,'#0b1f35',3);
   beam(a,b-3,a+(13+n%11)*d,b-8,'#214059',3);
   if(i%3)box(a-5,b-2,11,3,'#7593a8')
  }
 }
 ctx.restore()
}
function watchPassage(kind,t,u){
 if(kind==='watchfire'){
  const x=272-camX,y=321-camY;
  ctx.save();ctx.globalAlpha=1-u;
  for(let i of [-1,1]){
   const dx=64*i*(1-ramp(u*1.75)),v=y-56+112*ramp(u);
   glow(x+dx,v,22,'#ffa654',.28*(1-u));star(x+dx,v,honey,3)
  }
  for(let i=0;i<14;i++){
   const a=x+Math.sin(i*2.52)*u*88,b=y+53-u*(14+i*6);
   box(a,b,2,3,i%2?honey:'#82ffd7')
  }
  ctx.restore();return
 }
 const v=ramp(u),y=136+64*Math.sin(Math.PI*v);
 ctx.save();ctx.globalAlpha=Math.sin(Math.PI*u)*.95;
 for(let j=0;j<9;j++)highCloud((j*151+v*585)%796-173,y-87+(j*57)%169,j%7,s.phase,true);
 ctx.restore()
}
