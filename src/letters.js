// V19.4. The traveller was always a postman. Seven addresses give the walk
// several reasons at once, in no order and with no marker on the map.
// Every recipient is an object that already stood there. No tile changes.
const letterAt=(r,x,y,k)=>{
 const o=things.get(idAt(r.id,x,y));
 if(o?.k!==k)throw Error('Nobody receives mail at '+[r.title,x,y]);
 return o.id
};
const postbag={
 bell:{to:'暮溪村後山的紅頂教堂　鐘匠收',at:letterAt(abbey,8,8,'priest'),from:'井底工房　會計',
  text:'您的出勤簿有問題。手印按了一千多個，日期卻全是同一天，所以薪水只能發一天。\n\n請回工房對帳。梯子在村裡那口井的背面。',
  hand:'把信交給鐘匠',after:'鐘匠看完信，把手藏進袖子裡。他的指頭是黑的。',boon:{atk:1}},
 wall:{to:'小鹿旅店西牆後面那間房　守燈人收',at:letterAt(wharf,26,11,'sign'),from:'小鹿旅店　櫃檯',
  text:'您每天晚上都回房睡覺，可是從來沒有人看見您進門。房裡的海水請自己擦乾。\n\n您抱怨水輪太吵，那不歸我們管。那座磨坊在沉月群島，落潮燈的西邊。',
  hand:'把信放在長椅上',after:'信一放下，紙角就濕了。',boon:{def:1,hp:10}},
 herb:{to:'萬根樹海　迷路的藥師收',at:letterAt(forest,39,18,'sign'),from:'月讀港　老船夫',
  text:'妳說走丟了就會在原地等，我們的船也就一直等妳。\n\n樹海最深處那株花母，盔甲擋不住牠的毒。港口的鹽薔薇可以。我替妳留了，妳得自己來拿。',
  hand:'把信夾在木牌上',after:'木牌背面已經夾了一疊信，全都沒有拆。',boon:{hp:25}},
 night:{to:'赤砂貨運井交班臺　夜班調度收',at:letterAt(haulway,25,10,'clapper'),from:'東礦　人事',
  text:'班表上有早班、午班、夜班，還多了一個第零班。沒有人在第零班簽過名。\n\n可是每天都有一輛車，從地下船塢西北邊的紫晶裡開出來。請派人去看看是誰在上班。',
  hand:'把信掛在交班鐘上',after:'臺上沒有人。鐘自己輕輕響了一聲，像是收到了。',boon:{atk:2}},
 press:{to:'海底的街　轉角報攤收',at:letterAt(shore,9,13,'sign'),from:'王城印刷所',
  text:'明天的報紙不用印了，因為沒有明天。\n\n通往鐘樓的迴廊也要拆。要去王城的人，請在昨天走街尾那道石拱門。',
  hand:'把信塞進報攤',after:'報攤裡塞滿了同一天的報紙，每一份都還是濕的。',boon:{def:2}},
 twin:{to:'北邊的另一座暮溪村　旅店主人收',at:letterAt(winterCopy,18,8,'sign'),from:'暮溪村　小鹿旅店主人',
  text:'你好，我是你。\n\n我這裡有一位客人，常常有兩個腳步聲。多的那一個應該是你那邊的。他要是出門散步，請讓他在村子正中間等。',
  hand:'把信塞進門縫',after:'門後有人把信抽了進去。他的手跟旅店主人的一模一樣。',boon:{atk:2,def:2,hp:20}},
 // The seventh is on the list but not in the bag. It is the paper bird.
 dawn:{to:'莉亞收　明天送達'}
};
const recipients=new Map(Object.entries(postbag).filter(([,l])=>l.at).map(([key,l])=>[l.at,key]));
const mailed=key=>key==='dawn'?!!s.discoveries.post:!!s.mail?.[key];
const mailCount=()=>Object.keys(postbag).filter(mailed).length;
const letterFor=o=>{
 const key=o&&recipients.get(o.id);
 return key&&!mailed(key)?key:null
};
const mailBoon=b=>['atk','def','hp'].filter(k=>b[k]).map(k=>boonNames[k]+' +'+b[k]).join('，');
const mailBody=l=>paras(l.text)+'<p class="sender">'+l.from+'</p>';
function mailChoice(o){
 const key=letterFor(o);
 return key?[[postbag[key].hand,()=>deliver(o)]]:[]
}
function deliver(o){
 const key=letterFor(o);
 if(!key||s.room!==o.r||Math.abs(s.x-o.x)+Math.abs(s.y-o.y)!==1)return;
 const l=postbag[key],b=l.boon;
 checkpoint();(s.mail??={})[key]=1;
 s.atk+=b.atk||0;s.def+=b.def||0;s.max+=b.hp||0;s.hp+=b.hp||0;
 reveal();update();storeGame();fx('page');
 rewardEffects({atk:b.atk||0,def:b.def||0,max:b.hp||0});
 openDialog('送達　'+mailCount()+' ／ 7',l.to,'<p>'+l.after+'</p><div class="openLetter">'+mailBody(l)+'</div><p class="end">'+mailBoon(b)+'</p>',[['收好回條',closeDialog]])
}
// Two people who share an address with someone else say so in plain words.
function mailRemark(o){
 if(o.k==='host'&&!mailed('twin'))return paras('他看了一眼你袋裡的信。「收件人是我沒錯。可是我這間旅店不在北邊。你再看一次地址。」');
 if(o.role==='watchman'&&!mailed('wall'))return paras('「信上寫的是我的房間。你放進房裡吧，我下班就看得到。我都是走路回去的，很近。」');
 return ''
}

