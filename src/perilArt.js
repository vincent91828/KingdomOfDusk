// The quiet surface, warning and closed crossing share one clock with input.
// Each has a silhouette as well as a different colour; no overhead badges.
function drawCrossing(line,a,b,t){
 const pulse=crossingState(line,t);
 if(!pulse)return;
 const {kind,tint,safe,shut,rise}=pulse;
 const n=salt(a,b),sign=n%2?1:-1;
 ctx.save();
 if(safe){
  // Protected ground is scenery again. A dormant obstacle keeps its material
  // and shape, with no shine, pulsing marker, or row of collectible-looking dots.
  ctx.globalAlpha=.71;
  if(kind==='thorn'){
   const tilt=n%5-2;
   beam(a-15,b+6+tilt,a+2,b+3,'#243d2e',2);beam(a+2,b+3,a+15,b+6-tilt,'#355036',2);
   for(let j=-1;j<=1;j++){
    const x=a+j*10+tilt,y=b+4+j*j;
    beam(x,y,x+sign*5,y+(j===1?2:-3),'#73914e',2);
    box(x+sign*4,y-2,4,1,'#a0ab66')
   }
  }else if(kind==='fire'){
   beam(a-15,b+5,a-5,b+3,'#382f39',2);beam(a-4,b+3,a+2,b+7,'#4e3c40',2);
   beam(a+2,b+7,a+15,b+4,'#463541',2);box(a-7,b+4,4,1,'#998279')
  }else if(kind==='surf'){
   for(let i=0;i<3;i++)box(a-14+i*8,b+8+(i+n)%3,5+i,1,'#6a9caf')
  }else if(kind==='frost'){
   for(let i=-1;i<=1;i++)box(a+i*9-3,b+6+(i+n)%3,5+(n+i)%3,1,'#93b7d2')
  }else{
   for(let i=-1;i<=1;i++)beam(a+i*5-2,b+5,a+i*5+2,b+8,'#52465b',1)
  }
  ctx.restore();return
 }
 const strength=shut?1:rise;
 const flicker=Math.sin(t/91+a)*strength;
 if(strength){
  glow(a,b,22+strength*6,tint,strength*.36);
  disk(a,b+5,15,6,shut?'#220c26d6':'#1a163887')
 }
 if(kind==='fire'){
  // Splits in the clinker fill from below before the pressure lifts the cap.
  const fissure=[[-16,5],[-7,3],[-4,7],[3,0],[9,4],[16,2]];
  for(let i=1;i<fissure.length;i++){
   const [x,y]=fissure[i-1],[u,v]=fissure[i];
   beam(a+x,b+y,a+u,b+v,'#411729',4);
   beam(a+x,b+y,a+u,b+v,shut?honey:rise?'#ff9440':'#c25234',2)
  }
  for(let j=-2;j<=2;j++){
   const p=a+j*5,w=(t/460+j*.35+n%19)%1,h=(shut?22:rise*9)*(.78+.22*Math.sin(t/70+j));
   if(strength){box(p-3,b+4-h,6,h+2,'#e24325');box(p-2,b+6-h*.8,4,h*.8,tint);box(p-1,b+7-h*.56,2,h*.56,honey)}
   if(strength)box(p+Math.cos(j+t/155)*2,b-h-(w+1)%1*15,2,2,honey)
  }
 }else if(kind==='surf'){
  for(let i=0;i<3;i++){
   const y=b+10-i*4-7*strength;
   for(let j=0;j<8;j++){
    const v=y+Math.sin(t/240+i+j*.8+a*.04)*2;
    if(shut)box(a-16+j*4,v,4,9,i===0?'#184570':i===1?'#226b95':'#40a9c1');
    if(i===0||strength>.01)box(a-16+j*4,v,4,shut?2:1,j%3?strength?ice:'#6caac0':tint)
   }
  }
  if(shut)for(let i=0;i<6;i++)box(a-13+(i*7+t/75)%27,b-9-(t/51+i*4)%12,2,2,ice)
 }else if(kind==='frost'){
  // Low crystals grow out of one split in the ice, with a visibly pointed tip.
  for(let j=0;j<4;j++){
   const x=a-12+j*8,y=b+5+(j+n)%3;
   const h=Math.round(3+(n+j*5)%4+(12+(j*7+n)%9+flicker)*(shut?1:rise*.44));
   box(x-4,y,9,2,'#243f64');
   for(let k=0;k<h;k++){
    const w=Math.max(0,Math.floor(4*(1-k/h))),cx=x+Math.round((j%3-1)*k*.13);
    box(cx-w,y-k,w*2+1,1,'#386996');
    box(cx-w,y-k,w+1,1,shut?'#69dafa':'#8abdda');
    box(cx-w,y-k,1,1,k>h*.6||shut?ice:'#cbdff2')
   }
  }
  if(strength)for(let j=0;j<6;j++){
   const x=a-16+(t/(shut?12:39)+j*7)%32;
   box(x-3,b+7-(j*9%24)*strength,6+strength*4,1,ice)
  }
 }else if(kind==='thorn'){
  for(let i=-2;i<=2;i++){
   const x=a+i*6,y=b+6+i%2*2,h=4+strength*(13+i%2*4+flicker);
   beam(x,y,x+sign*3,y-h,'#173530',4);
   beam(x,y,x+sign*3,y-h,'#7da940',2);
   box(x-2,y-h*.5,5,2,'#9cc656');box(x+sign*3-2,y-h-1,4,4,shut?'#db5981':'#aecc69');
   if(shut)box(x+sign*3-1,y-h-4,2,4,honey)
  }
  if(strength)for(let i=0;i<5;i++){
   const q=(i*.33+t/920)%1;
   box(a-10+5*i+3*Math.cos(t/260+i),b-20*q-6*strength,2,2,tint)
  }
 }else{
  disk(a,b+6,12,3,'#2d2048bb');
  for(let i=-1;i<=1;i++){
   const h=4+strength*(14-i*3),x=a+i*8+Math.sin(i+t/290)*2;
   beam(x,b+7,x+sign*2,b+7-h,'#5c4c83',3);
   if(shut)for(let j=-1;j<=1;j++)beam(x+2*sign,b+8-h,x+sign*2+j*3,b+3-h-Math.abs(j),tint,2);
   box(x+sign,b+6-h,2,2,ice)
  }
 }
 if(rise&&!shut){
  // Glints race inward along the surface, then the obstruction fully rises.
  for(let side of [-1,1])box(a+side*(14-10*rise)-2,b+10,4,1,tint)
 }
 ctx.restore()
}
// The shadow never splits off as a miniature second monster. A single
// tapered, flowing silhouette stays rooted at the feet of its owner.
let shadowRibbon=null;
function shadeLine(o,h){
 if(shadowRibbon?.h===h&&shadowRibbon.rev===rev)return shadowRibbon.points;
 const points=[[o.x,o.y]];
 if(o.x!==h.x||o.y!==h.y){
  // Use the same occlusion, cover and walkability rules as pursuit.
  const back=shadowPath(h.x,h.y,o,o.x,o.y);
  if(back)points.push(...back.reverse(),[h.x,h.y])
 }
 shadowRibbon={h,rev,points};
 return points
}
function shadeStroke(points,t,heat){
 if(points.length<2)return;
 const sweep=(t%1130)/1130;
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[u,v]=points[i],sx=v-y,sy=x-u;
  for(let j=0;j<16;j++){
   const f=(i-1+j/16)/(points.length-1),wave=Math.sin(t/198-f*9);
   const drift=wave*1.5*Math.sin(f*Math.PI);
   const a=x*32+16+(u-x)*j*2+sx*drift,b=y*32+10+16+(v-y)*j*2+sy*drift;
   const w=Math.max(1,Math.round(4-2*f+wave*.7));
   box(a-w-1,b-w-1,w*2+3,w*2+3,'#231932');
   box(a-w+1,b-w+1,w*2-1,w*2-1,'#482237');
   if(f<sweep&&f>sweep-.22)box(a-1,b-1,2,2,heat)
  }
 }
}
const clashMark=[
 'xx...........xx','xwx.........xwx','.xws.......swx.','..xws.....swx..',
 '...xws...swx...','....xws.swx....','.....xwswx.....','..gx..xwx..xg..',
 '...gxswxwsxg...','....gwx.xwg....','...xmg...gmx...','..xmx.g.g.xmx..',
 '.xmx.......xmx.','xgx.........xgx','xx...........xx'
];
const dangerDyes={x:'#3f1123',w:'#fff7d0',s:'#ffae73',g:'#ffcb58',m:'#d16c3c'};
function strikeFloor(x,y,t,sourceX,sourceY,heat,blocked){
 const a=x*32+16,b=y*32+16;
 const pulse=.5+.5*Math.cos(t/212),angle=Math.atan2(b+6-sourceY,a-sourceX);
 box(a-15,b-15,30,30,'#a1172b66');
 for(let sign of [-1,1]){
  box(a-14,b+sign*14,29,1,'#fd6b54');box(a+sign*14,b-14,1,29,'#fd6b54')
 }
 // Traveling sparks point from the caster's shadow to the threatened square.
 const span=Math.hypot(b+6-sourceY,a-sourceX);
 if(span>14){
  const ux=Math.cos(angle),uy=Math.sin(angle);
  for(let i=0;i<6;i++){
   const f=(t/800+1-i*.043)%1;
   const px=sourceX+ux*f*span,py=sourceY+uy*f*span;
   box(px-1,py-1,3,3,i===0?honey:i<3?heat:'#ae4041')
  }
 }
 const corner=blocked||objectAt(x,y);
 const cx=a+(corner?7:0),cy=b+(corner?7:0);
 glow(cx,cy,15,heat,.28+.2*pulse);
 disk(cx,cy,8,8,'#63172c');
 paint(clashMark,cx,cy+8,dangerDyes,1)
}
function drawHunt(t){
 const o=currentHunter(),h=s.hunt;
 if(!o||!nowVisible(o.x,o.y))return;
 if(o.tactic!=='shade')return drawStrikePattern(o,h,t);
 const ax=o.x*32+16,ay=o.y*32+16,dx=Math.sign(s.x-o.x);
 const pulse=.5+.5*Math.sin(t/173),heat=h.rush?'#ff563a':'#ff8766';
 const anim=shadeSlide?.h===h?shadeSlide:null;
 let hx=h.x,hy=h.y;
 if(anim){
  const path=anim.points,u=within01((t-anim.t)/159)*(path.length-1);
  const j=Math.min(path.length-2,Math.floor(u)),k=u-j;
  hx=path[j][0]*(1-k)+path[j+1][0]*k;hy=path[j][1]*(1-k)+path[j+1][1]*k
 }
 ctx.save();
 const line=shadeLine(o,h);
 shadeStroke(line,t,heat);
 const tx=hx*32+16,ty=hy*32+26;
 disk(ax,ay+10,12,4,'#271529cc');
 glow(ax+dx*4,ay-6,15,heat,.26+.22*pulse);
 for(const side of [-1,1]){
  box(ax+dx*3+side*4-2,ay-7,5,3,'#661737');box(ax+dx*3+side*4-1,ay-7,3,2,'#ffbb84')
 }
 if((hx!==o.x||hy!==o.y)&&nowVisible(h.x,h.y)){
  // Twin points of light at the very tip, always oriented toward the player.
  const q=Math.atan2(s.y-hy,s.x-hx);
  const ux=Math.cos(q),uy=Math.sin(q);
  disk(tx,ty-1,10,5,'#24152f');
  for(const side of [-1,1]){
   const px=tx+ux*4-uy*side*3,py=ty-2+uy*3+ux*side*2;
   beam(tx-ux*5,ty-1,px+ux*5,py+uy*4,'#29162e',3);
   box(px-1,py-1,3,2,heat)
  }
 }
 for(const [x,y] of neighbors(s.x,s.y)){
  if(!threatTile(x,y))continue;
  // A closed vent blocks before interception. Keep the obstruction legible.
  strikeFloor(x,y,t,tx,ty,heat,seams.has(keyAt(x,y)))
 }
 ctx.restore()
}
// Telegraph material and direction on the paving. Only an immediate
// encounter carries crossed swords. No marks float above idle creatures.
function drawStrikePattern(o,h,t){
 const ax=o.x*32+16,ay=o.y*32+16;
 const kind=o.tactic,hot=h.rush?'#ff684a':'#ffb86b';
 const breath=Math.sin(t/160+o.id),speed=t/65;
 const color=({quake:'#ffb773',pike:'#ffd08c',briar:'#eda463',jaws:'#ff895c',dive:'#ffa788'})[kind];
 const cells=h.cells||[],hit=cells.length;
 ctx.save();
 if(hit){
  glow(ax,ay+4,22,color,.24+.08*breath);
  for(let j=-1;j<=1;j+=2)box(ax+j*9-2,ay+11,5,2,color)
 }
 if(kind==='pike'&&h.aim&&o.k==='scarab'){
  const [dx,dy]=h.aim;
  ctx.save();ctx.translate(ax+dx*8,ay+dy*8+3);ctx.rotate(Math.atan2(dy,dx));
  for(let side of [-1,1]){
   const v=side*(hit?8+breath*2:4);
   beam(0,side*7,8,v,'#592633',5);beam(7,v,13,side*2,'#592633',4);
   beam(1,side*7,8,v,'#f38a48',2);beam(8,v,13,side*2,'#ffde85',2)
  }
  ctx.restore()
 }else if(kind==='pike'&&h.aim){
  const [dx,dy]=h.aim,len=hit?17+breath:7;
  ctx.save();ctx.translate(ax+dx*6,ay+dy*6+3);ctx.rotate(Math.atan2(dy,dx));
  box(-4,-2,len+5,4,ink);box(-4,-1,len+4,2,bronze);
  polygon(ink,len-6,-5,len+6,0,len-6,5);
  polygon(hit?honey:'#abbacf',len-5,-3,len+4,0,len-5,3);
  box(len-8,-4,3,9,'#de5146');ctx.restore()
 }
 for(const id of cells){
  if(id===s.lastStep||!visible.has(id))continue;
  const [x,y]=xy(id),cx=x*32+16,cy=y*32+16;
  const dx=Math.sign(x-o.x),dy=Math.sign(y-o.y);
  const crowded=objectAt(x,y)||seams.has(id);
  const a=cx,b=cy+(crowded?10:4);
  const seed=salt(x,y),p=(speed+seed%12)%12;
  if(kind==='pike'){
   const [u,v]=h.aim||[dx,dy];
   ctx.save();ctx.translate(a,b);ctx.rotate(Math.atan2(v,u));
   for(let side of [-1,1]){
    beam(-14,side*3,13,side*3,'#50172ca8',2);
    beam(-12,side*3,10,side*3,'#f8956c',1);
    beam(p-10,side*5,p-4,0,honey,2)
   }
   ctx.restore()
  }else if(kind==='quake'){
   const u=seed%9-4;
   for(let pass=0;pass<2;pass++){
    const c=pass?color:'#541d35',w=pass?1:4;
    beam(a-13,b-4,a-4,b+u,c,w);beam(a-4,b+u,a+4,b-3,c,w);
    beam(a+4,b-3,a+13,b+2,c,w);beam(a-4,b+u,a-7,b+7,c,w)
   }
   for(let i=-1;i<=1;i++){
    const y=b-4-(p+i*4+12)%12;
    box(a+i*8-2,y,5,4,'#613643');box(a+i*8-2,y,4,1,color)
   }
  }else if(kind==='briar'){
   for(let j=-1;j<=1;j+=2){
    for(let i=0;i<12;i++){
     const x=a+j*(14-i),y=b+4-Math.round(8*Math.sin(i*.26)+breath);
     box(x-1,y,3,5,'#451935');box(x,y,1,3,'#dc5a50');
     if(i%5===3){beam(x,y,x+3*j,y-5,'#dc5a50',2);box(x+3*j,y-5,2,2,honey)}
    }
   }
  }else if(kind==='dive'){
   const lift=(speed*1.4)%16;
   for(let j=-1;j<=1;j+=2){
    const x=a+j*11,y=b-18+lift;
    beam(x-4*j,y-6,x,y,'#521f40',3);beam(x,y,x+3*j,y-1,'#521f40',3);
    beam(x-4*j,y-6,x,y,honey,1);
    beam(a+j*13,b,a+j*6,b+4,'#ff8158',2)
   }
  }else if(kind==='jaws'){
   for(let sign of [-1,1])for(let j=-1;j<=1;j++){
    let u=a+j*7,v=b+sign*(8+2*breath);
    polygon('#641d32',u-4,v+sign*3,u+4,v+sign*3,u,v-sign*6);
    polygon(honey,u-2,v+sign*2,u+2,v+sign*2,u,v-sign*4)
   }
  }
  if(threatTile(x,y))strikeFloor(x,y,t,cx,cy+6,hot,seams.has(id))
 }
 ctx.restore()
}
function travelingWind(a,b,t){
 const left=windLeft();
 if(!left)return;
 const n=windLength(),span=(n-1)*2,base=b+14;
 ctx.save();
 // A row of five stitches rides the traveler's shadow. Each step pulls one out.
 for(let i=0;i<n;i++){
  const x=a-span+4*i;
  box(x-2,base-1,5,5,'#112838');
  box(x-1,base,3,3,i<left?'#3cbca5':'#305062');
  if(i<left)box(x-1,base,3,1,ice)
 }
 for(let side of [-1,1]){
  const x=a+side*14;
  for(let j=0;j<5;j++){
   const dy=(t/55+2*j+side+24)%18;
   box(x+side*Math.sin(dy*.33)*2,base-3-dy,2,2,j===0?ice:'#7dffdc95')
  }
 }
 ctx.restore()
}
const wardBadge=[
 '.....g.....','..gggsggg..','gsswwwwwssg','gwtcccccwsg','gwtcccctwsg',
 'gwtcwcctwsg','gwcwwwctwsg','.gwcwcctsg.','.gwccctwsg.','..gwctwsg..',
 '...gwwsg...','....gsg....','.....g.....'
];
const wardDyes={g:'#103a43',w:'#e7ffea',s:'#74e8d5',t:'#27ad9f',c:'#18747a'};
function windbreak(a,b,t){
 const wave=Math.round(Math.sin(t/371+a)),lit=!!currentHunter();
 // A hung shield and a pair of wind-tossed pennants frame a walkable patch.
 disk(a,b+6,14,6,'#09212c9c');disk(a,b+5,12,4,'#35767577');
 for(const sign of [-1,1]){
  const x=a+sign*12;
  box(x-2,b-14,4,24,'#192230');box(x-1,b-13,2,21,'#985f46');
  box(x-1,b-12,1,20,'#eac184');box(x-3,b+7,6,4,'#283345');box(x-2,b+7,4,1,'#b5c9be');
  box(x-3,b-11,6,2,'#cc9353');
  for(let i=0;i<4;i++){
   const u=x-sign*4+wave*i/4;
   box(u-2,b-9+3*i,4,3,'#115665');box(u-1,b-9+3*i,2,3,'#53c9b4')
  }
 }
 box(a-15,b-15,31,4,'#172634');box(a-14,b-14,29,1,'#e6b16f');
 box(a-10,b-12,21,9,'#113c4c');box(a-9,b-11,19,6,'#24857d');
 paint(wardBadge,a,b+1,wardDyes,1);
 const here=a===s.x*32+16&&b===s.y*32+16;
 const f=.5+.5*Math.sin(t/338);
 if(lit||here){
  glow(a,b+3,24,'#64edce',.19+.14*f);
  for(let i=0;i<9;i++){
   const q=i*Math.PI/8;
   box(a-1+Math.cos(q)*13,b+5+Math.sin(q)*6,3,1,'#a0fadc')
  }
 }
}
function drawShelterFlash(a,b,t){
 const e=shelterFlash,age=t-e.t;
 if(e.id!==keyAt(s.x,s.y)||e.phase!==s.phase||age>620){shelterFlash=null;return}
 const q=within01(age/620),unfold=ramp(q*4),fade=1-ramp((q-.47)/.53);
 const col=e.ward?'#b3e6ff':'#85ffdf';
 ctx.save();
 ctx.globalAlpha=.8*fade;
 const cx=s.x*32+16,cy=s.y*32+16;
 // Catch the incoming strike on the shield, then fold it into the scarf.
 if(e.repelled){
  const [x,y]=e.repelled,angle=Math.atan2(y-s.y,x-s.x);
  for(let i=-4;i<=4;i++){
   const r=16+unfold*3+q*(12+(i*i)%13),dir=angle+i*(.06+q*.13);
   const u=cx+r*Math.cos(dir),v=cy+5+r*Math.sin(dir)-q*7;
   box(u,v,3,3,'#194354');box(u,v,2,1,i%2?col:'#ffbe71')
  }
 }
 ctx.translate(cx,cy+6);ctx.scale(1,.43);
 arc(0,0,8+9*unfold,0,Math.PI*2,col,2);
 ctx.restore();
 ctx.save();ctx.globalAlpha=fade;
 paint(wardBadge,a+11,b+3-Math.round(unfold*12),wardDyes,1);
 ctx.restore()
}
