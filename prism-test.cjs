const vm=require('vm'),fs=require('fs'),html=fs.readFileSync('study.html','utf8')
let src=fs.readFileSync('practice-bank.js','utf8')+'\n'+fs.readFileSync('depth.js','utf8')+'\n'+html.slice(html.indexOf('const Q='),html.indexOf('Object.defineProperty(window,\'handlers')).replace('return {heroDaily','return {items,make,record,evidence,layout,selectDaily,satAnswer')
let ctx={clearInterval,window:{addEventListener(){}},document:{addEventListener(){}},localStorage:{getItem(k){if(k==='satnb')return JSON.stringify({scores:[{m:640,r:600}],studyFocus:['Conventions','Math pacing']})},setItem(){}},matchMedia:()=>({matches:false}),console}
vm.runInNewContext(src,ctx)
let st=ctx.window.study
const assert=require('node:assert/strict')
st.data.deviceMode="balanced"
assert.equal(st.layout(20).rw,6)
assert(st.evidence().every(x=>x.label==='Insufficient evidence'))
for(const minutes of [10,20,30,45]){
 const p=st.layout(minutes),set=[]
 p.slots.forEach((_,i)=>set.push(st.selectDaily(p,i,set)))
 assert.equal(new Set(set.map(q=>q.p)).size,p.slots.length)
 assert.equal(set[0].domain,'Standard English conventions')
 console.log(minutes,set.map(q=>q.l+'/'+q.d).join(' '))
}
const qs=st.items.filter(q=>q.l===12&&q.s===1)
for(const q of qs.slice(0,3))st.record(q,q.a[1],140,'Practice')
assert(st.layout(20).rw<6)
assert.equal(st.evidence()[0].label,'Needs work')
const prev=st.evidence()[0].need
st.data.log[0].due='2020-01-01'
const plan=st.layout(20)
const i=plan.slots.findIndex(s=>s.review&&!s.rw)
assert(i>=0)
const review=st.selectDaily(plan,i,[])
assert.notEqual(review.id,qs[0].id)
assert.equal(review.reviewOf,qs[0].id)
assert.equal(review.academic.code,qs[0].academic.code)
for(const q of qs.slice(0,2))st.record(q,q.a[0],80,'Practice')
const skill=st.evidence().find(x=>x.id==='12:1')
assert(skill.need<prev&&skill.retained)
st.tag(1,'Time pressure')
assert.equal(st.data.log[1].reason,'Time pressure')
assert.equal(st.data.log[0].reason,undefined)
console.log('Evidence, retention, priorities and tagging passed')
// Exercise migration twice with legacy progress and an open custom set.
const storage={satnb:JSON.stringify({scores:[{type:'Baseline',d:'2025-01-08',m:620,r:590},{type:'Test',d:'2025-02-08',m:650,r:620}],lv:{3:true}}),'folio.v1':JSON.stringify({log:[],done:{12:true},course:0,tests:[],run:{mode:'Practice',id:15,c:0}})}
const migration=html.slice(html.indexOf('if(!S.atlasMigration)'),html.indexOf('S.onboarded||study.data.log'))
for(let n=0;n<2;n++){
 const sandbox={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}}
 vm.runInNewContext(src+'\n'+migration,sandbox)
 const data=sandbox.window.study.data,s=JSON.parse(storage.satnb)
 assert.equal(s.scores.length,2)
 assert.equal(s.scores[0].d,'2025-01-08')
 assert.equal(s.scores[1].m,650)
 assert(s.lv[3]&&data.done[12]&&!data.log.length)
 data.parked=data.run;data.run={mode:'Daily plan',id:16}
 sandbox.window.study.leave()
 assert.equal(data.pausedDaily.id,16)
 assert.equal(data.run.id,15)
}
console.log('Migration and saved set isolation passed')
// Instructional pilot: verify counts, stable keys, answer sets, honest progress and reload.
const pilotSrc=src.replace('return {items,make,record,evidence,layout,selectDaily,satAnswer','return {pilot,pilotExplanation,masteryCheck,saveMastery,items,make,record,evidence,layout,selectDaily,satAnswer')
const ps={...ctx,window:{addEventListener(){}},localStorage:{getItem(){},setItem(k,v){this[k]=v}}}
vm.runInNewContext(pilotSrc,ps)
const p=ps.window.study
assert.equal(p.pilot.size,20)
const all=p.items.filter(q=>p.pilot.has(q.id))
assert.equal(all.filter(q=>['Craft & structure','Expression of ideas','Standard English conventions','Information & ideas'].includes(q.domain)).length,10)
assert.equal(all.filter(q=>q.d===3).length,20)
for(const q of all){
 const lesson=p.pilot.get(q.id),[prompt,choices,why]=lesson.check
 assert(lesson.recognize&&lesson.rule&&lesson.shortcut&&lesson.steps.length>=3)
 assert(prompt!==q.p&&new Set(choices).size===4&&why)
 if(lesson.traps)assert.equal(lesson.traps.length,q.a.length)
 const r=p.record(q,q.a[1],90,'Explanation pilot')
 const n=p.data.log.length, due=r.due
 assert(p.saveMastery(q,r,choices[0]))
 assert(r.mastery.ok)
 assert(!p.saveMastery(q,r,choices[1]))
 assert(!r.ok&&p.data.log.length===n&&r.due===due)
}
const q=all[0],r=p.record(q,q.a[0],60,'Explanation pilot')
assert(!p.saveMastery(q,r,p.pilot.get(q.id).check[1][0]))
const wrong=p.record(q,q.a[1],60,'Explanation pilot')
assert(p.saveMastery(q,wrong,p.pilot.get(q.id).check[1][1]))
assert.equal(wrong.mastery.ok,false)
const restart={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>ps.localStorage[k],setItem(){}}}
vm.runInNewContext(pilotSrc,restart)
assert.equal(restart.window.study.data.log.filter(q=>q.mastery).length,21)
console.log('20 authored explanations, 10+10 coverage, distinct checks, graded state and reload passed')
const ls=src.replace('return {items,make,record,evidence,layout,selectDaily,satAnswer','return {expanded,mathNotes,pilot,deviceRatio,deviceMode,devicePreference,teachingHTML,padSnapshot,items,make,record,evidence,layout,selectDaily,satAnswer')
const fresh={...ctx,katex:{renderToString:s=>s},window:{addEventListener(){}},localStorage:{getItem(){},setItem(){}}}
vm.runInNewContext(ls,fresh)
const l=fresh.window.study
assert.equal(l.expanded.size,56)
assert.equal(l.mathNotes.size,52)
let covered=0
for(const q of l.items){
 if(l.expanded.has(q.id)||l.mathNotes.has(q.id)||l.pilot.has(q.id)){assert(l.teachingHTML(q).includes('Use this next time'));covered++}
}
assert.equal(covered,128)
assert.equal(l.deviceMode(),'desktop')
assert.equal(l.layout(20).rw,3)
l.data.deviceMode='phone';assert.equal(l.layout(20).rw,8)
l.data.deviceMode='balanced';assert.equal(l.layout(20).rw,5)
for(const mode of ['phone','desktop','balanced'])for(const minutes of [10,20,30,45]){
 const p=l.layout(minutes,undefined,mode),set=[]
 p.slots.forEach((_,i)=>set.push(l.selectDaily(p,i,set)))
 assert.equal(set.length,new Set(set.map(q=>q.p)).size)
 assert.equal(p.slots.filter(s=>s.rw).length,p.rw)
 assert.equal(p.device,mode)
}
const attempt={paths:[[[.2,.3],[.4,.5]]]}
l.padSnapshot(attempt);attempt.paths=[];attempt.paths=attempt.padUndo.pop();assert.equal(attempt.paths[0][0][0],.2)
const copy=JSON.parse(JSON.stringify(attempt));assert.equal(JSON.stringify(copy.paths),JSON.stringify(attempt.paths))
console.log('128 fixed explanations, device priorities and scratch snapshots passed')