const mailList=()=>Object.entries(postbag).map(([key,l])=>{
 const done=mailed(key);
 if(done&&l.text)return '<details class="mail sent"><summary>'+l.to+'</summary>'+mailBody(l)+'</details>';
 const note=key!=='dawn'?'':done?'':s.bag.includes('letter')?'停在你肩上的那隻紙鳥':'袋子裡沒有這一封';
 return '<div class="mail'+(done?' sent':'')+'">'+l.to+(note?'<small>'+note+'</small>':'')+'</div>'
}).join('');
// An old journey receives the same bag, also inside every rewind snapshot.
function openMailbag(fresh){
 if(s.mail)return;
 for(const z of [s,...undoStack])z.mail??={};
 storeGame();update();
 openDialog(fresh?'暮溪村':'郵袋',fresh?'今天要送的信':'還有信沒送',(fresh?
  '<p>你是王國外來的郵差，昨晚住在小鹿旅店。睡醒時是黃昏。旅店的人說，王城的鐘停了以後，這裡一直都是黃昏。</p><p>投遞單上有七封信，袋子裡只有六封。</p>':
  '<p>你是郵差。投遞單壓在袋子最底下，上面有七封信。</p>')+
  '<div class="mailbag">'+mailList()+'</div><p class="small">先送哪一封都可以。不送也可以。'+'投遞單夾在手札裡。</p>',[[fresh?'出發':'收好',closeDialog]])
}

