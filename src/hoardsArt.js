// Colours match the world's crystals, red for attack and blue for defence.
const boonColors={atk:['#ff6374','#ce1f51'],def:['#65ceff','#2482fb'],hp:['#7df0b0','#259a72']};
function boonGem(a,b,k){
 const [light,dark]=boonColors[k];
 polygon(ink,a-5,b,a,b-6,a+5,b,a,b+6);polygon(dark,a-4,b,a,b-5,a+4,b,a,b+5);polygon(light,a-3,b-1,a,b-4,a+1,b,a,b+1)
}
// The lintel tells the player what the key would buy.
function hoardSign(o,a,b){
 if(!o.hoard)return;
 const box0=things.get(o.hoard),kinds=['atk','def','hp'].filter(k=>box0[k]);
 kinds.forEach((k,i)=>boonGem(a+(i-(kinds.length-1)/2)*12,b-13,k));
 if(gatePrice(o)>1)for(const h of [-10,10]){box(a+h-3,b+5,7,8,ink);box(a+h-2,b+6,5,6,gold);box(a+h,b+8,1,3,ink)}
}
function altarArt(o,a,b,t){
 if(o.k!=='altar')return false;
 const picked=altarChoice(o);
 disk(a,b+12,15,4,'#03112686');
 box(a-15,b+5,31,9,ink);box(a-14,b+6,29,6,'#6a7290');box(a-14,b+6,29,2,'#a9b2c8');
 box(a-12,b-9,25,15,ink);box(a-11,b-8,23,13,'#535c7c');box(a-11,b-8,23,2,'#b6bfd4');
 ['atk','def','hp'].forEach((k,i)=>{
  const x=a+(i-1)*8,y=b-1;
  box(x-3,y-5,7,10,'#252c48');
  if(!picked||picked===k){glow(x,y,picked?16:9,boonColors[k][0],picked?.6:.28+.1*Math.sin(t/420+i*2));boonGem(x,y,k)}
  else box(x-2,y-1,5,2,'#6a7290')
 });
 return true
}
