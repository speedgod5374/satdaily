# SAT Daily: design reference

Give this whole file to an AI before asking it to design or build any part of SAT Daily.

## Product
A free SAT prep website, competing with apps such as OnePrep and Brainblast. Its core is a learning path and analytics. It must work well on phones and computers.

## Feel
Professional, modern, clearly educational. References: Khan Academy, Mathigon. White cards, clear structure, and math-inspired visuals used as **interface elements** (navigation, progress, rewards), not only as lesson pictures.

## Tokens
| Use | Value |
|---|---|
| Page / card background | #f7f8fa / #ffffff |
| Text / secondary text | #14213d / #5a6478 |
| Border | #e3e6ec (1px); controls #c9cfda |
| Algebra, primary actions | #1865f2 (tint #e8f0fe) |
| Advanced math | #7b3fe4 (tint #f1eafd) |
| Data, correct | #0d8a6a (tint #e2f4ee) |
| Geometry, incorrect | #c2540a (tint #fdeee2) |
| Radius | cards 12px, controls 8px |
| Spacing | 4px scale; card padding 20px |
| Type | current app uses the Allo variable font; the code below falls back to Figtree or the system font. Body 15px, section title 20px, page title 30px |
| Motion | lines draw themselves in 0.5 to 1.4s; respect reduced motion |

## Approved components
| ID | Component | Where it goes | Behavior |
|---|---|---|---|
| A | Skill map | Home | Nodes with progress rings; tap for details and a start button. Mobile: show one unit at a time |
| B | Readiness wheel | Progress | One wedge per skill; length is accuracy; tap to practice. Center shows estimated score |
| C | Line art unit cards | Home | Unit drawing traces itself on hover or tap |
| D | 3D solids | Streak rewards | 3 days tetrahedron, 7 cube, 14 octahedron, 30 icosahedron |
| E | Small pieces | Throughout | Compass-arc daily goal, ruler progress bar, line art empty state |
| H | 3D calendar | Progress | Normal month grid; a day lifts higher with more questions |
| I | Session figure | End of a round | Decagon of ten triangles with a ten-point star; one triangle fills per correct answer. Scale to the round length if not 10 |
| J | Answer feedback | Question screen | Plain panel under the choices; check or cross draws itself |

## Rejected. Do not bring these back
- A mountain-expedition theme, a dark arcade theme and a test-booklet theme (too thin, no clear direction)
- Radial skill map
- "Road to test day" number line
- Graph paper behind answer feedback
- Isometric (diagonal) calendar and petal-shaped session art

## Rules
- All numbers in the code are made up. Never show them to users as real.
- Label any score estimate as an estimate.
- Do not copy College Board questions or other sites' content. Do not copy Khan Academy or Mathigon artwork; they are references for feel only.
- Color is never the only signal: keep labels, icons or numbers too.
- Controls must work by keyboard and be at least 40px tall.

## Not designed yet
Question screen as a whole, landing page, dark mode, accounts.

## Working code
One self-contained HTML file with every approved component. Save as `components.html` and open it in a browser.

