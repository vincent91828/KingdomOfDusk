// Southwest stair and north gate belong to the same wall. The switchback
// is a full room. Its skyline never participates in pathfinding.
const highPass=region('霜冠山道',55,27,9);
highPass.axis={start:33,x:49,y:16,slope:.58,bearing:'北'};
const snowCountry=r=>r===ridge||r===highPass||r===priory||r===winterCopy||r===icewalk;
{
 const r=highPass;
 // Lower escarpment, wind-swept bridge, switchback, higher gallery and fort.
 rect(r,43,15,8,3,'.');rect(r,43,14,4,1,'.');
 rect(r,37,15,6,2,'-');rect(r,30,15,7,3,'.');
 rect(r,32,14,4,1,'.');rect(r,25,15,5,3,'.');
 rect(r,25,8,3,8,'.');rect(r,21,8,5,3,'.');
 rect(r,15,9,6,2,'-');rect(r,4,8,11,3,'.');
 path(r,'+',0,[50,16,43,16]);path(r,'+',0,[36,16,26,16,26,9,21,9]);
 path(r,'+',0,[14,9,4,9]);
 // A balcony with its landing separated by one missing tread.
 rect(r,7,12,3,2,'.');
 // The side shelf skirts a spear and an ice shelf. Three blue threads in
 // the ice are visible from the main gallery even without the pilot light.
 rect(r,28,11,2,4,'-');rect(r,28,10,2,1,'.');
 rect(r,30,12,2,2,'.');
 named(r,47,16,5,3,'雪線驛站','木柱的裂縫裡塞著燕羽，末端沾了金漆。');
 named(r,26,13,5,5.5,'折風階','風把所有的雪都刮到石階的同一邊。');
 named(r,8,9,6.5,3,'白鷺哨城','城垛上有三扇拱窗，玻璃上全是小小的爪印。');
 named(r,8,13,2,1.6,'雪燕臺','雲在腳下翻湧，幾隻燕子停在風裡。');
 places[r.title]='北風鑽進了吊橋的繩結。遠處，兩條紅色的旗尾在飄。';
 door(ridge,6,35,'mountain',r,49,16,{name:'霜冠山道'});
 door(r,50,16,'mountain',ridge,7,35,{name:'長城西塔'});
 door(ridge,4,17,'mountain',r,5,9,{name:'白鷺哨城'});
 door(r,4,9,'mountain',ridge,5,17,{name:'北風堡西門'});
 things.get(idAt(ridge.id,21,39)).story+='\n\n一根紅線從西塔的青旗往西延伸，繞過雲海，縫進北風堡。';
 fire(r,44,15,'雪線驛站');
 lookingGlass(r,47,15,49,15,'玻璃裡，遠方的哨城還亮著燈。一隻雪燕在兩點火光之間穿梭。');
 tale(r,45,14,'sign','最後一班吊籃','「看得見紅色雙尾旗嗎？哨城回了燈，吊籃就會來。」',
  {pastStory:'「別數天上的星星。記住城垛上那三扇窗，回去替我點成一樣。」'});
 put(r,43,14,'p');put(r,34,14,'cache',{name:'凍住的午餐盒',text:'一個用油紙包好的飯糰，海苔剪成了燕子的模樣。生命上限與目前生命 +15',hp:15});
 put(r,31,12,'cache',{name:'老哨兵的厚手套',text:'掌心還捏著一枚能用的霜銀甲片。',part:'rime'});
 put(r,32,17,'a');put(r,13,8,'d');supply(r,23,8,85);
 put(r,28,10,'clapper',{name:'迎風的銅鈴'});
 tale(r,25,17,'sign','石階上的鉛筆字','「媽，回去的路有一百多級，可是我只走了五步。」\n\n下面畫了一面青色的小盾。');
 tale(r,12,10,'grave','守夜人寫給女兒的信','妳說過，回家的路太黑了。我在兩邊各留了一盞燈，正中間那扇窗給妳看星星。',
  {pastStory:'今天她第一次自己走過吊橋。兩手各抓一把雪，說要分給山下沒看過雪的孩子。'});
 // Off the walking line. The lower gallery teaches a lateral step, the
 // turn offers a covered climb, and the high bridge has two landing lanes.
 for(const [x,y,id] of [[38,15,'halberd'],[33,14,'prism'],[25,12,'oath'],[30,13,'bellguard'],[18,10,'sickle']]){
  const foe=guard(r,x,y,bestiary[id].family);habitat(r,id,x,y);registerFoe(foe)
 }
 treasure(r,8,13,'swallow','雪燕織帶',0,0,0,'延長青盾旗的掩護');
}
const watchLamps=[6,8,10].map((x,i)=>put(highPass,x,8,'watchLamp',{name:'守夜燈',bit:1<<i}));
const skyBaskets=[
 put(highPass,46,17,'basket',{name:'驛站吊籃',land:[46,16]}),
 put(highPass,6,10,'basket',{name:'哨城吊籃',land:[6,9]})
];
const lightsAnswer=0b101;
const gateLit=()=>!!s.discoveries.watchfire;
const lampMask=()=>gateLit()?lightsAnswer:(s.sconces||0);
function changeWatchLamp(o){
 if(gateLit()){flash(o.x,o.y,'#ffdf9d');fx('copper');return}
 checkpoint();s.sconces=lampMask()^o.bit;
 const on=s.sconces&o.bit;
 flash(o.x,o.y,on?'#ffca70':'#9cc3eb');
 if(s.sconces===lightsAnswer){
  s.discoveries.watchfire=1;
  remember('watchfire','空著的那扇窗','兩盞燈亮了，星星留在正中間。雪燕掠過窗沿，腳下的吊梯落上了石臺。驛站的吊籃也動了。');
  sceneryEvent('watchfire',8,11);fx('copper')
 }else fx('click');
 reveal();update();storeGame()
}
function basketRide(o){
 if(!gateLit()){
  fx('click');flash(o.x,o.y,'#bc9770');
  return openDialog(here(),'結著霜的滑輪',paras('三扇小窗刻在木輪上。從這裡望出去，紅旗下也有三扇。'),[['鬆開纜索',closeDialog]])
 }
 const dest=skyBaskets.find(b=>b!==o);
 checkpoint();moveWorld(highPass.id,...dest.land,s.phase);
 sceneryEvent('basket',s.x,s.y);fx('wall')
}
