const fs=require('node:fs'),assert=require('node:assert/strict');
const seed=Number(process.argv[2]||1607);let state=seed;
Math.random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
eval(fs.readFileSync('questions.js','utf8')+';('+test.toString()+')()');
function test(){
 const history=[],days={},rotation={},seen=new Set(),keys=new Set(),clock=Date.now();
 let count=0,sets=0,max=0;
 function validate(qs,n){
  sets++;count+=n;
  assert.equal(qs.length,n);assert.equal(new Set(qs.map(questionKey)).size,n);
  for(const q of qs){
   assert(q.q&&q.s&&q.h&&Number.isFinite(q.ans));
   const ok=x=>Math.abs(markValue(q,x)-q.ans)<1e-8;
   assert(ok(answerText(q.ans,q)),q.id);
   if(q.choices)assert.equal(q.choices.filter(ok).length,1,q.id);
   if(q.id==='focus-cards36'){
    const digits=q.q.match(/\d/g).map(Number);let total=0;
    for(let x=100;x<=999;x++){
      let cards=digits.slice();
      if([...String(x)].every(d=>{const i=cards.indexOf(+d);if(i<0)return false;cards.splice(i,1);return true}))total++;
    }
    assert.equal(total,q.ans);
   }
   const [a,b,c,d,e,f]=(q.q.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
   if(q.id==='focus-count37')assert.equal(q.ans,Array.from({length:b-a+1},(_,i)=>a+i).join('').split(String(c)).length-1);
   if(q.id==='focus-trip38')assert.equal(a*q.ans,b*60);
   if(q.id==='focus-prices39')assert.equal(Math.round((c*d-f*a)*100),q.ans*(b*d-e*a));
   if(q.id==='focus-team40')assert.equal(q.ans*(a+b),60*a*b);
  }
 }
 for(let i=0;i<365;i++){
   let start=Date.now();
   const qs=makeSet({rotation,seen,recent:history.slice(-12).flatMap(h=>h.results)});
   max=Math.max(max,Date.now()-start);
   assert.equal(qs.filter(q=>q.adv).length,12);validate(qs,30);
   const results=qs.map(q=>({id:q.id,t:q.t,adv:q.adv,seconds:42,score:r(0,2),answers:['17'],skipped:false,revealed:false}));
   days[i]={date:String(i),qs,results,finished:true};
   history.push({date:String(i),mode:'daily',results});
   const group=['paper','speed','mixed'][i%3];
   const more=makeDrill(group,10,keys,'mixed',{},[bank[0]],rotation);
   validate(more,10);
   history.push({date:String(i),mode:'drill',group,solutions:more,results:more.map(q=>({id:q.id,t:q.t,tier:q.tier,adv:q.adv,seconds:30,score:1,answers:['22','33']}))});
   if([29,89,179,364].includes(i)) console.log(i+1,'days',JSON.stringify({history,days,questionKeys:[...seen]}).length,'raw characters');
 }
 const sample=makeDrill('paper',5);assert.deepEqual(sample.map(q=>q.ans),[12,15,24,60,144]);
 assert.equal(markValue(sample[4],'2h 24m'),144);assert.equal(markValue(sample[3],'£0.60'),60);
 for(let group of ['speed','mixed','paper',...drills.map(b=>b.id)]){
   let s=new Set();
   for(let tier of ['mixed','harder','lighter'])for(let i=0;i<4;i++)validate(makeDrill(group,20,s,tier,{},[],rotation),20);
 }
 console.log({seed,count,sets,ms:Date.now()-clock,maxDailyMs:max});
}
