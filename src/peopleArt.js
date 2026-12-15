// Small, location-specific portraits drawn in the same pixel grid as the traveller.
const cloth={
 officer:['#7491b5','#374260','#d8d7c8'],miner:['#cf8158','#6c3b34','#64372d'],
 hunter:['#77ac85','#264e45','#ad593f'],digger:['#9081a8','#43325b','#e7c6a3'],
 watchman:['#4892a4','#205275','#c1cdd2'],host:['#c97845','#6c332c','#99543b'],
 priest:['#897db3','#49416c','#797281']
};
function personArt(o,a,b,t){
 const typ=o.role||o.k,f=still?0:Math.round(Math.sin(t/510+o.x)),foot=b+12;
 disk(a,b+10,11,4,'#05122980');
 if(typ==='hunter'&&!s.phase){
  for(const sign of [-1,1]){
   box(a+sign*6-2,b-2,5,11,'#432736');box(a+sign*6-3,b-1,7,3,'#b57348');
   box(a+sign*6-2,b+6,8,4,'#713c32');box(a+sign*6-2,b+9,8,1,ink)
  }
  beam(a-5,b-3,a+12,b-8+f,ice);return
 }
 if(o.k==='girl'){
  glow(a,b-4,22,'#79dbcb',.28);
  sprite('npc',a,foot+f);box(a+6,b-11+f,6,3,'#df374b');box(a+9,b-9+f,2,6+f,red);
  box(a-9,b+5,4,3,ice);box(a-11,b+6,3,2,'#fdebaa');
  if(s.discoveries.post)paperBird(a+13,b-10+2*f,ice,f);
  return
 }
 const [l,k,g]=cloth[typ];
 sprite('npc',a,foot+f,{l,k,g,y:g,o:k,w:'#e5d7bc'});
 const y=b-13+f;
 if(typ==='officer'){
  box(a-11,y-2,22,6,k);box(a-6,y-6,13,6,l);box(a-11,y+1,22,2,gold);box(a-2,y-4,4,5,gold);
  box(a-10,b+3,19,4,'#5f3340');for(let i=0;i<3;i++)disk(a+1+i*3,b+3,1,1,gold)
 }else if(typ==='miner'){
  disk(a,y+1,9,6,'#bf7640');box(a-12,y+2,24,3,'#f6ad51');box(a-3,y-2,6,6,ink);
  disk(a,y,2,2,honey);glow(a,y,13,gold,.45);box(a+8,b,4,9,bronze)
 }else if(typ==='digger'){
  box(a-13,y,26,3,ink);box(a-7,y-6,14,7,'#261f38');box(a-7,y-2,14,2,'#ad8190');
  box(a+10,b-11,2,19,bronze);box(a+8,b+5,6,5,'#91a6bd');box(a+9,b+10,4,2,'#596581')
 }else if(typ==='hunter'){
  polygon('#2c563e',a-14,y+5,a+4,y-10,a+10,y+5);
  box(a-9,y+1,19,3,'#88b367');beam(a,b-1,a+11,b+7,'#efdab8',2);
  box(a-9,y+3,2,22,'#e6dbbd')
 }else if(typ==='watchman'){
  box(a-10,y,21,4,'#f3daa2');box(a-6,y-4,13,5,'#294758');box(a-5,y+12,10,3,g);box(a-3,y+15,6,3,g);
  box(a+8,b,6,10,bronze);box(a+9,b+2,4,6,honey);glow(a+10,b+4,20,'#ffd086')
 }else if(typ==='priest'){
  box(a-8,y+5,16,1,ink);disk(a+4,y+6,4,4,bronze);disk(a+4,y+6,3,3,'#76bac6');star(a+5,y+5,ice,1)
 }else{box(a-8,y+13,16,6,'#743e3f');box(a-5,b+4,10,5,'#fff1c8')}
}
function paperBird(a,b,col,step){
 polygon(col,a-7,b-3-step,a-1,b+1,a+6,b-5-step,a+2,b+3,a-3,b+3);
 box(a+3,b,4,1,honey)
}
function footsteps(a,b,t){
 for(let j=-1;j<=1;j++){
  const c=j===1?'#eac192':'#fff0c0';
  box(a+6*j-2,b+4*j,3,2,c);box(a+6*j-2,b+4*j+3,2,1,c)
 }
 if(!still)star(a+Math.sin(t/1420)*10,b-6,honey,1)
}
function memoryFloor(x,y,u,v,t,o){
 const a=u+16,b=v+16;
 if(s.room===0){
  if(x===58&&y===61&&!o){
   arc(a,b,7,0,6.284,'#f8edc4',1);beam(a-10,b,a-9,b-11,ice);beam(a+10,b,a+9,b-11,ice);box(a-10,b-11,20,1,honey)
  }
  if((x===60&&y===61||x===62&&y===60||x===64&&y===59)&&followedMirror())footsteps(a,b,t);
  if(x===94&&y===33&&s.phase){
   box(a-11,b-1,23,11,'#d1ced1');box(a-10,b-2,20,6,'#fff6ef');box(a-5,b+1,1,9,'#9fadc7');
   box(a-13,b-3,27,1,bronze);box(a+6,b-4,2,6,'#e8b262')
  }
 }
 if(o?.k==='mirror'&&(s.dark[o.lamp]||s.phase)){
  const j=still?0:Math.sin(t/720);
  box(a+1,b-6+j,4,4,'#e8bc7d');box(a,b-2+j,6,4,'#70c7c2');
  box(a+4,b-6+j,2,2,red)
 }
 if(s.room===inn.id&&x===6&&y===11&&!s.bag.includes('letter'))paperBird(a-3,b-4,ice,Math.sin(t/183)*3);
 if(s.room===hut.id&&x===11&&y===8&&s.phase){
  disk(a,b-4,8,6,'#c13f35');box(a-1,b-12,2,4,bronze);disk(a+2,b-11,3,1,'#badd79')
 }
}
function memoryScene(t){
 if(s.room!==abbey.id||!s.phase||!nowVisible(11,6))return;
 // The silent service. A strand parts, the candles stop and the paper
 // calendar ignites. The loop never takes movement away from the player.
 const a=11*32+16,b=6*32+16,q=still ? .68 : (t%10500)/10500;
 const fade=still ? .68 : Math.min(1,q*8,(1-q)*7),cut=Math.min(1,Math.max(0,(q-.46)*8));
 ctx.save();ctx.globalAlpha=fade*.75;
 beam(a,b-130,a,b-60-16*cut,'#f3cc85',2);
 disk(a,b-46,15,15,'#694657');disk(a,b-46,12,12,'#deb968');
 box(a-12,b-47,25,10,bronze);box(a-16,b-37,33,4,gold);disk(a,b-32,3,3,ice);
 beam(a,b-30,a-21,b-10,bronze,2);
 beam(a-21-cut*8,b-10+cut*15,a-67,b+43,'#efb870',2);
 sprite('bishop',a+74,b-6,{m:'#772846',r:'#fc795d'});
 const leaf=within01((q-.43)*3);
 box(a+48+20*leaf,b-8-9*leaf,9,12,'#f8dbaa');box(a+50+20*leaf,b-7-9*leaf,5,2,red);
 if(leaf>.5)flame(a+63,b-8,t);
 if(cut>0)for(let i=0;i<9;i++)box(a-21-Math.sin(i)*cut*14,b-10+cut*i*3,2,1,honey);
 ctx.restore()
}

