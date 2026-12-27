const vm=require('vm'),fs=require('fs'),html=fs.readFileSync('../index.html','utf8')
let src=html.slice(html.indexOf('const Q='),html.indexOf('Object.defineProperty(window,\'handlers')).replace('return {heroDaily','return {items,make,record,evidence,layout,selectDaily,satAnswer')
let ctx={clearInterval,window:{addEventListener(){}},document:{addEventListener(){}},localStorage:{getItem(){},setItem(){}},matchMedia:()=>({matches:false}),console}
vm.runInNewContext(src,ctx)
let st=ctx.window.study
const assert=require('node:assert/strict')
assert.equal(st.layout(20).rw,5)
assert(st.evidence().every(x=>x.label==='Insufficient evidence'))
for(const minutes of [10,20,30,45]){
 const p=st.layout(minutes),set=[]
 p.slots.forEach((_,i)=>set.push(st.selectDaily(p,i,set)))
 assert.equal(new Set(set.map(q=>q.p)).size,p.slots.length)
 assert.equal(set.filter(q=>st.library[q.l].u&&['Craft & structure','Expression of ideas','Standard English conventions','Information & ideas'].includes(q.domain)).length,p.rw)
 console.log(minutes,set.map(q=>q.l+'/'+q.d).join(' '))
}
const qs=st.items.filter(q=>q.l===12&&q.s===1)
for(const q of qs.slice(0,3))st.record(q,q.a[1],140,'Practice')
assert(st.layout(20).rw<5)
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
const storage={satnb:JSON.stringify({scores:[{type:'Baseline',d:'2025-01-01',m:710,r:660},{type:'Test',d:'2025-02-01',m:760,r:700}],lv:{3:true}}),'folio.v1':JSON.stringify({log:[],done:{12:true},course:0,tests:[],run:{mode:'Practice',id:15,c:0}})}
const migration=html.slice(html.indexOf('if(!S.atlasMigration)'),html.indexOf('S.onboarded||study.data.log'))
for(let n=0;n<2;n++){
 const sandbox={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}}
 vm.runInNewContext(src+'\n'+migration,sandbox)
 const data=sandbox.window.study.data,s=JSON.parse(storage.satnb)
 assert.equal(s.scores.length,2)
 assert.equal(s.scores[0].d,'2025-01-01')
 assert.equal(s.scores[1].m,760)
 assert(s.lv[3]&&data.done[12]&&!data.log.length)
 data.parked=data.run;data.run={mode:'Daily plan',id:16}
 sandbox.window.study.leave()
 assert.equal(data.pausedDaily.id,16)
 assert.equal(data.run.id,15)
}
const fresh={...ctx,window:{addEventListener(){}},localStorage:{getItem(){},setItem(k,v){if(k==='satnb')assert(!JSON.parse(v).scores)}}}
vm.runInNewContext(src+'\n'+migration,fresh)
console.log('Migration, no seeded score, and saved set isolation passed')
const prefs={satnb:JSON.stringify({scores:[{m:780,r:630,d:'2025-03-01'}],atlasBaseline:{focus:['Conventions','Desmos']}})}
const profileCase={...ctx,window:{addEventListener(){}},localStorage:{getItem:k=>prefs[k],setItem:(k,v)=>prefs[k]=v}}
vm.runInNewContext(src+'\n'+migration,profileCase)
assert.equal(profileCase.window.study.layout(20).rw,6)
assert.equal(profileCase.window.study.evidence()[0].l.u,'Standard English conventions')
assert.equal(profileCase.window.study.data.log.length,0)
assert.deepEqual(JSON.parse(prefs.satnb).studyFocus,['Conventions','Desmos'])
console.log('Locally supplied score and focus adapt the plan without fabricated attempts')