```html
<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SAT Daily components</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f7f8fa;color:#14213d;font:500 15px/1.5 Figtree,system-ui,sans-serif}main{max-width:1040px;margin:auto;padding:32px 16px 64px}h1{font-size:30px;margin:0}h2{font-size:20px;margin:40px 0 4px}h3{font-size:16px;margin:0}p{margin:0;color:#5a6478}
.card{background:#fff;border:1px solid #e3e6ec;border-radius:12px;padding:20px}.row{display:grid;gap:16px;margin-top:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}.split{display:grid;grid-template-columns:2fr 1fr;gap:16px;margin-top:12px}@media(max-width:700px){.split{grid-template-columns:1fr}}
svg,canvas{display:block;width:100%}button{font:700 14px Figtree,system-ui;border-radius:8px;border:1px solid #c9cfda;background:#fff;color:#14213d;min-height:40px;padding:0 16px;cursor:pointer}.go{background:#1865f2;border-color:#1865f2;color:#fff;width:100%;margin-top:12px}button:focus-visible,[tabindex]:focus-visible{outline:3px solid #1865f2;outline-offset:2px}
text{font:12px Figtree,system-ui;fill:#5a6478;text-anchor:middle}.unit{cursor:pointer;overflow:hidden}.unit svg{height:100px;margin-bottom:8px}.unit path,.unit circle.l{fill:none;stroke-width:2;stroke-dasharray:1;stroke-dashoffset:0}.unit:hover path,.unit:hover circle.l,.unit:focus path,.unit:focus circle.l{animation:d 1s ease}@keyframes d{from{stroke-dashoffset:1}}
.solid{text-align:center}.solid canvas{height:110px}.locked{opacity:.4}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<main><h1>SAT Daily components</h1>
<h2>A. Skill map as the home screen</h2><p>This replaces a list of lessons. Tap a node to see it and start.</p>
<div class="split"><div class="card"><svg id="map" viewBox="0 0 640 340"></svg></div><div class="card" id="panel" aria-live="polite"></div></div>
<h2>B. Readiness wheel as the progress menu</h2><p>Tap a wedge to open that skill.</p>
<div class="split"><div class="card"><svg id="wheel" viewBox="-250 -165 500 330" style="max-height:380px;margin:auto"></svg></div><div class="card" id="wp" aria-live="polite"></div></div>
<h2>C. Line art unit cards</h2><p>The drawing traces itself when you hover or tap.</p><div class="row" id="units"></div>
<h2>D. 3D solids as streak rewards</h2><p>Each streak milestone unlocks a solid with more faces.</p><div class="row" id="solids" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"></div>
<h2>E. Small pieces</h2><div class="row"><div class="card"><h3>Daily goal</h3><p>Drawn like a compass arc</p><svg id="goal" viewBox="0 0 200 130"></svg></div><div class="card"><h3>Round progress</h3><p>A ruler instead of a plain bar</p><svg id="ruler" viewBox="0 0 200 130"></svg></div><div class="card"><h3>Nothing to review</h3><svg viewBox="0 0 200 100" fill="none" stroke="#1865f2" stroke-width="2"><path d="M20 80H180M40 80Q100 -30 160 80"/><path d="M82 54l12 12 24-28" stroke="#0d8a6a" stroke-width="4"/></svg><p style="text-align:center">All caught up. Come back tomorrow.</p></div></div>
<h2>H. 3D practice calendar</h2><p>Laid out like a normal calendar. A day lifts higher the more you practice.</p><div class="card" style="margin-top:12px"><svg id="iso" viewBox="0 0 640 390" style="max-width:640px;margin:auto"></svg><h3 id="day" style="text-align:center">December: tap a day</h3></div>
<h2>I. Session art</h2><p>A decagon of ten triangles with a ten-point star. Each correct answer fills one triangle.</p><div class="split"><div class="card"><svg id="art" viewBox="-110 -110 220 220" style="max-height:260px;margin:auto"></svg></div><div class="card"><h3>Round complete</h3><p id="st"></p><label>Try a score<input id="sc" type="range" min="0" max="10" value="7" style="width:100%"></label></div></div>
<h2>J. Answer feedback</h2><p>A plain panel under the choices. The mark draws itself.</p><div class="card" style="max-width:520px;margin-top:12px"><h3>If 3x + 7 = 22, what is x?</h3><div id="opts" style="display:grid;gap:8px;margin-top:12px"></div><div id="fb" aria-live="polite"></div></div></main>
<script>
{
const $=i=>document.getElementById(i),C={a:'#1865f2',v:'#7b3fe4',d:'#0d8a6a',g:'#c2540a'};
const N=[['Linear equations',60,170,92,'a'],['Functions',180,80,81,'a'],['Systems',180,260,74,'a'],['Inequalities',190,170,55,'a'],['Quadratics',330,60,38,'v'],['Percentages',340,270,86,'d'],['Exponentials',470,80,0,'v'],['Circles',420,180,20,'g'],['Statistics',500,270,0,'d'],['Trigonometry',570,170,0,'g']],E=[[0,1],[0,2],[0,3],[1,4],[2,5],[4,6],[4,7],[2,7],[5,8],[7,9]];
const state=p=>p>=80?'Mastered':p>0?'In progress':'Not started';
const arc=(x,y,r,p,c,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 ${x} ${y})"/>`;
function map(k){$('map').innerHTML=E.map(([a,b])=>{const A=N[a],B=N[b],m=(A[1]+B[1])/2;return`<path d="M${A[1]} ${A[2]}C${m} ${A[2]} ${m} ${B[2]} ${B[1]} ${B[2]}" fill="none" stroke="${a==k||b==k?C[N[k][4]]:'#d5dae3'}" stroke-width="${a==k||b==k?3:1.5}"/>`}).join('')+N.map(([n,x,y,p,u],i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer">${i==k?`<circle cx="${x}" cy="${y}" r="29" fill="${C[u]}" opacity=".12"/>`:''}<circle cx="${x}" cy="${y}" r="20" fill="${p>=80?C[u]:'#fff'}" stroke="#d5dae3" stroke-width="4"/>${arc(x,y,20,p,C[u],4)}${p>=80?`<path d="M${x-7} ${y}l5 5 9-10" fill="none" stroke="#fff" stroke-width="3"/>`:`<text x="${x}" y="${y+4}">${p?p+'%':''}</text>`}<text x="${x}" y="${y+40}">${n}</text></g>`).join('');
const [n,,,p,u]=N[k],pre=E.filter(e=>e[1]==k).map(e=>N[e[0]][0]),nx=E.filter(e=>e[0]==k).map(e=>N[e[1]][0]);
$('panel').innerHTML=`<p style="color:${C[u]}"><b>${state(p)}</b></p><h2 style="margin:4px 0">${n}</h2><p>${p?p+'% correct':'No answers yet'}</p><p style="margin-top:12px">${pre.length?'Builds on '+pre.join(', '):'A starting skill'}</p><p>${nx.length?'Leads to '+nx.join(', '):'End of this branch'}</p><button class="go" style="background:${C[u]};border-color:${C[u]}">${p>=80?'Review':p?'Continue':'Start'}</button>`}
const pick=(id,fn)=>{const f=e=>{const g=e.target.closest('[data-i]');if(g&&(e.type=='click'||e.key=='Enter'||e.key==' ')){e.preventDefault();fn(+g.dataset.i)}};$(id).onclick=f;$(id).onkeydown=f};
pick('map',map);map(2);
function wheel(k){$('wheel').innerHTML=N.map(([n,,,p,u],i)=>{const a=i/N.length*6.2832-1.5708,b=a+6.2832/N.length-.04,pt=(r,t)=>`${r*Math.cos(t)} ${r*Math.sin(t)}`,w=(R)=>`M${pt(44,a)}L${pt(R,a)}A${R} ${R} 0 0 1 ${pt(R,b)}L${pt(44,b)}A44 44 0 0 0 ${pt(44,a)}`,m=(a+b)/2,x=142*Math.cos(m);return`<g data-i="${i}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer"><path d="${w(130)}" fill="${C[u]}" opacity="${i==k?.22:.07}"/><path d="${w(44+Math.max(p,3)*.86)}" fill="${C[u]}"/><text x="${x}" y="${150*Math.sin(m)+4}" style="text-anchor:${x>0?'start':'end'};${i==k?'fill:#14213d;font-weight:700':''}">${n}</text></g>`}).join('')+'<text y="2" style="font:700 22px Figtree,system-ui;fill:#14213d">1210</text><text y="18">estimate</text>';
const [n,,,p,u]=N[k];$('wp').innerHTML=`<p style="color:${C[u]}"><b>${state(p)}</b></p><h2 style="margin:4px 0">${n}</h2><p style="font-size:44px;font-weight:700;color:#14213d">${p}%</p><p>correct</p><button class="go">Practice 10 questions</button>`}
pick('wheel',wheel);wheel(4);
const P=d=>`<path pathLength="1" d="${d}"/>`;
$('units').innerHTML=[['Algebra','5 skills',C.a,P('M20 90H220M40 100V8')+P('M25 85L200 15')+P('M80 63H130V43')],['Advanced math','3 skills',C.v,P('M20 70H220M120 100V5')+P('M55 8Q120 180 185 8')+P('M75 40H165')],['Data','5 skills',C.d,P('M25 8V90H220')+P('M45 90V65H70V90M90 90V45H115V90M135 90V22H160V90M180 90V52H205V90')+P('M57 65L102 45L147 22L192 52')],['Geometry','4 skills',C.g,'<circle class="l" pathLength="1" cx="120" cy="50" r="44"/>'+P('M76 50H164L142 12Z')+P('M120 50L142 12')]].map(([n,s,c,art])=>`<div class="card unit" tabindex="0"><svg viewBox="0 0 240 105" stroke="${c}" fill="none">${art}</svg><h3>${n}</h3><p>${s}</p></div>`).join('');
const f=(1+Math.sqrt(5))/2;
const V={Tetrahedron:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],Cube:[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>[x,y,z]))),Octahedron:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Icosahedron:[-1,1].flatMap(a=>[-f,f].flatMap(b=>[[0,a,b],[a,b,0],[b,0,a]]))};
const list=[['Tetrahedron','3 days',C.a],['Cube','7 days',C.d],['Octahedron','14 days',C.v],['Icosahedron','30 days',C.g]];
$('solids').innerHTML=list.map(([n,d],i)=>`<div class="card solid${i>2?' locked':''}"><canvas aria-label="${n}"></canvas><h3>${n}</h3><p>${d}${i>2?' · locked':''}</p></div>`).join('');
const cv=[...document.querySelectorAll('.solid canvas')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function frame(t){cv.forEach((c,i)=>{const[n,,col]=list[i],v=V[n],w=c.clientWidth,h=110,d=devicePixelRatio||1;if(c.width!=w*d){c.width=w*d;c.height=h*d}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
const a=still?.6:t/2200+i,R=42/Math.hypot(...v[0]),p=v.map(([X,Y,Z])=>{const u=X*Math.cos(a)-Z*Math.sin(a),q=X*Math.sin(a)+Z*Math.cos(a),y=Y*.9-q*.43,z=Y*.43+q*.9;return[w/2+u*R,h/2+y*R,z]});
const L=(i,j)=>Math.hypot(...v[i].map((e,k)=>e-v[j][k]));let m=9;v.forEach((_,j)=>{if(j)m=Math.min(m,L(0,j))});
v.forEach((_,i)=>v.forEach((_,j)=>{if(j>i&&L(i,j)<m+.01){x.globalAlpha=.3+.7*Math.max(0,Math.min(1,.5+(p[i][2]+p[j][2])/4));x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(p[i][0],p[i][1]);x.lineTo(p[j][0],p[j][1]);x.stroke()}}))});if(!still)requestAnimationFrame(frame)}
requestAnimationFrame(frame);
$('goal').innerHTML=`<path d="M30 110A70 70 0 0 1 170 110" fill="none" stroke="#e3e6ec" stroke-width="10"/><path d="M30 110A70 70 0 0 1 170 110" fill="none" stroke="#1865f2" stroke-width="10" pathLength="5" stroke-dasharray="3 5"/><path d="M100 110L121.6 43.4" stroke="#14213d" stroke-width="2"/><circle cx="100" cy="110" r="4" fill="#14213d"/><text x="100" y="128">3 of 5 questions</text>`;
$('ruler').innerHTML=`<rect x="4" y="45" width="192" height="36" rx="4" fill="#fff" stroke="#c9cfda"/><rect x="4" y="45" width="115" height="36" rx="4" fill="#1865f2" opacity=".18"/>`+Array.from({length:41},(_,i)=>`<path d="M${8+i*4.6} 45v${i%4?6:13}" stroke="#14213d"/>`).join('')+Array.from({length:11},(_,i)=>`<text x="${8+i*18.4}" y="74" style="font-size:9px">${i}</text>`).join('')+'<path d="M118 30h12l-6 12z" fill="#1865f2" transform="translate(-5)"/><text x="100" y="108">Question 6 of 10</text>';
}
{
const $=i=>document.getElementById(i);
const V=[0,8,12,0,5,15,3,10,0,7,20,9,4,0,11,6,14,8,0,5,10,12,3,7,0,0,0,0,0,0,0];
const poly=(p,f,st='#fff')=>`<path d="M${p.join('L')}Z" fill="${f}" stroke="${st}" stroke-linejoin="round"/>`;
let out=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((n,i)=>`<text x="${108+i*68}" y="24">${n}</text>`).join('');
for(let d=1;d<=31;d++){const i=d+1,x=80+(i%7)*68,y=50+Math.floor(i/7)*68,v=V[d-1],h=v*.8,w=54,f=d>24,X=x-h*.6,Y=y-h;
out+=`<g data-d="${d}" tabindex="0" role="button" aria-label="December ${d}" style="cursor:pointer">${h?poly([[X+w,Y],[x+w,y],[x+w,y+w],[X+w,Y+w]],'#1865f2')+poly([[X,Y+w],[X+w,Y+w],[x+w,y+w],[x,y+w]],'#1150c8'):''}<rect x="${X}" y="${Y}" width="${w}" height="${w}" rx="${h?0:6}" fill="${h?'#a9c6fb':f?'#fff':'#eef0f4'}" stroke="${f?'#d5dae3':'#fff'}"/><text x="${X+w/2}" y="${Y+w/2+4}" style="fill:${h?'#14213d':'#8a93a5'}">${d}</text></g>`}
$('iso').innerHTML=out;
const show=e=>{const g=e.target.closest('[data-d]');if(!g)return;const d=+g.dataset.d;$('day').textContent=`December ${d}: `+(d>24?'not yet':V[d-1]+' questions')};$('iso').onclick=show;$('iso').addEventListener('focusin',show);
function art(){const n=+$('sc').value,col=n>=8?'#0d8a6a':'#1865f2',P=(i,r=100)=>[(r*Math.sin(i*Math.PI/5)).toFixed(1),(-r*Math.cos(i*Math.PI/5)).toFixed(1)];
let s='';for(let i=0;i<10;i++)s+=`<path d="M0 0L${P(i)}L${P(i+1)}Z" fill="${i<n?col:'#fff'}" fill-opacity="${i<n?(i%2?.28:.16):1}" stroke="${i<n?col:'#c9cfda'}" stroke-width="1.5" stroke-linejoin="round"/>`;
s+=`<path pathLength="1" d="M${[0,3,6,9,2,5,8,1,4,7].map(i=>P(i)).join('L')}Z" fill="none" stroke="${col}" stroke-opacity=".55" style="stroke-dasharray:1;animation:d 1.4s ease both"/>`;
s+=[...Array(10).keys()].map(i=>`<circle cx="${P(i)[0]}" cy="${P(i)[1]}" r="3.5" fill="${col}"/>`).join('');
$('art').innerHTML=s+`<circle r="34" fill="#fff" stroke="${col}" stroke-width="1.5"/><text y="8" style="font:700 22px Figtree,system-ui;fill:#14213d">${n}/10</text>`;$('st').textContent=`${n} of 10 correct`}
$('sc').onchange=art;art();
['3','5','15','29/3'].forEach((v,i)=>{const b=document.createElement('button');b.textContent='ABCD'[i]+'.  '+v;b.style.textAlign='left';b.onclick=()=>{const ok=v=='5',c=ok?'#0d8a6a':'#c2540a';[...$('opts').children].forEach(x=>{x.style.borderColor=x.style.background=''});b.style.borderColor=c;b.style.background=ok?'#e2f4ee':'#fdeee2';
$('fb').innerHTML=`<div style="display:flex;gap:12px;align-items:center;margin-top:16px;padding-top:16px;border-top:1px solid #e3e6ec"><svg viewBox="0 0 60 60" style="width:44px;flex:none" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" style="stroke-dasharray:1;animation:d .5s ease" d="${ok?'M10 32L24 46L50 14':'M16 16L44 44M44 16L16 44'}"/></svg><div><h3 style="color:${c}">${ok?'Correct':'Not quite'}</h3><p>${ok?'Subtract 7, then divide by 3.':'Start by subtracting 7 from both sides.'}</p></div></div>`};$('opts').append(b)});
}
</script>
```
