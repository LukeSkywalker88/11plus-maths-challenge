// Simulated storage quota, delayed writes and reloads. No real learner data.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const batches=new Map();
let rejectWrite=false,missing=false,saved=null,peak=0;
const indexedDB={open(){
 const req={result:{transaction(){
   const tx={objectStore(){return {
    add(value){
     const snapshot=structuredClone(value),id=batches.size+1;
     setImmediate(()=>{if(rejectWrite)return tx.onabort();batches.set(id,snapshot);tx.oncomplete()});
     return {result:id};
    },
    get(id){setImmediate(()=>tx.oncomplete());return {result:missing?undefined:structuredClone(batches.get(id))}}
   }}};
   return tx;
 }}};
 setImmediate(()=>req.onsuccess());return req;
}};
const boot=async()=>{
 const elements={};
 const env=vm.createContext({indexedDB,assert,console,
  document:{getElementById(id){return elements[id]??={insertAdjacentHTML(){},querySelector(){},focus(){},scrollIntoView(){}}},querySelectorAll:()=>[],querySelector:()=>({outerHTML:''}),addEventListener(){}},
  window:{addEventListener(){}},navigator:{},setInterval(){},
  localStorage:{getItem:k=>k==='maths-v1'?saved:null,setItem(k,v){
    if(v.length>2500000)throw Error('quota exceeded');
    peak=Math.max(peak,v.length);saved=v;
  }}
 });
 const run=s=>vm.runInContext(s,env);
 run(fs.readFileSync('questions.js','utf8'));
 run(fs.readFileSync('app.js','utf8').replace('void restoreArchive();','const ready=restoreArchive();'));
 await run('ready');return run;
};
async function test(){
 let run=await boot();
 run(`
   const seen=new Set();
   for(let d=0;d<365;d++){
     const date='test-'+d;
     for(const mode of ['daily','drill']){
       const qs=mode==='daily'?makeSet({seen,rotation}):makeDrill('speed',10,seen,'mixed',{},[],rotation);
       const results=qs.map((q,i)=>({score:i%3,seconds:38,answers:['12','40'],id:q.id,t:q.t,adv:q.adv}));
       if(mode==='daily')data.days[date]={date,qs,results,finished:true};
       data.history.push({mode,date,results,solutions:mode==='daily'?undefined:qs});
     }
   }
   data.questionKeys=[...seen];
   const original=JSON.stringify(data.history);
   void archiveCompleted();session.draft='42';
 `);
 while(run('archiving'))await new Promise(r=>setImmediate(r));
 assert.equal(batches.size,24);
 const expected=run('original'),snapshot=JSON.parse(saved);
 assert.equal(snapshot.history.length,10);
 run=await boot();
 assert.equal(run('JSON.stringify(data.history)')===expected,true);
 assert.equal(run('Object.keys(data.days).length'),366);
 assert.equal(run('session.draft'),'42');
 assert.equal(run('data.days["test-0"].qs.length'),30);
 assert(run('sessionHistory(data.history[1]).includes("Follow the orange")'));
 const before=saved;missing=true;run=await boot();run('save()');
 assert.equal(saved===before,true);assert(run('broken'));missing=false;
 run=await boot();rejectWrite=true;
 run('data.history.push(...data.history.slice(0,22));save()');
 while(run('archiving'))await new Promise(r=>setImmediate(r));
 assert.equal(JSON.parse(saved).history.length,32);
 assert.equal(JSON.parse(saved).archiveRefs.length,24);
 console.log('730 sets restored, 24 archive batches, interrupted writes and missing data protected. Peak stored characters',peak);
}
test().catch(e=>{console.error(e);process.exitCode=1});
