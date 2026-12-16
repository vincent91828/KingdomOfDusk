// The old ore car is visible across the cut before either approach is open.
// Keep the original road, graves and return grids intact in both periods.
rect(L,70,48,7,6,'~',6);
rect(L,70,49,1,5,'.',2);
rect(L,70,51,6,1,'-',2);
rect(L,74,50,2,3,'.',2);
rect(L,71,53,2,1,'+',2);
rect(L,72,52,1,1,'i',2);
rect(L,71,49,2,1,'.',2);
const keeperDog=guard(L,72,51,'8');
keeperDog.radius=radiusOf(keeperDog);
keeperDog.profile=[...enemies[8]];
const cableEnds=[
 put(L,75,51,'car',{name:'懸在霧裡的車廂',land:[74,51]}),
 put(ridge,7,16,'car',{name:'結霜的車廂',land:[7,17]})
];
for(const [r,x,y] of [[L,72,49],[ridge,6,20],[D,52,27],[ash,14,18],[L,98,25]])
 put(r,x,y,'clapper',{name:'銅鈴'});
function cableRide(o){
 const other=cableEnds.find(q=>q!==o);
 checkpoint();
 if(!s.read.skycar)remember('skycar','山的另一面','車廂裡很冷。玻璃上有個孩子用手指畫的小太陽，和山腳下的那一個一模一樣。');
 fx('wall');moveWorld(other.r,...other.land,s.phase);sceneryEvent('gate',s.x,s.y)
}
// Sound ages by footsteps. A forked hound directs both muzzles at the
// sound, leaving an approach across or behind its gaze.
function resonate(o){
 checkpoint();s.echo={r:o.r,x:o.x,y:o.y,phase:s.phase,until:s.steps+10};
 flash(o.x,o.y,'#ffdf9b');fx('copper');sceneryEvent('tide',o.x,o.y);
 reveal();update();storeGame()
}
function listening(r,x,y){
 const e=s.echo;
 return e&&e.r===r&&e.phase===s.phase&&s.room===r&&e.until>s.steps&&Math.hypot(e.x-x,e.y-y)<=7?e:null
}
function slipping(k,x,y,r){
 if(k!=='8'||s.room!==r||Math.abs(x-s.x)+Math.abs(y-s.y)!==1)return '';
 const e=listening(r,x,y);
 if(e)return (s.x-x)*(e.x-x)+(s.y-y)*(e.y-y)<=0?'echo':'';
 return s.x===x&&s.y>y?'tail':''
}
function hiddenWay(k,x,y,r){
 return slipping(k,x,y,r)
}
const passageLines={
 tail:['兩顆頭都沒有轉過來。','沿著尾巴，從南面經過'],
 echo:['兩對耳朵，朝著同一個地方。','趁兩顆頭都朝著鈴聲時從別處經過']
};
function logPassage(d){
 const id=entryId(d),way=hiddenWay(d.k,d.x,d.y,d.r),line=passageLines[way];
 const first=line&&!(atlas.ways||{})[way];
 if(line)(atlas.ways??={})[way]=true;
 (atlas.passages??={})[id]??={how:line?line[1]:passReason(d)};
 if(first)toast(line[0]);
 learnField(d)
}
function learnField(d){
 if(d.field.name)(atlas.tactics??={})[d.k+'/'+d.field.name]=true
}
function foundField(k,f){
 return !!(f.name&&atlas.tactics?.[k+'/'+f.name])
}
function recordedWay(k){
 return Object.keys(atlas.passages||{}).some(id=>things.get(+id)?.k===k)
}
function seenAdvice(k,study){
 if(k==='8')return '';
 if(['4','5','7','9'].includes(k)&&!recordedWay(k))return '';
 return '<br>'+study[4]
}
function wayBook(k){
 if(k!=='8')return '';
 return ['tail','echo'].filter(w=>atlas.ways?.[w]).map(w=>'<div class="tactic">'+passageLines[w][1]+'</div>').join('')
}