// Fresh public profile remains unseeded; real local scores are preserved.
const cleanStorage={}
const cleanBox={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>cleanStorage[k],setItem:(k,v)=>cleanStorage[k]=v}}
vm.runInNewContext(src+'\n'+migration,cleanBox)
const cleanProfile=JSON.parse(cleanStorage.satnb)
assert.equal(cleanProfile.scores,undefined)
assert.equal(cleanProfile.atlasBaseline,undefined)
assert.equal(cleanProfile.target,1600)
assert.deepEqual(cleanProfile.studyFocus,[])

const shell=fs.readFileSync('app.js','utf8')
const source=shell.slice(0,shell.indexOf("function renderNav"))+shell.slice(shell.indexOf('const points='),shell.indexOf('function accuracyChart'))+shell.slice(shell.indexOf('function sectionChart'),shell.indexOf('function activityCard'))
const ui={document:{getElementById(){}},state:{goal:1600,score:null,history:[]},safe:s=>String(s).replace(/</g,'&lt;')}
vm.createContext(ui);vm.runInContext(source,ui)
assert.match(vm.runInContext('scoreCard()',ui),/Record score|Record a score/)
assert.match(vm.runInContext('sectionChart()',ui),/No practice-test score recorded/)
ui.state.score={m:620,r:590,d:'2025-01-08',type:'Practice test'};ui.state.history=[ui.state.score]
assert.match(vm.runInContext('scoreCard()',ui),/1210/)
assert.match(vm.runInContext('scoreCard()',ui),/390 points to goal/)
assert.match(vm.runInContext('sectionChart()',ui),/620 of 800/)
console.log('Fresh profile privacy and locally recorded dashboard score passed')

