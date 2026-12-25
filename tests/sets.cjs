const assert=require('node:assert/strict'),fs=require('fs');
eval(fs.readFileSync('questions.js','utf8')+`
function check(q){
 assert(q.q&&q.h&&q.s&&!/NaN|undefined/.test(q.q+q.visual+q.s),q.id)
 if(q.t===7)assert(q.visual,q.id)
 let a=answerText(q.ans,q);
 assert(Math.abs(markValue(q,a)-q.ans)<1e-8,q.q+' '+a+' '+q.ans)
 if(q.choices){
 assert.equal(q.choices.length,5)
 assert.equal(new Set(q.choices).size,5)
 assert.equal(q.choices.filter(x=>Math.abs(markValue(q,x)-q.ans)<1e-8).length,1,q.q)
 }
}
for(let b of bank)for(let i=0;i<250;i++)check(b.id==='connections'?build(b):withChoices(build(b)));
let total=0;
for(let count of [6,9,12,15,18]){
 let rotation={},seen=new Set(),recent=[],ids=new Set();
 for(let i=0;i<135;i++){
  let qs=makeSet({count,seen,recent,rotation});
  assert.equal(qs.length,30);assert.equal(qs.filter(q=>q.adv).length,count);
  assert.equal(qs.filter(q=>q.choices).length,12);
  assert.equal(new Set(qs.map(questionKey)).size,30);
  assert.equal(new Set(qs.map(q=>q.id)).size,30);
  for(let tag of ['area','volume'])assert(qs.some(q=>byId.get(q.id).tag===tag));
  for(let t of [1,2,7])assert(qs.some(q=>q.t===t))
  for(let q of qs){check(q);ids.add(q.id)}
  recent=recent.concat(qs.map(q=>({...q,score:r(0,2)}))).slice(-210);
  total+=30;
 }
 console.log(count,seen.size,ids.size,bank.filter(b=>!ids.has(b.id)).map(b=>b.id))
}
console.log('Tested',total,bank.length)
`)
