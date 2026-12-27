themes.push(
 ['#537798','#668fa3','#7ba5b9','#a0bbcc','#14253f','#213c62','#35587c','#7196b7','#d8f6ff','#425e84','#617fa0','#87b0cc','#91f1ff'],
 ['#392632','#54323b','#704034','#955644','#201221','#3b2432','#583044','#874239','#ec8a52','#76352b','#a24f39','#ba704a','#ff853d'],
 ['#15343a','#19403d','#1f4a3e','#356045','#0e142b','#181f38','#253951','#2d6859','#8dcf73','#4b4640','#615447','#8c7353','#c0f179'],
 ['#262646','#3a3866','#494982','#606399','#0a1024','#151935','#292950','#484681','#8482d6','#483a5e','#695287','#9a87bf','#d29eff'],
 ['#474a59','#555a69','#676d7b','#858b95','#1c2136','#2c3349','#45506a','#66738b','#a7b0b8','#6a5c5f','#857370','#a8928a','#ffc98a']
);
Object.assign(itemLooks,{
 emberblade:['blade','#ff9361'],mosscloak:['cloak','#a9e77d'],brine:['pendant','#61d9fb'],thornmail:['armor','#6df4cf'],flint:['ring','#b6c6eb'],gale:['double','#50d0c2'],
 eclipseMail:['cloak','#c08bff'],dawn:['double','#ffcc68'],ashRing:['ring','#ff987b'],iceglass:['lens','#76f6fa'],dragon:['pendant','#df5c7d'],forever:['watch','#f7d478']
});
Object.assign(sprites,{
 rime:['......ll......','.....lwwl.....','....xwsswx....','...xlsllslx...','...xswwwwsx...','..xwsssssswx..','..xxzzllzzxx..','..xslxxxxlsx..','.xwlsbxxbslwx.','xslwwsssswlssx','xswlwlgwllwlsx','xssllwgwllsssx','.xbsblwlbsbsx.','..xxxxbbxxxx..','..xsbxxxxbsx..','..xxx....xxx..'],
 scarab:['..o........o..','..xg..yy..gx..','..xgxxrrxxgx..','.xmmggrrggmmx.','xrromrmmrmorrx','xggomryyrmoggx','xrrgxrggrxgrrx','xmmxxmrrmxxmmx','.xxgwxxxxwgxx.','..xxxyrryxxx..','.xgxmgwwgmxgx.','.xx..xxxx..xx.'],
 nettle:['......xnn....','....xxnax..nx','..xxvvxxxxnax','.xupvvvxavnx.','xuvvpvvvuvvx.','.xuvxmmxvux..','xuvxmggmxvux.','.xuvxrrxvux..','..xxuvvuxx...','nn.xnxxnx.nnn','xanxakkaxnax.','.xaanllnaax..','..xxakklxx...','...xaxxxax...','...xx..xx....'],
 skate:['..w.....w.....w..','..ll...lwl...ll..','..sll.lswsl.lls..','x..ksxlwwwlxsk..x','xl.xkwwlllwwkx.lx','xwlssllkkkllsslwx','.xwlxgxxxxxgxlwx.','..xklkgggggklkx..','...xkklllllkkx...','..l..xxxlxxx..l..','.......xkx.......','........xlx......','.........xx......'],
 winter:['...w.....y.....w...','...ll...ygy...ll...','....lly.gwg.yll....','..x..gsllwllsg..x..','..xl.xgggggggx.lx..','..xwlxwslslswxlwx..','..xwlxsbsssbxlwlx..','..xwlxxxxxxxxlwlx..','..xlxsxllzllxsxlx..','.xwwxwbxglgxbwxwwx.','xwssxlwsxgxswlxsswx','xslbxslgxwxglsxbslx','xggxwxbsgggsbxwxggx','.xlwsxzzlslzzxswlx.','.xllbxggwywggxbllx.','..xszxssxlxssxzsx..','..xzxxxbxgxbxxxzx..','..xxxbggxgxggbxxx..','..xwwwsbxxxbswwwx..','..xxxxxx...xxxxxx..'],
 phoenix:['y........g........y','gy......yry......yg','ygg...y.gmg.y...ggy','rgyr..gyrmryg..rygr','mggyr..grgrg..ryggm','xrrgy.xgggggx.ygrrx','mxrrryxgyrygxyrrrxm','.mrrgrxrxgxrxrgrrm.','..mrrrgxyyyxgrrrm..','....mrrgygygrrm....','...ygxgggygggxgy...','..y..mrgyrgygrm..y.','....yrmygrgymry....','...ygm..rrr..mgy...','...g...xryrx...g...','..g...mrygyrm...g..','.....mrgg.ggrm.....','.....gyr...ryg.....','.....yr.....ry.....'],
 mother:['......n.....n......','..n....a...a....n..','..an..nan.nan..na..','...an.xvwxwvx.na...','.n.xnxvvpvpvvxnx.n.','.aaxvxupvvvpuxvxaa.','..xvvuvvygyvvuvvx..','.xwpuuxgxxxgxuupwx.','..xvuxxgyyygxxuvx..','...xxkxlxxxlxkxx...','..n.xxknlllnkxx.n..','.nakxkaggyggakxkan.','..xnxxnaxgxanxxnx..','.xavnxknayankxnvax.','xavxakxnaxanxkaxvax','xaxkxxnaxxxanxxkxax','nnxnxxax...xaxxnxnn','n..anx.n...n.xna..n'],
 abyss:['.....x....g....x.....','w....lx..ygy..xl....w','lw..xllxggwggxllx..wl','kswxxwwsslllsswwxxwsk','.kllwllkswwwskllwllk.','.xkkllblllglllbllkkx.','..xblszybkgkbyzslbx..','..xkbxxzzzlzzzxxbkx..','..xllkxxxzgzxxxkllx..','..xwslkzwwwwwzklswx..','...xswllsssssllwsx...','....xsswlllllwssx....','.....xkssssssskx.....','....xkkxlllllxkkx....','...llx..xxxxx..xll...','..wl.............lw..'],
 sleeper:['g...g...........g...g','rg..og.........go..gr','xrg.xgg..y.y..ggx.grx','xrggxgmxggyggxmgxggrx','xrrggmmmgggggmmm ggrrx'.replace(' ',''),'xmrxgoxmrrgrrmxogxrmx','xmrxzxxrmmgmmrxxzxrmx','xzrzzxrgxxrxxgrxzzrzx','xzzxxmxxygmgyxxmxxzzx','xx..xrxxxrrrxxxrx..xx','...xrrmwwxxxwwmrrx...','..xrrmxxwwwwwxxmrrx..','..xrmxbrxgggxrbxmrx..','..xrzxxbbgygbbxxzrx..','..xzzxxbbgggbbxxzzx..','..xmxrmmmxxxmmmrxmx..','..xwggx.......xggwx..','..xxxx.........xxxx..'],
 hollow:['........y........','....g...g...g....','.....ggxxxgg.....','...g.xxvvvxx.g...','....xvsswssvx....','...xvszzwzzsvx...','..xxszxxgxxzsxx..','..xbsxlgzglxsbx..','..xxbxxzzzxxbxx..','..xgvbxgggxbvgx..','.xgvzvggwggvzvgx.','xvsxzgvlylvgzxsvx','xwgxzbvgvgvbzxgwx','xx.xzbgvwvgbzx.xx','..xzzxglglgxzzx..','..xzbzxvlvxzbzx..','.xzzbxxgggxxbzzx.','.xvggxzzzzzxggvx.','xx...xzzxzzx...xx','.....xxx.xxx.....']
});
function borderArt(o,t,a,b){
 if(o.k==='spring'){
  glow(a,b,19,'#64fff9',.39);sprite('bottle',a,b+10,{r:'#56e3f3',m:'#3677bf'});star(a+7,b-8,ice,2);return true
 }
 if(o.k!=='portal'||o.style!=='border')return false;
 const shade={北:'#a5eeff',西:'#bef887',東:'#ffad6b',南:'#70deff'}[o.bearing];
 disk(a,b+10,16,4,ink);
 if(o.bearing==='南'){
  for(let j=0;j<5;j++)box(a-15+j,b+5+j*2,30-2*j,2,j===0?gold:bronze);
  box(a-3,b-20,2,26,bronze);
  for(let j=0;j<19;j++)box(a-1,b-18+j,2+Math.round(j*.6),1,j===12||j===13?red:ice);
  box(a-2,b-20,8,3,red)
 }else{
  box(a-12,b-12,24,24,ink);disk(a,b-11,13,10,ink);
  for(let j of [-1,1]){
   for(let p=0;p<4;p++)stone(a+j*12-4,b+5-p*7,9,7,themes[4]);
   box(a+j*12-4,b-21,9,3,shade);box(a+j*12-5,b+10,11,3,gold)
  }
  for(let j=-13;j<=13;j++)box(a+j,b-24+Math.floor(Math.abs(j)*.47),1,3,shade);
  box(a-3,b-24,7,7,bronze);star(a,b-21,honey,3)
 }
 glow(a,b-6,24,shade,.48);star(a,b-3+Math.sin(t/260)*3,honey,3);return true
}
function distantMark(o,t,x,y){
 if(!o?.profile||o.k==='mimic'&&!s.seen[o.id]||s.spared[o.id])return;
 if(farDrops.has(o.k)){
  const c='#ff8471';
  for(let sign of [-1,1]){
   box(x+sign*14,y+9,2,4,c);box(x+sign*12,y+13,3,1,c);
   star(x+sign*18,y-9+Math.sin(t/220)*4,gold,2);
  }
 }
}
function borderWeather(id,t){
 if(id<9||id===12)return;
 const frost=snowCountry(rooms[id]),ember=id===10,leaf=id===11;
 for(let i=0;i<39;i++){
  const x=(i*119+t*(frost?.024:.009)+Math.sin(t/703+i)*9+600)%566;
  let y=(i*59+t*(frost?.044:.018))%362;
  if(!frost)y=352-y;
  ctx.globalAlpha=.3+.24*Math.sin(i*2+t/538);
  box(x,y,leaf?3:2,frost?2:1,ember?'#ffab4a':leaf?'#ddff99':'#ddf9ff')
 }
 ctx.globalAlpha=1
}
