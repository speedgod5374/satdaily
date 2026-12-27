const mark='<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path fill="#5739c1" d="M1 27L16 1L31 27Z"/><path fill="#fd9a24" d="M1 27L9 13L17 27Z"/><path fill="#22c4bd" d="M9 13H23L16 26Z"/></svg>'
// Each miniature illustrates a concept or a tool. All geometry uses the same 182 × 156 viewBox.
function artworkKey(unit='',name='',lab=''){
 const u=String(unit).toLowerCase(), n=String(name).toLowerCase(), l=String(lab).toLowerCase()
 const inText=(re)=>re.test(n+' '+u)
 if(u==='math')return 'math'
 if(u==='reading & writing')return 'literacy'
 if(u==='biology')return 'cell'
 if(/biology|chemistry of life|cells & transport|energy & matter|communication & cell division|inheritance|molecular genetics|evolution|ecology/.test(u)){
  if(/dna|rna|genetic|transcription|translation|codon/.test(n+' '+l+' '+u))return 'dna'
  if(/inheritance|mendel/.test(n+' '+u))return 'punnett'
  if(/cell|membrane|osmosis/.test(n+' '+u))return 'cell'
  if(/water|chemistry|molecule/.test(n+' '+u))return 'molecule'
  return 'network'
 }
 if(/system|intersect|simultaneous/.test(n))return 'systems'
 if(/inequalit/.test(n))return 'inequality'
 if(/linear equation|slope|slope.intercept|linear function/.test(n))return 'linear'
 if(/quadratic|vertex|parabol|polynomial/.test(n))return 'quadratic'
 if(/exponent|logarith|growth|decay/.test(n))return 'exponential'
 if(/probability|random|distribution|statistic|data|sampling|percent|ratio|rate/.test(n)&&!/(related rate|rates in context|trig ratio)/.test(n))return 'data'
 if(/circle|polar|radian/.test(n))return 'circle'
 if(/triangle|angle|area and perimeter|geometry/.test(n))return 'geometry'
 if(/sine|cosine|tangent|trigonometric|trig/.test(n))return 'wave'
 if(/derivative|differentiation|secant|chain rule|concavity|related rate/.test(n))return 'derivative'
 if(/area and volume|solid volume|three.dimensional/.test(n))return 'volume'
 if(/integral|integration|riemann|accumulation/.test(n))return 'integral'
 if(/limit|continuity|removable hole/.test(n))return 'limit'
 if(/vector|matri/.test(n))return 'vectors'
 if(/transition|logic|argument|claim|evidence|cross.text|purpose/.test(n))return 'argument'
 if(/sentence|punctuation|grammar|boundary|modifier|agreement|writing|convention/.test(n))return 'grammar'
 if(/word|context|reading|text|passage|rhetor/.test(n))return 'reading'
 const labs={line:'linear',quad:'quadratic',exp:'exponential',sin:'wave',csc:'wave',tan:'wave',circle:'circle',vector:'vectors',hole:'limit',secant:'derivative',area:'integral',water:'molecule',cube:'geometry',dna:'dna',punnett:'punnett'}
 if(labs[l])return labs[l]
 if(/advanced math|polynomial|analyzing function|function/.test(u))return 'quadratic'
 if(/algebra|math/.test(u))return 'linear'
 if(/data|problem.solving/.test(u))return 'data'
 if(/geometry/.test(u))return 'geometry'
 if(/trig|polar/.test(u))return 'wave'
 if(/expression of ideas|information and ideas/.test(u))return 'argument'
 if(/craft and structure|reading/.test(u))return 'reading'
 if(/writing|convention/.test(u))return 'grammar'
 if(/calculus|differentiation|rates/.test(u))return 'derivative'
 if(/integration/.test(u))return 'integral'
 if(/precalculus/.test(u))return 'quadratic'
 return 'reading'
}
INSERTARTWORK
function overview(course,groups,passed,xp,today,streak){
 const next=study.plan(course)[0],goal=S.goal||5
 if(!course)study.heroDaily()
 else if(next){
  const hero=el('section','','feature'),copy=node(hero,'div')
  node(copy,'small','', 'Today’s lesson   /   '+next.u)
  node(copy,'h1','',next.name)
  if(next.skills?.length)node(copy,'p','',next.skills.slice(0,2).join(' · '))
  const open=node(copy,'button','',passed(next)?'Review lesson':study.stats(next).n?'Continue lesson':'Start lesson')
  open.insertAdjacentHTML('beforeend',ic('next'));open.onclick=()=>study.lesson(next)
  hero.insertAdjacentHTML('beforeend',illustrate(artworkKey(next.u,next.name,next.lab),'featureArt'))
 }
 const strip=el('section','','summaryRow'),last=S.scores?.at(-1),score=last?last.m+last.r:0
 const stats=node(strip,'button','scoreBox')
 node(stats,'span','',course?'Course mastery':last?'SAT score':'SAT score')
 const count=groups.flat().filter(passed).length,total=groups.flat().length
 node(stats,'strong','',course?count+' / '+total:score||'Add score')
 node(stats,'small','',course?'Lessons complete':S.target?'Target '+S.target:'Set a goal')
 const bar=node(stats,'div','scoreLine');node(bar,'div').style.width=(course?count/total:Math.max(0,score-400)/1200)*100+'%'
 stats.onclick=()=>course||last?show('Progress'):addScore(()=>show('Home'))
 const dial=node(strip,'div','goalRing')
 dial.innerHTML='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="40" cy="40" r="34" fill="none" stroke="var(--main)" stroke-width="7" stroke-linecap="round" transform="rotate(-90 40 40)" pathLength="100" stroke-dasharray="'+Math.min(100,today/goal*100)+' 100"/><text x="40" y="46" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor">'+Math.round(today/goal*100)+'%</text></svg><div><b>Daily goal</b><small>'+today+' / '+goal+' questions</small></div>'
 const streaks=node(strip,'div','streaks')
 node(streaks,'b','',streak+' day streak · '+xp+' XP')
 node(streaks,'button','textAction','View progress →').onclick=()=>show('Progress')
 const line=el('div','','sectionLine');node(line,'h2','','Learning paths')
 node(line,'button','textAction','Practice →').onclick=()=>show('Practice')
 const subjects=el('div','','subjects')
 ;(course?[study.courses[course]]:['Math','Reading & Writing']).forEach((name,i)=>{
  const list=groups.filter((g,k)=>course||Number(k>=4)===i).flat()
  const b=node(subjects,'button','subjectBanner tone'+i),txt=node(b,'div')
  node(txt,'h2','',name)
  node(txt,'span','',(!course&&last?(i?last.r:last.m)+' / 800  ·  ':'')+list.length+' lessons')
  node(txt,'b','','Explore path →');b.insertAdjacentHTML('beforeend',illustrate(artworkKey(name)));b.onclick=()=>{unit=null;show('Home',i)}
 })
 const bottom=el('div','','overviewEnd'),plan=node(bottom,'div'),heading=node(plan,'div','sectionLine')
 node(heading,'h2','','More lessons');node(heading,'button','textAction','All lessons →').onclick=()=>study.go(1)
 const rows=node(plan,'div','group')
 study.plan(course).forEach((l,i)=>{const b=node(rows,'button');node(b,'b','seq','0'+(i+1));node(b,'span','lab',l.name);b.insertAdjacentHTML('beforeend',ic('next'));b.onclick=()=>study.lesson(l)})
 const week=node(bottom,'div'),head=node(week,'div','sectionLine')
 node(head,'h2','','Last 7 days');node(head,'button','textAction','Analytics →').onclick=()=>study.go(4)
 const h=activity().hist,vals=Array.from({length:7},(_,i)=>h[day(i-6)]||0),chart=node(week,'div','weekPlot')
 vals.forEach((v,i)=>{const col=node(chart,'div'),t=new Date(day(i-6)+'T12:00');node(col,'small','',String(v));node(col,'i').style.height=4+v*88/Math.max(1,...vals)+'px';node(col,'small','',t.toLocaleString('en',{weekday:'short'}))})
 node(week,'button','go','Start adaptive practice').onclick=study.adaptive
}
function decorate(t){
 const m=$('m'),head=m.querySelector('.top')
 if(!head)return
 const i=['Practice','Review','Progress','Settings'].indexOf(t)
 head.classList.add('pageTitle','tone'+[0,1,2,3][i]);head.insertAdjacentHTML('beforeend',illustrate(['practice','review','data','settings'][i]))
 if(i===0){
  const modes=m.querySelector('.group');modes.classList.add('modes')
  ;[...modes.children].forEach((b,k)=>{b.classList.add('tone'+[2,1,3][k]);b.insertAdjacentHTML('afterbegin',illustrate(['practice','settings','timer'][k]))})
  const topics=m.querySelector('.group:last-child')
  topics?.classList.add('topicList')
  if(topics)[...topics.children].forEach(b=>{
   const name=b.querySelector('.lab')?.childNodes[0]?.textContent||''
   const art=node(b,'span','topicArt');art.style.background=unitColor(name);art.innerHTML=illustrate(artworkKey(name));b.prepend(art)
  })
  const cards=[...m.querySelectorAll(':scope > .card')]
  if(cards.length){const tests=node(m,'div','testGrid');cards[0].before(tests);cards.forEach((card,k)=>{card.classList.add('testPanel');const label=node(card,'div','testIcon');label.innerHTML=illustrate(k?'practice':'timer');card.prepend(label);tests.append(card)})}
 }
 if(i===1){
  const empty=m.querySelector('.empty')
  if(empty){empty.classList.add('reviewEmpty');empty.querySelector('svg')?.remove();const art=node(empty,'div','reviewArt');art.innerHTML=illustrate('review');empty.prepend(art)}
 }
 if(i===3){
  const labels=['Study preferences','SAT goals','Courses and backups','Reset records']
  ;[...m.querySelectorAll(':scope > .group')].forEach((group,k)=>{group.classList.add('settingsGroup');const title=document.createElement('h2');title.className='settingsLabel';title.textContent=labels[k];group.before(title)})
 }
 if(i===2){const first=m.querySelector('.cols>div'),tiles=first?.querySelector('.tiles');if(tiles)m.querySelector('.cols').before(tiles)}
}

