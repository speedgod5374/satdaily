// Read-only analytics; the study engine remains the source of truth.
// Chart definitions remain available without adding a disclosure row to either card.
function insightInfo(label,title,content){
 return `<span class="insight-tools"><span class="insight-period">All time</span><button type="button" class="insight-info" aria-label="${label}" title="${label}" aria-haspopup="dialog" onclick="showInsightInfo(this)"><span aria-hidden="true">i</span></button><template><h2>${title}</h2>${content}</template></span>`
}
function showInsightInfo(button){
 const dialog=document.getElementById('insightDialog'),template=button.parentElement.querySelector('template');
 const fragment=template.content.cloneNode(true);
 document.getElementById('insightTitle').textContent=fragment.querySelector('h2').textContent;
 fragment.querySelector('h2').remove();
 document.getElementById('insightBody').replaceChildren(fragment);
 dialog.showModal();
}

const insightShort={
 'Algebra':'Algebra','Advanced Math':'Advanced Math','Problem-Solving and Data Analysis':'Data analysis','Geometry and Trigonometry':'Geometry & trig','Information and Ideas':'Info & ideas','Craft and Structure':'Craft & structure','Expression of Ideas':'Expression','Standard English Conventions':'Conventions','Unmapped':'Unmapped'
};
function insightData(engine){
 const domains=[...new Map(Object.values(engine.curriculum).map(s=>[s.domain,{name:s.domain,section:s.section}])).values()];
 const rows=engine.events(0).map(r=>{
  const m=engine.academicFor(r),skill=engine.curriculum[m?.code],level=engine.instructionalDifficulty(r);
  return {r,domain:skill?.domain||'Unmapped',section:skill?.section||'Unmapped',code:skill?.id,level:Number.isInteger(level)&&level>=1&&level<=5?level:0,ok:r.ok===true};
 });
 return {domains,rows};
}
function stages25(engine,rows){
 const evidence=engine.curriculumEvidence();
 const practiced=evidence.filter(x=>x.attempts>0),sufficient=practiced.filter(x=>x.distinct>=3),strong=sufficient.filter(x=>x.label==='Check retention');
 const retained=strong.filter(x=>rows.filter(r=>r.code===x.id).slice(-8).some(({r,ok})=>ok&&r.review===true&&r.hintsUsed===0&&!['Guess','Unsure'].includes(r.certainty)&&r.date>=engine.day(-21)));
 return [evidence,practiced,sufficient,strong,retained]
}
function insightFunnelData(engine,rows){return stages25(engine,rows).map(a=>a.length)}
function stage25(i,label){
 const list=stages25(st,insightData(st).rows)[i]
 $('insightTitle').textContent=label
 $('insightBody').innerHTML=list.map(x=>'<button class="stageLink" onclick="openSkill25(this)">'+safe(x.skill)+'</button>').join('')||'<p>No skills at this stage yet.</p>'
 $('insightDialog').showModal()
}
function openSkill25(b){
 $('insightDialog').close()
 enterStudy('bank',{skill:b.textContent})

}
// Two-column Sankey: subject is encoded by node/ribbon color, with counts outside
// the ribbons; each domain contributes its exact correct and incorrect totals.
function insightSankey(){
 const {domains,rows}=insightData(st),groups=[...domains,{name:'Unmapped',section:'Unmapped'}].map(d=>({...d,n:rows.filter(r=>r.domain===d.name).length,c:rows.filter(r=>r.domain===d.name&&r.ok).length})).filter(d=>d.n);
 const total=rows.length,correct=rows.filter(r=>r.ok).length;
 if(!total)return '<section class="card insight-flow"><div class="card-head"><h2>Question Outcomes</h2><span class="insight-period">All time</span></div><div class="insight-empty">Complete a practice question to see your question outcomes by domain.</div></section>';
 const scale=Math.min(210,Math.max(120,groups.length*24))/total;
 const gap=13,slot=40;
 const span=list=>list.reduce((n,g)=>n+Math.max(slot,g.n*scale),0)+Math.max(0,list.length-1)*gap;
 const results=[{name:'Correct',n:correct},{name:'Incorrect',n:total-correct}].filter(g=>g.n);
 const height=Math.max(span(groups),span(results))+8;
 const place=list=>{let y=(height-span(list))/2;return list.map(g=>{const h=g.n*scale,box=Math.max(slot,h),port=y+(box-h)/2;const d={...g,h,port,center:y+box/2,cursor:0};y+=box+gap;return d})};
 const left=place(groups),right=place(results);
 const color=s=>s==='Math'?'var(--math-chart,#3386fa)':s==='Reading & Writing'?'var(--rw-chart,#9759f5)':'var(--flow-other,#94a3b8)';
 const resultColor=s=>s==='Correct'?'var(--flow-correct,#86bf21)':'var(--flow-incorrect,#fb5276)';
 const ribbon=(y,y2,n,c,title)=>{if(!n)return '';const h=n*scale;return `<path class="flow-ribbon" d="M9 ${y} C130 ${y},170 ${y2},291 ${y2} L291 ${y2+h} C170 ${y2+h},130 ${y+h},9 ${y+h} Z" fill="${c}"><title>${title}</title></path>`};
 let links='';
 for(const g of left){let y=g.port;for(const [name,n] of [['Correct',g.c],['Incorrect',g.n-g.c]]){if(!n)continue;const b=right.find(o=>o.name===name);links+=ribbon(y,b.port+b.cursor,n,color(g.section),g.name+' → '+name+': '+n);b.cursor+=n*scale;y+=n*scale}}
 const node=(g,x,c)=>`<rect x="${x}" y="${g.port}" width="9" height="${g.h}" rx="${Math.min(2.5,g.h/2)}" fill="${c}"><title>${g.name}: ${g.n} attempts</title></rect>`;
 const label=(g,side)=>`<div class="flow-side-label" style="top:${g.center/height*100}%"><span>${side==='left'?insightShort[g.name]:g.name}</span><small>${g.n} ${side==='right'?'· '+Math.round(g.n/total*100)+'%':''}</small></div>`;
 return `<section class="card insight-flow"><div class="card-head"><h2>Question Outcomes</h2>${insightInfo('View domain totals','Domain totals','<div class="flow-table">'+groups.map(g=>`<div><span>${g.name}</span><b>${g.c}/${g.n} correct</b></div>`).join('')+'</div>')}</div><div class="insight-value">${total} <span>attempt${total===1?'':'s'}</span></div><div class="flow-v2"><div class="flow-head"><span>Domain</span><span>Outcome</span></div><div class="flow-layout" style="--flow-height:${height}px"><div class="flow-side flow-left">${left.map(g=>label(g,'left')).join('')}</div><svg class="flow-chart" viewBox="0 0 300 ${height}" preserveAspectRatio="none" role="img" aria-label="${total} attempts, ${correct} correct, ${total-correct} incorrect. Domain totals available from the info button.">${links}${left.map(g=>node(g,0,color(g.section))).join('')}${right.map(g=>node(g,291,resultColor(g.name))).join('')}</svg><div class="flow-side flow-right">${right.map(g=>label(g,'right')).join('')}</div></div><div class="flow-key"><span><i style="background:var(--math-chart,#3386fa)"></i>Math</span><span><i style="background:var(--rw-chart,#9759f5)"></i>Reading &amp; Writing</span>${groups.some(g=>g.section==='Unmapped')?'<span><i style="background:var(--flow-other,#94a3b8)"></i>Unmapped</span>':''}</div></div></section>`;
}
// Each segment has equal horizontal spacing; ribbon height is the fraction of
// curriculum skills meeting that stage. No minimum thickness for zero counts.
function insightFunnelShape(counts){
 const total=counts[0]||1,heights=counts.map(n=>n/total*88),mid=54,w=100;
 return heights.map((h,i)=>{
  const next=heights[i+1]??h,x=i*w,hi=mid-h/2,lo=mid+h/2,hi2=mid-next/2,lo2=mid+next/2;
  return `<path class="funnel-segment stage-${i}" d="M${x} ${hi} L${x+56} ${hi} C${x+79} ${hi},${x+78} ${hi2},${x+w} ${hi2} L${x+w} ${lo2} C${x+78} ${lo2},${x+79} ${lo},${x+56} ${lo} L${x} ${lo} Z"><title>${counts[i]} of ${counts[0]} skills</title></path>`;
 }).join('');
}
function insightFunnel(){
 const {rows}=insightData(st),counts=insightFunnelData(st,rows),labels=['All skills','Practiced','Assessed','Strong','Spaced review'];
 const total=counts[0]||1;
 return `<section class="card insight-funnel"><div class="card-head"><h2>Skill Mastery Funnel</h2>${insightInfo('How mastery stages are measured','Mastery stages','<p>Each stage is a subset of the previous stage. Percentages are relative to all curriculum skills.</p><dl><div><dt>Assessed</dt><dd>At least 3 distinct recent questions.</dd></div><div><dt>Strong</dt><dd>At least 80% correct without hints over the most recent 8 attempts, or fewer if only 3–7 are recorded.</dd></div><div><dt>Spaced review</dt><dd>A successful, unaided due review within the recent 8 attempts and last 21 days.</dd></div></dl><p class="insight-note">These are practice indicators, not confirmed SAT mastery.</p>')}</div><div class="insight-value">${counts[1]}<span> / ${counts[0]} skills practiced</span></div><div class="funnel-v2"><div class="funnel-plot"><div class="funnel-pcts">${counts.map((n,i)=>`<span><b>${Math.round(n/total*100)}%</b></span>`).join('')}</div><svg class="funnel-shape" viewBox="0 0 500 108" preserveAspectRatio="none" role="img" aria-label="Skill funnel: ${labels.map((l,i)=>l+' '+counts[i]).join(', ')}"><path class="funnel-guide" d="M0 54H500"/><g class="funnel-halo">${insightFunnelShape(counts)}</g>${insightFunnelShape(counts)}${[100,200,300,400].map(x=>`<path class="funnel-divider" d="M${x} 8V100"/>`).join('')}</svg></div><div class="funnel-stages">${counts.map((n,i)=>`<button type="button" class="funnel-stage" onclick="stage25(${i},'${labels[i]}')"><span><i class="stage-${i}"></i>${labels[i]}</span><b>${n}</b></button>`).join('')}</div></div></section>`;
}
function insightDifficulty(){
 const {domains,rows}=insightData(st),levels=st.difficultyLevels;
 const cells=domains.map(d=>({...d,levels:levels.map((_,i)=>{const a=rows.filter(r=>r.domain===d.name&&r.level===i+1);return {n:a.length,c:a.filter(r=>r.ok).length}})}));
 const omitted=rows.filter(r=>r.domain==='Unmapped'||!r.level).length;
 return `<section class="card insight-difficulty"><div class="card-head"><h2>Difficulty by Domain</h2><span class="insight-period">All time</span></div><p class="insight-caption">Correct answers by instructional difficulty. Select a cell for its exact sample size.</p><div class="difficulty-grid" role="group" aria-label="Difficulty accuracy heatmap"><span></span>${levels.map((l,i)=>`<span class="difficulty-level" title="${l}">L${i+1}</span>`).join('')}${cells.map(d=>`<span class="difficulty-domain" title="${d.name}">${insightShort[d.name]}</span>`+d.levels.map(({n,c},i)=>{const rate=n?Math.round(c/n*100)/100:null;const band=n===0?'none':rate<.5?'low':rate<.8?'mid':'high';const detail=`${d.name} · ${levels[i]}: ${n?c+' of '+n+' correct'+(n<3?' (limited evidence)':''):'No attempts'}`;return `<button type="button" class="difficulty-cell ${band} ${n>0&&n<3?'limited':''}" aria-label="${detail}" aria-pressed="false" title="${detail}" data-domain="${d.name}" data-level="${levels[i]}" onclick="selectInsightCell(this)">${n?Math.round(rate*100)+'%':'—'}</button>`}).join('')).join('')}</div><div class="difficulty-legend"><span><i class="none"></i>No data</span><span><i class="low"></i>&lt;50%</span><span><i class="mid"></i>50–79%</span><span><i class="high"></i>80–100%</span><span><i class="limited"></i>1–2 attempts</span></div><output class="difficulty-output" aria-live="polite">L1 Foundation · L5 Complex transfer${omitted?' · '+omitted+' unclassified attempts excluded':''}</output></section>`;
}
function selectInsightCell(button){
 const card=button.closest('section');
 card.querySelectorAll('.difficulty-cell[aria-pressed="true"]').forEach(e=>e.setAttribute('aria-pressed','false'));
 button.setAttribute('aria-pressed','true');card.querySelector('output').textContent=button.getAttribute('aria-label');
 const drill=document.createElement('button');drill.textContent='Browse questions';drill.className='textbtn';drill.onclick=()=>enterStudy('bank',{domain:button.dataset.domain,level:button.dataset.level});card.querySelector('output').append(' ',drill)
}
function insightCards(){return '<div class="insight-grid">'+insightSankey()+insightFunnel()+insightDifficulty()+'</div>'}
