// V19.6. The gorge and the whale coast follow the same rule as the windmill
// hills. Seen from above, every path is held up by land, and the space beside
// it is rock, wood or water. Collision, objects and the camera are untouched.
const solidGround=r=>r===downs||r===cleft||r===headland;
const isFloor=(r,x,y)=>gridAt(r,x,y)!=='#';
// Depth of a rock face below a ledge. Planks hang free and carry no rock.
function faceUnder(r,x,y,max){
 if(isFloor(r,x,y))return 0;
 for(let n=1;n<=max;n++)if(isFloor(r,x,y-n))return gridAt(r,x,y-n)==='-'?0:n;
 return 0
}
// Rows of [position, value], eased in between.
const along=rows=>v=>{
 let i=0;while(i<rows.length-2&&v>rows[i+1][0])i++;
 const [a,p]=rows[i],[b,q]=rows[i+1];return p+(q-p)*ramp((v-a)/(b-a))
};
// Trodden earth instead of tiles. The road wears into the ground around it.
function wornGround(r,x,y,soil,road){
 for(let v=0;v<32;v+=4)for(let u=0;u<32;u+=4){
  const X=x*32+u,Y=y*32+v,g=grain(X/27+3,Y/27)*.55+grain(X/9,Y/8+7)*.45;
  const way=roadShare(r,(X+2)/32,(Y+2)/32)+(g-.5)*.7>.5;
  const c=way?road:soil,k=g>.6?2:g>.39?1:0;box(X,Y,4,4,k===1?c[1]:blend(c[1],c[k],.5))
 }
 for(let i=0;i<9;i++){
  const n=salt(x*9+i,y+61),a=x*32+n%30,b=y*32+(n>>>6)%28;if(roadShare(r,(a+2)/32,(b+2)/32)>.35)continue;
  box(a,b,1,4,soil[2]);box(a+2,b+1,1,3,soil[2]);box(a+1,b+3,1,2,soil[0])
 }
 for(let i=0;i<5;i++){
  const n=salt(x*5+i,y+17),a=x*32+n%28,b=y*32+(n>>>6)%28;
  if(n%3)box(a,b,3,2,road[2]);else{box(a,b+1,5,3,soil[0]);box(a,b,4,2,road[1])}
 }
}
function boulder(x,y,n,rock,snow=0){
 const w=6+n%5,h=5+(n>>>4)%3;
 disk(x+1,y+3,w+2,h-1,'#0d162a70');disk(x,y,w,h,rock[0]);disk(x-1,y-1,w-1,h-1,rock[1]);disk(x-2,y-2,w-3,h-3,rock[2]);
 if(snow>.25)disk(x-1,y-h+2,w-2,2,snowTones2[3]);else box(x-4,y-h+2,4,1,rock[3])
}
function coldPine(x,y,h,c,snow){
 const dark=blend(c,'#0b1428',.35),lit=blend(c,'#8fb8c4',.28);
 if(h>24){disk(x+2,y+1,Math.round(h*.3),4,'#0d162a60');box(x-1,y-5,4,6,'#3a2a38')}
 const rows=h>24?5:3;
 for(let j=rows-1;j>=0;j--){
  const top=y-h+j*h*.17,w=h*(.11+.055*j),b=top+h*.3;
  polygon(dark,x-w,b,x,top,x+w,b);polygon(c,x-w,b,x,top,x+w*.25,b);
  if(snow){polygon(snow,x-w*.95,b-1,x,top,x+w*.4,b-h*.09,x-w*.15,b-h*.07);if(h>24)polygon(blend(snow,c,.35),x+w*.2,b-h*.1,x+1,top+3,x+w*.8,b-2)}
  else if(h>24)polygon(lit,x-w*.8,b-1,x-1,top+3,x-w*.2,b-2)
 }
}
function birchTree(x,y,n,c){
 const h=11+n%6,bark=s.phase?'#ffe6da':'#ffedc6';
 disk(x+1,y+1,12,4,'#0d162a60');box(x-2,y-h-9,5,h+10,'#4a3944');box(x-2,y-h-9,3,h+10,bark);
 for(let i=0;i<4;i++)box(x-2+(n>>>i)%2,y-3-i*4,2,1,'#4a3944');
 for(const [i,j,r,p,v] of [[0,-14,13,9,0],[-5,-18,9,7,1],[6,-17,8,6,1],[1,-23,8,6,1],[-3,-22,7,5,2],[4,-25,5,3,2]])disk(x+i,y+j-h+5,r,p,c[v]);
 for(let i=0;i<6;i++){const a=salt(n+i*5,i+9);box(x-9+a%17,y-h-20+(a>>>6)%12,3,2,c[a%3?2:3])}
}
const snowTones2=['#7f9fbb','#9ebbd0','#c4dae6','#ecf6fb'];

