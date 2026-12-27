def details(s):
 def rep(old,new):
  nonlocal s
  assert old in s,old[:150]
  s=s.replace(old,new)
 # Consistent icon usage: no Unicode status symbols or oversized feedback artwork.
 rep('M20 6 9 17l-5-5','M5 12.5l4.25 4.25L19 7')
 rep("?'✓':'',stats(l).n?score(l)+'%':'→'","?statusMark('success','Completed'):'',stats(l).n?score(l)+'%':ic('next')")
 rep("${on?ic('check'):ic('lock')}","${statusMark(on?'success':'locked',on?'Earned':'Locked')}")
 rep("'<span>'+math(a)+'</span>',b=>check(a)","'<span class=answerCopy>'+math(a)+'</span>',b=>check(a,b)")
 rep("let ok=a===q.a[0];b.classList.add(ok?'right':'wrong');record", """let ok=a===q.a[0];b.classList.add(ok?'right':'wrong');
 if(!q.numeric){const choices=[...b.parentElement.querySelectorAll('.option')];choices.forEach(x=>x.disabled=true);const correct=choices.find(x=>x.dataset.answer===q.a[0]);if(correct){correct.classList.add('right');correct.insertAdjacentHTML('beforeend',statusMark('success','Correct answer'))}if(!ok)b.insertAdjacentHTML('beforeend',statusMark('error','Your answer'))}
 record""")
 rep("shuffle(q.a).map(a=>btn('<span class=answerCopy>'+math(a)+'</span>'","shuffle(q.a).map((a,j)=>btn('<b class=choiceLetter>'+String.fromCharCode(65+j)+'</b><span class=answerCopy>'+math(a)+'</span>'")
 rep("b=>check(a,b),'option'","b=>check(a,b),'option','data-answer=\"'+esc(a).replace(/\x22/g,'&quot;')+'\"'")
 rep("$('result').innerHTML=(ok?'Correct. ':'Answer · '+math(q.a[0])+'<br>')+explanation(q)","$('result').className='answerFeedback '+(ok?'isCorrect':'isIncorrect');$('result').innerHTML=feedbackHeading(ok)+(ok?'':'<p class=correctAnswer>Correct answer · '+math(q.a[0])+'</p>')+explanation(q)")
 rep('<section class="box stack" ${article?', '<section class="box stack lessonCheckpoint" ${article?')
 rep("choices.map(x=>'<button class=option>'+math(x)+'</button>')","choices.map((x,j)=>'<button class=option><b class=choiceLetter>'+String.fromCharCode(65+j)+'</b><span class=answerCopy>'+math(x)+'</span></button>')")
 rep("buttons[key].classList.add('right')","buttons[key].classList.add('right');buttons[key].insertAdjacentHTML('beforeend',statusMark('success','Correct answer'))")
 rep("if(j!==key)b.classList.add('wrong')","if(j!==key){b.classList.add('wrong');b.insertAdjacentHTML('beforeend',statusMark('error','Your answer'))}")
 rep("note.innerHTML='<p>'+(j===key?'Correct. ':'Answer · '+math(choices[key])+'. ')+math(why)+'</p><button class=primary>'","note.className='answerFeedback '+(j===key?'isCorrect':'isIncorrect');note.innerHTML=feedbackHeading(j===key)+(j===key?'':'<p class=correctAnswer>Correct answer · '+math(choices[key])+'</p>')+'<p>'+math(why)+'</p><button class=primary>'")
 rep("host.innerHTML='<button class=plain>Retry quick checks</button>'","host.innerHTML='<div class=checksComplete>'+statusMark('success','')+'<div><strong>Quick checks complete</strong><small>Continue to the checkpoint when ready.</small></div></div><button class=plain>Retry quick checks</button>'")
 rep("host.firstElementChild.onclick=()=>{state.answers=[];step(0)}","host.lastElementChild.onclick=()=>{state.answers=[];step(0)}")
 rep("'<h2>Quick check · '+(i+1)+' / '+article.checks.length+'</h2><div>'","'<div class=checkHeading><h2>Quick check</h2><small>'+(i+1)+' of '+article.checks.length+'</small></div>'+checkTrack(i,article.checks.length)+'<div class=checkPrompt>'")
 rep("<span>${math(x)}</span>`,()=>choose(x)", """<span class=answerCopy>${math(x)}</span>${a.saved?(x===q.a[0]?statusMark('success','Correct answer'):x===a.answer?statusMark('error','Your answer'):''):''}`,()=>choose(x)""")
 rep("btn('⊘',()=>", "btn(detailIcon('eliminate'),()=>")
 rep("'plain','aria-label=\"Eliminate choice ","'eliminate','aria-label=\"Eliminate choice ")
 rep("<div class=note role=status><h3>${a.answer===q.a[0]?'Correct':'Answer · '+math(q.a[0])}</h3>${explanation(q)}","<div class=\"note answerFeedback ${a.answer===q.a[0]?'isCorrect':'isIncorrect'}\" role=status>${feedbackHeading(a.answer===q.a[0])}${a.answer===q.a[0]?'':'<p class=correctAnswer>Correct answer · '+math(q.a[0])+'</p>'}${explanation(q)}")
 rep("btn(a.flag?'⚑ Flagged':'⚐ Flag',b=>{a.flag=!a.flag;b.textContent=a.flag?'⚑ Flagged':'⚐ Flag';save()})", "btn(flagLabel(a.flag),b=>{a.flag=!a.flag;b.innerHTML=flagLabel(a.flag);b.setAttribute('aria-pressed',a.flag);save()},'flagControl','aria-pressed=\"'+!!a.flag+'\"')")
 rep("btn('✎ Scratchpad',()=>", "btn(detailIcon('pencil')+'<span>Scratchpad</span>',()=>")
 rep("b.insertAdjacentHTML('beforeend',ic('check'))","b.insertAdjacentHTML('beforeend',statusMark('success','Correct answer'))")
 rep("b.insertAdjacentHTML('beforeend',ic('x'))","b.insertAdjacentHTML('beforeend',statusMark('error','Your answer'))")
 a=s.index('<h2><svg viewBox="0 0 60 60"')
 b=s.index("${ok?'<p>+10 XP",a)
 s=s[:a]+'${feedbackHeading(ok)}'+s[b:]
 rep("sh.setAttribute('role','status');","sh.setAttribute('role','status');sh.classList.add('answerFeedback',ok?'isCorrect':'isIncorrect');")
 # Replace the noisy tessellated star result with a legible accuracy dial.
 a=s.index('function figure(score,total)');b=s.index('\nfunction run(',a)
 s=s[:a]+"""function figure(score,total){
 const p=total?Math.round(score/total*100):0,good=p>=80,col=good?'var(--good)':'var(--main)'
 return `<div class=sessionGraphic><svg class=session viewBox="0 0 180 180" role="img" aria-label="${score} of ${total} correct"><circle cx="90" cy="90" r="72" fill="none" stroke="var(--line)" stroke-width="10"/><circle class=resultArc cx="90" cy="90" r="72" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round" transform="rotate(-90 90 90)" pathLength="100" stroke-dasharray="${p} 100"/><g transform="translate(78 38)" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${IC[good?'check':'progress']}</g><text x="90" y="100" class=sessionNumber text-anchor="middle">${p}%</text><text x="90" y="121" class=sessionLabel text-anchor="middle">Accuracy</text></svg></div>`
}
""" +s[b:]
 rep('<summary class="${q.ok?\'right\':\'wrong\'}">${i+1}. ${math(q.p)}</summary>', '<summary class="resultRow ${q.ok?\'right\':\'wrong\'}">${statusMark(q.ok?\'success\':\'error\',q.ok?\'Correct\':\'Incorrect\')}<span>${i+1}. ${math(q.p)}</span>${ic(\'next\')}</summary>')
 # Simpler path nodes with a real start indicator, completion check, and distinct lock.
 rep("const [x,y]=pos[n.h],g=document.createElementNS(NS,'g');","const [x,y]=pos[n.h],g=document.createElementNS(NS,'g');g.setAttribute('class','pathNode '+(n.done?'completed':n.open?'available':'locked'));")
 rep("g.setAttribute('aria-label',n.name)","g.setAttribute('aria-label',n.name+', '+(n.done?'completed':n.open?'available':'locked'))")
 rep("g.querySelector('.hit').setAttribute('fill-opacity',j==n.h?.15:0)","(g.classList.toggle('selected',j===n.h),g.setAttribute('aria-pressed',j===n.h),g.querySelector('.hit').setAttribute('fill-opacity',j==n.h?.13:0))")
 rep("r=\"26\" fill=\"${n.done?c:n.open?'var(--soft)':'var(--card)'}\" stroke=\"${n.open?c:'var(--line)'}\" stroke-width=\"3\"","r=\"27\" fill=\"${n.done?c:n.open?'var(--card)':'var(--soft)'}\" stroke=\"${n.open?c:'var(--line)'}\" stroke-width=\"2\"")
 rep("${n.p?`<circle", "${n.p&&!n.done?`<circle")
 rep("stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"scale(.92)\">${IC[n.done?'check':!n.open?'lock':n.mixed?'practice':'next']}","stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"scale(.92)\">${n.done?IC.check:!n.open?IC.lock:n.mixed?detailPaths.practice:detailPaths.play}")
 rep("<p style=\"color:${c};margin:0\"><b>${!n.open?'Locked':n.done?'Completed':n.p?'In progress':'Not started'}</b></p>","<div class=pathStatus>${statusMark(n.done?'success':!n.open?'locked':'ready','')}<b>${!n.open?'Locked':n.done?'Completed':n.p?'In progress':'Not started'}</b></div>")
 return s
