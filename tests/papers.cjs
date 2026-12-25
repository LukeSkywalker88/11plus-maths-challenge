const assert=require('node:assert/strict'),fs=require('fs');
eval(fs.readFileSync('questions.js','utf8')+`
const eq=(q,value)=>assert(Math.abs(q.ans-value)<1e-8,q.id+' '+q.q+' '+value+' '+q.ans);
const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const sample=id=>build(byId.get(id));
for(let i=0;i<500;i++){
 let q=sample('connections');
 const times=[...q.visual.matchAll(/[0-9]{2}:[0-9]{2}/g)].map(x=>minutes(x[0]));
 const [walk,end]=q.q.match(/\\d+/g).map(Number);
 const deadline=minutes(q.q.match(/\\d\\d:\\d\\d/)[0]);
 let depart=Math.max(...[0,1,3,4].filter(j=>times[5+j-(j>2?1:0)]+end<=deadline).map(j=>times[j]))-walk;
 eq(q,Math.floor(depart/60)*100+depart%60);
 q=sample('spinner');
 const sectors=[...q.visual.matchAll(/>([1-6])<\\/text>/g)].map(m=>Number(m[1]));
 const target=Number(q.q.match(/total of (\\d+)/)[1]);
 let wins=0;
 for(let v of sectors)for(let d=1;d<=6;d++)if(v+d===target)wins++;
 eq(q,wins/30);
 q=sample('remaining');
 const [m,n,left]=[...q.q.matchAll(/1\\/(\\d+)|has (\\d+)/g)].map(x=>Number(x[1]||x[2]));
 let after=q.ans-q.ans/m;
 assert.equal(after-after/n,left);
 q=sample('ticketsMix');
 const [total,value,adult,child]=q.q.match(/\\d+/g).map(Number);
 assert.equal(q.ans*child+(total-q.ans)*adult,value);
 q=sample('sale');
 const [pc,discount,price]=q.q.match(/\\d+(?:\\.\\d+)?/g).map(Number);
 assert(Math.abs(q.ans*(1-pc/100)*(1-discount/100)-price)<1e-7);
 q=sample('mirror');
 const nums=q.visual.match(/A at .(\\d+), (\\d+)., mirror line y = (\\d+)/);
 eq(q,Number(nums[2])+2*(Number(nums[3])-Number(nums[2]))-Number(q.q.match(/\\d+/)[0]));
 q=sample('running');
 const totals=q.visual.match(/round: ([0-9, ]+)/)[1].split(', ').map(Number);
 eq(q,(totals[4]-totals[1])/3);
 q=sample('carry');
 let factors=q.q.match(/\\d+/g).map(Number);
 assert.equal((10*factors[0]+q.ans)*(10*factors[1]+q.ans),factors[2]);
}
console.log('4,000 independent checks on eight paper-style question types passed');
`)