// ---- The gorge of the broken sword ----
const GORGE_W=1312,GORGE_H=1024;
const gorgeCrest=x=>1.15+Math.sin(x*.8)*.22+Math.sin(x*2.1)*.1+1.1*ramp((12-x)/7)+.5*ramp((x-32)/5);
const gorgeLeft=along([[6,16],[17.6,16],[18.3,11.05],[25,11.1],[27,10],[32,8.4]]);
const gorgeRight=along([[6,23],[11,23],[12.2,24.95],[13.7,24.9],[14.2,23],[17.8,23],[18.4,24],[21.5,25],[25,25],[27.5,26],[32,28]]);
const inGorge=(x,y)=>y>=6.9&&x>gorgeLeft(y)&&x<gorgeRight(y);
const gorgeRiver=y=>19.4+Math.sin(y*.36+1)*1.1-Math.max(0,y-18)*.09;
const gorgeWide=y=>1.55+Math.sin(y*.7)*.24+Math.max(0,y-20)*.07;
const FALL_TOP=3.1,FALL_END=9.7,fallLeft=16.4,fallRight=22.6;
// The wood on the west bank is warm, the snow side is cold.
const gorgeTones=x=>{
 const q=Math.round(ramp((x-8)/20)*8)/8,old=s.phase;
 const mix=(a,b)=>a.map((c,i)=>blend(c,b[i],q));
 return old?{
  soil:mix(['#4f7f62','#5f9168','#77a873'],['#6d8c93','#7f9fa2','#98b6b2']),road:mix(['#9c7f68','#b59a78','#d0b88d'],['#8c93a0','#a5abb2','#c4c9c8']),
  rock:mix(['#43506a','#647790','#8a9ca6','#c3cdc0'],['#3c5374','#5d7f9f','#8db0c4','#d9eef2'])
 }:{
  soil:mix(['#4c4640','#5d5446','#73664c'],['#3b4964','#4a5b76','#5f738c']),road:mix(['#7b5b52','#94705c','#b38b69'],['#66697f','#7e8294','#9b9fab']),
  rock:mix(['#32273f','#50405a','#735f70','#ab8d86'],['#26304f','#3f5075','#617a9b','#a5bfd2'])
 }
};
const gorgeWarm=n=>s.phase?['#7b3f61','#b65b78','#ea8fa0','#ffcdc6']:['#5d2f3a','#964437','#cf7436','#f3ad50'];
const gorgePine=x=>s.phase?blend('#2b6158','#2c5876',ramp((x-8)/20)):blend('#2a2c44','#1f3357',ramp((x-8)/20));
const gorgeWater=()=>s.phase?['#2e7f9c','#4fb0c6','#8fdbe2','#f0fffb']:['#38507f','#5b82b1','#93bcd8','#e6f4fb'];

