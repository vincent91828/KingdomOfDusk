// V19.3. One climate runs across the northern maps. Every map asks the same
// two questions, how much snow and how many leaves lie at this point, so the
// ground on both sides of a doorway agrees. Nothing here changes collision.
const CELL=2;
const hexRGB=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const blended=new Map();
const blend=(a,b,q)=>{
 const tag=a+b+q;let c=blended.get(tag);if(c)return c;
 const u=hexRGB(a),v=hexRGB(b);c='#'+u.map((n,i)=>Math.round(n+(v[i]-n)*q).toString(16).padStart(2,'0')).join('');
 if(blended.size>4000)blended.clear();blended.set(tag,c);return c
};
const grainTable=Float32Array.from({length:4096},(_,i)=>(salt(i%64*7+3,(i>>6)*13+5)>>>7)%1000/1000);
function grain(x,y){
 const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;
 const at=(i,j)=>grainTable[(i&63)+((j&63)<<6)];
 const p=u*u*(3-2*u),q=v*v*(3-2*v);
 const top=at(a,b)*(1-p)+at(a+1,b)*p,low=at(a,b+1)*(1-p)+at(a+1,b+1)*p;
 return top*(1-q)+low*q
}
const peak=(x,y)=>grain(x*.31+7,y*.37)*.64+grain(x*.95,y*1.1+3)*.36;
const drift=(x,y)=>grain(x*.62,y*.7)*.62+grain(x*1.9+9,y*2.1+4)*.38;
// Coordinates are in tiles and may be fractional.
function snowDepth(r,x,y){
 const thaw=s.phase?.72:1;
 if(r===ridge)return .69*(s.phase?.86:1);
 if(r===highPass)return .33*thaw;
 if(r===land)return y>41?0:within01(1.02-Math.hypot((x-64)*.8,y-31.5)/8.5)*thaw;
 if(r===birches)return within01((x-25)/8)*within01((17-y)/11)*.46*thaw;
 // The gorge is crossed west to east, by way of the falls in the north.
 if(r===cleft)return within01(.34+(x-7)/40+(y<7?.07:0)+within01((x-21)/4)*within01((y-14)/6)*.2)*thaw;
 return 0
}
function leafDepth(r,x,y){
 if(r===downs)return within01((x-24)/14)*.62;
 if(r===birches)return .5;
 if(r===cleft)return within01((17-x)/8)*within01((y-5)/8)*.5;
 return 0
}
const seasonal=r=>r===ridge||r===highPass||r===land||r===birches||r===cleft||r===downs;
const wallish=k=>k==='#'||k==='w'||k==='H';
const gridAt=(r,x,y)=>r.grid[y]?.[x]??'#';
// Castle masonry only stands where there is a floor to defend. Behind it is
// the mountain itself.
function mountainside(r,x,y){
 if(r!==ridge||gridAt(r,x,y)!=='#')return false;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(gridAt(r,x+i,y+j)!=='#')return false;
 return true
}
// How much of this point belongs to a trodden road, eased across tile edges.
function roadShare(r,X,Y){
 const x=Math.floor(X-.5),y=Math.floor(Y-.5),p=X-.5-x,q=Y-.5-y,on=(i,j)=>+(gridAt(r,i,j)==='+');
 return (on(x,y)*(1-p)+on(x+1,y)*p)*(1-q)+(on(x,y+1)*(1-p)+on(x+1,y+1)*p)*q
}
const wallShade=['#5d7d9c','#7698b4'].map(hexRGB);
const snowTones=['#7f9fbb','#9ebbd0','#bed5e3','#e2eff6'].map(hexRGB);
const cragTones=['#22314f','#31456a','#4b6489','#7d9ab7','#b9cede'].map(hexRGB);
const leafTones=s=>s?['#e77e93','#ffc0bc','#984564']:['#ce742b','#e3a53c','#8d4937'];
const seasonEdge=r=>r===ridge?6:0;
// A quarter-size pixel layer per map and period, painted once.
function seasonLayer(r){
 const m=seasonEdge(r),n=32/CELL,W=(r.w+2*m)*n,H=(r.h+2*m)*n;
 return stamp('season'+r.id+'_'+s.phase,W,H,()=>{
  const img=ctx.createImageData(W,H),px=img.data,leaves=leafTones(s.phase).map(hexRGB);
  const set=(i,c,a=255)=>{px[i]=c[0];px[i+1]=c[1];px[i+2]=c[2];px[i+3]=a};
  for(let y=-m;y<r.h+m;y++)for(let x=-m;x<r.w+m;x++){
   const k=gridAt(r,x,y),crag=mountainside(r,x,y);
   const wall=r===ridge&&!crag&&wallish(k);
   const floor=k==='.'||k==='+',deck=k==='-',water=r===ridge&&watery(k);
   if(!crag&&!wall&&!floor&&!deck&&!water)continue;
   const base=snowDepth(r,x+.5,y+.5),litter=leafDepth(r,x+.5,y+.5);
   if(!crag&&!base&&!litter)continue;
   // The gorge has open edges. Only built walls gather drifts and cast shade.
   const walled=r!==cleft,north=walled&&wallish(gridAt(r,x,y-1)),south=walled&&wallish(gridAt(r,x,y+1)),west=walled&&wallish(gridAt(r,x-1,y)),east=walled&&wallish(gridAt(r,x+1,y));
   const face=wall&&!south; // brick front, seen from the courtyard below
   let paved=false;if(floor)for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)paved||=gridAt(r,x+p,y+q)==='+';
   const fire=things.get(idAt(r.id,x,y))?.k==='camp';
   if(crag){
    // The mountain is broad. Four pixels at a time are plenty, and keep the
    // first visit short on a phone.
    for(let v=0;v<n;v+=2)for(let u=0;u<n;u+=2){
     const X=x+(u+1)/n,Y=y+(v+1)/n;
     const h=peak(X,Y),slope=(h-peak(X-.16,Y-.2))*7+(h-.5)*.35;
     const c=cragTones[slope>.27?4:slope>.1?3:slope>-.08?2:slope>-.26?1:0];
     const i=((y+m)*n+v)*W*4+((x+m)*n+u)*4;
     set(i,c);set(i+4,c);set(i+W*4,c);set(i+W*4+4,c)
    }
    continue
   }
   for(let v=0;v<n;v++)for(let u=0;u<n;u++){
    const X=x+(u+.5)/n,Y=y+(v+.5)/n,i=((y+m)*n+v)*W*4+((x+m)*n+u)*4;
    const g=drift(X,Y);
    let d=water||deck||wall?base*.38:(r===ridge?base:snowDepth(r,X,Y))*(paved?1-.5*roadShare(r,X,Y):1);
    if(floor){
     // Drifts pile up along the walls.
     if(north&&v<6)d+=(1-v/6)*.55*base;if(south&&n-v<7)d+=(1-(n-1-v)/6)*.38*base;
     if(west&&u<6)d+=(1-u/6)*.44*base;if(east&&n-u<7)d+=(1-(n-1-u)/6)*.44*base;
     if(fire)d*=.15
    }else if(water){
     // Ice grows out from the banks and leaves the middle of the moat dark.
     const shore=(on,c)=>on?Math.max(0,1-c/11):0,bank=q=>!watery(q);
     d=base*(.18+.75*Math.max(shore(bank(gridAt(r,x,y-1)),v),shore(bank(gridAt(r,x,y+1)),n-1-v),shore(bank(gridAt(r,x-1,y)),u),shore(bank(gridAt(r,x+1,y)),n-1-u)))
    }else if(wall)d=face?(north?0:v<2+g*4?1:0):(north?.2:v<2+g*4?1:.2);
    const cover=d*1.12-.1-g;
    if(cover>0){
     const lit=drift(X+.07,Y+.1)-g;
     const tone=cover<.045?0:lit>.03?3:lit<-.035?1:2;
     // Walls keep their shadow on the snow, or the courtyard loses its edges.
     const shade=floor&&(north&&v<4||west&&u<2)?0:floor&&(north&&v<6||west&&u<3)?1:-1;
     set(i,shade>=0?wallShade[shade]:snowTones[water?Math.min(2,tone):wall&&v>5?Math.max(0,tone-2):tone],water?205:255)
    }else if(litter&&floor){
     const q=salt((X*16)>>1,((Y*16)>>0)+77);
     if(q%100<litter*13&&g<.72)set(i,leaves[q%3])
    }
   }
  }
  ctx.putImageData(img,0,0)
 })
}
function drawSeason(r){
 if(!seasonal(r))return;
 const layer=seasonLayer(r),m=seasonEdge(r)*32;
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.drawImage(layer,-m,-m,layer.width*CELL,layer.height*CELL);ctx.restore()
}
// Snow gathers on the crowns before it covers the path.
function snowCrown(r,x,y,birch){
 const d=snowDepth(r,x+.5,y+.5),v=salt(x,y)%5;
 if(d<.12||d<.55&&(salt(y,x)%100)/100>d*1.6)return;
 const heavy=d>.5;
 ctx.drawImage(stamp('snowCrown'+v+heavy,44,30,()=>{
  for(let i=0;i<(heavy?9:5);i++){
   const n=salt(i+3,v+11),a=8+n%28,b=7+(n>>6)%14,w=4+(n>>10)%5;
   disk(a,b+1,w,3,'#8fb0c8');disk(a,b,w,2,'#cfe2ec');box(a-w+2,b-2,w,1,'#f4fbff')
  }
 }),x*32-6,y*32-(birch?30:25))
}
function snowyPine(x,y){
 const n=salt(x+9,y+4);
 if(n%4)return;
 alpinePine(x*32+6+n%20,y*32+30,27+(n>>5)%21,'#16263f','#8fb1c9')
}
// Falling snow begins a few steps before the snow line.
function seasonAir(t){
 const r=rooms[s.room];
 if(r!==land&&r!==birches&&r!==cleft)return;
 const d=snowDepth(r,s.x,s.y);if(d<.06)return;
 box(0,0,544,352,'#9cc6ea'+Math.round(d*26).toString(16).padStart(2,'0'));
 for(let i=0;i<Math.round(46*d);i++){
  const x=(i*119+t*.024+Math.sin(t/703+i)*9+600)%566,y=(i*59+t*(.036+i%3*.008))%362;
  ctx.globalAlpha=.5+.35*Math.sin(i*2+t/538);box(x,y,2,2,'#eff8ff')
 }
 ctx.globalAlpha=1
}
// Sky maps used to cover each unseen tile with a dark square. A soft haze in
// the colour of the air keeps the unknown quiet without cutting up the view.
const haze=document.createElement('canvas');haze.width=44;haze.height=30;
let hazeTag='';
function softHaze(r){
 const u=Math.floor(camX/32)-2,v=Math.floor(camY/32)-2,tag=[r.id,s.phase,u,v,rev].join();
 if(tag!==hazeTag){
  hazeTag=tag;const f=haze.getContext('2d');f.clearRect(0,0,44,30);
  const tone=r===downs?'70,44,84':r===cleft?'38,48,88':r===haulway?'38,20,34':r===headland?'44,40,84':'34,52,96';
  for(let j=0;j<15;j++)for(let i=0;i<22;i++){
   const x=u+i,y=v+j;
   if(!inside(x,y)||ground(x,y)==='#'||nowVisible(x,y))continue;
   f.fillStyle='rgba('+tone+','+(solidGround(r)?known(x,y)?.14:.3:known(x,y)?.34:.66)+')';f.fillRect(i*2,j*2,2,2)
  }
 }
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(haze,u*32,v*32,22*32,15*32);ctx.restore()
}
// Behind the gorge, dusk on the woodland side gives way to the cold side.
function gorgeSky(t){
 const old=s.phase,q=within01((camX+40)/760),mixAt=(a,b)=>blend(a,b,q);
 skyWash(old?mixAt('#2d5a8c','#1c3f74'):mixAt('#3a2850','#1b2a52'),old?mixAt('#8cc6d8','#6fa9cf'):mixAt('#b0607a','#4f6a9c'),old?mixAt('#f4e0ae','#d9eef5'):mixAt('#f0a274','#a9c0da'));
 for(let row=0;row<3;row++){
  const face=old?mixAt(['#86a9b8','#5f8a9c','#3f6a7c'][row],['#8fb0c9','#6489ab','#41658c'][row]):mixAt(['#96607c','#6d4a6e','#48355a'][row],['#7088b0','#4d6592','#344a76'][row]);
  const cap=blend(face,'#eef7ff',.18+.6*q),off=camX*[.06,.12,.2][row]+row*61,step=[118,96,82][row];
  for(let i=-1;i<11;i++){
   const x=Math.round(i*step-off);if(x<-130||x>674)continue;
   const y=118+row*44-salt(i+9,row+21)%46-Math.round((camY-200)*.05*row);
   polygon(face,x-step,352,x-step*.55,y+46,x-step*.3,y+27,x,y,x+step*.24,y+30,x+step*.6,y+44,x+step,352);
   const h=8+24*q;
   polygon(cap,x-h*.9,y+h*1.05,x-h*.35,y+h*.55,x,y,x+h*.45,y+h*.8,x+h*.75,y+h*1.15,x+h*.2,y+h*.9,x-h*.1,y+h*1.4,x-h*.4,y+h*.95)
  }
 }
 const pine=old?mixAt('#2c5a55','#24486a'):mixAt('#34264a','#1e2f56'),lit=q>.45?blend(pine,'#cfe6f4',(q-.45)*.9):null;
 for(let i=0;i<30;i++){
  const x=(i*41+1640-camX*.34)%1230-60;if(x>600)continue;
  alpinePine(x,330+salt(i,5)%28,44+salt(i,71)%46,pine,lit)
 }
}
// Crossing into another map. The rules move the traveller at once. The last
// frame of the old map is kept here and carried a little way through the door.
const crossingShot=document.createElement('canvas');crossingShot.width=544;crossingShot.height=352;
const airOf=r=>snowCountry(r)?'#6885a6':r===cleft?'#2b3558':r===birches||r===downs?'#33202f':r===forest||r===mere?'#0f2b2a':
 r===forgeLand||r===haulway?'#3b1719':[sea,headland,skerries,shore,wharf].includes(r)?'#12324c':'#0b1226';
