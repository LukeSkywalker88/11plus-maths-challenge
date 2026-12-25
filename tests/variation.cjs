const fs=require('node:fs'),assert=require('node:assert/strict');
eval(fs.readFileSync('questions.js','utf8')+';('+test.toString()+')()');
function test(){
 const rotation={};let tested=0;
 for(const [id] of families){
   const spec=byId.get(id);
   for(let rep=0;rep<25;rep++){
     const combinations=new Set();
     let prev;
     for(let i=0;i<12;i++){
       const light=!!(rep%2)&&id.startsWith('focus-');
       const q=varied(spec,rotation,light);
       advance(rotation,q);
       if(i%4===3){assert.equal(q.form,undefined);prev=null;continue}
       assert.equal(q.id,id);
       assert.equal(q.adv,spec.adv);
       assert.equal(!!q.guide,light);
       if(prev){assert.notEqual(prev.form,q.form);assert.notEqual(prev.scene,q.scene)}
       prev=q;
       combinations.add(q.form+'-'+q.scene);
       assert(q.q&&q.s&&q.h&&!/NaN|undefined|Infinity/.test(q.q+q.s+q.visual+q.h));
       if(q.t===7)assert(q.visual);
       const v=q.ans,f=q.form;
       const [a,b,c,d]=q.q.match(/\d+(?:\.\d+)?/g)?.map(Number)||[];
       const eq=x=>assert(Math.abs(v-x)<1e-7,id+' '+q.q+' '+v+' vs '+x);
       switch(id){
         case 'distance':eq([a*b/60,a*60/b,a*60/b][f]);break;
         case 'multiply':case 'divide':eq([a*b,a/b,b/a][f]);break;
         case 'focus-chase':eq([a+b/c,c/(b-a),(b-a)*c][f]);break;
         case 'focus-race':eq([a*b/(a-1),b-b/a,b/(a-1)][f]);break;
         case 'focus-bath':case 'v13-flow':eq([(a-b)/(c-d),(a-b)/c+d,d-(a-b)/c][f]);break;
         case 'mean':case 'focus-average':case 'missingMean':eq([(a+1)*c-a*b,(a*b+c)/(a+1),(a*b-c)/d][f]);break;
         case 'increase':case 'decrease':case 'reversePercent':case 'focus-balance':{
           const p=id==='increase'?100+a:100-a;
           eq([100*b/p,b*a/p,b*p/a][f]);break;
         }
         case 'ratioShare':eq([a*c/(a+b),b*c/(a+b),(b-a)*c/(a+b)][f]);break;
         case 'ratioDifference':eq([a*c/(b-a),b*c/(b-a),(b+a)*c/(b-a)][f]);break;
         case 'change':eq([c-a*b,(b-c)/a,a*b+c][f]);break;
         case 'multiCost':eq([a*b/100+c*d,(c-a*b/100)/d,(c-a*b/100)/d][f]);break;
         case 'v13-coins':{const high=(b-a*c)/(d-c);eq([high,a-high,d*high][f]);break}
         case 'focus-parity':eq([(b-a+1)/2,a+2*b-1,2*b][f]);break;
         case 'focus-reverse':eq([(a-b)/2,(a+b)/2,10*(a+b)/2+(a-b)/2][f]);break;
         case 'recipe':case 'unitPrice':case 'scaleRecipe':eq([c*b/a,c*a/b,(c-a)*b/a][f]);break;
         case 'fractionOf':eq([c*a/b,c*b/a,c*(b-a)/b][f]);break;
         case 'percent':eq([a*b/100,b*100/a,b*(100-a)/100][f]);break;
         case 'tickets':case 'discountCost':{const [p,x,y]=id==='tickets'?[a,b,c]:[b*.75,c,d];eq([x*p+y,(x-y)/p,y-x*p][f]);break}
         case 'v13-fractionSpend':case 'fractionReverse':eq([c*2*b/(b-1),c*(b+1)/(b-1),c*(b-1)/(b+1)][f]);break;
         case 'v13-weightedMean':eq([(a*c+b*d)/(a+b),((a+b)*c-a*d)/b,((a+b)*c-b*d)/a][f]);break;
         case 'focus-whole':case 'packing':case 'cuboid':case 'reverseVolume':{
           const [w,z,h]=q.visual.match(/width (\d+), depth (\d+), height (\d+|x)/).slice(1).map(Number);
           if(id==='packing'||id==='focus-whole'){
             const layer=Math.floor(w/a)*Math.floor(z/a);
             eq([layer*Math.floor(h/a),Math.ceil(b/layer)*a,layer*(Math.floor(h/a)-1)][f]);
           }else eq([w*z*h,a/(w*z),a*z][f]);
           break;
         }
         case 'rectangle':case 'triangleArea':{
           const dims=Array.from(q.visual.matchAll(/>(\d+) cm</g),m=>+m[1]),k=id==='rectangle'?1:2;
           eq(f===0?dims[0]*dims[1]/k:a*k/dims[0]);break;
         }
         case 'focus-equal':{
           const angle=Number(q.visual.match(/>(\d+)°</)?.[1]);eq([(180-angle)/2,180-2*angle,180-angle][f]);break;
         }
         default:assert.fail(id);
       }
       withChoices(q);
       assert.equal(q.choices.filter(x=>Math.abs(markValue(q,x)-v)<1e-8).length,1);
       tested++;
     }
     assert.equal(combinations.size,9);
   }
 }
 console.log(families.size,'skills,',tested,'scenario and inverse checks passed');
}
