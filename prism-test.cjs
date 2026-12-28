const vm=require('vm'),fs=require('fs'),html=fs.readFileSync('study.html','utf8')
let src=html.slice(html.indexOf('const Q='),html.indexOf('Object.defineProperty(window,\'handlers')).replace('return {heroDaily','return {items,make,record,evidence,layout,selectDaily,satAnswer')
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
assert.equal(st.selectDaily(plan,i,[]).id,qs[0].id)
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
