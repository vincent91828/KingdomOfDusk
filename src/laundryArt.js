// The loose ends and their reflected counterparts move against the wind.
function linenArt(o,a,b,t){
 const middle=o.linen===1,wave=Math.round(2*Math.sin(t/490+o.linen*.9));
 if(o.k==='hem'){
  const open=hemOpen(o),mirror=o.r===shore.id;
  if(!mirror)disk(a,b+4,16,11,'#433857');
  disk(a,b+4,15,9,open?'#123348':'#315275');
  for(let j=0;j<6;j++){
   const drift=Math.round(2*Math.sin(t/335+j*.87+o.linen));
   box(a-8+drift,b+10-j*2,16+(j%3),1,open?'#77dcd9':j%2?'#8aaccc':'#c9d8e6')
  }
  if(middle){
   const u=a+wave,v=b+4+Math.sin(t/389);
   if(open){
    glow(a,b,22,'#78f1ff',.4);
    for(let i=0;i<3;i++)box(a-7+i*2,b+8-i*4,15-i*4,2,i===2?ice:'#77c5d4');
    star(a,b-6+wave,honey,2)
   }else{
    box(u-4,v,9,2,'#ed6566');box(u,v-3,2,6,'#ff8082');
    if(mirror||hasRelic('pilot')||Math.sin(t/410)>.78)star(u+1,v,honey,1)
   }
  }
  box(a-13,b+5+wave,7,1,'#d2eeff');box(a+6,b-1-wave,6,1,'#83dddb');
  return
 }
 if(s.phase){
  disk(a,b+10,14,4,'#291b3366');
  for(const side of [-1,1])box(a+side*13-1,b-16,3,28,'#6d4252');
  box(a-16,b-13,32,1,bronze);
  for(let i=0;i<11;i++){
   const u=a-11+i*2,v=b+6+Math.round(Math.sin(i*.45+t/450+o.linen)*2);
   box(u,b-12,2,12+v-b,i%4===0?'#acc6dd':i%4===1?'#e7edf1':'#fff6dd');
   box(u,v,2,2,'#c2bdce')
  }
  for(const side of [-1,1])box(a+side*8,b-15,2,5,'#cb8e51');
  if(middle){
   for(const side of [-1,1])disk(a+side*4,b-7,3,2,'#ad294e');
   box(a-1,b-8,3,4,'#f57b57');beam(a,b-6,a-3+wave,b+3,'#ce3850',2);beam(a,b-6,a+3+wave,b+1,'#ff684e',2)
  }
 }else{
  for(const side of [-1,1]){
   const u=middle?a+side*4:a+9,v=middle?b+12:b+side*4+3;
   disk(u,v,middle?2:5,middle?5:2,'#663949');
   box(u-1,v-1,3,2,'#e7bf87');box(u+(middle?-1:3),v+(middle?3:-1),3,2,ice)
  }
  if(middle)for(let j=0;j<3;j++)box(a-4+j*5+wave,b+20+j*4,2,2,'#ffd7d7')
 }
}
