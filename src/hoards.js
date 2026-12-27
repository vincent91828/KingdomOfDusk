// V19.2. Choices that cannot all be kept. Everything here is carved out of
// solid wall or open water, so no older road, gate or save can be blocked.
// There are 15 keys in the world. The five old gates and these ten hoards
// ask for 19 between them. Only hoards may cost more than one key.
const boonNames={atk:'攻擊',def:'防禦',hp:'生命上限與生命'};
const boonText=o=>['atk','def','hp'].filter(k=>o[k]).map(k=>boonNames[k]+' +'+o[k]).join('，');
const gatePrice=o=>o.price||1;

function hoard(r,x,y,u,v,price,name,text,boon){
 for(const [a,b] of [[x,y],[u,v]])if(!['#','~','w'].includes(r.grid[b][a])||seams.has(idAt(r.id,a,b)))throw Error('Hoard is not in a wall '+[r.title,a,b]);
 rect(r,x,y,1,1,r.id===sea.id?'-':'.');rect(r,u,v,1,1,'.');
 const inside=put(r,u,v,'cache',{name,text:text+boonText(boon),...boon});
 put(r,x,y,'g',{price,hoard:inside.id})
}
// Single locks around the village, the mine and the cathedral.
hoard(L,45,65,45,66,1,'獵人埋的鐵箱','箱裡只有一把沒開鋒的獵刀。',{atk:3});
hoard(L,73,65,74,65,1,'果農的地窖','架上還剩一罐梨子醬。',{hp:60});
hoard(L,78,38,79,38,1,'驛站的軍械櫃','櫃裡掛著一副完整的護肩。',{def:3});
hoard(D,59,27,60,27,1,'工頭的私藏','布包裡是一塊磨好的紫晶。',{atk:3});
hoard(D,28,32,29,32,1,'封起來的藥櫃','藥瓶全乾了，只剩一瓶還是滿的。',{hp:60});
hoard(ash,29,14,30,14,1,'司鐘人的鐵盒','盒裡放著一件摺好的鎖子衣。',{def:3});
// One double lock on each frontier.
hoard(ridge,34,17,35,17,2,'長城的武庫','整座武庫只剩一面盾牌沒被搬走。',{def:6});
hoard(forgeLand,30,22,31,22,2,'爐谷的刀架','刀架上留著最後一把成品。',{atk:6});
hoard(forest,41,11,42,11,2,'藥師的儲藏洞','洞底埋著一整甕蜂蜜。',{hp:130});
hoard(sea,20,19,20,18,2,'走私客的木箱','木箱裡有一對鯊皮護手。',{atk:3,def:3});

// A guard in an alcove, with the prize in plain sight behind it.
function trophy(r,x,y,u,v,foe,name,text,boon){
 for(const [a,b] of [[x,y],[u,v]]){if(r.grid[b][a]!=='#'||seams.has(idAt(r.id,a,b)))throw Error('Trophy is not in a wall '+[r.title,a,b]);rect(r,a,b,1,1,'.')}
 put(r,u,v,'cache',{name,text:text+boonText(boon),...boon,trophy:true});
 trailFoes(r,[x,y,foe])
}
trophy(downs,28,6,28,5,'quarry','磨坊主的石磨心','石磨中心嵌著一塊鐵。',{def:3});
trophy(birches,25,18,25,19,'logcap','卡在樹裡的斧頭','斧頭卡了很多年，斧刃還沒生鏽。',{atk:3});
trophy(cleft,27,3,27,2,'halberd','將軍的佩劍','劍身比橋下那把短，也比那把利。',{atk:4});
trophy(highPass,22,7,22,6,'citadel','哨兵隊長的胸甲','胸甲上只有一道刀痕。',{def:4});
trophy(priory,21,9,22,9,'glacier','修道院的燭臺','燭臺是實心的，拿來當鎚子也行。',{atk:3,def:3});
trophy(icewalk,8,6,8,5,'citadel','凍在冰裡的酒桶','敲開冰層，裡面的酒還是熱的。',{hp:120});
trophy(haulway,10,4,10,3,'anvil','鑽頭','貨運井最後一顆新鑽頭。',{atk:5});
trophy(mere,31,5,31,4,'moonray','湖神廟的銅鏡','銅鏡背後有一條皮帶，能綁在手臂上。',{def:5});
trophy(headland,26,8,27,8,'moonray','鯨魚的心骨','骨頭摸起來還是溫的。',{hp:100});

