const fs=require('node:fs'),assert=require('node:assert/strict');
eval(fs.readFileSync('questions.js','utf8')+';('+checks.toString()+')()');
function checks(){
 assert.equal(readProduct('2^5 x 3'),96);
 assert.equal(readProduct('3 × 2 * 2 x 2 x 2 x 2'),96);
 assert.notEqual(readProduct('32 x 3'),96);
 assert.notEqual(readProduct('96'),96);
 for(const tier of ["lighter","harder"])for(const b of drills){const qs=makeDrill(b.id,20,new Set(),tier);assert(qs.every(q=>q.tier.toLowerCase()===tier&&!!q.guide===(tier==="lighter")));assert.equal(new Set(qs.map(questionKey)).size,20)}
 for(const b of [...drills,{id:'mixed'}]){
   const seen=new Set();
   for(let n of [5,10,15,20])for(let i=0;i<5;i++){
     let qs=makeDrill(b.id,n,seen,'mixed',{},[],null);
     assert.equal(qs.length,n);assert.equal(new Set(qs.map(questionKey)).size,n);
     for(const q of qs){
       assert(b.id==='mixed'||b.id===q.id||(b.id==='focus-eqStory'&&q.id==='focus-eyes22'&&qs.indexOf(q)%5===3));
       assert.equal(markValue(q,answerText(q.ans,q)),q.ans);
       if(q.choices)assert.equal(q.choices.filter(v=>markValue(q,v)===q.ans).length,1);
       if(q.t===7)assert(q.visual);
       assert(!/NaN|undefined/.test(q.s+q.q+q.visual));
       const numbers=q.q.match(/\d+/g)?.map(Number)||[];
       let [a,c,d,e]=numbers,v=q.ans;
       switch(q.id.slice(6)){
         case 'fare':{
           const [p,s,t]=[c,e,numbers[4]];
           let best=Infinity;
           for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)if(i*7+j*5>=t)best=Math.min(best,i*p+j*s);
           assert.equal(v,best);break;
         }
         case 'chase':assert.equal((v-c)*d,a);break;
         case 'average':assert.equal((a*c+v)/(a+1),d);break;
         case 'merge':if(q.tier==='Harder')assert.equal(a*a-v*v,d);else assert.equal(v,a*a-c*c);break;
         case 'whole':{
           const dims=q.visual.match(/width (\d+), depth (\d+), height (\d+)/).slice(1).map(Number);
           assert.equal(v,dims.reduce((m,n)=>m*((n-n%a)/a),1));break;
         }
         case 'coverage':{
           let max=0;for(let i=0;i<v;i++){assert(max<c);max+=Math.max(...[1,2,5,10,20,50].filter(z=>z<=max+1))}assert(max>=c);break;
         }
         case 'equal':assert.equal(v*2+Number(q.visual.match(/>(\d+)°/)[1]),180);break;
         case 'sides':assert.equal(q.tier==='Lighter'?v*c:v*(c/2-v),a);break;
         case 'bath':{
           let [cap,start]=[...q.visual.matchAll(/>(\d+) L/g)].map(m=>Number(m[1]));assert.equal((a-c)*v+start,cap);break;
         }
         case 'places':assert.equal(v,Math.round(Number(q.q.match(/[\d]+(?:\.\d+)?/)[0])*1000));break;
         case 'clock':{const gap=Math.abs(30*a-5.5*c);assert.equal(v,Math.min(gap,360-gap));break}
         case 'remainders':assert.equal(v,seq(900,i=>10+i).find(x=>numbers.slice(2).every(y=>x%y===c)));break;
         case 'scaleFact':{
           const [l,op,b]=q.q.split('calculate ')[1].slice(0,-1).split(' ');
           assert(Math.abs((op==='×'?l*b:l/b)-v)<1e-7);break;
         }
         case 'prime':assert.equal(primeList(v).reduce((a,b)=>a*b),a);break;
         case 'parity':assert.equal(Math.abs(seq(c-a+1,i=>a+i).reduce((s,t)=>s+(t%2?t:-t),0)),v);break;
         case 'digits':assert.equal(seq(c-a+1,i=>a+i).join('').split(String(d)).length-1,v);break;
         case 'reverse':{let rev=Number(String(v).split('').reverse().join(''));assert.equal(v+rev,a);assert.equal(Math.abs(v-rev),c);break}
         case 'machines':assert.equal(v*a-c,v/d+e);break;
         case 'balance':assert.equal((v+c)*a,v*100);break;
         case 'race':assert.equal(q.q.includes('does Lea ')?(v-c)*a:v*a,q.q.includes('does Lea ')?v:v+c);break;
         case 'ways':{
           function ways(n,coins){if(!coins.length)return +(n===0);let count=0;for(let i=n;i>=0;i-=coins[0])count+=ways(i,coins.slice(1));return count}
           assert.equal(v,ways(a,numbers.slice(1)));break;
         }
         case 'limit':{
           if(c===1)c=100;
           let max=0;
           for(let i=0;i*c<=a;i++)for(let j=0;i*c+j*d<=a;j++){
             let amounts=new Set([0]);
             for(let coin of [...Array(i).fill(c),...Array(j).fill(d)])for(let n of [...amounts])amounts.add(n+coin);
             if(!amounts.has(e))max=Math.max(max,i*c+j*d);
           }
           assert.equal(v,max);break;
         }
         case 'rect':assert.equal(v,Math.min(...seq(a,i=>i+1).filter(k=>a%k===0).map(k=>2*c*(k+a/k))));break;
         case 'planP':case 'planA':{
           let [top,drop,step,right,inner,foot]=Array.from(q.visual.matchAll(/>(\d+) m</g),x=>Number(x[1]));
           const width=top+step,height=drop+inner+right;
           assert.equal(v,q.id.endsWith('A')?width*height-drop*step-inner*(width-foot):top+drop+step+right+width-foot+inner+foot+height);break;
         }
         case 'squares':{
           let [w,h]=q.visual.match(/(\d+) columns, (\d+) rows/).slice(1).map(Number);
           assert.equal(v,5+seq(w,x=>seq(h,y=>Math.min(w-x,h-y)).reduce((a,b)=>a+b)).reduce((a,b)=>a+b));break;
         }
       }
     }
   }
 }
 console.log('Targeted questions passed');
}
