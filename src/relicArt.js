// The inventory and acquisition scene use the same 24 × 24 sprites.
// Each material has a five-step ramp from occlusion to specular light.
const relicDyes={
 G:['#63354a','#ac5730','#ea983d','#ffcf64','#fff4bb'],
 S:['#24305b','#475882','#7997bb','#b6d7e8','#f9ffff'],
 W:['#4e2a3c','#874039','#b85936','#e49350','#ffc983'],
 R:['#601d45','#a9234d','#e7374d','#ff7665','#ffdd97'],
 P:['#4a235d','#804176','#d368a5','#ffa9c7','#fff0e4'],
 A:['#16385c','#186482','#23acb5','#76ece0','#effff4'],
 B:['#252267','#3b49a7','#497ee1','#79c5ff','#e0ffff'],
 V:['#351d58','#613799','#9151dc','#d9a0ff','#fff1ff'],
 L:['#163e43','#226452','#439858','#9cd35f','#e4ff99'],
 I:['#593450','#9f6663','#d0a37c','#f5d8a0','#fffada'],
 X:['#121126','#1d1e38','#303057','#494c74','#a193c4']
};
function drawHeirloom(id){
 const px=Array.from({length:24},()=>Array(24).fill(''));
 const dot=(c,x,y)=>{x=Math.round(x);y=Math.round(y);if(px[y]&&x>=0&&x<24)px[y][x]=c};
 function rect(c,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(c,x+i,y+j)}
 function path(c,...v){
  for(let i=0;i<v.length-2;i+=2){
   const x=v[i],y=v[i+1],a=v[i+2]-x,b=v[i+3]-y,n=Math.max(1,Math.abs(a),Math.abs(b));
   for(let j=0;j<=n;j++)dot(c,x+j*a/n,y+j*b/n)
  }
 }
 function shape(c,...v){
  for(let y=0;y<24;y++){
   let xs=[];
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
    if((v[i+1]>y)!==(v[j+1]>y))xs.push(v[i]+(y-v[i+1])*(v[j]-v[i])/(v[j+1]-v[i+1]))
   }
   xs.sort((a,b)=>a-b);
   for(let i=0;i<xs.length;i+=2)for(let x=Math.ceil(xs[i]);x<=xs[i+1];x++)dot(c,x,y)
  }
  path(c,...v,v[0],v[1])
 }
 function oval(c,x,y,w,h=w){
  for(let j=-h;j<=h;j++){
   const a=Math.round(w*Math.sqrt(1-j*j/(h*h)));
   rect(c,x-a,y+j,2*a+1,1)
  }
 }
 function jewel(m,x,y,w,h=w){
  oval(m+0,x,y,w,h);oval(m+2,x,y,w-1,h-1);
  if(w>2&&h>2)oval(m+3,x-1,y-1,w-2,h-2);
  dot(m+4,x-1,y-1);if(w>3)path(m+4,x-2,y-1,x-1,y-2,x,y-2)
 }
 function flare(x,y,m='G'){rect(m+3,x-2,y,5,1);rect(m+3,x,y-2,1,5);dot(m+4,x,y)}
 function leaf(x,y,d=1){
  shape('L1',x,y,x+d,y-3,x+5*d,y-4,x+4*d,y-1);path('L3',x,y,x+4*d,y-3);dot('L4',x+2*d,y-2)
 }
 function rose(m,x,y){
  for(const [a,b] of [[0,-3],[3,-1],[2,2],[-2,2],[-3,-1]])jewel(m,x+a,y+b,2);
  jewel('G',x,y,2)
 }
 function stick(m,x,y,u,v){
  for(let i=-1;i<=1;i++)path(m+(i===-1?3:i===0?2:0),x+i,y,u+i,v)
 }
 function flame(m,x,y){
  shape(m+1,x-5,y-1,x-6,y-5,x-4,y-9,x-3,y-6,x,y-11,x-1,y-16,x+4,y-11,x+4,y-6,x+6,y-9,x+6,y-3,x+3,y,x-2,y);
  shape(m+3,x-3,y-1,x-3,y-4,x+1,y-10,x+1,y-6,x+3,y-4,x+2,y);
  shape(m+4,x-1,y,x,y-5,x+1,y);dot(m+3,x-5,y-12);dot(m+4,x+6,y-13)
 }
 function dial(x,y,r){
  jewel('G',x,y,r);oval('G0',x,y,r-1);oval('S0',x,y,r-2);
  for(let i=0;i<12;i++)dot(i%3?'I2':'G4',x+Math.cos(i*Math.PI/6)*(r-3),y+Math.sin(i*Math.PI/6)*(r-3))
 }
 function tooth(m,x,y){
  shape(m+1,x-5,y,x+4,y-1,x+5,y+4,x+3,y+9,x-1,y+13,x-7,y+15,x-3,y+9,x-2,y+5);
  shape(m+3,x-4,y,x+2,y,x+1,y+7,x-2,y+11,x-6,y+14,x-2,y+7);
  path(m+4,x-3,y+1,x-1,y+4,x-1,y+7,x-3,y+10);
  path(m+2,x+4,y+5,x+1,y+10,x-3,y+13)
 }
 function blade(m,hilt,t){
  stick('W',4,19,9,14);jewel(hilt,4,19,2);
  shape(m+1,8,13,t-5,5,t,3,t-1,8,11,16);
  shape(m+3,8,13,t-5,5,t,3,10,15);path(m+4,9,12,t-4,5,t,3);
  path(m+2,11,15,t-2,7);stick(hilt,5,10,13,18);jewel(hilt,9,14,2)
 }
 switch(id){
  case 'fang':
   tooth('G',13,5);path('W0',8,7,12,9,18,8);path('G4',8,5,15,4,17,5);jewel('R',13,7,2);break;
  case 'sabre':
   blade('S','W',19);path('G3',5,10,4,13,6,15,10,18,13,18);dot('R3',4,19);break;
  case 'mail':
   shape('S1',2,8,6,4,9,4,11,7,14,6,15,4,18,4,21,9,19,12,17,11,18,19,6,19,7,11,4,12);
   for(let y=7;y<=18;y+=2)for(let x=7+y%4;x<=16;x+=3)path('S'+(x<14?3:2),x-1,y,x,y+1,x+1,y);
   path('S4',4,7,7,4,9,4,11,7,14,7,16,4);rect('W1',6,16,12,2);rect('G3',10,16,4,2);dot('G4',10,16);break;
  case 'pick':
   stick('W',5,19,16,6);path('G4',4,17,6,19);shape('S0',6,4,11,2,20,10,19,15,15,14,6,7);
   shape('S2',7,4,11,3,19,10,16,12);path('S4',7,4,11,3,18,9);path('G2',9,9,13,5,16,8,13,12);jewel('B',13,8,2);break;
  case 'bow':
   path('I3',3,20,20,3);path('W0',3,20,4,13,8,6,14,4,20,3);
   path('G3',3,19,3,14,7,6,14,3,19,3);path('I4',3,16,6,9,9,6,15,3);
   path('I2',3,14,2,10,3,8);path('I3',12,4,10,2,8,2);
   path('W3',7,7,18,18);shape('S3',19,19,18,14,14,18);jewel('L',7,7,2);break;
  case 'soul':
   path('G2',4,4,5,9,12,15,18,8,19,4);leaf(11,10,-1);leaf(12,10);jewel('G',12,14,5,6);jewel('L',12,14,4,5);flare(12,14,'L');break;
  case 'rapier':
   blade('S','G',21);path('S4',10,14,20,4);leaf(7,14,-1);rose('P',8,15);break;
  case 'shield':
   shape('G2',4,5,12,2,20,5,18,14,12,21,6,14);shape('B1',5,6,12,3,19,6,17,14,12,19,7,14);
   shape('B2',6,6,11,4,11,17,8,13);path('G4',4,6,12,2,19,5);path('G3',12,5,12,17);
   for(const d of [-1,1]){path('I4',12,11,12+5*d,7,12+4*d,10,12,12);path('G3',12,13,12+d*3,12)}jewel('R',12,10,2);break;
  case 'boots':
   for(const [x,y] of [[8,9],[15,13]]){
    shape('A0',x-4,y-6,x+4,y-6,x+3,y+6,x-7,y+6,x-7,y+3,x-3,y+1);
    shape('A2',x-3,y-5,x+1,y-5,x,y+3,x-6,y+4,x-2,y+1);
    rect('G2',x-4,y-6,9,2);rect('G4',x-3,y-6,4,1);rect('I2',x-7,y+5,10,1);jewel('G',x,y,2)
   }break;
  case 'lantern':
   jewel('G',12,6,4);oval('',12,6,2);shape('G0',5,9,12,5,19,9,16,19,8,19);
   rect('A1',8,10,9,8);jewel('A',12,14,4,5);flare(12,14,'A');
   for(const y of [9,19]){rect('G1',6,y,13,2);rect('G3',7,y,10,1);dot('G4',9,y)}break;
  case 'feather':
   shape('B1',4,19,4,10,8,5,19,2,20,7,16,11,19,10,13,16,8,18);
   shape('A3',4,17,6,9,10,5,19,2);path('S4',2,21,18,4);
   for(let i=6;i<16;i+=3){path('S4',i,21-i,i+2,16-i);path('B3',i+1,23-i,i+5,22-i)}break;
  case 'glass':
   for(const [x,y] of [[7,5],[15,7]]){
    jewel('S',x,y,3);oval('X1',x,y,1);path('S4',x,y+2,x,y+6);
    shape('B1',x,y+3,x+4,y+8,x,y+14,x-4,y+8);shape('B3',x,y+4,x,y+12,x-3,y+8);
    path('B4',x,y+4,x-3,y+8,x,y+9);dot('A3',x+2,y+8)
   }break;
  case 'crown':
   shape('G1',2,5,8,10,12,3,16,10,21,5,19,17,12,19,4,17);
   shape('G3',3,6,8,11,12,4,15,11,20,7,18,14,5,14);
   path('G4',3,5,8,10,12,3,15,9);path('G4',4,15,12,17,19,15);
   jewel('R',12,12,3,4);jewel('R',5,12,2);jewel('R',18,12,2);flare(12,4);break;
  case 'heart':
   flame('G',12,18);shape('R1',4,10,7,7,12,10,16,7,20,11,12,21);
   shape('R2',5,11,8,8,12,11,16,8,18,11,12,17);path('R4',6,11,8,9,10,10);flare(12,14,'R');break;
  case 'watch':
   jewel('G',13,4,3);rect('G1',9,4,6,3);dial(11,13,8);path('I4',7,10,11,13,14,8);
   path('R3',11,13,16,14);dot('G4',11,13);path('G3',15,3,19,3,21,5,20,9);break;
  case 'salt':
   jewel('S',12,14,8,7);oval('S0',12,14,6,5);oval('',12,14,5,4);
   shape('A1',6,6,9,3,15,3,18,6,12,12);shape('A3',7,6,10,4,14,4,12,10);path('A4',7,6,16,6);flare(9,5,'A');break;
  case 'wick':
   flame('V',11,18);path('X1',10,21,12,17,11,13,13,10);path('G3',9,21,11,17,10,14);dot('S4',11,12);break;
  case 'thread':
   path('R1',2,13,7,17,15,17,21,12,18,10,7,11,5,8,11,4,16,6);
   path('R3',3,13,8,16,15,16,20,12);path('S2',4,20,17,4,20,3,19,6,7,17);path('S4',4,20,17,4);dot('R3',18,5);break;
  case 'locket':
   stick('G',4,17,19,9);path('I4',4,16,6,7,10,4,9,7,7,9,7,14);path('I3',7,11,11,7,12,4);
   path('I3',13,12,18,8,19,4);path('R2',10,13,12,20,14,18,13,14);rose('P',13,12);break;
  case 'shell':
   shape('P1',3,12,3,8,7,5,13,3,19,6,21,12,15,18,16,20,7,20,8,18);
   for(let i=-3;i<=3;i++){const x=12+i*3,y=5+Math.abs(i)*2;path('I3',11,18,x,y);path('P3',12,18,x+1,y);dot('I4',x,y-1)}
   jewel('S',12,15,3);break;
  case 'letter':
   rect('I1',3,5,18,14);rect('I3',3,5,18,12);rect('I4',3,5,18,2);
   path('I1',3,6,12,13,20,6);path('I2',3,16,9,11,14,11,20,16);
   jewel('R',12,12,3);path('G4',11,11,13,11,12,13);break;
  case 'buckler':
   jewel('G',12,12,9);jewel('W',12,12,7);
   for(let i=-1;i<=1;i++)path('W0',11+i*3,7,13+i*3,17);
   for(let i=0;i<8;i++)dot('G4',12+Math.cos(i*.785)*8,12+Math.sin(i*.785)*8);
   jewel('S',12,12,4);jewel('G',12,12,2);break;
  case 'file':
   stick('W',4,20,10,13);shape('S2',7,13,17,3,21,6,11,16);path('S4',7,13,17,3,20,5);
   for(let i=0;i<5;i++)path('S0',9+2*i,13-2*i,11+2*i,15-2*i);
   path('G3',6,13,11,17);flare(19,5);break;
  case 'fig':
   jewel('G',12,14,7);shape('G2',6,11,11,4,14,4,18,10);path('G4',8,14,9,10,11,7);
   leaf(12,7);path('W1',12,6,10,3);dot('G4',9,16);break;
  case 'windback':
   shape('L0',4,19,5,12,10,6,20,2,21,8,18,12,14,12,16,14,10,18);
   shape('A2',5,17,7,11,11,7,20,3,19,8,16,11,12,12,14,14,9,17);
   path('A4',6,14,11,8,18,4);path('L4',3,21,10,13,17,7);
   path('A4',9,14,14,13);path('A4',12,10,17,9);
   jewel('G',6,18,2);path('G3',7,19,13,21,18,19);flare(18,18,'A');break;
  case 'pilot':
   path('G1',8,9,9,4,12,2,15,4,16,9);path('G4',9,6,10,4,12,3,14,4);
   shape('W0',5,9,12,5,19,9,17,20,7,20);
   rect('G2',7,10,11,8);rect('G3',8,11,9,6);
   shape('I4',11,17,9,14,13,10,12,13,15,14);
   for(const x of [7,15])rect('W1',x,9,2,10);
   rect('G0',5,8,15,2);rect('G3',6,8,13,1);rect('G1',6,18,13,3);
   rect('G4',7,18,11,1);path('R3',14,5,20,4,18,6,21,7,15,7);flare(12,14);break;
  case 'ratchet':
   for(let j=0;j<10;j++){
    const q=j*Math.PI/5,x=12+9*Math.cos(q),y=12+9*Math.sin(q);
    rect('G0',x-2,y-2,4,4);rect('G2',x-2,y-2,3,3);dot('G4',x-1,y-2)
   }
   oval('G0',12,12,9);oval('G3',12,11,8);oval('G1',12,12,7);
   oval('A0',12,12,6);
   for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    path('A3',12+3*Math.cos(a),12+3*Math.sin(a),12+5*Math.cos(a+.6),12+5*Math.sin(a+.6),12+6*Math.cos(a+1.4),12+6*Math.sin(a+1.4))
   }
   jewel('G',12,12,3);dot('A0',12,12);flare(7,5,'A');break;
  case 'pin':
   dial(12,12,8);shape('A2',3,21,9,10,13,13);shape('R2',10,10,20,3,13,13);
   path('R4',10,10,20,3);path('A4',3,21,10,11);jewel('G',12,12,2);break;
  case 'pauldron':
   for(let i=2;i>=0;i--){
    const d=i*3;shape('S0',3+d,11+d,6+d,5+d,13+d,4+d,16+d,12+d,12+d,15+d);
    shape('S2',4+d,10+d,7+d,6+d,12+d,5+d,15+d,11+d);
    path('G3',3+d,11+d,12+d,14+d,16+d,11+d);path('S4',5+d,9+d,7+d,6+d,11+d,5+d)
   }jewel('G',9,10,2);break;
  case 'lance':
   stick('W',3,20,17,6);shape('S2',10,9,21,2,16,13,12,12);shape('S4',10,9,21,2,13,10);
   path('G3',9,10,14,14);shape('R2',10,11,10,17,16,20,13,16,13,12);path('R4',11,12,12,16);break;
  case 'plum':
   jewel('V',10,14,7);leaf(11,8,-1);leaf(12,8);path('I2',10,9,13,4,17,3);
   shape('L2',11,6,19,5,21,10,15,9);path('L4',12,6,19,8);dot('P4',7,12);break;
  case 'sundial':
   jewel('G',12,12,9);jewel('V',12,12,7);
   shape('V0',7,11,11,6,17,9,13,10,16,14,12,18,13,13,9,11);dot('G4',13,8);
   path('G3',4,12,2,5,9,10,5,8);path('G3',20,12,21,5,15,10,19,8);flare(8,6);break;
  case 'visor':
   jewel('S',12,11,8);rect('X1',4,11,17,5);rect('S2',4,12,4,8);rect('S1',16,12,5,8);
   path('S4',4,11,11,9,19,11);rect('G3',11,3,2,14);path('B3',5,19,6,15);path('B3',18,19,17,15);jewel('B',12,7,2);break;
  case 'rivets':
   rect('W0',2,8,20,8);rect('W2',2,9,20,4);rect('W3',2,8,20,1);rect('S2',6,5,12,14);
   rect('S4',6,5,12,2);rect('S1',7,17,11,2);rect('X1',9,8,6,8);rect('S3',11,11,8,2);jewel('B',7,12,2);break;
  case 'aegis':
   shape('S1',4,5,11,2,19,5,19,19,12,21,4,19);rect('S2',5,6,12,12);
   rect('X2',8,9,8,9);oval('X2',12,9,4);rect('B1',10,10,4,8);
   path('S4',5,11,5,6,12,3,17,5);path('G3',4,15,12,18,19,15);flare(12,8,'B');break;
  case 'frostglass':
   shape('B1',5,3,18,5,20,13,14,20,5,16,3,9);shape('B2',6,4,16,6,18,12,14,18,6,15);
   path('B4',5,12,6,4,17,5,14,8);path('A3',7,15,16,6);path('B4',9,16,17,8);flare(15,13,'A');break;
  case 'starhelm':
   shape('S2',2,7,7,3,12,6,17,3,22,7,18,11,17,19,12,21,6,19,6,11);
   shape('B1',6,7,12,9,18,7,16,18,12,20,7,18);path('S4',2,7,7,4,12,7,17,4,21,7);
   path('G3',6,11,12,17,18,11);jewel('G',12,12,4);flare(12,12,'S');break;
  case 'flux':
   shape('W0',2,12,14,4,21,8,21,13,9,21,2,17);shape('W3',2,12,14,4,21,8,9,16);
   shape('W1',9,16,21,8,21,12,9,20);path('G4',3,12,14,4,20,7);path('W2',7,12,16,6);flare(14,12);break;
  case 'crucible':
   oval('X2',12,12,10,4);shape('X3',4,10,20,10,17,18,14,20,9,20,6,18);
   oval('W1',12,10,8,4);oval('R2',12,10,7,3);oval('G3',12,10,5,2);path('G4',7,10,12,9,14,6,12,3);path('G2',6,13,9,18,15,18,19,13);break;
  case 'spark':
   stick('G',5,19,14,10);path('G3',5,18,8,21,10,19,8,17,10,15,12,17);jewel('G',15,8,6);jewel('R',15,8,4);flare(15,8);
   path('I4',9,11,13,15);break;
  case 'bellows':
   stick('S',4,20,9,15);stick('W',11,8,14,3);stick('W',16,13,21,10);
   shape('W0',5,14,9,6,15,5,19,10,18,15,10,18);shape('R1',6,14,10,7,14,6,18,10,16,14,10,17);
   for(let i=0;i<3;i++)path('G2',6+i*2,13-i*3,11+i*3,17-i*2);
   jewel('G',13,11,3);dot('W0',13,11);break;
  case 'obsidian':
   blade('X','V',21);path('V3',10,12,14,7,15,8,20,4);path('P2',13,13,17,9,19,10);flare(9,14,'V');break;
  case 'heartfire':
   flame('A',12,20);shape('S4',8,16,12,6,13,13,16,11,14,18,12,20);
   flare(7,9,'S');flare(18,6,'B');break;
  case 'ginseng':
   for(const d of [-1,1]){
    leaf(12,7,d);path('I3',11,12,12+7*d,11,12+8*d,14);path('I2',12,12,12+3*d,17,12+2*d,20,12+5*d,21)
   }
   jewel('I',12,11,4,5);dot('X0',10,10);dot('X0',13,10);dot('W2',12,12);jewel('R',12,5,2);break;
  case 'acorn':
   jewel('W',11,13,6,7);path('I3',7,12,8,16,11,19);path('W1',11,6,13,3,15,3);leaf(14,7);
   oval('L0',11,9,8,4);oval('L2',10,8,7,3);for(let i=5;i<=15;i+=3)path('L4',i,8,i+1,9,i+2,8);break;
  case 'fruitline':
   shape('R1',3,8,8,4,18,5,21,9,18,13,20,19,14,21,11,13,8,19,3,17,6,12);
   oval('R2',12,9,9,5);oval('R0',12,7,7,2);path('P3',4,7,7,11,13,12,19,9);
   path('G3',4,16,8,18);path('G3',14,19,19,17);leaf(15,13);jewel('G',14,13,2);break;
  case 'bark':
   shape('W1',4,4,10,6,17,3,20,14,17,19,14,17,6,21);
   for(let i=0;i<4;i++)path(i%2?'W3':'W0',6+i*3,6,7+i*3,9,6+i*3,13,7+i*3,18);
   leaf(10,12);leaf(10,12,-1);path('L3',10,12,12,16,10,19);break;
  case 'elder':
   path('L2',8,21,14,9);leaf(10,17);leaf(10,16,-1);rose('P',13,9);flare(17,6,'P');break;
  case 'seed':
   jewel('G',12,14,6,7);jewel('L',12,14,4,6);path('L4',12,17,12,7,14,4);
   leaf(12,8);leaf(12,8,-1);flare(7,13,'L');break;
  case 'wave':
   stick('A',3,20,15,8);
   for(const [x,y] of [[11,5],[15,8],[18,12]]){
    path('S3',10,12,x,y,x+4,y-3);path('B2',x,y+1,x+4,y-2);dot('S4',x+4,y-3)
   }
   jewel('G',11,12,2);break;
  case 'silk':
   shape('I1',4,6,13,3,20,14,10,20);shape('I3',4,6,13,3,18,13,10,19);
   for(let i=0;i<3;i++)path('S2',6+2*i,9+4*i,14+2*i,5+4*i);
   path('S4',4,6,13,3);stick('B',7,15,16,9);jewel('G',11,13,2);break;
  case 'wind':
   shape('A1',2,18,8,7,15,3,21,10,17,18,10,16);jewel('A',14,11,7);jewel('I',15,10,5);
   path('A1',15,10,16,9,17,11,15,13,12,12,11,9,14,6);path('I4',3,17,8,10,10,15);break;
  case 'saltrose':
   for(let i=0;i<6;i++){
    const a=Math.PI*i/3,x=Math.round(Math.cos(a)*9),y=Math.round(Math.sin(a)*9);
    shape('B2',9,10,12+x,12+y,15,14);path('A4',12,12,12+x,12+y)
   }rose('S',12,12);jewel('A',12,12,2);break;
  case 'coral':
   for(const d of [-1,1]){
    stick('R',12,18,12+7*d,12);stick('P',12+7*d,12,12+8*d,7);
    stick('R',12+4*d,14,12+4*d,9);dot('I4',12+4*d,9)
   }
   stick('R',11,19,12,5);stick('P',12,8,9,3);stick('R',12,8,16,5);oval('I2',12,19,6,2);jewel('S',9,18,2);break;
  case 'tusk':
   tooth('S',13,5);path('A2',9,7,13,9,18,8);path('G3',8,5,15,4,17,5);path('A3',14,10,13,14,10,17);flare(17,5,'A');break;
  case 'tomorrow':
   dial(12,12,8);
   for(let i=0;i<8;i++)rect('G3',11+9*Math.cos(i*.785),11+9*Math.sin(i*.785),3,3);
   path('G4',12,12,14,12,14,10,10,10,10,14,16,14,16,8,8,8,8,16,16,16);
   dot('R3',12,12);flare(16,6);break;
  case 'sunhour':
   shape('G1',2,15,10,10,21,12,19,18,11,21,3,18);shape('G3',2,15,10,10,21,12,12,18);
   for(let i=0;i<5;i++)dot('X1',5+i*3,15-Math.abs(i-2));
   shape('W1',7,13,15,4,14,15);path('G4',7,13,15,4);path('S0',14,15,19,13);flare(7,6);break;
  case 'tern':
   shape('R1',2,7,15,2,22,17,9,22);shape('I3',4,8,14,4,20,16,10,20);
   shape('A1',6,9,14,6,18,15,10,18);shape('S4',5,6,11,10,17,5,14,13,10,15);
   path('S4',10,13,15,10,14,8,16,7);path('G3',16,7,19,7);
   path('A3',10,14,13,14,16,13);jewel('R',7,16,3);flare(6,15);break;
  case 'floe':
   oval('G0',11,5,4);oval('G3',11,5,3);oval('',11,5,2);
   path('S4',8,5,9,3,12,2);jewel('A',11,8,2);
   for(const [x,y] of [[7,13],[15,12],[11,16]]){
    path('G3',11,8,x,y);
    shape('B0',x,y-3,x+3,y+1,x,y+5,x-3,y+1);
    shape('A2',x,y-2,x+2,y+1,x,y+4,x-2,y+1);
    path('A4',x,y-1,x-1,y+1,x,y+2);dot('B3',x+1,y+1)
   }
   flare(14,12,'B');break;
  case 'felt':
   jewel('G',12,5,3);oval('X0',12,5,1);
   shape('G1',3,17,6,13,7,8,10,6,14,6,17,8,18,13,21,17);
   shape('G3',5,16,8,12,8,8,11,7,14,7,16,11,17,16);
   path('G4',8,14,10,8,12,7);
   oval('G0',12,17,9,3);jewel('G',12,19,2);
   shape('P1',4,11,17,8,19,10,8,15,5,14);
   path('P3',5,11,17,9);path('P2',5,13,18,10);
   path('P3',8,13,4,17,2,16);jewel('S',6,13,2);flare(15,8);break;
  case 'swallow':
   for(let d of [-1,1]){
    const x=12+7*d;
    shape('A0',12,9,x,12,x+2*d,21,x-d,18,x-4*d,20,11,12);
    shape('A2',12,10,x-d,13,x+d,19,x-d,16,x-3*d,18,12,11);
    path('G3',x-3*d,16,x-d,15,x,16);
    shape('S1',12,9,12+4*d,5,x+3*d,3,x+2*d,8,x-d,12,12,13);
    path('S4',12,9,x-2*d,6,x+3*d,3);
    path('S3',12,10,x,8,x+2*d,6);path('A3',12,12,x-d,10)
   }
   jewel('G',12,10,4);jewel('A',12,10,2);flare(10,8);break;
  case 'knot':
   for(const side of [-1,1]){
    const x=11+side*5;
    oval('R0',x,9,5,4);oval('R2',x,9,4,3);oval('',x,9,2,1);
    path('R4',x-2,7,x+1,6,x+3,7);
    stick('R',11,10,x,17);rect('G2',x-2,16,5,2);
    for(let i=-1;i<=1;i++)rect(i?'R2':'R3',x+i*2,18,1,3-i*i)
   }
   jewel('G',11,9,3);flare(10,8);break;
  case 'hearth':
   oval('W0',12,15,9,6);flame('R',12,18);oval('X3',12,17,8,4);
   rect('W1',3,13,19,3);rect('G3',4,13,17,1);rect('X0',8,16,9,4);
   for(let i=0;i<3;i++)rect('G3',9+i*3,17,1,2);flare(12,9);break;
  case 'whistle':
   stick('I',4,18,18,4);stick('I',6,20,20,6);path('I4',4,17,17,4);
   path('R1',8,12,12,16,17,17,20,20);path('G2',9,11,13,15);
   for(const [x,y] of [[13,9],[16,6]])rect('X0',x,y,2,2);break;
  case 'orders':
   shape('I2',4,6,19,3,20,17,5,21);shape('I3',5,7,18,4,19,16,6,19);
   for(let i=0;i<3;i++)path('W1',8,9+2*i,15,7+2*i);
   stick('G',3,6,19,3);stick('W',5,20,20,17);
   shape('R1',14,15,19,13,19,21,16,19,14,21);jewel('R',16,14,3);flare(16,14);break;
  default:throw Error('Missing relic drawing: '+id)
 }
 return px
}
function relicArt(id){
 return stamp('relic:'+id,48,48,()=>{
  const px=drawHeirloom(id);
  for(let y=0;y<24;y++)for(let x=0;x<24;x++){
   const c=px[y][x];
   if(c)box(2*x,2*y,2,2,relicDyes[c[0]][c[1]]);
   else if(px[y][x-1]||px[y][x+1]||px[y-1]?.[x]||px[y+1]?.[x])box(2*x,2*y,2,2,ink)
  }
 })
}

