// Field sprites use discrete pixel poses. Only the board is animated.
// Logical step positions and the atlas stay entirely in the rules layer.
const profileHero=[
 '......x..xx.....','....xxwxxswxx...','..xxswwwwwwwwxx.','.xswwwwwwwwwwwx.',
 '..xwswwwswssswxx','.xsswwswwwwwssx.','..xsbwsswwspwsx.','...xsbwsptpxpx..',
 '...xbbsptppxppx.','....xbssptpppx..','..xxmmrrrgrrx...','.xrmmxmrmmgzx...',
 '.xrmxzbsxwggx...','..xxzzbsxtbbx...','..xbzoxggogox...','..xzbbxzzbgzx...',
 '..xggxxxzgxggx..','....xxxx.xxxx...','...xxxx.xxxxx...'
];
function traveler(a,b,t,phase,step,cut){
 const side=s.face==='E'||s.face==='W',north=s.face==='N',dir=s.face==='W'?-1:1;
 const motion=Math.sin(phase*Math.PI);
 const stride=(s.steps%2?1:-1)*motion;
 const drift=Math.sin(t/310),idle=phase===1&&drift>.48?1:0;
 const bob=Math.round(motion*2+idle);
 const base=side?profileHero:north?sprites.back:sprites.hero;
 const cloth=itemLooks[s.gear[1]]?.[1],pal=cloth?{...colors,b:cloth}:colors;
 const edge=itemLooks[s.gear[0]]?.[1]||skyBlue;
 let dash=0;
 if(cut&&cut.x===s.x&&cut.y===s.y){
  const u=within01((t-cut.t)/233);
  dash=12*Math.sin(Math.PI*u);
  if(u<.55){
   ctx.save();
   for(let j=1;j<=3;j++){
    ctx.globalAlpha=(.49-j*.09)*(1-u);
    paint(base,a-cut.dx*7*j,b+13-bob-cut.dy*7*j,pal,2,dir===-1)
   }
   ctx.restore()
  }
  a+=Math.round(cut.dx*dash);b+=Math.round(cut.dy*dash)
 }
 ctx.save();ctx.translate(a,b+13);ctx.scale(dir,1);
 for(let d of [-1,1]){
  const x=Math.round(d*(side?2+stride*5:4))-3;
  const lift=Math.round(Math.max(0,d*stride)*4);
  box(x-1,-6-lift,8,6,ink);box(x,-4-lift,6,2,bronze);
  box(x,-5-lift,4,1,'#cc9561')
 }
 if(side||north){
  for(let j=0;j<15;j++){
   const v=Math.round(-16+Math.sin(t/160-j*.29)*j*.21+j*(.44-motion*.48));
   box(-5-j,v-bob,2,5,ink);box(-5-j,v-bob+1,2,3,j===12?gold:j%5===0?'#b33451':red)
  }
 }
 paint(base.slice(0,-2),side?1:0,-4-bob,pal,2);
 if(side){
  let wrist=Math.round(3-stride*5);
  box(wrist-2,-13-bob,6,8,ink);box(wrist-1,-12-bob,4,5,pal.b);
  box(wrist-1,-9-bob,4,3,colors.p);
  beam(wrist+3,-8-bob,wrist+11,-3-bob,ink,4);beam(wrist+4,-8-bob,wrist+12,-3-bob,edge,2);
  box(wrist+3,-9-bob,2,6,gold)
 }else if(north&&s.gear[0]){
  beam(-7,-5,8,-17,ink,4);beam(-7,-5,8,-17,edge,2);box(4,-17,5,4,gold)
 }
 if(s.gear[1]==='crown')paint(sprites.crown,0,-32-bob,colors,1);
 if(['dawn','gale','eclipse','emberblade','scale'].includes(s.gear[0])){
  for(let j=0;j<5;j++){
   const m=((t+j*277)%1300)/1300,x=11+Math.cos(t/357+j*28)*8;
   ctx.globalAlpha=1-m;star(x,-5-m*29,edge,j%2+1)
  }
  ctx.globalAlpha=1
 }
 if(snowCountry(rooms[s.room])){
  for(let i=0;i<5;i++){
   const q=((t+i*78)%2210)/935;
   if(q>=1)continue;
   ctx.globalAlpha=.52*(1-q);
   disk(6+q*14,-20-q*9,1+Math.floor(4*q),1+Math.floor(3*q),'#cbf6ff')
  }
 }
 ctx.restore();
 if(step&&phase>.14){
  const tile=ground(s.x,s.y),under=watery(tile)||tile==='mist';
  const x=a-step.dx*phase*16,y=b+11-step.dy*phase*16;
  ctx.save();ctx.globalAlpha=1-phase;
  if(under){ctx.translate(x,y);ctx.scale(1,.38);arc(0,0,4+14*phase,0,6.28,ice,2)}
  else for(let j=0;j<4;j++)box(x+(j-2)*(3+phase*5),y-j*phase*3,2,1,snowCountry(rooms[s.room])?ice:'#f2cc81');
  ctx.restore()
 }
}
function idleCreature(k,a,b,time,boss,id=enemies[k][5]){
 const rows=sprites[id],pal={...colors,...swatches[id]};
 const z=time+(salt(a,b)%1037),breath=Math.sin(z/315);
 if(k==='beast'){paint(rows,a,b+15+Math.round(breath*1.5),pal,3);return}
 if(['2','frost','moth','skate','phoenix'].includes(k)){
  const w=Math.max(...rows.map(p=>p.length)),h=rows.length;
  const pic=stamp('wing'+id,w,h,()=>paint(rows,w/2,h,pal,1)),mid=Math.floor(w*.325);
  const flap=Math.sin(z/(k==='phoenix'?179:k==='skate'?213:84));
  const base=b+9-h*2+Math.round(Math.sin(z/224)*2),pivot=Math.round(h*.88);
  ctx.drawImage(pic,mid,0,w-mid*2,h,a-w+2*mid,base,2*(w-mid*2),2*h);
  for(let d of [-1,1]){
   ctx.save();ctx.translate(a+d*(w-2*mid),base+pivot);ctx.rotate(d*flap*.43);
   ctx.drawImage(pic,d===1?w-mid:0,0,mid,h,d===1?-1:1-2*mid,-pivot,2*mid,2*h);ctx.restore()
  }
  return
 }
 if(k==='1'||k==='gild'){
  const bob=Math.round(Math.sin(z/287)*1.45);
  const w=Math.max(...rows.map(r=>r.length)),h=rows.length;
  const pic=stamp('blob'+id,w,h,()=>paint(rows,w/2,h,pal,1));
  ctx.drawImage(pic,a-w+bob,b+12-h*2-bob,2*w-bob*2,h*2+bob);return
 }
 if(k==='3'||k==='nettle'||k==='mother')for(let i=0;i<3;i++)box(a+12*Math.sin(z/673+i*6.9),b-(z/51+i*11)%27,2,2,'#d1f9859e');
 const hover=k==='7'||k==='hollow'||k==='c'||k==='abyss';
 const sway=Math.round(breath*(hover?3:boss?1.7:1.1));
 if(hover)paint(rows,a,b+8+sway,pal);
 else{
  const n=rows.length-3,w=Math.max(...rows.map(row=>row.length));
  const pic=stamp('idle'+id,w,rows.length,()=>paint(rows,w/2,rows.length,pal,1));
  ctx.drawImage(pic,0,n,w,3,a-w,b+6,w*2,6);
  ctx.drawImage(pic,0,0,w,n,a-w,b+6-n*2+sway,w*2,n*2-sway)
 }
}
function ripples(k,u,v,n,t){
 if(s.room===10&&k==='~'){
  let q=(n%2020+t)%2020/2020;
  if(q<.65){
   const x=u+9+n%19,y=v+17-24*Math.sin(q*4.83);
   disk(x,y,2,2,'#ff842e');box(x,y-2,1,2,honey);glow(x,y,12,'#ff7731',.38)
  }
  return
 }
 if(![0,8,12].includes(s.room))return;
 const q=(Math.sin(t/892+u*.006+v*.018)+1)*.5;
 for(let [dx,dy] of Object.values(dirs)){
  if(watery(ground(u/32+dx,v/32+dy)))continue;
  for(let j=0;j<32;j+=3){
   const offset=2+q*4+Math.sin((u+v+j)*.19+t/700)*2;
   box(u+(dx?dx>0?31-offset:offset:j),v+(dy?dy>0?31-offset:offset:j),dx?1:3,dy?1:3,q>.56?'#a2ebebaf':'#8de2eb73')
  }
 }
}
function airMotion(t,region){
 const wood=region==='woods',coast=region==='coast',heat=region==='kiln';
 ctx.save();
 if(wood||region==='village'){
  for(let i=0;i<7;i++){
   const x=(i*89+Math.sin(i+1.7+t/4102)*15-23);
   const g=ctx.createLinearGradient(x,0,x-85,270);
   g.addColorStop(0,wood?'#eaffa416':'#ffda8312');g.addColorStop(1,'#8fdede00');
   polygon(g,x,0,x+9+i*2,0,x-44,281,x-114,272)
  }
  for(let i=0;i<(wood?24:10);i++){
   const q=t/905+i*1.37;
   const x=(i*131+t*.016+Math.sin(q)*15+23)%570,y=(i*81+q*16)%386-18;
   const leaf=1+Math.cos(q*4)*1.22;
   box(x,y,leaf+1,1,wood?'#a7dd78b5':'#ffcc79ae');box(x-1,y+1,leaf+1,1,wood?'#63b477a5':'#da8742a5')
  }
  if(wood){
   for(let i=0;i<9;i++){
    const x=(i*156+t*.011)%745-95,y=64+(i*123)%280+Math.sin(i+t/2813)*18;
    const w=130+i*18;
    const veil=ctx.createRadialGradient(x,y,0,x,y,w);
    veil.addColorStop(0,'#a6ffdf15');veil.addColorStop(1,'#6497ae00');
    ctx.save();ctx.translate(0,y);ctx.scale(1,.21);ctx.translate(0,-y);box(x-w,y-w,w*2,w*2,veil);ctx.restore()
   }
  }
 }
 if(region==='vault'||region==='mine'){
  for(let j=0;j<13;j++){
   let n=salt(j+3,31),u=((t+n%5300)%5300)/1020;
   const x=n%534,y=64+(n>>12)%238;
   if(u<.63)box(x,y-95+(u/.63)**2*95,1,4,'#addfff99');
   else if(u<1){ctx.save();ctx.globalAlpha=(1-u)*2;ctx.translate(x,y);ctx.scale(1,.32);arc(0,0,(u-.63)*34,0,6.29,skyBlue,2);ctx.restore()}
  }
 }
 if(coast&&t%17900<6430){
  for(let j=0;j<3;j++){
   const x=(t%17900)*.111-32-j*35,y=53+Math.sin(t/775+j)*9+j*13;
   const wing=Math.sin(t/147+j)*4;
   for(let d of [-1,1]){beam(x,y,x+d*5,y+wing-2,'#ffe9ca',1);box(x+d*6,y+wing-2,2,1,'#99b7ce')}
  }
 }
 if(heat){
  for(let j=0;j<23;j++){
   const x=(j*121+Math.sin(t/1623+j)*18+24)%544,y=360-(t*.027+j*143)%386;
   glow(x,y,13,'#ff8345',.14);box(x,y,1,2,'#ffda89b8')
  }
 }
 ctx.restore()
}
function lowLife(t,ratio){
 if(ratio>.27)return;
 const power=(.28-ratio)/.28,breath=.54+.24*Math.sin(t/241)+.1*Math.sin(t/120);
 const vig=ctx.createRadialGradient(272,176,60,272,176,285);
 vig.addColorStop(0,'#a00a2200');vig.addColorStop(.6,'#a71a2b2a');vig.addColorStop(1,'#ff2934');
 ctx.save();ctx.globalAlpha=power*breath;box(0,0,544,352,vig);ctx.restore()
}

