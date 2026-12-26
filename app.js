'use strict';
const $=id=>document.getElementById(id), view=$('screen'),key='maths-v1';
const day=()=>new Date().toLocaleDateString('en-CA');
const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 drill:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 11v2',
 daily:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
 practice:'M14 2 4 14h7l-1 8 10-12h-7z',
 review:'M3 12a9 9 0 1 0 3-6L3 9m0-6v6h6m3-2v5l3 2',
 stats:'M4 20v-7h3v7zM11 20V4h3v16zM18 20V9h3v11z',
 settings:'M4 7h5m6 0h5M4 17h9m6 0h1M15 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M19 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 timer:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 1h4m-2 8v4l3 2',
 star:'M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
};
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[id]+'"/></svg>';
for(let id of ['daily','practice','review','drill','stats','settings'])$(id).insertAdjacentHTML('afterbegin',icon(id));
const fox=document.querySelector('.brand svg').outerHTML;
const landscape=`<svg viewBox="0 0 560 155" aria-hidden="true">
<defs><linearGradient id="sky"><stop stop-color="#125b4e"/><stop offset="1" stop-color="#8edbb1"/></linearGradient><linearGradient id="veil"><stop stop-color="#125b4e"/><stop offset=".65" stop-color="#125b4e" stop-opacity="0"/></linearGradient><g id="fir"><path fill="#124f49" d="M-3 0v-20h6V0Z"/><path fill="#146251" d="M0-91l-18 36h8l-17 27h10l-16 19h66L17-28h10L10-55h8Z"/><path fill="#227c5e" d="M0-91V-9h-33l16-19h-10l17-27h-8Z"/></g></defs>
<path fill="url(#sky)" d="M0 0H560V155H0Z"/><circle fill="#fff1a9" cx="405" cy="58" r="38"/>
<path d="M140 103L266 29l47 37 29-24 77 59 80-73 61 42v85H140Z" fill="#57ac8c"/>
<path d="M215 64l51-35 41 33-33-11-9 6-13-7Zm247-2 37-34 32 22-27-5-8 8-7-5Z" fill="#ceebcf"/>
<path fill="#358974" d="M0 126Q167 37 339 93T560 64V155H0Z"/>
<path fill="#7bc969" d="M64 155Q238 94 353 85Q460 65 560 109V155Z"/>
<path fill="#4eaa69" d="M0 135Q154 72 314 119T560 106V155H0Z"/>
<path fill="#ffe3a0" d="M246 155Q225 129 347 119T364 85Q511 112 360 127T311 155Z"/>
<path stroke="#594034" stroke-width="4" d="M364 86V26"/><path fill="#ff844a" d="M366 26l49 13-49 15Z"/>
<use href="#fir" transform="translate(171 142) scale(.85)"/><use href="#fir" transform="translate(222 123) scale(.54)"/><use href="#fir" transform="translate(473 108) scale(.42)"/><use href="#fir" transform="translate(531 151) scale(1.38)"/><use href="#fir" transform="translate(480 162) scale(.92)"/>
<path fill="#104f45" d="M425 155Q513 120 560 126V155ZM46 155V87Q194 103 237 155Z"/>
<path fill="url(#veil)" d="M0 0H450V155H0Z"/>
<path fill="#fff2a4" d="M208 22l3 8 7 3-7 3-3 8-3-8-7-3 7-3Zm236-1 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/></svg>`;
let data,session=null,mode='',clockStart=null,broken=false,watchHidden=false,historyMode='daily',windowSize=7,band='all',promptEvent;
function warn(msg){$('warning').hidden=false;$('warning').textContent=msg}
try{
 data=JSON.parse(localStorage.getItem(key))||{};
 watchHidden=localStorage.getItem('maths-watch-hidden')==='1';
 if(typeof data!=='object'||Array.isArray(data))throw Error('Invalid save');
}catch{broken=true;data={};warn('The saved progress could not be read. It will not be overwritten. This session is temporary.')}
data.days??={}; data.history??=[]; data.mistakes??=[];data.config??={count:12,adaptive:true};
for(let spec of data.custom||[])if(!spec.disabled)registerCustom(spec);
const rows=s=>(s?.results||[]).filter(Boolean);
const score=x=>x.revealed?'Solution viewed':x.score===2?'First try':x.score===1?'Second try':x.skipped?'Skipped':'Missed';
const skill=x=>byId.get(x.id)?.name||x.skill||topics[x.t]||'Earlier question';
const pct=n=>n==null?'—':n+'%';
const bandName=a=>a?'11+':'Year 5–6';
// Keep active answers synchronous. Only reference an immutable batch after its
// IndexedDB transaction has committed. A failed write leaves the last save intact.
const archivedDates=new Set(), archiveRefs=[];
let archivedCount=0,archiving=false,archiveBlocked=false,dbPromise;
function archiveDB(){
 return dbPromise??=new Promise((resolve,reject)=>{
   const req=indexedDB.open('maths-quest-local',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('completed',{autoIncrement:true});
   req.onsuccess=()=>resolve(req.result);
   req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Local archive unavailable'));
 });
}
async function batchIO(value,id){
 const db=await archiveDB();
 return new Promise((resolve,reject)=>{
   const tx=db.transaction('completed',value?'readwrite':'readonly');
   const store=tx.objectStore('completed'),req=value?store.add(value):store.get(id);
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error||Error('Archive transaction failed'));
 });
}
function snapshot(){
 if(!archiveRefs.length)return data;
 const days=Object.fromEntries(Object.entries(data.days).filter(([date])=>!archivedDates.has(date)));
 return {...data,archiveRefs,days,history:data.history.slice(archivedCount)};
}
async function archiveCompleted(){
 if(archiving||archiveBlocked||broken||typeof indexedDB==='undefined')return;
 archiving=true;
 try{
   while(data.history.length-archivedCount>=32){
     const history=data.history.slice(archivedCount,archivedCount+30);
     const days={};
     for(const h of history)if(h.mode==='daily'&&data.days[h.date]?.finished&&!archivedDates.has(h.date))days[h.date]=data.days[h.date];
     const id=await batchIO({history,days});
     archiveRefs.push(id);archivedCount+=history.length;
     for(const date of Object.keys(days))archivedDates.add(date);
   }
   save();
 }catch{
   archiveBlocked=true;
   warn('Local archive unavailable. Export progress in Parent settings to keep a backup.');
 }finally{archiving=false}
}
function save(){
 if(broken)return;
 const batch=data.history.length-archivedCount>=32&&typeof indexedDB!=='undefined'&&!archiveBlocked;
 try{localStorage.setItem(key,JSON.stringify(snapshot()))}
 catch{warn('Saving failed. Export your progress in Parent settings before leaving.')}
 if(batch&&!archiving)void archiveCompleted();
}
async function restoreArchive(){
 const refs=data.archiveRefs;
 if(!refs?.length){openQuest('daily');return}
 broken=true;
 view.innerHTML='<p>Loading saved practice…</p>';
 const buttons=document.querySelectorAll('header button');
 for(const b of buttons)b.disabled=true;
 try{
   const batches=await Promise.all(refs.map(id=>batchIO(null,id)));
   const past=batches.flatMap(b=>b.history);
   if(past.length!==refs.length*30)throw Error('Incomplete archive');
   const days=Object.assign({},...batches.map(b=>b.days));
   for(const d of Object.keys(days))archivedDates.add(d);
   archiveRefs.push(...refs);archivedCount=past.length;
   data.history=past.concat(data.history);data.days={...days,...data.days};
   delete data.archiveRefs;broken=false;
 }catch{
   warn('Saved practice could not be loaded. Your previous save will not be overwritten. Close other app windows and try again.');
   view.innerHTML='<button id="reloadApp">Try again</button>';
   $('reloadApp').onclick=()=>location.reload();return;
 }
 for(const b of buttons)b.disabled=false;
 openQuest('daily');
}
function banner(id,title,items){
 for(let btn of document.querySelectorAll('header button')){
   btn.classList.toggle('active',btn.id===id);
   if(btn.id===id)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');
 }
 $('hero').innerHTML='<div class="banner">'+landscape+'<h1>'+esc(title)+'</h1><div class="meta">'+items.map(([i,t])=>'<span>'+icon(i)+esc(t)+'</span>').join('')+'</div></div>';
}
const rotation=data.rotation??={};
const previewRotation={};
function untouched(s){
 return s&&!s.generator&&!s.finished&&!s.i&&!s.attempt&&!s.draft&&!s.working&&!s.answers?.length&&!rows(s).length;
}
function recent(){return data.history.filter(x=>x.mode==='daily').slice(-7).flatMap(rows)}
function create(review=false){
 const seen=new Set(data.questionKeys||[]);
 for(const s of [...Object.values(data.days),data.practiceSession,data.reviewSession])for(const q of s?.qs||[])seen.add(questionKey(q));
 let todo=null;
 if(review){
   const pool=new Map();
   for(let m of data.mistakes.slice().reverse()){
     const k=m.id||m.t+'-'+m.adv;
     if(!pool.has(k))pool.set(k,m);
   }
   todo=Array.from(pool.values());
 }
 const qs=makeSet({...data.config,seen,recent:recent(),review:todo,rotation});
 if(!qs.length)return null;
 data.questionKeys=[...seen];
 return {generator:16,date:day(),qs,i:0,results:[],attempt:0,seconds:0,finished:false,questionSeconds:0,answers:[]};
}
function elapsed(){return clockStart===null?0:Math.max(0,Math.floor((Date.now()-clockStart)/1000))}
function startClock(){if(session&&!session.finished&&!session.results[session.i]&&!document.hidden&&clockStart===null)clockStart=Date.now()}
function checkpoint(stop=true){
 if(clockStart!==null&&session){
  const n=elapsed();session.seconds+=n;session.questionSeconds=(session.questionSeconds||0)+n;
  clockStart=stop?null:clockStart+n*1000;save();
 }
}
function tick(){
 if(!$('watch')||!session)return;
 $('watch').innerHTML=icon('timer')+(watchHidden?'Show timer':mode==='drill'?'This question · '+fmt((session.questionSeconds||0)+elapsed()):fmt(session.seconds+elapsed()));
 $('watch').title=watchHidden?'Show elapsed time':'Hide elapsed time';
 if($('pace'))$('pace').textContent=watchHidden?'Timer hidden':fmt(session.seconds+elapsed())+' / '+session.qs.length+':00';
}
setInterval(tick,500);setInterval(()=>checkpoint(false),10000);
document.addEventListener('visibilitychange',()=>document.hidden?checkpoint():startClock());
window.addEventListener('pagehide',()=>checkpoint());window.addEventListener('pageshow',startClock);
function openQuest(id,date=day()){
 checkpoint();mode=id;
 let target=id==='daily'?data.days:data,k=id==='daily'?date:id+'Session';
 if(!target[k]||(id!=='daily'&&target[k].finished)||(date===day()&&id!=='review'&&untouched(target[k]))){
   let s=create(id==='review');
   if(!s){session=null;banner('review','Review',[['star','Every mistake is a chance to learn']]);view.innerHTML='<div class="card stack"><h2>All caught up!</h2><p>Questions you miss or solve on your second try will appear here as fresh challenges.</p><button class="primary" id="go">Daily Quest</button></div>';$('go').onclick=()=>openQuest('daily');return}
   target[k]=s;
 }
 session=target[k];session.date??=date;session.answers??=[];save();render();
}
function figure(q){
 if(q.plot)return '<figure class="journey">'+plotSVG(q.plot)+'</figure>';
 if(!q.visual){
  const m=q.q.match(/cuboid\s+(\d+)\s*×\s*(\d+)\s*×\s*(\d+)\s*cm/i);
  if(!m)return '';
  q={...q,visual:cuboid(m[1],m[2],m[3])};
 }
 return '<figure>'+q.visual+(q.t===7&&!q.visual.includes('<small>')&&!['reflex','mirror'].includes(q.id)?'<small>Diagram not to scale</small>':'')+'</figure>';
}
function workedSolution(q){
 const unit=q.unit&&q.unit!=='£'?(q.unit==='°'?'':' ')+q.unit:'';
 const steps=[q.h,...(q.s||'').split('\n')].filter(Boolean).map(esc);
 const triangle=['focus-speedRule','focus-speedUnits','focus-unitSwap'].includes(q.id)?
 '<figure class="formula">'+fig('Distance on top. Speed and time below.',line('M180 9L44 148H316Z','#d9f5e9')+line('M102 89H258M180 89V96M180 116V148')+labelAt(180,74,'Distance')+labelAt(129,128,'Speed')+labelAt(231,128,'Time')+labelAt(180,111,'×'),158)+'<small>Cover what you need. Side by side means multiply. Top over bottom means divide.</small></figure>':'';
 return '<div class="worked"><h3>Solution</h3>'+triangle+(q.plot?'<figure class="journey">'+plotSVG(q.plot,true)+'<small>Follow the orange marks to the axes.</small></figure>':'')+'<ol>'+steps.map(t=>'<li>'+t+'</li>').join('')+'</ol><p>Answer <strong>'+esc(answerText(q.ans,q)+unit)+'</strong></p></div>';
}
function feedback(q,x){
 const title=x.revealed?'Solution viewed':x.skipped?'Skipped':['Keep practising','Good recovery!','Spot on!'][x.score];
 return '<div class="feedback '+(x.score?'good':'')+'"><b>'+title+' · '+x.score+'/2</b></div>';
}
function solutionControl(q,x){
 if(!x)return '<div class="reveal"><button id="solution" type="button" aria-describedby="cost">'+icon('book')+'Show solution</button><small id="cost">Ends this question for 0 marks</small></div>';
 return '<details id="worked" '+(x.score===0?'open':'')+'><summary>View solution</summary>'+workedSolution(q)+'</details>';
}
function sidebar(s,q,x){
 const a=report(rows(s)),n=s.qs.length;
 let text=x?['Try this skill again in Revision.','You worked it out. Great persistence!','Nice work! Can you explain your method?'][x.score]:s.attempt?'Take another look at the hint. You’ve got this!':q.adv?'Which information do you need first?':'One step at a time. You’ve got this!';
 return '<aside class="stack"><div class="card side"><div class="row"><h3>Quest progress</h3><b>'+a.n+' / '+n+'</b></div><div class="track"><i style="width:'+a.n/n*100+'%"></i></div><div class="row muted"><span>'+a.score+' / '+2*n+' marks</span><span id="pace"></span></div><div class="dots">'+s.qs.map((_,i)=>'<span class="dot '+(s.results[i]?'s'+s.results[i].score:i===s.i?'now':'')+'" aria-label="Question '+(i+1)+', '+(s.results[i]?score(s.results[i]):i===s.i?'current':'remaining')+'">'+(i+1)+'</span>').join('')+'</div>'+legend()+'</div><div class="fox">'+fox+'<div><b>Professor Fox</b><p>'+text+'</p></div></div></aside>';
}
function pairInputs(q,s,x){
 return ['Largest','Smallest'].map(key=>{
   const name=key.toLowerCase();
   const buttons=q.values.map(v=>{
     const chosen=s.pair?.[name]===v;
     const right=x&&v===q[name];
     return '<label class="option"><input type="radio" required name="'+name+'" value="'+esc(v)+'" '+(chosen?'checked ':'')+(x?'disabled':'')+'><span class="'+(right?'right':'')+'">'+esc(v)+(right?' ✓':'')+'</span></label>';
   }).join('');
   return '<fieldset class="extreme"><legend>'+key+'</legend><div class="options">'+buttons+'</div></fieldset>';
 }).join('');
}
function equationInputs(q,s,x){
 return '<div class="eqInputs">'+q.fields.map((field,i)=>
  '<label>'+esc(field)+'<input name="unknown'+i+'" id="unknown'+i+'" inputmode="numeric" required autocomplete="off" maxlength="9" placeholder="?" value="'+esc(s.unknowns?.[i])+'" '+(x?'disabled':'')+'></label>'
 ).join('')+'</div>';
}
function equationPrompt(q){
 if(q.id!=='focus-facts23'&&(!q.eqLevel||q.eqLevel===3))return esc(q.q);
 const [ask,...lines]=q.q.split('\n');
 return esc(ask)+'<span class="eqBoard">'+lines.map(line=>'<span>'+esc(line)+'</span>').join('')+'</span>';
}
function render(){
 const s=session,n=s.qs.length,q=s.qs[s.i],x=s.results[s.i];
 if(s.finished||!q){finish();return}
 banner(mode,mode==='daily'?(s.date===day()?'Janice’s daily quest':'Quest · '+s.date):mode==='drill'?groupName(s.group):mode==='practice'?'Practice quest':'Review quest',[['book',n+(n===1?' question':' questions')],['timer',n+' min target'],['star',mode==='drill'?'Revision':s.qs.filter(z=>z.adv).length+' at 11+']]);
 const choices=q.choices?.map((v,i)=>'<label class="option"><input type="radio" name="choice" value="'+esc(v)+'" '+(v===s.draft?'checked ':'')+(x||s.answers.includes(v)?'disabled ':'')+'required><span class="'+(x&&Math.abs(markValue(q,v)-q.ans)<1e-8?'right':'')+'"><b>'+('ABCDE'[i])+'</b>'+esc(v)+'</span></label>').join('');
 const label=q.unit?' ('+esc(q.unit)+')':'';
 view.innerHTML=`<div class="grid"><section class="card question">
 <div class="row"><span class="caption">Question ${s.i+1} of ${n}</span><button id="watch" aria-label="Show or hide timer"></button></div>
 <div class="badges"><span class="tag">${topics[q.t]}</span><span class="tag ${q.adv?'exam':''}">${q.tier||bandName(q.adv)}${q.origin?' · Daily Quest':''}</span></div>
 <h2 class="prompt" id="prompt" tabindex="-1">${equationPrompt(q)}</h2>${figure(q)}${q.guide?`<div class="feedback"><b>First step</b> · ${esc(q.guide)}</div>`:''}
 <form id="form">
 ${q.fields?equationInputs(q,s,x):q.values?pairInputs(q,s,x):choices?'<fieldset><legend>Choose one answer'+label+'</legend><div class="options">'+choices+'</div></fieldset>':'<label for="answer">Your answer'+label+'</label><input id="answer" required autocomplete="off" maxlength="50" placeholder="'+(q.id==='focus-prime'?'Enter prime factors, e.g. 2 x 3':'Enter a number or fraction')+'"  value="'+esc(s.draft)+'" '+(x?'disabled':'')+'>'}
 ${s.answers.length?'<p class="muted">Your attempts: '+s.answers.map(esc).join(' · ')+'</p>':''}
 <details ${s.working&&!x?'open':''}><summary>Working space</summary><textarea id="working" rows="3" maxlength="1500" placeholder="Try your calculations here">${esc(s.working)}</textarea></details>
 <div role="status" id="feedback">${x?feedback(q,x):s.attempt?'<div class="feedback"><b>One more try · 1 mark</b><p>'+esc(q.h)+'</p></div>':'<span class="muted">First attempt · 2 marks available</span>'}</div>
 <div class="actions">${x?'<button type="button" class="primary" id="next">'+(s.i===n-1?'See results':'Next question')+'</button>':'<button class="primary" id="check">Check answer</button><button type="button" id="skip">Skip</button>'}</div>
 ${solutionControl(q,x)}
 </form></section>${sidebar(s,q,x)}</div>`;
 $('watch').onclick=()=>{watchHidden=!watchHidden;try{localStorage.setItem('maths-watch-hidden',watchHidden?'1':'0')}catch{}tick()};
 $('working').oninput=e=>{s.working=e.target.value;save()};
 $('form').oninput=e=>{
   if(q.fields&&['unknown0','unknown1'].includes(e.target.name)){
     (s.unknowns??=[])[Number(e.target.name.slice(-1))]=e.target.value;save();return;
   }
   if(q.values&&['largest','smallest'].includes(e.target.name)){
     (s.pair??={})[e.target.name]=e.target.value;save();return;
   }
   if(e.target.id==='answer'||e.target.name==='choice'){s.draft=e.target.value;save()}};
 $('form').onsubmit=e=>{e.preventDefault();submit(false)};
 if(x){
   if(x.revealed)$('worked').scrollIntoView({block:'nearest'});
   $('next').onclick=()=>{s.i++;delete s.pair;delete s.unknowns;s.attempt=0;s.answers=[];s.questionSeconds=0;s.working='';s.draft='';save();render();if($('prompt')&&$('prompt').getBoundingClientRect().top<0)$('hero').scrollIntoView()};
   if(x.revealed)$('worked').querySelector('summary')?.focus({preventScroll:true});else $('next').focus({preventScroll:true});
 }else{
   $('skip').onclick=()=>submit(true);
   $('solution').onclick=()=>{if(session===s&&s.qs[s.i]===q)submit(true,true)};
   startClock();
 }
 tick();
}
function submit(skip,revealed=false){
 const s=session,q=s.qs[s.i];if(s.results[s.i])return;
 if(!skip&&q.values&&(!s.pair?.largest||!s.pair?.smallest||s.pair.largest===s.pair.smallest)){
   $('feedback').textContent='Pick two different values, one in each row. No attempt used.';return;
 }
 let equationAnswer;
 if(q.fields&&!skip){
   const values=q.fields.map((_,i)=>$('unknown'+i).value.trim());
   if(values.some(v=>!/^\d+(?:\.0+)?$/.test(v))){
     $('feedback').textContent='Fill both boxes with whole numbers. No attempt used.';return;
   }
   equationAnswer=equationPair(...q.fields,...values.map(Number));
 }
 const input=q.fields?equationAnswer:q.values?pairText(s.pair?.largest,s.pair?.smallest):$('answer')?.value??$('form').querySelector(':checked')?.value??'';
 const v=markValue(q,input);
 if(!skip&&!Number.isFinite(v)){$('feedback').textContent=q.id==='focus-prime'?'Enter a product like 2 x 3. No attempt used.':'Enter a valid number or fraction. No attempt used.';return}
 checkpoint();const ok=!skip&&Math.abs(v-q.ans)<1e-8;
 if(!skip){s.answers.push(input);s.attempt++}
 if(!ok&&!skip&&s.attempt===1){delete s.pair;delete s.unknowns;s.draft='';save();render();$(q.fields?'unknown0':'answer')?.focus({preventScroll:true});return}
 const x={tier:q.tier,origin:q.origin,t:q.t,id:q.id,adv:!!q.adv,seconds:s.questionSeconds||0,score:ok?3-s.attempt:0,answers:s.answers.slice(),skipped:skip&&!revealed,revealed};
 s.results[s.i]=x;
 if(mode==='drill')train(s,x);
 const matching=m=>m.id?m.id===q.id:m.t===q.t&&!!m.adv===!!q.adv;
 if(mode!=='drill'&&x.score<2&&!data.mistakes.some(m=>m.id===q.id))data.mistakes.push({id:q.id,t:q.t,adv:q.adv});
 if(x.score===2&&mode==='review')data.mistakes=data.mistakes.filter(m=>!matching(m));
 save();render();
}

