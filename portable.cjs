// Exercise the download function and bootstrap in isolated, empty storage.
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('dist/index.html','utf8');
function harness(text){
  const js=text.match(/<script>([\s\S]*)<\/script>/)[1];
  new Function(js);
  const part=(from,to)=>{const a=js.indexOf(from),b=js.indexOf(to,a+1);assert.ok(a>=0&&b>a,from);return js.slice(a,b)};
  const rules=part("'use strict';","// All world art")+part("const packedJourney=","const icons=");
  const portable=part("const offlineHTML=","let ac=null;");
  const desk={title:text.match(/<title>([^<]*)<\/title>/)[1],body:{dataset:{journey:text.split('<main',1)[0].match(/<body data-journey="([^"]+)"/)?.[1]},append(){}},
   currentScript:{textContent:js},createElement(){return {click(){},remove(){}}},
   getElementById:id=>id==='app'?ui():({textContent:text.match(/<style id="visuals">([\s\S]*?)<\/style>/)[1]})};
  const ui=()=>({outerHTML:text.match(/<main id="app">[\s\S]*?<\/main>/)[0]});
  const db=new Map();
  let blob;
  const run=new Function('document','URL','localStorage','setTimeout',rules+'\n'+portable+
   'loadStore();return {read:()=>copy({slot,s,undoStack,atlas,pins,selectedSave,endings,sound,loaded,subtitles,mix}),'+
   'prime(){loaded=true;s.hp=132;s.steps=79;s.gear[0]="sprout";s.crafted=["sprout"];s.taken[idAt(0,55,61)]=1;'+
   's.bag=["buckler"];s.def+=2;undoStack=[newState()];pins={"0":[[54,60]]};atlas={"0":{"7":1}};'+
   's.meet={0:1,2:1};s.discoveries={orchard:1,post:1,causeway:1,sails:1,span:1,cellar:1,northSeal:1,sluice:1,belfry:1,hawser:1};s.turnout=2;s.freight=2;s.catches=1;s.towerWays={0:0,1:1};s.chime=2;s.wake=[[24,83],[23,83],[22,83],[21,83]];s.channels={east:true};s.underbell=true;s.shuttered=true;s.shaft=true;atlas.ways={echo:true};'+
   'recordStudy(duel("1",55,61));atlas.passages={42:{how:"引魂燈"}};'+
   'selectedSave=copy({...s,steps:65,chart:atlas,labels:pins});endings=[0,2,5];sound=false;mix.combat=24;mix.ui=0;subtitles=true},'+
   'next(){s.steps++;storeGame()},offline,loadStore}');
  const game=run(desk,{createObjectURL:b=>{blob=b;return "blob:mock"}},
    {getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)},()=>{});
  return {...game,save:async flag=>{game.offline(flag);return blob.text()}};
}
(async()=>{
 const live=harness(html);
 assert.ok(!live.read().loaded);
 live.prime();
 const {slot,...state}=live.read();
 const file=await live.save(true);
 const restored=harness(file);
 const edition=q=>q.match(/<title>([^<]*)<\/title>/)[1];assert.equal(edition(file),edition(html));
 const {slot:offlineSlot,...actual}=restored.read();
 assert.deepEqual(actual,state);
 assert.equal(actual.s.freight,2);assert.equal(actual.s.catches,1);
 assert.equal(actual.selectedSave.discoveries.hawser,1);
 assert.ok(offlineSlot.startsWith(slot+'.portable.'));
 assert.ok(actual.atlas.field[1]&&actual.s.discoveries.post&&actual.selectedSave.chart.field[1]);
 restored.next();restored.loadStore();assert.equal(restored.read().s.steps,80);
 assert.equal(live.read().s.steps,79);
 const again=harness(await restored.save(true));
 assert.equal(again.read().s.steps,80);
 assert.equal(harness(file).read().s.steps,79);
 const clean=await restored.save({type:'click'});
 assert.ok(!clean.split('<main',1)[0].includes('<body data-journey='));
 assert.equal(harness(clean).read().loaded,false);
 console.log('Offline HTML round trip passed. Automatic and manual state, gear, undo, map, pins, endings, options, save isolation and fresh downloads verified.');
})().catch(e=>{console.error(e);process.exitCode=1});