function keepLastFrame(){
 if(!crossing||crossing.kept)return;
 crossing.kept=true;
 crossingShot.getContext('2d').drawImage(board,0,0)
}
function drawThreshold(now){
 if(!crossing)return;
 if(['cable','embers'].includes(passage?.kind)){crossing=null;return}
 // Painting a new map can take a moment. Start counting once it is ready.
 crossing.t??=Math.max(now,performance.now());
 const dt=Math.max(0,now-crossing.t),out=150,back=crossing.first?430:240,room=rooms[crossing.room];
 if(crossing.room!==s.room||dt>(crossing.first?2700:out+back)){crossing=null;return}
 const air=airOf(room),[dx,dy]=dirs[crossing.face]||[0,0];
 ctx.save();
 if(dt<out){
  const u=ramp(dt/out),z=1+.09*u;
  box(0,0,544,352,air);
  ctx.globalAlpha=1-u*.94;
  ctx.drawImage(crossingShot,272-272*z-dx*30*u,176-176*z-dy*30*u,544*z,352*z)
 }else if(dt<out+back){
  const u=ramp((dt-out)/back);
  ctx.globalAlpha=1-u;box(0,0,544,352,air);
  if(snowCountry(room))for(let i=0;i<70;i++){
   const n=salt(i,29),x=(n%700+dt*(.5+n%5*.08))%640-50,y=(n>>8)%352+dt*.05;
   box(x,y,9+n%16,2,'#f4fbff')
  }
 }
 ctx.restore();
 if(crossing.first&&dt>out+120)areaTitle(room.title,dt-out-120)
}
function areaTitle(name,dt){
 const a=ramp(dt/360)*(1-ramp((dt-1850)/520));if(a<=0)return;
 ctx.save();ctx.globalAlpha=a;
 const g=ctx.createLinearGradient(92,0,452,0);
 g.addColorStop(0,'#07102600');g.addColorStop(.5,'#071026c4');g.addColorStop(1,'#07102600');box(92,58,360,52,g);
 const w=Math.round(118*ramp(dt/620));
 for(const y of [61,106]){box(272-w,y,w*2,1,'#e9bd74');star(272,y,honey,2)}
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 25px "Noto Serif TC","Songti TC","PMingLiU",Georgia,serif';
 ctx.fillStyle='#060c1e';ctx.fillText(name,273,86);ctx.fillStyle='#fff0c8';ctx.fillText(name,272,84);
 ctx.restore()
}
