import {entrance,rooms,order} from './layout.js'
import {icon} from './icons.js'

const captions=[
  'Marques writes and edits at the dual displays.',
  'A quick look inside all 14 spaces. Stop anywhere to explore.',
  'The camera stays put. The surface changes.',
  'Look for the teal couch behind the lights.',
  'A pool table hides under the blue top.',
  'Try a camera move on Colossus.',
  'Pick a camera body, then find a matching lens.',
  'Open the wardrobe to see the phone collection.',
  'Shelves of props share a room with the 3D printer.',
  'Ellis works here, surrounded by acoustic panels.',
  'Even the original monitor boxes made the move.',
  'The island doubles as a daylight shooting set.',
  'Change the gel to see the walls take color.',
  'One lantern lights all three podcast hosts.'
]
const key='mkbhd-studio:intro-v1'
export function firstVisit(){
  if(location.hash||document.body.dataset.view||new URLSearchParams(location.search).has('t'))return false
  try{return !localStorage.getItem(key)}catch{return true}
}

export function createIntro({setPose,reset,finish,hud}){
  const root=document.getElementById('intro')
  let active=false,paused=false,index=0,elapsed=0
  const duration=3.4
  const button=id=>root.querySelector(`#intro-${id}`)
  function pause(){
    paused=!paused
    if(paused)root.style.setProperty('--cut','0')
    const b=button('pause')
    b.innerHTML=icon(paused?'play':'pause');b.ariaLabel=b.title=paused?'Play intro':'Pause intro'
  }
  function frame(){
    const t=elapsed/duration,id=order[index],base=index===0?entrance:rooms[id]
    const ease=t*t*(3-2*t)
    setPose({...base,yaw:base.yaw+(ease-.5)*.094*(index%2?-1:1),zoom:1+t*.098})
    root.querySelector('i').style.transform=`scaleX(${(index+t)/order.length})`
    root.style.setProperty('--cut',String(Math.max(0,1-Math.min(elapsed,duration-elapsed)/.21)))
  }
  function stop(here=false){
    if(!active)return
    active=false;root.hidden=true;document.body.classList.remove('introducing')
    try{localStorage.setItem(key,'seen')}catch{}
    finish(here&&index?rooms[order[index]]:entrance)
  }
  function go(next){
    if(next>=order.length){stop();return}
    index=Math.max(0,next);elapsed=paused ? .22 : 0
    const id=order[index]
    root.querySelector('small').textContent=`${String(index+1).padStart(2,'0')} / ${order.length}`
    root.querySelector('strong').textContent=index===0?'The main entrance':rooms[id].name
    root.querySelector('p').textContent=captions[id]
    button('prev').disabled=index===0
    frame()
  }
  function start(){
    reset();active=true;paused=false;document.body.classList.add('introducing');root.hidden=false
    root.innerHTML=`<div class="intro-title" aria-live="polite"><small></small><strong></strong><p></p></div>
      <nav aria-label="Intro playback"><button id="intro-prev" title="Previous scene" aria-label="Previous scene">${icon('left')}</button><button id="intro-pause" title="Pause intro" aria-label="Pause intro">${icon('pause')}</button><button id="intro-next" title="Next scene" aria-label="Next scene">${icon('right')}</button><button class="pill" id="intro-explore">Explore here</button></nav>
      <div class="intro-actions"><button id="intro-full" aria-label="Full screen">${icon(hud.active?'exit':'full')}</button><button id="intro-skip" class="pill">Skip intro ${icon('right')}</button></div><div class="intro-track"><i></i></div>`
    button('full').ariaLabel=button('full').title=hud.active?'Exit full screen':'Full screen'
    button('full').onclick=hud.toggle
    button('skip').onclick=()=>stop();button('explore').onclick=()=>stop(true)
    button('pause').onclick=pause;button('next').onclick=()=>go(index+1);button('prev').onclick=()=>go(index-1)
    go(0)
  }
  function tick(dt){
    if(!active||paused||document.hidden)return
    elapsed+=dt
    if(elapsed>=duration)go(index+1);else frame()
  }
  function keydown(e){
    if(e.key==='Escape')stop()
    if(e.key==='ArrowRight')go(index+1)
    if(e.key==='ArrowLeft')go(index-1)
    if(e.key===' '&&!e.repeat&&!e.target.closest('button')){e.preventDefault();pause()}
  }
  return {start,stop,tick,keydown,get active(){return active}}
}
