(()=>{
 const system=matchMedia('(prefers-color-scheme: dark)')
 const read=()=>{try{return JSON.parse(localStorage.getItem('1600.display'))||{}}catch{return {}}}
 function apply(){
  const p=read(),dark=p.mode==='dark'||(p.mode==='system'&&system.matches)
  document.documentElement.dataset.theme=dark?'dark':'light'
  document.documentElement.classList.toggle('quiet',!!p.quiet)
  document.querySelector('meta[name=color-scheme]')?.setAttribute('content',dark?'dark':'light')
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#191a1c':'#f8faff')
 }
 window.display1600={read,apply,save(p){localStorage.setItem('1600.display',JSON.stringify(p));apply();document.getElementById('engine')?.contentWindow?.display1600?.apply()}}
 system.addEventListener('change',apply)
 addEventListener('storage',e=>{if(e.key==='1600.display')apply()})
 apply()
})()
