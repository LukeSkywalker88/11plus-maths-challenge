// Run with node tests/equations.cjs from the project root.
const fs=require('node:fs'),assert=require('node:assert/strict');
eval(fs.readFileSync('questions.js','utf8')+';('+verify.toString()+')()');
function verify(){
 let count=0,systems=0,stories=0;
 const answers=q=>q.fields?q.correct.split(' · ').map(v=>Number(v.split(' = ')[1])):[q.ans];
 // Evaluate only the generated linear expressions, after replacing their variables.
 function difference(line,x,y){
   const expr=line.replace(/(\d)(?=[xybc(])/g,'$1*').replace(/[xb]/g,String(x)).replace(/[yc]/g,String(y)).replaceAll('−','-').replaceAll('÷','/');
   assert.match(expr,/^[0-9()+* =/-]+$/);
   const [left,right]=expr.split('=').map(part=>Function('return ('+part+')')());
   return left-right;
 }
 function check(q){
   const [x,y]=answers(q);
   assert(Number.isInteger(x)&&x>0);
   if(q.fields){
     assert(Number.isInteger(y)&&y>0);
     assert.equal(markValue(q,equationPair(...q.fields,x,y+1)),0);
     assert.equal(markValue(q,equationPair(...q.fields,x+1,y)),0);
   }
   assert.equal(markValue(q,answerText(q.ans,q)),q.ans);
   assert(!q.choices&&q.s&&q.h&&!/NaN|undefined|Infinity/.test(q.q+q.s+q.h));
   assert.equal(!!q.guide,q.tier==='Lighter');
   if(q.eqLevel<3){
     const lines=q.q.split('\n').slice(1);
     assert.equal(lines.length,q.eqLevel);
     const coefficients=lines.map(line=>{
       assert(Math.abs(difference(line,x,y))<1e-8,line);
       const c=difference(line,0,0);
       return [difference(line,1,0)-c,difference(line,0,1)-c];
     });
     const [[a,b],second]=coefficients;
     if(second){systems++;assert.notEqual(a*second[1]-b*second[0],0)}
     else assert.notEqual(a,0);
   }else{
     stories++;
     const [a,b,c,d,e,f]=(q.q.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
     switch(q.eqForm){
      case 0:assert.equal(x+y,a);assert.equal(x,b+(c??1)*y);break;
      case 1:{
       const factor=q.q.includes('£')?100:1;
       assert.equal(a*x+b*y,Math.round(c*factor));assert.equal(d*x+e*y,Math.round(f*factor));
       assert.notEqual(a*e,b*d);break;
      }
      case 2:assert.equal(a,x+y);assert.equal(b,c*x+d*y);assert.notEqual(c,d);break;
      case 3:assert.equal(x-y,a);assert.equal(c??b,x+y+(c?2*b:0));break;
      case 4:if(q.fields){assert.equal(a+b*x,y);assert.equal(y+c*x,d)}else assert.equal(a*x+b,c);break;
      default:assert.fail('Unknown word problem');
     }
   }
   count++;
 }
 for(const id of equationIds){
   for(const tier of ['mixed','lighter','harder']){
     const seen=new Set(),rotation={};
     for(let n of [5,10,15,20])for(let i=0;i<40;i++){
       const qs=makeDrill(id,n,seen,tier,{},[],rotation);
       assert.equal(new Set(qs.map(questionKey)).size,n);
       assert.equal(new Set(qs.slice(0,5).map(q=>q.eqForm)).size,5);
       qs.forEach(check);
     }
   }
 }
 assert.deepEqual(equationIds.map(id=>answers(makeDrill(id,5)[1])),[[18],[150,45],[90,60]]);
 console.log({count,systems,stories});
}
