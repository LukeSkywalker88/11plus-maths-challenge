// Run with node tests/progress.cjs from the project root.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map();
const boot=()=>{
 const elements={};
 function elem(id){return elements[id]??={id,value:id==='topic'?'0':id==='type'?'multiply':undefined,insertAdjacentHTML(){},querySelectorAll(){return []},querySelector(){return null},focus(){},scrollIntoView(){},getBoundingClientRect(){return {top:1}}}}
 const env=vm.createContext({
   localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
   document:{getElementById:elem,querySelectorAll(){return []},querySelector(){return {outerHTML:''}},addEventListener(){}},
   window:{addEventListener(){}},setInterval(){},navigator:{},console,assert
 });
 const run=src=>vm.runInContext(src,env);
 run(fs.readFileSync('questions.js','utf8'));run(fs.readFileSync('app.js','utf8'));
 run(`function enterCorrect(q){
   if(q.fields){
     q.correct.split(' · ').forEach((entry,i)=>$('unknown'+i).value=entry.split(' = ')[1]);
   }else if(q.values){
     for(const name of ['largest','smallest'])$('form').oninput({target:{name,value:q[name]}});
   }else $('answer').value=answerText(q.ans,q);
 }`);
 return run;
};
const date=new Date().toLocaleDateString('en-CA');
const old={qs:[{id:'multiply',t:0,level:0,adv:false,q:'Calculate 24 × 15',ans:360,h:'Split',s:'24 × 15',unit:''}],results:[],attempt:1,seconds:23,questionSeconds:23,i:0,working:'24 × 10 = 240',finished:false};
store.set('maths-v1',JSON.stringify({days:{[date]:old},history:[],mistakes:[]}));
let run=boot();
run(`assert.equal(session.working,'24 × 10 = 240');assert.equal(session.attempt,1);assert.equal(session.seconds,23);$('answer').value='360';submit(false);assert.equal(session.results[0].score,1);$('next').onclick();assert.equal(data.history.length,1);assert.equal(data.history[0].first,0);assert.equal(data.history[0].second,1);stats();assert(view.innerHTML.includes('1/1'));openQuest('daily');assert.equal(data.history.length,1);openQuest('review');assert.equal(session.qs[0].id,'multiply');assert.notEqual(session.qs[0].q,'Calculate 24 × 15');`);
run(`openQuest('practice');$('answer').value='1/0';submit(false);assert.equal(session.attempt,0);$('answer').value='-9999';submit(false);assert.equal(session.attempt,1);`);
run=boot();
run(`openQuest('practice');assert.equal(session.attempt,1);assert.equal(session.answers[0],'-9999');$('answer').value='-9999';submit(false);assert.equal(session.results[0].score,0);$('next').onclick();for(let i=1;i<30;i++){
 let q=session.qs[i];$('answer').value=answerText(q.ans,q);
 if(i===1)submit(true);else submit(false);
 assert.equal(session.results[i].score,i===1?0:2);
 $('next').onclick();
}
assert.equal(data.history.at(-1).score,56);assert.equal(data.history.at(-1).first,28);assert.equal(session.finished,true);assert.equal(data.history.length,2);
historyMode='all';stats();assert(view.innerHTML.includes('28/31'));band='exam';stats();assert(view.innerHTML.includes('12 questions'));settings();
const z={id:'local-1',prompt:'{a} rows of {b} plus {c}',name:'My question',rule:'a × b + c',adv:true,t:10,hint:'Multiply before adding'};registerCustom(z);data.custom=[z];save();
let q=build(byId.get(z.id));let ns=q.q.match(/\\d+/g).map(Number);assert.equal(q.ans,ns[0]*ns[1]+ns[2]);`);
run=boot();run(`assert(byId.has('local-1'));assert.equal(data.history.length,2)`);
console.log('Legacy state, retry, reload, review, full scoring, history, filters and custom questions passed');
run(`
 const dailyBefore=JSON.stringify(data.days);
 data.drillSize=5;launchDrill('focus-prime');
 $('answer').value='96';submit(false);assert.equal(session.attempt,1);
`);
run=boot();
run(`
 launchDrill('focus-prime');assert.equal(session.attempt,1);
 for(let j=0;j<5;j++){
   let q=session.qs[j];$('answer').value=answerText(q.ans,q);submit(false);$('next').onclick()
 }
 assert.equal(data.history.at(-1).score,9);
 showDrillStats('focus-prime');assert(view.innerHTML.includes('4/5'));
 assert.equal(recent().length,1);assert.equal(data.days[day()].results[0].score,1);
`);
console.log('Targeted resume and separate marks passed');
run(`
 data.drillSize=10;drillMenu();assert(view.innerHTML.includes('Start weak spots'));
 launchDrill('mixed');
 assert.equal(session.qs.filter(x=>x.origin==='Daily Quest'&&x.id==='multiply').length,2);
 for(const tier of ['Lighter','Harder'])assert.equal(session.qs.filter(x=>x.tier===tier).length,4);
 const q0=session.qs[0];session.questionSeconds=65;
 enterCorrect(q0);submit(false);
 assert.equal(session.results[0].score,2);assert(paceNote(rows(session)).includes('over 60'));
 assert.equal(session.qs[3].id,q0.id);
 assert.equal(new Set(session.qs.map(questionKey)).size,10);
 $('next').onclick();submit(true);$('next').onclick();
 assert.equal(session.qs[5].id,session.qs[1].id);
 openQuest('daily');assert.equal(session.results[0].score,1);
`);
run=boot();
run(`
 launchDrill('mixed');assert.equal(session.i,2);
 for(let i=2;i<10;i++){let q=session.qs[i];enterCorrect(q);submit(false);$('next').onclick()}
 assert.equal(data.history.at(-1).score,18);
 assert.equal(dailyErrors().length,0);
 showDrillStats('mixed');band='Harder';stats();assert(view.innerHTML.includes('4 questions'));
 data.tier='harder';launchDrill('mixed');assert(session.qs.every(q=>q.tier==='Harder'&&!q.guide));
`);
console.log('Revision mix, speed, spaced retries, filters, daily recovery and reload passed');
run(`
 for(const b of [...bank,...drills]){
   const q=build(b),html=workedSolution(q);
   assert(q.h&&q.s&&html.includes(esc(answerText(q.ans,q)))&&!/undefined|NaN/.test(html),b.id);
 }
 for(const modeName of ['daily','practice','review','drill']){
   const q=build(byId.get('multiply'));
   const s={date:day(),i:0,qs:[q],results:[],seconds:0,questionSeconds:0,attempt:0,answers:[],group:modeName==='drill'?'mixed':undefined};
   mode=modeName;session=s;render();
   assert(view.innerHTML.includes('Show solution'));
   $('answer').value=String(q.ans);$('solution').onclick();
   assert.equal(s.results[0].score,0);assert(s.results[0].revealed&&!s.results[0].skipped);
   assert(view.innerHTML.includes('Solution viewed'));assert(view.innerHTML.includes('id="worked" open'));
   submit(false);assert.equal(s.results[0].score,0);
 }
 data.drillSize=5;launchDrill('focus-whole');
 $('answer').value='-100';submit(false);assert.equal(session.attempt,1);
 $('solution').onclick();assert.equal(session.results[0].score,0);
 assert.equal(session.results[0].answers.length,1);assert.equal(data.training['focus-whole']>=2,true);
`);
run=boot();
run(`
 launchDrill('focus-whole');assert.equal(session.results[0].score,0);
 assert(session.results[0].revealed);assert(view.innerHTML.includes('Solution viewed'));
 $('next').onclick();
 for(let i=1;i<5;i++){
   let q=session.qs[i];
   if(i===1){$('answer').value='-1';submit(false)}
   $('answer').value=answerText(q.ans,q);submit(false);
   assert(view.innerHTML.includes('View solution'));
   assert.equal(session.results[i].score,i===1?1:2);$('next').onclick();
 }
 assert.equal(data.history.at(-1).score,7);
 assert.equal((reviewDetails(session).match(/class="worked"/g)||[]).length,5);
 assert.equal((sessionHistory(data.history.at(-1)).match(/class="worked"/g)||[]).length,5);
`);
console.log('Solution controls, all templates, zero-mark reveal, reload, retries and saved solutions passed');
// Migrate an untouched set once. Protect all evidence of an attempt.
const blank={...old,working:'',attempt:0,i:0,results:[],draft:'',answers:[]};
store.set('maths-v1',JSON.stringify({days:{[date]:blank},practiceSession:{...blank,draft:'64'},drillSessions:{'focus-chase':{...blank,qs:Array(10).fill(old.qs[0]),tier:'harder',group:'focus-chase'}}}));
run=boot();
run(`
 assert.equal(session.qs.length,30);
 assert(session.qs.some(q=>q.form!=null));
 assert.equal(session.qs.filter(q=>q.adv).length,12);
 const original=JSON.stringify(session.qs);
 settings();openQuest('daily');assert.equal(JSON.stringify(session.qs),original);
 openQuest('practice');assert.equal(session.draft,'64');assert.equal(session.qs.length,1);
 launchDrill('focus-chase');assert.equal(session.qs.length,10);
 assert(session.qs.every(q=>q.tier==='Harder'));
 assert.deepEqual(session.qs.slice(0,3).map(q=>q.form).sort().join(''),'012');
 assert.equal(new Set(session.qs.slice(0,3).map(q=>q.scene)).size,3);
 assert.equal(data.rotation['focus-chase'].turn,10);
`);
const after=JSON.parse(store.get('maths-v1'));
run=boot();
assert.equal(run('JSON.stringify(session.qs)'),JSON.stringify(after.days[date].qs));
run("launchDrill('focus-chase');assert.equal(data.rotation['focus-chase'].turn,10)");
console.log('Untouched migration, draft protection, persisted rotation and unchanged resume passed');
run(`
 drillMenu();assert(view.innerHTML.includes('Speed &amp; graphs'));
 data.drillSize=10;launchDrill('speed');
 assert.equal(session.qs.filter(q=>q.plot).length,4);
 for(let i=0;i<10;i++){
   const q=session.qs[i];
   if(i===0||i===2){
    $('solution').onclick();assert.equal(session.results[i].score,0);
    assert(view.innerHTML.includes(i===0?'Cover what you need':'Follow the orange'));
   }else{$('answer').value=answerText(q.ans,q);submit(false)}
   $('next').onclick();
 }
 assert.equal(data.history.at(-1).score,16);
 assert(sessionHistory(data.history.at(-1)).includes('Follow the orange'));
 showDrillStats('speed');assert(view.innerHTML.includes('Choose the formula'));
`);
console.log('Speed menu, hints, solution guides, marks, history and tracking passed');
run(`
 drillMenu();assert(view.innerHTML.includes('Paper 10–13'));
 data.tier='mixed';launchDrill('p5');assert.equal(session.qs.length,7);
 for(let i=0;i<3;i++){enterCorrect(session.qs[i]);submit(false);$('next').onclick()}
 $('form').oninput({target:{name:'largest',value:'3.21'}});
 submit(false);assert.equal(session.attempt,0);
`);
run=boot();
run(`
 launchDrill('p5');assert.equal(session.i,3);assert.equal(session.pair.largest,'3.21');
 $('form').oninput({target:{name:'smallest',value:'3.21'}});submit(false);assert.equal(session.attempt,0);
 $('form').oninput({target:{name:'smallest',value:'3.2'}});submit(false);assert.equal(session.attempt,1);
 enterCorrect(session.qs[3]);submit(false);assert.equal(session.results[3].score,1);$('next').onclick();
 assert(!session.pair);$('solution').onclick();assert.equal(session.results[4].score,0);$('next').onclick();
 for(let i=5;i<7;i++){enterCorrect(session.qs[i]);submit(false);$('next').onclick()}
 const latest=data.history.at(-1);assert.equal(latest.score,11);assert.equal(latest.group,'p5');
 assert(sessionHistory(latest).includes('Largest 755 mm'));
 showDrillStats('p5');assert(view.innerHTML.includes('Compare mixed lengths'));
 launchDrill('p5');assert(session.qs.some((q,i)=>q.q!==latest.solutions[i].q));
`);
console.log('Paired answers, partial draft, retry, reveal, history and new set passed');
run(`
 drillMenu();assert(view.innerHTML.includes('Solve equations'));
 for(const id of equationIds)assert.equal(view.innerHTML.split('data-group="'+id+'"').length,2);
 data.drillSize=5;data.tier='mixed';launchDrill('focus-eqTwo');
 assert.equal(session.qs.length,5);
 enterCorrect(session.qs[0]);submit(false);assert.equal(session.results[0].score,2);
 $('next').onclick();assert(view.innerHTML.includes('b + 2c = 240'));
 $('unknown0').value='150';$('unknown1').value='';
 $('form').oninput({target:{name:'unknown0',value:'150'}});
 submit(false);assert.equal(session.attempt,0);
`);
run=boot();
run(`
 launchDrill('focus-eqTwo');assert.equal(session.i,1);assert.equal(session.unknowns[0],'150');
 assert(view.innerHTML.includes('value="150"'));
 $('unknown0').value='150';$('unknown1').value='5';submit(false);assert.equal(session.attempt,1);
 assert(!session.unknowns);enterCorrect(session.qs[1]);submit(false);assert.equal(session.results[1].score,1);
 assert(view.innerHTML.includes('b = 150 · c = 45'));$('next').onclick();
 $('solution').onclick();assert.equal(session.results[2].score,0);$('next').onclick();
 for(let i=3;i<5;i++){enterCorrect(session.qs[i]);submit(false);$('next').onclick()}
 const eqHistory=data.history.at(-1);assert.equal(eqHistory.score,7);
 assert(sessionHistory(eqHistory).includes('b = 150 · c = 45'));
 showDrillStats('focus-eqTwo');assert(view.innerHTML.includes('Level 2 · Two unknowns'));
 launchDrill('focus-eqStory');assert.equal(session.qs[1].correct,'burger (p) = 90 · salad (p) = 60');
 launchDrill('focus-eqOne');assert.equal(session.qs[1].ans,18);
`);
console.log('Equation level controls, two inputs, partial draft, marks, solutions and history passed');

