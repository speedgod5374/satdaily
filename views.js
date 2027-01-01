// All views read the existing local log. A filter never mutates study history.
let progressTab='Overview',period6=28,section6='All',selectedSkill6='',library6='',speed6='Math'
function tabs6(labels,value,action,label){
 return '<div class="switch6" aria-label="'+label+'" role="group">'+labels.map(name=>'<button aria-pressed="'+(value===name)+'" onclick="'+action+'(\''+name+'\')">'+name+'</button>').join('')+'</div>'
}
function showTab6(tab){progressTab=tab;go('progress')}
function lessonTab6(tab){library6=tab;render()}
function subject6(name){section6=name;selectedSkill6='';render()}
function speedTab6(name){speed6=name;render()}
function range6(){
 return '<select class="period6" aria-label="Report range" onchange="period6=+this.value;render()">'+[7,28,90,0].map(n=>'<option value="'+n+'" '+(n===period6?'selected':'')+'>'+(n?n+' days':'All time')+'</option>').join('')+'</select>'
}
function rate6(list){return list.length?Math.round(100*list.filter(a=>a.ok).length/list.length)+'%':'—'}
function progress(){
 const controls=tabs6(['Overview','Skills','Pacing','Scores'],progressTab,'showTab6','Progress view')
 const logs=insightData(st).rows.filter(x=>!period6||x.r.date>=st.day(1-period6))
 const head=header('Progress','',progressTab==='Overview'?'<button class="subtle" onclick="enterStudy(\'stats\')">All reports</button>':progressTab==='Scores'?'<button class="subtle" onclick="openScore()">Record score</button>':range6())+controls
 const frame=(l,r)=>'<div class="columns"><div class="stack">'+l+'</div><div class="stack">'+r+'</div></div>'
 if(progressTab==='Scores')return head+frame(scoreCard()+roadCard(),scoreTrend()+compare5()+'<section class="card">'+row('Test history','','history',0,'progress')+row('Bluebook results','','tests',0,'tests')+'</section>')
 if(progressTab==='Skills')return head+tabs6(['All','Math','Reading & Writing'],section6,'subject6','Choose section')+skills6(logs.filter(x=>section6==='All'||x.section===section6))+insightCards()
 if(progressTab==='Pacing')return head+tabs6(['Math','Reading & Writing'],speed6,'speedTab6','Pacing section')+timing6(logs.filter(x=>x.section===speed6))
 return head+frame(weekly5()+readiness4()+'<section class="card">'+row('Session reports','','reports',0,'progress')+row('Mistake notebook','','notebook',0,'bookmark')+row('Review mistakes','','review')+'</section>',accuracy6()+retentionCard()+'<section class="card"><div class="card-head"><h2>Skill priorities</h2><button class="textbtn" onclick="showTab6(\'Skills\')">All skills</button></div>'+profiles.slice(0,3).map(x=>row(x.name,x.label,'lesson',x.l.id,x.rw?'rw':'math')).join('')+'<button class="textbtn" onclick="enterStudy(\'mastery\')">Full skill and score report</button></section>')+'<div class="activity-pair gap6">'+weekly()+heatmap()+'</div>'+note()
}
function accuracy6(){
 const a=insightData(st).rows
 const blocks=Array.from({length:6},(_,i)=>a.filter(q=>q.r.date>=st.day(-41+7*i)&&q.r.date<=st.day(-35+7*i)))
 const series=['Math','Reading & Writing'].map(name=>blocks.map(b=>b.filter(x=>x.section===name)))
 const lines=series.map((data,k)=>{
  const color=k?'#ed4184':'#247cf8'
  const y=i=>123-parseInt(rate6(data[i]))*1.05
  return data.map((b,i)=>!b.length?'':(data[i-1]?.length?'<line stroke="'+color+'" stroke-width="2.6" x1="'+(44+47*(i-1))+'" x2="'+(44+47*i)+'" y1="'+y(i-1)+'" y2="'+y(i)+'"/>':'')+'<circle cx="'+(44+47*i)+'" cy="'+y(i)+'" r="'+(k?3.8:5.5)+'" stroke="var(--card)" stroke-width="1.4" fill="'+color+'"><title>'+rate6(b)+' · '+b.length+' attempts</title></circle>').join('')
 }).join('')
 const weeks=blocks.map((b,i)=>'<text x="'+(44+47*i)+'" y="144" text-anchor="middle">'+st.day(-35+7*i).slice(5).replace('-','/')+'</text>').join('')
 return '<section class="card trend6"><div class="card-head"><h2>Weekly accuracy</h2><button class="textbtn" onclick="showTab6(\'Pacing\')">Pacing</button></div><div class="legend6"><span>Math</span><span>Reading & Writing</span></div>'+
 (blocks.flat().length?'<svg viewBox="0 0 304 154" role="img" aria-label="Accuracy across six weeks ending on the dates below. Missing weeks are blank.">'+[0,50,100].map(n=>'<path stroke="currentColor" stroke-opacity=".13" stroke-dasharray="3 4" d="M35 '+(123-1.05*n)+'h256"/><text x="0" y="'+(126-1.05*n)+'">'+n+'%</text>').join('')+lines+weeks+'</svg><label class="weekPick6">Week ending <select class="period6" onchange="pickWeek6(this.value)">'+blocks.map((b,i)=>'<option value="'+i+'" '+(i===5?'selected':'')+'>'+st.day(-35+i*7)+'</option>').join('')+'</select></label><p id="weeklyDetail6">'+weeklyText6(5)+'</p>':'<p>No practice recorded in the last six weeks.</p>')+'</section>'
}
function weeklyText6(i){
 const rows=insightData(st).rows.filter(x=>x.r.date>=st.day(-41+7*i)&&x.r.date<=st.day(-35+7*i))
 return ['Math','Reading & Writing'].map((s,index)=>{const a=rows.filter(x=>x.section===s);return (index?'R&W':'Math')+' '+(a.length?a.filter(x=>x.ok).length+'/'+a.length:'—')}).join(' · ')
}
function pickWeek6(i){$('weeklyDetail6').textContent=weeklyText6(+i)}
const topic6={A0:0,A1:0,A2:13,A3:12,A4:1,M0:15,M1:3,M2:14,P0:16,P1:4,P2:17,P3:17,P4:5,P5:17,P6:17,G0:18,G1:19,G2:6,G3:7,I0:20,I1:20,I2:20,I3:80,C0:8,C1:21,C2:82,E0:81,E1:9,S0:23,S1:10}
function progressDetail6(a,k){
 const count=Math.min(5,Math.floor(a.length/2))
 const numbers=list=>list.filter(x=>x.ok&&!x.r.hintsUsed).length+' / '+list.length
 const comparison=count>=3?'<p>Unaided correct · previous '+numbers(a.slice(-2*count,-count))+' · latest '+numbers(a.slice(-count))+'</p>':''
 const lesson=a.findLast(x=>!x.ok&&st.library[x.r.l])?.r.l??topic6[k.id]
 return `<div class="detail6"><p>${safe(k.objective)}</p>
 <p>${a.length?numbers(a)+' correct without hints':'No attempts in this period.'}</p>${comparison}
 <div class="skillActions6"><button class="textbtn" onclick="enterStudy('bank',{skill:st.curriculum['${k.id}'].skill,status:'Unseen'})">Find fresh questions</button>
 <button class="textbtn" onclick="enterStudy('lesson',${lesson})">Study lesson</button></div></div>`
}
function skills6(logs){
 const groups=Object.values(st.curriculum).filter(x=>section6==='All'||section6===x.section)
 const domains=[...new Set(groups.map(x=>x.domain))]
 return '<div class="domainGrid6">'+domains.map(name=>{
  const all=logs.filter(x=>x.domain===name)
  const keys=groups.filter(x=>x.domain===name)
  const lang=keys[0].section!=='Math'
  return '<section class="card domain6 '+(lang?'language6':'')+'"><div class="card-head"><h2>'+safe(name)+'</h2><strong>'+rate6(all)+'</strong></div>'+keys.map(k=>{
   const a=all.filter(x=>x.code===k.id),wins=a.filter(x=>x.ok).length,selected=k.id===selectedSkill6
   const detail=selected?progressDetail6(a,k):''
   return '<button class="skillLine6" aria-expanded="'+selected+'" onclick="expand6(this,\''+k.id+'\')"><span>'+safe(k.skill)+'</span><b>'+(a.length?wins+' / '+a.length:'—')+'</b><i><em style="width:'+(a.length?100*wins/a.length:0)+'%"></em></i></button>'+detail
  }).join('')+'</section>'
 }).join('')+'</div><h2 class="history6">All-time breakdown</h2>'
}
function expand6(el,code){
 const y=el.getBoundingClientRect().top
 selectedSkill6=selectedSkill6===code?'':code;render()
 const match=Array.from(document.querySelectorAll('.skillLine6')).find(b=>b.getAttribute('onclick').includes("'"+code+"'"))
 if(match){match.focus({preventScroll:true});scrollBy(0,match.getBoundingClientRect().top-y)}
}
function timing6(rows){
 const budget=speed6==='Math'?35*60/22:32*60/27
 const timed=rows.filter(x=>x.r.answer!=null&&x.r.seconds>0)
 const times=timed.map(x=>x.r.seconds).sort((a,b)=>a-b)
 const median=times.length?Math.round((times[Math.floor(times.length/2)]+times[Math.floor((times.length-1)/2)])/2)+' s':'—'
 function bars(bins,cls){
  return bins.map(([label,list])=>'<div class="band6 '+cls+'"><span>'+label+'</span><b>'+(list.length?list.filter(x=>x.ok).length+' / '+list.length:'—')+'</b><i><em style="width:'+(list.length?rate6(list):'0%')+'"></em></i><strong>'+rate6(list)+'</strong></div>').join('')
 }
 const speed=bars([['Under 45 s',timed.filter(x=>x.r.seconds<45)],['45–89 s',timed.filter(x=>x.r.seconds>=45&&x.r.seconds<90)],['90–134 s',timed.filter(x=>x.r.seconds>=90&&x.r.seconds<135)],['135 s or more',timed.filter(x=>x.r.seconds>=135)]],'')
 const confidence=bars(['Guess','Unsure','Sure'].map(v=>[v,rows.filter(x=>x.r.certainty===v)]),'language6')
 const risky=rows.filter(x=>!x.ok&&x.r.certainty==='Sure'),slow=timed.filter(x=>!x.ok&&x.r.seconds>budget).sort((a,b)=>b.r.seconds-a.r.seconds)
 const review=(a,label)=>'<section class="card"><h2>'+label+' · '+a.length+'</h2>'+a.slice(0,5).map(x=>row(x.r.skill||x.domain,Math.round(x.r.seconds||0)+' s','miss6',d.log.indexOf(x.r),'bookmark')).join('')+(a.length?'':'<p>No matching attempts.</p>')+'</section>'
 const reasons=[...new Set(rows.filter(x=>!x.ok&&x.r.reason).map(x=>x.r.reason))]
 return '<div class="columns"><div class="stack"><section class="card"><h2>Accuracy by time spent</h2><div class="median6"><strong>'+median+'</strong> median · '+Math.round(budget)+' s per question at exam pace</div>'+speed+'<p>Includes timed and untimed answers. Skipped questions are excluded.</p></section>'+review(slow,'Over budget and missed')+'</div><div class="stack"><section class="card"><h2>Accuracy by confidence</h2>'+confidence+'<p>Only answers you rated are included.</p></section>'+review(risky,'Confident misses')+(reasons.length?'<section class="card"><h2>Errors you tagged</h2>'+reasons.map(reason=>'<p class="delta5">'+safe(reason)+'<b>'+rows.filter(x=>!x.ok&&x.r.reason===reason).length+'</b></p>').join('')+'</section>':'')+'</div></div>'
}
const chapters6=[
 ['Algebra',[0,1,12,13]],['Advanced Math',[2,3,14,15]],['Data Analysis',[4,5,16,17]],['Geometry & Trigonometry',[6,7,18,19]],
 ['Information and Ideas',[20,80]],['Craft and Structure',[8,21,82]],['Expression of Ideas',[9,81]],['Standard English Conventions',[10,11,22,23]]
]
function library(){
 const rw=library6==='Reading & Writing'
 return header('Learn','', '<button class="subtle" onclick="showSearch()">Find lesson</button>')+tabs6(['Math','Reading & Writing'],library6,'lessonTab6','Lesson subject')+
 '<div class="domainGrid6">'+chapters6.slice(rw?4:0,rw?8:4).map(([name,ids],i)=>{
 const completed=ids.filter(n=>d.done[n]).length
 return '<section class="card course6 '+(rw?'language6':'')+'"><div class="courseHead6">'+art6(i,rw)+'<div><h2>'+name+'</h2><span>'+completed+' / '+ids.length+' checkpoints passed</span></div></div>'+
 ids.map(id=>row(st.library[id].name,d.done[id]?'Completed · Checkpoint':(d.studio6?.[id]?.answers?.length||d.articles?.[id]?.answers?.length)?'Started':'','lesson',id,rw?'rw':'math')).join('')+'</section>'
 }).join('')+'</div>'
}
function art6(i,rw){
 const paths=[
 '<path d="M7 44H72M23 6V56" opacity=".35"/><path d="M9 10L68 52M8 54L67 8"/><circle cx="38.5" cy="31" r="4" fill="currentColor"/>',
 '<path d="M5 28H75M40 6V56" opacity=".35"/><path d="M10 5Q40 100 70 5"/><circle cx="40" cy="52" r="3" fill="currentColor"/>',
 '<path d="M6 52H73M7 53V6" opacity=".35"/><path d="M12 45L69 11" stroke-dasharray="4 4"/>'+[[17,36],[29,39],[40,23],[52,26],[60,11],[68,18]].map(([x,y])=>'<circle r="3.5" fill="currentColor" cx="'+x+'" cy="'+y+'"/>').join(''),
 '<circle cx="40" cy="30" r="24" opacity=".45"/><path d="M16 30H64L54.4 10.8Z M54.4 10.8V30" />',
 '<path d="M10 13H60M10 23H45M10 33H32M10 43H32"/><circle cx="50" cy="34" r="12"/><path d="M59 43l10 10"/>',
 '<path d="M9 10H32L40 16L48 10H71V47H48L40 53L32 47H9ZM40 16V53M16 20H30M16 28H30M16 36H27M50 20H64M50 28H64M50 36H60"/>',
 '<path d="M10 14H41M10 25H32M10 36H24M10 49H70M34 40L37 29L59 7L67 15L45 37ZM53 13L61 21"/>',
 '<path d="M9 13H67M9 25H40M9 37H29M9 49H33M42 40L51 49L70 24"/><path d="M52 21V28L48 32"/>'
 ]
 return '<svg aria-hidden="true" viewBox="0 0 80 60" width="64" stroke="currentColor" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+paths[i+(rw?4:0)]+'</svg>'
}
function next6(){
 const groups=st.mistakes().filter(g=>!g.wins)
 const saved=d.savedSets?.[0],g=groups[0]
 const slot=saved?.run
 if(!g&&!saved){
  const fresh=st.packs6().filter(pack=>pack.pool.length).slice(0,2)
  if(!fresh.length)return ''
  return '<section class="card launch6"><div class="card-head"><h2>Quick practice</h2><button class="textbtn" onclick="go(\'practice\')">All sets</button></div>'+fresh.map(({i,pool,name})=>row(name,Math.min(5,pool.length)+' Q','pack6',i,[1,3,4,6].includes(i)?'rw':'math')).join('')+'</section>'
 }
 return '<section class="card launch6"><div class="card-head"><h2>Pick up where you left off</h2><button class="textbtn" onclick="go(\'practice\')">Practice</button></div>'+
 (saved?row(slot?.mode||'Full practice test',slot?'Q'+(slot.k+1)+' / '+slot.set.length:'Resume','saved',0,'practice'):'')+
 (g?row(g.name,'Review','miss6',g.misses.at(-1),'bookmark'):'')+'</section>'
}
