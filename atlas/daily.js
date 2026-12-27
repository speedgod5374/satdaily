// Derive evidence from the existing journal. No synthetic test attempts.
const dailyMode='Daily plan'
const reading=l=>units.indexOf(l.u)>=4
const key=q=>q.l+':'+q.s
const reasons=['Conceptual misunderstanding','Careless error','Inefficient method','Time pressure']
function classify(q){
 if(!q||q.ok||q.answer==null)return ''
 return '<label class="mistake">What happened? (optional)<select onchange="study.tag('+D.log.indexOf(q)+',this.value)">'+options([['','Leave unclassified'],...reasons.map(x=>[x,x])],q.reason||'')+'</select></label>'
}
function tag(i,v){
 const q=D.log[i]
 if(q&&!q.ok&&(!v||reasons.includes(v))){q.reason=v;save()}
}
function evidence(){
 const logs=new Map, due=new Map
 for(const q of events(0)){
  if(!logs.has(key(q)))logs.set(key(q),[])
  logs.get(key(q)).push(q)
 }
 for(const q of queue(0))due.set(key(q),1)
 return ls(0).flatMap(l=>l.skills.map((name,s)=>{
  const id=l.id+':'+s, rw=reading(l), rows=logs.get(id)||[], recent=rows.slice(-8)
  const n=recent.length, distinct=new Set(recent.map(q=>q.p)).size,days=new Set(recent.map(q=>q.date)).size
  const pace=rw?71:95
  const value=q=>q.ok?1-(q.hintsUsed?0.28:0)-(q.seconds>pace*1.4?0.13:0)-(3-q.d)*.07:0
  const average=a=>sum(a,value)/Math.max(1,a.length)
  const trend=n>=4?average(recent.slice(-2))-average(recent.slice(0,-2)):0
  const misses=recent.filter(q=>!q.ok).length, last=rows.at(-1)
  const retained=recent.some(q=>q.review&&q.ok&&!q.hintsUsed)
  const confidence=distinct<3?'Limited':days>=3&&distinct>=5?'Stronger':'Moderate'
  const stale=last&&last.date<day(-21)
  const strength=average(recent)+.2*trend
  const label=distinct<3?'Insufficient evidence':strength<.55?'Needs work':strength<.8?'Developing':retained&&!stale?'Holding up':'Check retention'
  const focus=S.studyFocus||[]
  const prior=l.u===units[6]&&focus.includes('Conventions')?1.2:l.id===12&&(focus.includes('Math pacing')||focus.includes('Desmos'))?1.1:l.u===units[1] ? .55 : 0
  const need=n?2*(1-strength)+Math.min(1,misses*.35)+(last.ok?0:.65):0
  const weight=need+prior/(1+n)+(+due.has(id))*.9+(n?0:.45)
  const guidance={'Time pressure':'Try a timed first pass, then revisit slow steps.','Careless error':'Check the requested quantity or wording before submitting.','Conceptual misunderstanding':'Review the rule before solving a new example.','Inefficient method':'Compare two solution methods before committing.'}
  const why=guidance[last?.reason]||(misses>=2&&trend<=0?misses+' misses in your last '+n+' attempts.':last&&!last.ok?'Try a new example after a miss.':due.has(id)?'Check what stuck after a break.':last?.hintsUsed?'Try it without a hint.':last?.seconds>pace*1.4?'Try a shorter solution this time.':trend>.2?'Check your recent improvement.':!n&&l.u===units[6]&&focus.includes('Conventions')?'You selected English conventions as a focus.':!n&&l.id===12?'Practice choosing a faster method.':retained?'Test this skill with a different example.':'Build evidence with a fresh example.')
  return {id,l,s,name,rw,n,confidence:stale?'Limited':confidence,label,why,weight,need,misses,trend,retained,last,level:misses>=2&&trend<=0?2:rw&&!n?2:3}
 })).sort((a,b)=>b.weight-a.weight)
}
function layout(minutes,profiles=evidence()){
 const pressure=rw=>profiles.filter(x=>x.rw===rw).slice(0,3).reduce((t,x)=>t+x.need,0)
 const scores=S.scores||[], latest=scores.at(-1)
 const start=latest?Math.max(.4,Math.min(.6,.5+(latest.m-latest.r)/400)):.5
 const ratio=Math.min(.8,Math.max(.2,start+(pressure(true)-pressure(false))*.065))
 const count=Math.round(minutes/2),rw=Math.round(count*ratio),review=Math.max(1,Math.round(count*.2))
 const focus=profiles.find(x=>x.rw===(ratio>=.5))
 const slots=range(count).map(i=>({rw:Math.round((i+1)*rw/count)>Math.round(i*rw/count),review:i>=count-review}))
 // Open with the skill just taught.
 const j=slots.findIndex(x=>x.rw===focus.rw)
 ;[slots[0],slots[j]]=[slots[j],slots[0]]
 // Reserve review slots for whichever section has due work.
 const dueSections=[...new Set(queue(0).map(q=>reading(library[q.l])))]
 for(const [k,r] of dueSections.slice(0,review).entries()){
  const target=count-1-k
  if(slots[target].rw===r)continue
  const other=slots.findIndex((v,i)=>i>0&&i<target&&v.rw===r)
  if(other>0){slots[other].rw=!r;slots[target].rw=r}
 }
 return {minutes,slots,focus:focus.id,rw,review,why:focus.why}
}
function selectDaily(plan,i,used,profiles=evidence()){
 const slot=plan.slots[i],seen=new Set(used.map(q=>q.p)), pool=profiles.filter(x=>x.rw===slot.rw)
 const byId=new Map(pool.map(x=>[x.id,x]))
 const history=new Map(events(0).map(q=>[q.p,q]))
 for(const q of items)if(q.id.startsWith('sat')&&S[q.id.slice(3)]?.n&&!history.has(q.p))history.set(q.p,S[q.id.slice(3)])
 const due=queue(0).filter(q=>byId.has(key(q))&&!seen.has(q.p))
 if(slot.review&&due.length){
  const q=due.sort((a,b)=>byId.get(key(b)).weight-byId.get(key(a)).weight)[0]
  return {...q,tip:q.ok?'Scheduled review to check retention.':'Revisit a previous miss after a break.'}
 }
 const candidates=items.filter(q=>byId.has(key(q)))
 for(const g of make)if(byId.has(key(g)))candidates.push(g.produce(byId.get(key(g)).level))
 const ranked=candidates.filter(q=>!seen.has(q.p)).map(q=>{
  const x=byId.get(key(q)),old=history.get(q.p),times=used.filter(u=>key(u)===x.id).length
  const priority=x.weight+(q.id.startsWith('daily-') ? .25 : 0)-Math.abs(q.d-x.level)*.65-times*.85+(i===0&&x.id===plan.focus?6:0)
    +(old?(slot.review&&old.date<day()&&old.due<=day()?2:-5):0)+(slot.review&&x.n ? .6 : 0)
  return {q,x,priority}
 }).sort((a,b)=>b.priority-a.priority)
 const {q,x}=ranked[0]
 return {...q,tip:slot.review?'Mixed review while no matching item is due.':q.id.startsWith('daily-')&&!x.n?'Practice a shortcut on a harder problem.':x.why}
}
function brief(p){
 const x=evidence().find(x=>x.id===p.focus),l=x.l
 page=2;handlers=[]
 const strategy=l.id===12?'If the coefficients line up, eliminate a variable. For two messy lines, enter both equations in Desmos and tap their intersection. If the question asks for a parameter that gives no solution, compare slopes and intercepts algebraically.':l.u===units[1]?'For a quadratic, use the discriminant to count real roots. To estimate roots, graph the expression in Desmos and tap the x-intercepts.':l.u===units[6]?'Read the sentence without interrupting phrases. In “The list of changes is long,” the subject is “list.” For punctuation, check whether both sides could stand alone.':''
 draw('<div class="stack focus">'+btn('Save & exit',()=>show('Home'),'plain')+'<section class="box stack"><small>Daily lesson · '+p.minutes+' min session</small><h1>'+esc(l.name)+'</h1><p>'+esc(p.why)+'</p><div class="prose">'+math(l.body)+'</div>'+(l.example?'<div class="note">'+math(l.example)+'</div>':'')+(strategy?'<p>'+strategy+'</p>':'')+'<p>'+p.rw+' Reading & Writing · '+(p.slots.length-p.rw)+' Math. The last '+p.review+(p.review===1?' question checks':' questions check')+' retention, starting with due items.</p>'+btn('Start practice',()=>{
  const set=[]
  p.slots.forEach((_,i)=>set.push(selectDaily(p,i,set)))
  begin(set,dailyMode)
 },'primary')+'</section></div>')
}
function unpark(){
 if(D.parked&&!D.run){D.run=D.parked;delete D.parked;save()}
}
function personalized(){
 const plan=layout(20),set=[]
 for(const [i] of plan.slots.entries())set.push(selectDaily(plan,i,set))
 begin(set,'Adaptive practice')
}
function launch(){
 if(D.run?.end||D.modules||D.run?.mode===dailyMode)return resumeSession()
 if(D.run){D.parked=D.run;delete D.run}
 if(D.pausedDaily){D.run=D.pausedDaily;delete D.pausedDaily;C=0;save();return showQ()}
 C=0;D.daily??=layout(D.minutes||20);save();brief(D.daily)
}
function heroDaily(){
 const run=D.pausedDaily||(D.run?.mode===dailyMode?D.run:null),active=D.daily
 const p=active||layout(D.minutes||20),x=evidence().find(x=>x.id===p.focus)
 const complete=!active&&D.dailyDone?.date===day()
 const h=el('section','','feature personal'),copy=node(h,'div')
 node(copy,'small','',complete?'Today’s plan':active?'Continue your plan':'Today’s plan')
 node(copy,'h1','',complete?'Session complete':run?library[run.set[run.k].q.l].name:x.l.name)
 node(copy,'p','',complete?D.dailyDone.n+' questions · '+D.dailyDone.w+' correct':run?'Question '+(run.k+1)+' of '+run.set.length+' · '+p.minutes+' min':p.why)
 const controls=node(copy,'div','dailyControls')
 if(!active&&!complete){
  const sel=node(controls,'select')
  sel.setAttribute('aria-label','Study duration')
  sel.innerHTML=options([10,20,30,45].map(v=>[v,v+' min']),p.minutes)
  sel.onchange=()=>{D.minutes=+sel.value;save();show('Home')}
 }
 const busy=D.run?.end||D.modules
 node(controls,'button','',busy?'Resume open set':complete?'View progress':active?'Resume plan':'Start plan').onclick=complete&&!busy?()=>show('Progress'):launch
 h.insertAdjacentHTML('beforeend',illustrate(artworkKey(x.l.u,x.l.name,x.l.lab),'featureArt'))
}
function report(parent){
 const box=node(parent,'div','card skillReport')
 node(box,'h2','','Skill evidence')
 const profile=node(box,'details')
 node(profile,'summary','','Learner profile')
 const last=(S.scores||[]).at(-1)
 node(profile,'p','',last?'Latest recorded score · '+(last.m+last.r)+' · Math '+last.m+' · Reading & Writing '+last.r:'Add a practice-test score to tailor your initial section balance.')
 node(profile,'button','textAction',last?'Record another score':'Add score').onclick=()=>addScore(()=>show('Progress'))
 const baseline=S.atlasBaseline
 if(baseline&&Number.isInteger(baseline.mathCorrect)&&Number.isInteger(baseline.rwCorrect))node(profile,'p','','Baseline accuracy · Math '+baseline.mathCorrect+'/'+baseline.mathCount+' · Reading & Writing '+baseline.rwCorrect+'/'+baseline.rwCount)
 node(profile,'p','','Choose your study priorities. These preferences stay on this device.')
 for(const name of ['Conventions','Math pacing','Desmos']){
  const label=node(profile,'label','skillLine'),input=node(label,'input')
  input.type='checkbox';input.checked=(S.studyFocus||[]).includes(name)
  label.append(' '+name)
  input.onchange=()=>{const f=new Set(S.studyFocus||[]);input.checked?f.add(name):f.delete(name);S.studyFocus=[...f];localStorage.setItem(KEY,JSON.stringify(S))}
 }
 node(profile,'p','','Milestones · 1500, 1550 and 1600. Only practice attempts count toward skill estimates.')
 const list=evidence(),more=node(box,'details')
 node(more,'summary','',list.filter(x=>x.n).length+' of '+list.length+' skills attempted')
 node(more,'p','','Estimates use up to eight recent attempts. Confidence grows with different questions and study days. Hints, difficulty, pace and delayed review affect recommendations.')
 for(const x of list){
  const row=node(more,'div','skillLine')
  node(row,'b','',x.l.name+' · '+x.name)
  node(row,'div','',x.label+(x.n?' · '+x.confidence.toLowerCase()+' confidence':''))
  if(x.n)node(row,'small','',x.why)
 }
}
// A small bridge from routine algebra to parameter questions.
item(library[12],1,3,'The system $6x-4y=9$ and $(k+1)x-10y=20$ has no solution. What is $k$?',['14','15','16','11'],'Multiply the first equation by $2.5$. The left sides match when $k+1=15$, but $22.5$ differs from $20$. The lines are parallel and distinct.','daily-parallel',{hints:['Match the coefficients of $y$ first.'],methods:['In Desmos, use a slider for $k$ to look for parallel lines. Check the exact ratio algebraically.']})
item(library[3],1,3,'For exactly one real value of $x$, $3(x-4)^2=2x+k$. What is $k$?',['$-25/3$','$-8$','$25/3$','$-26/3$'],'Let $u=x-4$. Then $3u^2-2u-8-k=0$. Set its discriminant $4+12(8+k)$ equal to zero.','daily-tangent',{hints:['A repeated root makes the discriminant zero.'],methods:['Graph $y=3(x-4)^2-2x$ in Desmos. The minimum gives $k$. Use algebra for the exact fraction.']})
item(library[2],0,3,'The roots of $x^2-14x+c=0$ differ by 6. What is $c$?',['40','49','33','24'],'Their midpoint is $7$, so the roots are $4$ and $10$. Their product is $40$.','daily-roots',{hints:['The axis of symmetry lies halfway between the roots.']})
item(library[12],0,3,'If $3(x+2y)+2(x-y)=31$ and $x+2y=7$, what is $2x+y$?',['12','5','17','10'],'Substitute $7$ for the first group to get $x-y=5$. Add the groups to find $2x+y=12$ without solving for either variable.','daily-groups',{hints:['Treat each parenthesized expression as a single variable.']})