function sceneryEvent(kind,x,y){
 passage={kind,x,y,t:performance.now(),page:sheetId()}
}
function drawPassage(t){
 if(!passage)return;
 const {kind,x,y,page}=passage,u=within01((t-passage.t)/(kind==='freight'?1050:kind==='cable'?2350:kind==='mill'?2440:kind==='watchfire'?1210:kind==='basket'?790:568));
 if(page!==sheetId()||u===1){passage=null;return}
 if(kind==='mill'||kind==='freight')return;
 if(kind==='watchfire'||kind==='basket')return watchPassage(kind,t,u);
 if(kind==='cable')return cableView(t,u);
 const a=x*32+16-camX,b=y*32+16-camY;
 ctx.save();ctx.globalAlpha=1-u*u;
 if(kind==='embers'){
  // The last red shadow of the hit opens onto the light of the destination.
  const iris=ctx.createRadialGradient(a,b,0,a,b,24+u*390);
  iris.addColorStop(0,'#ffc27228');iris.addColorStop(.48,'#4c1628b8');iris.addColorStop(1,'#120e22');
  box(0,0,544,352,iris);glow(a,b,33+u*64,'#ed7629',.5);
  for(let i=0;i<28;i++){
   const v=(i*.319+u*.6)%1,r=(1-v)*(15+i%6*6);
   box(a+Math.cos(i*2.4+u)*r,b+14-69*v,2,i%3+1,i%2?honey:'#ff7748')
  }
 }else if(kind==='windback'){
  for(let i=0;i<8;i++){
   const angle=i*2.4+u*3,r=8+u*24;
   const px=a+r*Math.cos(angle),py=b+9-42*u+Math.sin(angle)*r*.38;
   beam(px,py,px+5*Math.cos(angle),py-4,'#89efd1',2);box(px,py,2,1,ice)
  }
 }else if(kind==='ivy'||kind==='door'){
  const door=kind==='door';
  const cx=door?272:a,cy=door?176:b;
  ctx.translate(cx,cy);
  if(door)ctx.scale(3.35,3.35);
  for(const sign of [-1,1]){
   for(let i=0;i<7;i++){
    let d=(1-ramp(u))*14+i*2;
    for(let j=0;j<d;j+=2){
     const m=sign*(3*i+ramp(u)*25+Math.sin(t/170+i+j*.22)*2);
     box(m,j-18,1,3,'#336658');
     if(j%6===0)box(m-2,j-19,5,3,j%12?'#5db76b':'#93c25e')
    }
   }
  }
  fragments(0,0,u,'#8cb450',9,.66)
 }else if(kind==='tide'||kind==='mirror'){
  shockwave(a,b,u,skyBlue);sparks(a,b,u,skyBlue,false)
 }else{
  const col=kind==='wall'?'#ab9689':gold;
  if(kind==='wall'||kind==='gate'){
   for(let d of [-1,1])for(let j=0;j<4;j++){
    const px=a+(d<0?-15:0)+d*(19+j)*ramp(u);
    box(px,b-15+j*8,15,8,ink);box(px+1,b-14+j*8,13,6,col);box(px+1,b-14+j*8,13,2,honey)
   }
  }
  fragments(a,b,u,col,19,.92);sparks(a,b,u,gold,true)
 }
 ctx.restore()
}
function rewardEffects(changes){
 const targets=Object.entries(changes).filter(([,n])=>n>0);
 if(!targets.length)return;
 pendingPrize=targets;
 requestAnimationFrame(sendPrize)
}
function sendPrize(){
 if(!pendingPrize||modal)return;
 const entries=pendingPrize;pendingPrize=null;
 if(!playing||!board.animate)return;
 const box=board.getBoundingClientRect(),[cx,cy]=focusTile(s.x,s.y);
 const X=box.left+(8.5+s.x-cx)*box.width/17,Y=box.top+(5.5+s.y-cy)*box.height/11;
 const tint={hp:'#ff8e8a',max:'#88ffd6',atk:'#ffa583',def:'#7bddff',keys:'#ffdc74',bag:'#ffc456'};
 for(const [key,amount] of entries){
  const el=key==='bag'?document.querySelector('[data-act="bag"]'):$(key);
  const dest=el.getBoundingClientRect(),dx=dest.left+dest.width*.5-X,dy=dest.top+dest.height*.5-Y;
  if(!dest.width)continue;
  for(let i=0;i<7;i++){
   const part=document.createElement('i');
   part.className='gleam';part.style.cssText='left:'+X+'px;top:'+Y+'px;color:'+tint[key];$('app').append(part);
   const frames=[];
   for(let j=0;j<=10;j++){
    const q=j/10,arc=Math.sin(q*Math.PI),x=dx*q+arc*(i-3)*8,y=dy*q-arc*(42+i*6);
    frames.push({opacity:j===10?0:1,transform:'translate('+x+'px,'+y+'px) rotate(45deg) scale('+(1.25-.68*q)+')'})
   }
   const flight=part.animate(frames,{duration:532,delay:29*i,easing:'ease-in-out'});
   flight.onfinish=flight.oncancel=()=>part.remove()
  }
  el.animate([{color:tint[key],textShadow:'0 0 15px '+tint[key]},{color:'#fff7c1',textShadow:'0 0 7px '+tint[key]},{textShadow:'none'}],{duration:686,delay:437});
  if(key==='bag')continue;
  const plus=document.createElement('span');plus.className='gainLabel';plus.textContent='+'+amount;
  plus.style.cssText='left:'+Math.min(innerWidth-43,Math.max(14,dest.left))+'px;top:'+dest.top+'px;color:'+tint[key];
  $('app').append(plus);
  const jump=plus.animate([{opacity:0,transform:'translateY(0)'},{opacity:1,offset:.2,transform:'translateY(-21px)'},{opacity:1,offset:.69,transform:'translateY(-26px)'},{opacity:0,transform:'translateY(-33px)'}],{duration:915,delay:437});
  jump.onfinish=jump.oncancel=()=>plus.remove()
 }
}
function smithStrike(code){
 const target=$('copy').querySelector('.ledgerHero .pix');
 if(!target){fx('forge');return}
 const art=document.createElement('canvas');art.width=128;art.height=92;art.className='anvil';
 art.setAttribute('aria-hidden','true');
 target.parentElement.prepend(art);
 const c=art.getContext('2d'),start=performance.now(),iconPic=littleArt('gear:'+code);
 let contact=false;
 function render(t){
  if(!art.isConnected)return;
  const u=within01((t-start)/963),v=within01((u-.245)/.69);
  if(u>=1){art.remove();return}
  const prev=ctx;ctx=c;ctx.save();
  try{
   ctx.clearRect(0,0,128,92);ctx.imageSmoothingEnabled=false;
   ctx.globalAlpha=within01((1-u)*5);
   glow(64,50,55,'#ff952d',.74*(1-v));
   if(u<.77){
    box(42,68,41,4,ink);box(44,66,37,4,'#8f96ac');box(52,54,21,12,ink);box(54,54,17,12,'#677c8d');
    polygon(ink,28,45,91,45,91,55,72,58,49,58,37,53);
    polygon('#536983',31,47,89,47,89,53,41,53);
    box(31,45,59,3,ice);box(48,42,30,4,gold);box(50,42,23,2,honey);
    ctx.save();ctx.translate(94,37);ctx.rotate(1.03*(1-ramp((u-.07)/.175))+.66*ramp(v*4));
    box(-37,-6,46,5,ink);box(-36,-5,45,3,bronze);
    box(-41,-15,19,22,ink);box(-39,-13,15,18,'#50678d');box(-39,-14,15,4,ice);box(-40,2,17,3,gold);ctx.restore()
   }
   if(u>=.245){
    if(!contact){contact=true;fx('forge')}
    sparks(63,42,v,gold,true);fragments(63,42,v,'#ffad4b',13,.6);
    const d=ramp(v*2.5);
    ctx.globalAlpha*=d;
    ctx.drawImage(iconPic,40,Math.round(24-d*22),48,48)
   }
  }finally{ctx.restore();ctx=prev}
  requestAnimationFrame(render)
 }
 requestAnimationFrame(render)
}

