const fs=require('node:fs'),assert=require('node:assert/strict');
eval(fs.readFileSync('questions.js','utf8')+';('+verify.toString()+')()');
function verify(){
 const sample=makeDrill('focus-facts23',5);
 assert.deepEqual(sample.slice(0,4).map(q=>q.ans),[25.1904,492,492,5.12]);
 assert.deepEqual(sample.slice(0,4).map(q=>q.q.split('\n')[1]),['4.92 × 5.12','251,904 ÷ 512','2,519.04 ÷ 5.12','2,519.04 ÷ 492']);
 let count=0;
 for(const tier of ['mixed','lighter','harder']){
   const rotation={},seen=new Set();
   for(let i=0;i<200;i++){
     const qs=makeDrill('focus-facts23',5*(i%4+1),seen,tier,{},[],rotation);
     assert.equal(new Set(qs.map(questionKey)).size,qs.length);
     for(const [j,q] of qs.entries()){
       const [fact,task]=q.q.replaceAll(',','').split('\n');
       const [a,b,p]=fact.match(/\d+/g).map(Number);
       assert.equal(a*b,p);
       if(j%5<4)assert.equal(q.q.split('\n')[0],qs[j-j%5].q.split('\n')[0]);
       const [x,y]=task.match(/\d+(?:\.\d+)?/g).map(Number);
       assert.equal(q.factPart,j%5);
       assert.equal(!!q.guide,q.tier==='Lighter');
       assert(q.h&&q.s&&!q.choices);
       const expected=task.includes('÷')?x/y:task.includes('?')?y/x:x*y;
       assert(Math.abs(expected-q.ans)<1e-7,q.q);
       assert.equal(markValue(q,answerText(q.ans,q)),q.ans);
       count++;
     }
   }
 }
 console.log(count,'Q23 generated calculations verified');
}
