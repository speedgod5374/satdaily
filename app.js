const $=id=>document.getElementById(id);
const icons={home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3"/>',practice:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',progress:'<path d="M4 19V5m0 14h17M8 15l4-5 4 2 5-7"/>',library:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zm0 0v15"/>',sliders:'<path d="M4 7h16M4 17h16"/><circle cx="8" cy="7" r="3" fill="white"/><circle cx="16" cy="17" r="3" fill="white"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chevron:'<path d="m9 6 6 6-6 6"/>',pencil:'<path d="m4 16 12-12 4 4L8 20H4zM14 6l4 4"/>',spark:'<path d="m12 2 2 7 7 3-7 2-2 8-2-8-7-2 7-3z"/>',check:'<path d="m5 12 4 4L19 6"/>',flag:'<path d="M5 21V4c4-4 9 4 14 0v11c-5 4-10-4-14 0"/>',back:'<path d="m15 18-6-6 6-6"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>'};
Object.assign(icons,{
 history:'<path d="M3 4v5h5M3 9a9 9 0 1 1 .7 8M12 7v5l3.5 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 practice:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
 progress:'<path d="M4 19v-5m6 5V9m6 10V5m4 14H2"/>',
 home:'<path d="M3 10.5q0-1.3 1-2.1l6.5-5a2.5 2.5 0 0 1 3 0l6.5 5q1 .8 1 2.1V19a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2Z"/>',
 plan:'<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/>'
})
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg>';
Object.assign(icons,{training:'<path d="M3 10v4m3-8v12m12-12v12m3-8v4M6 12h12"/>',tests:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6M9 10h6m-6 4h6"/>',more:'<path d="M4 12h1m6 0h1m6 0h1" stroke-width="3"/>'})
const nav=[['home','Today'],['plan','Plan'],['library','Learn'],['practice','Practice'],['training','Training'],['tests','Tests'],['progress','Progress']]
const phone=[nav[0],nav[2],nav[3],nav[4],['more','More']]
const subjectSymbols={
 math:'<path d="M3 13l3-1 3 7L13 5h8M15 11l6 6m0-6-6 6"/>',
 rw:'<path d="M12 6.5C9 4.6 5.7 4.3 3 5v13c3-.8 6-.3 9 1.5 3-1.8 6-2.3 9-1.5V5c-2.7-.7-6-.4-9 1.5ZM12 6.5v13M6 9l3 .6M6 12.5l3 .6M15 9.6l3-.6M15 13.1l3-.6"/>'
};
const shape=type=>'<span class="shape '+type+'" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(subjectSymbols[type]||icons[type]||icons.practice)+'</svg></span>';
function renderNav(){for(const id of ['nav','mobileNav'])$(id).innerHTML=(id==='nav'?nav:phone).map(([key,label])=>'<button data-page="'+key+'" class="'+(current===key?'active':'')+'" '+(current===key?'aria-current="page"':'')+'>'+icon(key)+'<span>'+label+'</span></button>').join('');document.querySelectorAll('[data-page]').forEach(e=>e.onclick=()=>go(e.dataset.page))}
function header(title,subtitle='',action=''){return '<div class="heading"><div><h1>'+title+'</h1>'+(subtitle?'<p>'+subtitle+'</p>':'')+'</div>'+action+'</div>'}
const points=q=>q.m+q.r
function scoreDate(q){
 return /^\d{4}-\d\d-\d\d$/.test(q.d)?new Date(q.d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'Undated'
}
function scoreDial(total){
 const fraction=Math.max(0,Math.min(1,(total-400)/1200))
 const at=(t,r)=>{const a=(142+256*t)*Math.PI/180;return [100+r*Math.cos(a),100+r*Math.sin(a)]}
 const tick=(i,n)=>{const a=at(i/n,71),b=at(i/n,89);return '<path d="M'+a.join(' ')+'L'+b.join(' ')+'" stroke="'+(i/n<=fraction&&total?(total>=state.goal?'var(--good)':'var(--goal-progress)'):'var(--track)')+'"/>'}
 const [x,y]=at(fraction,80),[gx,gy]=at((state.goal-400)/1200,98)
 return `<div class="dial" role="img" aria-label="SAT scale 400 to 1600. ${total?'Score '+total+'. ':''}Goal ${state.goal}"><svg viewBox="0 0 200 164" aria-hidden="true"><g stroke-width="4.4" stroke-linecap="round">${Array.from({length:53},(_,i)=>tick(i,52)).join('')}</g><circle cx="${gx}" cy="${gy}" r="4" fill="var(--target)"/>${total?'<circle cx="'+x+'" cy="'+y+'" r="8" stroke="white" stroke-width="3" fill="'+(total>=state.goal?'var(--good)':'var(--marker)')+'"/>':''}</svg><div>Goal<strong>${state.goal}</strong></div></div>`
}
function scoreCard(){
 const q=state.score,t=q&&points(q),n=state.history.length
 const section=(type,name,v)=>`<div class="part ${type}">${shape(type)}<span>${name}</span><strong>${v??'—'}<small> / 800</small></strong><div><i style="width:${v?(v-200)/6:0}%"></i></div></div>`
 return `<section class="card score-card overview"><div class="score-tools"><h2>${n>1?'Latest Score':n?'Baseline Score':'Practice Score'}</h2><div>${n?'<button onclick="openHistory()" aria-label="View score history">'+icon('history')+'</button>':''}<button onclick="openScore()" aria-label="Record score">${icon('plus')}</button></div></div>
 <div class="reading-total"><div><div class="total-value">${t??'—'}</div>${q?'<div class="gap-note'+(t>=state.goal?' reached':'')+'">'+(t>=state.goal?'Goal reached':(state.goal-t)+' points to goal')+'</div><small>'+scoreDate(q)+'</small>':'<small>No practice test recorded.</small>'}</div>${scoreDial(t)}</div>
 <div class="breakdown">${section('math','Math',q?.m)}${section('rw','Reading &amp; Writing',q?.r)}</div></section>`
}
function openHistory(){
 const list=state.history, recent=list.slice(-8),n=recent.length
 const coords=recent.map((q,i)=>[n===1?172:38+i*270/(n-1),138-(points(q)-400)/10])
 const chart=n<2?'<p class="muted">Record another test to see your score trend.</p>':`<svg class="trend" viewBox="0 0 320 158" role="img" aria-label="Last ${n} tests in chronological order, spaced by test"><g fill="#63666b" font-size="12">${[400,800,1200,1600].map(v=>'<text y="'+(182-v/10)+'">'+v+'</text><path d="M36 '+(178-v/10)+'h276" stroke="#e7e7ef"/>').join('')}</g><polyline points="${coords.map(c=>c.join(',')).join(' ')}" fill="none" stroke="#34383d" stroke-linejoin="round" stroke-width="3"/>${coords.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#34383d" stroke="white" stroke-width="2"/>').join('')}</svg>`
 $('historyBody').innerHTML=chart+'<table><thead><tr><th>Test date</th><th>Math</th><th>R&amp;W</th><th>Total</th></tr></thead><tbody>'+list.slice().reverse().map(q=>'<tr><td>'+scoreDate(q)+'</td><td>'+q.m+'</td><td>'+q.r+'</td><td><b>'+points(q)+'</b></td></tr>').join('')+'</tbody></table>'
 $('historyDialog').showModal()
}
function accuracyChart(){const n=state.done,yes=n?Math.max(0,Math.min(100,state.correct/n*100)):0;return '<div class="accuracy-chart"><div class="accuracy-track" role="img" aria-label="'+state.correct+' correct, '+Math.max(0,n-state.correct)+' incorrect">'+(n?'<i class="yes" style="width:'+yes+'%"></i><i class="no" style="width:'+(100-yes)+'%"></i>':'')+'</div><div class="accuracy-legend"><span><i></i>'+state.correct+' correct</span><span><i class="no"></i>'+Math.max(0,n-state.correct)+' incorrect</span></div></div>'}
function sectionChart(){const q=state.score;return '<section class="card"><div class="card-head"><h2>Section Scores</h2><small>200–800 scale</small></div>'+(q?'<div class="section-chart">'+[['math','Math',q.m],['rw','Reading & Writing',q.r]].map(([type,label,v])=>'<div class="section-score '+type+'">'+shape(type)+'<span class="label">'+label+'</span><strong>'+v+'</strong><div class="bar" role="img" aria-label="'+label+': '+v+' of 800"><i style="width:'+((v-200)/6)+'%"></i></div></div>').join('')+'</div>':'<p class="muted">No practice-test score recorded.</p><button class="textbtn" onclick="openScore()">Record Score</button>')+'</section>'}
function activityCard(){return '<section class="card activity-card"><div class="card-head"><h2>Practice activity</h2><button class="textbtn" onclick="go(\'progress\')">Details</button></div><div class="metrics"><div class="metric"><small>Questions</small><b>'+state.done+'</b></div><div class="metric"><small>Accuracy</small><b>'+(state.done?Math.round(state.correct/state.done*100)+'%':'—')+'</b></div></div>'+accuracyChart()+'<small class="section-gap" style="display:block">SAT practice recorded on this device.</small></section>'}
function home(){
 return header("Today")+`<div class="desk dashboard-grid">
 <div class="study-column">${countdown5()}${dashboardPlan()}${pathsCard()}</div>
 <div class="score-column">${scoreCard()}${scoreTrend()}${dashboardMetrics()}</div>
 <div class="activity-pair">${weekly()}${heatmap()}</div></div>`+note()
}
function progress(){return header('Your Progress','','<button class="subtle" onclick="enterStudy(\'stats\')">Analytics</button>')+'<div class="columns"><div class="stack">'+scoreCard()+'<section class="card"><h2>Practice Performance</h2><div class="metrics section-gap"><div class="metric"><small>Questions Answered</small><b>'+state.done+'</b></div><div class="metric"><small>Correct</small><b>'+state.correct+'</b></div></div>'+accuracyChart()+'<p class="muted section-gap">Your baseline score remains separate from practice results.</p></section>'+sectionChart()+'</div><div class="stack"><section class="card"><h2>Score Milestones</h2><div class="timeline milestone-list section-gap">'+[1500,1550,1600].map((v,i)=>'<div class="event '+(state.score&&points(state.score)>=v?'milestone-reached':state.goal===v?'milestone-target':'milestone-ahead')+'"><div class="event-time"><strong>'+v+'</strong></div><div class="event-main"><h3>'+['First milestone','Next milestone','Final goal'][i]+'</h3><small>'+(state.score?(points(state.score)>=v?'Milestone achieved':(v-points(state.score))+' points to go'):'No score recorded')+'</small></div><span class="pill">'+(state.score&&points(state.score)>=v?'Reached':state.goal==v?'Target':'Ahead')+'</span></div>').join('')+'</div></section><section class="card"><h2>Review Priorities</h2>'+(state.review.length?[...new Set(state.review)].map(x=>'<div class="event review"><div></div><div class="event-main"><h3>'+x+'</h3></div><span class="pill">Review</span></div>').join(''):'<p class="empty-note">Answer questions to build your review list.</p>')+'<button class="textbtn" onclick="enterStudy(\'review\')">Review mistakes</button></section></div></div>'}
let engine,st,d,state={},current='home',planData,focus,profiles,completed
const modeMap={auto:'auto',math:'desktop',rw:'phone',balanced:'balanced'}
const safe=x=>st.esc(String(x))
function connectStudy(w){
 engine=w;st=w.study;d=st.data
 if(!localStorage.getItem('prism-integrated')){
 let old={};try{old=JSON.parse(localStorage.getItem('prism-demo'))||{}}catch{}
 d.minutes??=parseInt(old.duration)||20;d.deviceMode??=modeMap[old.focus]||'auto'
 if(old.goal&&!w.profile.target)w.profile.target=+old.goal
 st.save();w.persistProfile();localStorage.setItem('prism-integrated','1')
 }
 if(document.body.classList.contains('studying'))document.body.classList.remove('studying')
 renderNav();render()
}
function sync(){
 const log=st.events(0)
 state={goal:engine.profile.target||1600,history:(engine.profile.scores||[]).filter(q=>Number.isInteger(q.m)&&Number.isInteger(q.r)&&q.m>=200&&q.m<=800&&q.r>=200&&q.r<=800).sort((a,b)=>String(a.d||'').localeCompare(String(b.d||''))),done:log.length,correct:log.filter(a=>a.ok).length,review:st.queue(0,true).map(q=>safe(st.library[q.l].name)).slice(0,4)}
 state.score=state.history.at(-1)||null
 profiles=st.evidence();planData=d.daily||st.layout(st.minutesFor(),profiles);focus=profiles.find(x=>x.id===planData.focus)||profiles[0]
 completed=!d.daily&&d.dailyDone?.date===st.day()
 $('sideGoal').textContent='Goal: '+state.goal
 const ring=document.querySelector('.small-orbit');if(ring){const pct=state.score?Math.max(0,Math.min(100,(points(state.score)-400)/(state.goal-400)*100)):0;ring.style.setProperty('--goal-fill',pct+'%');ring.style.setProperty('--ring-fill',pct===100?'var(--good)':'var(--goal-progress)');ring.setAttribute('aria-hidden','true')}
 document.querySelector('.date').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})
}
function go(page){current=page;renderNav();render();$('crumb').textContent=nav.find(n=>n[0]===page)?.[1]||'More';window.scrollTo(0,0)}
function closeStudy(){leaveStudyFor(current)}
function leaveStudyFor(page){st.leave();document.body.classList.remove('studying');engine.document.getElementById('m').replaceChildren();go(page)}
function prismNav(tab){const active=({Home:current,Learn:'library',Practice:current,Review:'practice',Progress:'progress',Settings:''})[tab];return '<div class="prism-nav-brand">'+document.querySelector('.brand').innerHTML+'</div>'+[...nav,['more','More']].map(([key,label])=>'<button data-prism-page="'+key+'" '+(active===key?'aria-current="page"':'')+'>'+icon(key)+'<span>'+label+'</span></button>').join('')+'<div class="prism-nav-goal">Goal: '+state.goal+'</div>'}
function enterStudy(action,id){
 if(action==='score')return openScore()
 if(action==='history')return openHistory()
 if(action==='more')return go('tests')
 engine.scrollTo(0,0)
 if(action!=='resume'&&action!=='daily')st.select(0)
 const routes={saved:()=>st.restoreSet(id),retention:()=>st.lesson(st.library[id]),bank:()=>st.bankPage(id||{}),reports:()=>st.reports(id||''),diag:st.diagnostic,full:st.fullSAT,guided:st.pilotStart,training:()=>st.training(id),notebook:()=>st.notebook(),challenge:()=>st.startChallenge(id),sets:()=>st.startSet(id),daily:st.launch,resume:st.resume,adaptive:st.adaptive,custom:()=>st.go(2,0),timed:()=>st.go(3,0),stats:()=>st.go(4,0),mastery:()=>engine.show('Progress'),review:()=>engine.show('Review'),more:()=>engine.show('Tests'),library:()=>st.go(1,0),lesson:()=>st.lesson(st.library[id]),backup:st.settings,settings:()=>engine.show('Settings')}
 routes[action]()
 if(engine.document.getElementById('m').childElementCount){document.body.classList.add('studying');engine.focus()}else closeStudy()
}
function row(title,sub,action,id,type='rw'){
 if(action!=='lesson')type=({daily:'practice',resume:'practice',adaptive:'practice',custom:'sliders',review:'bookmark',timed:'clock',more:'library'})[action]||type
 const label=title.replace(/\b[a-z]+\b/g,(w,i)=>i&&['a','an','of','to','and','in','the','for','with','on','or','at','by'].includes(w)?w:w[0].toUpperCase()+w.slice(1))
 const detail=action==='saved'||action==='retention'?sub:action==='sets'||action==='training'||action==='challenge'?sub:action==='review'&&sub.includes('retention checks')?sub.split(' ')[0]+' planned':action==='review'? [st.queue(0).length+' due',st.queue(0,true).length?st.queue(0,true).length+' mistake'+(st.queue(0,true).length===1?'':'s'):''].filter(Boolean).join(' · '):action==='daily'?sub.split(' questions')[0]+(sub.startsWith('Question ')?'':sub.startsWith('1 ')?' question':' questions'):action==='lesson'&&sub.startsWith('Completed · ')?'Completed':action==='lesson'&&sub.includes(' evidence')&&sub.includes(' · ')?sub.split(' · ')[0]:''
 return `<button class="subject-link" onclick="enterStudy('${action}',${id??0})">${shape(type)}<h3>${safe(label)}</h3>${detail?'<span class="row-count">'+safe(detail)+'</span>':''}${icon('chevron')}</button>`
}
function note(){return '<button class="textbtn backup-link" onclick="enterStudy(\'backup\')">Export or restore progress</button>'}
function sessionCard(){
 const p=planData,r=d.pausedDaily||(d.run?.mode==='Daily plan'?d.run:null)
 return `<section class="card today-card"><h2>${completed?'Session Complete':r?'Session in Progress':'Next Session'}</h2><div class="session-result">${completed?d.dailyDone.w+' of '+d.dailyDone.n+' correct':r?'Question '+(r.k+1)+' of '+r.set.length:p.minutes+' min · '+p.slots.length+' questions'}</div><button class="primary wide" onclick="enterStudy('daily')">${d.daily?'Resume Plan':completed?'Practice Again':'Start Session'}</button></section>`
}
function scheduleCard(){
 const p=planData
 return `<section class="card schedule-card"><div class="card-head"><h2>Today’s Plan</h2><button class="textbtn" onclick="openPrefs()">Adjust</button></div><p class="reason3">${safe(p.why)}</p>${row(focus.l.name,p.why,'lesson',focus.l.id,focus.rw?'rw':'math')}${row('Targeted practice',(p.slots.length-p.review)+' questions selected by skill and difficulty','daily',0,'math')}${row('Spaced review',p.review+' retention checks · '+st.queue(0).length+' due today','review')}</section>`
}
function pathsCard(){return '<section class="card paths-card"><div class="card-head"><h2>Continue Learning</h2><button class="textbtn" onclick="go(\'library\')">All Lessons</button></div>'+st.plan(0).slice(0,2).map(l=>row(l.name,l.u,'lesson',l.id,profiles.find(x=>x.l.id===l.id)?.rw?'rw':'math')).join('')+'</section>'}
function setMinutes(date,v){
 const times=d.weekMinutes??={}
 for(const key of Object.keys(times))if(key<st.day())delete times[key]
 if(+v===-1)delete times[date];else times[date]=+v;st.save();render()
}
function plan(){
 const x=focus
 return header('Study Plan')+`<div class="columns"><div class="stack">${countdown5()}${special5()||sessionCard()}${weekCard()}</div><div class="stack">${special5()?'':scheduleCard()}<section class="card"><h2>Skill Priorities</h2>${profiles.slice(0,5).map(x=>row(x.name,x.why,'lesson',x.l.id,x.rw?'rw':'math')).join('')}</section>${retentionCard()}</div></div>`
}
function retentionCard(){
 const due=st.queue(0),held=profiles.filter(x=>x.label==='Holding up')
 const pending=profiles.filter(x=>x.label==='Check retention')
 return `<section class="card road3"><h2>Retention</h2><p>${held.length} holding up · ${pending.length} need a later check</p>${due.length?row('Spaced review',due.length+' due','review'): '<p>No reviews due today.</p>'}${held.concat(pending).slice(0,4).map(x=>row(x.name,x.label,'retention',x.l.id,x.rw?'rw':'math')).join('')}</section>`
}
function roadCard(){
 const q=state.score,best=Math.max(0,...state.history.map(points)),goal=state.goal
 const targets=[...new Set([1500,1550,goal].filter(x=>x<=goal))]
 const last=state.history.at(-2)
 const change=(k)=>!last?'':(q[k]-last[k]>=0?' +':' ')+(q[k]-last[k])
 return `<section class="card road3"><div class="card-head"><h2>Road to ${goal}</h2><button class="textbtn" onclick="openScore()">Record score</button></div>
 ${q?`<p>Latest ${points(q)} · Best ${best}</p><p>Math ${q.m}${change('m')} · Reading &amp; Writing ${q.r}${change('r')}${last?' vs. previous test':''}</p>`:'<p>Record a Bluebook test to track your milestones.</p>'}
 <div class="targets3">${targets.map(t=>`<div><strong>${t}</strong><span>${best>=t?'Reached':q?(t-points(q))+' to go':'—'}</span></div>`).join('')}</div>
 ${q?`<button class="textbtn" onclick="reviewScore()">Review Bluebook results</button>${(q.domains||[]).map(domain=>`<button class="domain3" onclick="enterStudy('bank',{domain:this.textContent,status:'Unseen'})">${safe(domain)}</button>`).join('')}`:''}</section>`
}
function reviewScore(){
 if(!state.score)return openScore()
 const dlg=$('analysis3')
 $('test3').innerHTML=state.history.map((q,i)=>'<option value="'+i+'">'+safe(scoreDate(q))+' · '+points(q)+'</option>').join('')
 $('test3').value=state.history.length-1;loadReport();dlg.showModal()
}
function loadReport(){
 const q=state.history[+$('test3').value]
 const domains=[...new Set(Object.values(st.curriculum).map(x=>x.domain))]
 $('domains3').innerHTML=domains.map(name=>`<label><input type="checkbox" value="${safe(name)}" ${q.domains?.includes(name)?'checked':''}>${safe(name)}</label>`).join('')
 $('report3').textContent='Math '+q.m+' / 800 · Reading & Writing '+q.r+' / 800'
}
function saveReport(){
 const q=state.history[+$('test3').value]
 q.domains=[...$('domains3').querySelectorAll('input:checked')].map(x=>x.value)
 engine.persistProfile();$('analysis3').close();render()
}
const tools25=[['Question Bank','bank'],['Mistake Notebook','notebook'],['Session Reports','reports'],['Desmos Academy','training',0],['Speed Training','training',1],['Vocabulary Lab','training',2],['Concept Transfer','training',3]]
function training(){
 const modes=['Desmos Academy','Speed Training','Vocabulary Lab','Concept Transfer']
 const info=[Object.values(d.labPass||{}).filter(Boolean).length+' / 7 labs complete','Timed Math and Reading & Writing','Context questions and recall','New problems for past mistakes']
 const art=['<path d="M0 0 Q50 138 100 0 M0 86L100 53"/>','<circle cx="50" cy="45" r="32"/><path d="M50 45L68 26M45 5H55M50 5V13"/>','<path d="M8 20Q30 13 50 25Q70 13 92 20V69Q70 62 50 74Q30 62 8 69ZM50 25V74M18 33L39 36M18 44L39 47M61 36L82 33M61 47L82 44"/>','<path d="M10 25H28C48 25 52 64 72 64H90M10 64H28C48 64 52 25 72 25H90M78 13L90 25L78 37M78 52L90 64L78 76"/>']
 return header('Training')+'<div class="hub25">'+modes.map((name,i)=>`<button onclick="enterStudy('training',${i})"><svg viewBox="0 0 100 90" aria-hidden="true">${art[i]}</svg><strong>${name}</strong><span>${info[i]}</span></button>`).join('')+'</div>'
}
function tests(){return header('Tests')+`<div class="columns"><section class="card"><h2>Assessments</h2>${savedRows(true)}${d.modules||st.pending?row('Resume test or session','','resume'):''}${row('Diagnostic','','diag',0,'practice')}${row('Timed sets','','timed',0,'clock')}${row('Adaptive practice test','','full',0,'tests')}</section><section class="card"><h2>Bluebook</h2><button class="textbtn" onclick="reviewScore()">Review results</button>${row('Record score','','score',0,'progress')}${row('Test history','','history',0,'plan')}<a class="textbtn" href="https://bluebook.collegeboard.org/" target="_blank" rel="noopener">Open Bluebook ↗</a></section></div>`}
function more(){return header('More')+'<section class="card">'+nav.map(([key,title])=>`<button class="subject-link" onclick="go('${key}')">${shape(key)}<h3>${title}</h3>${icon('chevron')}</button>`).join('')+'</section>'}
function savedRows(tests=false){
 return (d.savedSets||[]).map(({run,modules},i)=>tests&&!modules&&!run?.end?'':row('Resume '+(run?.mode||'Practice test'),run?'Q'+(run.k+1)+' / '+run.set.length:'Module '+(5-modules.length),'saved',i,'practice')).join('')
}
function practice(){
 const sets=st.problemSets()
 const list=rw=>sets.filter(t=>t.rw===rw).map(t=>t.n?row(t.name,t.n+' Q'+(t.minutes?' · '+t.minutes+' min':''),'sets',t.id,rw?'rw':'math'):'<div class="subject-link">'+shape(rw?'rw':'math')+'<h3>'+safe(t.name)+'</h3><span class="row-count">All seen</span></div>').join('')
 return header('Practice')+`<div class="practice-list"><section class="card">${savedRows()}${st.pending?row('Resume '+st.pending,'Continue your saved set','resume'):''}${d.pausedDaily?row('Resume Daily Plan',focus.l.name,'daily'):''}${row('Adaptive practice','A mixed set based on recent performance','adaptive')}${row('Custom practice','Choose skills, difficulty and length','custom',0,'math')}${row('Spaced review',st.queue(0).length+' due · '+st.queue(0,true).length+' mistakes','review')}${row('Guided practice','','guided',0,'library')}</section>
 <section class="card"><h2>Question Library</h2>${row('Question Bank','','bank',0,'library')}${row('Mistake Notebook','','notebook',0,'bookmark')}${row('Session Reports','','reports',0,'progress')}</section>
 <section class="card"><h2>Challenge</h2>${st.challenges().map(t=>t.n?row(t.name,t.n+' Q','challenge',t.id,['math','rw','practice'][t.id]):'<p>'+safe(t.name)+' · All seen</p>').join('')}</section>
 <section class="card"><h2>Math Problem Sets</h2>${list(false)}</section>
 <section class="card"><h2>Reading &amp; Writing Sets</h2>${list(true)}</section></div>`}
function library(){const pool=st.ls(0);return header('Learning Library','')+'<div class="columns">'+[true,false].map(rw=>'<section class="card"><h2>'+(rw?'Reading & Writing':'Math')+'</h2>'+pool.filter(l=>profiles.find(x=>x.l.id===l.id)?.rw===rw).map(l=>row(l.name,(d.done[l.id]?'Completed · ':'')+l.u,'lesson',l.id,rw?'rw':'math')).join('')+'</section>').join('')+'</div>'}
function render(){
 sync();$('view').innerHTML=({home,plan,practice,progress,library,training,tests,more}[current])()
 if(current==='progress')$('view').querySelector('.columns').insertAdjacentHTML('beforebegin','<div class="columns roadGrid">'+weekly5()+'<section class="card">'+row('Session Reports','','reports',0,'progress')+row('Mistake Notebook','','notebook',0,'bookmark')+'</section></div>')
 if(current==='progress')$('view').querySelector('.columns').insertAdjacentHTML('afterend','<div class="columns roadGrid">'+roadCard()+retentionCard()+readiness4()+compare5()+'</div>'+insightCards());
 if(current==='progress'&&$('cmp0')){$('cmp0').value=state.history.length-2;$('cmp1').value=state.history.length-1;compareScores5()}
 if(current==='progress')$('view').insertAdjacentHTML('beforeend','<div class="desk analytics-grid"><div class="activity-pair">'+weekly()+heatmap()+'</div>'+scoreTrend()+'</div>'+note());
 if(current==='progress')$('view').querySelector('.stack:last-child').insertAdjacentHTML('afterbegin','<section class="card"><h2>Skill Mastery</h2>'+profiles.slice(0,3).map(x=>row(x.name,x.label==='Insufficient evidence'?x.label:x.label+' · '+x.confidence+' evidence','lesson',x.l.id,x.rw?'rw':'math')).join('')+'<button class="textbtn" onclick="enterStudy(\'mastery\')">Full skill and score report</button></section>')
}
function openPrefs(){
 if(st){
 $('exam5').value=d.examDate||''
 weekdays5.forEach((_,i)=>$('day5'+i).value=d.weekly5?.[i]??-1)
 $('mock5').value=d.mockDay??-1
 offline5()
 }
 if(!st)return
 const effects=engine.practiceEffects(),display=display1600.read()
 $('appearance').value=display.mode||'light';$('quiet').checked=!!display.quiet
 $('sounds').checked=effects.sound;$('celebrate').checked=effects.confetti
 $('duration').value=(d.minutes||20)+' minutes';$('focus').value=Object.keys(modeMap).find(k=>modeMap[k]===d.deviceMode)||'auto';if(!Array.from($('goal').options).some(x=>+x.value===state.goal))$('goal').add(new Option(state.goal,state.goal));$('goal').value=state.goal;$('prefs').returnValue='';$('prefs').showModal()
}
$('prefBtn').innerHTML=icon('sliders');$('prefBtn').onclick=openPrefs
$('prefs').querySelector('form').insertAdjacentHTML('beforeend','<button class="textbtn" value="backup">Export or restore progress</button><div class="install5"><strong id="offline5"></strong><p>On iPhone, open Safari’s Share menu and choose Add to Home Screen. Open online once. External tools need internet.</p><p>Export before switching browsers or devices. Restore replaces local progress.</p></div>')
$('prefs').onclose=()=>{const v=$('prefs').returnValue;if(v==='backup'||v==='settings')return enterStudy(v);if(v!=='save')return;
 d.examDate=$('exam5').value
 d.weekly5=weekdays5.map((_,i)=>+$('day5'+i).value)
 const mock=+$('mock5').value
 if(mock!==d.mockDay)d.mockAnchor=mock<0?null:st.day((mock-new Date(st.day()+'T12:00:00').getDay()+7)%7)
 d.mockDay=mock
 display1600.save({mode:$('appearance').value,quiet:$('quiet').checked})
 engine.practiceEffects({sound:$('sounds').checked,confetti:$('celebrate').checked})
 if(d.weekMinutes&&(d.minutes||20)!==parseInt($('duration').value))delete d.weekMinutes[st.day()];d.minutes=parseInt($('duration').value);d.deviceMode=modeMap[$('focus').value];engine.profile.target=+$('goal').value;engine.persistProfile();st.save();render()}
matchMedia('(max-width:700px)').onchange=()=>{if(st)render()}

function openScore(){
 const dlg=$('scoreDialog'),q=state.score
 $('scoreMath').value='';$('scoreRW').value=''
 $('scoreDate').value=st.day();$('scoreDate').max=st.day()
 dlg.returnValue='';dlg.showModal()
}
$('scoreDialog').onclose=()=>{
 if($('scoreDialog').returnValue!=='save')return
 const m=+$('scoreMath').value,r=+$('scoreRW').value,date=$('scoreDate').value
 if(!Number.isInteger(m)||!Number.isInteger(r)||m<200||m>800||r<200||r>800||!date)return
 ;(engine.profile.scores??=[]).push({m,r,d:date,type:'Practice test'})
 engine.profile.onboarded=true;engine.persistProfile();render()
}
$('historyDialog').onclose=()=>{if($('historyDialog').returnValue==='new'){$('historyDialog').returnValue='';openScore()}}

function drawer(on){
 document.body.classList.toggle('drawer',on)
 $('menu').setAttribute('aria-expanded',on)
 if(on)$('nav').querySelector('.active')?.focus()
 else if($('menu').getClientRects().length){const dest=$('view').querySelector('h1')||$('menu');dest.tabIndex=-1;dest.focus({preventScroll:true})}
}
$('menu').onclick=()=>drawer(true)
$('veil').onclick=()=>drawer(false)
$('rail').addEventListener('click',e=>{if(e.target.closest('[data-page]'))drawer(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('drawer'))drawer(false)})
function weekly(days=7){
 const log=st.events(0),a=Array.from({length:days},(_,i)=>{let date=new Date();date.setDate(date.getDate()+i-days+1);let rows=log.filter(r=>r.date===st.day(i-days+1));return {date,n:rows.length,c:rows.filter(r=>r.ok).length}})
 let max=Math.max(1,...a.map(r=>r.n)),total=a.reduce((n,r)=>n+r.n,0)
 return `<section class="card historyBars"><div class="stat-head"><h2>Questions Answered</h2><select aria-label="Activity period" onchange="this.closest('section').outerHTML=weekly(+this.value)"><option value="7">7 days</option><option value="14" ${days===14?'selected':''}>14 days</option></select><strong>${total}</strong></div><div class="bars" data-days="${days}">${a.map(({date,n,c},i)=>`<button aria-label="${date.toDateString()} · ${c} of ${n} correct" onclick="this.closest('section').querySelector('output').textContent=this.getAttribute('aria-label')"><i><b style="height:${100*n/max}%"><u style="height:${n?100*c/n:0}%"></u></b></i>${days===7?date.toLocaleDateString('en',{weekday:'short'}):date.getDate()}</button>`).join('')}</div><output>${total?a.reduce((s,r)=>s+r.c,0)+' correct · '+total+' attempted':'Your practice will appear here.'}</output><div class="chart-key"><span><i></i>Incorrect</span><span><i></i>Correct</span></div></section>`
}

// Board dashboard views; all values derived from existing attempt and test history.
function dashboardPlan(){
 const special=special5();if(special)return special
 if(completed)return `<section class="card dashboard-plan"><div class="card-head"><h2>Today’s Results</h2><button class="textbtn" onclick="openPrefs()">Adjust ${icon('sliders')}</button></div><div class="session-result">${d.dailyDone.w} of ${d.dailyDone.n} correct</div><div class="plan-tiles">${row('Spaced Review','','review')}</div><button class="primary wide study-launch" onclick="enterStudy('daily')">Practice Again</button></section>`
 const p=planData,r=d.pausedDaily||(d.run?.mode==='Daily plan'?d.run:null)
 return `<section class="card dashboard-plan"><div class="card-head"><h2>Today’s Study Plan</h2><button class="textbtn" onclick="openPrefs()">Adjust ${icon('sliders')}</button></div><div class="plan-headline"><strong>${p.minutes}<small> min</small></strong><span class="status-chip">${r?'In progress':''}</span></div><div class="plan-mix" aria-label="${p.rw} Reading and Writing, ${p.slots.length-p.rw} Math questions"><i style="width:${p.rw/p.slots.length*100}%"></i><i></i></div><div class="plan-key"><span><i></i>Reading &amp; Writing · ${p.rw}</span><span><i></i>Math · ${p.slots.length-p.rw}</span></div><div class="plan-tiles">${row(focus.l.name,completed?'Recommended lesson':p.why,'lesson',focus.l.id,focus.rw?'rw':'math')}${row('Targeted practice',r?'Question '+(r.k+1)+' of '+r.set.length:(p.slots.length-p.review)+' questions','daily',0,'practice')}${row('Spaced review',p.review+' retention checks · '+st.queue(0).length+' due','review')}</div><button class="primary wide study-launch" onclick="enterStudy('daily')">${d.daily?'Resume Daily Plan':completed?'Practice again':'Start Daily Plan'}</button></section>`
}
function attemptDays(log,count){
 const map=new Map()
 for(const row of log){if(!row.date)continue;const a=map.get(row.date)||{n:0,c:0};a.n++;a.c+=Number(!!row.ok);map.set(row.date,a)}
 return Array.from({length:count},(_,i)=>({date:st.day(i-count+1),...(map.get(st.day(i-count+1))||{n:0,c:0})}))
}
function heatmap(weeks=12){
 const count=weeks*7,log=st.events(0),days=attemptDays(log,count),first=days[0].date,last=days.at(-1).date,total=days.reduce((n,x)=>n+x.n,0),active=days.filter(x=>x.n).length
 const weekdayNames=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
 const firstWeekday=new Date(first+'T12:00:00').getDay()
 return `<section class="card heat-card"><div class="stat-head"><h2>Study Consistency</h2><select aria-label="Activity calendar period" onchange="this.closest('section').outerHTML=heatmap(+this.value)"><option value="12">12 weeks</option><option value="6" ${weeks===6?'selected':''}>6 weeks</option></select><div class="chart-headline"><strong>${active}</strong><span>active day${active===1?'':'s'}</span></div></div><div class="heat-labels"><span>${first.slice(5).replace('-','/')}</span><span>${last.slice(5).replace('-','/')}</span></div><div class="heat-wrap"><div class="heat-weekdays">${Array.from({length:7},(_,i)=>'<span>'+weekdayNames[(firstWeekday+i)%7]+'</span>').join('')}</div><div class="heat-grid" style="--weeks:${weeks}">${days.map(x=>`<button type="button" class="heat-cell level-${x.n===0?0:x.n<=2?1:x.n<=5?2:x.n<=10?3:4}" aria-label="${x.date}: ${x.n} question${x.n===1?'':'s'}, ${x.c} correct" title="${x.date}: ${x.n} question${x.n===1?'':'s'}" onclick="if(${x.n})return enterStudy('reports','${x.date}');this.closest('section').querySelector('output').textContent=this.getAttribute('aria-label')"></button>`).join('')}</div></div><div class="heat-footer"><output>${total} question${total===1?'':'s'}</output><span class="heat-legend" aria-label="Less to more questions">Less ${[0,1,2,3,4].map(i=>'<i class="level-'+i+'"></i>').join('')} More</span></div></section>`
}
function dashboardMetrics(){
 const log=st.events(0),today=log.filter(a=>a.date===st.day()).length,due=st.queue(0).length
 const metrics=[['practice','Total Questions',state.done],['check','Practice Accuracy',state.done?Math.round(state.correct/state.done*100)+'%':'—'],['clock','Attempted Today',today],['bookmark','Due for Review',due]]
 return '<div class="metric-strip">'+metrics.map(([sym,label,value])=>`<section class="glance"><span class="metric-icon">${icon(sym)}</span><div><small>${label}</small><strong>${value}</strong></div></section>`).join('')+'</div>'
}
function scoreTrend(){
 const records=state.history.slice(-8),n=records.length,pts=records.map((q,i)=>({x:n===1?180:42+i*282/(n-1),y:120-(points(q)-400)/1200*104,q}))
 if(n<2)return `<section class="card trend-card"><div class="card-head"><h2>Practice Test History</h2><button class="textbtn" onclick="openScore()">${icon('plus')} Record Score</button></div>${n?'<button class="test-record" onclick="openHistory()"><span>'+scoreDate(records[0])+'</span><strong>'+points(records[0])+'</strong>'+icon('chevron')+'</button>':'<p>No test recorded</p>'}</section>`
 const curve=pts.map((p,i)=>{if(!i)return 'M'+p.x+' '+p.y;const a=pts[i-1],dx=(p.x-a.x)*.36;return ' C'+(a.x+dx)+' '+a.y+' '+(p.x-dx)+' '+p.y+' '+p.x+' '+p.y}).join('')
 const delta=n>1?points(records.at(-1))-points(records[0]):null
 return `<section class="card trend-card"><div class="card-head"><h2>Practice Test History</h2><button class="textbtn" onclick="openScore()">${icon('plus')} Record Score</button></div><div class="chart-headline"><strong>${n?points(records.at(-1)):'—'}</strong>${delta===null?'<span>'+ (n?'One recorded test':'No test recorded')+'</span>':'<span class="change '+(delta>0?'gain':delta<0?'loss':'')+'">'+(delta>0?'+':'')+delta+' pts</span>'}</div><div class="trend-plot">${!n?'<p class="muted">Record a practice test to view your score history.</p>':`<svg style="aspect-ratio:340/142;max-height:none!important" viewBox="0 0 340 142" role="img" aria-label="Recorded practice tests, scores from 400 to 1600">${[400,800,1200,1600].map(v=>`<g><text x="0" y="${124-(v-400)/1200*104}">${v}</text><path class="chart-gridline" d="M42 ${120-(v-400)/1200*104}H324"/></g>`).join('')}${n>1?'<path class="chart-area" d="'+curve+' L324 120 H42 Z"/><path class="chart-line" d="'+curve+'"/>':''}${pts.map(p=>`<circle class="chart-point" cx="${p.x}" cy="${p.y}" r="4"><title>${scoreDate(p.q)}: ${points(p.q)}</title></circle>`).join('')}</svg>`}</div><div class="trend-foot"><small>${n?scoreDate(records[0])+(n>1?' – '+scoreDate(records.at(-1)):' · More tests will reveal your trend.'):'Actual test results only'}</small>${n?'<button class="textbtn" onclick="openHistory()">History</button>':''}</div></section>`
}
Object.assign(icons,{search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3m0 13v3M2.5 12h3m13 0h3M5.3 5.3l2.1 2.1m9.2 9.2 2.1 2.1M18.7 5.3l-2.1 2.1m-9.2 9.2-2.1 2.1"/>'})
$('quickSearch').querySelector('.search-icon').innerHTML=icon('search')
$('settings').querySelector('.settings-symbol').innerHTML=icon('settings')
function showSearch(){
 if(!st)return
 drawer(false);$('searchQuery').value='';searchDashboard();$('searchDialog').showModal();$('searchQuery').focus()
}
function searchDashboard(){
 const q=$('searchQuery').value.toLowerCase().trim(),results=[]
 for(const [title,key,id] of tools25)if(q&&title.toLowerCase().includes(q))results.push({title,sub:'Study',action:()=>enterStudy(key,id)})
 for(const [key,title] of nav){if(!q||title.toLowerCase().includes(q))results.push({title,sub:'Page',action:()=>go(key)})}
 for(const l of st.ls(0)){if(!q||[l.name,l.u,...(l.skills||[])].join(' ').toLowerCase().includes(q))results.push({title:l.name,sub:l.u,action:()=>enterStudy('lesson',l.id)})}
 const list=$('searchResults');list.replaceChildren()
 for(const result of results.slice(0,12)){const b=document.createElement('button');b.type='button';b.className='search-result';b.innerHTML='<span><strong>'+safe(result.title)+'</strong><small>'+safe(result.sub)+'</small></span>'+icon('chevron');b.onclick=()=>{$('searchDialog').close();result.action()};list.append(b)}
 if(!list.childElementCount)list.textContent='No matching pages or lessons.'
}
$('quickSearch').onclick=showSearch
$('searchQuery').oninput=searchDashboard
$('searchQuery').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('searchResults').querySelector('button')?.click()}}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!document.body.classList.contains('studying')){e.preventDefault();showSearch()}})

