// The muzzles, ears and lights carry the same information in reduced motion.
const dogEars=[
 'xx.....xx','xrx...xrx','xojxxxjox','xrjjjjjrx','xrrrrrrrx','xojrrrjox',
 '.xojjjox.','..xgggx..','...xyx...'
];
const snout=[
 '...x....x..','...xrx.xrx.','...xrrxrrx.','..xojrrrx..','..xexjorrx.','xxoooojrrx.',
 'xnoooojorx.','xxcccxjorx.','..xttxjorx.','...xxxjjx..','....xgggx..','....xoygx..'
];
function houndArt(o,a,b,t){
 const frost=o.species==='howler',chained=o.species==='chain';
 const e=listening(o.r,o.x,o.y),calm=s.spared[o.id];
 const dx=s.x-o.x,dy=s.y-o.y,front=!dy&&Math.abs(dx)<=3&&!e&&!calm;
 const breath=Math.round(Math.sin(t/320)),ears=calm?3:front?-2:0;
 disk(a,b+10,15,4,'#100d25a8');
 const swing=1+Math.round(Math.cos(t/270)*2);
 beam(a,b+5,a+swing,b+14,ink,4);box(a+swing,b+12,3,3,'#e3bd97');
 disk(a,b+4,10,7,ink);disk(a,b+4,8,5,'#6e3946');
 for(let side of [-1,1]){
  const watching=front&&Math.sign(dx)===side;
  const vertical=e&&e.x===o.x,turn=e?Math.sign(e.x-o.x):side;
  const ex=a+side*8+(e?turn*2:watching?side*2:0),ey=b+5+ears+breath+(side===1?2:0)+(watching?-1:0);
  box(a+side*7-3,b+5,6,7,ink);box(a+side*7-2,b+7,4,4,'#bd7354');
  if(frost)for(let j=0;j<3;j++)beam(ex-2*side,b-4+j*3,ex-side*7,b-7+j*4,'#9be3fc',3);
  if(chained)for(let j=0;j<4;j++)box(a+side*(j*3)-1,b+8-j*2,3,2,j%2?gold:'#e96642');
  paint(vertical?dogEars:snout,ex,ey,{x:ink,r:frost?'#3c6095':chained?'#622139':'#843940',o:frost?'#659cc9':chained?'#df4036':'#ce7855',j:frost?'#deffff':'#fed29d',e:watching?'#fff7ca':e?'#88faff':gold,c:'#4b222e',t:ice,n:'#36233c',g:'#d88644',y:honey},2,turn>0);
  const eye=ex+turn*5;
  if(watching||e)glow(eye,ey-15,13,e?'#77e3ff':'#ff4426',.65);
  if(watching){
   box(eye-2,ey-16,5,2,'#ff5240');box(eye,ey-16,2,1,honey);
   for(let n=0;n<3;n++)box(ex+side*(11+n*3),ey-9+(n+breath)%3,2,1,'#f7e2ba')
  }
 }
 if(e){
  const q=Math.atan2(e.y-o.y,e.x-o.x);
  for(let i=0;i<3;i++)box(a+Math.cos(q)*(9+i*4),b-7+Math.sin(q)*(12+i*4),2,2,'#a0faff')
 }
}
function chimeArt(o,a,b,t){
 const e=listening(o.r,o.x,o.y),ring=e&&e.x===o.x&&e.y===o.y;
 const p=a+Math.round(Math.sin(t/(ring?95:480))*(ring?4:1));
 disk(a,b+10,11,4,'#14172abc');box(a-10,b-14,3,26,ink);box(a-9,b-14,1,24,'#df8e55');
 box(a-12,b-15,21,4,ink);box(a-11,b-14,19,2,'#a7583c');
 beam(a,b-11,p,b-6,gold,2);
 glow(p,b,20,ring?'#9bffff':'#ff9928',ring?.48:.27);
 disk(p,b-2,5,5,ink);disk(p,b-2,4,4,'#ed913e');box(p-4,b-2,3,4,gold);
 box(p-6,b+1,13,4,ink);box(p-5,b+1,11,2,honey);box(p-1,b+4,3,3,gold);
 beam(p,b+6,p+2,b+12,red,2);box(p-2,b+9,2,5,'#e8464d');
 if(ring)for(let i=0;i<2;i++){
  const R=8+(t/48+7*i)%14;
  for(let j=-1;j<=1;j+=2)for(let dy=-5;dy<=5;dy++)box(p+j*(R-dy*dy/12),b+dy,1,1,'#b3faff')
 }
}
function carArt(a,b,t,moving=false){
 const y=b+Math.round(Math.sin(t/456)*1.5);
 if(!moving)disk(a,b+12,15,4,'#050921aa');
 beam(a-15,b-11,a+16,b-19,ink,2);
 disk(a,b-15,4,4,ink);disk(a,b-15,2,2,gold);box(a-1,b-13,3,5,bronze);
 glow(a,b,38,'#ffb651',.49);
 box(a-13,y-10,27,22,ink);box(a-11,y-9,23,19,'#993343');box(a-14,y-11,29,4,'#381b31');
 box(a-12,y-11,25,2,'#fc7350');box(a-10,y+5,21,1,'#ffc57b');
 for(const n of [-1,0,1]){box(a+7*n-3,y-6,7,10,ink);box(a+7*n-2,y-5,5,7,'#ffad49');box(a+7*n-2,y-5,4,4,honey)}
 box(a-4,y+4,9,6,ink);box(a-6,y+10,13,2,'#de996a');
 star(a+7,y-5,ice,2);box(a-9,y-2,3,4,'#f55f54')
}
function hushArt(x,y,u,v,t,o,k){
 if(!s.room&&x===75&&y<51&&y>=48){
  beam(u+16,v+30,u+16,v-3,ink,2);beam(u+20,v+30,u+20,v-3,'#978278')
 }
 if(o?.k==='draft'){
  disk(u+16,v+18,14,13,ink);box(u+4,v+14,25,16,ink);
  for(let i=0;i<4;i++)box(u+5+i*2,v+27-i*4,22-i*4,3,['#86a7a8','#5b898f','#42677a','#30435f'][i]);
  for(let j=0;j<3;j++)star(u+10+j*6,v+17-(t/85+j*7)%17,ice,1);
  glow(u+16,v+15,25,'#43e5e7',.3);return true
 }
 if(s.room===0&&x===57&&y===54&&k==='#'){
  for(let j=0;j<3;j++)box(u+8+j*7,v+25+Math.sin(t/390+j)*2,4,1,'#99ba95')
 }
 if((!s.room&&x>=81&&x<=83&&y===58)||(s.room===forgeLand.id&&x>=15&&x<=19&&y===18)){
  const source=s.room?15:81,on=s.dark[idAt(s.room,source,s.room?17:57)];
  box(u,v+25,32,4,'#332e37');box(u,v+25,32,2,on?'#54bbdb':'#a77153');
  if(on)for(let j=0;j<3;j++)box(u+(t/36+j*10)%30,v+25,3,1,'#d1ffff')
 }
 if(o?.k==='car'){carArt(u+16,v+16,t);return true}
 if(o?.k==='clapper'){chimeArt(o,u+16,v+16,t);return true}
}
function sleepingCreature(k,a,b,t,o){
 if(!o||!['2','nettle','scarab'].includes(k))return false;
 const way=hiddenWay(k,o.x,o.y,o.r);
 if(!way)return false;
 if(way==='wings'){
  beam(a-11,b-14,a+11,b-14,ink,2);box(a-3,b-14,6,4,'#ae877a');
  disk(a,b-7,6,8,ink);disk(a,b-6,4,6,'#493762');
  box(a-3,b-9,2,6,'#9c7fbc');box(a-5,b-1,3,5,ink);box(a+2,b-1,3,5,ink);
  box(a-3,b-3,2,1,'#ffbd84');box(a+1,b-3,2,1,'#ffbd84');
  disk(a,b+9,8,2,'#0916287b')
 }else if(way==='bud'){
  for(let j of [-1,1]){
   let u=a+j*10,v=b+5+Math.sin(t/520+j);
   disk(u,v+4,6,3,'#2f5949');box(u,v,4,4,'#9ad27c');disk(u,v-3,4,5,'#a44a72');
   box(u-2,v-6,3,5,'#efa59d');box(u,v-7,1,3,honey)
  }
 }else{
  const x=a+8,y=b+7+Math.round(Math.sin(t/220));
  for(let j of [-1,1])for(let n=-1;n<=1;n++)beam(x+j*4,y+n*3,x+j*7,y+n*3+1,ink,2);
  disk(x,y,6,6,ink);disk(x,y,5,4,'#218caa');box(x-3,y-2,2,4,'#90e9ef');box(x-3,y+4,5,2,gold);
  for(let j=0;j<3;j++)box(a-7+j*4,b+1+j*2,2,1,'#adf9ff')
 }
 return true
}

