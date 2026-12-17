// The ledger is shared by forging, equipping and the encounter guide.
const tabs={forge:'鍛造',gear:'裝備',parts:'素材',book:'圖鑑',relics:'遺物'};
const tabIcon={forge:'hammer',gear:'sword',parts:'bag',book:'book',relics:'gem'};
function pix(code,cls=''){
 return '<canvas class="pix '+cls+'" data-pix="'+code+'" width="48" height="48" aria-hidden="true"></canvas>'
}
function paintIcons(root){
 for(let c of root.querySelectorAll('[data-pix]'))c.getContext('2d').drawImage(littleArt(c.dataset.pix),0,0)
}
function uiButton(action,label,style='',disabled=false){
 return '<button class="smithBtn '+style+'" data-do="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>'
}
function slotRow(caption=false){
 return s.gear.map((id,i)=>'<button data-slot="'+i+'" title="'+slots[i]+' · '+(patterns[id]?.name||'未裝備')+'" aria-label="'+slots[i]+' · '+(patterns[id]?.name||'未裝備')+'">'+
 (id?pix('gear:'+id):icon(['sword','shield','ring','ring'][i]))+
 (caption?'<span>'+slots[i]+(i>1?' '+(i-1):'')+'<b>'+(patterns[id]?.name||'空位')+'</b></span>':'')+'</button>').join('')
}
function updateGearBar(){
 const el=$('kit'),key=s.gear.join(',');if(el.dataset.kit===key)return;
 el.dataset.kit=key;el.innerHTML=slotRow();paintIcons(el);
 for(let b of el.querySelectorAll('[data-slot]'))b.onclick=()=>forgeUI('gear',s.gear[+b.dataset.slot]||s.crafted.find(id=>patterns[id].slot===Math.min(2,+b.dataset.slot)))
}
function monsterRoute(k){
 const arr=fieldGuide(k).filter(o=>!s.taken[o.id]);
 let names=[...new Set(arr.map(o=>label(rooms[o.r],o.x,o.y)))];
 return names.length?names.join('、'):'已知足跡中沒有尚可挑戰的個體。'
}
function focusSpecies(){
 const [dx,dy]=dirs[s.face];
 const pointed=target&&nowVisible(...target)?objectAt(...target):null;
 const facing=objectAt(s.x+dx,s.y+dy);
 const last=things.get(atlas.lastEncounter);
 return [pointed,facing,last,...neighbors(s.x,s.y).map(pt=>objectAt(...pt))].find(o=>o?.species&&fieldGuide(o.species).includes(o))
}
function forgeUI(start='forge',item=null,news='',at=null,foe=null){
 const focus=foe?things.get(keyAt(foe.x,foe.y)):focusSpecies();
 let instance=focus?.id??null,estimate=null;
 if(start==='book'&&!item)item=focus?.species||trackedSpecies();
 let section=start,sel=item,notice=news,station=at,confirmBreak=false,wantSlot=null;
 let container=$('dialog'),panel=$('copy');
 function move(v,index=null,msg=''){
  const top=section===v?panel.querySelector('.ledgerList')?.scrollTop||0:0;
  if(v==='book'&&!index){index=focus?.species||trackedSpecies();instance=focus?.id??null}
  estimate=null;section=v;sel=index;notice=msg;confirmBreak=false;draw(top)
 }
 function draw(scroll=0){
  const {free,total}=getHaul(),plans=knownPlans();
  const mobKeys=Object.keys(bestiary).filter(id=>fieldGuide(id).length);
  const sourcesFor=k=>mobKeys.filter(id=>bestiary[id].family===k&&fieldGuide(id).some(o=>s.taken[o.id]));
  function sources(k){
   return sourcesFor(k).map(id=>'<button class="textLink" data-mob="'+id+'">'+bestiary[id].row[0]+'</button>').join('、')
  }
  const sourceNames=k=>sourcesFor(k).map(id=>bestiary[id].row[0]).join('、');
  let keys=section==='forge'?plans:section==='gear'?s.crafted:section==='book'?mobKeys:section==='parts'?Object.keys(total):s.bag;
  if(!keys.includes(sel))sel=section==='forge'?keys.find(recipeReady)||keys[0]:keys[0];
  const stationName=station!=null?smiths[station][0]+'　·　'+smiths[station][1]:'暮溪村　·　伊芙的爐印';
  let title=({forge:'鍛造委託',gear:'旅人裝備',parts:'素材袋',book:'魔物圖鑑',relics:'永久遺物'})[section];
  let banner=section==='forge'?stationName:({gear:'行裝',parts:'行囊',book:'野外觀察',relics:'沿途拾得'})[section];
  const curr=stats();
  let controls='<div class="ledgerTabs">'+Object.entries(tabs).map(([key,name])=>'<button data-page="'+key+'" aria-pressed="'+(key===section)+'">'+icon(tabIcon[key])+name+'</button>').join('')+'</div>';
  let intro=section==='forge'?(station!=null?smiths[station][2]:'可隨時委託鍛造，拆解會退回全部素材。收集材料、尋找圖紙或拜訪鐵匠都能學到新配方。'):'';
  let info=notice?'<div class="smithMsg" role="status">'+notice+'</div>':intro?'<div class="smithQuote">'+intro+'</div>':'';
  if(section==='gear')info+='<div class="fullKit">'+slotRow(true)+'</div>';
  if(foe&&section!=='book'){
   const o=things.get(keyAt(foe.x,foe.y));
   info+='<div class="foeBar">'+pix('enemy:'+o.species)+'<b>'+o.profile[0]+'</b></div>'
  }
  let list='',detail='';
  for(const key of keys){
   let graphic,name,sub,badge='',good='';
   if(section==='book'){
    const {row,family}=bestiary[key],all=fieldGuide(key),slain=all.filter(o=>s.taken[o.id]&&!s.trades[o.id]).length;
    graphic='enemy:'+key;name=row[0];
    sub=slain?drops[family]:row[4]||'近戰';
    badge=slain?'已清除 '+slain:all.some(o=>s.trades[o.id])?'已交換':all.some(o=>insight(o))?'已記錄':'目擊'
   }
   else if(section==='parts'){graphic='part:'+key;name=drops[key];sub=sourceNames(key);badge='× '+(free[key]||0)}
   else if(section==='relics'){graphic='pixel:gem';name=relics[key][0];sub='永久生效'}
   else{
    let p=patterns[key],worn=s.gear.includes(key);
    graphic='gear:'+key;name=p.name;sub=slots[p.slot];
    badge=worn?'已裝備':s.crafted.includes(key)?'已鍛造':recipeReady(key)?'可鍛造':'缺材料';
    good=worn?'gold':recipeReady(key)?'safe':''
   }
   list+='<button class="ledgerEntry" data-sel="'+key+'" aria-pressed="'+(sel===key)+'">'+pix(graphic)+'<span>'+name+'<small>'+sub+'</small></span><em class="'+good+'">'+badge+'</em></button>'
  }
  function hero(code,title,label){
   return '<div class="ledgerHero">'+pix(code)+'<div><small>'+label+'</small><h3>'+title+'</h3></div></div>'
  }
  function compare(pos){
   let kit=wornWith(sel,pos),after=stats(kit);
   function pair(label,key){const delta=after[key]-curr[key];return '<span>'+label+' <b>'+curr[key]+'</b> <em class="'+(delta===0?'':delta>0?'safe':'loss')+'">'+(!delta?'持平':(delta>0?'+':'')+delta)+'</em></span>'}
   let diff=pair('攻擊','atk')+pair('防禦','def');

   if(curr.pierce!==after.pierce||curr.ratio!==after.ratio)diff+='<span>試裝穿透 '+after.pierce+' 點 + '+after.ratio+'%</span>';
   let html='<div class="preview">'+diff+'</div>';
   if(foe){
    html+='<div class="smithCommands">'+uiButton('test'+pos,'試裝模擬','primary')+'</div>'
   }
   return html
  }
  if(sel&&(section==='forge'||section==='gear')){
   const p=patterns[sel],own=s.crafted.includes(sel),pos=s.gear.indexOf(sel);
   const dest=pos!==-1?pos:p.slot<2?p.slot:wantSlot>=2?wantSlot:!s.gear[2]?2:!s.gear[3]?3:2;
   detail=hero('gear:'+sel,p.name,slots[p.slot]+(pos!==-1?'　·　裝備中':''));
   detail+='<p>'+p.text+(sel==='crown'?' 目前各 +'+Math.min(8,countSecrets())+'。':'')+'</p>';
   if(pos===-1)detail+=compare(dest);
   if(p.slot===2&&pos===-1)detail+='<div class="destSelect">'+[2,3].map(n=>uiButton('slot'+n,'飾品 '+(n-1)+' · '+(patterns[s.gear[n]]?.name||'空位'),dest===n?'chosen':'')).join('')+'</div>';
   if(section==='forge'){
    detail+='<div class="ledgerRule">'+(own?'拆解可取回':'所需素材　·　持有 / 需求')+'</div>';
    for(let [k,n] of Object.entries(p.cost)){
     let count=free[k]||0;
     detail+='<div class="costLine">'+pix('part:'+k)+'<span>'+drops[k]+(total[k]?' '+sources(k):'')+'</span><b class="'+(own||count>=n?'safe':'loss')+'">'+(own?'+'+n:count+' / '+n)+'</b></div>'
    }
   }
   let actions='';
   if(!own){
    actions=uiButton('make'+dest,'鍛造並裝備','primary',!recipeReady(sel))+uiButton('make','只鍛造','',!recipeReady(sel))
   }else if(confirmBreak){
    detail+='<p class="warning">拆解後會卸下這件裝備，所有材料全數退回。</p>';
    actions=uiButton('confirm','確定拆解','danger')+uiButton('cancel','取消')
   }else{
    actions=pos!==-1?uiButton('off'+pos,'卸下','primary'):uiButton('wear'+dest,s.gear[dest]?'替換'+patterns[s.gear[dest]].name:'穿戴裝備','primary');
    actions+=section==='forge'?uiButton('scrap','拆解'):uiButton('plan','查看配方')
   }
   detail+='<div class="smithCommands">'+actions+'</div>'
  }else if(sel&&section==='book'){
   const roster=fieldGuide(sel).sort((a,b)=>Number(!!s.taken[a.id])-Number(!!s.taken[b.id])||a.radius-b.radius);
   const selected=roster.find(o=>o.id===instance)||roster[0];instance=selected.id;
   const {row,family,note:observation}=bestiary[sel];
   const rank=insight(selected),[name,hp,atk,def,ability]=row,study=studies[family];
   const note=study&&s.read[idAt(...study.slice(0,3))],rest=roster.filter(o=>!s.taken[o.id]);
   const tracked=trackedSpecies()===sel;
   detail=hero('enemy:'+sel,name,(ability||'近戰')+'　·　'+['目擊','辨識','洞察'][rank]);
   if(observation)detail+='<p class="wildNote">'+observation+'</p>';
   if(rank&&ability&&traitText[ability])detail+='<div class="traitRule">'+traitText[ability]+'</div>';
   if(rank)detail+='<div class="preview"><span>生命 '+hp+'</span><span>攻擊 '+atk+'</span><span>防禦 '+def+'</span></div>';
   detail+=pastResult(selected)+wayBook(family);
   if(bosses[family]&&rank===2)detail+=bossNote(atFoe(selected));
   if(!wayBook(family)&&(atlas.passages?.[instance]||s.spared[instance]))detail+='<div class="tactic">曾讓路　'+(atlas.passages?.[instance]?.how||'')+'</div>';
   detail+='<div class="ledgerRule">已知足跡　'+roster.length+'</div><div class="specimens">'+roster.map(o=>'<button data-instance="'+o.id+'" aria-pressed="'+(o===selected)+'">'+bearingLabel(o)+' '+o.x+' · '+o.y+(s.taken[o.id]?'　已清除':s.spared[o.id]?'　已借道':'')+'</button>').join('')+'</div>';
   const dropKnown=roster.some(o=>s.taken[o.id]);
   detail+='<p><b>素材</b>　'+(dropKnown?drops[family]+'　持有 '+(free[family]||0):'尚未取得')+'</p>';
   if(note)detail+='<div class="ledgerRule">'+note[1]+'</div><p>'+study[3]+seenAdvice(family,study)+'</p>';
   if(estimate===instance&&rank){
    const plan=atFoe(selected);
    const outcome=plan.lethal?showLoss(plan,true):'戰後 '+plan.after+' HP'+(plan.heal?'　含回復 '+plan.heal:'');
    detail+='<div class="ledgerRule" data-estimate>'+(s.taken[instance]?'殘影':hereFoe(selected)?'目前站位':'正面交戰')+' · '+(s.phase?'昨日':'黃昏')+'</div>'+matchTable(plan)+'<div class="trialDiff">'+outcome+'</div>'
   }
   detail+='<div class="smithCommands">'+(rank?uiButton('estimate',estimate===instance?'收起推演':'推演損血'):'')+
    (rest.length||tracked?uiButton('track',tracked?'取消追蹤':'追蹤已見個體','primary'):'')+
    (rank===2||hereFoe(selected)?uiButton('simulate','模擬戰鬥'):'')+
    (dropKnown?uiButton('part','素材用途'):'')+'</div>'
  }else if(sel&&section==='parts'){
   detail=hero('part:'+sel,drops[sel],'可用 '+free[sel]+'　·　累計取得 '+total[sel]);
   detail+='<p>來源　'+sources(sel)+'</p><div class="ledgerRule">學會的配方</div>';
   let matches=plans.filter(k=>patterns[k].cost[sel]);
   detail+=matches.length?matches.map(k=>'<button class="matchLine" data-plan="'+k+'">'+pix('gear:'+k)+patterns[k].name+'<small>需要 '+patterns[k].cost[sel]+' 份</small></button>').join(''):'<p class="hint">還沒找到相關圖紙。拜訪其他鐵匠，或留意散落的文獻。</p>'
  }else if(sel&&section==='relics'){
   detail=hero('pixel:gem',relics[sel][0],'永久生效');detail+='<p>'+relics[sel][1]+'</p><p class="hint">不佔裝備欄，繼續旅程時仍然有效。</p>'
  }
  const empty=({gear:'還沒鍛造裝備，先看看伊芙的配方。',parts:'擊敗魔物後，素材會自動收進袋裡。',book:'走近魔物，圖鑑就會記下牠的樣子。',relics:'打開藏在各地的寶箱，尋找永久遺物。'})[section];
  let html=controls+info+(keys.length?'<div class="ledgerBody"><div class="ledgerList">'+list+'</div><div class="ledgerDetail">'+detail+'</div></div>':'<div class="emptyLedger">'+pix(section==='book'?'enemy:1':'pixel:chest')+'<span>'+empty+'</span>'+uiButton('toforge','查看鍛造')+'</div>');
  if(section==='relics'&&s.marks.length)html+='<div class="smithQuote">王國印記　'+s.marks.join('、')+'</div>';
  openDialog(banner,title,html,foe?[['回到交戰',()=>fight(foe.k,foe.x,foe.y,true,true)],['離開',closeDialog]]:[]);
  container.classList.add('ledger');paintIcons(panel);
  const oldList=panel.querySelector('.ledgerList'),active=panel.querySelector('.ledgerEntry[aria-pressed=true]');
  if(oldList&&active){
   oldList.scrollTop=scroll;
   if(active.offsetTop<scroll||active.offsetTop+active.offsetHeight>scroll+oldList.clientHeight)oldList.scrollTop=active.offsetTop
  }
  for(let btn of panel.querySelectorAll('button'))btn.onclick=e=>{
   const a=btn.dataset,cmd=a.do;
   if(a.instance){instance=+a.instance;return move('book',sel)}
   if(a.page){wantSlot=null;move(a.page);return}
   if(a.sel){wantSlot=null;move(section,a.sel);return}
   if(a.plan){move('forge',a.plan);return}
   if(a.mob){move('book',a.mob);return}
   if(a.slot!=null){
    let n=+a.slot;wantSlot=n;
    let chosen=s.gear[n]||s.crafted.find(k=>patterns[k].slot===Math.min(2,n)&&!s.gear.includes(k));
    if(!chosen){move('forge',plans.find(k=>patterns[k].slot===Math.min(2,n)&&!s.crafted.includes(k)));return}
    move('gear',chosen);return
   }
   if(!cmd)return;
   let name=patterns[sel]?.name;
   if(cmd==='estimate'){estimate=estimate===instance?null:instance;return draw(oldList.scrollTop)}
   if(cmd==='simulate'){
    const study=atFoe(things.get(instance));
    if(insight(study)===2||hereFoe(study))trialClash(study,()=>draw(oldList.scrollTop));
    return
   }
   if(cmd.startsWith('test')&&foe){
    const test=wornWith(sel,Number(cmd.at(-1)));
    return trialClash(duel(foe.k,foe.x,foe.y,test),()=>draw(oldList.scrollTop),duel(foe.k,foe.x,foe.y),patterns[sel].name)
   }
   if(cmd==='toforge')return move('forge');
   if(cmd==='part')return move('parts',bestiary[sel].family);
   if(cmd==='plan')return move('forge',sel);
   if(cmd==='track'){s.track=trackedSpecies()===sel?null:sel;storeGame();update();return move(section,sel,s.track?'已標記足跡。按 M 查看當前地區的已知位置。':'已取消追蹤。')}
   if(cmd.startsWith('slot')){wantSlot=Number(cmd.at(-1));return move(section,sel)}
   if(cmd==='scrap'){confirmBreak=true;notice='';draw(oldList.scrollTop);return}
   if(cmd==='cancel')return move(section,sel);
   if(cmd==='confirm'&&confirmBreak&&commitGear('break',sel))return move(section,sel,'已拆解 '+name+'，素材已全數退回。');
   if(cmd.startsWith('make')&&commitGear('craft',sel,cmd==='make'?null:+cmd.at(-1))){
    move(section,sel,'鍛造完成　'+name+(cmd==='make'?' 已收進行囊。':' 已裝備。'));
    smithStrike(sel);return
   }
   if(cmd.startsWith('wear')&&commitGear('equip',sel,+cmd.at(-1)))return move(section,sel,'已裝備 '+name+'。');
   if(cmd.startsWith('off')&&commitGear('remove',sel,+cmd.at(-1)))return move(section,sel,'已卸下 '+name+'。')
  }
  if(estimate!==null)panel.querySelector('[data-estimate]')?.scrollIntoView({block:'nearest'});
  let focusButton=estimate!==null?panel.querySelector('[data-do=estimate]'):active||panel.querySelector('[data-page][aria-pressed=true]');focusButton?.focus({preventScroll:true})
 }
 draw()
}