// Keep stat deltas legible even on short screens. The collection never
// lists missing items, undiscovered places, or a completion counter.
const relicTraits={
 fig:'泉水瓶額外回復 15 HP',
 fang:'每次擊敗魔物回復 6 HP',lantern:'擴大洞穴視野，幽魂會讓路',feather:'閃避每場戰鬥的第一擊',
 wick:'視野向外延伸一格',thread:'每場戰鬥抵銷 12 點傷害',pin:'無視 1 點防禦',plum:'擊敗魔物回復 3 HP',
 fruitline:'擊敗魔物回復 7 HP',wave:'無視 2 點防禦',wind:'每場戰鬥多閃避一次',saltrose:'毒傷減半',coral:'無視 5 點防禦'
};
function relicDescription(id){
 const [,,atk,def,hp]=relics[id],power=relicPowers[id];
 const stats=[atk&&'攻擊 +'+atk,def&&'防禦 +'+def,hp&&'生命與上限 +'+hp,relicTraits[id]].filter(Boolean);
 const effect=stats.map(v=>'<span>'+v+'</span>').join('');
 const ward=Object.values(bosses).find(b=>b.relic===id);
 const line=power?.[2]||relicLines[id];
 const description=(id==='pin'||id==='ratchet')&&fullTide()?tideEffect():power?.[1];
 return (effect?'<div class="relicStats">'+effect+'</div>':'')+
  (power?'<div class="relicSkill"><b>'+power[0]+'</b><div>'+description+'</div></div>':'')+
  (ward?'<div class="relicWard">'+ward.gift+'</div>':'')+
  '<div class="relicLine">'+line+'</div>'
}
// Light belongs to the object, wherever it is seen. The world, the chart,
// the lift and the collector's portrait sample the same 24-pixel design.
const relicLight={
 fang:'ffad48',sabre:'ffc68c',mail:'a6caff',pick:'ff9b64',bow:'eddfa2',soul:'8fffb2',rapier:'ff90b9',
 shield:'ffcc68',boots:'78d4ee',lantern:'72ffe2',feather:'d0f8ff',glass:'a3efff',crown:'ff8052',heart:'ff7183',
 watch:'ffd179',salt:'72e5ff',wick:'ba97ff',thread:'e1dbff',locket:'ffb2c2',letter:'fff2c2',shell:'ffb6df',
 buckler:'99bcff',file:'f9a166',fig:'ffe284',pin:'43f4ef',pauldron:'a8bef8',lance:'fbc189',plum:'b9fa85',
 sundial:'ffdf69',visor:'a8e9fc',rivets:'9daeea',aegis:'c1ccff',frostglass:'83fdff',starhelm:'b0a4ff',
 flux:'ff9166',crucible:'ff9951',spark:'ffcc55',bellows:'ff6a41',obsidian:'c589fc',heartfire:'fff1cf',
 ginseng:'f2ecad',acorn:'f4bf73',fruitline:'ff7a78',bark:'aad66e',elder:'ffa8d9',seed:'bcff62',
 wave:'5bbdff',silk:'dce8ff',wind:'9cffdf',saltrose:'ffa7ba',coral:'ff8c8a',tusk:'8bafff',tomorrow:'ffe095',
 sunhour:'ffbb65',hearth:'ff824a',whistle:'b7efce',orders:'ffd7a3',ratchet:'77eed5',pilot:'ffbd73',windback:'85f9cc',knot:'ff7273',swallow:'72ffde',felt:'ffacd6',floe:'66eeff',tern:'ffc48e'
};
const radiance=Object.fromEntries(Object.entries(relicLight).map(([id,hex],i)=>{
 const grade=relicRank(id),rgb=hex.match(/../g).map(n=>parseInt(n,16)).join(',');
 return [id,{grade,rgb,color:'#'+hex,period:1570+(i*367)%1681,offset:i*2.4}]
}));
function relicMotion(id,t){
 const {grade,period,offset}=radiance[id],angle=t*Math.PI*2/period+offset;
 return {angle,pulse:.5+.5*Math.cos(angle),dy:-3-Math.round(Math.sin(angle)*(1.5+grade))}
}
function dialFires(x,y,t){
 const open=watchReady();
 arc(x,y-2,17,0,6.29,open?honey:'#a49b83',1);
 for(let i=0;i<4;i++){
  const c=watchFires[i],a=x+Math.sin(i*Math.PI/2)*17,b=y-2-Math.cos(i*Math.PI/2)*17;
  disk(a,b,4,4,ink);disk(a,b,3,3,bronze);
  if(s.lit[c.id]){glow(a,b,10,gold,.8);star(a,b,honey,3)}
 }
 if(open)halo(x,y-2,22,'#ffde88',t,12)
}
function wildRelic(id,x,y,t){
 const {grade,color}=radiance[id],{angle,pulse,dy}=relicMotion(id,t);
 if(id==='watch'&&!watchReady()){
  ctx.save();ctx.globalAlpha=.76;ctx.drawImage(relicArt(id),x-12,y-14,24,24);ctx.restore();return
 }
 disk(x,y+10,9+grade,3,'#03112a99');
 disk(x,y+10,6+grade,1,color+'60');
 glow(x,y+dy,21+grade*7+pulse*6,color,.39+grade*.12+.23*pulse);
 const count=2+grade*3;
 for(let i=0;i<count;i++){
  const z=(t/(1220+grade*250)+i*.618)%1;
  const a=x+Math.cos(angle*.5+i*2.4)*(11+4*grade),b=y+8-z*(23+grade*7);
  ctx.save();ctx.globalAlpha=Math.sin(z*Math.PI);
  if(i%3===0)star(a,b,i?color:ice,1);else box(a,b,1+i%2,2,color);
  ctx.restore()
 }
 ctx.drawImage(relicArt(id),x-12,y+dy-12,24,24);
 if(grade===2)star(x+9,y+dy-9,honey,pulse>.82?2:1)
}