function legend(){return '<div class="key"><span><i></i>First try</span><span><i class="retry"></i>Second try</span><span><i class="missed"></i>Missed</span></div>'}
const summary=items=>'<div class="summary">'+items.map(([name,value])=>'<div><span>'+name+'</span><strong>'+value+'</strong></div>').join('')+'</div>';
const filterRows=(s,f)=>rows(s).filter(x=>f==='all'||(f==='Lighter'||f==='Harder'?x.tier===f:(f==='exam')===!!x.adv));
function rateBar(a){
  return '<div class="track">'+[a.first,a.second,a.miss].map((n,i)=>'<i class="'+['','retry','missed'][i]+'" style="width:'+n/a.n*100+'%"></i>').join('')+'</div>';
}
function breakdown(rs,prev=[]){
 const bands=['Lighter','Harder','Year 5–6','11+'].map(a=>[a,report(rs.filter(x=>(x.tier||bandName(x.adv))===a))]);
 const subjects=topics.map((t,i)=>[t,report(rs.filter(x=>x.t===i))]).filter(x=>x[1].n).sort((a,b)=>a[1].pct-b[1].pct);
 const skills=[...new Set([...Object.values(speedSkills).flat(),...equationIds,'focus-eyes22','focus-facts23',...p5Ids,...paperIds.map(x=>'focus-'+x)])].map(id=>[byId.get(id).name,report(rs.filter(x=>x.id===id))]);
 const list=[...bands,...subjects,...skills].filter(x=>x[1].n);
 return '<div class="stack"><h2>Where to focus</h2>'+legend()+grid(['Level / topic','First try',...(prev.length?['Change¹']:[]),'Attempts','Retry ✓','Missed','Avg. time'],...list.map(([name,a])=>{
 const before=report(prev.filter(x=>name===(x.tier||bandName(x.adv))||name===topics[x.t]||name===skill(x)));
 const change=before.n<3||a.n<3?'—':((a.pct>before.pct?'+':'')+(a.pct-before.pct)+' pp');
 return [name,'<b>'+pct(a.pct)+'</b> · '+a.first+'/'+a.n,...(prev.length?[change]:[]),rateBar(a),a.second,a.miss,a.avg==null?'—':a.avg+'s']}))+(prev.length?'<p class="muted">¹ Change in first-try accuracy vs the previous sets, in percentage points. Shown with at least three questions in each group.</p>':'')+'<p class="muted">First try = correct before a retry. Lighter includes a starting clue. Missed includes skips and solutions opened before marking. Small samples can change quickly.</p></div>';
}
function focusText(rs){
 let f=focusAreas(rs).slice(0,3);
 if(!f.length)return '<div class="focus">Great recent first tries. Try a fresh practice set!</div>';
 return '<div class="focus"><h3>Practise next</h3>'+f.map(x=>'<p><b>'+esc(skill(x))+'</b> · '+x.first+'/'+x.n+' first try · '+x.second+' after a hint · '+x.miss+' missed</p>').join('')+'<p class="muted">Based on up to six recent attempts per skill.</p></div>';
}
function reviewDetails(s){
 if(!s?.qs)return '';
 const list=s.qs.map((q,i)=>{
   const x=s.results[i];if(!x)return '';
   return '<details><summary>Q'+(i+1)+' · '+esc(skill(q))+' · '+score(x)+'</summary><p>'+equationPrompt(q)+'</p>'+figure(q)+(x.answers?.length?'<p>Your attempts: '+x.answers.map(esc).join(' · ')+'</p>':'')+workedSolution(q)+'</details>';
 }).join('');
 return list?'<div class="history"><h3>Solutions for every question</h3>'+list+'</div>':'';
}
function finish(){
 const s=session,rs=rows(s),a=report(rs);
 if(!s.finished){
   s.finished=true;
   const solutions=mode==='daily'?undefined:s.qs.map(({q,h,s,unit,ans,correct,t,id,visual,plot,eqLevel})=>({q,h,s,unit,ans,correct,t,id,visual,plot,eqLevel}));
   data.history.push({solutions,date:s.date||day(),mode,group:s.group,total:s.qs.length,score:a.score,first:a.first,second:a.second,seconds:s.seconds,results:s.results});
   // Keep the user's daily questions for worked reviews. Remove only redundant completed-session fields.
   s.working='';s.draft='';save();
 }
 banner(mode,'Quest complete!',[['star',a.score*10+' XP earned'],['timer',fmt(s.seconds)+' active time']]);
 view.innerHTML='<div class="card stack"><h2>'+(!a.miss?'Great work, Janice!':'Well done for finishing, Janice!')+'</h2>'+
 summary([['Marks',a.score+' / '+2*a.n],['First try',a.first],['Second try',a.second],['Missed',a.miss]])+
 paceNote(rs)+focusText(rs)+'<div class="line">'+(data.mistakes.length?'<button class="primary" id="again">Review with fresh questions</button>':'')+'<button id="progress">View progress</button></div>'+breakdown(rs)+reviewDetails(s)+'</div>';
 if(mode==='drill'){
   const actions=$('progress').parentElement;
   if(actions){
    actions.innerHTML='<button id="more" class="primary">Practise again</button><button id="chooseGroup">All skills</button><button id="progress">Group progress</button>';
    $('more').onclick=()=>launchDrill(s.group);$('chooseGroup').onclick=drillMenu;
   }
   $('progress').onclick=()=>showDrillStats(s.group);return;
 }
 if($('again'))$('again').onclick=()=>openQuest('review');
 $('progress').onclick=()=>{historyMode=mode;band='all';stats()};
}
function options(pairs,v){return pairs.map(([k,t])=>'<option value="'+k+'" '+(String(v)===String(k)?'selected':'')+'>'+t+'</option>').join('')}
function select(id,label,pairs,v){
 return '<select aria-label="'+label+'" id="'+id+'">'+options(pairs,v)+'</select>';
}
function streak(){
 const days=new Set(data.history.filter(x=>x.mode==='daily').map(x=>x.date));
 let d=new Date(),n=0;
 if(!days.has(day()))d.setDate(d.getDate()-1);
 while(days.has(d.toLocaleDateString('en-CA'))){n++;d.setDate(d.getDate()-1)}
 return n;
}
function sessionHistory(h){
 const s=h.mode==='daily'?data.days[h.date]:h.solutions?{qs:h.solutions,results:h.results}:null;
 const details=rows(h).map((x,i)=>['Q'+(i+1),esc(skill(x)),x.tier||bandName(x.adv),score(x),x.seconds==null?'—':x.seconds+'s',x.answers?.map(esc).join(' · ')||'—']);
 return '<div class="stack"><h2>'+esc(h.date)+' · '+esc(h.group?groupName(h.group):h.mode)+'</h2>'+grid(['No.','Skill','Level','Result','Time','Answers'],...details)+reviewDetails(s)+'</div>';
}
function stats(){
 checkpoint();session=null;mode='stats';
 const xp=data.history.reduce((n,x)=>n+x.score*10,0);
 banner('stats','My progress',[['daily',streak()+' day streak'],['star',xp+' XP'],['stats','Level '+(1+Math.floor(xp/800))]]);
 const filters='<div class="row"><h2>Progress tracker</h2><div class="line">'+select('source','Practice type',[['daily','Daily quests'],['practice','Practice'],['review','Review'],['drill','All revision sets'],['mixed','Weak spots'],['speed','Speed & graphs'],['p5','Paper 10–13'],['paper','Paper 36–40'],...drills.map(b=>[b.id,b.name]),['all','All activities']],historyMode)+select('band','Difficulty',drillFilter()?[['all','All questions'],['Lighter','Lighter'],['Harder','Harder']]:[['all','Both levels'],['core','Year 5–6'],['exam','11+ only']],band)+select('range','Completed sessions',[[7,'Last 7 sets'],[30,'Last 30 sets'],[0,'All sets']],windowSize)+'</div></div>';
 const unfinished=Object.entries(data.days).filter(([,s])=>!s.finished).reverse();
 const resume=unfinished.length&&!drillFilter()?'<div class="stack"><h3>Still in progress</h3>'+unfinished.map(([d,s])=>{
   const a=report(rows(s));
   return '<div class="row"><span>'+esc(d)+' · '+a.n+'/'+s.qs.length+' answered · '+a.score+(a.score===1?' mark · ':' marks · ')+fmt(s.seconds)+'</span><button data-day="'+esc(d)+'" class="compact">Resume</button></div>';
 }).join('')+'</div>':'';
 const all=data.history.filter(h=>(historyMode==='all'||h.mode===historyMode||h.group===historyMode)&&filterRows(h,band).length);
 const current=windowSize?all.slice(-windowSize):all;
 const prior=windowSize?all.slice(-2*windowSize,-windowSize):[];
 const rs=current.flatMap(h=>filterRows(h,band)),a=report(rs),p=report(prior.flatMap(h=>filterRows(h,band)));
 const delta=a.pct-p.pct;
 const comparison=prior.length?'<p>First-try accuracy is <b>'+(delta===0?'unchanged':Math.abs(delta)+' percentage points '+(delta>0?'higher':'lower'))+'</b> compared with the previous '+prior.length+' set(s) ('+pct(p.pct)+').</p>':'';
 const chart='<div class="trend">'+current.slice(-14).map(h=>{
   let b=report(filterRows(h,band));
   return '<div class="bar" title="'+esc(h.date)+' · '+b.first+'/'+b.n+'"><span>'+pct(b.pct)+'</span><i style="height:'+Math.max(2,b.pct)+'px"></i><small>'+esc(h.date.slice(5).split('-').reverse().join('/'))+'</small></div>';
 }).join('')+'</div>';
 const recentSets=current.slice().reverse();
 const history='<div class="stack"><h2>Finished sets</h2>'+grid(['Date','Activity','Marks','First try','Time','Details'],...recentSets.map((h,i)=>{
   const b=report(filterRows(h,band));
   return [esc(h.date),esc(h.group?groupName(h.group):h.mode),b.score+'/'+2*b.n,b.first+'/'+b.n,fmt(b.seconds),'<button data-history="'+i+'">Full set</button>']
 }))+'<div id="detail"></div></div>';
 const content=rs.length?summary([['First try · '+a.first+'/'+a.n,pct(a.pct)],['After a hint',a.second+'/'+a.n],['Missed',a.miss+'/'+a.n],['Avg. time',a.avg==null?'—':a.avg+'s']])+
 '<div class="stack"><h3>First try over time</h3>'+chart+'<p class="muted">Up to 14 completed sets, oldest first. '+a.n+(a.n===1?' question':' questions')+' in the selected period.</p>'+comparison+'</div>'+
 paceNote(rs)+focusText(rs)+breakdown(rs,prior.flatMap(h=>filterRows(h,band)))+history:'<div class="fox">'+fox+'<div><b>No finished sets in this view yet</b><p>Finish a quest to see your first-try accuracy, speed and skills to practise.</p></div></div>';
 view.innerHTML='<div class="card stack">'+filters+resume+content+'<div class="line"><button id="export">Export progress</button><button id="target">Review skills ('+data.mistakes.length+')</button></div></div>';
 $('source').onchange=e=>{historyMode=e.target.value;band='all';stats()};
 $('band').onchange=e=>{band=e.target.value;stats()};
 $('range').onchange=e=>{windowSize=+e.target.value;stats()};
 view.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>openQuest('daily',b.dataset.day));
 view.querySelectorAll('[data-history]').forEach(b=>b.onclick=()=>{$('detail').innerHTML=sessionHistory(recentSets[+b.dataset.history]);$('detail').scrollIntoView({block:'start'})});
 $('export').onclick=exportData;$('target').onclick=()=>openQuest('review');
 if(drillFilter()){$('target').textContent='Choose a skill';$('target').onclick=drillMenu}
}
function exportData(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='maths-progress-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
function settings(){
 checkpoint();session=null;mode='settings';
 banner(mode,'Parent settings',[['book',bank.length+' question types'],['timer','30 minute target']]);
 const count=data.config.count;
 view.innerHTML='<div class="card stack"><h2>Daily question mix</h2><div class="line"><label for="ratio">11+ questions per set</label>'+
 select('ratio','11+ share',[6,9,12,15,18].map(n=>[n,n+' of 30 · '+Math.round(n/30*100)+'%']),count)+
 select('adaptive','Automatic practice',[['on','Adapt to recent mistakes'],['off','Balanced mix']],data.config.adaptive?'on':'off')+'</div><p class="muted">Saved on this device. Applies to new daily and practice sets. Existing sets stay as they are. Adaptive mode targets up to four skills from the last seven daily quests, keeping the selected level mix.</p><h2>Check question difficulty</h2><div class="line">'+select('topic','Topic',topics.map((x,i)=>[i,x]),0)+'<select id="type" aria-label="Question type"></select><button id="sample">New example</button></div><div id="preview" class="stack"></div><div id="builder"></div><p class="muted">Levels are teaching estimates. Examples do not count towards progress. The timer counts active practice even when hidden.</p><div><button id="export">Export progress</button></div></div>';
 $('ratio').onchange=e=>{data.config.count=+e.target.value;save()};
 $('adaptive').onchange=e=>{data.config.adaptive=e.target.value==='on';save()};
 function preview(){
   const b=byId.get($('type').value),q=varied(b,previewRotation);advance(previewRotation,q);
   let a=report(data.history.flatMap(rows).filter(x=>x.id===q.id));
   $('preview').innerHTML='<div class="line"><span class="tag '+(b.adv?'exam':'')+'">'+(drills.includes(b)?'Revision · Harder':bandName(b.adv))+'</span><span>'+a.n+' answered · '+pct(a.pct)+' first try · '+(a.avg==null?'—':a.avg+'s')+' average</span></div><h3>'+equationPrompt(q)+'</h3>'+figure(q)+'<p>Hint: '+esc(q.h)+'</p><div class="feedback good">'+esc(q.s)+'<br>Answer: '+esc(answerText(q.ans,q))+' '+esc(q.unit==='£'?'':q.unit)+'</div>';
 }
 function types(){
   const list=[...bank,...drills].filter(x=>x.t===+$('topic').value);
   $('type').innerHTML=options(list.map(x=>[x.id,(drills.includes(x)?'Revision':bandName(x.adv))+' · '+x.name]),list[0].id);preview();
 }
 $('topic').onchange=types;$('type').onchange=preview;$('sample').onclick=preview;$('export').onclick=exportData;types();manageTemplates();
}
for(const id of ['daily','practice','review'])$(id).onclick=()=>openQuest(id);
$('drill').onclick=drillMenu;$('stats').onclick=stats;$('settings').onclick=settings;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;$('install').hidden=false});
$('install').onclick=async()=>{if(promptEvent){await promptEvent.prompt();promptEvent=null;$('install').hidden=true}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>warn('Offline mode is unavailable. You can still practise online.'));
void restoreArchive();

