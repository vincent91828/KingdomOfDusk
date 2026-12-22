// Three panels of linen hang above three pools. A knot and a pair of
// south-facing shoes pick out one reflection. No journal check or key.
const linenCols=[91,93,97];
for(let i=0;i<3;i++){
 const x=linenCols[i],tomb=things.get(idAt(0,x,33));
 tomb.linen=i;
 for(const [r,u,v] of [[L,x,35],[shore,17+i,7]]){
  put(r,u,v,'hem',{linen:i,name:'水裡的白布'})
 }
}
function hemOpen(o){return o.k==='hem'&&o.linen===1&&s.discoveries.hemlock}
function liftHem(o){
 const below=o.r===shore.id,open=hemOpen(o);
 if(o.linen!==1||!open&&(s.x!==o.x||s.y!==o.y+(below?1:-1))){
  flash(o.x,o.y,'#b8dcef');fx('tide');return
 }
 checkpoint();
 if(below){
  s.discoveries.hemlock=1;
  remember('hemlock','從裡面拆的結','我從水底把活結拆開。床單另一頭拴著一雙小鞋，鞋裡疊著三張票。')
 }else remember('hem','南向的鞋尖','中間那條床單上的結，在水裡盛開成一扇門。');
 moveWorld(...(below?[0,93,34]:[shore.id,18,8]),s.phase);
 sceneryEvent('tide',s.x,s.y);flash(s.x,s.y,'#c4fff7');fx('tide')
}
function matchGround(o){
 const c=contenders[o.role],row=[...c.row];
 let line=c.line;
 if(o.role==='watchman'&&s.shuttered){
  row[4]='熄燈';line='「你倒聰明，把燈罩闔上了。那就試試我的槳吧。」'
 }else if(o.role==='miner'&&s.dark[idAt(0,81,57)]){
  row[3]-=15;row[4]='冷卻';line='他摘下濕透的手套，把兩塊鐵片倒在地上。「別告訴工頭。」'
 }else if(o.role==='hunter'&&hasRelic('locket')){
  row[4]='收弓';line='他瞥見髮夾，慢慢鬆了弦。「她還戴著那一對小鹿角啊。你先。」'
 }else if(o.role==='officer'&&!royalLights()){
  row[4]='單刀';line='「兩堆火，兩個影子。你都熄了，我該往哪裡補刀？」'
 }else if(o.role==='digger'&&s.phase&&s.y>o.y){
  row[4]='平鏟';line='「噓。南面是她晾衣服的地方。」他把鏟刃翻了過來。'
 }
 return {row,line}
}
