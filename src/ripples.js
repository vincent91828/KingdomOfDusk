// Persistent changes are journalled on the player, not written to the shared
// terrain. Switching a view or rewinding therefore cannot leave a stale road.
const pearGrave=things.get(idAt(0,72,69));
pearGrave.story='「春天再來吧。」\n\n石縫裡還有一顆梨核，背面畫著村邊的鏡子，和一個冒出兩片葉子的土窩。';
pearGrave.pastStory='「寄一顆梨核給村裡的小丫頭吧。她說要種一棵橫著長的樹。」';
const pearBank=put(L,67,61,'furrow',{name:'兩片葉的刻痕'});
const pearPrize=put(L,68,64,'cache',{name:'一整個春天',text:'枝椏間只結了一顆梨，剝開來卻有兩個人的份。防禦 +2，生命上限與生命 +20',def:2,hp:20,harvest:true});
const roots=new Set([[67,62],[67,63],[67,64],[67,65],[67,66],[68,64],[69,64],[70,64],[69,68],[69,69]].map(([x,y])=>idAt(0,x,y)));
const seals=[55,57,59],procession=[1,0,2];
const rootAwake=()=>!s.phase&&s.discoveries.orchard;
const tileset=()=>sheetId()+64*Number(!!s.discoveries.orchard)+128*Number(!!s.discoveries.causeway)+256*Number(!!s.discoveries.sluice)+512*Number(!!s.discoveries.belfry);
function alteredGround(x,y,id){
 if(rootAwake()&&roots.has(id))return y>=68?'+':'-';
 if(s.discoveries.causeway&&x===57&&y>=21&&y<=31)return s.phase?'-':'+';
 return null
}
function sow(){
 if(s.discoveries.orchard||!s.phase||!s.read[pearGrave.id]&&!s.read[pearGrave.id+'past']){
  flash(67,61,s.phase?'#b7ffed':'#ffcc92');fx('ivy');return
 }
 checkpoint();s.discoveries.orchard=1;
 remember('seed','橫著長的樹','梨核落進昨日的泥土裡。小女孩拿尺量了量池子有多寬。');
 reveal();sceneryEvent('ivy',67,61);fx('ivy');flash(67,61,'#89ffa8');update();storeGame()
}
function crossPlate(x,y){
 if(s.room!==0||!s.phase||s.discoveries.causeway)return;
 if(y<31||y>36||x<52||x>63){delete s.chime;return}
 if(y!==32||!seals.includes(x))return;
 const glyph=seals.indexOf(x),was=s.chime||0;
 const ok=procession[was]===glyph;
 if(ok&&was===procession.length-1){
  checkpoint();s.discoveries.causeway=1;delete s.chime;
  remember('chain','水中的儀仗','水裡的三面旗升起來時，鐵索拉緊了。城牆下竟然還有一條送葬的路。');
  sceneryEvent('tide',57,31);flash(57,31,'#abfff7');fx('wall')
 }else{
  s.chime=ok?was+1:Number(glyph===procession[0]);
  flash(x,y,s.chime?'#8affe2':'#ea7d71');fx(s.chime?'click':'deny')
 }
}


// A ferry is moored alongside passable land. The landing is never its own
// interaction tile, so the traveller may always turn back without a camp.
const piers=[
 {name:'候潮碼頭',x:58,y:77,landing:[58,76]},
 {name:'岬角孤燈',x:36,y:84,landing:[36,83]}
];
function addPier(p){
 put(L,p.x,p.y,'boat',{name:'紅繩渡船',port:p})
}
piers.forEach(addPier);
function activeFerry(){return !!(s.beacon||s.discoveries.post)}
function takeFerry(o){
 const ports=piers.filter(p=>p!==o.port&&(p!==outpost||s.discoveries.post));
 const actions=ports.map(dest=>[dest.name,()=>{
  if(!activeFerry()||s.room!==0||Math.abs(s.x-o.x)+Math.abs(s.y-o.y)!==1)return;
  checkpoint();closeDialog();moveWorld(0,...dest.landing,s.phase);
  sceneryEvent('tide',s.x,s.y);fx('tide')
 }]);
 openDialog(o.port.name,o.name,'<canvas id="distance" width="400" height="180" role="img" aria-label="繫紅繩的小船"></canvas>',[...actions,['留在岸邊',closeDialog]]);
 if(typeof attachView==='function')attachView('ferry')
}
const summit=tale(ridge,16,5,'picture','雪線之上','白色的峰頂伸出雲海。下面是王城，還有一道長得不可思議的影子。');
for(const [room,x,y,story,pastStory] of [
 [L,58,49,'河水往南流，城的倒影卻慢慢向北漂。','橋上的旗子都朝著同一個方向。'],
 [loft,13,5,'天上的鐘塔和水裡的那一座，只差一寸。','每扇窗子都還亮著。'],
 [hut,14,4,'畫上的屋頂是紅的。畫框下，半片花瓣。','鏡面暗下去的那一刻，小女孩從畫裡向你揮手。'],
 [tower,9,26,'白花從漁村一路開到海上。','海對面也有人把燈點亮了。']
])Object.assign(things.get(idAt(room.id,x,y)),{story,pastStory});
