const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const input=one('input[type=search]'),list=one('#list'),papers=all('article'),buttons=all('.filters button'),sort=one('select'),more=one('.more')
const withCode=one('#with-code'),withData=one('#with-data')
let category='all',limit=9
const clean=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const index=papers.map(p=>clean([...p.querySelectorAll('time,h3,.citation p,.related')].map(e=>e.textContent).join(' ')+' '+p.dataset.search))
const compact=index.map(s=>s.replaceAll(' ',''))
const slugs={W:'wireless',S:'sensors',I:'iot',R:'robotic',V:'vehicular',C:'cellular',D:'cognitive-radio',T:'information-theory',N:'network-optimization'}
const keys=Object.keys(slugs)
function setTopic(key){
 reset(key)
 const url=new URL(location.href)
 if(key==='all')url.searchParams.delete('topic')
 else url.searchParams.set('topic',slugs[key])
 if(url.hash && url.hash!=='#publications')url.hash='publications'
 if(location.protocol.startsWith('http'))history.replaceState(null,'',url)
}
function render(){
 const query=clean(input.value).split(' ')
 const matches=papers.filter((p,i)=>(category==='all'||p.dataset.topic.includes(category))&&(!withCode.checked||p.hasAttribute("data-code"))&&(!withData.checked||p.hasAttribute("data-dataset"))&&query.every(t=>index[i].includes(t) || compact[i].includes(t)))
 if(sort.value==='asc')matches.sort((a,b)=>Number(a.querySelector('time').innerText)-Number(b.querySelector('time').innerText))
 list.replaceChildren(...matches.slice(0,limit))
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.value===category))
 one('output').textContent=matches.length+' '+(matches.length===1?'result':'results')
 one('.empty').hidden=matches.length!==0
 more.hidden=matches.length<=limit
 more.textContent='Show '+Math.min(9,Math.max(0,matches.length-limit))+' more'
}
function reset(t){category=t;limit=9;render()}
buttons.forEach(b=>b.onclick=()=>setTopic(b.value))
function clearResources(){withCode.checked=withData.checked=false}
all('[data-filter]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();input.value='';clearResources();setTopic(a.dataset.filter);one('#publications').scrollIntoView()})
one('.empty button').onclick=()=>{input.value='';clearResources();setTopic('all')}
withCode.onchange=withData.onchange=input.oninput=sort.onchange=()=>reset(category)
more.onclick=()=>{limit+=9;render()}
reset(keys.find(k=>slugs[k]===new URLSearchParams(location.search).get('topic'))||'all')
// An illustrative mesh over a surface of overlapping radio waves.
const c=one('canvas'),g=c.getContext('2d')
function draw(){
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio)
 c.width=w*d;c.height=h*d
 const scale=Math.min(w/625,h/360)
 g.scale(d*scale,d*scale);g.translate(w/scale*.5,h/scale*.5)
 const dark=document.documentElement.hasAttribute('data-dark')
 const ink=dark?'255,114,135':'165,10,38'
 const nodes=[[-152,22,44],[36,-48,69],[166,50,47],[-37,88,31],[200,-85,22],[-94,-105,22],[2,13,22],[112,-14,30],[-206,-91,16],[-226,74,18],[77,105,14],[231,10,14],[-78,-5,15]]
 const surface=(x,y)=>nodes.slice(0,4).reduce((z,[a,b,m])=>{
  const r=Math.hypot(x-a,y-b);return z+m*Math.cos(.094*r)*Math.exp(-r/83)
 },0)
 const point=(x,y)=>[x+y*.31,y*.75+14-surface(x,y)]
 function dot(x,y,r,alpha){
  g.fillStyle='rgba('+ink+','+alpha+')';g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
 }
 for(let y=-194;y<198;y+=5){
  for(let x=-340;x<=340;x+=5){
   const [u,v]=point(x,y),f=Math.max(0,1-(u/336)**2-(y/198)**2)
   if(f>0)dot(u,v,.6+f*.81,Math.sqrt(f)*(.47+.32*Math.sin(.09*x+.04*y)+.14*Math.cos(.17*y)))
  }
 }
 const tips=nodes.map(([x,y,m])=>{const [a,b]=point(x,y);return [a,b-m*.66]})
 g.lineWidth=1.1
 for(const [i,j] of [[0,8],[0,9],[0,12],[0,3],[1,5],[1,6],[1,7],[1,4],[2,7],[2,10],[2,11],[3,6],[3,10],[4,7],[4,11],[5,8],[5,12],[6,7],[6,12],[7,11],[9,3]]){
  g.strokeStyle='rgba('+ink+',.51)';g.beginPath();g.moveTo(...tips[i]);g.lineTo(...tips[j]);g.stroke()
 }
 nodes.forEach(([x,y,m],i)=>{
  const [u,v]=tips[i]
  g.strokeStyle='rgba('+ink+',.65)';g.beginPath();g.moveTo(u,v);g.lineTo(...point(x,y));g.stroke()
  if(i<4)for(let j=1;j<=4;j++){
   g.strokeStyle='rgba('+ink+','+(.78-.145*j)+')';g.beginPath();g.arc(u,v,9+j*8,0,Math.PI*2);g.stroke()
  }
  dot(u,v,i<4?8:5,1);g.fillStyle=dark?'#1d2027':'#faf8f6';g.beginPath();g.arc(u,v,i<4?3.3:2,0,Math.PI*2);g.fill()
 })
}
new ResizeObserver(draw).observe(c)
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-dark']})
