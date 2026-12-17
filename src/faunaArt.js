// One pixel matrix per creature for the map, field book, duels and final blow.
// Hand-drawn additions are anchored to centre/top of the family sprite.
// A negative layer is behind it. Mirrored pieces form e.g. two antlers.
const wildDyes={
 ochre:['#ffecac','#f8b446','#9f5428','#542d35','#8efcf5'],
 blue:['#cadbff','#638fca','#304079','#201e4b','#ffbc53'],
 chalk:['#fff5db','#e5cfb5','#9f8785','#544158','#ff765e'],
 ice:['#eaffff','#7bdcfa','#408fc5','#324879','#d2ffe3'],
 violet:['#e9cafa','#a46adc','#59366e','#351932','#ff7162'],
 royal:['#fff5af','#ffba49','#a64d38','#6c2442','#70f5ec'],
 moss:['#edffb4','#98c750','#44814d','#234544','#faae64'],
 ember:['#ffe28a','#ff883b','#de433d','#642039','#fff5a2'],
 silver:['#ffffef','#d2ecfd','#a599d2','#625984','#ffdc66'],
 coral:['#ffdab2','#fe806a','#a53449','#592849','#ffc853'],
 lilac:['#ffe0fb','#ce8ce9','#7455b8','#4b3978','#b6f69c'],
 bark:['#ffe6ac','#c18b5b','#7f4c49','#432c3c','#c6e570'],
 indigo:['#abc5ff','#7179c6','#373b7c','#211e51','#6ae5ed']
};
// Offset X, Y, pixel rows, mirror across centre, optional underlay.
const details={
 sprout:[[0,-5,'......xxx/xxx..xWPx/xWPxxPPx/.xQxQxx/..xxQx/...xQx']],
 flame:[[0,-5,'....P/...PP/..PP..P/.PPWPPP/PPWWWPPQ/PPWWPPQQ']],
 crystal:[[0,-6,'.....x/..x.xWx.x/.xWxWWPxPx/.xPWPPPxPx/xWPxPPQxQx/.xPQPQxQx/..xxQxx']],
 jewel:[[0,-4,'..xxxxx/.xWPPWWx/xWPPPPPWx/.xWPQPPx/..xQQQx/...xxx'],[-8,3,'..P/.WP/PPP/.WP/..P',1]],
 crown:[[0,-5,'x.....A.....x/xW...xWx...Wx/xPP.xPPPx.PPx/.xPPPPPPPPPx/.xQQQAQQQQQx/.xWWPPPPPWWx/..xxxxxxxxx'],[-7,5,'xx/xPx/xQx/xx',1]],
 claws:[[-6,6,'...xx/..xWPx/.xWPx/xWPx/xWx/xPxx/.xxx',1,1]],
 forktail:[[0,6,'...xQx/...xPx/..xPQPx/.xPx.xPx/xWx...xWx/xx.....xx',0,1],[-7,0,'xx/xQx/xPQx/xPPQx',1]],
 lamp:[[0,6,'.xQx/.xPx/xxxxx/xAAAx/xAWAx/xAAAx/xxxxx/.xPx',0,1]],
 needles:[[-4,-3,'x/xPx/.xWx/.xPPx/.xQPQx',1],[0,-4,'..x/.xWx/.xPx/xPPPx/xQQQx']],
 veil:[[-6,3,'.xP/.xW/xPW/x.P/xWP/xPP/.xW/.xP/xWP/xP/xW/.x',1],[0,4,'WWP..PWW/.PPWWPP/..xPPx']],
 log:[[0,-3,'...xxxxxxx/..xWWPPPPPx/.xPQQPWWPQQx/xQPWWPQQPPQQx/xQPWPPQPWPQQx/xQQPPWWPPQQQx/xxxxxxxxxxxxx'],[-5,6,'WPx/WQx/PQx/.PQ/.xQ/..x',1]],
 lance:[[-7,-5,'..x/.xWx/.xWx/xWWPx/xPPPx/.xQx/.xAx/..Q/..Q/..Q/..Q/..Q/..Q/.xPPQ/.xQQP/..Q/..Q/..x']],
 scimitars:[[-7,2,'x/xW/xWP/xWP/.xWP/.xWP/..xWP/..xWP/.xxPPxx/..xAAQQQ/...xQQ',1]],
 coffin:[[4,-3,'..xxxxx/.xWWPPPx/xWQQQQQQx/xPQAAQQQx/xPQQAQQQx/xPQQAQQQx/xPQQQQQQx/xPQQQQQQx/xPQQQQQQx/xPQQQQQQx/xPPPPPPPx/.xxxxxxx',0,1]],
 antlers:[[-6,-6,'.x...x/xPx.xPx/xPx.xP/.xPPP/.xQPxxP/..xQPPx/...xQQP/....xQx',1]],
 pavise:[[-5,5,'..xxxxx/xxWWPPPxx/xWPPQPPPx/xWPQAQPPx/xWQAAAQPx/xWPQAQPPx/xWPPQPPPx/.xPPQPPx/.xQQQQQx/..xPAQx/...xQx/....x']],
 torch:[[-7,-4,'...A/..AA.A/.AAAPA/PAWAAAP/PAWWAAP/.PAAAP/.xxxxx/..xQx/..xPx/...Q/...Q/...Q/...Q/...Q/..xPx/..xQx/...Q']],
 mitre:[[0,-4,'....x/...xWx/..xWPWx/.xWPAPWx/xWPAAAPPx/xWPPAPPPx/xWPPAPPPx/xQQQQQQQx/.xxxxxxx']],
 column:[[-6,-4,'xxxxxxx/xWPPPQx/.xWPQx/.xWPQx/.xWPQx/.xWPQx/xPPPPPx/xxxxxxx',1,1]],
 chimney:[[-5,-6,'.PPWP/.QQQQ/..xQx/..xQx/.xAAPx/.xPAQx/.xPPQx/.xQQQx',1],[0,7,'xxxxxxx/xAxAxAx/xAxAxAx/xxxxxxx']],
 summit:[[0,-6,'......x/...x.xWx...x/..xWxWWWx.xWx/.xWWWWWWWxWWPx/xWWPWWPWWWWPPPx/xPPPPPQPPWPPQPQx/.xPPQQQQQQQQQQx',0,1]],
 satchel:[[1,-3,'..xxx/..xPAx/..xQx/..xPx/.xPPPx/.xQQQx/..xxx'],[3,8,'xxxxxxx/xWWWWWx/xPWQWPx/xQPAPQx/xQQQQQx/xxxxxxx']],
 candles:[[-6,4,'..A/.AWA/..P/.xWx/.xPx/.xPx/xPPPx/.xQx',1]],
 hood:[[0,-3,'....xxx/...xPQPx/..xPPQPPx/.xPPQQQPPx/xPPQQQQQPPx/xPQxxxxxQPx/xQx.....xQx/Qx.......xQ'],[-5,5,'xQx/xQx/xPx/xQx/xPQ/.xP/..Q',1]],
 halo:[[0,-4,'..PPWWWWPP/.WP......PW/.PP......PP/..QQPPPPQQ'],[-5,5,'xA/AQ/..A/AQ/.A',1]],
 anchor:[[0,7,'...xPx/..xWPQx/...xPx/xx.xPx.xx/xPxxPxxPx/xWPQPQPPx/.xWPPPPx/..xxQxx/....x']],
 mane:[[-7,4,'W/PWP/PQWP/WQPPW/.WPQP/.WQWP/..WPQ/...WP',1,1]],
 chain:[[0,5,'PP.........PP/QAx.......xAQ/.xPPx...xPPx/...xPQxQPx/.....xPx/....xAAAx/....xAQAx/.....xxx']],
 wings:[[-7,-4,'W/WP/.WP/WPPQ/WPPPQ/.WPPPQ/..WPPQ/...WPPQ/....WQx',1,1]],
 rampart:[[0,-2,'xxx..xxx..xxx/xWx..xWx..xWx/xWxxxxWxxxxWx/xPPPPPPPPPPPx/xQPPQQAQQPPQx/.xxxxxxxxxxx'],[-6,5,'xxxxx/xWPQx/xWPQx/xWPQx/xWPQx/xQPQx/.xxx',1]],
 halberd:[[-7,-5,'...x/..xWx/x.xPx..x/xWxPx.xP/xWWPPPPx/xPQPPQx/xx.xQx/...xP/...xQ/...xP/...xQ/...xP/...xQ/..xAQx/...xQ/...xP/...xQ/...xP']],
 bough:[[-6,-4,'..AA.AA/AAAAAPAA/.APAPAA/.xQPQxx/..xPQx/...xPQx/....xQx',1]],
 sails:[[-4,-5,'....x/...xW/..xWP/.xWPP/xWQPQ/xPQQQ/xPQ.Q',1,1]],
 rivet:[[-6,1,'x./Wxx/PWQx/xQQx/.xx/xPPx/xWAx/xQQx/.xx',1],[0,1,'.xxx/xWWPx/xPAPx/xQQQx/.xxx']],
 pincers:[[0,-6,'x.......x/xW.....Wx/xPPx.xPPx/.xWPxPQx/..xWPQx/..xQPQx/...xQx']],
 tendrils:[[-7,-2,'..WPx/.xQ.Px/xQ..Qx/xP..x/.xQx/..xP/..xQ/.xQx/xAx',1]],
 bloom:[[0,-4,'..xxx...xxx/.xWPQx.xWPQx/xWAAPQxQAAPPx/.xPPQQQQPPPx/..xxQPPPQxx/....xAAAx'],[-6,2,'xxxx/WAPQx/PAQQx/xPPQx/.xxx/PPPQ/AAxQ/PPQx',1]],
 saw:[[0,-6,'..x/..W/.WP/..P/.WPW/..P/.WPW/..Q']],
 moon:[[0,-5,'...AA./.AA...A/AA...../AA...../.AAA..A/..AAAA'],[-7,0,'WP/WPQ/.WPPQ/..WPPQ',1]]
};
function makeWildSprites(){
 for(const {row,family,shape,palette} of Object.values(bestiary)){
  if(!shape)continue;
  const base=enemies[family][5],skin=row[5],body=sprites[base];
  const [W,P,Q,Z,A]=wildDyes[palette];
  swatches[skin]={...swatches[base],w:W,s:P,b:Q,z:Z,l:P,k:Q,u:Q,v:P,m:Z,r:P,o:Q,g:A,W,P,Q,A};
  const cells=new Map();
  const layer=([dx,dy,pattern,mirror])=>{
   const rows=pattern.split('/'),width=Math.max(...rows.map(r=>r.length));
   rows.forEach((r,y)=>[...r].forEach((p,i)=>{
    if(p==='.')return;
    const x=dx+i-Math.floor(width/2);
    cells.set(x+','+(y+dy),p);if(mirror)cells.set(-x+','+(y+dy),p)
   }))
  };
  const extras=details[shape];
  for(const piece of extras)if(piece[4])layer(piece);
  layer([0,0,body.join('/')]);
  for(const piece of extras)if(!piece[4])layer(piece);
  const points=[...cells.keys()].map(k=>k.split(',').map(Number));
  const radius=Math.max(...points.map(([x])=>Math.abs(x))),y0=Math.min(...points.map(([,y])=>y)),y1=Math.max(...points.map(([,y])=>y));
  sprites[skin]=Array.from({length:y1-y0+1},(_,i)=>Array.from({length:radius*2+1},(_,j)=>cells.get(j-radius+','+(y0+i))||'.').join(''))
 }
}
makeWildSprites();