function registerCustom(spec){
  const {t,id,name,adv,prompt,hint,rule}=spec;
  register(t,id,name,adv,()=>{
    const a=r(4,35),b=r(2,12),c=r(2,25);
    const rules={'a × b':[a*b,a+' × '+b],'a × b + c':[a*b+c,a+' × '+b+' + '+c],'(a + b) × c':[(a+b)*c,'('+a+' + '+b+') × '+c],'a + b + c':[a+b+c,[a,b,c].join(' + ')],'a × b − c':[a*b-c,a+' × '+b+' − '+c]};
    const [ans,s]=rules[rule];if(ans<0)return null;
    const fill=str=>str.replace(/\{([abc])\}/g,(_,k)=>({a,b,c})[k]);
    return item(fill(prompt),ans,fill(hint),s);
  });
}
function manageTemplates(){
  const holder=$('builder');
  holder.innerHTML=`<details><summary>Add a question type</summary>
    <p class="muted">Create a text question on this device. Use {a}, {b} and {c} for the changing numbers. Check the wording against the rule before saving.</p>
    <form id="newType" class="stack">
    <label>Skill name<input id="customName" required maxlength="45" placeholder="For example, Books on shelves"></label>
    <div class="line">${select('customTopic','Topic for new questions',topics.map((v,i)=>[i,v]).filter(([i])=>i!==7),10)}
    ${select('customLevel','Level for new questions',[[0,'Year 5–6'],[1,'11+']],0)}</div>
    <label>Question<textarea id="customPrompt" required maxlength="430" rows="3">There are {a} shelves with {b} books on each shelf and {c} more books on a desk. How many books are there altogether?</textarea></label>
    <label>Answer rule${select('rule','Answer rule',['a × b','a × b + c','(a + b) × c','a + b + c','a × b − c'].map(k=>[k,k]),'a × b + c')}</label>
    <label>Hint<input id="customHint" required maxlength="200" value="Find the number on all the shelves first."></label>
    <p id="customStatus" role="status"></p>
    <div><button class="primary">Save question type</button></div></form></details>
    ${(data.custom||[]).map(x=>'<div class="row"><span>'+esc(x.name)+'</span><button class="compact" data-toggle="'+x.id+'">'+(x.disabled?'Enable':'Disable')+'</button></div>').join('')}`;
  $('newType').onsubmit=e=>{
    e.preventDefault();
    const spec={t:+$('customTopic').value,adv:!!+$('customLevel').value,id:'local-'+Date.now(),name:$('customName').value.trim(),prompt:$('customPrompt').value.trim(),rule:$('rule').value,hint:$('customHint').value.trim()};
    if(!spec.name||!spec.hint||['a','b','c'].some(k=>spec.rule.includes(k)!==spec.prompt.includes('{'+k+'}'))){$('customStatus').textContent='Enter a name, a hint and exactly the placeholders in your answer rule.';return}
    if(bank.some(b=>b.name.toLowerCase()===spec.name.toLowerCase())||(data.custom||[]).some(x=>x.name===spec.name||x.prompt===spec.prompt)){$('customStatus').textContent='Choose a new name and question.';return}
    (data.custom??=[]).push(spec);registerCustom(spec);save();settings();
    $('topic').value=spec.t;$('topic').onchange();$('type').value=spec.id;$('type').onchange();$('preview').scrollIntoView();
  };
  holder.querySelectorAll('[data-toggle]').forEach(btn=>btn.onclick=()=>{
    const spec=data.custom.find(x=>x.id===btn.dataset.toggle);spec.disabled=!spec.disabled;
    if(spec.disabled){bank.splice(bank.indexOf(byId.get(spec.id)),1);byId.delete(spec.id)}
    else registerCustom(spec);
    save();settings();
  });
}