// Former multi-course users keep their history and SAT sessions; dormant non-SAT
// sessions are archived so they cannot prevent starting SAT practice.
const apLesson=l.library.find(x=>x.c===2),satLesson=l.library.find(x=>x.c===0)
const apQ=l.items.find(q=>q.l===apLesson.id),satQ=l.items.find(q=>q.l===satLesson.id)
const oldRun={id:91,c:2,k:0,mode:'Practice',set:[{q:apQ,paths:[[[.1,.2]]],answer:apQ.a[0]}]}
const satRun={id:92,c:0,k:0,mode:'Daily plan',set:[{q:satQ,answer:satQ.a[0]}]}
const previous={course:2,log:[{l:apLesson.id,id:apQ.id,ok:true,date:'2025-01-01',due:'2025-01-02'}],done:{[apLesson.id]:true,[satLesson.id]:true},tests:[],run:oldRun,pausedDaily:satRun}
const previousCustom=[{name:'Saved course',units:[{title:'Saved unit',points:['Notes'],questions:[['Saved question',['A','B'],'Reason']]}]}]
const restored={'folio.v1':JSON.stringify(previous),satnb_courses:JSON.stringify(previousCustom)}
for(let i=0;i<2;i++){
 const box={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>restored[k],setItem:(k,v)=>restored[k]=v}}
 vm.runInNewContext(src,box)
 const engine=box.window.study
 assert.equal(engine.course,0)
 assert.deepEqual(Array.from(engine.courses),['Digital SAT'])
 assert.equal(engine.pending,'')
 assert.equal(JSON.stringify(engine.data.archivedCourseSessions),JSON.stringify([{slot:'run',session:oldRun}]))
 assert.equal(JSON.stringify(engine.data.pausedDaily),JSON.stringify(satRun))
 assert.equal(engine.data.log.length,1)
 assert.equal(engine.events(0).length,0)
 assert.equal(engine.ls().every(x=>x.c===0),true)
 assert.equal(engine.data.done[apLesson.id],true)
 assert.equal(JSON.stringify(JSON.parse(restored.satnb_courses)),JSON.stringify(previousCustom))
 engine.select(2);assert.equal(engine.course,0)
}
assert.doesNotMatch(shell,/All courses/)
assert.doesNotMatch(html,/aria-label="Course"|Add a course|\+ Add course|function customForm/)
console.log('SAT-only navigation, session archiving, preserved records and reload passed')

// Curriculum v2: canonical taxonomy, acyclic prerequisites, coverage and stable history.
const cr=l.curriculumReport()
assert.equal(Object.keys(l.curriculum).length,30)
assert.equal(cr.fixed,1287)
assert.equal(cr.covered,30)
assert.equal(cr.issues.length,0)
assert.equal(cr.unreviewed,1287)
assert.equal(cr.verified,0)
assert(cr.coverage.P3.fixed>0)
assert(cr.coverage.P6.fixed>0)
const visit=(id,path=[])=>{
 assert(l.curriculum[id]&&!path.includes(id))
 assert(l.curriculum[id].objective)
 for(const parent of l.curriculum[id].prerequisites)visit(parent,[...path,id])
}
Object.keys(l.curriculum).forEach(id=>visit(id))
for(const q of l.items.filter(q=>l.library[q.l].c===0)){
 const m=l.academicFor(q)
 assert(l.curriculum[m.code])
 assert(m.difficulty>=1&&m.difficulty<=5)
 assert.equal(m.status,'unreviewed')
}
for(const g of l.make.filter(g=>l.library[g.l].c===0))for(let d=1;d<=3;d++){
 const q=g.produce(d);assert(l.curriculum[l.academicFor(q).code])
}
for(let level=1;level<=5;level++){
 const set=l.pick(l.ls(),12,0,false,-1,level)
 assert(set.length>0)
 assert(set.every(q=>l.instructionalDifficulty(q)===level))
}
const percent=l.items.find(q=>q.id==='sat52')
assert.equal(l.academicFor(percent).code,'P1')
assert.equal(l.academicFor(l.items.find(q=>q.id==='sat75')).code,'P1')
assert.equal(l.academicFor(l.items.find(q=>q.id==='sat6')).code,'M2')
const legacy={...percent,academic:{version:1,code:'P0',difficulty:3,status:'unreviewed'}}
const snapshot=JSON.stringify(legacy)
assert.equal(l.academicFor(legacy).code,'P1')
assert.equal(JSON.stringify(legacy),snapshot)
const logged=l.record(legacy,legacy.a[0],45,'Custom practice')
assert.equal(logged.academic.code,'P1')
assert.equal(logged.academic.difficulty,4)
assert.equal(logged.d,3)
assert(l.curriculumEvidence().find(x=>x.id==='P1').attempts>=1)
assert.equal(l.curriculumEvidence().find(x=>x.id==='P3').label,'Insufficient evidence')
console.log('Curriculum IDs, prerequisites, five-level practice, metadata compatibility and coverage passed')

// The shared typography theme must apply without the removed font or its custom axis.
{
 const check=require('node:assert/strict');
 for(const name of fs.readdirSync('.')){
   check.ok(!/^allo/i.test(name), 'Removed font asset: '+name);
   if(/\.(html|css|js)$/.test(name)) check.ok(!/\bAllo\b|font-variation-settings:\s*"ROND"/i.test(fs.readFileSync(name,'utf8')), 'Removed font reference: '+name);
 }
 for(const name of ['index.html','study.html']) check.ok(fs.readFileSync(name,'utf8').includes('href="theme-base.css"'));
 check.ok(html.includes('font-family:KaTeX_Math'));
 console.log('Shared typography and retained KaTeX declarations passed');
}