function readiness4(){
 const rows=st.events(0).filter(q=>q.date>=st.day(-27))
 const days=new Set(rows.map(q=>q.date)).size
 const missed=new Map()
 for(const q of rows)if(q.academic){
  const k=q.academic.skill
  if(!q.ok)missed.set(k,(missed.get(k)||0)+1)
  else if(!q.hintsUsed&&q.certainty!=='Guess'&&q.certainty!=='Unsure')missed.delete(k)
 }
 const gaps=[...missed].filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1]).slice(0,3)
 return '<section class="card road3"><h2>Exam Readiness</h2><p>'+days+' of the last 28 days active</p>'+
 [true,false].map(rw=>{
  const name=rw?'Reading & Writing':'Math'
  const section=rows.filter(q=>st.reading(st.library[q.l])===rw)
  const pace=st.pace4(section,rw)
  return '<p><strong>'+name+'</strong> · '+(section.length?section.filter(q=>q.ok).length+'/'+section.length+' correct':'No recent attempts')+(pace.n?' · '+pace.mean+' s per answer':'')+'</p>'
 }).join('')+
 (gaps.length?'<h3>Repeated misses</h3>'+gaps.map(([name,n])=>'<p>'+safe(name)+' × '+n+'</p>').join('')+'<button class="textbtn" onclick="enterStudy(\'notebook\')">Mistake Notebook</button>':'')+'</section>'
}