function groupName(id){return id==='p5'?'Paper 10–13':id==='paper'?'Paper 36–40':id==='speed'?'Speed & graphs':id==='mixed'?'Weak spots':byId.get(id)?.name||'Revision'}
function drillMenu(){
 checkpoint();session=null;mode='drill';
 data.drillSessions??={};
 banner('drill','Revision',[['book',drills.length+' skills'],['star','Two levels'],['timer','5–20 questions']]);
 const groups=[['mixed','Start weak spots →'],['speed','Speed & graphs →'],['p5','Paper 10–13 →'],['paper','Paper 36–40 →'],...equationIds.map(id=>[id,byId.get(id).name]),['focus-eyes22','Q22 · Monsters and aliens'],['focus-facts23',byId.get('focus-facts23').name],...drills.filter(b=>!equationIds.includes(b.id)&&b.id!=='focus-eyes22'&&b.id!=='focus-facts23').sort((a,b)=>a.t-b.t).map(s=>[s.id,s.name])];
 const levelNotes=['Solve one equation for x','Solve both equations and check both values','Turn a story into maths'];
 const cards=groups.map(([id,name])=>{
   const s=data.drillSessions[id],unfinished=s&&!s.finished;
   const history=data.history.filter(h=>h.group===id);
   const last=history.at(-1),a=report(rows(last));
   return '<button class="drillCard" data-group="'+id+'"><span class="row"><b>'+esc(name)+'</b>'+icon(id==='mixed'?'star':'drill')+'</span><span class="muted">'+(unfinished?'Resume · '+rows(s).length+'/'+s.qs.length+' answered':last?'Last set · '+pct(a.pct)+' first try · '+a.avg+'s avg':equationIds.includes(id)?levelNotes[equationIds.indexOf(id)]:id==='focus-facts23'?'Decimal multiplication · Inverse division · Missing factors':id==='focus-eyes22'?'Find two whole numbers using a total and a clue':id==='mixed'?'Mixed paper practice + Daily Quest corrections':id==='p5'?'7 questions · Work backwards · Halfway · Travel · Compare values':id==='paper'?'Digit cards · Counting · Journey times · Prices · Teamwork':id==='speed'?'2 graphs, 1 formula and 2 word problems per 5 questions':topics[byId.get(id).t])+'</span></button>';
 });
 view.innerHTML='<section class="card stack"><div class="row"><h2>Weak spots</h2><div class="line"><label for="length">New set</label>'+select('length','Questions per set',[5,10,15,20].map(n=>[n,n+' questions']),data.drillSize||10)+select('tier','Paper difficulty',[['mixed','Lighter + Harder'],['lighter','Lighter only'],['harder','Harder only']],data.tier||'mixed')+'</div></div><p>In Weak spots, practise four paper questions for every Daily Quest correction. If there are no corrections, all five are paper questions. Aim for a minute each.</p>'+cards.shift()+'<section class="equations"><h2>Solve equations</h2><div class="drillGrid">'+cards.splice(3,3).join('')+'</div>'+cards.splice(3,1).join('')+'</section>'+cards.splice(3,1).join('')+cards.splice(0,3).join('')+'<div class="line"><button id="drillStats">Revision progress</button><button id="oldReview">Review mistakes only</button></div><h2>Train one skill</h2><p class="muted">Pick a card to start or resume. New settings apply to new sets only.</p><div class="drillGrid">'+cards.join('')+'</div></section>';
 $('tier').onchange=e=>{data.tier=e.target.value;save()};
 $('oldReview').onclick=()=>openQuest('review');
 $('length').onchange=e=>{data.drillSize=+e.target.value;save()};
 view.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>launchDrill(b.dataset.group));
 $('drillStats').onclick=()=>showDrillStats('drill');
}
function launchDrill(group){
 checkpoint();mode='drill';data.drillSessions??={};
 let s=data.drillSessions[group];
 if(!s||s.finished||untouched(s)){
   const seen=new Set([...(data.drillKeys||[]),...(data.questionKeys||[])]);
   for(const day of Object.values(data.days))for(const q of day.qs||[])seen.add(questionKey(q));
   const tier=untouched(s)?s.tier:data.tier;
   let qs=makeDrill(group,untouched(s)?s.qs.length:data.drillSize||10,seen,tier,data.training,dailyErrors(),rotation);
   data.drillKeys=[...seen].slice(-2500);
   s={generator:16,date:day(),qs,group,tier:tier||"mixed",i:0,results:[],attempt:0,seconds:0,finished:false,questionSeconds:0,answers:[]};
   data.drillSessions[group]=s;save();
 }
 session=s;render();window.scrollTo?.(0,0);
}
function showDrillStats(id){historyMode=id;band='all';stats();window.scrollTo?.(0,0)}
function drillFilter(){return historyMode==='drill'||historyMode==='mixed'||historyMode==='speed'||historyMode==='paper'||historyMode==='p5'||historyMode.startsWith('focus-')}