// Three grooves, one stone. The choice belongs to the reversible journey.
const altarBoons={atk:6,def:6,hp:120};
const altarNames={atk:'劍',def:'盾',hp:'心'};
const altars=[
 [ridge,31,14,'守城人的石臺'],[forgeLand,30,19,'鐵匠的石臺'],
 [forest,19,15,'藥師的石臺'],[sea,17,44,'船夫的石臺']
].map(([r,x,y,name])=>{
 if(!['#','~'].includes(r.grid[y][x]))throw Error('Altar is not in a wall '+[r.title,x,y]);
 rect(r,x,y,1,1,'.');return put(r,x,y,'altar',{name})
});
const altarChoice=o=>s.altars?.[o.id];
const altarText=k=>boonNames[k]+' +'+altarBoons[k];
function offerAltar(o){
 const taken=altarChoice(o);
 if(taken)return openDialog(here(),o.name,paras('刻著'+altarNames[taken]+'的凹槽亮著，另外兩道已經合上。')+'<p class="end">'+altarText(taken)+'</p>',[['離開',closeDialog]]);
 remember('altar'+o.id,o.name,'石臺上有劍、盾、心三道凹槽，只能選一道。四境各有一座這樣的石臺。');
 openDialog(here(),o.name,paras('石臺上有三道凹槽，分別刻著劍、盾、心。選了一道，另外兩道就會永遠合上。'),[
  ...Object.keys(altarBoons).map(k=>[altarNames[k]+'　'+altarText(k),()=>confirmAltar(o,k)]),['先離開',closeDialog]
 ],{explicit:true})
}
function confirmAltar(o,k){
 openDialog(o.name,'選擇'+altarNames[k]+'？',paras('獲得'+altarText(k)+'。這座石臺的另外兩個選擇會消失。'),[
  ['再想想',()=>offerAltar(o)],['確定',()=>{
   if(!modal||altarChoice(o)||objectAt(o.x,o.y)!==o||Math.abs(o.x-s.x)+Math.abs(o.y-s.y)!==1)return;
   closeDialog();checkpoint();(s.altars??={})[o.id]=k;
   if(k==='hp'){s.max+=altarBoons.hp;s.hp+=altarBoons.hp}else s[k]+=altarBoons[k];
   remember('altar'+o.id,o.name,'我選了'+altarNames[k]+'。'+altarText(k)+'。');
   flash(o.x,o.y,k==='atk'?'#ff8a78':k==='def'?'#86d2ff':'#8df0b8');sceneryEvent('gate',o.x,o.y);fx('copper');
   reveal();update();storeGame()
  }]
 ],{explicit:true})
}
function gateFocus(o){
 const need=gatePrice(o);
 return ['金鎖門',o.hoard?'需要 '+need+' 把鑰匙。門後是'+boonText(things.get(o.hoard))+'。':'需要一把黃銅鑰匙。']
}
function openGate(o){
 const need=gatePrice(o),{x,y}=o;
 if(!o.hoard&&s.keys<need){toast('還缺一把黃銅鑰匙');fx('deny');return}
 const enough=s.keys>=need;
 const text=o.hoard?'<p>門板上刻著裡面的東西。</p><p class="end">'+boonText(things.get(o.hoard))+'</p><p>需要 '+need+' 把鑰匙，目前持有 '+s.keys+' 把。鑰匙不夠打開所有的門。</p>':
  '<p>花一把鑰匙開啟這扇門？目前持有 '+s.keys+' 把。</p>';
 if(!enough)fx('deny');
 openDialog('封鎖的通路','金鎖門',text,[
  ...(enough?[['使用鑰匙',()=>{
   if(!modal||s.keys<need||objectAt(x,y)!==o||Math.abs(x-s.x)+Math.abs(y-s.y)!==1)return;
   closeDialog();checkpoint();s.keys-=need;collect(x,y);place(x,y);storeGame();sceneryEvent('gate',x,y);fx('wall')
  }]]:[]),['先離開',closeDialog]
 ],{explicit:true})
}
