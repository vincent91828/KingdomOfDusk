// All animation samples the duel clock. Replays and single steps use the
// same poses, hit stop, phase boundaries and particle positions.
function actionPose(b){
 const f=b.frame,e=b.active;
 if(!f||!['hero','foe'].includes(e.kind))return {load:0,reach:0,swing:0,kick:0,trail:0,hit:0,echo:0,contact:false,stop:false};
 const t=b.time,before=within01((t-f.at)/(f.impact-f.at)),contact=t>=f.impact;
 const hit=within01((t-f.impact)/(f.at+f.length-f.impact));
 const stop=contact&&t<f.release,after=within01((t-f.release)/(f.at+f.length-f.release));
 const quick=e.extra||e.second,pre=quick?.21:f.heavy?.47:.36;
 const chase=ramp((before-pre)/(1-pre));
 const load=ramp(before/pre)*(1-chase);
 const reach=chase*(1-ramp((after-.13)/.87));
 const swing=ramp((before-.52)/.47)*(1-ramp((after-.27)/.68));
 const kick=Math.sin(Math.PI*Math.sqrt(after))*(e.finish?.83:1);
 return {load,reach,swing,kick,hit,contact,stop,echo:after,trail:ramp((before-.65)/.35)*(1-ramp((hit-.08)/.69))}
}
function halo(x,y,r,c,t,marks=10){
 ctx.save();ctx.translate(x,y);ctx.rotate(t*.00081);
 arc(0,0,r,0,6.29,c,1);arc(0,0,r*.87,.08,2.23,c,1);arc(0,0,r*.87,3.22,5.37,c,1);
 for(let i=0;i<marks;i++){
  ctx.rotate(6.283185/marks);
  box(r-3,0,i%2?3:6,1,c);
  if(i%2===0){polygon(c,r+2,0,r+6,-2,r+10,0,r+6,2);box(r+5,0,2,1,ink)}
 }
 ctx.restore()
}
function fragments(x,y,q,color,count=14,size=1){
 if(q>=1)return;
 ctx.save();ctx.globalAlpha*=1-q*q;
 for(let j=1;j<=count;j++){
  const n=salt(j,j+29),theta=3.5+(j%5)*.59+(n%75)/94;
  const reach=(24+n%74)*q*size;
  const a=x+Math.cos(theta)*reach,b=y+Math.sin(theta)*reach+q*q*49;
  ctx.save();ctx.translate(a,b);ctx.rotate(q*(j%2?7:-5)+j);ctx.scale(size,size);
  polygon(j%3?color:ice,-3,-1,4,-2,2,2,0,j%2?6:2);box(1,-2,2,2,honey);ctx.restore()
 }
 ctx.restore()
}
function shockwave(x,y,q,col){
 ctx.save();ctx.translate(x,y);ctx.scale(1,.22);
 ctx.globalAlpha*=1-q;
 for(let i=0;i<2;i++){
  const r=10+q*98-i*9;
  arc(0,0,r,0,6.29,i?col:ice,i?3:5)
 }
 ctx.restore()
}
function ribbon(x,y,r,from,to,color,weight=1){
 // A tapered crescent with a bright leading edge.
 ctx.save();ctx.translate(x,y);
 for(let i=0;i<22;i++){
  const a=from+(to-from)*i/22,b=from+(to-from)*(i+1.25)/22;
  const c=Math.cos(a),d=Math.sin(a),e=Math.cos(b),f=Math.sin(b);
  const m=r-weight*13*Math.sin(i*.139);
  polygon(color+'97',r*c,r*d,r*e,r*f,m*e,m*f,m*c,m*d);
  polygon(ice,r*c,r*d,r*e,r*f,(r-2)*e,(r-2)*f,(r-2)*c,(r-2)*d)
 }
 ctx.restore()
}
function slash(b,x,y,q,baseline=floorY){
 const f=b.frame,tool=f.style,c=b.edge,e=f.event;
 if(tool==='hammer'){
  shockwave(x,baseline,q,c);fragments(x,baseline,q,b.biome?sandColor(b):gold,18,1.26);
  const h=(1-q)**3;
  if(h>.02){glow(x,y,45,c,h*.7);polygon(ice,x-13,baseline,x-3,y-h*62,x+4,baseline);box(x+8,y-48*h,3,74*h,c)}
 }else if(tool==='knife'){
  ctx.save();ctx.globalAlpha*=1-q*q;
  const X=x+45*q;
  polygon(c+'ab',X-48,y+4,X+31,y-1,X-26,y-5,X-41,y-3);
  box(X-46,y-1,76,2,ice);box(X-43,y+6,54,1,c);box(X-34,y-9,49,1,ice);
  if(q<.26)star(x+5,y,honey,11);ctx.restore()
 }else if(tool==='axe'){
  ctx.save();ctx.globalAlpha*=1-q;
  ribbon(x-41,y-7,65,-2,1+q*.42,c,1.46);
  beam(x-15,y-54,x+7,baseline,c,3);beam(x-16,y-57,x+5,baseline,ice,2);
  ctx.restore();fragments(x,y,q,c,11)
 }else if(tool==='pair'){
  const up=!!e.extra;
  sweep(x,y,up,c,1-q,2);
  if(q>.1)sweep(x+5,y-2,!up,e.extra?honey:ice,(1-q)*.94);
  if(b.d.kit[0]==='dawn'){
   glow(x,y,60,gold,.42*(1-q));
   for(let j=0;j<12;j++)star(x+Math.sin(j*2.4)*(19+q*40),y+Math.cos(j*2.4)*27-q*24,honey,2)
  }
 }else{
  ctx.save();ctx.globalAlpha*=1-q;
  const sign=e.round%2===0?-1:1;
  ribbon(x-47,y,64,-sign*1.4,sign*(.72+q),c);
  if(tool==='rune'){
   halo(x,y,22+q*19,c,b.time,12);
   for(let i=0;i<7;i++)star(x+Math.cos(i*6.28/7)*38,y-Math.sin(i*6.28/7)*38,c,2)
  }
  ctx.restore();sweep(x,y,sign<0,c,.77*(1-q))
 }
 if(e.twice||e.overkill)sweep(x+4,y,e.round%2!==0,honey,(1-q)*.85,2)
}
function venomCloud(x,y,q){
 ctx.save();ctx.globalAlpha*=1-q*q;
 for(let j=0;j<15;j++){
  let n=salt(j+3,23),a=x-23+(n%47)+Math.sin(j+q*5)*5,b=y+21-((n>>8)&31)-q*(29+n%42);
  let r=1+(j%5);
  disk(a,b,r,r,'#8939aea0');arc(a,b,r,0,6.29,'#e3a3ff',1);box(a-1,b-2,1,1,ice)
 }
 ctx.restore()
}
function shieldRipple(x,y,q,c,reverse){
 ctx.save();ctx.translate(x,y);ctx.scale(reverse?-1:1,1);
 ctx.globalAlpha*=1-q;
 for(let i=0;i<3;i++)arc(-18,0,28+q*36+i*6,-1.07,1.07,i===0?ice:c,i===1?3:1);
 wardGlow(0,0,q,c);ctx.restore()
}
const bossColors={b:'#bcff85',c:'#7deafa',y:'#ff8450',Y:'#ffcf61',warden:'#b69af9',winter:'#9defff',phoenix:'#ff9659',mother:'#c6f577',abyss:'#71dafa',hollow:'#d0a6ff',sleeper:'#f87553'};
function domain(b,t,x,y,stage,power){
 const k=b.d.k,c=b.accent,level=stage*.25+power*.5;
 ctx.save();
 if(level)box(0,0,BW,BH,stage===2?'#08091e66':'#14142a46');
 const spread=43+level*20;
 glow(x,y,86+power*18,c,.27+level*.25);
 if(k==='hollow'||k==='warden'||k==='Y'){
  halo(x,y,spread,c,t*(k==='hollow'?-1:1),12);
  if(k==='hollow'){
   for(const a of [-t/375,-t/1152])beam(x,y,x+Math.cos(a)*37,y+Math.sin(a)*37,honey,2)
  }
 }else if(k==='abyss'||k==='c'){
  for(let j=0;j<4;j++){
   const d=(t/780+j*.25)%1;
   shockwave(x,floorY-3,d,c)
  }
  for(let i=0;i<14;i++){const u=(i*17+t/31)%90;arc(x+Math.cos(i*7)*67,y+43-u,1+i%4,0,6.29,'#a0f5ffad',1)}
 }else if(k==='b'||k==='mother'){
  for(let j=0;j<9;j++){
   const direction=j%2?-1:1,h=18+(j*39)%54+level*24,a=x+direction*(18+j*6);
   const tip=a+Math.sin(t/418+j)*10;
   polygon('#143744',a-8,floorY,a+3,floorY-h*.56,tip,floorY-h-5,a+6,floorY);
   beam(a,floorY-6,tip,floorY-h,c,1);star(tip,floorY-h,c,2);
   polygon('#79ad63',a,floorY-h*.53,tip+direction*11,floorY-h*.72,a,floorY-h*.4)
  }
 }else if(k==='winter'){
  if(stage!==2){
   for(let side of [-1,1])for(let i=0;i<3;i++){
    const a=x+side*(28+i*13),h=19+i*7+level*35;
    polygon('#3e83b3',a-11,floorY,a+side*9,floorY-h,a+8,floorY);
    polygon(c,a-7,floorY,a+side*9,floorY-h,a,floorY)
   }
  }
 }else{
  for(let j=0;j<25;j++){
   const n=salt(j+4,41),a=x-75+(n%151),h=(t/11+n%133)%112;
   box(a+Math.sin(t/192+j)*8,floorY-h,1+j%3,2+j%4,j%3===2?gold:c)
  }
 }
 if(stage||power){
  const rain=k==='winter',haze=k==='mother';
  for(let j=0;j<40;j++){
   const n=salt(j+3,7),a=(n%480+t*(rain?.057:.019))%480,v=(n%196+t*(rain?.08:.034))%196;
   if(haze)disk(a,196-v,2,2,'#c2db7199');
   else box(a,rain?v:196-v,rain?4:2,2,c+'ad')
  }
 }
 ctx.restore()
}
function bossWard(b,x,y,t,stage,charge){
 const k=b.d.k,c=b.accent;
 if(k==='winter'){
  if(stage===1&&!b.d.ward){
   for(let d of [-1,1]){
    polygon('#6fa9f2cc',x+10*d,y-10,x+52*d,y-36,x+43*d,y+10,x+22*d,y+28);
    beam(x+10*d,y-10,x+52*d,y-36,ice,2);star(x+41*d,y-18,ice,3)
   }
  }
  if(stage===2){glow(x,y,29,'#ff7633',.8);disk(x,y,6,8,'#ef5147');star(x,y,honey,6)}
 }
 if(k==='mother'&&stage>0&&!b.d.ward)venomCloud(x,y,.48+.32*Math.sin(t/351));
 if(charge>.01){
  ctx.save();ctx.globalAlpha*=charge;
  halo(x,y,50-charge*17,c,t*2,8);
  for(let j=0;j<12;j++){
   const a=j*.5236+t/245,r=69-48*charge;
   star(x+Math.cos(a)*r,y+Math.sin(a)*r,c,2+j%2)
  }
  ctx.restore()
 }
}
function phaseWave(b,x,y,u){
 const c=b.accent,phase=b.current?.phase||0;
 ctx.save();
 const z=within01((u-.2)/.8);
 if(u<.2){
  ctx.globalAlpha=u*4.7;halo(x,y,75-145*u,c,b.time,12)
 }else{
  ctx.globalAlpha=1-z*z;
  arc(x,y,40+z*164,0,6.29,c,3*(1-z)+1);
  shockwave(x,floorY,z,c);
  if(b.d.k==='winter'&&phase===2||['Y','warden','hollow'].includes(b.d.k)&&phase){
   fragments(x,y,z,b.d.k==='winter'?skyBlue:c,37,1.7)
  }else{
   for(let j=0;j<33;j++){
    const a=j*2.4,r=34+z*(49+j%9*9);
    star(x+Math.cos(a)*r,y+Math.sin(a)*r-z*18,c,1+j%3)
   }
  }
 }
 ctx.restore()
}
