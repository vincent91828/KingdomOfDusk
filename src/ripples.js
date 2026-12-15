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
const tileset=()=>sheetId()+64*Number(!!s.discoveries.orchard)+128*Number(!!s.discoveries.causeway);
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

