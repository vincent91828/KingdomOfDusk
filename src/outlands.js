// Each frontier uses a different way to cross. The same flags drive the
// walking grid, chart, and scenery. No map arrays are mutated at runtime.
const haulway=region('赤砂貨運井',33,23,10);
const mere=region('棲鐘湖',39,30,11);
const headland=region('鯨骨海崖',31,23,6);
const skerries=region('三帆列礁',65,24,6,'~');
const wagons=[{bit:1,y:7,rail:8,name:'北'},{bit:2,y:15,rail:14,name:'南'}];
const freightAim=()=>s.turnout||1;
const deckHeld=bit=>s.freight===bit||!!(s.catches&bit);
const freightThrough=()=>s.catches===3;
{
 const r=haulway;
 rect(r,4,8,8,7,'.');rect(r,8,5,4,13,'.');
 path(r,'+',0,[4,11,10,11,10,7,11,7]);path(r,'+',0,[10,11,10,15,11,15]);
 for(const {bit,y,name} of wagons){
  rect(r,19,y-2,6,5,'.');path(r,'+',0,[19,y,23,y]);
  put(r,20,y+(bit===1?-1:1),'pawl',{name:name+'橋棘爪',bit})
 }
 rect(r,25,10,4,3,'.');rect(r,23,11,3,1,'+');
 newTrail(forgeLand,5,13,r,5,11,'track');
 newTrail(r,4,11,forgeLand,5,14,'track','熔爐西口');
 newTrail(forgeLand,24,13,r,27,11,'track','貨運井東臺');
 newTrail(r,28,11,forgeLand,24,14,'track','絞盤台');
 put(r,11,10,'switchRail',{name:'扳道桿'});
 put(r,11,12,'dispatch',{name:'放車鏈'});
 tale(r,7,9,'sign','兩座秤橋','先扳桿，再拉鏈。貨車壓在哪邊，就升起哪一座橋。過去記得把棘爪扣上。',{pastStory:'東臺兩道鎖，一道跟北橋，一道跟南橋。別忘了替下個班的人留條路。'});
 put(r,22,5,'cache',{name:'未交班的礦燈',part:'scarab',text:'燈罩用一整片焦金殼打成。'});
 put(r,23,17,'cache',{name:'高爐的紅砂',text:'能磨掉刃口的缺角。攻擊 +2',atk:2});
 put(r,25,10,'clapper',{name:'交班鐘'});put(r,8,17,'p');
 rect(r,21,11,2,1,'-');
 put(r,21,11,'cache',{name:'車長的置物箱',text:'兩枚黃銅扣穿在皮帶上。防禦 +2，生命上限與生命 +15',def:2,hp:15});
 trailFoes(r,[22,6,'orebat'],[23,16,'rivet'],[9,5,'cinder']);
 named(r,23,11,5,1.8,'交班臺','兩條鐵鍊分別垂向南北兩座秤橋。');
 places[r.title]='熱氣從無底的豎井裡湧上來。黑暗裡，還有好幾盞礦燈在移動。'
}
function changeFreight(o){
 const old=s.freight||0;
 if(o.k==='pawl'&&(s.catches&o.bit)){fx('click');return}
 if(o.k==='switchRail'&&old){flash(11,12,'#ffaf5e');fx('click');return}
 if(o.k==='pawl'&&!deckHeld(o.bit))return;
 checkpoint();
 if(o.k==='switchRail'){
  s.turnout=3-freightAim();fx('click');flash(11,10,freightAim()===1?'#79f5ff':'#ffb65a')
 }else if(o.k==='dispatch'){
  s.freight=old?0:freightAim();
  sceneryEvent('freight',11,11);passage.run=old||s.freight;passage.recall=!!old;
  fx('wall')
 }else{
  s.catches=(s.catches||0)|o.bit;
  if(freightThrough()){
   s.discoveries.rails=1;
   remember('rails','交班','兩座棘爪都扣上了。交班臺升到軌道旁，熔爐西口和絞盤台之間有了能步行的路。');
   fx('copper')
  }else fx('wall');
  flash(o.x,o.y,'#82ffe9')
 }
 reveal();update();storeGame()
}
// Only the dusk basin drains. High water can always be revisited at the
// shore mirror. Both exits and the glass land above the high-water line.
const lakeLow=()=>!!s.discoveries.sluice&&!s.phase;
// Each house blocks three columns, including the row above its door.
// Keep the cache at (13,14) on the street even after it has been collected.
const lakeHouses=[[15,15],[18,11],[22,15]];
{
 const r=mere;
 rect(r,4,6,30,17,'.');rect(r,8,9,21,11,'~',6);
 path(r,'+',0,[33,15,31,15,31,7,6,7,6,14,4,14]);
 rect(r,13,20,12,3,'~',6);rect(r,8,19,5,4,'.');rect(r,24,20,5,3,'.');
 rect(r,17,17,4,4,'.',11);rect(r,17,20,4,2,'~',6);
 rect(r,19,18,1,2,'+',11);
 // A chain of half-submerged posts also leads from the eastern bank to
 // the belfry. Its roof stays visible over both versions of the lake.
 path(r,'v',0,[28,18,25,18,25,17,21,17],6);

 newTrail(forest,42,25,r,32,15,'reeds');
 newTrail(r,33,15,forest,42,24,'reeds','樹洞茶屋');
 newTrail(forest,23,25,r,5,14,'reeds','棲鐘湖西堤');
 newTrail(r,4,14,forest,23,24,'reeds','百年杉');
 fire(r,30,16,'棲鐘湖東堤');
 lookingGlass(r,32,11,30,11,'十三戶人家，十三雙鞋，全放在同一座鐘樓下面。');
 tale(r,29,15,'sign','渡口的木樁','北岸有路。西邊的水門一開，等到黃昏，舊街就能走了。',{pastStory:'漲水以後，送信的孩子還是能走到鐘樓。白鷺只在木樁上落腳。'});
 put(r,7,15,'sluice',{name:'湖堤水門'});
 put(r,19,17,'lakeBell',{name:'露出水面的鐘'});
 put(r,20,11,'cache',{low:true,name:'藥鋪的小秤',text:'小秤上的刻痕還在。生命上限與生命 +25',hp:25});
 put(r,13,14,'cache',{low:true,name:'浸水的花瓣',text:'泥底的花髓還是暖的。',part:'nettle'});
 treasure(r,18,18,'tern','白鷺郵戳',0,0,0,'足跡地圖會標記看過的寶箱和補給');
 scatter(r,'bloom',[29,18,28,19,20,19,17,17,20,8,6,16,9,19,26,7]);
 put(r,12,21,'d');put(r,24,21,'k');put(r,10,7,'p');
 trailFoes(r,[26,8,'moss'],[22,7,'thorncap'],[16,6,'vine'],[9,8,'logcap'],[11,21,'gild'],[25,21,'3']);
 named(r,19,17,4,3,'白鷺鐘樓','鷺鷥低下頭。鐘樓裡傳來拍翅膀的聲音。');
 named(r,18,13,8,3.6,'湖底舊街','青苔在每一戶門上畫出了同一條線。');
 places[r.title]='風停了，窗框從水裡探出頭來。'
}
function ringLake(o){
 if(!s.discoveries.belfry){
  wakeRoad('belfry',o,'浮出來的樁子','白鷺飛起時，岸邊的木樁一根接一根浮出水面。從東堤可以直走過來。','copper')
 }else{fx('copper');flash(o.x,o.y)}
}
const landfalls=[
 {x:10,moor:8,name:'雙牙礁',style:'teeth'},
 {x:32,moor:15,name:'穿月門',style:'archSea'},
 {x:54,moor:22,name:'小紅塔',style:'redTower'}
];
{
 const r=headland;
 rect(r,5,7,21,5,'.');path(r,'+',0,[5,9,25,9]);
 rect(r,12,5,7,2,'.');rect(r,15,5,1,5,'+');
 newTrail(sea,15,7,r,15,6,'conch');
 newTrail(r,15,5,sea,16,7,'conch','繫舟灣');
 tale(r,13,8,'sign','潮汐班船','往月讀港的船穿過一輪石頭做的月亮。走到岸邊，看看哪艘船正對著它。',{pastStory:'左邊的礁石像兩顆小犬牙。右邊紅屋頂的燈，從來沒有人去點過。'});
 put(r,24,8,'a');put(r,6,10,'p');
 for(const [index,{x,moor,name,style}] of landfalls.entries()){
  rect(r,moor,11,1,3,'-');
  put(r,moor,13,'coaster',{index,name:'繫纜的小船'});
  const b=skerries;
  oval(b,x,11,7,6,'.',6);rect(b,x-2,6,5,3,'.');
  rect(b,x,15,1,4,'-');rect(b,x,9,1,6,'+');
  put(b,x,18,'coaster',{index,name:'鯨骨海崖'});
  named(b,x,11,10,9,name,['石牙之間有一封吃了一半的信。','黃昏正好穿過拱門，落到船上。','紙做的燈罩，亮了一路。'][index]);
  if(!index){
   put(b,x-2,9,'cache',{name:'船釘',text:'一枚完整的潮光翅，卡在船縫裡。',part:'skate'});
   tale(b,x+2,12,'m','半張船票','「去程，穿過月亮。回程，把兩頭的纜繩接起來。」');
   trailFoes(b,[x-2,10,'saw'],[x+4,12,'1'])
  }else if(index===1){
   newTrail(b,x,6,sea,18,26,'conch','月讀港');
   newTrail(sea,18,27,b,x,7,'conch',name);
   put(b,x-2,10,'mooring',{name:'港口的引繩'});
   trailFoes(b,[x+2,12,'skate'],[x-4,9,'moth']);
   put(b,x+4,9,'d')
  }else{
   put(b,x,9,'cache',{name:'紅塔的油芯',text:'沾了燈油的紅色鋼絲。攻擊 +1，防禦 +1',atk:1,def:1});
   trailFoes(b,[x,10,'mantle'],[x-4,12,'skate']);
   put(b,x-5,10,'k')
  }
 }
 put(headland,25,10,'towline',{name:'斷開的引繩'});
 put(sea,19,27,'towline',{name:'海崖的引繩'});
 places[r.title]='三艘小船，三種風。遠處有一道石拱門。';
 places[skerries.title]='退潮以後，灰白的礁石像一幅攤開的海圖。'
}
function coastRide(o){
 if(o.k==='towline'){
  if(!s.discoveries.hawser){
   flash(o.x,o.y,'#e9c48d');fx('click');
   return openDialog(here(),'一截濕纜繩',paras('繩頭的銅扣上刻著一輪空心的月亮。另一端漂向那座石拱門。'),[['放下',closeDialog]])
  }
  checkpoint();
  if(o.r===headland.id)moveWorld(sea.id,19,26,s.phase);
  else moveWorld(headland.id,24,10,s.phase)
 }else{
  const {x,moor,name}=landfalls[o.index];
  checkpoint();
  if(o.r===headland.id){
   remember('isle'+o.index,name,'從海崖望出去，這座島只有拇指大。小船在石頭旁靠了岸。');
   moveWorld(skerries.id,x,17,s.phase)
  }else moveWorld(headland.id,moor,12,s.phase)
 }
 sceneryEvent('tide',s.x,s.y);fx('tide')
}
const frontierWorks=new Set(['switchRail','dispatch','pawl','sluice','lakeBell','mooring','coaster','towline']);
function worksFocus(o){
 switch(o.k){
  case 'switchRail':return [s.freight?'先拉鏈收車':'扳道桿　·　'+(freightAim()===1?'北線':'南線'),''];
  case 'dispatch':return [s.freight?'拉鏈收車':'放車至'+(freightAim()===1?'北橋':'南橋'),''];
  case 'pawl':return [(s.catches&o.bit?'已扣緊的':'扣上')+o.name,''];
  case 'sluice':return [s.discoveries.sluice?'敞開的水門':'提起水門',''];
  case 'coaster':return [o.r===headland.id&&s.read['isle'+o.index]?landfalls[o.index].name:o.name,''];
  case 'towline':if(s.discoveries.hawser)return [o.r===headland.id?'月讀港':'鯨骨海崖','']
 }
 return [o.name,'']
}
function worksAction(o){
 switch(o?.k){
  case 'switchRail':case 'dispatch':case 'pawl':changeFreight(o);break;
  case 'sluice':
   if(!s.discoveries.sluice)wakeRoad('sluice',o,'舊街的水線','水流穿過西堤的閘門。黃昏的湖底露出一條街，昨日還能聽見窗外的船槳。','tide');
   else{fx('tide');flash(o.x,o.y)}break;
  case 'lakeBell':ringLake(o);break;
  case 'mooring':
   if(!s.discoveries.hawser)wakeRoad('hawser',o,'穿過月亮的船','接上穿月門底下的引繩，海崖東頭的小船便能直抵月讀港。','copper');
   else{fx('click');flash(o.x,o.y)}break;
  case 'coaster':case 'towline':coastRide(o);break;
  default:return false
 }
 return true
}
function worksGround(r,x,y){
 if(r===haulway){
  if(x>=12&&x<=18&&(y===7&&deckHeld(1)||y===15&&deckHeld(2)))return '-';
  if(freightThrough()&&x===23&&(y===10||y===12))return '-'
 }
 if(r===mere){
  if(s.discoveries.belfry&&y===18&&x>=21&&x<=28)return '-';
  if(lakeLow()&&x>=8&&x<=28&&y>=9&&y<=19){
   if(lakeHouses.some(([a,b])=>Math.abs(x-a)<=1&&y>=b-1&&y<=b))return 'H';
   if(y===13||x===19&&y>=13&&y<=16)return '+';
   if(y<=16||x<17||x>20)return '.'
  }
 }
}
