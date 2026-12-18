// A second way to find the pin's partner. Knowledge of the flowers is
// enough, even on a first visit without the letter, the pin or the boots.
const mill={r:sea.id,x:8,y:49,id:idAt(sea.id,8,49),k:'mill',name:'停轉的潮輪'};
const rim=[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1],[1,1]];
const tideWalk=[[18,47],[18,48],[17,48],[16,48],[15,48],[15,49],[14,49],[13,49],[12,49]];
for(const [x,y] of tideWalk)rect(sea,x,y,1,1,'v',6);
oval(sea,8,49,3,3,'.',6);
rect(sea,6,47,5,5,'.',6);rect(sea,10,49,2,1,'-',6);
scatter(sea,'bloom',[18,46,17,47,16,49,14,48,11,49,6,48,10,51]);
named(sea,8,49,5.5,4,'倒流磨坊','輪軸鏽死了，水珠卻還在沿著輪緣往回爬。');
treasure(sea,8,49,'ratchet','逆流齒輪',0,0,0,'與潮針咬合，長戰加速至 3.5 倍');
tale(sea,10,47,'sign','兩行濕腳印','一大一小兩行腳印，繞了水輪一圈。小的那行，腳尖朝著水珠追去的方向。',{
 pastStory:'「今天換妳撥針。」「爸，這麼大的錶，我得用腳才撥得動呀。」'
});
const ringIndex=(x,y)=>rim.findIndex(([dx,dy])=>mill.x+dx===x&&mill.y+dy===y);
function turnMill(x,y){
 if(s.room!==sea.id||s.discoveries.mill)return false;
 const i=ringIndex(s.x,s.y),j=ringIndex(x,y);
 if(i<0||j<0){s.winding=0;return false}
 const diff=(j-i+8)%8;
 if(diff!==1&&diff!==7)return false;
 const turns=Math.max(0,(s.winding||0)+(diff===1?1:-1));
 if(turns<8){
  s.winding=turns;
  if(diff===1&&turns%2===0)fx('mill');
  return false
 }
 checkpoint();s.winding=0;s.discoveries.mill=1;
 remember('mill','向昨日借一圈','循著月白花走到落潮燈的西邊。逆著時針走完一圈，水輪托起了一枚小齒輪。');
 flash(mill.x,mill.y,'#91fff6');sceneryEvent('tide',mill.x,mill.y);fx('copper');
 return true
}
function touchMill(){
 // A tap sends two sets of footprints running ahead of the player.
 sceneryEvent('mill',mill.x,mill.y);fx('mill')
}
function wheelStone(x,y,a,b,t){
 const index=ringIndex(x,y),awake=s.discoveries.mill;
 if(index<0)return;
 const q=(t/380+8-index)%8,passing=q<1.85;
 const i=ringIndex(s.x,s.y),lit=awake||i>=0&&((i-index+8)%8)<(s.winding||0);
 const color=lit?'#ffc967':passing?'#b1f8f0':'#6bafa6';
 disk(a,b+4,15,10,'#25364c');disk(a,b+1,15,10,'#43666c');
 disk(a,b,13,8,awake?'#648878':'#528184');
 box(a-8,b+6,9,2,'#668e8d');
 const [dx,dy]=rim[index];
 const px=a-dx*8,py=b-dy*7;
 disk(px,py,4,3,'#26384a');disk(px,py,3,2,color);
 if(lit||passing)glow(px,py,11,color,.42);
 if(passing||s.phase||passage?.kind==='mill'){
  const [nx,ny]=rim[(index+1)%8];
  const signal=passage?.kind==='mill',u=signal?(Math.max(0,t-passage.t)/250+8-index)%8:q;
  ctx.save();ctx.globalAlpha=.24+.64*(1-ramp(u/1.72));
  for(const sign of [-1,1]){
   const tx=a+sign*3*(ny-dy),ty=b+sign*3*(nx-dx);
   disk(tx,ty,2,2,'#efffff');box(tx+3*(nx-dx)-1,ty+3*(ny-dy)-1,3,2,ice)
  }
  ctx.restore()
 }
}
function tideWheel(x,y,u,v,t){
 if(s.room!==sea.id||y<45||x>19)return;
 const a=u+16,b=v+16;
 if(x===mill.x&&y===mill.y){
  const n=s.winding||0,open=!!s.discoveries.mill;
  disk(a,b+6,21,12,'#102b3a');disk(a,b+4,19,10,'#21677a');
  if(!open){
   for(const d of [-1,1]){
    box(a+d*13-3,b-5,6,19,'#593845');box(a+d*13-2,b-5,3,18,'#bd8358');
    box(a+d*13-2,b+4,4,2,gold)
   }
   disk(a,b-3,17,17,ink);disk(a,b-4,16,16,'#8e5338');disk(a,b-4,13,13,'#1d4050');
   ctx.save();ctx.translate(a,b-4);ctx.rotate(-n*.19);
   for(let j=0;j<8;j++){
    ctx.rotate(Math.PI/4);box(-1,-15,3,15,'#b18256');
    box(-3,-18,7,5,'#663a36');box(-3,-17,6,3,j<n?'#ffd77e':'#c78945');
    box(-2,-17,3,1,honey)
   }
   ctx.restore();disk(a,b-4,6,6,ink);disk(a,b-4,4,4,gold);disk(a,b-4,2,2,'#70e4eb')
  }else{
   arc(a,b,14,0,6.29,'#87c9bd',2);
   if(s.taken[mill.id])for(let j=0;j<5;j++)star(a+Math.cos(t/780+j*1.257)*11,b+Math.sin(t/780+j*1.257)*6,honey,1)
  }
  const motion=passage?.kind==='mill'?Math.max(0,t-passage.t)/250:t/380;
  for(let j=0;j<8;j++){
   const angle=-(motion-j*.105)*Math.PI/4;
   const h=a+Math.cos(angle)*22,w=b+Math.sin(angle)*22;
   ctx.save();ctx.globalAlpha=1-j/9;disk(h,w,j<3?2:1,j<3?2:1,j?'#78ddd8':ice);ctx.restore()
  }
 }else wheelStone(x,y,a,b,t);
 // The same pale flowers as the hidden garden. The beads drift west,
 // under the pier and out to the mill even if no note has been read.
 const i=tideWalk.findIndex(([p,q])=>x===p&&y===q);
 if(i<0)return;
 const [nx,ny]=tideWalk[i+1]||[11,49];
 const f=(t/1120-i*.12+2)%1;
 for(let j=0;j<3;j++){
  const r=(f+j*.22)%1;
  const px=a+(nx-x)*(r-.5)*30+(ny-y)*4,py=b+(ny-y)*(r-.5)*30+3;
  disk(px,py,3-j,2,'#83cdc5');box(px-1,py-1,2,1,ice)
 }
 if(i%2){
  const qx=a+5,qy=b-4+Math.round(Math.sin(t/526+i)*1.5);
  box(qx-4,qy-1,9,3,ice);box(qx-1,qy-4,3,9,ice);box(qx-1,qy-1,3,3,gold)
 }
}
