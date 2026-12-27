// Visible faces of the real Platonic solids, shaded with their own reward color.
function solid(v,col){
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), sub=(a,b)=>a.map((x,i)=>x-b[i]);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const rot=([x,y,z])=>{const u=x*.82-z*.5724,q=x*.5724+z*.82;return [u,y*.90-q*.4359,y*.4359+q*.90]};
 const R=31/Math.hypot(...v[0]), p=v.map(rot), faces=new Map();
 for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)for(let k=j+1;k<v.length;k++){
   let n=cross(sub(v[j],v[i]),sub(v[k],v[i])), len=Math.hypot(...n);
   if(len<.0001)continue;
   n=n.map(x=>x/len);const d=v.map(a=>dot(n,sub(a,v[i])));
   if(d.some(x=>x>.0001)&&d.some(x=>x<-.0001))continue;
   if(d.some(x=>x>.0001))n=n.map(x=>-x);
   const ids=d.flatMap((x,a)=>Math.abs(x)<.0001?[a]:[]);
   if(rot(n)[2]>.0001)faces.set(ids.join(','),{ids,n:rot(n)});
 }
 const rgb=/^#[0-9a-f]{6}$/i.test(col)?col.slice(1).match(/../g).map(x=>parseInt(x,16)):[82,103,205];
 const mix=t=>'rgb('+rgb.map(x=>Math.round(x+(255-x)*t)).join(',')+')';
 const all=[...faces.values()].map(({ids,n})=>{
   const center=ids.reduce((s,i)=>s.map((x,k)=>x+p[i][k]/ids.length),[0,0,0]);
   ids.sort((a,b)=>Math.atan2(p[a][1]-center[1],p[a][0]-center[0])-Math.atan2(p[b][1]-center[1],p[b][0]-center[0]));
   return {z:center[2],points:ids.map(i=>[40+p[i][0]*R,38-p[i][1]*R].map(x=>x.toFixed(2)).join(',')).join(' '),t:.16+.59*Math.max(0,dot(n,[-.45,.52,.72]))};
 });
 return '<ellipse cx="40" cy="72" rx="23" ry="4" fill="'+col+'" opacity=".12"/>'+all.sort((a,b)=>a.z-b.z).map(a=>'<polygon points="'+a.points+'" fill="'+mix(a.t)+'" stroke="'+col+'" stroke-width="1.15" stroke-linejoin="round"/>').join('');
}