// A short view on the first ride only. No extra movement is committed
// during the crossing and the other platform is already a safe save point.
function cableView(t,u){
 const d=s.room===ridge.id?u:1-u;
 ctx.save();
 const sky=ctx.createLinearGradient(0,0,0,352);
 sky.addColorStop(0,'#101a46');sky.addColorStop(.36,s.phase?'#ea887e':'#786a9a');
 sky.addColorStop(.64,'#fec693');sky.addColorStop(1,'#434f7d');box(0,0,544,352,sky);
 glow(373,103,88,'#ffe8b4',.52);disk(373,103,37,37,'#fff0c4');
 for(let i=0;i<65;i++)star((i*97)%540,(i*29)%112,'#fff1df9b',i%9?0:1);
 for(let i=0;i<16;i++)box((i*79+1000-d*24)%640-85,78+8*(i%8),28+7*(i%7),1+i%3,'#ffd2a962');
 for(let z=0;z<3;z++){
  const c=['#816484','#503e6b','#282c54'][z];
  for(let i=-1;i<9;i++){
   const px=Math.round(i*90+(z%2)*40-d*(z+1)*21);
   const h=124+z*52+salt(i,z)%63;
   polygon(c,px-124,347,px-54,h+48,px-30,h+36,px,h,px+24,h+22,px+43,h+27,px+122,350);
   polygon(z?'#c4939c':'#f6cac1',px-30,h+36,px,h,px+24,h+22,px+12,h+18,px+10,h+24,px-1,h+11,px-4,h+22,px-13,h+20)
  }
  if(z===1){
   const peak=410-30*d;
   polygon('#493a63',peak-111,288,peak-58,212,peak+52,212,peak+121,299,peak+11,270);
   polygon('#5e4876',peak-31,214,peak-12,235,peak+8,249,peak+17,278,peak+52,213);
   skyFort(peak,214,'#493a63','#ffdc88',true)
  }
 }
 for(let i=0;i<30;i++){
  const x=(i*89+1000-d*144)%710-60;
  disk(x,281+i%5*7,26+i%7*8,5+i%6*2,'#a59abb35')
 }
 for(let i=0;i<42;i++){
  const px=i*15-18-(d*92)%15,py=316+salt(i,6)%36;
  for(let j=0;j<4;j++)polygon('#111a39',px-6-j*3,py-12+j*10,px,py-33+j*8,px+6+j*3,py-12+j*10)
 }
 beam(-1,213,545,76,ink,3);beam(0,220,545,83,'#563c54');
 const ax=60+420*d,by=213-ax*.25;
 ctx.save();ctx.translate(Math.round(ax),Math.round(by+45));ctx.scale(3,3);carArt(0,0,t,true);
 box(-2,-5,5,7,ink);box(-2,-5,5,2,ice);box(-1,-3,3,3,'#f3ae89');
 box(-1,-3,1,2,ink);box(1,-3,1,2,ink);box(-2,0,5,1,red);ctx.restore();
 for(let i=0;i<45;i++)box((i*77+1300-u*195)%590-22,(i*83+u*100)%351,2,2,'#faffffbd');
 const iris=ramp(Math.min(u,1-u)*8);
 box(0,0,544,Math.ceil(17+159*(1-iris)),ink);box(0,Math.floor(176+159*iris),544,177,ink);
 ctx.restore()
}
