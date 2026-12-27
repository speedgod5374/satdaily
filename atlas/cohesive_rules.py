def cohesive(s):
 # Library/secondary page headings use the main screen heading component.
 s=s.replace('<header><h1>${esc(head)}</h1>${scope?', '<header class="subTitle tone${page===1?0:page===4?2:page===5?3:1}"><div><h1>${esc(head)}</h1>${scope?')
 s=s.replace("opts()}</select>` :''}", "opts()}</select>` :''}") # version-independent no-op; exact close below
 assert "opts()}</select>`:''}</header>" in s
 s=s.replace("opts()}</select>`:''}</header>", "opts()}</select>`:''}</div>${illustrate(page===1?'curriculum':page===4?'data':page===5?'settings':page===3?'timer':'practice')}</header>")
 # Curriculum unit panels, heading artwork derived from the real unit name.
 start=s.index('function learn(){')
 end=s.index('function lab(t){',start)
 part=s[start:end].replace("groups.map((u,i)=>panel(`<small>Unit ${i+1}</small>　${esc(u)}`,", "groups.map((u,i)=>unitPanel(u,i,")
 assert 'unitPanel(u,i,' in part
 s=s[:start]+part+s[end:]
 # Add a class to result summary and builder without changing their callbacks.
 s=s.replace('let form=`<section class="box stack">','let form=`<section class="box stack builderForm">')
 s=s.replace("draw(panel('Session results',","draw(panel('Session results',")
 s=s.replace("root.className='';root.innerHTML='<div id=\"view\"></div>'","root.className='';root.innerHTML='<div id=\"view\"></div>'")
 s=s.replace(" if($('prompt'))$('n').hidden=true"," styleStudyView(view,head);\n if($('prompt'))$('n').hidden=true")
 # Progress: selectable mastery bars retain the same exact statistics, selected topic, pagination and practice action.
 i=s.index(' const draw=()=>{wc.innerHTML=')
 j=s.index("  const x=all[wedge]",i)
 s=s[:i]+""" const draw=()=>{
  wc.className='card masteryCard'
  wc.innerHTML='<h2>Mastery by topic</h2><div class=masteryRows>'+topics.map((t,i)=>`<button class=masteryRow data-i="${i}" aria-pressed="${wedge===i}" style="--topic:${COL[i%6]}"><span class="masteryArt">${illustrate(artworkKey(t))}</span><span class=masteryText><span>${study.esc(t)}</span><span class=masteryMeter><i style="width:${all[i].n?all[i].p:0}%"></i></span></span><b>${all[i].n?all[i].p+'%':'—'}</b></button>`).join('')+'</div>'
  wc.querySelectorAll('[data-i]').forEach(g=>g.onclick=()=>{wedge=+g.dataset.i;draw();wc.querySelector(`[data-i="${wedge}"]`).focus({preventScroll:true})});
"""+s[j:]
 # Replace extruded calendar blocks with readable, proportional color intensity. Preserve date selection.
 i=s.index('   out+=`<g data-t=')
 j=s.index('  cal.insertAdjacentHTML',i)
 s=s[:i]+"""   out+=`<g data-t="${date.toLocaleDateString('en-US',{month:'short',day:'numeric'})}: ${fut?'not yet':v+' questions'}" tabindex="0" role="button" aria-label="${name} ${d}, ${v} questions"><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="8" fill="${v?'var(--main)':fut?'var(--card)':'var(--soft)'}" fill-opacity="${v?Math.min(1,.23+v*.07):1}" stroke="var(--line)"/><text x="${x+27}" y="${y+32}" style="${v>=8?'fill:white':'fill:var(--ink)'}">${d}</text></g>`}
"""+s[j:]
 # identify score/rewards/calendar panels for styling and headings
 s=s.replace("const box=node(to,'div','card'),all=S.scores","const box=node(to,'div','card scoreDetail'),all=S.scores")
 s=s.replace("const cal=node(R,'div','card');","const cal=node(R,'div','card activityCard');")
 s=s.replace("node(R,'div','card').innerHTML=`<h2>Streak rewards","node(R,'div','card rewardsCard').innerHTML=`<h2>Streak rewards")
 s=s.replace("node(tiles", "node(tiles")
 # The winding learning map has stronger color, larger spacing and readable labels.
 s=s.replace('pos.length*94+32','pos.length*108+42').replace('48+h*94','48+h*108').replace('stroke="${c}" stroke-width="2"/></svg>','stroke="${c}" stroke-width="3.6" stroke-opacity=".55"/></svg>')
 s=s.replace('class="hit" cx="${x}" cy="${y}" r="36"','class="hit" cx="${x}" cy="${y}" r="37"')
 s=s.replace("fill=\"${n.done?c:'var(--card')}\"","fill=\"${n.done?c:'var(--card')}\"") # original node fill preserved below
 s=s.replace("fill=\"${n.done?c:'var(--card)'}\" stroke=\"var(--line)\" stroke-width=\"5\"","fill=\"${n.done?c:n.open?'var(--soft)':'var(--card)'}\" stroke=\"${n.open?c:'var(--line)'}\" stroke-width=\"3\"")
 s=s.replace("map=node(left,'div','card'),info=node(right,'div','card info')","map=node(left,'div','card pathMap'),info=node(right,'div','card info pathInfo')")
 s=s.replace("info.innerHTML=`<p style=\"color:${c}","info.style.setProperty('--topic',c);info.innerHTML=`<p style=\"color:${c}")
 # Active questions use consistent topic color, while keeping a quiet prompt and answer area.
 s=s.replace('class="box stack taskSheet"><div class=spread>', 'class="box stack taskSheet" style="--topic:${unitColor(l.u)}"><div class=spread>')
 # Use consistent accent choices in calendar and practice feedback.
 return s