// Things the traveller has noticed and not yet understood. A question only
// appears after its first sign was read, and never names the solution.
// Nothing in the world checks this list. It is a mirror of what happened.
const pageId=(r,x,y)=>{
 const o=things.get(idAt(r.id,x,y));
 if(!o)throw Error('No page at '+[r.title,x,y]);
 return o.id
};
const pagesOf=id=>[id,id+'past'].filter(k=>s.read[k]);
const been=r=>!!(atlas[r.id*2]||atlas[r.id*2+1]);
const drake=[...things.values()].find(o=>o.k==='sleeper').id;
const wonders=[
 {id:'hinge',q:'草叢裡豎著一條門軸，卻沒有門，也沒有房子。',
  sign:[[L,66,54]],clue:['glass'+pageId(L,64,58),[hut,14,4],[inn,13,4]],done:()=>been(abbey),told:'房子只在昨日。紅頂教堂就蓋在門軸那裡。'},
 {id:'glass',q:'鏡子照出來的，跟我身後的不一樣。',
  sign:[...things.values()].filter(o=>o.k==='mirror').map(o=>'glass'+o.id).concat([[D,32,11]]),clue:[[loft,11,9]],done:()=>s.read.glass,told:'glass'},
 {id:'well',q:'村裡沒有井，地底下卻有木桶撞石壁的聲音。',
  sign:[[L,63,63]],clue:[[inn,8,6],[L,58,61],[abbey,14,8],[D,37,41],[D,34,5]],letter:'bell',done:()=>s.read.well,told:'well'},
 {id:'cat',q:'貓的腳掌沾著白灰和貝殼，一直盯著旅店的西牆。',
  sign:[[L,56,62]],clue:[[inn,8,6],[loft,8,7]],done:()=>s.read.seam,told:'seam'},
 {id:'vine',q:'明明沒有風，有些藤蔓卻往外飄。',
  sign:[[L,15,56],[hut,6,11]],clue:[[forest,39,18]],done:()=>s.read.vine,told:'vine'},
 {id:'bloom',q:'白花漂在水上，總是排成一條路。',
  sign:[[L,42,74],[L,20,12],[loft,7,8]],clue:[[tower,9,26],[L,15,26]],done:()=>s.read.tide,told:'tide'},
 {id:'march',q:'水裡那隊人走路的次序，跟橋上的不一樣。',
  sign:[[L,63,34]],clue:[[L,61,47],[L,58,49]],done:()=>s.discoveries.causeway,told:'chain'},
 {id:'pear',q:'有人在梨核背面畫了村邊的鏡子，和一個土窩。',
  sign:[[L,72,69]],clue:[],done:()=>s.discoveries.orchard,told:'seed'},
 {id:'shoes',q:'墓前那雙小鞋朝著南邊擺，前面只有水。',
  sign:[[L,95,33]],clue:['glass'+pageId(L,86,25),[L,94,33],[wharf,26,11],[abbey,13,7]],done:()=>s.read.hem||s.discoveries.hemlock,told:['hem','hemlock']},
 {id:'double',q:'水裡倒映的那座塔，跟天上那座對不起來。',
  sign:[[loft,13,5],[L,58,49]],clue:[[loft,11,9],[loft,8,7]],done:()=>s.discoveries.mirrorSea,told:'水面的倒影可以走進去。燈要先熄掉。'},
 {id:'watch',q:'教堂裡的懷錶拿不起來，錶蓋上刻著四座營火。',
  sign:['dial'],clue:[],done:()=>s.bag.includes('watch'),told:'兩處遠方的營火都點著以後，錶就能拿了。'},
 {id:'mill',q:'有一座磨坊的水是往回流的。',
  sign:[[L,47,52],[wharf,6,9],[sea,10,47]],clue:[],letter:'wall',done:()=>s.discoveries.mill,told:'mill'},
 {id:'zero',q:'很多人聽過第零聲鐘響，沒有人說過鐘在哪裡。',
  sign:[[ridge,9,19]],clue:[],letter:'night',alone:true,done:()=>been(vaultSky),told:'鐘樓在星砂地脈西北邊，藏在紫晶後面。'},
 {id:'dragon',q:'村子靠著的山，每一百年會翻一次身。',
  sign:[[L,54,51]],clue:[[forest,12,7]],done:()=>s.taken[drake],told:'那不是山，是一條睡著的龍。'},
 {id:'mother',q:'樹海深處那株花母，盔甲擋不住牠的毒。',
  sign:[[forest,22,22]],clue:[[sea,22,23]],letter:'herb',alone:true,done:()=>getHaul().victories.mother,told:'花母已經倒下了。'},
 {id:'ferry',q:'有個渡口要把燈全部熄掉才看得見。',
  sign:[[L,70,84]],clue:['grave-'+shore.id+'-0'],done:()=>s.discoveries.seaway,told:'seaway'},
 {id:'span',q:'斷劍橋的橋板沒有掉，只是收起來了。',
  sign:[[cleft,14,14]],clue:[[lodge,15,10],[lodge,7,8]],done:()=>s.discoveries.span,told:'span'},
 {id:'street',q:'棲鐘湖的湖底有一條街。',
  sign:[[mere,29,15]],clue:['glass'+pageId(mere,32,11)],done:()=>s.discoveries.sluice,told:'sluice'},
 {id:'scale',q:'兩座秤橋一次只升得起一座。',
  sign:[[haulway,7,9]],clue:[],done:()=>s.discoveries.rails,told:'rails'},
 {id:'rope',q:'船票上說，把兩頭的纜繩接起來就能回程。',
  sign:[[skerries,12,12]],clue:[[headland,13,8]],done:()=>s.discoveries.hawser,told:'hawser'},
 {id:'signal',q:'哨城那三扇窗，兩個時代亮得不一樣。',
  sign:[[highPass,45,14]],clue:[[highPass,12,10]],done:()=>s.discoveries.watchfire,told:'watchfire'},
 {id:'sun',q:'兩扇花窗都要曬到太陽，西窗卻只有一道光。',
  sign:[[priory,16,30]],clue:[[priory,12,21]],done:()=>s.sunPorts===3,told:'sunwheel'},
 {id:'villages',q:'山下有兩座暮溪村，其中一座的炊煙往下掉。',
  sign:[[priory,12,12],[priory,14,4]],clue:[],letter:'twin',done:()=>been(winterCopy),told:'farbank'},
 {id:'steps',q:'另一座暮溪村裡，有人跟我同時走路。',
  sign:[[winterCopy,18,8],[winterCopy,8,12]],clue:['farbank'],letter:'twin',done:()=>s.discoveries.twin,told:'twin'}
];
for(const w of wonders)for(const key of ['sign','clue'])w[key]=w[key].map(p=>Array.isArray(p)?pageId(...p):p);
const noticed=w=>w.sign.some(id=>pagesOf(id).length)||!!(w.alone&&mailed(w.letter));
const pondering=()=>wonders.filter(w=>noticed(w)&&!w.done());
const understood=()=>wonders.filter(w=>noticed(w)&&w.done());
const freshWonders=()=>pondering().filter(w=>!atlas.pondered?.[w.id]);
function cluesOf(w){
 const list=[...new Set([...w.sign,...w.clue])].flatMap(pagesOf).map(id=>s.read[id]);
 if(w.letter&&mailed(w.letter))list.push([postbag[w.letter].to,postbag[w.letter].from+'的信',postbag[w.letter].text]);
 return list
}
function toldOf(w){
 const page=[w.told].flat().map(id=>s.read[id]).find(Boolean);
 return page?page[2]:/^[a-z]/.test(w.told)?'':w.told
}
function wonderPages(){
 const fresh=new Set(freshWonders().map(w=>w.id)),open=pondering(),solved=understood();
 const clue=([area,title,text])=>'<div class="clue"><b>'+title+'<small>'+area+'</small></b>'+paras(text)+'</div>';
 const row=(w,body)=>'<details class="wonder"><summary>'+(fresh.has(w.id)?'<i>新</i>':'')+w.q+'</summary>'+body+'</details>';
 for(const w of open)(atlas.pondered??={})[w.id]=1;
 return '<section><h3>還沒看懂的事<span>'+(open.length||'')+'</span></h3>'+
  (open.map(w=>row(w,cluesOf(w).map(clue).join(''))).join('')||'<p class="small">遇到奇怪的東西，會先記在這裡。</p>')+'</section>'+
  (solved.length?'<details class="fold"><summary>弄懂了<span>'+solved.length+'</span></summary>'+solved.map(w=>row(w,paras(toldOf(w)))).join('')+'</details>':'')
}
const mailPages=()=>s.mail?'<section><h3>要送的信<span>'+mailCount()+' ／ 7</span></h3><div class="mailbag">'+mailList()+'</div></section>':'';