// A single compact stack, carried just above the right shoulder. New drops
// of a given material re-ink its total instead of spawning overlapping text.
function drawGains(t,x,y){
 if(!gainRows.length)return;
 gainRows=gainRows.filter(row=>t-row.t<1330);
 ctx.save();ctx.font='bold 13px "Microsoft JhengHei",system-ui,sans-serif';
 ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=3.5;
 const left=Math.min(x+20,396),base=Math.max(24+17*gainRows.length,y-24);
 for(let i=0;i<gainRows.length;i++){
  const row=gainRows[i],dt=Math.max(0,t-row.t);
  const b=Math.round(base-17*(gainRows.length-i-1)-(6*ramp(dt/380)));
  ctx.globalAlpha=1-ramp((dt-925)/405);
  const label=row.name+' +'+row.n;
  ctx.strokeStyle='#111529';ctx.strokeText(label,left,b);
  ctx.fillStyle=dt<100?'#fffbe8':row.color;ctx.fillText(label,left,b)
 }
 ctx.restore()
}

// Desaturate the existing pixels with a neutral ink, keeping luminance.
// Shared by the last contact in the duel and the return to the trail.
function retreatShade(w,h,amount){
 const q=within01(amount);
 if(!q)return;
 ctx.save();ctx.globalCompositeOperation='saturation';ctx.globalAlpha=q*.79;
 box(0,0,w,h,'#747474');
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=q;
 const g=ctx.createRadialGradient(w/2,h*.55,h*.17,w/2,h*.55,w*.6);
 g.addColorStop(0,'#2e0c1800');g.addColorStop(.53,'#4c101d3f');g.addColorStop(1,'#770e20dd');
 box(0,0,w,h,g);ctx.restore()
}
function drawTravelerEcho(a,b,now,t,phase){
 const e=mapEcho,age=e?Math.max(0,now-e.t):0;
 if(e&&age>=(e.kind==='rewind'?565:370))mapEcho=null;
 if(!mapEcho){traveler(a,b,t,phase,stepAnim,mapCut);return}
 const cx=e.x*32+16,cy=e.y*32+16;
 if(e.kind==='retreat'){
  // New input wins immediately. Only the tint should outlast a fresh step.
  const q=s.x!==e.x||s.y!==e.y?1:within01(age/310);
  const lurch=13*(1-ramp(q/.57))-3*Math.sin(Math.PI*within01((q-.42)/.58));
  const h=Math.sin(Math.PI*q);
  ctx.save();ctx.translate(Math.round(a+e.dx*lurch),Math.round(b+e.dy*lurch+2*h));
  ctx.rotate(-h*.11*(e.dx||1));ctx.translate(-a,-b);
  traveler(a,b,t,phase,stepAnim,mapCut);ctx.restore();
  if(q<1)for(let i=-2;i<=2;i++){
   ctx.save();ctx.globalAlpha=.66*(1-q);
   box(cx+i*(2+q*5)+e.dx*5,cy+11+e.dy*4-q*(8+i),3,2,'#e7ab88');ctx.restore()
  }
  return
 }
 const q=within01(age/565),fade=1-ramp((q-.63)/.37);
 const trail=e.path,n=trail.length-1;
 ctx.save();ctx.globalAlpha=fade;
 ctx.translate(cx,cy+10);ctx.scale(1,.42);
 for(let i=0;i<2;i++){
  const wave=within01(q*1.42-i*.27);
  if(wave>0&&wave<1){
   ctx.globalAlpha=(1-wave)*fade;
   arc(0,0,6+wave*47,0,6.29,i?ice:'#83dfff',i?1:2)
  }
 }
 ctx.restore();
 if(n){
  // Interpolate each segment separately so even a sharp turn is retraced.
  const frost={...colors,r:'#7ed4fa',w:'#c8f8ff',b:'#7eaaca',x:'#3e83be',m:'#83a7db',z:'#4169a4'};
  for(let i=3;i>=0;i--){
   const f=n*(1-ramp((q-i*.052)/.67)),j=Math.max(0,Math.ceil(f)-1);
   const [x,y]=trail[j],[u,v]=trail[j+1],w=f-j;
   const px=32*(x+(u-x)*w)+16,py=32*(y+(v-y)*w)+16;
   ctx.save();ctx.globalAlpha=(.47-.09*i)*fade*ramp(q*12);
   paint(x!==u?profileHero:y<v?sprites.back:sprites.hero,px,py+12,frost,2,u>x);ctx.restore()
  }
 }
 traveler(a,b,t,phase,stepAnim,mapCut);
 ctx.save();ctx.globalAlpha=fade;
 for(let j=0;j<16;j++){
  const f=within01(q*1.42-(j%4)*.072),angle=j*2.4-f*1.15,d=(1-ramp(f))*(27+j%7*4);
  const px=cx+Math.cos(angle)*d,py=cy-3+Math.sin(angle)*d*.75;
  ctx.globalAlpha=fade*Math.sin(f*Math.PI);
  star(px,py,j%3?'#81d9ff':ice,j%4?1:2)
 }
 ctx.globalAlpha=.66*fade;
 const turn=-Math.PI*1.72*ramp(q);
 arc(cx,cy-3,21,turn,turn+4.6,'#a5e6ff',1.5);
 beam(cx,cy-3,cx+14*Math.cos(turn),cy-3+14*Math.sin(turn),ice,1.5);
 ctx.restore()
}