let relicLift=null,relicReadUntil=0;
// The reward has already been committed once. Interrupting a film can
// never award it again, and replays never enter this path.
function liftRelic(id,caption,origin,back){
 const spec=radiance[id],now=performance.now();
 stopWalk();target=null;modal=true;clearFieldStrike();burst=null;
 $('game').inert=true;$('veil').hidden=true;
 const dx=back?0:stepAnim?.dx||0,dy=back?0:stepAnim?.dy||0;
 stepAnim=null;
 relicLift={id,caption,back,...spec,x:origin.x*32+16,y:origin.y*32+16+relicMotion(id,now).dy,
  dx,dy,age:0,last:now,duration:[1110,1440,1840][spec.grade]}
}
function relicCrest(id,x,y,p,color,age){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=p*.89;
 const radius=29+10*p;
 if(['watch','tomorrow','sunhour','sundial'].includes(id)){
  halo(0,0,radius,color,age,12);
  for(const a of [p*Math.PI*2-1.57,2.1-p*.5])beam(0,0,Math.cos(a)*radius,Math.sin(a)*radius,honey,1)
 }else if(id==='ratchet'){
  halo(0,0,radius+6,color,-age*2,10);halo(0,0,radius-5,gold,age,8);
  ctx.rotate(-p*3.14);
  for(let j=0;j<10;j++){ctx.rotate(Math.PI/5);box(-3,-radius-11,6,7,gold);box(-2,-radius-10,4,1,honey)}
 }else if(id==='seed'){
  for(let i=0;i<10;i++){
   ctx.rotate(Math.PI/5);
   polygon(color+'99',18,0,radius,-5,radius+10,0,radius,5);box(radius+5,0,5,1,ice)
  }
 }else if(id==='tusk'){
  for(let i=0;i<3;i++)arc(0,0,radius+i*4,p*3+i,p*3+i+3.8,color,2-i*.5);
  disk(0,-radius,5,5,ice);disk(2,-radius-1,4,4,'#254685')
 }else{
  for(let i=0;i<12;i++){
   ctx.rotate(Math.PI/6);
   const h=radius+((i%2)?5:20)+(id==='heartfire'?6*Math.sin(i+age/110):0);
   polygon(color+'8c',18,-2,h,0,18,2);
   if(id==='starhelm'||i%2===0)star(h,0,honey,2)
  }
 }
 ctx.restore()
}
function paintRelicLift(now,ax,ay){
 const lift=relicLift,{id,caption,grade,color,duration}=lift;
 if(!document.hidden)lift.age+=Math.min(64,Math.max(0,now-lift.last));
 lift.last=now;
 const age=lift.age,u=within01(age/duration),up=ramp((u-.06)/.52),light=ramp((u-.20)/.55);
 const x0=lift.x-camX,y0=lift.y-camY;
 const x=Math.round(x0+(ax-x0)*up),y=Math.round(y0+(Math.max(38,ay-60)-y0)*up-13*Math.sin(up*Math.PI));
 const shade=ramp(u/.53);
 ctx.save();
 const veil=ctx.createRadialGradient(ax,ay-27,14,ax,ay-27,135);
 veil.addColorStop(0,'#06112a18');veil.addColorStop(1,'#04081ad9');
 ctx.globalAlpha=shade;box(0,0,544,352,veil);
 ctx.globalAlpha=1;
 if(light>0){
  const beamLight=ctx.createLinearGradient(0,0,0,ay+18);
  beamLight.addColorStop(0,color+'00');beamLight.addColorStop(.68,color+'40');beamLight.addColorStop(1,color+'0a');
  ctx.globalAlpha=light;polygon(beamLight,ax-12,0,ax+12,0,ax+37,ay+16,ax-37,ay+16);
  ctx.save();ctx.translate(ax,ay+11);ctx.scale(1,.22);arc(0,0,15+light*13,0,6.29,color,1.5);ctx.restore();
  if(!lift.sounded){lift.sounded=true;fx('loot')}
  if(grade===1)halo(x,y,21+light*8,color,age,8);
  if(grade===2)relicCrest(id,x,y,light,color,age);
  const count=10+grade*6;
  for(let i=0;i<count;i++){
   const angle=i*2.4+light*.48,r=(20+grade*7)+(i%5+1)*light*5;
   const a=x+r*Math.cos(angle),b=y+r*Math.sin(angle)*.8-light*6;
   star(a,b,i%3?color:honey,i%4?1:2)
  }
 }
 glow(x,y,25+light*(34+grade*12),color,.4+.4*light);
 const size=24+2*Math.round(12*up+3*Math.sin(light*Math.PI));
 ctx.globalAlpha=1;ctx.drawImage(relicArt(id),x-size/2,y-size/2,size,size);
 ctx.restore();
 if(u>=1){
  relicLift=null;
  showRelic(id,caption,lift.back);
  relicReadUntil=performance.now()+360
 }
}
function showRelic(id,caption='',back=null,origin=null){
 if(origin)return liftRelic(id,caption,origin,back);
 const rank=relicRank(id);
 const sparks=Array.from({length:8+rank*6},(_,i)=>{
  const angle=i*137.508*Math.PI/180,d=39+(i*31%29);
  return '<i style="--x:'+(Math.cos(angle)*d).toFixed(2)+'%;--y:'+(Math.sin(angle)*d*.69).toFixed(2)+'%;--lag:'+((i*53)%400)+'ms"></i>'
 }).join('');
 const art='<div class="relicOrb" aria-hidden="true"><div class="relicRing"></div><div class="relicDust">'+sparks+'</div>'+pix('relic:'+id)+'</div>';
 const main='<div class="relicFace grade'+rank+'" style="--tone:'+radiance[id].rgb+'">'+art+'<div class="relicBody"><div class="relicName">'+relics[id][0]+'</div>'+relicDescription(id)+'</div></div>';
 openDialog(caption||['遺物取得','遺物甦醒','傳世遺物'][rank],relics[id][0],main,
  back?[['回到收藏',back]]:[['收下',closeDialog],['查看收藏',()=>forgeUI('relics',id)]]);
 const el=$('dialog');
 el.classList.add('reliquary');el.classList.toggle('acquired',!back);
 paintIcons($('copy'))
}