function paceNote(rs){
 const reads=rs.filter(x=>x.revealed).length;
 const note=reads?'<p class="muted">Solutions viewed before marking · '+reads+' (included in missed)</p>':'';

 const slow=rs.filter(x=>x.score===2&&x.seconds>60);
 return note+(slow.length?'<div class="focus"><b>Correct first time · over 60 seconds ('+slow.length+')</b><p>'+[...new Set(slow.map(x=>esc(skill(x))))].join(' · ')+'</p><p>Keep the marks. Try these again for speed.</p></div>':'');
}
function dailyErrors(){
 const scores=new Map();
 const past=data.history.filter(h=>h.mode==='daily'||h.mode==='drill'||h.mode==='review');
 const active=Object.values(data.days).filter(s=>!s.finished).map(s=>({...s,mode:'daily'}));
 for(const s of [...past,...active])for(const x of rows(s)){
   if(x.tier||s.mode==='drill'&&!x.origin)continue;
   let spec=byId.get(x.id)||bank.find(b=>b.t===x.t&&!!b.adv===!!x.adv);
   if(!spec||!bank.includes(spec))continue;
   let w=scores.get(spec)||0;
   if(s.mode!=='daily'&&!w)continue;
   scores.set(spec,x.score===2?Math.max(0,w-1):Math.min(6,w+(x.score===0?3:2)));
 }
 return shuffle([...scores.keys()].filter(b=>scores.get(b))).sort((a,b)=>scores.get(b)-scores.get(a));
}
function train(s,x){
 if(!x.tier)return;
 const w=data.training??={},needs=x.score<2||x.seconds>60;
 w[x.id]=needs?Math.min(6,(w[x.id]||0)+(x.score===0?3:x.score===1?2:1)):Math.max(-1,(w[x.id]||0)-2);
 if(!needs||!['mixed','speed'].includes(s.group)||s.qs[s.i].repeat)return;
 const index=s.qs.findIndex((q,i)=>i>=s.i+3&&q.tier&&!q.repeat&&(s.group!=='speed'||Object.values(speedSkills).some(ids=>ids.includes(x.id)&&ids.includes(q.id))));
 if(index<0)return;
 const seen=new Set(data.drillKeys||[]),q=revisionItem(byId.get(x.id),s.qs[index].tier==='Lighter',new Set(s.qs.map(questionKey)),seen,rotation);
 if(q){q.repeat=true;s.qs[index]=q;data.drillKeys=[...seen].slice(-2500)}
}
