import {icon} from './icons.js'

export function fullscreen({clearHover,refresh,notice}){
  const button=document.getElementById('full'),body=document.body
  const controls=[...document.querySelectorAll('header,footer,#spots,#guide')]
  let enabled=false,quiet=false,timer
  function hide(){
    if(!enabled||document.querySelector('dialog[open]')||body.classList.contains('introducing'))return
    if(document.getElementById('stick').matches(':active')){reveal(900);return}
    if(controls.some(c=>c.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')))return
    clearHover();quiet=true;body.classList.add('quiet')
    for(const node of controls)node.inert=true
    refresh()
  }
  function reveal(ms=3500){
    clearTimeout(timer)
    if(quiet){
      quiet=false;body.classList.remove('quiet')
      for(const node of controls)node.inert=false
      refresh()
    }
    if(enabled)timer=setTimeout(hide,ms)
  }
  function settle(){
    if(!enabled||body.classList.contains('introducing'))return
    hide();notice(matchMedia('(pointer:coarse)').matches?'Tap to show controls':'Click or press H to show controls')
  }
  function change(active){
    enabled=active;body.classList.toggle('immersive',active)
    button.innerHTML=icon(active?'exit':'full')
    button.ariaLabel=button.title=active?'Exit full screen':'Full screen'
    button.blur();reveal()
    const introButton=document.getElementById('intro-full')
    if(introButton){introButton.innerHTML=button.innerHTML;introButton.title=introButton.ariaLabel=button.title}
    settle()
    refresh()
  }
  async function toggle(){
    if(enabled&&!document.fullscreenElement){change(false);return}
    if(!document.fullscreenEnabled){change(!enabled);return}
    try{
      if(document.fullscreenElement)await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    }catch{
      if(!document.fullscreenElement)change(true)
      else notice('Press Esc to leave full screen')
    }
  }
  button.onclick=toggle
  document.addEventListener('fullscreenchange',()=>{
    if(document.fullscreenElement===document.documentElement)change(true)
    else if(!document.fullscreenElement&&enabled)change(false)
  })
  document.addEventListener('keydown',event=>{
    if(event.key==='Tab'&&enabled)reveal()
    if(event.key==='Escape'&&enabled&&!document.fullscreenElement&&!document.querySelector('dialog[open]')){
      event.stopPropagation();change(false)
    }
  })
  for(const node of controls){
    node.addEventListener('pointerover',()=>{if(enabled&&!quiet)reveal()})
    node.addEventListener('pointerdown',()=>{if(enabled&&!quiet)reveal()})
    node.addEventListener('focusout',()=>{if(enabled&&!quiet)reveal()})
  }
  document.addEventListener('pointermove',e=>{
    if(!enabled||e.pointerType!=='mouse'||e.buttons||document.querySelector('dialog[open]'))return
    if(e.clientY<13||e.clientY>innerHeight-13)reveal()
  })
  document.addEventListener('close',()=>{if(enabled&&!quiet)reveal()},true)
  return {toggle,hide,reveal,settle,get hidden(){return quiet},get active(){return enabled}}
}
