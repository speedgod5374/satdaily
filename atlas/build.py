from pathlib import Path
from cohesive_rules import cohesive
from detail_rules import details
from math_rules import typography
s=Path('source').read_text()
def swap(a,b,x):
 global s
 i=s.index(a);j=s.index(b,i);s=s[:i]+x+s[j:]
swap('<style>@font-face{font-family:Allo','</style>',"""<style>@font-face{font-family:Daily;src:url(n1.ttf)}@font-face{font-family:Daily;font-weight:700;src:url(n3.ttf)}""")
s=s.replace('Allo,system','Daily,system')
s=s.replace('<main id="m">','<main id="m">')
s=s.replace('function navigation(t){',"""function navigation(t){
 document.body.dataset.screen=t""")
s=s.replace("function show(t){","function show(t,section=-1){").replace("if(t==='Home')path()","if(t==='Home')path(section)")
s=s.replace("if(t!==shownTab)", "if(t!=='Home')decorate(t);if(t!==shownTab)")
s=s.replace("function path(){",'INSERTDESIGN'+"\nfunction path(section){")
swap(" const title=node(top,'span')"," courseSelect(top)", """ const title=node(top,'span')
 title.innerHTML=mark+'SAT Daily'
""")
s=s.replace(" const next=study.plan(course)[0]", """ if(section<0){overview(course,groups,passed,xp,today,streak);return}
 const back=el('button','← Overview','backlink');back.onclick=()=>show('Home')
 const subject=course?study.courses[course]:section?'Reading & Writing':'Math'
 const banner=el('div','','subjectBanner tone'+section)
 node(banner,'h1','',subject);banner.insertAdjacentHTML('beforeend',illustrate(artworkKey(subject)))
 const visible=i=>course||Number(i>=4)===section
 if(unit===null||!visible(unit)||!groups[unit])unit=groups.findIndex((g,i)=>visible(i)&&g.some(l=>!passed(l)))
 if(unit<0)unit=groups.findIndex((g,i)=>visible(i))
""")
swap(" if(next){\n  const hero"," const wrap=el('div','','cols'),left", "")
s=s.replace('topics.forEach((t,u)=>{const b=node(grid','topics.forEach((t,u)=>{if(!visible(u))return;const b=node(grid').replace("unit=u;show('Home');","unit=u;show('Home',section);")
swap(' const goalCard='," if(!matchMedia('(min-width:800px)'","")
s=s.replace("node(left,'h2','','Learning paths')","node(left,'h2','','Choose a topic')")
s=s.replace("node(portal,'h2','','Study plan')","node(portal,'h2','','Daily study plan')")
s=s.replace(" if(t!=='Home')decorate(t);"," if(t!=='Home')decorate(t);")
s=s.replace("if($('prompt'))$('n').hidden=true","""if($('prompt'))$('n').hidden=true""")
s=s.replace(" const view=$('view')"," const view=$('view')")
s=s.replace('<div class="stack box${article?', '<div class="stack box reader${article?')
s=s.replace('<small class=eyebrow>${esc(l.u)}</small><h1>${esc(l.name)}</h1>', '<div class=chapterTitle><div><small class=eyebrow>${esc(l.u)}</small><h1>${esc(l.name)}</h1></div>${illustrate(artworkKey(l.u,l.name,l.lab))}</div>')
s=s.replace('<section class="box stack"><div class=spread><small>${esc(r.mode)}','<section class="box stack taskSheet"><div class=spread><small>${esc(r.mode)}')
a=s.index('function bloom(){');b=s.index('\n',a);s=s[:a]+"function bloom(){return illustrate('math','bloom')}"+s[b:]
i=s.index('</style>',s.index('.dailyStrip'))
s=s[:i]+Path('design.css').read_text()+s[i:]
s=s.replace('<svg class="art" width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">${ART[u%6]}</svg>','${illustrate(artworkKey(t))}')
s=s.replace('INSERTDESIGN',Path('design.js').read_text().replace('INSERTARTWORK',Path('artwork.js').read_text()))
s=s.replace('for(let i=a.length-1;i;i--)','for(let i=a.length-1;i>0;i--)')
a=s.index('function solid(');b=s.index('\n\nfunction dash()',a);s=s[:a]+Path('solid.js').read_text()+s[b:]
s=cohesive(s)
s=details(s)
s=typography(s)
def edit(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
# Set only generic defaults. Leave local scores and all attempt records untouched.
edit("theme()\nS.onboarded||", """theme()
if(!S.atlasMigration){
 S.atlasMigration=1
 S.target??=1600
 S.studyFocus??=Array.isArray(S.atlasBaseline?.focus)?S.atlasBaseline.focus.slice():[]
 save()
}
S.onboarded||""")
swap(' let proj=null;', ' const latest=last?', ' const proj=null;\n')
edit("${proj?proj.v:'–'}</b>projected","${[1500,1550,1600].find(v=>v>latest)||1600}</b>milestone")
swap(" const cap=node(box,'p','cap',proj?", " box.querySelectorAll('g[data-t]')"," const cap=node(box,'p','cap','Select a point for section scores.');\n")
edit('if(!c)scorePanel(L);','if(!c){scorePanel(L);study.report(L)}')
edit("btn('Study '+esc(l.name),()=>lesson(l)","btn('Study '+esc(l.name),()=>{if(r.mode===dailyMode)leave();lesson(l)}")
edit('Mastery by topic','Accuracy by topic')
edit('return {satAnswer,save',Path('daily.js').read_text()+'\nreturn {heroDaily,report,tag,satAnswer,save')
edit('function leave(){tick();','function leave(){tick();if(D.run?.mode===dailyMode){D.pausedDaily=D.run;delete D.run;save()}unpark();')
edit("btn('← Save & exit',()=>go(page)","btn('← Save & exit',()=>r.mode===dailyMode?show('Home'):go(page)")
edit('function jump(i){tick();r.k=i;',"""function jump(i){tick()
 if(r.mode===dailyMode){
  const next=selectDaily(D.daily,i,r.set.slice(0,i).map(v=>v.q))
  r.set[i]={q:next,order:shuffle(next.a),answer:null,cut:[],sec:0,paths:[]}
 }
 r.k=i;""")
edit('<div class=prose id=prompt>',"""${r.mode===dailyMode?'<div class=dailyTip><b>'+(D.daily.slots[r.k].review?'Review':'Practice')+' · '+esc(l.skills[q.s])+'</b><br>'+esc(q.tip)+'</div>':''}<div class=prose id=prompt>""")
edit('a.saved=true;adjust(r,a)','a.logIndex=D.log.length-1;a.saved=true;adjust(r,a)')
edit("${explanation(q)}<p>${btn('Study ","${explanation(q)}${classify(D.log[a.logIndex])}<p>${btn('Study ")
edit("${explanation(q)}<p>${btn('Open lesson","${explanation(q)}${classify(q)}<p>${btn('Open lesson")
edit('function adaptive(){begin','function adaptive(){if(C===0)return personalized();begin')
edit("if(r.mode!=='Adaptive practice'||","if(r.mode==='Adaptive practice'&&r.c===0&&r.k+1<r.set.length){const plan=layout(20),i=r.k+1,q=selectDaily(plan,i,r.set.slice(0,i).map(a=>a.q));r.set[i]={q,order:shuffle(q.a),answer:null,cut:[],sec:0,paths:[]};return}if(r.mode!=='Adaptive practice'||")
edit(' delete D.run\n if(D.modules',""" if(r.mode===dailyMode){
  if(!r.set.every(a=>a.saved))return show('Home')
  D.dailyDone={date:day(),n:r.set.length,w:r.set.filter(a=>a.answer===a.q.a[0]).length}
  delete D.daily
 }
 delete D.run
 unpark()
 if(D.modules""")
edit("btn('Done',()=>show('Practice'),'primary')","btn('Done',()=>show(rows[0]?.mode===dailyMode?'Home':'Practice'),'primary')")
edit('interval=ok?Math.min','interval=ok&&!hintsUsed?Math.min')
edit('old.interval*2','(old.interval||1)*2')
edit("()=>begin(pick(list,10,0,true),'Adaptive practice')","adaptive")
s=s.replace("stats(l).n?score(l)+'%'","stats(l).n?stats(l).acc")
edit("bar(s.m,100)","bar(s.wins,s.n)")
edit("Mastery by skill','<small>Each skill uses correct answers divided by attempts, with a minimum denominator of four. Lessons average their skills.","Accuracy by skill','<small>See Skill evidence in SAT Progress for confidence and retention.")
swap('  const m=est(hit','btn(\'Set my goal\'',"""  screen('Starting point','Practice accuracy');el('div',(hit[0]+hit[1])+' / 20','big');el('div','Math '+hit[0]+'/10, Reading & Writing '+hit[1]+'/10','box');""")
swap(' const math=est(sum',"btn('See progress'", """ delete S.mock;save();
 screen('Test complete','Missed questions are in Review.');el('div',(sum[0]+sum[1])+' / 98','big');el('div','Math '+sum[0]+'/44, Reading & Writing '+sum[1]+'/54','box');""")
Path('../index.html').write_text(s)