// Dashboard charts must use only recorded attempts and tests, including empty histories.
{
 const source=fs.readFileSync('app.js','utf8');
 const get=(name,next)=>source.slice(source.indexOf('function '+name+'('),source.indexOf('function '+next+'('));
 let logs=[],scoreState={history:[]};
 const chartCtx={st:{day:offset=>new Date(Date.UTC(2026,11,28+offset)).toISOString().slice(0,10),events:()=>logs},state:scoreState,points:q=>q.m+q.r,scoreDate:q=>q.d,icon:()=>''};
 vm.createContext(chartCtx);
 vm.runInContext(get('attemptDays','heatmap')+get('heatmap','dashboardMetrics')+source.slice(source.indexOf('function scoreTrend('),source.indexOf('Object.assign(icons,{search:')),chartCtx);
 const assert=require('node:assert/strict');
 assert.equal(chartCtx.attemptDays([],84).length,84);
 assert.equal(chartCtx.attemptDays([],84).reduce((a,x)=>a+x.n,0),0);
 assert.equal((chartCtx.heatmap(6).match(/class="heat-cell/g)||[]).length,42);
 logs.push({date:'2026-12-28',ok:true},{date:'2026-12-28',ok:false},{date:'2026-12-27',ok:true});
 const days=chartCtx.attemptDays(logs,7);
 assert.equal(days.at(-1).n,2);assert.equal(days.at(-1).c,1);
 assert(chartCtx.heatmap().includes('3 questions') && chartCtx.heatmap().includes('active days'));
 assert(chartCtx.heatmap().includes('1 question, 1 correct'));
 assert(chartCtx.scoreTrend().includes('No test recorded'));
 scoreState.history.push({d:'2026-11-01',m:700,r:650});
 assert(!chartCtx.scoreTrend().includes('<path class="chart-line"'));
 scoreState.history.push({d:'2026-12-01',m:750,r:700});
 assert(chartCtx.scoreTrend().includes('<path class="chart-line"'));
 assert(chartCtx.scoreTrend().includes('+100 pts'));
 console.log('Dashboard charts: empty, single-score and recorded activity histories passed');
}

// Analytics: use only attempts, including unmapped and sparse records; nested stages.
{
 const src=fs.readFileSync('insights.js','utf8'),ctx={st};vm.createContext(ctx);vm.runInContext(src,ctx);
 const actual=ctx.insightData(st);
 assert.equal(actual.rows.length,st.events(0).length);
 assert.equal(actual.domains.length,8);
 const f=ctx.insightFunnelData(st,actual.rows);
 assert(f.every((n,i)=>!i||n<=f[i-1]));
 assert.equal((ctx.insightDifficulty().match(/class="difficulty-cell /g)||[]).length,40);
 assert(ctx.insightSankey().includes('Question Outcomes'));
 const curr=Object.values(st.curriculum)[0],day='2026-12-28';
 const engine={curriculum:{[curr.id]:curr},events:()=>[],academicFor:r=>r.academic,instructionalDifficulty:r=>r.d,day:()=>day,curriculumEvidence:()=>[{id:curr.id,attempts:0,distinct:0,label:'Insufficient evidence'}],difficultyLevels:st.difficultyLevels};
 ctx.st=engine;assert(ctx.insightSankey().includes('Complete a practice question'));
 assert.deepEqual(Array.from(ctx.insightFunnelData(engine,[])),[1,0,0,0,0]);
 engine.events=()=>[{id:'a',academic:{code:curr.id},d:3,ok:true,review:true,hintsUsed:0,date:day},{id:'b',academic:{code:curr.id},d:3,ok:true,hintsUsed:0,date:day},{id:'c',academic:{code:curr.id},d:3,ok:true,hintsUsed:0,date:day},{id:'d',academic:{code:curr.id},d:3,ok:true,hintsUsed:0,date:day},{id:'e',academic:{code:curr.id},d:3,ok:false,hintsUsed:0,date:day}, {id:'legacy',d:2,ok:false}];
 engine.curriculumEvidence=()=>[{id:curr.id,attempts:5,distinct:5,label:'Check retention'}];
 const a=ctx.insightData(engine);assert.equal(a.rows.filter(x=>x.domain==='Unmapped').length,1);
 assert.deepEqual(Array.from(ctx.insightFunnelData(engine,a.rows)),[1,1,1,1,1]);
 assert(ctx.insightSankey().includes('4 correct, 2 incorrect'));assert(ctx.insightDifficulty().includes('4 of 5 correct'));
 engine.events()[0].hintsUsed=1; // test an assisted review explicitly
 a.rows[0].r.hintsUsed=1;
 assert.equal(ctx.insightFunnelData(engine,a.rows).at(-1),0);
 console.log('Sankey totals, difficulty cells, empty data, nested evidence and spaced-review criteria passed');
}

// Completion navigation must leave the embedded legacy shell without breaking standalone use.
{
 const helper=html.slice(html.indexOf('function returnFromStudy('),html.indexOf('function show(t,section=-1)'));
 const calls=[],win={},frame={window:win,parent:{leaveStudyFor:page=>calls.push(page),closeStudy:()=>calls.push('origin')},show:tab=>calls.push('legacy:'+tab)};
 vm.runInNewContext(helper+"\nreturnFromStudy('Practice');returnFromStudy('Home');returnFromStudy('Progress');returnFromStudy('Review')",frame);
 assert.deepEqual(calls,['practice','origin','progress','practice']);
 vm.runInNewContext(helper+"\nreturnFromStudy('Practice')",{window:win,parent:win,show:tab=>calls.push('legacy:'+tab)});
 assert.equal(calls.at(-1),'legacy:Practice');
 assert(html.includes("btn('Done',()=>returnFromStudy(rows[0]?.mode===dailyMode?'Home':'Practice'),'primary')"));
 assert(html.includes("btn('Done',()=>returnFromStudy(tab),'go')"));
 console.log('Integrated and standalone practice completion routes passed');
}

assert(!fs.readFileSync('app.js','utf8').includes('Why these skills?'))
console.log('Skill priorities disclosure removed')

assert(!fs.readFileSync('insights.js','utf8').includes('<details'))
assert(fs.readFileSync('index.html','utf8').includes('id="insightDialog"'))
assert(fs.readFileSync('study-polish.css','utf8').includes('summary::-webkit-details-marker'))
console.log('Chart disclosure removal and learning reveal styles passed')

// Render the shipped formulas, including every numeric variation, with the actual reader engine.
{
 const lib={module:{exports:{}},exports:{}}
 vm.runInNewContext(html.split('\n').find(line=>line.startsWith('<script>!function')).slice(8).split('</script>')[0],lib)
 let formulas=0
 function inspect(v){
  assert(v&&typeof v==='string'&&!v.includes('undefined'))
  const bits=v.split('$')
  assert(bits.length%2===1,v)
  for(let i=1;i<bits.length;i+=2){lib.module.exports.renderToString(bits[i],{throwOnError:true});formulas++}
 }
 const fresh=st.items.filter(q=>q.id.startsWith('fresh-'))
 assert.equal(fresh.length,1159)
 for(const q of fresh){
  assert(q.skill&&q.a.length===4&&q.hints.length&&q.academic.source==='original')
  ;[q.p,q.e,...q.a,...q.hints].forEach(inspect)
 }
 assert.equal(Object.keys(ctx.window.satGuides).length,st.ls(0).length)
 for(const g of Object.values(ctx.window.satGuides))Object.values(g).forEach(inspect)
 const ws={window:{}}
 vm.runInNewContext(fs.readFileSync('workshop.js','utf8'),ws)
 const lessons=ws.window.workshops
 assert.equal(Object.keys(lessons).length,27)
 for(const l of st.ls(0)){
  const w=lessons[l.id]
  assert.equal(w.steps.length,2)
  for(const step of w.steps)assert.equal(new Set(step.slice(1,4)).size,3)
  ;[w.title,w.setup,w.take,...w.steps.flat()].forEach(inspect)
 }
 assert.equal(ws.window.routes6.length,6)
 ws.window.routes6.forEach(row=>row.slice(0,6).forEach(inspect))
 const batch=fresh.filter(q=>q.id.startsWith('fresh-studio-'))
 assert.equal(batch.length,400)
 assert.equal(new Set(batch.map(q=>q.academic.code)).size,30)
 assert.equal(batch.filter(q=>q.numeric).length,150)
 assert.equal(batch.filter(q=>st.reading(st.library[q.l])).length,124)
 const decimalKeys={selection:[42/150,2*2*3/30,4/8,6/15,19/100,26/100],scale:[Math.sqrt(54/24),9/20,112.5/90,Math.cbrt(125/64)-1,165/100,1/20],signed:[86/5,-12/8,-5/4,-27/720,5/2,1/5]}
 let algebraic=0
 for(const q of batch){
  const [, ,name,n]=q.id.split('-'),i=+n,u=i+2,v=[3,5,6,7,8,9,11,10,12][i]
  if(q.numeric)assert.equal(st.numericAnswer(q.a[0]),q.a[0],q.id)
  if(st.reading(st.library[q.l])||q.academic.code==='P6')continue
  const satisfy={
   fixed:a=>u*(-v)-a+v===(u+2)*(-v)-(3*u+v),
   intercepts:a=>u*v/a+u/(a/u)===1,
   rebase:a=>a-(v+4)*u===100+v*10-4*u,
   coincident:a=>a>0&&a*a-u*u-1===2*u,
   target:a=>a===2*(3*u+2*v)+2*u-5*v,
   lattice:a=>a===Array.from({length:u+1},(_,x)=>Array.from({length:2*u+v+3},(_,y)=>+(2*x+v<y&&y<=x+u+v+2)).reduce((a,b)=>a+b)).reduce((a,b)=>a+b),
   identity6:a=>(1+v)**2-(1-u)**2===2*(u+v)+a,
   reciprocal:a=>a+2*u===(u+v)**2,
   touch:a=>(2*v+2*u)**2===4*(u*v-a),
   rootgap:a=>(2*u)**2===(2*(u+v))**2-4*a,
   extraneous:a=>a>=0&&Math.sqrt(u*a+v*v+u*v)===a,
   shifted:a=>(a-(v+u))*8===15*((9*v+u)-(v+u)),
   decay:a=>a-v===16*u*(1/16)**.75,
   unit:a=>a*150===(30*u)*(30*v),
   roundtrip:a=>a*(v+v/2+v)===200*u*v,
   recovery:a=>92*a===100*(a-8*(2*u+v)),
   share:a=>5*(40*u+a)===3*(100*u+a),
   weighted:a=>a*(3*u-2)+2*(v+9+3*u-2)===3*u*(v+9),
   residual:a=>u*v+2*v-(u*a+3*v)===-v,
   conditional:a=>Math.abs(a-100*(5*u-(u+1))/(10*u-6*u))<.0051,
   margin:a=>a/(10*v)-u===40+u,
   diagonal:a=>a/2===v*(2*u)**2,
   cylinder:a=>a===2*u*(v+u)+2*u*u-(2*u*v+2*u*u),
   similar:a=>(a+(u+v)**2-u*u)*u*u===a*(u+v)**2,
   altitude:a=>a>0&&a*a===u*u*v*v,
   trig:a=>Math.abs(a/(u*v)-(u/v+v/u))<1e-9,
   chord:a=>v*v+u*u-a===9+v*v,
   sector6:a=>a*(2*u)===2*(2*u*v)
  }[name]||((a)=>a===decimalKeys[name][i])
  q.a.forEach((value,j)=>assert.equal(satisfy(Number(value.replaceAll('$',''))),j===0,q.id+' '+value))
  algebraic++
 }
 assert.equal(algebraic,270)
 for(const [s,key] of [['−3/80','-0.0375'],['0/9','0'],['.500','0.5'],['17/0',null],['',''],['-',''],['1,5','1.5'],['1/2/3',''],['1+2','']])assert.equal(st.numericAnswer(s),key||null)
 console.log('Checked 270 new numeric keys and alternatives, typed formats, 27 lessons and 6 calculator decisions')
 console.log(fresh.length,'new items and',formulas,'KaTeX expressions checked')
}

// Thirty days of mixed results, with a real serialization and restart between days.
{
 let now=Date.UTC(2026,0,1,15),storage={},ids=new Set(),prompts=new Set(),reviews=0
 const Clock=class extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
 function load(){
  const box={...ctx,Date:Clock,window:{addEventListener(){}},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}}
  vm.runInNewContext(src.replace('return {items,make,record','return {dailySet,expose,items,make,record'),box)
  return box.window.study
 }
 for(let i=0;i<3;i++){
  const b={...ctx,window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem:()=>{}}}
  vm.runInNewContext(src.replace('save();showQ()\n}', 'window.round=D.run.set;return;\n}'),b)
  const st=b.window.study, pool=st.challenges()[i].candidates
  st.startChallenge(i)
  assert.equal(new Set(b.window.round.map(x=>x.q.id)).size,5)
  assert(b.window.round.every(x=>pool.includes(x.q)))
 }
 let s=load()
 assert.equal(s.problemSets().length,12)
 assert.deepEqual(Array.from(s.challenges(),t=>t.candidates.length),[112,51,163])
 for(const q of s.challenges()[2].candidates){
  assert.equal(q.academic.difficulty,5)
  assert(q.e.length>80&&q.hints[0])
 }
 s.expose(s.challenges()[0].candidates[0]);s=load()
 assert.deepEqual(Array.from(s.challenges(),t=>t.candidates.length),[111,51,162])
 for(const t of s.problemSets())assert(t.n>=5)
 const skipped=s.problemSets()[0].candidates[0]
 s.expose(skipped);s=load()
 assert(!s.problemSets()[0].candidates.some(q=>q.id===skipped.id))
 for(let d=0;d<30;d++){
  const p=s.layout(20,undefined,['balanced','phone','desktop'][d%3]),used=[]
  for(let i=0;i<10;i++){
   const q=s.selectDaily(p,i,used)
   assert(q&&!ids.has(q.id)&&!prompts.has(q.p)&&q.id!==skipped.id)
   if(!i)assert.equal(q.l+':'+q.s,p.focus)
   if(q.reviewOf){
    assert(ids.has(q.reviewOf))
    const old=s.data.log.find(x=>x.id===q.reviewOf)
    assert.equal(old.academic.code,q.academic.code)
    reviews++
   }
   used.push(q);ids.add(q.id);prompts.add(q.p);s.expose(q)
   const log=s.record(q,q.a[(d+i)%5?0:1],65,'Daily plan')
   assert.equal(log.review,!!q.reviewOf)
  }
  s.data.dailyDone={date:s.day(),lesson:used[0].l,n:10};s.save()
  now+=86400000;s=load()
 }
 assert(reviews>20)
 assert(s.pick(s.ls(0),60).every(q=>!prompts.has(q.p)))
 s.data.seenSAT=s.items.filter(q=>q.academic).map(q=>q.id)
 assert(s.problemSets().every(t=>!t.n))
 assert.equal(s.pick([s.library[10]],10).length,0)
 assert.equal(s.dailySet(s.layout(20)).length,0)
 console.log(ids.size,'distinct daily prompts,',reviews,'new review items, reloads and exhaustion passed')
}

// Check answer keys by substitution or an equivalent expression for each math template.
{
 let tested=0
 const close=(a,b)=>Math.abs(a-b)<1e-7
 ctx.window.extendSAT((id,code,l,s,level,p,answers,why,hint,rule,family)=>{
  if(!/^[AMPG]/.test(code))return
  const i=+id.split('-').pop(),n=i+3,a=i%5+2
  if(family===id||id.startsWith('studio-'))return
  if(family==='rational-exclusion'){assert.equal(answers[0],'There are no real solutions.');tested++;return}
  const number=x=>Number(x.replaceAll('$','').replaceAll('\\pi','').replace(/\\frac\{(\d+)\}\{(\d+)\}/,(_,x,y)=>String(x/y)))
  const works=x=>({
    'linear-group':a*(3*((x+7)/6)-5)+7===a*n+7,
    identity:n*(1+x-(n-a))-a===(n-a)+n*(a+1),
    'parallel-line':x-n===n,
    perpendicular:x+n*a===a+1,
    'linear-offset':(40*a+n-x)/40===(70*a+n-x)/70,
    'linear-change':x/n===(n+2*a-n)/2,
    'parallel-parameter':(x-2)/n===3*a/a,
    'hidden-sum':x===((n+a)/2)**2-((n-a)/2)**2,
    intersection:x+n===(a+2)*n-n,
    'integer-bound':a*n+5-a*x>5&&a*n+5-a*(x+1)<=5,
    'two-bounds':x===Array.from({length:30},(_,j)=>j).filter(j=>3*j+2<=3*(n+a)+2&&7-2*j<7-2*n).length,
    'cross-term':(a-n)**2+(1+n)**2===a*a+1+x+2*n*n,
    powers:x+a===Math.log2(Math.sqrt(8**(2*n))),
    radicals:close(x*Math.sqrt(2),Math.sqrt(2*n*n)+Math.sqrt(2*a*a)),
    tangent:(2*n)**2===4*(x-a-1),
    'root-gap':(2*(n+a))**2-4*x===(2*a)**2,
    'vertex-shift':x===2*(n**2-2*n*n+n*n+a)-n,
    'exponential-time':x===10*n*Math.cbrt(80*n/(10*n))**5,
    composition:x>0&&a*((2*x+n)-n)**2+1===4*a*n*n+1,
    ratio:3*x/8+2*n===5*x/8,
    units:x/(a*100**2)===n/100,
    rate:close(x/(60*n)+x/(120*n),1),
    percent:close(x*1.2*.75,90*n),
    mean:(n*(n+a)-x)/(n-1)===n+a-1,
    weighted:close(((n+40)+x*(n+60))/(1+x),n+56),
    residual:a*n+n+x===(a+1)*n-3,
    prediction:x-a-1===n+2*a+3*((n+7*a)-(n+2*a))/5,
    conditional:close(x*(10*n-5*n),4*n-(n+a)),
    margin:close(x/(a*1000)*100-a,n+40),
    rect:((4*n+2*a)/2)**2-2*x===n*n+(n+a)**2,
    cylinder:(x/(2*a))**2*a===n*n*a,
    similarity:close(((6*n-x)/(6*n))**2,4/9)&&x<6*n,
    exterior:x===n+30,
    altitude:x>0&&x*x===4*n*n,
    complement:close(x*(4*n/Math.hypot(3*n,4*n)),3*n),
    circle:x>0&&(x/2)**2-n*n-a*a===2*n+1-a*a,
    sector:close(x/(n*n),a/(2*n))
  })[family]
  assert.deepEqual(Array.from(answers,v=>works(number(v))),[true,false,false,false],id)
  tested++
 })
 assert.equal(tested,554)
 console.log(tested,'parameterized math answer and distractor checks passed')
}

// Audit fixed SAT items only. Archived courses are outside the SAT taxonomy.
{
 const bank=st.items.filter(q=>q.academic)
 assert.equal(new Set(bank.map(q=>q.p.trim())).size,1287)
 assert.equal(new Set(bank.map(q=>q.id)).size,1287)
 for(const q of bank){
  assert.equal(new Set(q.a.map(x=>x.trim())).size,4,q.id)
  assert(q.e.trim()&&q.a.every(x=>x.trim())&&q.academic.code)
 }
 const storage={}
 function open(){
  const b={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}}
  vm.runInNewContext(src,b)
  return b.window.study
 }
 let s=open()
 const [a,b,c]=s.items.filter(q=>q.academic?.code==='M1')
 s.record(a,a.a[1],120,'Challenge')
 assert(!s.mistakes()[0].last.reason)
 s.tag(0,'Misread the question')
 s=open()
 assert.equal(s.mistakes()[0].last.reason,'Misread the question')
 s.record(b,b.a[0],45,'Practice',null,1)
 assert.equal(s.mistakes()[0].wins,0)
 s.record(c,c.a[0],60,'Practice')
 assert.equal(s.mistakes()[0].wins,1)
 s.record(a,a.a[2],60,'Practice')
 assert.equal(s.mistakes()[0].wins,0)
 assert.equal(s.mistakes()[0].misses.length,2)
 console.log('1287 unique items, notebook classification, reload and recovery passed')
}
for(const [data,exp,expected] of [[[1,7,9,7,1],false,[-2,8,1]],[[2,3,4.5,6.75,10.125],true,[2,1.5]],[[16,8,4,2,1],true,[16,.5]]]){
 const result=st.fitLab(data,exp)
 expected.forEach((v,i)=>assert(Math.abs(result[i]-v)<1e-6))
}
assert.equal(st.items.filter(q=>q.id.startsWith('fresh-lab-')).length,7)
console.log('Academy fits and follow-up coverage passed')

{
 const env={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>k==='satnb'?JSON.stringify({scores:[{m:650,r:650,d:'2026-01-01',domains:['Standard English Conventions']}] }):null,setItem(){}}}
 vm.runInNewContext(src,env)
 const s=env.window.study
 s.data.weekMinutes={[s.day(1)]:45}
 assert.equal(s.weeklyPlan().length,7)
 assert.equal(s.weeklyPlan()[1].minutes,45)
 const q=s.items.find(x=>x.academic)
 const rec=s.record(q,q.a[0],42,'Practice',null,0,'Guess')
 assert.equal(rec.due,s.day(1))
 assert.equal(rec.certainty,'Guess')
 console.log('Weekly plan and confidence scheduling passed')
}
{
 const env={...ctx,window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}}}
 vm.runInNewContext(src,env)
 const s=env.window.study
 for(const rw of [true,false]){
  const pool=s.items.filter(q=>q.academic&&s.reading(s.library[q.l])===rw&&(!rw||q.p.split(/\s+/).length>=25))
  const n=rw?27:22,first=pool.slice(0,n),reserve=pool.slice(n,n*2)
  s.data.modules=[reserve]
  const route=i=>s.routeModule(first.map(q=>({q,answer:q.a[i]})),reserve)
  const high=route(0),low=route(1)
  const score=a=>a.reduce((v,q)=>v+s.instructionalDifficulty(q),0)
  assert(score(high)>score(low))
  for(const next of [low,high]){
   assert.equal(new Set([...first,...next].map(q=>q.p)).size,2*n)
   assert(next.every(q=>s.reading(s.library[q.l])===rw))
  }
  assert.equal(s.pace4([{...first[0],ok:false,seconds:180,answer:'a'}],rw).missed,1)
 }
 console.log('Adaptive routes and pacing passed')
}
{
 const env={...ctx,window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}}}
 vm.runInNewContext(src,env)
 const s=env.window.study,d=s.data
 d.weekly5=Array(7).fill(30)
 d.weekly5[new Date(s.day()+'T12:00:00').getDay()]=0
 d.mockDay=new Date(s.day(1)+'T12:00:00').getDay()
 d.mockAnchor=s.day(1)
 assert.equal(s.schedule5(s.day()),'rest')
 assert.equal(s.weeklyPlan()[1].kind,'mock')
 assert.equal(s.weeklyPlan()[2].minutes,30)
 assert.equal(s.schedule5(s.day(8)),'study')
 assert.equal(s.schedule5(s.day(15)),'mock')
 d.examDate=s.day(17)
 assert.equal(s.schedule5(s.day(15)),'study')
 assert.equal(s.schedule5(d.examDate),'exam')
 d.weekMinutes={[s.day()]:45,[s.day(1)]:0}
 assert.equal(s.weeklyPlan()[0].minutes,45)
 assert.equal(s.schedule5(s.day(1)),'rest')
 console.log('Weekly recurrence, test spacing, rest days, exam day and overrides passed')
}
// No learner history. Check complete forms before either branch is selected.
{
 const env={...ctx,window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}}}
 vm.runInNewContext(src,env)
 const s=env.window.study
 assert.equal(s.packs6().length,8)
 for(const pack of s.packs6())assert(pack.pool.length>=5)
 for(const rw of [true,false]){
  const n=rw?27:22,form=s.form6(rw),first=form.slice(0,n),reserve=form.slice(n)
  assert.equal(form.length,2*n)
  s.data.modules=[reserve]
  const route=choice=>s.routeModule(first.map(q=>({q,answer:q.a[choice]})),reserve)
  const high=route(0),low=route(1)
  for(const section of [first,reserve,high,low]){
   assert.equal(section.filter(q=>q.numeric).length,rw?0:6)
   assert.equal(new Set(section.map(q=>q.academic.domain)).size,4)
   assert.equal(new Set(section.map(q=>q.id)).size,n)
   if(rw)assert(section.every(q=>q.p.split(/\s+/).length>=25))
  }
  for(const second of [reserve,high,low])assert.equal(new Set([...first,...second].map(q=>q.p)).size,2*n)
  const difficulty=mod=>mod.reduce((a,q)=>a+s.instructionalDifficulty(q),0)
  assert(difficulty(high)>difficulty(low))
  delete s.data.modules
 }
 console.log('Fresh full-length forms, domain coverage, response formats and both routes passed')
}