// Read behaviour directly from the monster, never from a damage forecast.
// Slimes compress, guards raise their shields, and
// opening attackers tuck in before the pounce. Nothing advances the turn.
function alertCreature(o,a,b,t,boss){
 const [,,,,ability,skin]=o.profile;
 const dx=s.x-o.x,dy=s.y-o.y,range=Math.abs(dx)+Math.abs(dy);
 const near=range<=2&&!s.spared[o.id],look=Math.sign(dx);
 const slime=o.k==='1'||o.k==='gild';
 const windup=near&&ability==='先攻';
 const braced=near&&['4','5','9','rime','Y','warden'].includes(o.k);
 const breath=still?0:Math.sin(t/170),idle=still?0:Math.sin(t/470+o.id);
 const recoil=near&&slime&&!windup&&o.species!=='regent';
 const tall=sprites[skin].length>18;
 const size=o.species==='regent'?1.1:tall?.86:1;
 const crouch=recoil?.65:windup?.8+.045*breath:braced?.92:1;
 ctx.save();
 ctx.translate(a+look*(windup?3:recoil?-3:braced?1:0),b+12);
 ctx.scale(size*(recoil?1.13:1),size*crouch);ctx.translate(-a,-b-12);
 idleCreature(o.k,a,b,t,boss,skin);
 ctx.restore();
 if(braced){
  const side=look||-1,x=a+side*9,y=b-4+Math.round(idle);
  disk(x,y,6,8,ink);disk(x,y,5,7,'#c39254');disk(x,y,4,6,'#344768');
  box(x-4,y-1,9,2,'#d6b06a');box(x-1,y-6,2,12,honey);box(x-1,y-1,3,3,'#e98751')
 }
 if(windup){
  for(let i=0;i<2;i++){
   const off=(still?3:(t/42+i*5)%10);
   box(a-(look||1)*(10+off),b+i*3-6,3,1,'#fae2b5')
  }
 }
 if(o.species==='cinder'||o.species==='furnace'||o.species==='vigil'){
  for(let i=0;i<3;i++)box(a+5*Math.sin(t/450+i*4),b-10-(t/64+7*i)%20,2,2,'#ffaf55')
 }else if(o.species==='prism'||o.species==='quicksilver'){
  star(a-6,b-7+Math.round(idle),ice,still||idle>.5?2:1)
 }
 if(!near&&!boss&&o.species==='1'&&idle>.65)box(a+6,b+2,2,2,ice)
}

function meadowWings(x,y,u,v,t,n){
 if(s.room!==0&&s.room!==forest.id)return;
 const biome=rooms[s.room].style[y*rooms[s.room].w+x];
 if(![0,1,3,11].includes(biome))return;
 const id=keyAt(x,y);
 if(n%(rookeries.has(id)?5:28)||quietGrove(id))return;
 const j=t/840+n%407,flap=still?2:Math.round(1+Math.sin(t/98+n));
 const a=u+16+Math.sin(j)*7,b=v+11+Math.sin(2*j)*4;
 const c=s.phase?'#ffb79e':'#aee4ce';
 box(a,b,1,3,'#333359');
 for(const d of [-1,1]){
  box(a+d*(flap+1),b-1,flap?2:1,2,c);
  box(a+d,b+1,1,1,honey)
 }
}
