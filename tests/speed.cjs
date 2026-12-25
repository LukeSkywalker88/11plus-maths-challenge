const fs=require('node:fs'),assert=require('node:assert/strict');
eval(fs.readFileSync('questions.js','utf8')+';('+test.toString()+')()');
function test(){
 let rotation={},count=0,graphs=0;
 const ids=new Set();
 for(const tier of ['lighter','mixed','harder'])for(const n of [5,10,15,20])for(let i=0;i<25;i++){
  const qs=makeDrill('speed',n,new Set(),tier,{},[],rotation);
  assert.equal(qs.filter(q=>q.plot).length,n*2/5);
  assert.equal(new Set(qs.map(questionKey)).size,n);
  const formulas=qs.filter(q=>q.id==='focus-speedRule');
  assert.equal(formulas.length,n/5);
  assert.equal(new Set(formulas.slice(0,3).map(q=>q.s.split(' = ')[0])).size,Math.min(3,n/5));
  for(const q of qs){
   count++;ids.add(q.id);
   assert.equal(!!q.guide,q.tier==='Lighter');
   assert.equal(markValue(q,answerText(q.ans,q)),q.ans);
   if(q.choices)assert.equal(q.choices.filter(c=>markValue(q,c)===q.ans).length,1);
   if(!q.plot)continue;
   graphs++;
   const {points,section,dx,dy,time}=q.plot;
   for(const [x,y] of points.concat(section)){
     assert(x>=0&&x<=5*dx&&y>=0&&y<=5*dy+1e-8);
     for(const value of [5*x/dx,5*y/dy])assert(Math.abs(value-Math.round(value))<1e-7);
   }
   assert(!/NaN|undefined|Infinity/.test(plotSVG(q.plot)));
   assert(plotSVG(q.plot,true).includes('#b84905'));
   const [a,b]=section;
   const slopes=points.slice(1).map(([x,y],j)=>Math.abs((y-points[j][1])/(x-points[j][0])));
   let result;
   switch(q.id){
   case 'focus-graphBack':result=points[0][1]/(points.at(-1)[0]-points.at(-2)[0]);break;
   case 'focus-readAxes':result=q.unit==='seconds'?a[1]*dx/dy:a[0]*dy/dx;break;
   case 'focus-graphSpeed':result=Math.round(slopes[0]*(time==='min'?60:1)*100)/100;break;
   case 'focus-graphLegs':result=q.q.includes('fastest')?Math.max(...slopes):Math.min(...slopes);break;
   case 'focus-graphStops':result=q.unit==='seconds'?points[2][0]-points[1][0]:2*points[1][1]/(q.unit==='m'?1:points[3][0]);break;
   case 'focus-patrol':result=slopes[0]*1000/60;break;
   default:assert.fail(q.id);
   }
   assert(Math.abs(q.ans-result)<1e-7,JSON.stringify(q));
  }
 }
 console.log(count,'speed questions,',graphs,'graph checks,',ids.size,'skills passed');
}
