// There is no quest flag on either entrance. The walls and the cat are
// visible in both eras and the return tile never doubles as a door.
const wharf=region('牆裡的渡口',35,21,6,'~');
for(const x of [3,22])rect(wharf,x,9,10,3,'-',6);
const innSeam=door(inn,4,8,'seam',wharf,30,10);
const capeSeam=door(loft,15,10,'seam',wharf,4,10);
door(wharf,31,10,'out',inn,5,8,{other:innSeam.id});
door(wharf,3,10,'out',loft,14,10,{other:capeSeam.id});
const hiddenDoor=o=>(o?.style==='ivy'||o?.style==='seam')&&!s.taken['path'+o.id];
const catSteps=[[21,10],[20,10],[20,9],[19,9],[18,9],[17,9],[17,10],[17,11],[16,11],[15,11],[14,11],[14,10],[13,10]];
const wetPrints=new Map(catSteps.map(([x,y],i)=>[idAt(wharf.id,x,y),i]));
const waterStep=(x,y)=>s.room===wharf.id&&wetPrints.has(keyAt(x,y));
for(const x of [4,11,23,30])put(wharf,x,9,'lamp');
put(wharf,24,11,'stool');put(wharf,25,11,'stool');
tale(wharf,26,11,'sign','末班船','等船的人請坐。若是貓，仍照平常那樣走。',{pastStory:'岬角往暮溪村。兩名大人，一名小孩。籃子不另收費。\n\n小票的背面畫了一條床單，中間那條打了紅結。'});
tale(wharf,6,9,'m','留在船上的票根','西窗的牆太薄了，夜裡聽得見旅店客人的鼾聲。\n\n有時也聽得見磨坊的水輪。落潮燈西岸的花，還是那麼白。');
put(wharf,8,11,'cache',{name:'繫著紅繩的飯盒',text:'魚骨頭排成了兩列。盒底有張小紙條。「記得送牠回旅店。」',part:'1'});
things.get(idAt(0,56,62)).story='鬍鬚沾著一點白灰，腳掌上還黏著一小片貝殼。你抬起頭，牠正看著旅店的西牆。';
function atWharfDoor(o){
 if(o.style==='seam'){
  s.taken['path'+o.id]=1;s.wharfBank=o===innSeam?'east':'west';
  remember('seam','小鹿旅店的西牆','小小的鹽腳印穿過牆腳。另一邊，海面上也有一行。')
 }else if(o.r===wharf.id){
  s.taken['path'+o.other]=1;delete s.wharfBank
 }
}
function followPrints(x,y){
 if(s.room!==wharf.id)return;
 if(waterStep(x,y)){
  const tag='path'+keyAt(x,y);
  if(!s.taken[tag]){s.taken[tag]=1;flash(x,y,'#abfaff')}
  return
 }
 const side=x<=12?'west':'east';
 if(s.wharfBank&&s.wharfBank!==side&&!s.discoveries.wharf){
  checkpoint();s.discoveries.wharf=1;
  remember('wharf','三張船票','小鹿旅店西牆和岬角燈室東牆，中間只隔了十三個貓腳印。');
  sceneryEvent('tide',x,y);fx('copper')
 }
 s.wharfBank=side
}
// The compass flame outlines traversable secrets, without changing reach,
// revealing fogged squares, or adding markers to the atlas.
function leadLight(x,y,u,v,t,o,k){
 if(!hasRelic('pilot')||s.taken['path'+keyAt(x,y)])return;
 if(!(k==='i'||k==='v'||hiddenDoor(o)||waterStep(x,y)))return;
 const d=Math.hypot(s.x-x,s.y-y);
 if(d>4.6)return;
 const f=.5+.5*Math.sin(t/340+y-x),power=(1-d/5)*(.6+f*.4);
 const a=u+16,b=v+11+f*4;
 glow(a,b,21,'#ffbb54',power);
 ctx.save();ctx.globalAlpha=power;
 disk(a,b,4,4,'#ed8740');disk(a,b-2,2,4,honey);box(a,b-4,1,3,ice);
 arc(a,b+9,7,.34,2.8,gold,1);ctx.restore()
}
