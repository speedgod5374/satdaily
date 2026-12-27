// An original illustration set for SAT Daily: flat printed-paper shapes, warm
// cream surfaces, confident solid colors, and crisp academic diagrams.
function illustrate(key, variant=''){
 const C={paper:'#fff9e9',white:'#ffffff',ink:'#24334d',deep:'#132949',blue:'#2e75d7',sky:'#8ccef8',teal:'#158e84',mint:'#9be5ce',gold:'#f8c74e',peach:'#ffb587',coral:'#e46665',pink:'#f59cbd',lavender:'#b6a8fa',purple:'#6e55c4',grid:'#d7ddd9',shade:'#14264b'}
 const path=(d,fill='none',stroke='none',sw=0,ext='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${ext}/>`
 const line=(d,col=C.ink,sw=3,ext='')=>path(d,'none',col,sw,ext)
 const rect=(x,y,w,h,fill,rx=0,ext='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${ext}/>`
 const circ=(x,y,r,fill,stroke='none',sw=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
 const group=(tr,body,cls='')=>`<g transform="${tr}"${cls?' class="'+cls+'"':''}>${body}</g>`
 const txt=(x,y,t,fill=C.ink,size=11)=>`<text x="${x}" y="${y}" fill="${fill}" font-family="SourceSansPro,system-ui,sans-serif" font-size="${size}" font-weight="600" text-anchor="middle">${t}</text>`
 const shadow=(x,y,w,h,r=9)=>rect(x+5,y+7,w,h,C.shade,r,'opacity=".24"')
 const flourish=(d)=>line(d,C.white,1.6,'opacity=".3" class="art-detail"')
 const paper=(x,y,w,h,col=C.paper,r=9)=>shadow(x,y,w,h,r)+rect(x,y,w,h,col,r)+rect(x+1,y+1,w-2,h-2,'none',r-1,'stroke="#fff" stroke-opacity=".7" stroke-width="1"')
 const grid=Array.from({length:7},(_,i)=>line(`M${-54+i*18} -48V48 M-54 ${-48+i*16}H54`,C.grid,.8,'class="art-detail"')).join('')
 const axes=grid+line('M-59 0H59M0 53V-53M54 -4L59 0L54 4M-4 -48L0 -53L4 -48',C.ink,1.7)
 const point=(x,y,c=C.coral)=>circ(x,y,4.2,c,C.paper,1.5)
 const graph=(body, col=C.paper)=>group('translate(100 77)',paper(-74,-62,148,124,col,11)+axes+body)
 const lines=(x,y,widths,col='#9da7b5',space=10)=>widths.map((w,i)=>line(`M${x} ${y+i*space}h${w}`,col,2.5)).join('')
 const badge=(x,y,fill=C.gold)=>circ(x,y,8,fill)+line(`M${x-4} ${y}l3 3 5-6`,C.ink,2)
 const pencil=(x,y,rot=-36)=>group(`translate(${x} ${y}) rotate(${rot})`,rect(-6,-40,12,70,C.shade,3,'opacity=".22"')+rect(-7,-43,14,66,C.gold,2)+rect(-2,-43,5,66,'#ffe497',1)+rect(-7,-51,14,11,C.coral,4)+rect(-7,-43,14,5,C.paper,1)+path('M-7 23H7L0 36Z','#e6b98b')+path('M-2.5 31H2.5L0 36Z',C.ink))
 const book=(writing=false)=>{
   let p=path('M20 44Q63 20 100 39Q139 20 180 44L184 125Q142 115 100 136Q58 115 16 125Z',C.shade,'none',0,'opacity=".28"')
   p+=path('M18 35Q59 14 100 34Q141 14 182 35V120Q141 104 100 126Q59 104 18 120Z',C.blue)
   p+=path('M24 30Q65 13 100 34V119Q64 100 24 111Z','#e6e8dc')
   p+=path('M100 34Q140 13 176 30V111Q139 100 100 119Z','#dddcd2')
   p+=path('M28 24Q65 12 99 34V111Q65 95 28 104Z',C.paper)
   p+=path('M101 34Q136 12 172 24V104Q136 95 101 111Z','#fffdf5')
   p+=line('M100 34V118','#647a8e',2.1)
   p+=path('M41 48Q61 44 84 55L84 66Q61 55 41 60Z',C.gold)
   p+=line('M42 40Q65 36 84 47 M42 69Q65 64 84 76 M42 79Q65 74 84 86 M42 89Q58 85 75 93',C.ink,2.6)
   p+=line('M115 47Q139 36 159 40 M115 57Q139 46 159 50 M115 67Q139 56 159 60 M115 77Q139 66 159 70 M115 87Q132 79 145 79',C.ink,2.6)
   p+=path('M146 20L157 20V49L151.5 43L146 49Z',C.coral)
   if(writing)p+=pencil(157,105,42)
   return p
 }
 let p=''
 switch(key){
 case 'math':
   p=graph(line('M-52 -43Q0 107 52 -43',C.blue,4)+line('M-49 27L49 -23',C.teal,3)+point(0,32,C.coral)+point(-34,0,C.gold)+point(34,0,C.gold))
   p+=group('translate(154 113) rotate(-8)',path('M-25 18H24V-21Z',C.shade,'none',0,'opacity=".27" transform="translate(3 4)"')+path('M-25 18H24V-21Z',C.gold,C.ink,1.4)+line('M14 18V8H24',C.ink,1.7))
   break
 case 'linear':
   p=graph(path('M-36 26H36V-22Z',C.mint,'none',0,'opacity=".78"')+line('M-36 26H36V-22',C.teal,2.5,'stroke-dasharray="5 4"')+line('M-57 40L57 -36',C.blue,4.5)+point(-36,26,C.gold)+point(36,-22,C.coral))
   break
 case 'systems':
   p=graph(line('M-55 44L55 -44',C.blue,4)+line('M-55 -36L55 36',C.teal,4)+circ(0,0,9,C.gold,'none')+point(0,0,C.coral))
   break
 case 'inequality':
   p=graph(path('M-54 40L54 -38V-48H-54Z',C.mint)+grid+line('M-59 0H59M0 53V-53',C.ink,1.7)+line('M-54 40L54 -38',C.teal,4,'stroke-dasharray="7 5"'))
   break
 case 'quadratic':
   p=graph(line('M-52 -43Q0 107 52 -43',C.purple,4.5)+line('M0 0V32',C.coral,2,'stroke-dasharray="4 4"')+point(0,32)+point(-34,0,C.gold)+point(34,0,C.gold))
   break
 case 'exponential':
   p=graph(line('M-54 -2C-22 -2 16 -6 35 -21S48 -38 55 -49',C.teal,4.3)+line('M-54 0H54',C.ink,1.4)+point(35,-21,C.gold)+point(55,-49,C.coral))
   break
 case 'data':{
   const b=[29,56,43,76,64,91]
   p=group('translate(100 77)',paper(-74,-62,148,124)+[0,1,2,3].map(i=>line(`M-57 ${44-i*25}H59`,C.grid,1,'class="art-detail"')).join('')+line('M-58 -48V45H60',C.ink,2)+b.map((h,i)=>rect(-51+i*18,45-h,12,h,[C.blue,C.teal,C.sky,C.gold,C.teal,C.blue][i],2)).join('')+line('M-45 7L-27 -17L-9 -7L9 -39L27 -27L45 -47',C.coral,2.7)+[[-45,7],[-27,-17],[-9,-7],[9,-39],[27,-27],[45,-47]].map(([a,b])=>circ(a,b,2.8,C.coral,C.paper,1)).join(''))
   break}
 case 'geometry':
 case 'volume':{
   if(key==='volume'){
     p=group('translate(100 78)',path('M-56 3L-5 -29L50 2L-2 34Z',C.shade,'none',0,'opacity=".26" transform="translate(6 10)"')+path('M-57 -36L-5 -67L51 -35L-1 -4Z',C.gold,C.ink,1.7)+path('M-57 -36L-1 -4V55L-57 23Z',C.peach,C.ink,1.7)+path('M-1 -4L51 -35V24L-1 55Z',C.coral,C.ink,1.7)+line('M-57 23L-5 -8L51 24',C.ink,1.2,'stroke-dasharray="4 4" opacity=".55"')+line('M-5 -67V-8',C.ink,1.2,'stroke-dasharray="4 4" opacity=".55"'))
   } else {
     p=group('translate(100 78)',path('M-70 48L59 48V-49Z',C.shade,'none',0,'opacity=".23" transform="translate(5 7)"')+path('M-66 43H62V-53Z',C.gold,C.ink,2.4)+path('M-66 43H62L62 -53Z',C.gold)+line('M-66 43H62V-53Z',C.ink,2.4)+line('M48 43V29H62',C.ink,2)+path('M-40 43A26 26 0 0 0 -45 27L-66 43Z',C.coral)+line('M-40 43A26 26 0 0 0 -45 27',C.ink,1.4)+txt(-2,60,'4',C.white,13)+txt(74,0,'3',C.white,13)+txt(-8,-12,'5',C.white,13))
   } break}
 case 'circle':
   p=graph(circ(0,0,43,'#ccefe6',C.teal,3)+path('M0 0L34.4 -25.8V0Z',C.gold)+line('M0 0L34.4 -25.8V0',C.ink,2.5)+line('M19 0A19 19 0 0 0 15 -11.4',C.coral,2.2)+line('M27.4 0V-7H34.4',C.ink,1.5)+point(34.4,-25.8)+circ(0,0,2.8,C.ink))
   break
 case 'wave':
   p=graph(line('M-54 0C-45 -27 -36 -29 -27 -29S-9 -27 0 0S18 29 27 29 45 27 54 0',C.purple,4)+line('M-54 -29H54M-54 29H54',C.teal,1.4,'stroke-dasharray="4 4" class="art-detail"')+point(-27,-29,C.coral)+point(27,29,C.gold))
   break
 case 'derivative':
   p=graph(line('M-52 -31.6Q0 103.6 52 -31.6',C.blue,4)+line('M0 58.5L58 -28.5',C.coral,3)+point(30,13.5,C.gold))
   break
 case 'integral':
   p=graph(path('M-40 0L-40 -1L50 -42V0Z','#c6e9df')+[-40,-22,-4,14,32].map((x,i)=>rect(x,-(9+i*8),17,9+i*8,i%2?C.mint:'#9dd9ce',0,'stroke="#168e83" stroke-width="1"')).join('')+line('M-42 1L52 -42',C.teal,3.7))
   break
 case 'limit':
   p=graph(line('M-53 37L-6 -5 M6 -15L53 -57',C.blue,4)+circ(0,-10,6,C.paper,C.coral,3)+line('M-29 16L-14 3M-14 3L-22 4M-14 3L-16 11M29 -35L14 -22M14 -22L22 -23M14 -22L16 -30',C.teal,2))
   break
 case 'vectors':
   p=graph(line('M-31 35L-46 -15L7 -39L22 11Z',C.teal,2,'stroke-dasharray="4 4"')+line('M-31 35L-46 -15M-46 -15L-37 -7M-46 -15L-49 -3M-31 35L22 11L9 10M22 11L15 20',C.blue,3.8)+line('M-31 35L7 -39M7 -39L-4 -32M7 -39L9 -25',C.coral,3.8)+point(-31,35,C.gold))
   break
 case 'literacy':p=book(true);break
 case 'reading':p=book(false);break
 case 'grammar':{
   p=group('translate(11 2) rotate(-6 92 76)',paper(33,17,111,124)+rect(47,35,45,7,C.purple,3)+lines(47,54,[83,83,68,76,50],C.ink,13)+rect(64,68,32,10,C.gold,2)+line('M49 93L103 93',C.coral,2.4)+line('M103 87l9 6-9 6',C.coral,2.4)+badge(128,116,C.mint))
   p+=pencil(157,94,32);break}
 case 'argument':{
   p=group('translate(0 4)',line('M100 47V66H49V93 M100 66H151V93',C.paper,3.4)+paper(60,13,80,40,C.gold,7)+lines(72,27,[56,35],C.ink,9)+paper(12,86,74,44,C.paper,7)+lines(23,101,[52,37],C.teal,10)+paper(114,86,74,44,C.mint,7)+lines(125,101,[52,35],C.ink,10))
   break}
 case 'curriculum':
   p=group('translate(100 78)',path('M-63 43L3 60L70 34L4 18Z',C.shade,'none',0,'opacity=".26" transform="translate(3 4)"')+path('M-65 21L0 3L66 20L0 44L-65 28Z',C.coral)+path('M-65 28L0 44L66 20V34L0 58L-65 42Z','#9f315e')+path('M-58 31L0 47L59 26V32L0 53L-58 38Z',C.paper)+path('M-65 0L0 -18L66 -1L0 23L-65 7Z',C.gold)+path('M-65 7L0 23L66 -1V13L0 37L-65 21Z','#c9932c')+path('M-58 10L0 26L59 5V11L0 32L-58 17Z',C.paper)+path('M-65 -22L0 -40L66 -23L0 1L-65 -15Z',C.sky)+path('M-65 -15L0 1L66 -23V-9L0 15L-65 -1Z',C.blue)+path('M-58 -12L0 4L59 -17V-11L0 10L-58 -5Z',C.paper)+line('M-34 -22L-1 -13L31 -22',C.blue,2.7))
   break
 case 'dna':
   p=group('translate(100 78)',paper(-55,-66,110,132,'#eaf8f0',11)+Array.from({length:9},(_,i)=>{const y=-52+i*13,x=30*Math.sin(i*Math.PI/4);return line(`M${x} ${y}H${-x}`,i%2?C.coral:C.gold,4)}).join('')+line('M0 -52C-46 -35 -46 -17 0 0S46 35 0 52',C.teal,5)+line('M0 -52C46 -35 46 -17 0 0S-46 35 0 52',C.blue,5))
   break
 case 'punnett':
   p=group('translate(100 77)',paper(-69,-60,138,120)+rect(-42,-34,89,80,C.mint,2)+rect(-42,-34,44,40,C.gold)+rect(2,6,45,40,C.sky)+line('M-42 6H47M2 -34V46M-42 -34H47V46H-42Z',C.ink,2)+txt(-20,-43,'A')+txt(25,-43,'a')+txt(-55,-11,'A')+txt(-55,29,'a')+txt(-20,-10,'AA',C.ink,15)+txt(25,-10,'Aa',C.ink,15)+txt(-20,30,'Aa',C.ink,15)+txt(25,30,'aa',C.ink,15))
   break
 case 'cell':
   p=group('translate(100 77)',circ(3,6,62,C.shade,'none',0)+circ(0,0,60,C.mint,C.teal,2)+circ(0,0,53,'#d8f3e5',C.white,1.5)+circ(-15,-6,23,C.sky,C.blue,2)+circ(-15,-6,8,C.purple)+path('M15 -35Q41 -44 48 -24Q54 -8 29 -6Q13 -10 15 -35Z',C.gold,C.ink,1.6)+line('M22 -30l14 5-9 7 15 1',C.ink,2)+path('M16 23Q37 13 46 29Q44 45 24 40Q10 35 16 23Z',C.coral)+line('M23 29l14 3',C.paper,2)+circ(-34,28,7,C.gold)+circ(7,40,4,C.teal)+circ(-32,-30,5,C.teal))
   break
 case 'molecule':
   p=group('translate(100 77)',line('M0 -10L-46 32M0 -10L46 32',C.paper,12)+circ(3,-5,34,C.shade)+circ(0,-10,34,C.coral,C.ink,1.5)+circ(-46,32,19,C.paper,C.ink,1.3)+circ(46,32,19,C.paper,C.ink,1.3)+circ(-11,-23,9,'#f9aaa1')+txt(0,-3,'O',C.ink,19)+txt(-46,37,'H',C.ink,14)+txt(46,37,'H',C.ink,14))
   break
 case 'network':
   p=group('translate(100 76)',line('M0 -45L-48 25L48 25L0 -45M-48 25L0 52L48 25M0 -45V52',C.paper,4)+circ(0,-45,17,C.gold,C.ink,1.5)+circ(-48,25,15,C.mint,C.ink,1.5)+circ(48,25,15,C.sky,C.ink,1.5)+circ(0,52,11,C.coral,C.ink,1.5))
   break
 case 'practice':
 case 'review':{
   const review=key==='review'
   p=group('rotate(-10 92 76)',paper(40,21,116,117,review?C.sky:C.lavender,9))
   p+=group('rotate(5 100 78)',paper(38,13,118,125,C.paper,9)+rect(52,27,58,8,C.ink,3)+[48,72,96].map((y,i)=>rect(52,y,14,14,i===0?C.mint:'none',3,i===0?'':'stroke="#8996aa" stroke-width="1.7"')+lines(75,y+4,[60,i===0?38:46],C.ink,7)).join('')+line('M55 55l4 4 8-9',C.teal,2.8))
   if(review)p+=group('translate(153 110)',circ(3,4,25,C.shade,'none',0)+circ(0,0,25,C.gold)+line('M-10 5A12 12 0 1 1 9 9M9 9V1M9 9H1',C.ink,3.3))
   else p+=pencil(153,100,36)
   break}
 case 'timer':
   p=group('translate(100 85)',circ(4,5,51,C.shade)+rect(-13,-70,26,11,C.gold,3)+rect(-5,-60,10,13,C.gold,1)+rect(35,-49,13,9,C.sky,2,'transform="rotate(38 41 -45)"')+circ(0,0,51,C.sky,C.ink,1.8)+circ(0,0,43,C.paper,C.ink,1.6)+path('M0 0V-37A37 37 0 0 1 35 12Z',C.mint)+Array.from({length:12},(_,i)=>line('M0 -36V-31',C.ink,i%3===0?2.4:1.3,`transform="rotate(${i*30})"`)).join('')+line('M0 0L20 -21M0 0V-30',C.ink,3.3)+circ(0,0,4,C.coral))
   break
 case 'settings':
   p=group('rotate(-5 100 78)',paper(28,20,144,112,C.paper,12)+[48,76,104].map((y,i)=>line(`M${43} ${y}H157`,C.ink,3)+line(`M43 ${y}H${[87,130,105][i]}`,[C.blue,C.teal,C.purple][i],7)+circ([87,130,105][i],y,10,[C.sky,C.mint,C.lavender][i],C.ink,1.5)).join(''))
   break
 default:p=book()
 }
 return `<svg aria-hidden="true" focusable="false" class="motif ${variant}" data-art="${key}" viewBox="0 0 200 156" xmlns="http://www.w3.org/2000/svg">${p}</svg>`
}
