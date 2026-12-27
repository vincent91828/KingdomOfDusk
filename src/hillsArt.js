// V19.5. The windmill hills are one piece of ground. Cells that cannot be
// walked used to show open sky, so every path hung in the air above a side
// view of the valley. They are now wheat, woods, rock and a ravine, and the
// valley is seen from above. Collision and objects are untouched.
const HILL_W=1440,HILL_H=640;
const hillFloor=(x,y)=>{const k=gridAt(downs,x,y);return k!=='#'};
// The ridge line, in tiles. Only the sky above it is open.
const hillCrest=x=>5.5-2.5*ramp((x-17)/6)+2.2*ramp((x-38)/4)+Math.sin(x*1.7)*.12+Math.sin(x*.63+1)*.16;
const inRavine=(x,y)=>x>=24&&x<26&&y>=11;
const inWheat=(x,y)=>x<21&&y>hillCrest(x)+1.15+Math.sin(x*.9)*.2;
const hillRim=x=>15+(inRavine(Math.floor(x),14)?.5:0);
// Rock under the south edge of a floor. A full escarpment faces the valley.
function rockBelow(x,y){
 if(hillFloor(x,y))return 0;
 for(let n=1;n<=2;n++)if(hillFloor(x,y-n)&&gridAt(downs,x,y-n)!=='H')return n;
 return 0
}
const hillTones=()=>s.phase?
 {soil:['#35705a','#3f7d60','#4b8b67'],wheat:['#6d7f3c','#a89a45','#d6bf5c','#f6e491'],leaf:['#1f5450','#2f7560','#4c9a6a','#93cf82'],turn:['#7b3f61','#b65b78','#ea8fa0','#ffcdc6'],
  rock:['#3b4a5e','#596a78','#7d8c8e','#b1b8a6'],lip:'#8cc56f',fence:['#6b4a48','#d3a070'],stream:['#4fa9bd','#8fdce0','#eafffa']}:
 {soil:['#24483f','#2c5446','#37624c'],wheat:['#6b4a34','#a86f3a','#d99a48','#ffd27a'],leaf:['#173a3f','#22504a','#37695a','#5f8f63'],turn:['#5d2f3a','#964437','#cf7436','#f3ad50'],
  rock:['#2f2738','#4a3a48','#6b5254','#a07c69'],lip:'#8d9a4c',fence:['#4a2c35','#b77a50'],stream:['#4a6f92','#7fa9c2','#ffd9b0']};