function countdown5(){
 if(!d.examDate)return ''
 const n=(Date.parse(d.examDate)-Date.parse(st.day()))/86400000
 if(!Number.isFinite(n)||n<0)return ''
 return '<button class="textbtn count5" onclick="openPrefs()">'+(n===0?'SAT today':n+' day'+(n===1?'':'s')+' until the SAT')+' · '+scoreDate({d:d.examDate})+'</button>'
}
function special5(){
 if(d.daily||completed)return ''
 const kind=st.schedule5(st.day())
 if(kind==='study')return ''
 const mock=kind==='mock',exam=kind==='exam'
 const title=mock?'Practice Test':exam?'SAT Day':'Rest Day'
 return '<section class="card today-card"><div class="card-head"><h2>'+title+'</h2><button class="textbtn" onclick="openPrefs()">Adjust</button></div>'+
 (mock?'<p>98 questions · 134 minutes plus a break</p><button class="primary wide" onclick="go(\'tests\')">Open Tests</button>':'<button class="textbtn" onclick="go(\'practice\')">Optional practice</button>')+'</section>'
}
function weekCard(){
 const days=st.weeklyPlan()
 return '<section class="card week3"><div class="card-head"><h2>Next Seven Days</h2><button class="textbtn" onclick="openPrefs()">Schedule</button></div>'+days.map(({date,minutes,focus:x,n,review,rw,kind},i)=>{
  const locked=!i&&(d.daily||completed)
  const title=locked&&completed?'Session complete':kind==='exam'?'SAT day':kind==='mock'?'Practice test':kind==='rest'?'Rest day':n?x.l.name:'No unseen questions'
  const options=[[0,'Rest'],[10,'10 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[134,'Test']]
  return `<div class="slot3"><time datetime="${date}">${i?new Date(date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',day:'numeric',month:'short'}):'Today'}</time><button class="textbtn" onclick="${kind==='mock'?"go('tests')":"enterStudy('lesson',"+x?.l.id+")"}" ${(kind!=='mock'&&!n)||completed&&!i?'disabled':''}>${safe(title)}${n&&!(completed&&!i)?'<small class="mix5">'+(n-review)+' practice · '+review+' review</small>':''}</button>${kind==='exam'?'':`<select aria-label="Minutes for ${date}" onchange="setMinutes('${date}',this.value)" ${locked?'disabled':''}>${options.map(([m,label])=>'<option value="'+m+'" '+(m===minutes?'selected':'')+'>'+label+'</option>').join('')}<option value="-1">Reset</option></select>`}</div>`
 }).join('')+'</section>'
}
function weekly5(){
 const all=st.events(0)
 const span=i=>all.filter(q=>q.date>=st.day(i-6)&&q.date<=st.day(i))
 const now=span(0),prev=span(-7)
 const stats=a=>{
  const timed=a.filter(q=>q.seconds>0&&q.answer!=null)
  return [a.length,new Set(a.map(q=>q.date)).size,a.length?Math.round(100*a.filter(q=>q.ok).length/a.length)+'%':'—',timed.length?Math.round(timed.reduce((s,q)=>s+q.seconds,0)/timed.length)+' s':'—']
 }
 const a=stats(now),b=stats(prev)
 const groups=new Map()
 for(const q of now)if(q.academic){
  const code=q.academic.code
  if(!groups.has(code))groups.set(code,{skill:q.academic.skill,miss:0,win:0})
  const item=groups.get(code)
  if(!q.ok)item.miss++
  else if(!q.hintsUsed&&!['Guess','Unsure'].includes(q.certainty))item.win++
 }
 const repeated=[...groups.values()].filter(g=>g.miss>=2).sort((a,b)=>b.miss-a.miss)[0]
 const gained=[...groups].filter(([code,g])=>g.win>=2&&!g.miss&&prev.some(q=>q.academic?.code===code&&!q.ok))[0]?.[1]
 return '<section class="card road3"><h2>Weekly Report</h2><table class="week5"><thead><tr><th>Practice</th><th>Last 7 days</th><th>Prior 7</th></tr></thead><tbody>'+['Questions','Active days','Accuracy','Time / answer'].map((k,i)=>'<tr><th>'+k+'</th><td>'+a[i]+'</td><td>'+b[i]+'</td></tr>').join('')+'</tbody></table>'+
 (gained?'<p>'+safe(gained.skill)+' · '+gained.win+' unaided correct and no misses after a miss last week.</p>':'')+
 (repeated?'<button class="textbtn" onclick="enterStudy(\'notebook\')">'+safe(repeated.skill)+' · '+repeated.miss+' misses</button>':'')+
 '<button class="textbtn" onclick="go(\'plan\')">View study plan</button></section>'
}
function compare5(){
 if(state.history.length<2)return ''
 const options=state.history.map((q,i)=>'<option value="'+i+'">'+scoreDate(q)+' · '+points(q)+'</option>').join('')
 return '<section class="card road3"><h2>Compare Tests</h2><div class="compare5">'+['Test A','Test B'].map((name,i)=>'<label>'+name+'<select id="cmp'+i+'" onchange="compareScores5()">'+options+'</select></label>').join('')+'</div><div id="delta5" aria-live="polite"></div></section>'
}
function compareScores5(){
 if(!$('delta5'))return
 const [i,j]=[+$('cmp0').value,+$('cmp1').value].sort((a,b)=>a-b)
 const a=state.history[i],b=state.history[j]
 $('delta5').innerHTML=i===j?'Choose two different tests.':[['Total',points],['Math',q=>q.m],['Reading & Writing',q=>q.r]].map(([k,get])=>{
 const change=get(b)-get(a)
 return '<p class="delta5"><span>'+k+'</span><strong>'+get(a)+' → '+get(b)+' ('+(change>0?'+':'')+change+')</strong></p>'
 }).join('')+(b.domains||[]).filter(x=>a.domains?.includes(x)).map(x=>'<p>Flagged twice · '+safe(x)+'</p>').join('')
}
const weekdays5=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
$('prefs').querySelector('.switches').insertAdjacentHTML('beforebegin',`<label>SAT date<input type="date" id="exam5"></label>
<fieldset class="schedule5"><legend>Weekly schedule</legend>${weekdays5.map((name,i)=>'<label>'+name+'<select id="day5'+i+'"><option value="-1">Default</option><option value="0">Rest</option>'+[10,20,30,45].map(n=>'<option value="'+n+'">'+n+' min</option>').join('')+'</select></label>').join('')}</fieldset>
<label>Mock every two weeks<select id="mock5"><option value="-1">Off</option>${weekdays5.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join('')}</select></label>`)
function offline5(){
 const label=$('offline5')
 if(!label)return
 label.textContent=offlineReady5?'Ready offline':'Offline copy unavailable'
}
let offlineReady5=false
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{offlineReady5=true;offline5()}).catch(offline5)
}