const gorgeLand=()=>stamp('gorgeLand'+s.phase,GORGE_W,GORGE_H,()=>{
 const r=cleft,old=s.phase,water=gorgeWater(),tones=Array.from({length:42},(_,x)=>gorgeTones(x));
 const at=x=>tones[Math.max(0,Math.min(41,Math.floor(x)))];
 seed=3307;
 // Snow nobody walks on lies in a bluer shade than snow on a ledge.
 const offPath=snowTones2.map(c=>blend(c,old?'#5c8cae':'#56749f',.36));
 // High ground, bare in the west and drifted over in the east.
 for(let x=0;x<GORGE_W;x+=4){
  const X=x/32,c=at(X),top=Math.floor(gorgeCrest(X)*8)*4;
  for(let y=top;y<GORGE_H;y+=4){
   const Y=y/32,cell=gridAt(r,x>>5,y>>5);
   // Ledges and the open gorge are painted later. Do not pay for them twice.
   if(cell==='.'||cell==='+'||Y>8&&X>gorgeLeft(Y)+.3&&X<gorgeRight(Y)-.3)continue;
   const g=grain(x/38,y/38)*.6+grain(x/12+5,y/12)*.4,d=drift(X,Y),snow=(snowDepth(r,X,Y)+.05)*1.12-.1-d;
   if(snow>0){const lit=drift(X+.12,Y+.16)-d;box(x,y,4,4,offPath[snow<.05?0:lit>.05?3:lit<-.06?1:2])}
   else{const k=g>.6?2:g>.39?1:0;box(x,y,4,4,blend(c.soil[1],c.soil[k],.6))}
  }
  box(x,top,4,3,old?'#f7f2d0':X<20?'#f0a274':'#d3e2f0')
 }
 // The bottom of the gorge. Everything down there is small and blue.
 const deep=old?['#2f6b71','#3b7d7d','#4c918a']:['#232c4f','#2c385e','#38466d'];
 for(let y=6.9*32&~3;y<GORGE_H;y+=4){
  const Y=y/32,l=gorgeLeft(Y)*32,e=gorgeRight(Y)*32,bank=[1,6].map(v=>(grain(y/14,v)-.5)*22),cx=gorgeRiver(Y)*32,w=gorgeWide(Y)*32;
  for(let x=Math.floor(l/4)*4;x<e;x+=4){
   const d=Math.abs(x-cx)-(w+bank[x<cx?0:1]);
   if(d>7){const g=grain(x/33,y/29)*.6+grain(x/10,y/10+3)*.4;box(x,y,4,4,deep[g>.57?2:g>.4?1:0])}
   else if(d>0)box(x,y,4,4,d>3?deep[0]:blend(water[2],deep[2],.35));
   else{
    const f=grain(x/7,y/38);box(x,y,4,4,water[f>.62?2:f>.4?1:0]);
    if(f>.76)box(x,y,2,4,water[3])
   }
  }
 }
 const small=[];
 for(let i=0;i<900;i++){
  const n=salt(i+7,83),Y=8.6+(n%2200)/100,l=gorgeLeft(Y),e=gorgeRight(Y),X=l+.5+((n>>>11)%1000)/1000*(e-l-1);
  if(Y>31.6||Math.abs(X-gorgeRiver(Y))<gorgeWide(Y)+.35)continue;
  small.push([Y,X,n])
 }
 for(const [Y,X,n] of small.sort((a,b)=>a[0]-b[0])){
  coldPine(Math.round(X*32),Math.round(Y*32),12+n%9,blend(gorgePine(X),deep[2],.45),(n>>>5)%100<(X-12)*8?blend('#d3e6f0',deep[1],.35):null)
 }
 // Side walls of the gorge.
 for(let y=7*32;y<GORGE_H;y+=2){
  const Y=y/32,l=gorgeLeft(Y)*32,e=gorgeRight(Y)*32;
  const a=20+grain(4,y/19)*24,b=20+grain(9,y/17)*24;
  for(let u=0;u<a;u+=2)box(l+u,y,2,2,stoneTone(at(l/32),l+u*2.1,y,24+u*1.9));
  for(let u=0;u<b;u+=2)box(e-u,y,2,2,stoneTone(at(e/32),e-u*2.1,y,6+u*1.7))
 }
 // Cliff under every ledge. Three tiles into the gorge, two elsewhere.
 const lowland=(x,y)=>y>=25&&!inGorge(x+.5,y+.5);
 for(let y=1;y<32;y++)for(let x=0;x<41;x++){
  const wild=inGorge(x+.5,y+.5),low=lowland(x,y),reach=wild?3:2;
  const depth=low&&y<28?y-24:faceUnder(r,x,y,reach);
  if(!depth)continue;
  const endL=!isFloor(r,x-1,y)&&!faceUnder(r,x-1,y,reach),endR=!isFloor(r,x+1,y)&&!faceUnder(r,x+1,y,reach),deepest=low?3:reach,last=depth===deepest||isFloor(r,x,y+1),top=y-depth+1;
  for(let u=0;u<32;u+=2){
   const X=x*32+u,foot=!last||isFloor(r,x,y+1)?32:10+Math.round(grain(X/13,y)*21);
   for(let v=0;v<foot;v+=2)if(!low&&(endL&&u<((depth-1)*32+v)*(.12+grain(1,y+v/11)*.3)||endR&&32-u<((depth-1)*32+v)*(.12+grain(5,y+v/11)*.3)))continue;else box(X,y*32+v,2,2,stoneTone(at(x),X,y*32+v,((y-top)*32+v)*.8))
  }
 }
 // The valley floor beyond the last cliff.
 for(let x=0;x<41;x++)for(let y=27;y<32;y++)if(!inGorge(x+.5,y+.5))for(let i=0;i<3;i++){
  const n=salt(x*4+i,y+5),a=x*32+n%30,b=y*32+10+i*9+(n>>>5)%8;
  if(b<27.7*32||inGorge(a/32-.4,b/32)||inGorge(a/32+.4,b/32))continue;
  if(x<15&&n%3===0){const q=gorgeWarm();disk(a,b,6,5,q[0]);disk(a-1,b-2,5,4,q[1]);disk(a-2,b-4,3,2,q[2])}
  else coldPine(a,b+4,17+n%10,gorgePine(x),x>16?'#b9d2e2':null)
 }
 // Higher ground behind a path turns its face to the viewer.
 for(let y=0;y<25;y++)for(let x=0;x<41;x++){
  if(isFloor(r,x,y)||!isFloor(r,x,y+1)||gridAt(r,x,y+1)==='-'||inGorge(x+.5,y+.6)||faceUnder(r,x,y,2))continue;
  for(let u=0;u<32;u+=2){
   const X=x*32+u,h=20+Math.round(grain(X/17,y+3)*15);
   for(let v=0;v<h;v+=2)box(X,(y+1)*32-h+v,2,2,stoneTone(at(x),X,y*32+v,v*.9));
   const cap=snowDepth(r,x+.5,y+.5)>.28;
   box(X,(y+1)*32-h-2,2,3+salt(X,y)%3,cap?snowTones2[3]:at(x).soil[2]);if(cap)box(X,(y+1)*32-h+1,2,2,snowTones2[1])
  }
 }
 // The white fall. It drops past the plank walk into the pool.
 {
  const c=at(19);
  for(let y=1.1*32;y<FALL_TOP*32;y+=4){
   const q=(y/32-1.1)/(FALL_TOP-1.1),l=(19.2-(.9+q*q*2.4))*32,w=(1.8+q*q*4.6)*32;
   for(let x=l;x<l+w;x+=4){const f=grain(x/8,y/90);box(x,y,4,4,water[f>.66?3:f>.4?2:1])}
  }
  for(let x=16*32;x<23*32;x+=2){
   const X=x/32,edge=X<fallLeft||X>fallRight,begin=(FALL_TOP+Math.abs(X-19.5)*.05)*32;
   if(edge){for(let y=begin;y<7.6*32;y+=2)box(x,y,2,2,stoneTone(c,x,y,(y-begin)*.5));continue}
   const f=grain(x/7,1)*.7+grain(x/3,8)*.3,end=(FALL_END+grain(x/21,3)*.4)*32;
   for(let y=begin;y<end;y+=4){
    const g=f+grain(x/5,y/55)*.35-.17;
    box(x,y,2,4,g>.62?water[3]:g>.45?water[2]:g>.3?water[1]:water[0])
   }
  }
  for(let i=0;i<46;i++){const n=salt(i,39),x=(fallLeft+.1+(n%620)/100)*32,y=(FALL_END+.12+((n>>>10)%80)/100)*32;disk(x,y,6+n%7,2+n%3,water[i%3?2:3])}
  for(let i=0;i<9;i++){const n=salt(i,37),x=(16.2+i*.78)*32;if(n%3)boulder(x,FALL_TOP*32-2+n%5,n,c.rock,.5)}
 }
 // Trees stand only where neither trunk nor crown covers a ledge.
 const trees=[];
 for(let y=1.4;y<25;y+=.74)for(let x=-.2;x<41.3;x+=.82){
  const n=salt(Math.round(x*50)+9,Math.round(y*50)),u=x+(n%50-25)/85,v=y+((n>>>6)%50-25)/105;
  const X=Math.floor(u),Y=Math.floor(v);
  if(v<gorgeCrest(u)+.25||v>24.8||v>1&&v<11&&u>15.4&&u<23.4||inGorge(u-.6,v)||inGorge(u+.6,v)||inGorge(u,v-.5))continue;
  if(![[-.42,0],[.42,0],[-.42,-.6],[.42,-.6],[0,-1],[0,-1.25]].every(([a,b])=>!isFloor(r,Math.floor(u+a),Math.floor(v+b))))continue;
  if(faceUnder(r,X,Y,2)||faceUnder(r,X,Math.floor(v-.8),2)||isFloor(r,X,Y+1)&&v-Y>.1)continue;
  if((n>>>12)%100<16)continue;
  trees.push([v,u,n])
 }
 trees.sort((a,b)=>a[0]-b[0]);
 for(const [v,u,n] of trees){
  const x=Math.round(u*32),y=Math.round(v*32),d=snowDepth(r,u,v),q=(n>>>9)%100;
  if(q<within01((19-u)/12)*88){
   if(n%5<2)birchTree(x,y,n,gorgeWarm());
   else hillTree(x,y,n,{turn:gorgeWarm(),leaf:gorgeWarm()},true)
  }else if(n%7===0)boulder(x,y,n,at(u).rock,d);
  else coldPine(x,y,36+n%13,gorgePine(u),d>.2?old?'#eefaff':'#cfe1ee':null)
 }
 // Ledges the traveller can use.
 for(let y=0;y<31;y++)for(let x=0;x<41;x++){
  const k=gridAt(r,x,y);if(k==='#'||k==='-')continue;
  wornGround(r,x,y,at(x).soil,at(x).road)
 }
 for(let y=0;y<31;y++)for(let x=0;x<41;x++){
  const k=gridAt(r,x,y);if(k==='#'||k==='-')continue;
  const a=x*32,b=y*32,c=at(x),open=(i,j)=>!isFloor(r,x+i,y+j);
  for(const side of [-1,1])if(open(side,0)){
   const drop=inGorge(x+side+.5,y+.5);
   if(!drop&&snowDepth(r,x+.5,y+.5)<.3)for(let i=0;i<8;i++){const n=salt(x*3+side,y*8+i),d=n%7;box(side>0?a+32:a-d,b+i*4,d,4,c.soil[1])}
   if(drop)for(let i=0;i<8;i++){const n=salt(x*3+side,y*8+i),d=2+n%5;box(side>0?a+32-(drop?2:d):a-(drop?d-2:0),b+i*4,drop?d:d,4,drop?c.rock[3]:c.soil[0])}
   if(!drop){const n=salt(x+side*7,y*2),deep=snowDepth(r,x,y)>.42;if(deep)for(let i=0;i<8;i++){const m=salt(x*3+side,y*8+i),d=2+m%4;box(side>0?a+32:a-d,b+i*4,d,4,snowTones2[0])}if(n%5<(deep?4:2))boulder(a+(side>0?33:-1),b+8+n%17,n%5,c.rock,snowDepth(r,x,y))}
  }
  if(open(0,1))for(let i=0;i<8;i++){
   const n=salt(x*8+i,y+3),cap=snowDepth(r,x+.5,y+.9)>.3;
   box(a+i*4,b+29,4,3+n%4,c.rock[3]);box(a+i*4,b+29+3+n%4,4,2,c.rock[0]);if(cap&&grain((a+i*4)/19,y+2)>.34)box(a+i*4,b+27,4,4+n%3,snowTones2[3])
  }
 }
});
// The general's sword, laid across the stream so the last child could cross.
function giantSword(t){
 const x=19*32-camX,y=16*32-camY+81;
 ctx.save();ctx.translate(camX,camY);
 for(let j=0;j<9;j++){
  const a=(t/700+j/9)%1;ctx.globalAlpha=(1-a)*.6;
  disk(x-34+Math.cos(j*2.4)*(6+a*17),y+143+Math.sin(j*2.4)*(3+a*7),4+a*4,2+a*2,'#e8f7ff')
 }
 ctx.globalAlpha=1;
 ctx.translate(x,y);ctx.rotate(.19);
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
function drawGorge(t){
 const water=gorgeWater(),old=s.phase;
 if(camY<3*32){ctx.save();ctx.translate(camX,-158);gorgeSky(t);ctx.restore()}
 ctx.drawImage(gorgeLand(),0,0);
 // The current, faster near the fall.
 for(let j=0;j<64;j++){
  const n=salt(j,45),Y=9.6+((t/2600+(n%997)/997)%1)*22,X=gorgeRiver(Y)+((n>>>8)%100/50-1)*(gorgeWide(Y)-.35);
  if(Y*32<camY-20||Y*32>camY+360)continue;
  ctx.globalAlpha=.75;box(X*32,Y*32,2,7+n%9,water[n%3?2:3])
 }
 ctx.globalAlpha=1;giantSword(t);
 if(camY<11*32)for(let j=0;j<26;j++){
  const n=salt(j,71),a=(t/(1500+n%700)+j*.37)%1;
  ctx.globalAlpha=(1-a)*.34;disk((fallLeft+.2+(n>>>6)%600/100)*32,(FALL_END+.35-a*1.3)*32+n%9,8+a*13,4+a*7,old?'#f2ffff':'#d5e6f3')
 }
 ctx.globalAlpha=1
}
// The curtain falls in front of the plank walk, thin enough to see through.
function whiteFall(t){
 const water=gorgeWater();
 for(let i=0;i<72;i++){
  const n=salt(i,19),x=fallLeft*32+3+(i*47)%Math.round((fallRight-fallLeft)*32-8);
  const span=(FALL_END-FALL_TOP)*32,y=FALL_TOP*32+(t/(4.2+n%3)+n%997)%span;
  ctx.globalAlpha=y>4.7*32&&y<7*32?.5:.85;box(x,y,2,8+n%15,water[n%3?3:2])
 }
 ctx.globalAlpha=.2;box(fallLeft*32,5*32,(fallRight-fallLeft)*32,64,water[3]);ctx.globalAlpha=1
}

// ---- The coast of the whale ----
const COAST_W=992,COAST_H=736,SEA_ROW=12.9;
const shoreRow=x=>SEA_ROW+(grain(x*.9,2)-.5)*.34+.75*ramp((4.6-x)/3)+.6*ramp((x-26.2)/3);
const coastTones=()=>s.phase?{
 soil:['#5b8f6c','#6da077','#86b585'],road:['#c4a77c','#d9c092','#efdcb0'],rock:['#7288a0','#a4b5bd','#d8dfd4','#fffaea'],leaf:['#2f6a58','#4b8f69','#8cc081','#dfeaa0'],
 sea:['#3fa3b8','#3286ad','#2c6b9b','#29568a'],foam:'#f6fffb',bone:['#8d8a95','#cfcdbf','#fff9e6']}:{
 soil:['#4c5650','#5b6757','#717a60'],road:['#9b7462','#b78c6d','#d6ab80'],rock:['#5b4a66','#8f7387','#caa79f','#f6dcc0'],leaf:['#2e3f45','#475c50','#74805a','#c5b16c'],
 sea:['#8a6f97','#665f97','#484f8a','#313f78'],foam:'#ffe6cf',bone:['#75617a','#c9ab9f','#ffeccd']};
function bone(points,w,c){
 for(let pass=0;pass<2;pass++)for(let i=0;i<points.length-2;i+=2){
  const [x,y,X,Y]=points.slice(i,i+4);
  if(!pass)beam(x-1,y-1,X-1,Y-1,'#2b2140',w+3);else{beam(x,y,X,Y,c[1],w);beam(x,y,X,Y,c[2],Math.max(1,w-2))}
 }
}
const coastLand=()=>stamp('coastLand'+s.phase,COAST_W,COAST_H,()=>{
 const r=headland,c=coastTones();seed=1207;
 for(let x=0;x<COAST_W;x+=4){
  const end=(shoreRow(x/32)-.5)*32;
  for(let y=0;y<end;y+=4){
   const g=grain(x/36,y/36)*.6+grain(x/11+5,y/11)*.4;box(x,y,4,4,c.soil[g>.58?2:g>.41?1:0])
  }
 }
 for(let y=6;y<11.9*32;y+=6)for(let x=0;x<COAST_W;x+=4){
  const n=salt(x,y),v=y+n%4,X=x>>5,h=9+n%7,lean=Math.round(Math.sin(x/70+y/50)*3)+2;
  if(isFloor(r,X,v>>5)||isFloor(r,X,v-h-2>>5)||v>(shoreRow(x/32)-1.35)*32||grain(x/46,y/30)<.27)continue;
  const q=grain(x/60+9,y/44);
  box(x,v-3,4,4,c.leaf[0]);box(x+1,v-h,2,h-2,c.leaf[1]);box(x+1+(lean>>1),v-h-2,2,5,c.leaf[2]);if(q>.52&&n%3===0)box(x+lean,v-h-5,2,5,c.leaf[3])
 }
 // Low chalk cliff, down to the water the boats lie on.
 for(let x=0;x<COAST_W;x+=2){
  const col=x>>5,top=isFloor(r,col,11)?12*32:(11.35+grain(x/40,5)*.4)*32,end=shoreRow(x/32)*32;
  for(let y=Math.floor(top/2)*2;y<end;y+=2)box(x,y,2,2,stoneTone(c,x,y,(y-top)*1.25+8));
  const n=salt(x,9);box(x,top-2,2,3+n%4,c.leaf[grain(x/9,1)>.5?1:2])
 }
 for(let i=0;i<34;i++){const n=salt(i,63),x=n%COAST_W,y=(shoreRow(x/32)+.08)*32+(n>>>9)%11;if([8,15,22].some(p=>Math.abs(x/32-p-.5)<.95))continue;boulder(x,y,n,c.rock)}
 // Skull to the west of the road, ribs to the east.
 {
  const b=c.bone,o='#2b2140';
  const mass=(grow,col)=>{
   disk(287,190,41+grow,25+grow,col);disk(256,193,46+grow,20+grow,col);disk(214,198,48+grow,15+grow,col);
   disk(172,203,46+grow,11+grow,col);disk(134,207,36+grow,7+grow,col);disk(104,210,20+grow,4+grow,col)
  };
  disk(214,221,128,7,'#141a3066');
  mass(3,o);mass(0,b[0]);
  disk(284,186,39,21,b[1]);disk(254,189,45,16,b[1]);disk(213,194,47,11,b[1]);disk(171,200,45,8,b[1]);disk(134,205,34,5,b[1]);
  disk(279,178,30,11,b[2]);disk(248,183,38,8,b[2]);disk(208,189,42,6,b[2]);disk(168,196,40,4,b[2]);disk(134,202,28,2,b[2]);
  // Mouth line with teeth, eye hollow, nostril and old cracks.
  for(let x=98;x<262;x+=2){const y=213+(x-98)*.012-Math.max(0,x-226)*.16;box(x,y,2,3,o)}
  for(let i=0;i<15;i++){const x=108+i*10;box(x,212,4,2,b[2]);box(x+1,214,2,4,b[2]);box(x+3,213,1,4,b[0])}
  disk(281,197,12,9,o);disk(283,199,8,6,'#3c3050');box(271,187,18,2,b[2]);
  disk(236,184,9,3,o);disk(237,185,6,2,'#3c3050');
  for(const [x,y,w] of [[300,176,9],[303,181,5],[260,178,7],[196,190,11],[152,198,9]])box(x,y,w,1,b[0]);
  for(let i=0;i<16;i++){const n=salt(i,87);box(250+n%74,206+(n>>>8)%9,3,5,c.leaf[1+n%2])}
  const spine=x=>172+Math.sin((x-620)/90)*6;
  for(let i=0;i<9;i++){
   const x=636+i*35,y=spine(x),h=50-Math.abs(i-3)*3;
   disk(x+12,y+h+1,9,2,'#141a3055');bone([x,y,x+11,y+h*.16,x+17,y+h*.42,x+17,y+h*.7,x+11,y+h],i<7?5:4,b)
  }
  for(let i=0;i<19;i++){const x=618+i*18,y=spine(x);disk(x,y,8,7,o);disk(x,y,6,5,b[1]);disk(x-1,y-2,4,2,b[2]);box(x-2,y-11,4,6,o);box(x-1,y-10,2,5,b[2])}
 }
 for(let y=0;y<12;y++)for(let x=0;x<31;x++){
  const k=gridAt(r,x,y);if(k==='#')continue;
  wornGround(r,x,y,c.soil,c.road)
 }
 const low=(x,y,n)=>{disk(x,y+2,8,4,'#1a203a60');disk(x,y,7+n%3,5,c.leaf[0]);disk(x-1,y-2,6,4,c.leaf[1]);disk(x-2,y-3,3,2,c.leaf[2]);if(n%3===0)box(x-3,y-5,2,2,s.phase?'#ffffff':'#ffd9a0')};
 for(let y=0;y<12;y++)for(let x=0;x<31;x++){
  if(!isFloor(r,x,y)||gridAt(r,x,y)==='-')continue;
  const a=x*32,b=y*32,open=(i,j)=>!isFloor(r,x+i,y+j);
  const blades=(u,v,n)=>{const h=8+n%7;box(u,v-2,4,4,c.leaf[0]);box(u+1,v-h,2,h,c.leaf[1]);box(u+2,v-h-2,2,4,c.leaf[2]);if(n%5===0)box(u+3,v-h-5,2,4,c.leaf[3])};
  if(open(0,-1)){for(let i=0;i<8;i++)blades(a+i*4,b+salt(x*8+i,y)%4,salt(x*8+i,y+31));const n=salt(x,y+33);if(n%4===0)boulder(a+6+n%19,b-1,n,c.rock);else if(n%4===1)low(a+6+n%19,b-1,n)}
  for(const side of [-1,1])if(open(side,0)){for(let i=0;i<5;i++)blades(a+(side>0?30:-2)+salt(i,y)%4,b+8+i*6,salt(x*5+i,y+side));const n=salt(x+side*9,y*2);if(n%5===0)boulder(a+(side>0?34:-2),b+18,n,c.rock)}
 }
 for(let i=0;i<26;i++){
  const n=salt(i+2,97),x=n%COAST_W,y=20+(n>>>10)%340,X=x/32,Y=y/32;
  if(Y>10.9||X>1.8&&X<11.5&&Y>4&&Y<7.4||X>18.6&&Y>4&&Y<8.2||[[0,0],[.5,0],[-.5,0],[0,-1],[0,-1.4],[0,.4]].some(([a,b])=>isFloor(r,Math.floor(X+a),Math.floor(Y+b))))continue;
  if(n%4===0)boulder(x,y,n,c.rock);else low(x,y,n)
 }
});
const coastSea=()=>stamp('coastSea'+s.phase,COAST_W,COAST_H,()=>{
 const c=coastTones(),shade=[0,1,2].map(i=>[0,1,2,3,4,5].map(j=>blend(c.sea[i],c.sea[i+1],j/5)));
 for(let y=12*32;y<COAST_H;y+=4)for(let x=0;x<COAST_W;x+=4){
  const far=y/32-shoreRow(x/32),q=far*.62+(grain(x/60,y/17)-.5)*1.05,i=Math.max(0,Math.min(2,Math.floor(q))),f=within01(q-i);
  box(x,y,4,4,q<=0?c.sea[0]:shade[i][Math.round(f*5)])
 }
});
function drawCoast(t){
 const c=coastTones(),old=s.phase;
 ctx.drawImage(coastSea(),0,0);
 box(camX,COAST_H,544,200,c.sea[3]);
 // Light on the water runs from the arch toward the middle pier.
 for(let j=0;j<34;j++){
  const y=13.5*32+j*7,w=7+j*.8+Math.sin(t/390+j*1.9)*7;
  ctx.globalAlpha=.22+.3*Math.abs(Math.sin(t/610+j));
  box(15.5*32-w+Math.sin(j*3.1+t/900)*5,y,w*2,2,old?'#ffffff':'#ffd58f')
 }
 for(let i=0;i<80;i++){
  const n=salt(i,53),x=(n%COAST_W+t/(60+i%4*19))%COAST_W,y=(13.4+((n>>>10)%900)/100)*32;
  ctx.globalAlpha=.22+.3*Math.sin(t/520+i)**2;box(x,y,5+n%13,1,c.foam)
 }
 ctx.globalAlpha=1;
 for(const {style,moor} of landfalls){
  const x=moor*32+16,y=16*32+22;
  ctx.globalAlpha=.32;disk(x,y+6,43,7,'#1c2450');ctx.globalAlpha=1;
  islandShape(style,x,y,t);
  for(let j=0;j<7;j++)box(x-22+Math.sin(j*5+t/540)*5+j*2,y+4+j*3,40-j*5,1,style==='archSea'?'#ffeba380':'#23295a70')
 }
 const air=ctx.createLinearGradient(0,14.5*32,0,20*32);
 air.addColorStop(0,old?'#d9f1f300':'#ffb68a00');air.addColorStop(1,old?'#d9f1f34a':'#ffb68a42');box(camX,14.5*32,544,300,air);
 ctx.drawImage(coastLand(),0,0);
 // Two lines of surf breathe against the chalk.
 for(let x=0;x<COAST_W;x+=4){
  const y=shoreRow(x/32)*32,a=Math.sin(t/760+x/47)*2.4;
  box(x,y-1+a,4,2,c.foam);
  if(grain(x/11,Math.floor(t/900)%7)>.45){ctx.globalAlpha=.5;box(x,y+6+a*1.8,4,1,c.foam);ctx.globalAlpha=1}
 }
 for(let j=0;j<4;j++){
  const a=camX+(t/86+37*j+j*150)%620-31,b=14.2*32+j*21+Math.sin(t/1512+j)*9;
  for(const d of [-1,1]){beam(a,b+13,a+4*d,b+12,'#1c245055');beam(a,b,a+6*d,b-2+3*Math.sin(t/211+j),'#fff4e4',2)}
 }
}
