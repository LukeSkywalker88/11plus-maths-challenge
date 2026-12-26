const fs=require('node:fs'),assert=require('node:assert/strict');
eval(fs.readFileSync('questions.js','utf8')+';('+check.toString()+')()');
function check(){
 const expected=['18','161','18','Largest 3.21 · Smallest 3.02','Largest 1 · Smallest 1/2','Largest 3/5 · Smallest 0.12','Largest 755 mm · Smallest 0.7 m'];
 function numeric(v){
   const [number,unit]=v.split(' '),[num,den=1]=number.split('/');
   return num/den*({m:1000,mm:1,cm:10}[unit]||1);
 }
 for(const tier of ['lighter','mixed','harder']){
   const rotation={};
   for(let j=0;j<500;j++){
     const qs=makeDrill('p5',7,new Set(),tier,{},[],rotation);
     assert.equal(qs.length,7);assert.equal(new Set(qs.map(questionKey)).size,7);
     if(!j)assert.deepEqual(qs.map(q=>answerText(q.ans,q)),expected);
     for(const q of qs){
       const [a,b,c,d]=q.q.match(/[0-9]+/g).map(Number);
       if(q.values){
         const sorted=q.values.map(numeric).sort((x,y)=>x-y);
         assert(sorted[4]>sorted[3]&&sorted[0]<sorted[1]);
         assert.equal(numeric(q.largest),sorted[4]);assert.equal(numeric(q.smallest),sorted[0]);
         assert.equal(markValue(q,pairText(q.smallest,q.largest)),0);
         assert.equal(markValue(q,pairText(q.largest,q.smallest)),1);
       }else if(q.id==='focus-undo10'){
         if(q.q.includes('hidden'))assert.equal((a-q.ans)/b+c,d);
         else assert.equal((q.ans-a)/b+c,d);
       }else if(q.id==='focus-middle11'){
         assert.equal(q.q.includes('ribbon')?(q.ans+b)/2:q.ans,q.q.includes('ribbon')?a:(a+b)/2);
       }else if(j){
         const t=d===undefined?b:b*60+c, target=d??c;
         assert.equal(q.unit==='minutes'?q.ans*a:q.ans*t,q.unit==='minutes'?target*t:target*a);
       }
       assert.equal(!!q.guide,q.tier==='Lighter');
       assert(q.h&&q.s&&!/undefined|NaN/.test(q.s+q.q));
     }
   }
 }
 console.log('10,500 Paper 10–13 questions passed, including 6,000 paired comparisons');
}
