// All combat is planned as an ordered list of impacts. No playback callback
// rolls damage or changes a stat. Only the final encounter can spend HP.
const bosses={
 b:{titles:['林間先鋒','鹿角綻花','萬葉奔流'],hint:'六成血量時卸下角甲，攻擊提高。三成起每輪再增強。',relic:'locket',gift:'鹿角髮夾讓牠平靜，攻擊不再提升。'},
 c:{titles:['晚潮','雙月潮','沉湖之歌'],hint:'六成血量開始二連擊，三成時改以一次穿甲攻擊。',relic:'salt',gift:'海鹽指環能免去歌聲的穿甲效果。'},
 y:{titles:['殘燼','焚香','末日火雨'],hint:'六成血量開始蓄火，每輪攻擊提高。三成後再追加一擊。',relic:'wick',gift:'燈芯吸走餘火，阻止攻擊提高。'},
 Y:{titles:['持盾','棄盾雙斬','鐘鳴狂怒'],hint:'六成血量時棄盾，防禦降低並改為連擊。三成起每輪攻擊增強。',relic:'shield',gift:'王家鳶盾使鐘衛認出舊主，狂怒失效。'},
 warden:{titles:['守旗','破陣','孤城死守'],hint:'六成血量時棄盾連擊，三成起每輪攻擊增強。',relic:'crown',gift:'暮火之冠讓旗手放下執念，阻止狂怒。'}
};
function stance(k,phase,rage,ward,entry=enemies[k]){
 const [, ,atk,def,ability]=entry;
 let a=atk,f=def,combo=ability==='連擊',piercing=ability==='穿甲';
 const scaled=ward?0:rage;
 if(k==='b'){f-=3*phase;a+=ward?0:phase*2+scaled*2}
 if(k==='c'){f-=phase*2;combo=phase===1;piercing=phase===2&&!ward;if(combo)a-=6;if(phase===2)a-=24}
 if(k==='y'){f-=phase*2;a+=scaled*2;combo=phase===2}
 if(k==='Y'||k==='warden'){combo=phase>0;if(phase)f-=k==='Y'?5:7;a+=3*scaled}
 if(k==='winter'){if(phase===1&&!ward)f+=13;if(phase===2){f-=18;combo=true}}
 if(k==='phoenix'&&!ward){if(phase)a+=scaled*3;combo=phase===2}
 if(k==='mother')combo=phase===2;
 if(k==='abyss'){piercing=!ward;combo=phase===1;if(phase===2)a+=26}
 if(k==='sleeper'){a+=(phase?12:0)-(ward?32:0);combo=phase===2}
 if(k==='hollow'){
  if(phase===1){a+=12;f+=10}
  if(phase===2){a+=22+rage*3;combo=!ward;f-=18}
 }
 return {a,f,combo,piercing}
}
function duel(k,x,y,kit=s.gear,r=s.room){
 const field=battlefield(k,x,y,r,kit),entry=[...specimen(k,x,y,r)];
 entry[2]=Math.max(0,entry[2]-field.attack);
 entry[3]=Math.max(0,entry[3]-field.armor);
 if(field.quiet||field.slow&&entry[4]==='連擊')entry[4]='';
 const [name,hp,atk,def,ability]=entry,boss=bosses[k],ward=!!boss&&s.bag.includes(boss.relic);
 const pass=inLine(k,x,y,r)||!!s.spared[keyAt(x,y,r)]||k==='5'&&s.phase===1||!!hiddenWay(k,x,y,r)||k==='7'&&s.bag.includes('lantern')||(['4','7'].includes(k)&&kit.includes('mask'))||(['9','Y'].includes(k)&&s.marks.length===3);
 const initial=stats(kit),first=ability==='先攻'||kit.includes('basalt');
 const dodges=[s.bag.includes('wind')?'順風貝':'',s.bag.includes('feather')?'風羽披肩':'',kit.includes('time')?'時蝕懷錶':''].filter(Boolean);
 let amber=kit.includes('amber')?7:0,thread=s.bag.includes('thread')?12:0;
 const shield=amber+thread,beats=[],twice=ability==='先攻'&&kit.includes('mute');
 const penetration=(m,f)=>Math.min(f,m.pierce+Math.floor(f*m.ratio/100));
 let threshold=def-penetration(initial,def)+1;
 let life=s.hp,foe=hp,phase=0,rage=0,turns=0,hits=0,counters=0,blocked=false;
 const pose=()=>{
  const p=stance(k,phase,field.hold?0:rage,ward,entry);
  if(field.slow)p.combo=false;
  return p
 };
 const power=()=>kit.includes('scale')?stats(kit,Math.max(1,life)):initial;
 function record(event){
  const {a,f}=pose(),{atk:attack,def:guard}=power();
  beats.push({...event,round:Math.max(1,turns+Number(first&&event.kind==='foe')),phase,life:Math.max(0,life),foe,attack,guard,a,f})
 }
 function counter(opening=false){
  const {a,combo,piercing}=pose();
  const stopCombo=combo&&kit.includes('banner'),count=combo&&!stopCombo?2:1;
  for(let i=0;i<count&&life>0;i++){
   const dodge=dodges.shift(),veil=piercing&&kit.includes('veil');
   const beforeDef=power().def;
   let venom=ability==='蝕毒'&&!ward&&!kit.includes('mosscloak')&&!kit.includes('eclipseMail')?Math.min(28,turns*2+phase*4):0;
   if(s.bag.includes('saltrose'))venom=Math.floor(venom/2);
   const direct=piercing?Math.floor(a/(veil?2:1)):Math.max(0,a-beforeDef);
   const raw=Math.floor((direct+venom)*(kit.includes('thornmail')?85:kit.includes('eclipseMail')?75:100)*(kit.includes('dragon')?80:100)/10000);
   const saved=direct+venom-raw;
   const absorb=dodge?0:Math.min(amber,raw),sewn=dodge?0:Math.min(thread,raw-absorb);
   amber-=absorb;thread-=sewn;
   const damage=dodge?0:raw-absorb-sewn;
   life-=damage;if(!dodge)counters++;
   record({kind:'foe',beforeDef,venom,saved,damage,dodge,veil,piercing,absorb,sewn,opening,stopCombo,combo:count===2,second:i===1,raw,rage:!ward&&rage>0})
  }
  if((['b','Y','warden','hollow'].includes(k)&&phase===2)||(['y','phoenix'].includes(k)&&phase>0))rage++
 }
 if(first)counter(true);
 // Stop at the first
 // failed strike, exactly as in the overworld's "cannot pierce" rule.
 while(life>0&&foe>0){
  turns++;
  const pair=(kit.includes('fang')||kit.includes('dawn'))&&turns%3===0||kit.includes('gale')&&turns%4===0;
  for(let i=0;i<(pair?2:1)&&foe>0;i++){
   const {f}=pose(),m=power(),pierce=penetration(m,f);
   const shed=ability==='蛻殼'&&hits===0;
   const damage=shed?0:Math.max(0,m.atk-f+pierce)*(twice?2:1);
   const broken=!!pierce&&m.atk<=f&&damage>0;
   foe=Math.max(0,foe-damage);hits++;
   record({kind:'hero',shed,damage,pierce,broken,twice,pair,extra:i===1,finish:!foe,overkill:!foe&&damage>=hp*2});
   if(!damage&&!shed){threshold=f-pierce+1;blocked=true;break}
   if(boss&&foe>0){
    const next=foe*10<=hp*3?2:foe*10<=hp*6?1:0;
    if(next>phase){
     phase=next;
     if(k!=='y')rage=0;
     record({kind:'shift',title:boss.titles[phase],ward})
    }
   }
  }
  if(blocked)break;
  if(foe>0)counter()
 }
 const lethal=blocked||life<=0,cost=blocked?Infinity:s.hp-life;
 const drains=[['返魂指環',kit.includes('ashRing')&&60],['長青果',s.bag.includes('plum')&&3],['藥師的圍巾',s.bag.includes('fruitline')&&7],['琥珀獠牙',s.bag.includes('fang')&&6],['凝膠護符',kit.includes('dew')&&5],['暖爐手甲',kit.includes('coal')&&3],['噬魂戒指',kit.includes('soul')&&Math.floor(hp*.08)]].filter(p=>p[1]);
 const heal=lethal?0:Math.min(s.max-life,drains.reduce((v,p)=>v+p[1],0));
 if(heal){life+=heal;record({kind:'heal',damage:heal,title:drains.map(t=>t[0]).join('、')})}
 const strike=beats.find(t=>t.kind==='hero')?.damage??0;
 turns=Math.max(turns,beats.at(-1).round);
 return {k,x,y,r,species:speciesAt(k,x,y,r),skin:entry[5],field,name,hp,atk,def,ability,pass,hits,counters,loss:pass?0:cost,fatal:!pass&&lethal,lethal,cost,heal,after:Math.max(0,life),turns,strike,first,shield,threshold,beats,initial,kit:[...kit],start:s.hp,maximum:s.max,boss,ward,blocked}
}
function showLoss(d,challenge=false){
 if(d.pass&&!challenge&&(s.spared[entryId(d)]||atlas.passages?.[entryId(d)]))return '可借道 · 不消耗生命';
 if(d.blocked)return (d.turns>1?'轉階後無法破防':'無法破防')+' · 攻擊需達 '+d.threshold;
 if(d.lethal)return '無法承受 · 第 '+d.beats.at(-1).round+' 回合倒下';
 return (d.cost?'損失 '+d.cost+' HP':d.hits===1?'一擊擊敗':'無傷擊敗')+(d.heal?'，回復 '+d.heal:'')
}
function summaryStats(d){
 return [d.strike,d.blocked?'—':d.turns,d.counters,d.lethal?'敗北':d.cost]
}
function matchTable(d,other=null){
 const row=(test,label)=>'<div><span>'+label+'</span>'+summaryStats(test).map((n,i)=>'<b class="'+(i===3?test.lethal?'loss':'safe':'')+'">'+n+'</b>').join('')+'</div>';
 const delta=other&&!(other.lethal||d.lethal)?d.cost-other.cost:0;
 return '<div class="matchStats"><div><span></span><span>首擊</span><span>回合</span><span>受擊</span><span>損血</span></div>'+row(d,'目前')+(other?row(other,'試裝'):'')+'</div>'+(delta?'<div class="trialDiff '+(delta>0?'safe':'loss')+'">試裝後'+(delta>0?'少損失 ':'多損失 ')+Math.abs(delta)+' HP</div>':'')
}
function bossNote(d){
 if(!d.boss)return '';
 return '<div class="bossNote">'+d.boss.titles.join('　·　')+'<br>'+d.boss.hint+(d.ward?'<br><span class="safe">'+d.boss.gift+'</span>':'')+'</div>'
}
