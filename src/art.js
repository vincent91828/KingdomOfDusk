// All world art is drawn at the game's native pixel resolution.
const board=document.getElementById('board'),view=board.getContext('2d'),bg=document.createElement('canvas');
bg.width=544;bg.height=352;view.imageSmoothingEnabled=false;
let ctx=view,seed=347,terrain=-1,lightFX=[],stepAnim=null,burst=null;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const rn=n=>Math.floor(rand()*n);
const pick=a=>a[rn(a.length)];
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function disk(x,y,r,h,c){for(let j=-h;j<=h;j++){let f=Math.round(r*Math.sqrt(1-(j/h)**2));box(x-f,y+j,2*f+1,1,c)}}
function glow(x,y,r,col,a=.35){
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(.5,col+'52');g.addColorStop(1,col+'00');box(x-r,y-r,r*2,r*2,g);ctx.restore()
}
function star(x,y,c,r=2){box(x-r,y,2*r+1,1,c);box(x,y-r,1,2*r+1,c)}
function paint(rows,x,y,pal,scale=2,flip=false){
 const w=Math.max(...rows.map(r=>r.length)),a=Math.round(x-w*scale/2),b=Math.round(y-rows.length*scale);
 rows.forEach((row,i)=>{for(let j=0;j<row.length;j++){let c=pal[row[j]];if(c)box(a+(flip?w-j-1:j)*scale,b+i*scale,scale,scale,c)}})
}
const ink='#091024',ice='#ecfaff',bronze='#875038',gold='#ffca67',red='#ed4852',honey='#fff1b0';
const colors={x:ink,w:ice,s:'#a2bddb',b:'#556b96',z:'#27365e',r:red,m:'#922544',g:gold,y:honey,o:bronze,p:'#f7c1a0',t:'#ce855f',l:'#61e6cd',k:'#2b9f9e',v:'#b983fd',u:'#603eb1',a:'#7d9b52',n:'#b2d96c'};
const sprites={
hero:[
'......x..xx.....','....xxwxxswxx...','..xxsw wwwwwwx..'.replace(' ','w'),'.xswwwwwwwwwwsx.','..xwwwswwwswwbx.','.xswwswwwswwssx.','..xsswspswspsbx.','..xbspxppxppsx..','...xbpxtpxtpx...','....xstppptx....','xx..xmrrrgrrx...','xrrxrrmmrrmzzx..','.xmrmxsbggbsgx..','..xxzxbzgbztpx..','...xboxgggoxxgx.','..xzbzbzzbzbxosx','..xggzxzzxzgxxss','..xxxooxxooox.xx','....xxxx.xxxx...'],
back:['......x..xx.....','....xxwxxswxx...','..xxswwwwwwwxx..','.xswwwwwwwwwwsx.','..xwwwswwwswwbx.','.xswwswwwswwssx.','..xsswssswsssbx.','..xbssbsbsssbx..','...xbbsbssbbx...','....xbbbbbxx....','..xxmrrrrrrrx...','xxrrrmrmmmmmzx..','xmrmxzbzsgzbzx..','.xxxbzbgsgbzzx..','..xzzbzzgbzzbbx.','.xzbbzzbbbzzbbx.','.xggggzzbzzgggx.','..xxoooxxooxxx..','...xxxx.xxxx....'],
slime:['.....xx.....','....xlwx....','..xxwllkxx..','.xwllklkkkx.','xwlxlklxlkkx','xllxlklxlkkx','xklkkkllkzzx','.xzzkkkkzzx.','..xxxxxxxx..'],
bat:['.x.....x...x.....x','xlxx...xxxxx...xxl','xvuvx.xuvuvux.xvux','xuuuuxxvvvuuxxuuux','.xuxxuxryuyrxuxux.','.xx..xxuwwuuxx.xx.','......xzuuzx......','.......xxxx.......'],
shroom:['....xxxxx....','..xxrrgmrxx..','.xwyrggrmrrx.','.xwwrrrmrgmx.','xrrmrrmrggmmx','xmmmmmmmmoomx','.xxxyyyppxxx.','...xyxyxpx...','...xyxyxpx...','..xwyyypptx..','..xxgtxtgxx..','...xxx.xxx...'],
skull:['...xxxxxx....','..xwwwwwwx...','.xwwwssswsx..','.xwwsxxsxxx..','.xssxrxsxxr..','..xsssbxssx..','...xbwswsx.x.','...xrrmmxxsx.','..xsxzzxxswx.','.xwbxssxxsx..','.xsxzzzgox...','..xsbxbxx....','..xxx.xxx....'],
knight:['....xxrrx.....','...xrmxmmx....','..xxgxxmmx....','..xssgssx.....','.xwswgsbsx..x.','.xsssgssbx.xwx','.xxxxgxxxx.xsx','.xbrxgxrbx.xsx','..xbbgbbx..xsx','.xsssogsbxxsgx','xwgggxzzbgxgox','xsgbsxgggoxox.','xsbgbxzzbbxx..','.xgbxbxxbbx...','..xxxx..xxx...'],
golem:['..xxxx...xxxx..','.xggbbxxxsssbx.','.xobbssssbbbox.','..xsssssssbxx..','..xgxxxxxxgbx..','.xxbrroorrbxx..','xssxxxxoxxxssbx','xsbxxsogosxxbbx','xbbxxogygooxobx','xogbxbbgobxggbx','xbbbxxbbbxxbbbx','.xxxsboxxobsxx.','...xxxx..xxxx..'],
ghost:['.....xx....','....xwlx...','...xwwllx..','..xwwwllkx.','.xwwlllkkx.','.xwlzzzzkx.','.xwklyzyzx.','xwlkzzzzkx.','xwlkkwlklkx','.xllkllllkx','..xkklllxx.','...xxlkx...','.....xx....'],
dog:['..x...x...x...x..','.xmx.xmx.xmx.xmx.','.xommmmx.xmmmomx.','.xggmmgxxxgmmggx.','.xgxrxxmxmxxrxgx.','..xmmwxxxmxwmxx..','..xxwwxzmxwwxx...','...xzzmggmmzx....','..xzzmmgomzzzx...','..xmmzzzgzzmmx...','..xggxxxzxxggx...','..xxxx....xxxx...'],
deer:['.y..y.........y..y','.g.y...y...y...y.g','.gg....g...g....gg','..g...g.....g...g.','..gggggg...gggggg.','......gwwwwwg.....','...wwgwwgywwwgww..','....swllgggllws...','.....xwxlglxwx....','......swwgwws.....','......xswwwsx.....','.....xwllxllwx....','....xwlwwgwwlwx...','.....xslgyglsx....','.....xwllgllwx....','.....xswx..wsx....','......xgx..xgx....'],
siren:['.......y.......','...w..gyg..w...','..xlgllgllglx..','..xllwwwwwllx..','.xllwlslllsllx.','.xwlwlwplplwlx.','.xwslpxppxpslx.','.xlklpppppplkx.','xwkkkllggllkkkx','xslkxllgygllxlx','.xkxllgwwggllx.','..xkkllllllkkx.','...xxkzzlzzxx..','...xlkkzzkkllx.','..xlxxxxxxxllkx','............xx.'],
bishop:['......xg......','.....xrgx.....','....xrygrx....','...xrrygygx...','...xmrygrrx..y','..xmmgggggx.gyg','..xmzzzzzzx..g','..xmrxyxyxx..g','..xmmxzzxx...o','.xrmmgygmmxx.o','xrmrmgygmrrxpg','xrmxmgwgmrx..o','.xmmmgwgmmx..o','xmmrmgwgmrxx.o','xgggggyggggx.o','.xxxxxxxxxx..x'],
king:['....y...g...y....','....g..gyg..g....','....gygggggyg....','....xzzbgzzzx....','...xzbzzgzzbzx...','...xxxxrg rxxxx...'.replace(' ','r'),'...xzmrxgxrmzx...','...xzbzzgzzbzx..x','..xgggggggggggx.g','..xzzbzzyzzbzzxyg','..xmzzbgwgbzzmx.g','..xrmzgggggzmmx.o','.xrrmzbbgbbzmmrxo','.xmmxzzzgzzzxmrxo','xrmxgbzzxzzbgxmxx','xggxxxzzxzzxxxggx','xxxxxooo.oooxxxxx'],
gem:['...xx...','..xwwx..','.xwllkx.','xwlwwlkx','xlwllkkx','.xlkkzx.','..xkzx..','...xx...'],
fruit:['.....xnx.','...xax...','.xxrxxrx.','xwyrgrrrx','xwrrrrrmx','xrrrrrmmx','.xrmmrmx.','..xx.xx..'],
bottle:['..xggx..','..xwwx..','..xssx..','.xwsssx.','xwyrmmrx','xwrrrrmx','xsrrrmmx','.xmmmmx.','..xxxx..'],
key:['.....xxx.','....xyggx','....xgxgx','...xygggx','..xygxxx.','.xygx....','xyggx....','xgxggx...','.xx.x....'],
chest:['..xxxxxxxxxx..','.xygggggggggx.','xggoooooooogox','xgorrmmrmmogox','xgommggggmogox','xxxxgyxggxxxxx','xgomxgggxmogo x'.replace(' ',''),'xgooooxoooogox','xgggggggggggox','.xxxxxxxxxxxx.'],
note:['.xxxxxxxxx..','xwwyywwwyyx.','xyxyyyyypox.','.xyoooyypx..','.xyyyyyypx..','.xyooooypx..','.xyyyyyrpx..','.xyyyyrmpx..','xxgggggmxxx.','xwyyppppppx.','.xxxxxxxxx..'],
gate:['.xxxxxxxxxxxx.','xggggggggggggx','xgoxoooxoooxgx','xgoxoooxoooxgx','xgoxoooxoooxgx','xgoxggggggoxgx','xgggyygggggggx','xgogyxxxxgog gx'.replace(' ',''),'xgogyxxxxgog gx'.replace(' ',''),'xgoxggxxggoxgx','xgoxggggggoxgx','xgoooooxoooogx','xggggggggggggx','xxxxxxxxxxxxxx'],
well:['..xxxxxxxxxx..','.xrrrrrmmmmm x.'.replace(' ',''),'xrrmrrmmrmmrmx','xxxxxxxxxxxxxx','.xgx......xox.','.xoxooooooogx.','.xox..g...xox.','.xox..g...xox.','.xox..g...xox.','xxssbbbbbsbsxx','xwsxzzzzzzxssx','xwsbxxxxxxbsbx','xbswsbssbbsbbx','xbsbbssbbbbsbx','.xxxxxxxxxxxx.'],
bell:['......gg......','.....gyyg.....','......gg......','....xggggx....','...xgygggox...','..xgyygggoxx..','..xgyggggoox..','..xgyggggoox..','..xgyggggoox..','.xgyggggggoox.','xgggoooooooggx','xyygggggggggox','xxxxxxggxxxxxx','......oo......'],
npc:['....xxxx...','...xggyyx..','..xgyyyggx.','.xgygggggox','.xyygppgpgx','.xgypxpxpgx','.xgppppppgx','.xogywwygox','..xwlgyllx.','.xglkykllox','..xklyllkx.','.xlklwklklx','.xwyywyywwx','..xxxxxxxx.'],
lock:['......y......','......g......','...xxxgxxx...','..xwssssbsx..','..xszbgbzbx..','..xszgygzbx..','..xszbgbzbx..','..xszbzbzbx..','..xszbzbzbx..','.xssbbbbbsbx.','xssbbssbbbbbx','xxxxxxxxxxxxx'],
};
sprites.black=sprites.knight;
function sprite(name,x,y,p={},flip=false){paint(sprites[name],x,y,{...colors,...p},2,flip)}
const themes=[
['#1b4647','#235552','#307060','#44866d','#102839','#16454b','#216259','#349274','#6fc886','#356263','#527873','#73907f','#fff394'],
['#285553','#32675b','#4b8263','#70a765','#14283e','#184244','#216458','#399063','#84bb68','#766453','#927a61','#b59a70','#ffdf86'],
['#322b38','#403543','#53404a','#67525c','#1b1a2c','#34293b','#54404d','#745956','#957467','#60434a','#82564d','#a9765d','#ff9a4f'],
['#1b414a','#245253','#315f62','#428077','#0f243a','#24334d','#46416a','#865582','#d48aab','#48606e','#607e83','#88aca5','#ffd2a0'],
['#2a364b','#354156','#434f65','#59677c','#121f35','#22324b','#364862','#55617a','#8892a0','#465065','#5c6476','#858894','#f5a155'],
['#272646','#343358','#3a4169','#505684','#111630','#24224b','#353365','#4c5085','#766db0','#454267','#5a5980','#827dac','#79dfff'],
['#183757','#254867','#31597b','#487196','#172747','#233e5c','#36658a','#5e99ae','#a1ddd6','#42647d','#568699','#8bb7b8','#89faff'],
['#27334d','#314564','#3b5675','#556e8b','#101934','#1a304b','#314765','#5b7591','#c1baa1','#554454','#71384c','#a3454d','#ffe0a2'],
['#3a253f','#49304c','#5a4058','#765469','#22182c','#35213c','#54344f','#774963','#ae7686','#5d2e4d','#85354f','#bf5662','#ff7761']
];
function leafball(x,y,r,c,hi){
 disk(x,y,r,Math.ceil(r*.73),c);
 for(let i=0;i<r*1.2;i++){
 let a=rand()*6.28,b=rand()*.4+.6,u=Math.floor(x+Math.cos(a)*r*b),v=Math.floor(y+Math.sin(a)*r*.73*b);
 box(u-2,v-1,4+rn(3),3,c);if(rand()>.28&&v<y+2){box(u-1,v-1,3,2,hi);box(u+1,v-2,2,1,hi)}
 }
}
function tree(x,y,t){
 let h=rn(4);
 disk(x,y+8,16,8,'#0b182b96');box(x-4,y-3,9,17,ink);box(x-3,y+1,6,11,'#503645');box(x-3,y+6,2,6,'#865347');
 leafball(x,y-3,15,t[4],t[5]);
 for(let [i,j,r] of [[-7,-5,8],[7,-6,8],[0,-10,10]])leafball(x+i,y+j+h,r,t[5],t[6])
 for(let [i,j,r] of [[-7,-9,7],[7,-10,6],[-1,-16,8]])leafball(x+i,y+j+h,r,t[6],t[7])
 leafball(x-2,y-17+h,5,t[7],t[8]);box(x-9,y-10+h,3,2,t[8])
}
function stone(x,y,w,h,t){
 box(x,y,w,h,t[4]);box(x+1,y+1,w-2,h-2,t[5]);box(x+1,y+1,w-3,h-4,t[6]);box(x+2,y+1,w-4,1,t[7]);
 for(let k=0;k<4;k++)box(x+2+rn(w-6),y+2+rn(h-5),2,1,pick([t[7],t[5]]))
}
function wall(x,y,t,top,bottom){
 box(x,y,32,32,t[4]);for(let i=0;i<4;i++){let w=i%2===0?8:16;stone(x,y+8*i,w,9,t);stone(x+w,y+8*i,32-w,9,t)}
 if(top){box(x,y,32,5,t[7]);box(x,y,32,1,t[8]);box(x,y+5,32,2,t[4])}
 if(bottom){box(x,y+27,32,5,t[5]);box(x,y+27,32,1,t[7]);box(x,y+31,32,1,t[4]);if(rn(4)===0){box(x+9,y+2,14,23,t[4]);box(x+10,y+2,12,20,'#7b3448');box(x+11,y+3,1,19,gold);box(x+20,y+3,1,19,gold);star(x+15,y+11,gold,3);box(x+7,y+2,18,2,bronze)}}
}
function cottage(x,y){
 box(x+1,y+15,94,48,ink);box(x+4,y+18,88,42,'#9e7256');box(x+5,y+23,86,32,'#e1af78');
 for(let i of [5,29,63,86]){box(x+i,y+31,5,28,'#412a31');box(x+i,y+32,2,26,'#754338')}
 box(x+64,y-5,11,23,'#30263a');box(x+65,y-4,7,18,'#766075');box(x+62,y-6,15,4,'#98818a')
 for(let j=0;j<6;j++){
 let a=x+14-2*j,b=y+6*j-1,w=68+j*4;
 box(a-2,b,w+4,10,'#321e32');box(a,b,w,7,'#803044');box(a,b,w,2,'#e47656');
 for(let k=0;k<w-5;k+=7){box(a+k,b+2,6,4,pick(['#ac3e46','#c04c43','#cc5646']));box(a+k,b,5,1,'#f99259')}
 }
 for(let i of [11,69]){box(x+i,y+41,16,14,'#442737');box(x+i+2,y+42,12,10,'#ffad54');box(x+i+3,y+43,10,6,'#ffea8a');box(x+i+7,y+42,2,10,bronze);box(x+i+1,y+46,14,1,bronze);lightFX.push([x+i+7,y+46,'#ff912b',24])}
 box(x+37,y+36,21,25,'#40243a');box(x+40,y+39,15,21,'#764437');box(x+40,y+40,2,18,'#a1613d');box(x+51,y+49,2,2,gold);box(x+34,y+60,27,3,'#9a8280')
}
function drawObject(k,x,y,time){
 let a=x*32+16,b=y*32+16,f=Math.round(Math.sin(time/370+x*2+y)),z=b+10+f;
 let pos=fieldThing(keyAt(x,y))?.id??keyAt(x,y);
 if(k==='~'||k==='='){let l=(time/45+x*12+y*8)%24;box(a-13+l,b+f,6,1,k==='='?'#b1ebef':'#739cc057');if(k==='='){for(let j=-1;j<=1;j++)disk(a+j*9,b+6-(j%2)*4,3,2,'#70b1c0')}return}
 if(!k||'.+-#!'.includes(k))return;
 disk(a,b+10,11,4,'#03112686');
 if(enemies[k]){
  if(k==='mimic'&&!s.seen[pos]){
   sprite('chest',a,b+10);glow(a,b,22,'#e79f36',.26);if(time%3300<460)box(a-1,b-3,3,2,red);return
  }
  let boss=!!bosses[k]||enemies[k][6]||['Y','beast','wyrm','warden'].includes(k);
  if(boss){glow(a,b,30,'#ff7540',.55);star(a-13,b-12+f,gold);star(a+13,b-14-f,honey,1)}
  if(k==='gild'||k==='frost'||k==='moth')glow(a,b,24,k==='gild'?gold:skyBlue,.55);
  if(s.spared[pos])ctx.globalAlpha=.5;
  if(k==='8')houndArt(things.get(pos),a,b,time);
  else if(!sleepingCreature(k,a,b,time,things.get(pos)))alertCreature(things.get(pos),a,b,time,boss);
  ctx.globalAlpha=1;
  distantMark(things.get(pos),time,a,b);
  fieldResponse(things.get(pos),time,a,b);
  if(s.spared[pos])star(a+9,b-10,skyBlue,2);
  if(s.track&&trackedSpecies()===things.get(pos).species){for(let j=-3;j<=3;j++)box(a+j,b-20+f-Math.abs(j),2,2,'#ff9ab5')}
 }else if(k==='a'||k==='d'){
  glow(a,b,17,k==='a'?'#ff374f':'#378bff',.62);sprite('gem',a,z-2,k==='a'?{l:'#ff6374',k:'#ce1f51',z:'#862349'}:{l:'#65ceff',k:'#2482fb',z:'#3441b4'});star(a-5,b-5+f,ice,1);
 }else if(k==='m'||k==='n'){
  sprite('note',a,z);if(!s.read[pos])star(a+6,b-12+f,honey)
 }else if(k==='t'){
  glow(a,b,25,'#ffb73f',.44);sprite('chest',a,b+10);star(a+6,b-11+f,honey);star(a-8,b-9-f,gold,1)
 }else if(k==='B'){
  glow(a,b,49,'#ffc251',.8);sprite('bell',a,b+11+f);star(a-14,b-8+f,honey)
 }else if(k==='girl'||k==='host'||k==='priest')sprite('npc',a,z,k==='girl'?{}:k==='host'?{l:'#db844b',k:'#793343',y:'#ad7356',g:'#854836'}:{l:'#9694c6',k:'#413c6d',y:ice,g:'#b2c8e0'})
 else if(k==='well')sprite('well',a,b+12);
 else if(k==='g'){lockedDoor(a,b,time);hoardSign(things.get(pos),a,b)}
 else if(k==='P'||k==='Q'){glow(a,b,21,'#8ce9ee',.45);sprite('lock',a,b+12,{y:ice,g:'#77ebea'})}
 else if(items[k]){glow(a,b,15,k==='k'?'#ffcb4d':'#fa6059',.45);sprite(({k:'key',h:'fruit',p:'bottle'})[k],a,z)}
}
function lockedDoor(a,b,t){
 // Keep the entire lock and both jambs inside the blocked square.
 box(a-16,b-16,32,32,ink);box(a-13,b-12,26,25,'#392437');
 for(let j=-2;j<=2;j++){box(a+j*5-1,b-11,3,24,'#706277');box(a+j*5-1,b-10,1,20,'#b39e8a')}
 for(let h of [-1,1]){
  box(a+h*13-2,b-14,5,30,'#453545');box(a+h*13-2,b-14,2,27,'#ab7957');
  box(a+h*13-3,b+11,6,5,'#83635a');
  for(let i=0;i<4;i++){
   const x=a+h*(i*3+3),y=b-i*2;
   box(x-2,y-2,5,5,ink);box(x-1,y-1,3,3,gold);box(x,y,1,1,bronze)
  }
 }
 box(a-16,b-16,32,5,bronze);box(a-15,b-15,30,2,'#efc077');
 glow(a,b,18,gold,.23);arc(a,b-2,4,Math.PI,Math.PI*2,ink,5);arc(a,b-2,4,Math.PI,Math.PI*2,honey,2);
 box(a-7,b-2,14,12,ink);box(a-6,b-1,12,10,'#f39325');box(a-5,b-1,10,8,gold);
 box(a-5,b-1,10,2,honey);disk(a,b+3,2,2,ink);box(a-1,b+4,3,3,ink);
 if(t%2850<367)star(a+5,b,ice,2)
}
function corners(x,y,c){
 for(let i of [-1,1])for(let j of [-1,1]){let u=x*32+16+i*14,v=y*32+16+j*14;box(u-(i>0?6:0),v,7,1,c);box(u,v-(j>0?6:0),1,7,c)}
}
// Reusable pixel tiles. Static surfaces are painted into a sliding patch,
// while objects, lighting and particles are rendered over it in world space.
const stamps=new Map(),stageWidth=544,stageHeight=352;
bg.width=32*25;bg.height=32*19;
let patchX=-200,patchY=-200,camX=0,camY=0,fogRev=-1;
const mist=document.createElement('canvas');
mist.width=46;mist.height=34;
const skyBlue='#80e5fc',amethyst='#b794eb';
function stamp(tag,w,h,draw){
 if(stamps.has(tag))return stamps.get(tag);
 let save=ctx,c=document.createElement('canvas');c.width=w;c.height=h;ctx=c.getContext('2d');draw();ctx=save;
 stamps.set(tag,c);return c
}
function floorTile(k,t,i,v){
 let tag=k+'_'+i+'_'+v+'_'+s.phase+'_'+(k==='masonry'||k==='bricks'?s.room:0);
 return stamp(tag,32,32,()=>{
  seed=77643*v+33*i+53;
  if(k==='void'){box(0,0,32,32,'#081120');return}
  if(k==='~'||k==='v'||k==='='){
   let a=i===10?'#af422e':k==='='?'#438fa5':s.room===1?'#292750':s.phase?'#674d78':'#195173';
   box(0,0,32,32,a);
   for(let n=0;n<30;n++)box(rn(32),rn(32),rn(9)+2,rn(3)+1,pick(['#071f3922','#9eeeff14','#08194422']));
   for(let n=0;n<6;n++)box(rn(28),rn(32),rn(6)+1,1,'#a7e1f249');
   if(k==='=')for(let n=0;n<5;n++){let x=rn(32),y=rn(32);disk(x,y,3,2,'#529aa6');box(x-2,y-2,4,1,'#8dd5c7')}
  }else if(k==='-'){
   box(0,0,32,32,'#402636');
   for(let j=0;j<4;j++){
    box(1,j*8,30,7,'#905e43');box(2,j*8,28,2,'#c38a5a');box(2,j*8+6,28,1,'#6e453a');
    for(let l=0;l<5;l++)box(2+rn(23),2+j*8+rn(4),6,1,'#74403b');
    for(let u of [3,27])box(u,2+j*8,2,2,'#473543')
   }
  }else if(k==='wood'){
   box(0,0,32,32,'#492d37');
   for(let j=0;j<4;j++){
    box(0,8*j,32,7,pick(['#875146','#744040','#78443c','#845048']));box(0,8*j,32,1,'#a56b4e');
    box(j%2===0?13:29,8*j,1,7,'#4d3038');
    for(let h=0;h<4;h++)box(rn(25),j*8+rn(6),rn(8)+1,1,'#a5705144')
   }
  }else if(k==='rug'){
   box(0,0,32,32,'#852d48');box(1,0,1,32,'#c27e57');box(30,0,1,32,'#c27e57');
   for(let n=0;n<14;n++)box(rn(32),rn(32),rn(4)+2,1,'#ff967721');
   for(let j=-5;j<=5;j++){box(16+j,11+Math.abs(j),1,1,'#ab5f52');box(16+j,21-Math.abs(j),1,1,'#ab5f52')}
  }else if(k==='rock'){
   box(0,0,32,32,t[4]);
   for(let n=0;n<10;n++){
    let x=rn(32),y=rn(32),r=6+rn(9);
    disk(x,y,r,r,t[5]);disk(x,y-3,r-1,r-2,t[6]);box(x-4,y-r,7,2,t[7]);box(x-5,y-r+2,3,2,t[7]);box(x-3,y-r,3,1,t[8])
   }
   if(v===0){for(let h=0;h<3;h++){let x=9+h*6,y=23-rn(9);box(x-2,y-4,6,10,i===5?'#4a5aae':'#91454c');box(x-1,y-6,4,9,t[12]);box(x,y-7,2,6,honey)}glow(16,16,17,t[12],.45)}
  }else if(k==='masonry'||k==='bricks'){
   const top=k==='masonry';wall(0,0,[2,3,6].includes(s.room)?themes[2]:t,top,top&&v===2)
  }else if(k==='lawn'||k==='road'){
   box(0,0,32,32,t[1]);
   for(let n=0;n<60;n++)box(rn(32),rn(32),1+rn(5),1+rn(3),pick([t[0],t[2],t[1]]));
   for(let n=0;n<11;n++){
    let x=rn(32),y=rn(32),c=pick([t[2],t[3]]);
    box(x-1,y,1,2,c);box(x,y+1,1,2,c);box(x+1,y-1,1,3,c);
    if(rn(9)===0)box(x,y,2,2,pick(['#ffefa6','#f0a5b2','#a4c9fa']))
   }
   if(k==='road'){
    box(0,0,32,32,t[9]);
    for(let j=0;j<4;j++)for(let h=0;h<3;h++){
     let x=h*11+rn(2),y=j*8+1,w=8+rn(3);
     box(x,y,w,7,t[10]);box(x+1,y,w-2,1,t[11]);box(x+rn(6),y+rn(5),2,1,t[9]);
     if(rn(4)===0)box(x,y+5,3,3,t[9])
    }
   }
  }else{
   for(let j=0;j<2;j++)for(let h=0;h<2;h++){
    let x=h*16,y=j*16;
    box(x,y,16,16,t[0]);box(x+1,y+1,15,15,pick([t[1],t[1],t[2]]));box(x+2,y+1,13,1,t[2]);
    for(let l=0;l<8;l++)box(x+rn(13),y+rn(15),1+rn(3),1,pick([t[1],t[0],t[2]]))
   }
  }
 })
}
const watery=k=>['~','v','='].includes(k);
function terrainKind(r,k,i){
 if(k==='mist')return '~';
 if(watery(k)||k==='-')return k==='v'?'~':k;
 if(k==='w')return 'masonry';
 if(r===lodge&&k!=='w')return k==='#'?'void':k==='+'?'rug':'wood';
 if(r.id>=2&&r.id<=7){
  if(k==='#')return 'void';
  if(k==='+')return 'rug';
  if([2,3,6].includes(r.id))return 'wood';
  return 'pave'
 }
 if(k==='#')return [2,5,10].includes(i)?'rock':[4,7,8,9,12].includes(i)?'masonry':'trees';
 if(k==='+')return 'road';
 return [1,0,3,6,11].includes(i)?'lawn':'pave'
}
function salt(x,y){return (Math.imul(x,21586769)^Math.imul(y,6521773)^Math.imul(x*y,916111))>>>0}
function makeWorld(){
 let r=rooms[s.room];terrain=tileset();ctx=bg.getContext('2d');lightFX=[];
 patchX=Math.round(camX/32)-4;patchY=Math.round(camY/32)-4;
 box(0,0,bg.width,bg.height,'#091220');
 ctx.save();ctx.translate(-patchX*32,-patchY*32);
 for(let y=patchY;y<patchY+19;y++)for(let x=patchX;x<patchX+25;x++){
  if(!inside(x,y)){
   if(r===land&&y>=r.h&&x>=0&&x<r.w){
    const a=x*32,b=y*32;
    box(a,b,32,32,'#112640');
    for(let i=0;i<4;i++)box(a+(i*7+x*81)%19,b+4+i*8,8,1,'#284365')
   }
   continue
  }
  let k=ground(x,y),i=r.style[y*r.w+x],t=themes[i],c=terrainKind(r,k,i),v=salt(x,y)%7;
  let a=x*32,b=y*32;
  if(c==='trees'){box(a,b,32,32,t[4]);continue}
  // Only the top course of a wall carries a coping. The rest is plain brick.
  if(c==='masonry'&&wallish(gridAt(r,x,y-1))&&!mountainside(r,x,y-1))c='bricks';
  ctx.drawImage(floorTile(c,t,i,v),a,b);
  seed=salt(x,y);
  if(c==='road'||watery(k)){
   for(let [dx,dy] of Object.values(dirs)){
    let next=ground(x+dx,y+dy),edge=watery(k)?!watery(next)&&next!=='-':!['+','-'].includes(next);
    if(!edge)continue;
    for(let u=0;u<32;u+=2){
     let d=rn(3)+1,m=dx?dx===1?32-d:0:u,n=dy?dy===1?32-d:0:u;
     let col=watery(k)?(dy===-1?'#082744':'#64b3b844'):pick([t[1],t[2],t[9]]);
     box(a+m,b+n,dx?d:2,dy?d:2,col)
    }
   }
  }
  if(c==='lawn'&&v===1)flowers(a+9,b+19,i===3?'#ffb3c9':'#e5cb80',3);
  if(c==='lawn'&&v===2){disk(a+19,b+14,4,2,t[0]);box(a+17,b+12,5,2,t[3]);box(a+18,b+11,3,1,t[2])}
  if(k==='f'){
   for(let u of [2,26]){box(a+u,b+4,5,19,'#3a2936');box(a+u,b+3,4,16,'#996541');box(a+u,b+3,4,3,'#ecb76e')}
   for(let h of [9,16]){box(a,b+h,32,4,'#613537');box(a,b+h,32,2,'#c28f56')}
  }
  if(k!=='#'&&k!=='H'){
   if(['#','H','w'].includes(ground(x,y-1))){box(a,b,32,8,'#06143749');box(a,b,32,4,'#06143749')}
   if(['#','H','w'].includes(ground(x-1,y)))box(a,b,4,32,'#06143744')
  }
 }
 drawSeason(r);
 for(let y=patchY-1;y<=patchY+19;y++)for(let x=patchX-1;x<=patchX+25;x++){
  if(mountainside(r,x,y)){snowyPine(x,y);continue}
  if(!inside(x,y))continue;
  let k=ground(x,y),i=r.style[y*r.w+x],t=themes[i],v=salt(x,y)%6;
  if(r===birches&&k==='#'){drawBirch(x,y,v);snowCrown(r,x,y,true);continue}
  if(terrainKind(r,k,i)==='trees'){
   let crown=s.phase&&i!==6?themes[3]:t;
   let img=stamp('tree'+i+'_'+v+'_'+s.phase,52,58,()=>{seed=157+v*1773;tree(26,36,crown)});
   ctx.drawImage(img,x*32-10+v-3,y*32-21+(v%3)*2);if(r===land)snowCrown(r,x,y)
  }
  if(k==='i'||objectAt(x,y)?.style==='ivy'){
   seed=salt(x,y);box(x*32,y*32,32,32,'#0b2531');
   for(let j=0;j<13;j++){
    let a=x*32+rn(31),h=16+rn(16);box(a,y*32,1,h,'#418a6b');
    for(let u=2;u<h;u+=5)box(a-1+rn(3),y*32+u,3,4,pick(['#528959','#286354','#81ab60']))
   }
  }
 }
 for(let obj of r.decor){
  if(obj.phase!=null&&s.phase!==obj.phase)continue;
  if(Math.abs(obj.x-s.x)>19||Math.abs(obj.y-s.y)>16)continue;
  const {x,y,style,w,h}=obj;seed=salt(x,y);
  if(style==='house'||style==='cabin'){
   cottage(x*32-32,y*32-32);
   if(style==='cabin')box(x*32-32,y*32-32,96,64,'#16275362');
   else{box(x*32+6,y*32+7,21,22,'#322032');box(x*32+10,y*32+9,15,18,'#754032');box(x*32+10,y*32+9,4,18,'#ffbf66')}
  }else palace(x*32+16,y*32+32,w,h,style)
 }
 ctx.restore();ctx=view
}
function palace(x,y,w,h,type){
 let wide=16*w-5,top=y-h*32+26;
 const roof=type==='castle'?'#4263a2':type==='light'?'#288289':'#b74655';
 box(x-wide,y-8,wide*2,8,'#293046');
 for(let j=top;j<y-8;j+=9)for(let i=x-wide;i<x+wide-12;i+=16)stone(i,j,16,10,themes[4]);
 for(let j=0;j<24;j++){let len=Math.floor(wide*(j+16)/40);box(x-len,top+j-15,len*2,2,j%5===0?'#ecb56f':roof)}
 for(let side of [-1,1]){
  let cx=x+side*(wide-13);
  box(cx-12,top,24,y-top-4,ink);box(cx-11,top,22,y-top-6,'#6a7290');box(cx-9,top,4,y-top-6,'#9c9ca4');
  for(let j=0;j<28;j++)box(cx-Math.floor(j/2),top-20+j,j+1,2,j%6===0?'#8d856c':roof);
  box(cx,top-30,1,13,gold);star(cx,top-27,honey,2);
  for(let yy=top+17;yy<y-15;yy+=26){box(cx-4,yy-1,9,17,ink);box(cx-2,yy,5,13,gold);box(cx-2,yy+4,5,2,bronze);lightFX.push([cx,yy+6,'#ffb763',30])}
 }
 disk(x,y-23,16,16,'#cfb482');box(x-16,y-22,33,21,'#cfb482');disk(x,y-22,12,13,ink);box(x-12,y-22,25,22,ink);box(x-10,y-21,4,19,'#aa5d4b');box(x-1,y-15,2,13,'#ffbc6f');
 disk(x,top+20,9,9,ink);disk(x,top+20,7,7,'#b57869');star(x,top+20,honey,6)
}
function flowers(x,y,col,num=7){
 for(let n=0;n<num;n++){
  let a=x+rn(20)-10,b=y+rn(14)-7;box(a,b,1,5,'#68a761');box(a-1,b+3,3,1,'#62a25c');star(a,b,col,1);box(a,b,1,1,gold)
 }
}
function flame(x,y,t,c=gold){
 let d=Math.round(2*Math.sin(t/115+x));
 disk(x,y,5,6,'#fe7339');box(x+d,y-9,3,8,c);disk(x,y+1,3,4,c);box(x-1,y,3,5,honey);box(x-d,y-12,1,2,c);glow(x,y,40,c,.48+.08*Math.cos(t/135+x))
}
function special(o,t){
 const {x,y,k}=o;let a=x*32+16,b=y*32+16,f=Math.round(Math.sin(t/375+x));
 seed=salt(x,y);
 if(['witness','girl','host','priest'].includes(k)){personArt(o,a,b,t);return}
 if(altarArt(o,a,b,t)||worksObject(o,a,b,t)||uplandObject(o,a,b,t)||passObject(o,a,b,t)||northObject(o,a,b,t))return;
 if(k==='hem'||o.linen!=null&&s.phase)return linenArt(o,a,b,t);
 if(o.style==='seam'){drawSeam(o,a,b,t);return}
 if(k==='boat'){skiff(a,b+3,32,t);return}
 if(k==='furrow')return;
 if(o.harvest){
  if(!rootAwake()){disk(a,b+6,12,5,'#52667b');disk(a,b+4,10,4,'#7f96a2')}
  glow(a,b,18,'#ffeb86',.4);disk(a,b+f,6,7,bronze);disk(a,b+f,5,6,'#ffca58');disk(a,b-5+f,3,5,'#ffd776');
  box(a,b-12+f,2,5,bronze);disk(a+4,b-10+f,4,2,'#add368');star(a-3,b-2+f,honey,1);return
 }
 if(k==='valve'){valveArt(o,a,b,t);return}
 if(k==='B'){greatBell(a,b,t);return}
 if(k==='portal'&&(o.to[0]===tower.id||o.r===tower.id)){threshold(o,a,b,t);return}
 if(k==='r'){
  if(o.what==='watch')dialFires(a,b,t);
  return wildRelic(o.what,a,b,t)
 }
 if(borderArt(o,t,a,b)||smithArt(o,t,a,b))return;
 if(enemies[k]||items[k]||['m','g','B','girl','priest','host','well'].includes(k)){drawObject(k,x,y,t);return}
 if(k==='cat'){
  const fur=s.phase?'#d98942':'#e8ab65';
  disk(a,b+6,10,5,'#1f273c77');disk(a,b+3,8,5,fur);
  disk(a+4,b,5,5,fur);box(a,b-7,2,6,fur);box(a+7,b-7,2,6,fur);box(a+2,b,1,2,ink);box(a+6,b,1,2,ink);
  box(a-10,b+1,4,3,fur);box(a-11,b-3+f,2,6,fur);box(a-12,b-5+f,3,4,honey);box(a+2,b+4,3,2,honey);return
 }
 if(k==='pool'){disk(a,b+1,14,9,'#435f6b');disk(a,b,12,7,'#236592');box(a-9,b+1,16,1,skyBlue);star(a,b-3+f,honey);glow(a,b,26,skyBlue,.37);return}
 if(k==='bloom'||k==='flowers'){flowers(a,b,'#fcfff3',k==='flowers'?16:7);return}
 if(k==='lily'){disk(a,b+2,7,3,'#3b8784');star(a,b-1+f,ice,2);return}
 if(k==='portal'&&(o.style==='ivy'||o.style==='door'))return;
 disk(a,b+10,12,4,'#07102688');
 switch(k){
  case 'portal':
   if(o.style==='mine'||o.style==='arch'){
    disk(a,b,16,16,bronze);box(a-15,b,31,15,bronze);
    disk(a,b,11,12,ink);box(a-11,b,23,15,ink);
    box(a-17,b-8,35,5,'#b28158');box(a-14,b-6,4,21,'#835747');box(a+11,b-6,4,21,'#835747');
    star(a,b+1+f,gold)
   }else{
    box(a-15,b-13,30,28,ink);
    for(let j=0;j<5;j++){
     let v=o.style==='out'?4-j:j;box(a-9-v,b+j*5-11,18+2*v,4,['#393951','#595877','#927d75','#bca182','#e1c28f'][v])
    }
    if(o.style==='lift'){box(a-13,b-19,3,28,gold);box(a+10,b-19,3,28,gold)}
   }
   break;
  case 'camp':
   for(let i=-1;i<=1;i++){disk(a+8*i,b+9-i%2,5,3,'#48516a');box(a-2+8*i,b+6-i%2,5,2,'#ac9d89')}
   box(a-8,b+4,17,4,bronze);flame(a,b-2,t,s.lit[o.id]?'#ffb955':'#ff9068');break;
  case '!':case 'lamp':case 'beacon':
   box(a-5,b+7,11,5,ink);box(a-3,b-7,7,17,bronze);box(a-5,b-5,11,4,ink);box(a-5,b-6,11,2,gold);box(a-1,b-1,2,8,gold);
   if(k==='lamp'){box(a-8,b-23,17,18,ink);box(a-6,b-21,13,12,s.dark[o.id]?'#364459':'#ad5432');box(a-9,b-23,19,3,bronze);box(a-2,b-27,5,4,gold)}
   if(!s.dark[o.id]&&(k!=='beacon'||beaconLit()))flame(a,b-(k==='lamp'?14:10),t,k==='lamp'?gold:themes[rooms[s.room].style[y*rooms[s.room].w+x]][12]);
   else box(a,b-9,2,2,'#fa6b38');break;
  case 'mirror':{
   let shiny=s.phase||s.dark[o.lamp];
   box(a-12,b+8,25,5,'#533a3f');box(a-10,b+7,21,3,gold);
   disk(a,b-5,13,19,'#5b3345');disk(a,b-6,12,18,'#e9ad68');disk(a,b-6,10,16,'#304571');
   disk(a,b-6,8,14,shiny?'#57cddb':'#6598be');box(a-6,b-13,2,9,'#ddf8fe');
   for(let j=0;j<5;j++)box(a-6+j*2,b+1-j*2,4,2,'#bdeef5');
   star(a,b-24,honey,3);star(a+8,b-9+f,ice,1);
   if(shiny){glow(a,b-6,32,'#7ae2ec',.65);star(a,b-7+f,ice,3);box(a-9,b+14,19,1,skyBlue)}
   break
  }
  case 'grave':case 'tomb':
   disk(a,b-5,8,8,'#777e91');box(a-8,b-6,17,16,'#777e91');box(a-6,b-9,3,18,'#b0b3ab');
   box(a-11,b+8,23,5,'#484f66');box(a-10,b+8,21,1,'#9ca49e');box(a-1,b-7,2,11,'#4e5261');box(a-4,b-3,8,2,'#4e5261');if(k==='grave')flowers(a,b+7,'#f6daba',4);
   else if(hasRelic('lantern')&&Math.hypot(x-s.x,y-s.y)<4){
    glow(a,b-6,16,'#8cf3ee',.28);star(a,b-14+f,'#b7fff6',2)
   }
   break;
  case 'sign':
   box(a-2,b,5,12,'#543037');box(a-1,b,2,10,'#b7814a');
   box(a-12,b-12,25,15,'#422d35');box(a-11,b-11,23,12,'#ba7b4e');box(a-10,b-10,21,2,'#ecca80');
   box(a-8,b-7,12,1,'#74453d');box(a-7,b-4,15,1,'#74453d');break;
  case 'picture':
   box(a-15,b-15,31,25,bronze);box(a-14,b-14,29,23,gold);box(a-12,b-12,25,19,'#37527f');disk(a+5,b-7,4,4,honey);
   for(let j=0;j<25;j++){let h=3+rn(8);box(a-12+j,b+7-h,1,h,'#163d52')}break;
  case 'clock':
   box(a-9,b-18,19,31,bronze);disk(a,b-10,10,10,gold);disk(a,b-10,8,8,honey);box(a,b-16,1,7,ink);box(a,b-10,5,1,ink);disk(a+f,b+6,3,3,gold);break;
  case 'hearth':
   box(a-16,b-23,32,35,'#523a4a');box(a-17,b-21,34,6,'#9a7270');box(a-11,b-8,22,20,ink);flame(a,b+2,t);break;
  case 'bed':
   box(a-12,b-16,25,29,bronze);box(a-10,b-14,21,25,'#ead2ac');box(a-7,b-13,15,6,ice);box(a-11,b-5,23,15,'#b64754');box(a-11,b-4,23,2,'#ebbc82');break;
  case 'shelf':
   box(a-16,b-20,32,33,'#402a32');
   for(let i of [-16,-2]){for(let j=-14;j<13;j+=4)box(a+j,b+i+rn(3),3,10,pick(['#b67e4c','#cda179','#885056','#4c767b']));box(a-16,b+i+10,32,3,'#aa714e')}break;
  default:{
   let w=k==='stool'?6:15,h=k==='pew'?6:10;
   box(a-w+1,b,4,12,'#593639');box(a+w-4,b,4,12,'#593639');box(a-w,b-h,w*2,h+5,'#63393c');box(a-w,b-h,w*2,h,'#a86546');box(a-w,b-h,w*2,2,'#d09556');
   if(k==='supper'){for(let j of [-9,0,9])disk(a+j,b-5,3,2,honey);glow(a,b-6,10,'#ffcd74',.3)}
  }
 }
}
function camera(t){
 let phase=1;
 if(stepAnim){phase=Math.min(1,Math.max(0,(t-stepAnim.time)/100));if(phase>=1)stepAnim=null}
 // Keep the last approach tile in view while the relic leaves its pedestal.
 const offset=relicLift||(phase<1?stepAnim:null),fraction=relicLift?1:1-phase;
 const a=(s.x-(offset?.dx||0)*fraction)*32+16,b=(s.y-(offset?.dy||0)*fraction)*32+16;
 let [u,v]=focusTile((a-16)/32,(b-16)/32);camX=Math.round((u-8)*32);camY=Math.round((v-5)*32);return [Math.round(a),Math.round(b),phase]
}
function drawFog(){
 const r=rooms[s.room],air=r===ridge?'26,42,74':'3,11,30';
 if(fogRev!==rev){
  fogRev=rev;const f=mist.getContext('2d');f.clearRect(0,0,46,34);
  for(let j=0;j<17;j++)for(let i=0;i<23;i++){
   let x=i+s.x-11,y=j+s.y-8,dist=Math.hypot(i-11,j-8);
   let vis=nowVisible(x,y),opaqueGround=['#','H','w'].includes(ground(x,y));
   let shadow=vis?Math.min(.75,Math.max(0,(dist-eyeRange()+1.4)*.24)):known(x,y)?.58:opaqueGround&&!rooms[s.room].dark?.38:.95;
   if(!inside(x,y))shadow=1;
   const mountain=mountainside(r,x,y);if(mountain)shadow=vis?0:.3;
   if(s.room===1&&!vis&&opaqueGround)shadow=.78;
   f.fillStyle='rgba('+air+','+shadow+')';f.fillRect(i*2,j*2,2,2)
  }
 }
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(mist,(s.x-11)*32,(s.y-8)*32,736,544);ctx.restore();
}
function paintGame(now){
 keepLastFrame();
 const t=now,[a,b,phase]=camera(now);
 const r=rooms[s.room],garden=r.id===0||r===shore,pass=r===highPass||r===downs||r===cleft||r===icewalk||r===haulway||r===headland;
 if(!pass&&(terrain!==tileset()||Math.abs(camX/32-patchX-4)>3.5||Math.abs(camY/32-patchY-4)>3.5))makeWorld();
 ctx.save();ctx.translate(-camX,-camY);
 if(r===highPass)drawSnowRoad(t);
 else if(r===haulway||r===headland)drawCrossroads(r,t);
 else if(pass)drawUplands(r,t);
 else{
  ctx.drawImage(bg,patchX*32,patchY*32);
  for(let [x,y,c,r] of lightFX)glow(x,y,r,c,.57)
 }
 if(s.room===0&&s.phase===0&&s.x>=40&&s.x<=75&&s.y>=44&&s.y<=72){
  glow(58*32,60*32,132,'#fcba57',.085);
 }
 if(s.phase&&!pass)box(camX,camY,544,352,'#b44d6738');
 if(r===tower)nave(t);
 if(r===priory)drawPriory(t);
 if(r===mere)lakeside(t);
 if(r===skerries)landmarkShore(t);
 if(r===birches||r===lodge)woodlandDetails(r,t);
 const drowned=atCourt();if(drowned)courtSky(t);
 for(let y=s.y-9;y<=s.y+9;y++)for(let x=s.x-12;x<=s.x+12;x++){
  if(!inside(x,y)||drowned&&!atCourt(x,y))continue;
  let k=ground(x,y),u=x*32,v=y*32,n=salt(x,y);
  let shown=nowVisible(x,y);
  if(k==='mist'&&shown){
   disk(u+16,v+17,13,9,'#638fa7');disk(u+16,v+15,13,8,'#96bace');box(u+10,v+10,11,1,ice);
   star(u+16,v+15,ice,2);glow(u+16,v+14,20,'#73dffc',.27);
  }
  if(!drowned&&watery(k)){
   if(shown)ripples(k,u,v,n,t);
   let d=(n%24+t/81)%24,z=Math.round(2*Math.sin(t/490+x+y));
   box(u+d,v+16+z,6,1,'#9ccde06e');box(u+13,v+8-z,3,1,'#87badd86');
   if(r.id===10&&k==='~'){box(u+d,v+12+z,7,2,'#ff9e49');glow(u+12,v+12,30,'#ff6a19',.22)}
   if(k==='v'&&shown){
    box(u+9,v+12+z,3,1,'#f2efe0');box(u+18,v+19-z,2,2,'#cbdadd');
    if(n%2===0)star(u+19,v+18-z,'#edf4ed',1)
   }
   if(k==='v'&&s.taken['path'+keyAt(x,y)]){disk(u+16,v+16,10,5,'#6296ad9f');box(u+9,v+15,13,1,'#98c8d5')}
  }
  let o=objectAt(x,y);
  if(k==='i'||o?.style==='ivy'){
   let sway=Math.round(2*Math.sin(t/280+x));
   for(let j=0;j<4;j++){let px=u+6*j+5+sway;box(px,v+8+j*3,2,5,'#89b865');box(px+2,v+7+j*3,2,2,'#c0d778')}
   if(s.taken['path'+keyAt(x,y)]){box(u+7,v+4,18,28,'#08192cec');box(u+9,v+27,14,4,'#61715d');box(u+10,v+23,12,2,'#57705e')}
  }
  if(!shown)continue;
  if(r===mere&&k==='v'&&!lakeLow())lakePost(u+16,v+17,t);
  traces(x,y,u,v,t,o,k);
  horizonSigns(x,y,t,k);
  roadHome(x,y,t);
  fieldTraces(x,y,u,v,t,o,k);
  if(!drowned&&!o&&k==='.')meadowWings(x,y,u,v,t,n);
  changedLandscape(x,y,u,v,t);
  memoryFloor(x,y,u,v,t,o);
  if(waterArt(x,y,u,v,t,o,k))continue;
  if(hushArt(x,y,u,v,t,o,k))continue;
  if(postIsleArt(x,y,u,v,t,o))continue;
  if(!s.room&&x>=39&&x<=50&&y>=51&&y<=63)groveFloor(x,y,u,v,t,o);
  if(s.room===sea.id)tideWheel(x,y,u,v,t);
  if(s.room===wharf.id)wharfTile(x,y,u,v,t);
  if(havens.has(keyAt(x,y)))windbreak(u+16,v+16,t);
  const danger=seams.get(keyAt(x,y));
  if(danger)drawCrossing(danger,u+16,v+16,t);
  leadLight(x,y,u,v,t,o,k);
  if(o?.k==='brake')continue;
  if(o?.roving)drawRoamer(o,t);
  else if(o){special(o,t);if(o.k==='tomb'&&o.linen!=null&&!s.phase)linenArt(o,u+16,v+16,t)}
  else if(stagAt(x,y)){
   glow(u+16,v+14,28,'#6eeaff',.6);sprite('deer',u+16,v+26+Math.round(Math.sin(t/420)));star(u+27,v+5,honey)
  }
 }
 if(r===winterCopy)echoSnow(a,b,t);
 memoryScene(t);drawWake(t);drawHunt(t);
 if(target&&!modal&&nowVisible(...target)){
  const k=tile(...target);
  if(!['#','H','i','w'].includes(k)&&!hiddenDoor(objectAt(...target))&&!threatTile(...target))
   corners(...target,havens.has(keyAt(...target))?'#93ffdf':'#ffde9f')
 }
 for(let id in pins){
  const [page,tileID]=id.split(':').map(Number);
  if(page!==sheetId()||!visible.has(tileID))continue;
  const [x,y]=xy(tileID),px=x*32+28,py=y*32+1;
  box(px-1,py-1,2,13,'#531935');box(px,py,1,11,'#ffe2d7');
  box(px-7,py,7,5,'#fa7d99');box(px-7,py,6,1,'#ffd2cf')
 }
 for(let [x,y] of autoPath)if(nowVisible(x,y))box(x*32+15,y*32+15,3,3,'#ffefb1b0');
 if(s.room===inn.id)innCat(t);
 if(pass)softHaze(r);else drawFog();
 // The sails, cable and island silhouettes project over non-walkable cells.
 // Shade the path, leaving the landmark whole instead of cutting it in tiles.
 if(r===downs){
  millTower(t);
  if(nowVisible(13,12))special(things.get(keyAt(13,12)),t)
 }
 if(r===cleft&&!nowVisible(22,15))drawCapstan(22*32+16,15*32+16,t,s.discoveries.span);
 if(s.room===wharf.id)wharfVista(t);
 const tint=s.phase?'#ffb165':'#ffe4a9';
 glow(a,b,r.dark?89:36,tint,r.dark?.23:.17);disk(a,b+11,12,4,'#030c23af');
 if(s.room===0&&s.phase===0&&s.x>=46&&s.x<=74&&s.y>=48&&s.y<=70){
  for(let n=0;n<9;n++){
   let off=t/7000+n*.85;
   let x=56*32+33+Math.sin(off)*6,y=56*32-3-off%5*9;
   ctx.globalAlpha=(1-off%5/5)*.26;disk(Math.round(x),Math.round(y),2+n%3,2+n%3,'#dadfec');ctx.globalAlpha=1
  }
 }
 if(ghost){ctx.save();ctx.globalAlpha=.5+.08*Math.sin(t/420);drawTravelerEcho(a,b-3-Math.round(Math.sin(t/520)*2),now,t,phase);ctx.restore()}
 else drawTravelerEcho(a,b,now,t,phase);
 if(shelterFlash)drawShelterFlash(a,b,t);
 travelingWind(a,b,t);
 if(s.bag.includes('letter')&&!s.discoveries.post)paperBird(a-11,b-15+Math.sin(t/410)*2,ice,Math.sin(t/215)*2);
 if(mapCut)fieldStrike(now);
 if(fieldLoot.length)drawFieldLoot(now,a,b);
 if(phase===1&&!windLeft()){box(a-5,b+17,11,1,'#ffe8a1');box(a-2,b+18,5,1,'#ffe8a1')}
 if(burst&&now-burst.t<390){
  let q=(now-burst.t)/390;
  if(q<.45)glow(burst.x,burst.y,38,burst.c,.8);
  for(let i=0;i<12;i++){let dx=Math.cos(i*6.28/12),dy=Math.sin(i*6.28/12);box(burst.x+dx*q*26,burst.y+dy*q*24-q*8,Math.ceil(3-3*q),2,burst.c)}
 }
 ctx.restore();
 if(r===highPass)alpineForeground(a,b,t);
 if(r===downs||r===birches)birchWind(t,r);
 borderWeather(s.room,t);seasonAir(t);
 if(!atCourt()&&s.room!==tower.id&&distanceToBell()>6)airMotion(t,soundRegion());drawPassage(now);
 const hue=r.style[s.y*r.w+s.x],petal=s.phase||hue===3;
 for(let i=0;i<(petal?48:25);i++){
  let x=(i*179+Math.sin(t/1800+i)*10+11+(petal?t/85:0))%544,y=(i*109+Math.sin(t/2300+i)*15+16+(petal?t/41:0))%352;
  let val=Math.sin(t/850+i*4);if(val>.05){ctx.globalAlpha=val*.76;if(petal&&garden)box(x,y,3,2,'#ffc2cd');else{glow(x,y,6,themes[hue][12],.32);box(x,y,1,1,honey)}ctx.globalAlpha=1}
 }
 const dim=r.dark&&!ghost;let g=ctx.createRadialGradient(272,176,dim?50:110,272,176,320);g.addColorStop(0,'#08102a00');g.addColorStop(.7,dim?'#040a1cbf':'#0612262b');g.addColorStop(1,dim?'#030918ff':'#04112893');box(0,0,544,352,g);if(relicLift)paintRelicLift(now,a-camX,b-camY);
 else{lowLife(t,s.hp/s.max);gestureMark(now);drawGains(now,a-camX,b-camY);
  if(mapEcho?.kind==='retreat')retreatShade(544,352,1-ramp((now-mapEcho.t)/370))}
 drawThreshold(now)
}
// A color pair and a small hand-pixeled silhouette for every new encounter.
Object.assign(sprites,{
 amber:sprites.slime,frost:sprites.bat,
 maw:['..xxxxxxxxxx..','.xygggggggggx.','xggoooooooogox','xgormmmmmrogox','xgrryxrrxyrrgx','xggggggggggggx','xwxwxwxxwwxwxx','xxmxxxmmxxxmxx','xmxwxrrrrxwxmx','xwwxrrmmrxwwxx','.xggrrmmrgggx.','..xxrmrmxxxx..','....xrrx......'],
 tanuki:['..xx......xx..','.xopxxxxxxpox.','.xggyooyygogx.','..xoyyyyyoox..','..xgoxyyxogx..','..xyxxppxxyx..','..xpppxppppx..','xxoxpyyyyppxx.','xgoxggxxggoox.','.xgyoxrrxoypx.','.xoooxrgxooox.','..xxxgggggxx..','...xxx...xx...'],
 beast:['.y..............y.','.gg............gg.','.gym..........myg.','..gymxxxxxxxxmyg..','..xgxzzbbzzzzxgx..','.xbggbxbbxxbggbbx.','..xzzyzzggzzyzzx..','..xbrgggxxgggrbx..','.xbxxrrxzzxrrxxbx.','xzzbxxxzwwzxxxbbzx','xbzbbzbsxxsbzbzzbx','.xzzxsswwwwssxzzx.','..xzbxwxxxxwxbzx..','.xzbbzxwwwwxzbbzx.','xxbsxzzxggxzzxsbbx','xsbxzzzzggzzzzxbsx','xzzxsszbxxbzssxzzx','xssbxxxzxxzxxxbsbx','xgsgsx.....xxgsggx','xxxxx........xxxxx'],
 wyrm:['...x....x...x...','..xgx..xgx.xgx..','..xgrxxrrgxgrx..','.xrmrxgggrrmrx..','.xrggrryygrrgxx.','xgmmxxrgrxxmmrx.','.xrgxyxxxxggrrx.','..xrrrroooorxrx.','..xormwwwwwxxxrx','...xrmxrrrxgxxgx','..xgrroggorrxrx.','.xgrmrgyygrmmmx.','.xgmxroggormxmx.','..xxoxooooxoxx..','..xxxx....xxxx..'],
 moth:['..x..x...x..x..','.xwx.xl.lx.xwx.','xwslx.xgx.xlswx','xswllxxyxxllwsx','.xllkbxyxbkllx.','..xklkxyxklkx..','.xslkkxyxkklsx.','xwlskxxyxxkslwx','xslkx.xgx.xklsx','.xkx...x...xkx.','..x.........x..'],
 warden:['......y......x.','..g..gyg..g..xx','..gygggggyg..xg','..xubbgubbx..xv','..xbbuguubx..xv','..xxxxgxxxx..xv','..xvrxgxrvx..xv','..xuubgbuux..xx','.xgggggggggx.x.','xvubzuguzbuvxx.','xuzxggwggxzuox.','xzzxzuguzxzzxx.','.xzxzgggzxzzxx.','..xzbbxbbzxx.x.','..xggxxxggx..x.','..xxx...xxx..x.'],
 smith:['...xxxxxx....','..xommmmox...','.xommrrrrmx..','.xgggggggggx.','xoxpggppggpx.','xoxpxppppxpx.','.xxppooooppox','..xpooyyoopx.','xggxoooooox..','xbsxoryyrox..','xxoxmsggsmx..','.xpxmsoosmpx.','.xoxoggggox..','..xxoxxxox...','...xxx.xxx...'],
 forge:['.....xxxxx.....','....xooooox....','...xxbsssbxx...','..xbsbssbsbbx..','.xbsbbbbbbbbbx.','.xbbxxooooxbbx.','.xbxxmrrmmxxbx.','.xbxmrgygrmxbx.','.xbbrrrrrrrbbx.','xsssssssssssssx','xxxxxxxxxxxxxxx','.xbboxxxxxobbx.','.xbbbbooobbbbx.','xxxxxxxxxxxxxxx'],
 diagram:['..xxxxxxx...','.xyggggggxx.','xgwsswwssgx.','xgsbbbbbbgx.','.xsbwbwwbgx.','.xsbwwwbbgx.','.xsbwwbbbgx.','.xsbwbbbbgx.','.xssbssbbgx.','xgggggggggx.','xyyyyyyyywx.','.xxxxxxxxx..'],
 blade:['..........xx','.........xwx','........xwsx','.......xwsx.','......xwsx..','..xx.xwsx...','..xgxwsx....','...xggx.....','..xoxygx....','.xox.xxgx...','xgx....xx...','xx..........'],
 double:['....xx....xx','...xwx...xwx','..xwsx..xwsx','.xwsx..xwsx.','.xsx..xwsx..','xgxx.xwsx...','.xwgxggx....','..xxxoxggx..','...xox..xx..','..xgx.......','..xx........'],
 armor:['..xxx..xxx..','.xsggxxggsx.','xssbswwsbssx','xggbsggsbggx','.xxbswwsbxx.','..xssggssx..','..xsbwwbsx..','..xgssssgx..','.xsbggggbsx.','.xsbbxxbbsx.','..xxx..xxx..'],
 ring:['....xx....','...xwwx...','..xgssgx..','.xggggggx.','xgyx..xggx','xyx....xgx','xgx....xgx','xggx..xygx','.xggggggx.','..xxxxxx..'],
 pendant:['x........x','gx......xg','.gx....xg.','..gx..xg..','...xggx...','..xgyggx..','.xgywwggx.','xgywsssggx','.xgsssggx.','..xgsggx..','...xggx...','....xx....'],
 cloak:['....xxxx....','...xwsssx...','..xwssbbsx..','..xsbbbbbx..','..xbgwwgbx..','..xssggssx..','.xssbssbssx.','.xwsbssbssx.','xwssbssbsssx','xsgggssgggsx','xx..xxxx..xx'],
 lens:['...xxxx...','..xgyygx..','.xgswwsgx.','xgswwsssgx','xgwsssbsgx','xgswsbsbgx','xgssbsbbgx','.xgsbbbgx.','..xggggx..','..xoooo x.'.replace(' ',''),'.xggggggx.'],
 mask:['.xx......xx.','xwsxxxxxxswx','xwsssggssswx','xssgswwsgssx','.xssxxxxssx.','.xwxsggsxwx.','..xsswwssx..','..xwsggswx..','...xwsswx...','....xxxx....'],
 crown:['.....xx.....','xx..xyyx..xx','xyxxgwwgxxyx','xggggssggggx','.xgsyggy sgx.'.replace(' ',''),'.xyggggggyx.','.xgggwwgggx.','.xxxxxxxxxx.'],
 maul:['.....xx.....','....xwwxx...','...xwgggsxx.','..xwgbbbgssx','...xsggbgsx.','....xsggsx..','...xoxssx...','..xox.xx....','.xox........','xgx.........','xx..........'],
 hatchet:['....xx..xx..','...xssxxgx..','..xwggooxx..','...xsgoxssxx','...xxooggwsx','...xoxxggssx','..xox..xssx.','.xox....xx..','xgx.........','xx..........'],
 watch:['....xx....','...xggx...','..xggggx..','.xgwwwwgx.','xgwwxwwwgx','xgwwxwwwgx','xgwwxxwwgx','xgswwwwsgx','.xgssssgx.','..xggggx..','...xxxx...'],
 flare:['....xx....','...xggx...','..xoooo x..'.replace(' ',''),'.xggggggx.','..xsbsbx..','..xswwbx..','..xgwwgx..','..xswssx..','.xggggggx.','.xxxxxxxx.'],
 shard:['....x...','...xyx..','..xywsx.','.xwslsx.','.xwssbx.','xwsbsbx.','xssbbx..','.xbbx...','..xx....']
});
const swatches={amber:{l:'#ffdb6a',k:'#dc7237',z:'#7f343a'},frost:{u:'#528abc',v:'#b1e5fd',l:ice},black:{s:'#43466a',w:'#7277a7',b:'#202340',g:'#bf6874'}};
const itemLooks={
 sprout:['blade','#67e0b7'],bone:['blade','#f5d8b4'],mail:['armor','#e57d6c'],dew:['pendant','#5cdbbe'],wing:['cloak','#a686ea'],thorn:['pendant','#e777a7'],
 fang:['double','#e49561'],basalt:['armor','#91adbf'],soul:['ring','#ab84d7'],hammer:['maul','#7bbadc'],veil:['cloak','#74d7de'],lamp:['flare','#a793f1'],
 scale:['blade','#eb5875'],mute:['blade','#7bcdff'],mirror:['lens','#82dfe8'],mask:['mask','#d0bfad'],axe:['hatchet','#ee8657'],time:['watch','#8d92ca'],crown:['crown','#df94fc'],
 amber:['pendant','#f2a437'],coal:['armor','#ffae55'],eclipse:['blade','#c284fc'],banner:['cloak','#fbc670']
};
const dropColors=['#86e9c2','#ad95d8','#ef8186','#e2dfb8','#e57b56','#b7cfe8','#64e0de','#efa25c','#916dbe','#ddcb9a','#6ad4fc','#eb7658','#e1b663'];
function littleArt(name){
 let [group,id]=name.split(':'),mob=bestiary[id]?.row;
 let [kind,color]=itemLooks[id]||[];
 if(group==='relic')return relicArt(id);
 if(group==='trait')return stamp(name,48,48,()=>{ctx.scale(3,3);inkBadge(id,8,8)});
 if(group==='witness')return stamp(name,48,48,()=>personArt({role:id,x:0},24,28,0));
 if(group==='enemy'){kind=mob[5];color=null}
 if(group==='part'){kind='shard';color=dropColors[Object.keys(drops).indexOf(id)%dropColors.length]}
 if(group==='pixel'){kind=id;color=null}
 const img=stamp('icon:'+name,48,48,()=>{
  const p=color?{s:color,l:color,b:'#5f5a79'}:swatches[kind]||{};
  glow(24,24,23,color||'#e6bb7d',.15);
  sprite(kind,24,24+sprites[kind].length,p)
 });
 return img
}
function smithArt(o,t,a,b){
 const k=o.k;
 if(k==='smith'){
  disk(a,b+10,12,4,'#071323a9');sprite('smith',a,b+12,{r:['#f27144','#7f9fea','#5dc8b5'][o.station]});star(a+9,b-21+Math.round(Math.sin(t/350)),honey);return true
 }
 if(k==='kiln'){
  sprite('forge',a,b+13);flame(a,b-1,t);box(a-11,b+3,23,3,'#8191a2');
  for(let j=0;j<3;j++){let d=(t/60+j*7)%21;box(a-7+7*j+Math.sin(t/250+j)*3,b-9-d,1,2,gold)}
  return true
 }
 if(k==='crack'||k==='seal'){
  let seal=k==='seal';
  for(let i=0;i<4;i++){let w=i%2===0?8:16;stone(a-16,b-16+i*8,w,9,themes[4]);stone(a+w-16,b-16+i*8,32-w,9,themes[4])}
  if(seal){
   glow(a,b,23,'#ed8541',.44);
   for(let j=-10;j<=10;j++){box(a+j,b-11+Math.abs(j),2,2,honey);box(a+j,b+10-Math.abs(j),2,2,gold)}
   star(a,b,gold,4);box(a,b-16,1,32,gold)
  }else{
   for(let j=0;j<30;j++){let dx=Math.round(Math.sin(j*.44)*3);box(a+dx-2,b-15+j,4,2,ink);box(a+dx+1,b-15+j,1,1,'#d1beb0');if(j<12)box(a+dx-j,b-14+j*2,2,2,ink)}
  }
  return true
 }
 if(k==='cache'){glow(a,b,26,'#74ccff',.6);sprite('chest',a,b+10,{g:'#8ee6ff',r:'#5e7fd8',m:'#435387'});star(a,b-12,ice);return true}
 return false
}