run(`
 drillMenu();assert.equal(view.innerHTML.split('data-group="focus-eyes22"').length,2);
 launchDrill('focus-eqStory');assert.equal(session.qs[3].correct,'monsters = 3 · aliens = 8');
 launchDrill('focus-eyes22');assert.equal(session.qs[0].id,'focus-eyes22');
 enterCorrect(session.qs[0]);submit(false);assert.equal(session.results[0].score,2);
`);
run(`
 drillMenu();assert.equal(view.innerHTML.split('data-group="focus-facts23"').length,2);
 launchDrill('focus-facts23');assert.equal(session.qs[0].ans,25.1904);
 assert(view.innerHTML.includes('4.92 × 5.12'));
 $('answer').value='251.904';submit(false);assert.equal(session.attempt,1);
`);
run=boot();
run(`
 launchDrill('focus-facts23');assert.equal(session.attempt,1);
 $('answer').value='25.1904';submit(false);assert.equal(session.results[0].score,1);
 $('next').onclick();$('solution').onclick();assert.equal(session.results[1].score,0);
 $('next').onclick();
 for(let i=2;i<5;i++){enterCorrect(session.qs[i]);submit(false);$('next').onclick()}
 assert.equal(data.history.at(-1).score,7);
 assert(sessionHistory(data.history.at(-1)).includes('2,519.04 ÷ 5.12'));
 launchDrill('focus-facts23');assert(!session.qs[0].q.includes('251,904'));
`);
console.log('Q23 navigation, retry, reload, solution, history and new set passed');