function hillTree(x,y,n,c,autumn){
 const q=autumn?c.turn:c.leaf,h=n%5;
 disk(x,y+1,13,5,'#0d1c2c70');box(x-2,y-9,5,11,'#3a2734');box(x-2,y-9,2,10,'#6e4a41');
 for(const [i,j,r,p,v] of [[0,-14,14,11,0],[-6,-17,9,8,1],[6,-18,9,8,1],[0,-23,9,7,1],[-4,-21,8,6,2],[3,-26,6,4,2]])disk(x+i,y+j-h,r,p,q[v]);
 for(let i=0;i<9;i++){const a=salt(n+i*7,i+3);box(x-11+a%20,y-29-h+(a>>>6)%17,3,2,q[a%3?2:3])}
}
// Stones of uneven size, warped so that no course runs straight. Broad
// buttresses catch the light on their left and fall into shade on the right.
const courses=Array.from({length:140},(_,i)=>[salt(i,71)%31,27+salt(i,19)%14]);
const buttress=Float32Array.from({length:1600},(_,X)=>grain(X/34,2)-grain((X+9)/34,2));
function stoneTone(c,X,Y,below){
 const wx=X+grain(X/26,Y/22)*30,wy=Y+grain(X/31+7,Y/40)*26;
 const row=Math.floor(wy/13),[off,wide]=courses[row],col=Math.floor((wx+off)/wide);
 const u=wx+off-col*wide,v=wy-row*13;
 if(v<1.6||u<1.8)return c.rock[0];
 const n=salt(col+40,row+9)%100,swell=buttress[Math.max(0,Math.round(X))]||0;
 let tone=1.25+swell*3.4+(n-50)/120-below/70;
 if(v<4||u<4)tone+=.75;if(v>10.5)tone-=.5;
 if(below<7)tone-=.9;
 return c.rock[Math.max(0,Math.min(3,Math.round(tone)))]
}
// Every map period is painted once at full size.
const hillLand=()=>stamp('hillLand'+s.phase,HILL_W,HILL_H,()=>{
 const c=hillTones();seed=4417;
 // Bare ground, from the ridge down to the foot of the cliff.
 for(let x=0;x<HILL_W;x+=4){
  const top=hillCrest(x/32)*32,end=hillRim(x/32)*32;
  for(let y=Math.floor(top/4)*4;y<end;y+=4){
   const g=grain(x/40,y/40)*.6+grain(x/13+5,y/13)*.4;
   box(x,y,4,4,c.soil[g>.58?2:g>.4?1:0])
  }
  box(x,Math.floor(top/4)*4,4,3,s.phase?'#cfe79a':'#ffc07c')
 }
 for(let i=0;i<2600;i++){
  const n=salt(i+11,7),x=n%HILL_W,y=(n>>>11)%(15*32);if(y<hillCrest(x/32)*32+6)continue;
  box(x,y,1,3,c.leaf[2]);box(x+2,y+1,1,2,c.leaf[1]);if(n%23===0)box(x,y-1,2,2,'#ffe9a8')
 }
 // Wheat behind the mill, in rows that follow the slope.
 for(let y=150;y<15*32;y+=7)for(let x=0;x<21*32+14;x+=4){
  const v=y+Math.sin(x/88)*9+Math.sin(x/31)*2,cx=x/32,cy=v/32,ix=Math.floor(cx),iy=Math.floor(cy);
  if(!inWheat(cx,cy)||hillFloor(ix,iy)||hillFloor(ix,Math.floor((v-12)/32))||rockBelow(ix,iy))continue;
  // A cart track, and a bare ring where the sails pass.
  if(Math.abs(cx-13.5)<2.1&&cy>8.2)continue;
  const n=salt(x,y),h=8+n%6,lean=Math.round(Math.sin(x/60+y/40)*2);
  box(x,v-2,4,5,c.wheat[0]);box(x+1,v-h,2,h,c.wheat[1]);
  box(x+lean,v-h-3,3,5,c.wheat[n%4===0?3:2]);if(n%7===0)box(x+lean,v-h-4,2,2,c.wheat[3])
 }
 // Rock. Every cell under a floor is one connected face of weathered stone.
 for(let y=6;y<18;y++)for(let x=0;x<45;x++){
  const main=y>=15&&y<17&&!inRavine(x,y),depth=main?y-14:rockBelow(x,y);
  if(!depth||inRavine(x,y))continue;
  const top=y-depth+1,last=depth===2||hillFloor(x,y+1);
  for(let u=0;u<32;u+=2){
   const X=x*32+u,foot=!last||hillFloor(x,y+1)?32:18+Math.round(grain(X/15,y)*13);
   for(let v=0;v<foot;v+=2)box(X,y*32+v,2,2,stoneTone(c,X,y*32+v,(y-top)*32+v))
  }
 }
 // The foot of the cliff disappears into trees.
 for(let i=0;i<78;i++){
  const n=salt(i+3,61),x=i*19-10+n%11,group=grain(i/3.1,4);
  if(x>24*32-16&&x<26*32+14)continue;
  if(group<.44){
   if(n%3){const a=16*32+22+(n>>>6)%9;disk(x,a+3,8,3,'#0d1c2c60');disk(x,a,6+n%4,4,c.rock[1]);disk(x-1,a-1,4+n%3,2,c.rock[2])}
   continue
  }
  hillTree(x,16*32+27+Math.round(group*16)+(n>>>5)%6,n,c,(n>>>9)%100<within01((x/32-20)/22)*70)
 }
 // The ravine splits the two terraces, and a thin fall feeds the river.
 {
  const x0=24*32,b0=10*32;
  for(let y=b0;y<17*32;y+=4){
   const v=(y-b0)/4,w=9+Math.round(grain(3,v/7)*9),e=9+Math.round(grain(9,v/6)*9);
   box(x0,y,64,4,'#191a30');
   box(x0,y,w,4,c.rock[v%9<4?0:1]);box(x0+w-3,y,3,4,c.rock[2]);
   box(x0+64-e,y,e,4,c.rock[v%8<3?0:1]);box(x0+64-e,y,2,4,c.rock[0]);
   box(x0+24,y,18,4,c.stream[0]);box(x0+26+v*5%9,y,4,4,c.stream[1]);if(v%3===0)box(x0+29+v*7%9,y,2,3,c.stream[2])
  }
  for(let i=0;i<11;i++){const n=salt(i,91);disk(x0+22+n%22,12*32-6+(n>>>5)%13,3+n%4,2,c.stream[i%2+1])}
 }
 // Boulders gather where the fall leaves the hill.
 for(let i=0;i<16;i++){const n=salt(i+4,33),x=24*32-8+i*5+n%6,y=17*32-5+(n>>>4)%12;if(Math.abs(x-801)<11)continue;disk(x,y+3,8,4,'#17162a90');disk(x,y,6+n%4,5,c.rock[1]);disk(x-1,y-2,4+n%3,3,c.rock[2]);if(n%3===0)box(x-3,y-4,4,1,c.rock[3])}
 for(let i=0;i<14;i++){const n=salt(i,57);disk(801-9+n%19,17*32-2+(n>>>5)%9,4,2,c.stream[1+i%2])}
 // Woods fill the rest. Crowns may only cover ground nobody walks on.
 const crowns=[];
 for(let y=3;y<15;y+=.72)for(let x=-.3;x<45.5;x+=.78){
  const n=salt(Math.round(x*50),Math.round(y*50)),u=x+(n%50-25)/90,v=y+((n>>>6)%50-25)/110;
  if(v<hillCrest(u)+.3||v>14.9)continue;
  const clear=(a,b)=>!hillFloor(Math.floor(a),Math.floor(b));
  if(![[-.42,0],[.42,0],[-.45,-.55],[.45,-.55],[0,-1],[0,.12]].every(([a,b])=>clear(u+a,v+b)))continue;
  if(rockBelow(Math.floor(u),Math.floor(v))||inRavine(Math.floor(u+.45),v)||inRavine(Math.floor(u-.45),v))continue;
  if(inWheat(u,v-.1)&&!(u<1.4&&v>9||n%41===0&&Math.abs(u-13.5)>3.2))continue;
  if(rockBelow(Math.floor(u),Math.floor(v-.75)))continue;
  crowns.push([v,u,n])
 }
 crowns.sort((a,b)=>a[0]-b[0]);
 for(const [v,u,n] of crowns){
  const autumn=(n>>>9)%100<within01((u-22)/17)*78+4;
  if(!autumn&&n%6===0){
   const x=Math.round(u*32),y=Math.round(v*32);
   disk(x,y+1,9,4,'#0d1c2c70');alpinePine(x,y,38+n%9,c.leaf[0],c.leaf[2])
  }else hillTree(Math.round(u*32),Math.round(v*32),n,c,autumn)
 }
 // Ground the traveller can use, with worn instead of ruled edges.
 for(let y=0;y<24;y++)for(let x=0;x<45;x++){
  const k=gridAt(downs,x,y);if(k==='#')continue;
  ctx.drawImage(floorTile('lawn',themes[1],1,salt(x,y)%7),x*32,y*32)
 }
 const roadish=(x,y)=>gridAt(downs,x,y)==='+'||things.get(idAt(downs.id,x,y))?.trailDoor;
 for(let y=0;y<24;y++)for(let x=0;x<45;x++){
  if(!roadish(x,y))continue;
  const tile=floorTile('road',themes[1],1,salt(x,y)%7),a=x*32,b=y*32;
  ctx.drawImage(tile,a,b);
  for(const [dx,dy] of Object.values(dirs)){
   if(roadish(x+dx,y+dy))continue;
   for(let i=0;i<8;i++){
    const n=salt(x*8+i+dx*3,y*8+i+dy*5),d=1+n%5,col=pick(['#32675b','#4b8263','#285553']);
    if(dx)box(a+(dx>0?32-d:0),b+i*4,d,4,col);else box(a+i*4,b+(dy>0?32-d:0),4,d,col)
   }
  }
 }
 // Borders. Fence against the wheat, shrubs against the wood, grass over rock.
 for(let y=0;y<24;y++)for(let x=0;x<45;x++){
  if(!hillFloor(x,y)||gridAt(downs,x,y)==='H')continue;
  const a=x*32,b=y*32,open=(i,j)=>gridAt(downs,x+i,y+j)==='#';
  const shrub=(u,v,n)=>{const warm=(n>>>7)%100<within01((x-24)/14)*70,q=warm?c.turn:c.leaf;disk(u,v,6+n%3,5,q[0]);disk(u-1,v-2,5+n%3,4,q[1]);disk(u-2,v-4,3,2,q[2]);if(n%3===0)box(u-3,v-5,2,1,q[3])};
  if(open(0,-1)){
   if(inWheat(x+.5,y-.5)){
    box(a,b-9,32,2,c.fence[1]);box(a,b-7,32,1,c.fence[0]);box(a,b-3,32,2,c.fence[1]);box(a,b-1,32,1,c.fence[0]);
    for(const i of [4,20]){box(a+i,b-13,4,16,c.fence[0]);box(a+i,b-13,3,15,c.fence[1])}
   }else for(let i=0;i<4;i++){const n=salt(x*4+i,y+31);if(n%5)shrub(a+3+i*8+(n>>>3)%4,b-1+n%5,n)}
  }
  for(const side of [-1,1])if(open(side,0)&&!inRavine(x+side,y))for(let i=0;i<4;i++){const n=salt(x+side*9,y*4+i);if(n%5)shrub(a+(side>0?32:0)-2+n%5,b+6+i*8+(n>>>4)%4,n)}
  for(const side of [-1,1])if(open(side,0)&&inRavine(x+side,y))for(let i=0;i<8;i++){
   const n=salt(x+side,y*8+i),d=2+n%6;box(side>0?a+32:a-d,b+i*4,d,4,grain(x,y*1.9+i*.23)>.5?c.lip:c.soil[2])
  }
  if(open(0,1))for(let i=0;i<8;i++){
   const n=salt(x*8+i,y+3),d=4+n%8;
   const g=grain(x*1.7+i*.21,y);
   box(a+i*4,b+30,4,d,g>.5?c.soil[2]:c.leaf[1]);box(a+i*4,b+30,4,2,g>.42?c.lip:c.soil[2]);
   if(n%3===0)box(a+i*4+1,b+30+d,2,3+n%6,c.leaf[1])
  }
 }
 // Where no path meets the edge, the wood runs right up to it.
 for(let x=0;x<45;x++)if(!hillFloor(x,14)&&!inRavine(x,14))for(let i=0;i<4;i++){
  const n=salt(x*4+i,77);{const g=grain(x*1.7+i*.42,14);box(x*32+i*8,15*32-3,8,6+n%7,g>.5?c.soil[2]:c.leaf[1]);box(x*32+i*8,15*32-3,8,2,g>.42?c.lip:c.soil[2])}
 }
});
// Dusk Creek from above, small enough to fit in a pocket.
const hillValley=()=>stamp('hillValley'+s.phase,HILL_W,330,()=>{
 const old=s.phase;seed=991;
 const far=old?['#4f8f6d','#5d9c70','#72ab77']:['#5a4a55','#6a5558','#7d6059'];
 for(let y=0;y<330;y+=4)for(let x=0;x<HILL_W;x+=4){
  const g=grain(x/70,y/44)*.7+grain(x/17,y/14)*.3;box(x,y,4,4,far[g>.57?2:g>.4?1:0])
 }
 const river=y=>822+Math.sin(y/33)*26+Math.sin(y/17)*5-y*.3;
 // Fields, each ploughed in its own direction.
 const crops=old?['#a9b45a','#d3c364','#7fb068','#c79a78']:['#a8693f','#c98a48','#6d5f4c','#8d4c49'];
 for(let i=0;i<34;i++){
  const n=salt(i+5,43),x=(i*131+n%60)%1500-40,y=8+(n>>>5)%230,w=58+(n>>>9)%58,h=26+(n>>>13)%24;
  if(Math.abs(x+w/2-river(y+h/2))<w/2+30)continue;
  const col=crops[n%4],line=blend(col,old?'#365f4a':'#38283c',.32);
  polygon(line,x-2,y-2,x+w+3,y+3,x+w-2,y+h+3,x-6,y+h-1);polygon(col,x,y,x+w,y+4,x+w-5,y+h,x-4,y+h-4);
  for(let j=5;j<h-4;j+=5)box(x-2,y+j+2,w-4,1,line)
 }
 const water=old?['#3d8fae','#63c1d2','#d9fbf5']:['#7b5a78','#c98279','#ffd29a'];
 for(let y=0;y<330;y+=2){
  const x=river(y),w=9+y*.04;
  box(x-w-2,y,w*2+4,2,old?'#3f7a5e':'#46394c');box(x-w,y,w*2,2,water[0]);box(x-w+3,y,w,2,water[1]);
  if(y%6===0)box(x-w+4+salt(y,3)%w,y,6,1,water[2])
 }
 // The lane from the hills, over the bridge, to the square.
 const lane=old?'#dcc38f':'#d59a6b';
 for(let j=0;j<700;j++){const u=j/700,x=130+u*1100,y=74+Math.sin(u*5)*13+u*10;box(x,y,3,3,lane)}
 for(let j=0;j<150;j++)if(j<78)box(560+Math.sin(j/17)*9,j,3,2,lane);
 box(river(74)-19,70,38,9,'#4a2f3a');box(river(74)-18,71,36,5,old?'#e0b27c':'#bd7c55');
 const roof=(x,y,w,n)=>{
  box(x-w+2,y+5,w*2+3,5,'#1c213466');box(x-w,y,w*2,7,old?'#fff0cd':'#d99368');box(x+1,y,w-1,7,old?'#d9bda0':'#7c4a57');
  polygon(old?'#a4485a':'#6d3247',x-w-2,y+1,x-w+3,y-7,x+w-2,y-7,x+w+2,y+1);box(x-w+3,y-7,w*2-5,1,old?'#ffb48e':'#f0a066');
  box(x-w+2+n%3,y+2,2,3,old?'#6d5a68':'#ffe79a')
 };
 const homes=[];
 for(let i=0;i<46;i++){
  const n=salt(i+2,58),spread=i<32?[600,330]:[180,1100];
  const x=spread[0]+(n%1000)/1000*spread[1],y=26+(n>>>10)%92;
  if(Math.abs(x-river(y))<30||homes.some(([a,b])=>Math.abs(a-x)<21&&Math.abs(b-y)<15))continue;
  homes.push([x,y,7+n%4,n])
 }
 for(const [x,y,w,n] of homes.sort((a,b)=>a[1]-b[1]))roof(x,y,w,n);
 // The inn, with new tiles where the roof was mended.
 roof(676,66,14,4);box(680,60,6,4,old?'#e07b6a':'#c65a4c');box(667,51,4,9,'#4b2f3c');
 for(let i=0;i<150;i++){
  const n=salt(i+8,17),x=(i*97+n%70)%HILL_W,y=30+(n>>>6)%290;
  if(Math.abs(x-river(y))<16||homes.some(([a,b])=>Math.abs(a-x)<16&&Math.abs(b-y)<13))continue;
  const g=old?['#2f6d57','#4d9164']:n%3?['#38354a','#514757']:['#7c3f3f','#b4603f'];
  disk(x,y+3,6,2,'#1c213455');disk(x,y,5,4,g[0]);disk(x-1,y-2,4,3,g[1])
 }
});
function hillSmoke(x,y,t){
 for(let j=0;j<6;j++){
  const u=(t/4300+j/6)%1;
  ctx.globalAlpha=(1-u)*.5;disk(x+u*17+Math.sin(u*8)*3,y-u*32,2+Math.floor(u*4),2+j%2,s.phase?'#ffffff':'#ffe3c4')
 }
 ctx.globalAlpha=1
}
function drawHills(t){
 const old=s.phase;
 // Above the ridge. The horizon belongs behind the hill, never under it.
 if(camY<6*32){
  ctx.save();ctx.translate(camX,camY);
  const sky=-camY;
  const g=ctx.createLinearGradient(0,sky,0,sky+210);
  for(const [q,c] of old?[[0,'#2d5d9a'],[.6,'#8fd0e6'],[1,'#f5e5b4']]:[[0,'#4d3164'],[.55,'#d97f72'],[1,'#ffe092']])g.addColorStop(q,c);
  box(0,Math.min(0,sky),544,240,g);
  const sun=300-camX*.2;glow(sun,sky+140,96,'#ffc06e',.6);disk(sun,sky+140,21,21,'#fff0c2');
  for(let j=0;j<4;j++)highCloud((j*213+900+t/215-camX*.12)%840-180,sky+44+j%3*24,j%3,old,true);
  for(let n=0;n<2;n++){
   const step=[74,56][n],col=old?['#8fb6c6','#5b8f9f'][n]:['#b5727a','#7d566f'][n];
   for(let j=-1;j<22;j++){
    const x=j*step-Math.round(camX*[.1,.2][n]),y=sky+128+n*18-salt(j+19,15+n)%34;
    if(x>620||x<-80)continue;
    polygon(col,x-step,y+90,x,y,x+step,y+90);
    if(!n)polygon(old?'#e2fcff':'#ffd2a4',x-13,y+16,x,y,x+12,y+15,x+4,y+10,x-4,y+17)
   }
  }
  ctx.restore()
 }
 if(camY>5*32){
  // The valley lies far below and slides a little slower than the cliff.
  const x=Math.round(camX*.1),y=16*32+4+Math.round((camY-10*32)*.14);
  ctx.drawImage(hillValley(),x-72,y);
  hillSmoke(x-72+669,y+49,t);for(const [a,b] of [[742,60],[881,84],[352,72],[1010,58]])hillSmoke(x-72+a,y+b,t+a*31);
  const mist=ctx.createLinearGradient(0,y,0,y+190);
  mist.addColorStop(0,old?'#d8eef08a':'#eba98a80');mist.addColorStop(.55,old?'#cfeaf020':'#e09a8024');mist.addColorStop(1,old?'#cfeaf018':'#c97c7a18');
  box(camX,y,544,240,mist);
  for(let j=0;j<3;j++){ctx.globalAlpha=.3;highCloud(camX+(j*327+900+t/170-camX*.3)%1100-185,18*32+14+j%3*27,j%3,old,true)}
  ctx.globalAlpha=1
 }
 ctx.drawImage(hillLand(),0,0);
 // Moving water, and dust where it lands.
 for(let j=0;j<14;j++){
  const u=(t/900+j/14)%1,y=10*32+u*238;
  box(24*32+26+j*5%13,y,2,7,hillTones().stream[j%3?1:2]+'c0')
 }
 // A breath of wind walks across the wheat.
 const q=(t/5200)%1.5;
 for(let j=0;j<46;j++){
  const n=salt(j,29),y=hillCrest(4)*32+44+n%150,x=q*760-70+(n>>>8)%70-(y-190)*.25,ix=Math.floor(x/32),iy=Math.floor(y/32);
  if(x<0||x>20*32||!inWheat(x/32,y/32)||hillFloor(ix,iy)||hillFloor(ix,iy-1)||Math.abs(x/32-13.5)<2.4)continue;
  box(x,y,7,1,hillTones().wheat[3]+'b8')
 }
}