function unitColor(u){
 const k=artworkKey(u)
 return ({math:'#0866ba',literacy:'#b01560',volume:'#b24118',systems:'#0866ba',inequality:'#0866ba',quadratic:'#7236c0',exponential:'#7236c0',data:'#00766e',geometry:'#b24118',circle:'#b24118',wave:'#b24118',reading:'#b01560',grammar:'#4136b8',argument:'#b01560',derivative:'#7236c0',integral:'#00766e',cell:'#00766e',dna:'#00766e'})[k]||'#5531b9'
}
function unitPanel(u,i,body){
 return '<section class="box curriculumUnit" style="--topic:'+unitColor(u)+'"><div class=unitHeading><h2>'+study.esc(u)+'</h2>'+illustrate(artworkKey(u))+'</div><div class=unitLessons>'+body+'</div></section>'
}
function styleStudyView(view,head){
 if(head==='Analytics'){
  view.classList.add('analyticsView')
  view.querySelector('.stats')?.closest('.box')?.classList.add('metricOverview')
 }
 if(view.querySelector('.builderForm'))view.classList.add('builderView')
 const first=view.querySelector('.stack>.box')
 if(!head&&first?.querySelector('h2')?.textContent==='Session results')first.classList.add('resultSummary')
}

// Shared visual vocabulary for study states and small action controls.
const detailPaths={
 success:'<path d="m5 12 4.25 4.25L19 7"/>',
 error:'<path d="m7 7 10 10M17 7 7 17"/>',
 locked:'<rect x="6" y="10" width="12" height="10" rx="2.4"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3M12 14v2"/>',
 ready:'<path d="m9 5 11 7-11 7z"/>',
 play:'<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
 practice:'<path d="M4 7h10M4 12h7M4 17h6m4-1 2 2 4-5"/>',
 eliminate:'<circle cx="12" cy="12" r="8"/><path d="m6.5 17.5 11-11"/>',
 pencil:'<path d="m4 16 11-11a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3L8 20H4zM13 7l4 4"/>',
 flag:'<path d="M5 21V4m0 1c4-4 8 4 14 0v10c-6 4-10-4-14 0"/>'
}
function detailIcon(k){return '<svg class="detailIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+detailPaths[k]+'</svg>'}
function statusMark(k,label=''){return '<span class="statusMark '+k+'" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+'>'+detailIcon(k)+'</span>'}
function feedbackHeading(ok){return '<div class="feedbackHeading">'+statusMark(ok?'success':'error','')+'<strong>'+ (ok?'Correct':'Not quite')+'</strong></div>'}
function checkTrack(i,n){return '<div class="checkTrack" aria-hidden="true">'+Array.from({length:n},(_,j)=>'<i class="'+(j<i?'passed':j===i?'current':'')+'"></i>').join('')+'</div>'}
function flagLabel(flag){return detailIcon('flag')+'<span>'+(flag?'Flagged':'Flag')+'</span>'}

// Only exceptionally wide formulas get their own horizontal scroller.
// Other inline equations stay in the text flow with normal baselines.
function fitFormulas(root=document.getElementById('m')){
 if(!root)return;
 root.querySelectorAll('.mathInline').forEach(el=>{
  let container=el.parentElement;
  while(container&&getComputedStyle(container).display==='inline')container=container.parentElement;
  if(!container)return;
  const style=getComputedStyle(container),available=container.clientWidth-parseFloat(style.paddingLeft||0)-parseFloat(style.paddingRight||0);
  if(available<=0)return;
  const biggest=Math.max(0,...Array.from(el.querySelectorAll('.katex-html .base'),b=>b.offsetWidth));
  el.classList.toggle('wideMath',biggest>available+1);
 })
}
let mathFrame=0;
function scheduleMathFit(){
 if(mathFrame)return;
 mathFrame=requestAnimationFrame(()=>{mathFrame=0;fitFormulas()})
}
document.addEventListener('DOMContentLoaded',()=>{
 const root=document.getElementById('m');if(!root)return;
 new MutationObserver(records=>{
  if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches('.mathInline,.mathDisplay')||n.querySelector('.mathInline,.mathDisplay')))))scheduleMathFit();
 }).observe(root,{childList:true,subtree:true});
 window.addEventListener('resize',scheduleMathFit,{passive:true});
 document.fonts?.ready.then(scheduleMathFit);
 scheduleMathFit();
});
