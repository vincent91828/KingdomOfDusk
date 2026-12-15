// The last stop reuses empty sea, within the original map. The porter walks
// only when the player moves. Two ticks per opening avoid checkerboard locks.
const outpost={name:'回信礁',x:50,y:87,landing:[50,86]};
piers.push(outpost);addPier(outpost);
rect(L,46,83,9,3,'.',6);rect(L,48,82,5,1,'.',6);
rect(L,47,78,7,3,'.',6);rect(L,50,80,1,7,'-',6);
named(L,50,82,5,5,'回信礁','紙船最後停泊的地方。');
scatter(L,'bloom',[47,84,53,85,48,79,51,78]);
scatter(L,'!',[47,83,53,83,48,80,52,80]);
const inspector=guard(L,50,81,'7',215,28,25);
bindRanks();
inspector.profile[0]='驗信的亡魂';
lookingGlass(L,51,84,53,84,'郵差踩著一排濕漉漉的鞋印，走到橋頭。每逢兩頂帽簷重疊，驗信人就欠一次身。');
const mailSlot=put(L,50,78,'cache',{name:'第八封信',text:'收件人寫著「那位從王國外走進來的人」。信封裡是莉亞畫的你，肩上趴著那隻紙鳥。攻擊 +2，生命上限與生命 +25',atk:2,hp:25});
tale(L,46,85,'sign','投遞區外','王國境內，一枚。境外，兩枚。\n\n寄往明天的郵件，不收郵資。',{pastStory:'今日投件七封。郵差一名未歸。'});
tale(L,52,79,'picture','寄件口','紙船裡的字跡浮上來，又沉下去。',{vista:'west',pastStory:'紙船向著王國之外的海面，排成一條細線。'});
const porterX=()=>[47,48,49,50,50,51,52,53,52,51,50,50,49,48][s.steps%14];
function atInspection(k,x,y,r){
 return k==='7'&&r===0&&x===50&&y===81
}
function inLine(k,x,y,r){
 return atInspection(k,x,y,r)&&s.room===r&&s.x===50&&s.y===82&&porterX()===50
}
function postIsleArt(x,y,u,v,t,o){
 if(s.room!==0||x<46||x>54||y<78||y>86)return;
 const a=u+16,b=v+16;
 if(y===83&&x>=47&&x<=53){
  for(const n of [-1,1]){
   box(a+5*n,b+n*3,4,2,'#624545');box(a+5*n,b+n*3+3,2,1,'#624545');
  }
  if(!s.taken[inspector.id]&&x===porterX()){
   ctx.save();ctx.globalAlpha=s.phase ? .78 : .46;
   sprite('npc',a,b+8,{l:'#86efff',g:'#91c3ff',k:'#497597',p:ice});
   box(a-10,b-15,21,4,'#2178ae');box(a-7,b-19,14,5,'#87c1cd');
   box(a+5,b,9,7,'#694032');box(a+6,b+1,7,3,honey);
   ctx.restore()
  }
 }
 if(x===50&&y===82&&!s.taken[inspector.id]&&!s.spared[inspector.id]){
  const clear=porterX()===50;
  for(const j of [-1,1]){
   box(a+j*12,b-15,2,30,clear?'#a4ffde':'#8e5e49');
   if(clear)star(a+j*12,b-9,honey)
  }
  if(clear)glow(a,b-8,21,'#72e6c5',.36)
 }
 if(y===79&&x===50){
  box(a-5,b,11,6,'#fff2c9');beam(a-5,b,a,b+4,bronze);beam(a,b+4,a+5,b,bronze);
  box(a-1,b+3,3,2,red)
 }
 if(o?.id===mailSlot.id){
  box(a-11,b-13,23,27,ink);box(a-9,b-12,19,24,'#a23e46');box(a-7,b-11,15,21,'#d05a4e');
  box(a-6,b-6,13,4,ink);box(a-12,b-14,25,4,bronze);box(a-11,b-13,23,1,gold);
  star(a,b+4,honey);paperBird(a-2,b-18+Math.sin(t/275),ice,2);return true
 }
 if(s.taken[mailSlot.id]&&y===81&&watery(ground(x,y))&&x!==50){
  const n=salt(x,y)%7000;let z=(n+Math.floor(t*.45))%240;
  if(z<90)paperBird(a,b-10+z*.16,honey,1)
 }
 return false
}
