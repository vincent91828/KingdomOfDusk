// The atlas remembers things the player learned, including after a rewind.
// HP, spoils and physical changes belong to s instead. An interrupted trial
// records nothing. Looking at a menu must never unlock an observation.
const folio=tale(inn,9,10,'m','獵人的拓印冊','皮革上有一排剪下來的足印。把交過手的魔物印在旁邊，同族的傷勢就能逐一比對。');

const traitText={'先攻':'比你先出手。','穿甲':'傷害越過防禦。','連擊':'每輪反擊兩次。','蝕毒':'毒傷會逐輪加深。','鐵壁':'厚甲擋下力道不足的攻擊。','古龍':'醒來後吐息變強。','逆時':'每次時針倒退，攻勢都會改變。'};
const entryId=d=>idAt(d.r,d.x,d.y);
const hereFoe=d=>d.r===s.room&&Math.abs(d.x-s.x)+Math.abs(d.y-s.y)===1&&!s.taken[entryId(d)];
function insight(d){
 const id=entryId(d),notes=atlas.field?.[d.k],note=studies[d.k];
 if(notes?.[id]||s.taken[id]&&!s.trades[id]||note&&s.read[idAt(...note.slice(0,3))])return 2;
 // Legacy victories also teach the species, even without a journal record.
 const known=notes||Object.keys(s.taken).some(n=>s.taken[n]&&!s.trades[n]&&things.get(+n)?.k===d.k);
 return known?(s.read[folio.id]?2:1):0
}
function recordStudy(d,trial=false){
 const id=entryId(d);
 if(things.get(id)?.k!==d.k||trial&&!hereFoe(d))return;
 if(!trial)learnField(d);
 const byKind=(atlas.field??={})[d.k]??={};
 const log=byKind[id]??={};
 log[trial?'trial':'last']={loss:d.blocked?null:Math.min(d.start,d.cost),dead:d.lethal,heal:d.heal,phase:s.phase,
  summary:combatFindings(d),effect:foundField(d.k,d.field)?d.field.name:'',atk:d.initial.atk,def:d.initial.def};
 if(trial)storeGame()
}
function combatFindings(d){
 const foes=d.beats.filter(e=>e.kind==='foe'),hero=d.beats.filter(e=>e.kind==='hero');
 let details=[];
 const times=(n,label)=>{if(n)details.push(label+' ×'+n)};
 if(foundField(d.k,d.field))details.push(d.field.name);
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
function pastResult(d,full=false){
 const logs=atlas.field?.[d.k]?.[entryId(d)];
 if(!logs)return '';
 return (full?['last','trial']:[logs.last?'last':'trial']).map(key=>{
  const rec=logs[key];if(!rec)return '';
  if(!full&&rec.loss===(d.blocked?null:d.cost)&&rec.dead===d.lethal&&rec.heal===d.heal)return '';
  const label=(key==='last'?'上次交手':'上次試打')+(rec.phase?'〔昨日〕':'〔黃昏〕');
  const result=rec.loss==null?'未破防':'−'+rec.loss+' HP'+(rec.dead?' 倒下':rec.heal?'　+'+rec.heal:'');
  return '<div class="pastFight">'+label+' '+result+(full?'<br>攻 '+rec.atk+'　防 '+rec.def+'　'+rec.summary:'')+'</div>'
 }).join('')
}
function dangerLabel(d){
 return d.lethal?'致命':!d.cost?'無傷':d.cost>=d.start*.5?'重創':d.cost>=d.start*.25?'吃力':'輕傷'
}
function forecast(d){
 return insight(d)===2?showLoss(d,true):dangerLabel(d)
}
function fieldCard(d,compact=false){
 const level=insight(d);
 const info=level?'血 '+d.hp+'　攻 '+d.atk+'　防 '+d.def:'';
 const tag=foundField(d.k,d.field)?'<span class="tactic">'+d.field.name+'</span>':'';
 const danger=d.lethal?'loss':d.cost>=d.start*.25?'costly':'safe';
 const price='<b class="'+danger+'">'+forecast(d)+'</b>';
 if(compact)return (info?info+'<br>':'')+price+(tag?' · '+tag:'')+(level===2&&getHaul().total[d.k]?'<br>'+drops[d.k]+' ×1':'');
 const result=level===2&&!d.lethal?'<small>'+d.turns+' 回合　戰後 '+d.after+' HP</small>':'';
 return '<div class="encounterBand">'+pix('enemy:'+d.k)+'<div><span>'+(info||'初見')+'</span>'+result+'</div>'+price+'</div>'+
  (tag?'<div class="tactic">'+d.field.detail+'</div>':'')+
  (level===2?bossNote(d):'')+pastResult(d)
}
// A single plan is shared by simulation, combat and every preview.
// Direction-only actions require actual adjacency; travel time never
// advances while someone browses equipment.
function passReason(d){
 if(inLine(d.k,d.x,d.y,d.r))return '和郵差排成一列';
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
 if(k==='2'&&r===0&&y>=50&&y<=57&&x>=56&&x<=61&&s.dark[idAt(0,61,57)])
  apply('收翼','先攻消失',{quiet:true});
 if(at(83,58)&&s.dark[idAt(0,81,57)])apply('淬冷','連擊中斷，防禦 −4',{slow:true,armor:4});
 if(k==='nettle'&&s.phase)apply('含苞','蝕毒尚未甦醒',{quiet:true});
 if(k==='4'&&near&&s.y<y)apply('背襲','防禦 −6',{armor:6});
 if(slipping(k,x,y,r)==='tail')apply('盲側','兩顆頭都沒有轉過來',{slow:true});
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

