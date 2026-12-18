// The atlas remembers things the player learned, including after a rewind.
// HP, spoils and physical changes belong to s instead. Legacy training
// entries stay readable, but new entries require a real encounter.
const folio=tale(inn,9,10,'m','獵人的拓印冊','皮革上有一排剪下來的足印。把交過手的魔物印在旁邊，同族的傷勢就能逐一比對。');

const traitText={'蛻殼':'外殼能完全擋下第一擊，之後碎裂。','先攻':'比你先出手。','穿甲':'傷害越過防禦。','連擊':'每輪反擊兩次。','蝕毒':'毒傷會逐輪加深。','鐵壁':'厚甲擋下力道不足的攻擊。','古龍':'醒來後吐息變強。','逆時':'每次時針倒退，攻勢都會改變。'};
const entryId=d=>idAt(d.r,d.x,d.y);
// Records in old saves are keyed by material family and tile. Compare
// the species *at that tile* before sharing stats with another encounter.
function insight(d){
 const id=entryId(d),notes=atlas.field?.[d.k],note=studies[d.k];
 if(notes?.[id]||s.taken[id]&&!s.trades[id])return 2;
 const known=(habitats[d.species]||[]).some(o=>notes?.[o.id]||s.taken[o.id]&&!s.trades[o.id]);
 if(!known)return 0;
 return s.read[folio.id]||note&&s.read[idAt(...note.slice(0,3))]?2:1
}
function recordStudy(d){
 const id=entryId(d);
 if(things.get(id)?.k!==d.k)return;
 atlas.lastEncounter=id;
 learnField(d);
 const byKind=(atlas.field??={})[d.k]??={};
 const log=byKind[id]??={};
 log.last={species:d.species,loss:d.blocked?null:Math.min(d.start,d.cost),dead:d.lethal,heal:d.heal,phase:s.phase,
  summary:combatFindings(d),effect:foundField(d.k,d.field)?d.field.name:'',atk:d.initial.atk,def:d.initial.def};
}
function combatFindings(d){
 const foes=d.beats.filter(e=>e.kind==='foe'),hero=d.beats.filter(e=>e.kind==='hero');
 let details=[];
 const times=(n,label)=>{if(n)details.push(label+' ×'+n)};
 if(foundField(d.k,d.field))details.push(d.field.name);
 times(hero.filter(e=>e.shed).length,'蛻殼');
 if(d.k==='winter'&&!d.ward)times(hero.filter(e=>e.phase===1).length,'冰甲護體');
 times(foes.filter(e=>e.stopCombo).length,'截斷連擊');
 times(foes.filter(e=>e.dodge).length,'閃避');
 const guard=foes.reduce((n,e)=>n+(e.dodge?0:e.absorb+e.sewn+e.saved),0);
 if(guard)details.push('減免 '+guard);
 times(hero.filter(e=>e.extra).length,'追擊');
 times(foes.filter(e=>e.second).length,'敵方追擊');
 times(foes.filter(e=>e.venom&&!e.dodge).length,'染毒');
 times(foes.filter(e=>!e.damage&&!e.dodge&&!e.raw).length,'格擋');
 if(!details.length)details.push(d.turns+' 回合');
 return details.slice(0,3).join(' · ')
}
function pastResult(d){
 const logs=atlas.field?.[d.k]?.[entryId(d)];
 if(!logs)return '';
 return ['last','trial'].map(key=>{
  const rec=logs[key];if(!rec)return '';
  const label=(rec.species?'':'舊版 · ')+(key==='last'?'上次交手':'上次試打')+(rec.phase?'〔昨日〕':'〔黃昏〕');
  const result=rec.loss==null?'未破防':rec.dead?'敗退':'−'+rec.loss+' HP'+(rec.heal?'　+'+rec.heal:'');
  return '<div class="pastFight">'+label+' '+result+'<br>攻 '+rec.atk+'　防 '+rec.def+'　'+rec.summary+'</div>'
 }).join('')
}
// The field never asks the simulator how expensive this encounter is.
function baseNumbers(o){
 const [,hp,atk,def]=o.profile;return '血 '+hp+'　攻 '+atk+'　防 '+def
}
function observation(o){
 const [name]=o.profile;
 return [name,s.spared[o.id]?'已借道':insight(o)?baseNumbers(o):'']
}
function fieldCard(d){
 const level=insight(d),o=things.get(entryId(d));
 const stats=level&&o?baseNumbers(o):'初見';
 const tactic=foundField(d.k,d.field)?'<div class="tactic">'+d.field.detail+'</div>':'';
 const note=bestiary[d.species]?.note;
 const ability=o?.profile[4]||'近戰';
 const stamp=ability==='近戰'?'':pix('trait:'+ability);
 const effect=ability!==d.ability?'已化解':traitText[ability]||'';
 return '<div class="encounterBand">'+pix('enemy:'+d.species)+'<div><span>'+stats+'</span><div class="abilitySeal">'+stamp+'<b>'+ability+'</b> '+effect+'</div>'+
  (note?'<small>'+note+'</small>':'')+'</div></div>'+tactic+(level&&o?bossNote(d):'')
}
// Combat and the encounter panel share a single plan.
// Direction-only actions require actual adjacency; travel time never
// advances while someone browses equipment.
function passReason(d){
 if(inLine(d.k,d.x,d.y,d.r))return '和郵差排成一列';
 if(d.k==='8'&&hasRelic('whistle'))return '雙孔骨哨';
 if(d.k==='5'&&hasRelic('orders')&&!s.phase)return '退役軍令';
 if(d.k==='8')return '從南面靠近';
 if(d.k==='5')return '昨日的軍禮';
 if(d.k==='7'&&s.bag.includes('lantern'))return '引魂燈';
 if(['4','7'].includes(d.k))return '亡者面具';
 return '三印齊聚'
}
function battlefield(k,x,y,r,kit){
 const result={name:'',detail:'',attack:0,armor:0,quiet:false,slow:false,hold:false};
 if(!Number.isInteger(x)||!Number.isInteger(y))return result;
 const at=(u,v)=>r===0&&x===u&&y===v;
 const near=r===s.room&&Math.abs(s.x-x)+Math.abs(s.y-y)===1;
 const apply=(name,detail,opts)=>Object.assign(result,{name,detail:name+'　'+detail},opts);
 if(k==='2'&&shadeAt(r,x,y))
  apply('收翼','先攻消失',{quiet:true});
 if(k==='scarab'&&wetAt(r,x,y))apply('淬冷','連擊中斷，防禦 −4',{slow:true,armor:4});
 if(k==='nettle'&&s.phase)apply('含苞','蝕毒尚未甦醒',{quiet:true});
 if(k==='4'&&near&&s.y<y)apply('背襲','防禦 −6',{armor:6});
 if(atInspection(k,x,y,r)&&s.dark[idAt(0,53,84)])apply('燈下無影','失去穿甲，防禦 −7',{quiet:true,armor:7});
 if(k==='6'&&kit.includes('hammer'))apply('碎岩','防禦 −8',{armor:8});
 if(at(60,28)&&k==='9'&&royalLights()===0)apply('失去炬火','防禦 −10，先攻消失',{armor:10,quiet:true});
 if(at(60,21)&&k==='Y'){
  const dark=royalLights()===0,rear=near&&s.y===20,halt=salute();
  if(dark||rear||halt){
   const armor=(dark?8:0)+(rear?12:0);
   apply([dark?'熄炬':null,rear?'繞背':null,halt?'行禮':null].filter(Boolean).join('・'),
    [armor?'防禦 −'+armor:'',dark?'攻擊 −6':'',halt?'無法連擊':''].filter(Boolean).join('，'),
    {armor,attack:dark?6:0,slow:halt})
  }
 }
 if(r===ash.id&&k==='y'&&[15,19].every(px=>s.dark[idAt(ash.id,px,12)]))
  apply('斷香','怒火不再累積，防禦 −6',{armor:6,hold:true});
 return result
}
const royalLights=()=>[58,62].filter(x=>!s.dark[idAt(0,x,34)]).length;
const salute=()=>s.phase===1&&s.steps%8<2;
for(const [r,x,y] of [[L,61,57],[L,58,34],[L,62,34],[ash,15,12],[ash,19,12]]){
 const o=things.get(idAt(r.id,x,y));if(o.k!=='!')throw Error('Missing brazier');o.k='lamp';o.brazier=true
}
put(L,81,57,'valve',{name:'銅製水閘'});

