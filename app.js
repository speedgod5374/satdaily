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
const nav=[['home','Today'],['plan','Plan'],['practice','Practice'],['progress','Progress'],['library','Learn']];
const subjectSymbols={
 math:'<path d="M3 13l3-1 3 7L13 5h8M15 11l6 6m0-6-6 6"/>',
 rw:'<path d="M12 6.5C9 4.6 5.7 4.3 3 5v13c3-.8 6-.3 9 1.5 3-1.8 6-2.3 9-1.5V5c-2.7-.7-6-.4-9 1.5ZM12 6.5v13M6 9l3 .6M6 12.5l3 .6M15 9.6l3-.6M15 13.1l3-.6"/>'
};
const shape=type=>'<span class="shape '+type+'" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(subjectSymbols[type]||icons[type]||icons.practice)+'</svg></span>';
function renderNav(){for(const id of ['nav','mobileNav'])$(id).innerHTML=nav.map(([key,label])=>'<button data-page="'+key+'" class="'+(current===key?'active':'')+'" '+(current===key?'aria-current="page"':'')+'>'+icon(key)+'<span>'+label+'</span></button>').join('');document.querySelectorAll('[data-page]').forEach(e=>e.onclick=()=>go(e.dataset.page))}
function header(title,subtitle='',action=''){return '<div class="heading"><div><h1>'+title+'</h1>'+(subtitle?'<p>'+subtitle+'</p>':'')+'</div>'+action+'</div>'}
const points=q=>q.m+q.r
function scoreDate(q){
 return /^\d{4}-\d\d-\d\d$/.test(q.d)?new Date(q.d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'Undated'
}
function scoreDial(total){
 const fraction=Math.max(0,Math.min(1,(total-400)/1200))
 const at=(t,r)=>{const a=(142+256*t)*Math.PI/180;return [100+r*Math.cos(a),100+r*Math.sin(a)]}
 const tick=(i,n)=>{const a=at(i/n,71),b=at(i/n,89);return '<path d="M'+a.join(' ')+'L'+b.join(' ')+'" stroke="'+(i/n<=fraction&&total?'#34383d':'#e6e8eb')+'"/>'}
 const [x,y]=at(fraction,80),[gx,gy]=at((state.goal-400)/1200,98)
 return `<div class="dial" role="img" aria-label="SAT scale 400 to 1600. ${total?'Score '+total+'. ':''}Goal ${state.goal}"><svg viewBox="0 0 200 164" aria-hidden="true"><g stroke-width="4.4" stroke-linecap="round">${Array.from({length:53},(_,i)=>tick(i,52)).join('')}</g><circle cx="${gx}" cy="${gy}" r="4" fill="#d59b00"/>${total?'<circle cx="'+x+'" cy="'+y+'" r="8" stroke="white" stroke-width="3" fill="#111111"/>':''}</svg><div>Goal<strong>${state.goal}</strong></div></div>`
}
function scoreCard(){
 const q=state.score,t=q&&points(q),n=state.history.length
 const section=(type,name,v)=>`<div class="part ${type}">${shape(type)}<span>${name}</span><strong>${v??'—'}<small> / 800</small></strong><div><i style="width:${v?(v-200)/6:0}%"></i></div></div>`
 return `<section class="card score-card overview"><div class="score-tools"><h2>${n>1?'Latest score':n?'Baseline score':'Practice score'}</h2><div>${n?'<button onclick="openHistory()" aria-label="View score history">'+icon('history')+'</button>':''}<button onclick="openScore()" aria-label="Record score">${icon('plus')}</button></div></div>
 <div class="reading-total"><div><div class="total-value">${t??'—'}</div>${q?'<div class="gap-note'+(t>=state.goal?' reached':'')+'">'+(t>=state.goal?'Goal reached':(state.goal-t)+' points to goal')+'</div><small>'+scoreDate(q)+'</small>':'<small>No practice test recorded.</small>'}</div>${scoreDial(t)}</div>
 <div class="breakdown">${section('math','Math',q?.m)}${section('rw','Reading &amp; writing',q?.r)}</div></section>`
}
function openHistory(){
 const list=state.history, recent=list.slice(-8),n=recent.length
 const coords=recent.map((q,i)=>[n===1?172:38+i*270/(n-1),138-(points(q)-400)/10])
 const chart=n<2?'<p class="muted">Record another test to see your score trend.</p>':`<svg class="trend" viewBox="0 0 320 158" role="img" aria-label="Last ${n} tests in chronological order, spaced by test"><g fill="#63666b" font-size="12">${[400,800,1200,1600].map(v=>'<text y="'+(182-v/10)+'">'+v+'</text><path d="M36 '+(178-v/10)+'h276" stroke="#e7e7ef"/>').join('')}</g><polyline points="${coords.map(c=>c.join(',')).join(' ')}" fill="none" stroke="#34383d" stroke-linejoin="round" stroke-width="3"/>${coords.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#34383d" stroke="white" stroke-width="2"/>').join('')}</svg>`
 $('historyBody').innerHTML=chart+'<table><thead><tr><th>Test date</th><th>Math</th><th>R&amp;W</th><th>Total</th></tr></thead><tbody>'+list.slice().reverse().map(q=>'<tr><td>'+scoreDate(q)+'</td><td>'+q.m+'</td><td>'+q.r+'</td><td><b>'+points(q)+'</b></td></tr>').join('')+'</tbody></table>'
 $('historyDialog').showModal()
}
function accuracyChart(){const n=state.done,yes=n?Math.max(0,Math.min(100,state.correct/n*100)):0;return '<div class="accuracy-chart"><div class="accuracy-track" role="img" aria-label="'+state.correct+' correct, '+Math.max(0,n-state.correct)+' incorrect">'+(n?'<i class="yes" style="width:'+yes+'%"></i><i class="no" style="width:'+(100-yes)+'%"></i>':'')+'</div><div class="accuracy-legend"><span><i></i>'+state.correct+' correct</span><span><i class="no"></i>'+Math.max(0,n-state.correct)+' incorrect</span></div></div>'}
function sectionChart(){const q=state.score;return '<section class="card"><div class="card-head"><h2>Section scores</h2><small>200–800 scale</small></div>'+(q?'<div class="section-chart">'+[['math','Math',q.m],['rw','Reading & writing',q.r]].map(([type,label,v])=>'<div class="section-score '+type+'">'+shape(type)+'<span class="label">'+label+'</span><strong>'+v+'</strong><div class="bar" role="img" aria-label="'+label+': '+v+' of 800"><i style="width:'+((v-200)/6)+'%"></i></div></div>').join('')+'</div>':'<p class="muted">No practice-test score recorded.</p><button class="textbtn" onclick="openScore()">Record score</button>')+'</section>'}
function activityCard(){return '<section class="card activity-card"><div class="card-head"><h2>Practice activity</h2><button class="textbtn" onclick="go(\'progress\')">Details</button></div><div class="metrics"><div class="metric"><small>Questions</small><b>'+state.done+'</b></div><div class="metric"><small>Accuracy</small><b>'+(state.done?Math.round(state.correct/state.done*100)+'%':'—')+'</b></div></div>'+accuracyChart()+'<small class="section-gap" style="display:block">SAT practice recorded on this device.</small></section>'}
function home(){return header('Today')+'<div class="columns home-columns"><div class="stack left-stack">'+scoreCard()+scheduleCard()+'</div><div class="stack right-stack">'+sessionCard()+pathsCard()+activityCard()+'</div></div>'+note()}
function progress(){return header('Your progress','','<button class="subtle" onclick="enterStudy(\'stats\')">Analytics</button>')+'<div class="columns"><div class="stack">'+scoreCard()+'<section class="card"><h2>Practice performance</h2><div class="metrics section-gap"><div class="metric"><small>Questions answered</small><b>'+state.done+'</b></div><div class="metric"><small>Correct</small><b>'+state.correct+'</b></div></div>'+accuracyChart()+'<p class="muted section-gap">Your baseline score remains separate from practice results.</p></section>'+sectionChart()+'</div><div class="stack"><section class="card"><h2>Score milestones</h2><div class="timeline milestone-list section-gap">'+[1500,1550,1600].map((v,i)=>'<div class="event '+(state.score&&points(state.score)>=v?'milestone-reached':state.goal===v?'milestone-target':'milestone-ahead')+'"><div class="event-time"><strong>'+v+'</strong></div><div class="event-main"><h3>'+['First milestone','Next milestone','Final goal'][i]+'</h3><small>'+(state.score?(points(state.score)>=v?'Milestone achieved':(v-points(state.score))+' points to go'):'No score recorded')+'</small></div><span class="pill">'+(state.score&&points(state.score)>=v?'Reached':state.goal==v?'Target':'Ahead')+'</span></div>').join('')+'</div></section><section class="card"><h2>Review priorities</h2>'+(state.review.length?[...new Set(state.review)].map(x=>'<div class="event review"><div></div><div class="event-main"><h3>'+x+'</h3><small>Revisit the strategy</small></div><span class="pill">Review</span></div>').join(''):'<p class="empty-note">Answer questions to build your review list.</p>')+'<button class="textbtn" onclick="enterStudy(\'review\')">Review mistakes</button></section></div></div>'+note()}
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
 profiles=st.evidence();planData=d.daily||st.layout(d.minutes||20,profiles);focus=profiles.find(x=>x.id===planData.focus)||profiles[0]
 completed=!d.daily&&d.dailyDone?.date===st.day()
 $('sideGoal').textContent='Goal: '+state.goal
 const ring=document.querySelector('.small-orbit');if(ring){const pct=state.score?Math.max(0,Math.min(100,(points(state.score)-400)/(state.goal-400)*100)):0;ring.style.setProperty('--goal-fill',pct+'%');ring.setAttribute('aria-hidden','true')}
 document.querySelector('.date').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})
}
function go(page){current=page;renderNav();render();window.scrollTo(0,0)}
function closeStudy(){leaveStudyFor(current)}
function leaveStudyFor(page){st.leave();document.body.classList.remove('studying');engine.document.getElementById('m').replaceChildren();go(page)}
function prismNav(tab){const active=({Home:current,Learn:'library',Practice:'practice',Review:'practice',Progress:'progress',Settings:''})[tab];return '<div class="prism-nav-brand">'+document.querySelector('.brand').innerHTML+'</div>'+nav.map(([key,label])=>'<button data-prism-page="'+key+'" '+(active===key?'aria-current="page"':'')+'>'+icon(key)+'<span>'+label+'</span></button>').join('')+'<div class="prism-nav-goal">Goal: '+state.goal+'</div>'}
function enterStudy(action,id){
 engine.scrollTo(0,0)
 if(action!=='resume'&&action!=='daily')st.select(0)
 const routes={daily:st.launch,resume:st.resume,adaptive:st.adaptive,custom:()=>st.go(2,0),timed:()=>st.go(3,0),stats:()=>st.go(4,0),mastery:()=>engine.show('Progress'),review:()=>engine.show('Review'),more:()=>engine.show('Practice'),library:()=>st.go(1,0),lesson:()=>st.lesson(st.library[id]),backup:st.settings,settings:()=>engine.show('Settings')}
 routes[action]()
 if(engine.document.getElementById('m').childElementCount){document.body.classList.add('studying');engine.focus()}else closeStudy()
}
function row(title,sub,action,id,type='rw'){if(action!=='lesson')type=({daily:'practice',resume:'practice',adaptive:'practice',custom:'sliders',review:'bookmark',timed:'clock',more:'practice'})[action]||type;return `<button class="subject-link" onclick="enterStudy('${action}',${id??0})">${shape(type)}<div><h3>${safe(title)}</h3><small>${safe(sub)}</small></div>${icon('chevron')}</button>`}
function note(){return '<button class="textbtn" onclick="enterStudy(\'backup\')">Export or restore progress</button>'}
function sessionCard(){
 const p=planData,r=d.pausedDaily||(d.run?.mode==='Daily plan'?d.run:null)
 return `<section class="card today-card ${completed?'session-complete':focus.rw?'session-rw':'session-math'}"><div class="today-orbits"></div><div class="session-status"><span class="eyebrow">${completed?'Session complete':d.daily?'In progress':'Up next'}</span>${completed?'':`<span class="session-subject">${shape(focus.rw?'rw':'math')}<span>${focus.rw?'Reading &amp; writing':'Math'} focus</span></span>`}</div><h2>${completed?'Nice work today.':safe(focus.l.name)}</h2><p>${completed?d.dailyDone.w+' of '+d.dailyDone.n+' correct':r?'Question '+(r.k+1)+' of '+r.set.length:safe(p.why)}</p><div class="today-time">${icon('clock')}${p.minutes} min · ${p.rw} Reading & writing · ${p.slots.length-p.rw} Math</div><button class="primary wide" onclick="enterStudy('daily')">${d.daily?'Resume plan':completed?'Practice again':'Start today’s session'}</button></section>`
}
function scheduleCard(){
 const p=planData
 return `<section class="card schedule-card"><div class="card-head"><h2>Today’s plan</h2><button class="textbtn" onclick="openPrefs()">Adjust</button></div>${row(focus.l.name,p.why,'lesson',focus.l.id,focus.rw?'rw':'math')}${row('Targeted practice',(p.slots.length-p.review)+' questions selected by skill and difficulty','daily',0,'math')}${row('Spaced review',p.review+' retention checks · '+st.queue(0).length+' due today','review')}</section>`
}
function pathsCard(){return '<section class="card paths-card"><div class="card-head"><h2>Continue learning</h2><button class="textbtn" onclick="go(\'library\')">All lessons</button></div>'+st.plan(0).slice(0,2).map(l=>row(l.name,l.u,'lesson',l.id,profiles.find(x=>x.l.id===l.id)?.rw?'rw':'math')).join('')+'</section>'}
function plan(){return header('Study plan')+`<div class="columns"><div class="stack">${sessionCard()}${scheduleCard()}</div><section class="card"><h2>Skill priorities</h2>${profiles.slice(0,5).map(x=>row(x.name,x.why,'lesson',x.l.id,x.rw?'rw':'math')).join('')}</section></div>`}
function practice(){return header('Practice')+`<div class="columns"><section class="card">${st.pending?row('Resume '+st.pending,'Continue your saved set','resume'):''}${d.pausedDaily?row('Resume daily plan',focus.l.name,'daily'):''}${row('Adaptive practice','A mixed set based on recent performance','adaptive')}${row('Custom practice','Choose skills, difficulty and length','custom',0,'math')}${row('Spaced review',st.queue(0).length+' due · '+st.queue(0,true).length+' mistakes','review')}</section><section class="card">${row('Timed assessments','Practice under time pressure','timed',0,'math')}${row('More practice','Full tests, topics and explanation pilot','more')}</section></div>`}
function library(){const pool=st.ls(0);return header('Learning library',pool.length+' SAT lessons','<button class="subtle" onclick="enterStudy(\'library\')">All courses</button>')+'<div class="columns">'+[true,false].map(rw=>'<section class="card"><h2>'+(rw?'Reading & writing':'Math')+'</h2>'+pool.filter(l=>profiles.find(x=>x.l.id===l.id)?.rw===rw).map(l=>row(l.name,(d.done[l.id]?'Completed · ':'')+l.u,'lesson',l.id,rw?'rw':'math')).join('')+'</section>').join('')+'</div>'}
function render(){
 sync();$('view').innerHTML=({home,plan,practice,progress,library}[current])()
 if(current==='progress')$('view').querySelector('.stack:last-child').insertAdjacentHTML('afterbegin','<section class="card"><h2>Skill mastery</h2>'+profiles.slice(0,3).map(x=>row(x.name,x.label==='Insufficient evidence'?x.label:x.label+' · '+x.confidence+' evidence','lesson',x.l.id,x.rw?'rw':'math')).join('')+'<button class="textbtn" onclick="enterStudy(\'mastery\')">Full skill and score report</button></section>')
}
function openPrefs(){
 if(!st)return
 $('duration').value=(d.minutes||20)+' minutes';$('focus').value=Object.keys(modeMap).find(k=>modeMap[k]===d.deviceMode)||'auto';if(!Array.from($('goal').options).some(x=>+x.value===state.goal))$('goal').add(new Option(state.goal,state.goal));$('goal').value=state.goal;$('prefs').returnValue='';$('prefs').showModal()
}
$('prefBtn').innerHTML=icon('sliders');$('prefBtn').onclick=openPrefs
$('prefs').querySelector('form').insertAdjacentHTML('beforeend','<button class="textbtn" value="backup">Export or restore progress</button><button class="textbtn" value="settings">More settings</button>')
$('prefs').onclose=()=>{const v=$('prefs').returnValue;if(v==='backup'||v==='settings')return enterStudy(v);if(v!=='save')return;d.minutes=parseInt($('duration').value);d.deviceMode=modeMap[$('focus').value];engine.profile.target=+$('goal').value;engine.persistProfile();st.save();render()}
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
