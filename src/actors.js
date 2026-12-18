// Side-view actor rig. All positions are local to the actor's feet.
// The arm and scarf have independent attack poses. Monster bodies use the
// same silhouettes and colours as the field guide.
const battleHead=[
 '.........x..x.....',
 '.....xx.xwxxwx....',
 '...xxwwxwwwwsxxx..',
 '.xxswwwwwwwwwwwwx.',
 '..xswwwswwwwswsx..',
 'xxswwsswwwswwswwx.',
 '.xsswswwwsswswwssx',
 '..xbswswspxwpxwsx.',
 '.xbsbsxspptpppsx..',
 '..xbxptppppxwpx...',
 '..xxbsttpppxlpx...',
 '...xsbxtpppxzpx...',
 '....xxxttppppppx..',
 '.....xxtttppppx...',
 '.......xxxxxxx....'
];
const battleTunic=[
 '...xxrrrrrrgxx..',
 '..xmsmmmmmgyrx..',
 '.xwssxzzzbsogx..',
 '.xssbgxwbzbgzx..',
 '.xbbgxbswgxzbx..',
 '..xxzzxbsgxzzx..',
 '..xzzzxooogyox..',
 '..xmbxbrrrggmx..',
 '.xrzbxbszbgzbx..',
 '.xzzxbzzzgzzbgx.',
 'xzgxxgggxxgggxx.',
 'xxx..xxx..xxx...'
];
const battleSlime=[
 '............xx.........',
 '...........xlwx........',
 '.........xxlwlx........',
 '.......xxwlllklxx......',
 '.....xxwwwllllllkxx....',
 '....xwwlllllllllllkx...',
 '...xwlllwwlllllllllkx..',
 '..xwllwwlllllllkllllkx.',
 '.xwllwwllllllllkkllklx.',
 '.xlllwlxxllllxxllklklkx',
 'xwlllllxwllllxwllkkllkx',
 'xllllllxxllllxxlllkkklx',
 'xllppplxxllllxxpppkkzkx',
 'xkllllllllllllllkkklkzx',
 'xkllkllllxxlllkkklkkkzx',
 '.xklkkkkkkkkkkklkkkzzx.',
 '..xzzkkkkkkkkkkkzzzzx..',
 '....xxxxxxxxxxxxxxx....'
];
const within01=v=>Math.min(1,Math.max(0,v));
function ramp(v){const n=within01(v);return n*n*(3-2*n)}
function beam(x,y,X,Y,c,w=1){
 const n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))||1;
 for(let j=0;j<=n;j++)box(x+(X-x)*j/n,y+(Y-y)*j/n,w,w,c)
}
function arc(x,y,r,from,to,color,width=2){
 ctx.beginPath();ctx.arc(x,y,r,from,to);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
}
function tintPalette(p,shine){
 return shine?Object.fromEntries(Object.keys(p).map(k=>[k,k==='x'?'#b25966':'#ffffef'])):p
}
function weapon(b,angle,backhand=false,foe=false){
 const tool=b.d.kit[0],col=foe?'#ed7873':b.edge;
 ctx.save();ctx.rotate(angle);
 const hammer=!foe&&tool==='hammer',axe=!foe&&tool==='axe';
 const len=foe?47:tool==='sprout'?30:tool==='fang'?31:tool==='scale'?49:42;
 box(-10,-2,23,5,ink);box(-9,-1,21,3,bronze);box(-11,-2,4,5,gold);
 if(hammer||axe){
  box(6,-2,len-5,5,ink);box(6,-1,len-6,2,bronze);box(12,-2,3,4,gold);
  if(hammer){
   box(24,-15,18,31,ink);box(26,-13,14,27,col);box(29,-13,7,27,'#344467');
   box(24,-14,18,3,ice);box(24,11,18,3,gold);star(32,0,ice,3)
  }else{
   polygon(ink,19,-8,35,-5,46,-16,45,14,27,22,18,14,30,9);
   polygon(col,21,-6,36,-3,44,-12,42,13,26,19,21,15,32,10);
   polygon(ice,44,-11,44,12,27,20,39,11);box(33,-5,4,12,gold)
  }
 }else{
  const w=tool==='scale'?6:4;
  polygon(ink,5,-w, len-6,-w,len+3,0,len-6,w+1,5,w+1);
  polygon(col,6,1,len,0,len-7,w-1,6,w-1);
  polygon(ice,6,0,6,-w+2,len-7,-w+2,len,0);
  box(8,0,len-17,1,'#467197');box(5,-9,4,19,ink);box(6,-8,2,17,gold);
  box(5,-2,6,5,bronze);box(6,-1,4,3,col);
  if(!backhand)star(len-7,-2,honey,2)
 }
 ctx.restore()
}
function swordsman(b,x,y,t,motion){
 const {stride,swing,hurt,blink,defend,fade,load=0}=motion;
 const style=weaponClass(b.d.kit[0]),isHeavy=style==='hammer'||style==='axe';
 const d=b.d,armor=d.kit[1],trim=itemLooks[armor]?.[1]||'#7797be';
 const head=tintPalette(colors,blink),kit=tintPalette({...colors,b:trim,s:armor?trim:colors.s},blink);
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.globalAlpha*=fade;
 const bob=still?0:Math.round(Math.sin(t/170)*1.1),lean=Math.round(stride*8-hurt*6-load*6);
 for(let side of [-1,1]){
  const foot=Math.round(side*(9+stride*8+load*3)),knee=foot+(side===1?3:2);
  beam(side*4,-19,knee,-11,ink,8);beam(knee,-11,foot,-5,ink,8);
  box(foot-1,-6,13,6,ink);box(foot+1,-5,9,3,bronze);box(foot,-7,8,2,gold);
  box(knee+2,-12,5,4,side>0?'#526689':'#26325a')
 }
 ctx.translate(lean,Math.round(bob+stride*4+defend*2+load*3));
 // Fluttering split tails with a contrasting gold hem
 for(let i=0;i<37;i++){
  const u=i/36,dy=still?0:Math.sin(t/130-u*6)*4*u;
  let v=-37+u*11+dy-stride*17*u,x0=-9-i;
  box(x0,v,2,10-u*5,ink);box(x0,v+1,2,6-u*3,red);
  box(x0,v+6,1,2,'#8f2246');if(i===31||i===32)box(x0,v+1,2,5,gold)
 }
 if(['fang','gale','dawn'].includes(d.kit[0])){
  const lift=b.active?.extra?1:-1;
  ctx.save();ctx.translate(-7+23*stride,-27+lift*9*swing);
  weapon(b,-2.8+(2.87+lift*.35)*swing-load*.45,true);ctx.restore()
 }
 paint(battleTunic,0,-14,kit,2);
 paint(battleHead,stride*3,-34,head,2);
 if(armor==='crown')paint(sprites.crown,3,-56,kit,2);
 if(d.kit.includes('mask'))paint(sprites.mask,8,-35,kit,1);
 box(-9,-38,23,4,blink?ice:red);box(0,-34,15,2,'#ab2345');box(9,-38,4,3,gold);
 const thrust=style==='knife';
 const elbow=2+stride*8,handX=13+stride*10+5*swing+(thrust?7*swing:0)-load*12;
 const handY=-24-stride*10+(thrust?1:isHeavy?12:7)*swing-defend*9-load*(isHeavy?25:9);
 let angle=-.65-stride*1.08+2.14*swing-defend*.88-load*1.45;
 if(thrust)angle=-.65+.55*swing+.53*load-defend*.72;
 if(isHeavy)angle=-.84-1.53*load-1.14*stride+(style==='axe'?2.38:2.55)*swing-defend*.69;
 if(style==='pair'&&b.active?.extra)angle+=stride*(2.6-3.34*swing);
 beam(elbow-7,-31,handX-3,handY-4,ink,9);beam(elbow-5,-30,handX-2,handY-3,trim,5);
 ctx.save();ctx.translate(Math.round(handX),Math.round(handY));
 if(d.kit[0]==='scale'){
  let rage=1-(b.current?.life??d.start)/d.maximum;
  glow(17,-11,20+30*rage,'#ff3822',.23+rage*.5);
  for(let i=0;i<rage*19;i++)box(9+(i*13)%24,-8-((t/19+i*7)%25),2,3,i%3?red:gold)
 }
 weapon(b,angle);
 if(!still&&['rune','pair'].includes(style)){
  const points=d.kit[0]==='dawn'?9:4;
  for(let i=0;i<points;i++){
   const q=(i/points+t/1260)%1;
   const dist=18+20*Math.sin(i*1.75)**2;
   const x=Math.cos(angle)*dist+Math.sin(q*4.5+i)*5,y=Math.sin(angle)*dist-19*q;
   if(q<.67)star(x,y,b.edge,i%3?1:2)
  }
 }
 box(-5,-4,10,10,ink);box(-3,-3,6,6,bronze);box(-3,-3,6,2,gold);ctx.restore();
 if(defend||armor==='mirror'||armor==='basalt')buckler(15,-23,trim,armor==='basalt'?1.3:.94);
 ctx.restore()
}
function buckler(x,y,c,factor){
 ctx.save();ctx.translate(x,y);ctx.scale(factor,factor);
 polygon(ink,-12,-10,0,-15,12,-10,10,5,0,15,-10,5);
 polygon(gold,-10,-9,0,-12,10,-9,8,4,0,12,-8,4);
 polygon(c,-8,-8,0,-10,8,-8,6,3,0,9,-6,3);
 polygon('#10274788',0,-10,8,-8,6,3,0,9);star(0,-2,ice,5);ctx.restore()
}
function monster(b,x,y,t,pose){
 const {stride,swing,hurt,blink,defend,fade}=pose;
 const d=b.d,k=d.k,id=d.ability==='蛻殼'&&b.hit>=0?enemies[k][5]:d.skin,pic=sprites[id];
 const light=b.accent,pal=tintPalette({...colors,...swatches[id]},blink);
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.globalAlpha*=fade;
 if(d.spar){
  ctx.scale(2.15,2.15);ctx.rotate(.12*hurt-.1*stride);
  personArt(d.spar,0,-12,t);
  const u=-7-swing*13;
  beam(-5,-10,u,-24+swing*16,ink,4);beam(-5,-10,u,-24+swing*16,honey,2);
  if(blink)glow(0,-16,18,ice,.55);
  ctx.restore();return
 }
 let idle=still?0:Math.sin(t/145),phase=b.current?.phase||0;
 let scale=d.boss||k==='beast'?5:['wyrm','6','8','9'].includes(k)?5:4;
 if(k==='1'||k==='gild'){
  let squash=1-.24*stride+.17*swing-.21*hurt+idle*.032;
  const body=id.startsWith('wild_')?pic:battleSlime;
  const w=Math.max(...body.map(r=>r.length)),h=body.length;
  const jelly=stamp('jelly'+id+Number(!!blink),w,h,()=>paint(body,w/2,h,pal,1));
  const width=Math.round((body===battleSlime?26:w*2.1)/squash),height=Math.round((body===battleSlime?40:h*4.2)*squash);
  ctx.drawImage(jelly,-width,-height,width*2,height);
  if(k==='gild')star(4,-height*.74,honey,4);
  ctx.restore();return
 }
 if(['2','frost','moth'].includes(k)){
  const flap=still?0:Math.sin(t/48)*.5;
  for(let z of [-1,1]){
   ctx.save();ctx.scale(z,1);ctx.rotate(flap+.66*stride);
   polygon(ink,1,-1,17,-17,23,-16,38,-28,45,-3,34,-6,26,3,18,-1,11,7);
   polygon(pal.u,4,-1,19,-15,24,-13,36,-23,42,-6,32,-9,25,0,17,-4,11,4);
   beam(9,-3,35,-21,pal.v,2);beam(21,-12,25,-2,pal.v,2);ctx.restore()
  }
  paint(pic,0,12,pal,3);ctx.restore();return
 }
 if(k==='7')ctx.globalAlpha*=.82;
 if(['3','nettle','mother'].includes(k)){
  for(let j=0;j<12;j++)box(25*Math.cos(j*4+t/500),-20-((j*13+t/25)%56),2,2,'#c6f68e')
 }
 if(k==='6'){
  for(let sign of [-1,1]){
   let u=sign*31-(sign<0?16*stride:0),v=-29-25*stride+35*swing;
   box(u-10,v-12,22,25,ink);box(u-8,v-10,18,20,pal.b);box(u-8,v-10,15,5,pal.s);box(u-5,v,13,4,gold)
  }
 }
 if(k==='b'){
  glow(0,-69,42,'#7fffee',.43+stride*.32);
  for(let i of [-1,1]){beam(13*i,-63,36*i,-90,gold,3);beam(30*i,-83,29*i,-94,gold,3);star(36*i,-90,ice,3)}
 }
 if(phase){
  glow(0,-35,73,b.accent,.39);
  for(let j=0;j<14;j++)box(42*Math.sin(j*4),-((j*17+t/9)%87),2,4,phase===2?b.accent:gold)
 }
 if(k==='8'){
  paint(pic.slice(7),0,0,pal,5,true);
  for(let h=0;h<2;h++){
   let bite=Number(!!b.active?.second)===h?stride:0;
   paint(pic.slice(0,7).map(a=>{const m=Math.floor(a.length/2);return h?a.slice(m):a.slice(0,m+1)}),-20+h*39-bite*20,-24-bite*6,pal,5,true)
  }
 }else{
  const knight=['4','5','9','Y','warden','rime','winter'].includes(k);
  if(knight&&stride){
   ctx.save();ctx.translate(-19-14*stride,-29);ctx.scale(-1,1);weapon(b,-.4-stride*1.6+2.45*swing,false,true);ctx.restore()
  }
  if(k==='mimic'){
   paint(pic.slice(6),0,0,pal,4);paint(pic.slice(0,6),0,-27-18*stride+15*swing,pal,4)
  }else{
   const w=Math.max(...pic.map(r=>r.length)),h=pic.length;
   const frame=stamp('mobSide'+id+Number(!!blink),w,h,()=>paint(pic,w/2,h,pal,1,true));
   const width=Math.round(w*scale*(1+hurt*.05)),height=Math.round(h*scale*(1-hurt*.1+idle*.015));
   if((k==='phoenix'||k==='skate')&&!still){
    const part=Math.floor(w*.34),spread=Math.round(width*part/w);
    const flap=Math.sin(t/(phase===2?61:129))*.31;
    ctx.drawImage(frame,part,0,w-part*2,h,-width/2+spread,-height,width-2*spread,height);
    for(let side of [-1,1]){
     ctx.save();ctx.translate((width/2-spread)*side,-height*.7);ctx.rotate(side*flap);
     ctx.drawImage(frame,side<0?0:w-part,0,part,h,side<0?-spread:0,-height*.3,spread,height);ctx.restore()
    }
   }else ctx.drawImage(frame,-Math.round(width/2),-height,width,height)
  }
  if(knight&&!phase&&stride<.3)buckler(-24,-21,k==='4'?'#6d7391':k==='5'?red:'#474c74',defend?1.65:1.25);
 }
 ctx.restore()
}
function sweep(x,y,flip,c,fade,thick=1){
 ctx.save();ctx.translate(x,y);ctx.scale(1,flip?-1:1);ctx.globalAlpha*=fade;
 polygon(c,-50,37,-15,1,24,-24,65,-41,21,-16,-9,6);
 polygon(ice,-55,40,-8,0,18,-16,65,-41,15,-10);
 beam(-28,11,16,-22,c,thick);beam(2,3,36,-17,honey);ctx.restore()
}
function sparks(x,y,v,c,big){
 if(v<=0||v>=1)return;
 ctx.save();ctx.globalAlpha*=1-v*v;
 const size=big?53:30;
 for(let j=0;j<(big?32:17);j++){
  let a=j*5.75,r=(.23+(j*31%17)/20)*size,dx=r*Math.cos(a),dy=r*Math.sin(a),h=v**.65;
  let u=x+dx*h,w=y+dy*h+v*v*11;
  beam(u,w,u-dx*(1-v)*.27,w-dy*(1-v)*.27,[ice,c,honey,c][j%4],j%3?1:2)
 }
 if(v<.45)star(x,y,ice,Math.round((1-v*2)*24));ctx.restore()
}
function wardGlow(x,y,v,c){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=1-v;
 for(let j=0;j<6;j++){
  let a=j*1.0472,r=28+v*9;
  beam(r*Math.cos(a),r*Math.sin(a),r*Math.cos(a+1.0472),r*Math.sin(a+1.0472),c,2)
 }
 glow(0,0,38,c,.44*(1-v));ctx.restore()
}
function dissolve(b,v,X,Y){
 let id=b.d.skin,pic=sprites[id],p={...colors,...swatches[id]};
 ctx.save();ctx.globalAlpha=within01((1-v)*1.6);
 for(let i=0;i<pic.length;i++)for(let j=0;j<pic[i].length;j++){
  const col=p[pic[i][j]];if(!col)continue;
  const n=salt(i+1,j+5),w=3+v*3,drift=b.lastHit?.overkill?2:1;
  let x=X+(j-pic[i].length*.5)*w+v*((n%76)-21)*drift;
  let y=Y+(i-pic.length)*w-v*(23+n%64)+v*v*35;
  box(x,y,3,3,n%3===1?honey:col)
 }
 ctx.restore()
}
