import {PerspectiveCamera,Vector3} from 'three'
import {open,move,rooms,roomAt,blocks,walls,width,depth,order,entrance} from './layout.js'
import {guide} from './tour.js'
import {balloons} from './bullpen.js'
import {exhibits,seats} from './exhibits.js'
import {photos} from './art.js'
import {artwork} from './media.js'
import {createIntro,firstVisit} from './intro.js'
import {fullscreen} from './fullscreen.js'
import {build,updates} from './studio.js'
import {world,actions} from './model.js'
import {createRenderer,light} from './render.js'
import {icon} from './icons.js'

const $=s=>document.querySelector(s), num=n=>String(n).padStart(2,'0')
const canvas=$('#view'),dlg=$('dialog'),content=$('#content'),stick=$('#stick')
const external=document.querySelector('script[type="module"][src]')
const original=external?null:'<!doctype html>\n'+document.documentElement.outerHTML
const video='https://www.youtube.com/watch?v=cc5C8hRblBY'
const camera=new PerspectiveCamera(59,1,.034,84)
let display
await Promise.all(Object.entries({orbitL:'monitorL',orbitR:'monitorR',mac:'mac',sky:'outside'}).map(async ([key,name])=>{
  const url=artwork(name)
  if(!url)return
  const img=new Image()
  if(url.startsWith('https:'))img.crossOrigin='anonymous'
  img.src=url
  let timer
  try{
    await Promise.race([img.decode(),new Promise((_,reject)=>{timer=setTimeout(reject,2500)})])
    photos[key]=img
  }catch{ /* Use the drawn material if the photo is unavailable. */ }
  finally{clearTimeout(timer)}
}))
try{build();display=createRenderer(canvas,world,camera)}catch(e){
  $('#loading').textContent='Could not open the 3D view. Try a browser with WebGL 2 and hardware acceleration enabled.'
  throw e
}
for(const el of document.querySelectorAll('[data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon))
const pose={x:0,z:0,yaw:0,pitch:0}
const keys=new Set(),stickInput={x:0,y:0}
let sprint=false
let room,index=0,dirty=true,joy,zoom=1,timer,transition
const pointers=new Map()
let shot=null,lens=1,pending,pin,hoverFrame,hoverSample,eyeHeight=1.57,viewHeight=1.57
const scene=$('#scene')
const close=()=>dlg.close()
const library=exhibits({world,camera,canvas,display,panel,draw,location:()=>room,focus,close,prepare})
const refresh=()=>{dirty=true}
const hud=fullscreen({clearHover,refresh,notice:toast})
const intro=createIntro({
  setPose,hud,
  reset(){close();walk.exit();cancelJump();resetInput();hud.reveal();hideTips()},
  finish(p){setPose(p);canvas.focus({preventScroll:true});hud.settle()}
})
const walk=guide({world,pose,panel,close,reset:resetInput,compare:library.compare,catalog:library.catalog,teleport:setPose,refresh,replay:intro.start})
const switches=actions.filter(a=>!a.shot&&a.label!=='Run camera move'&&a.label!=='Check production schedule')
const states=switches.map(()=>0)
function change(a){
  const i=switches.indexOf(a)
  const cycle=a.label==='Slide wardrobe doors'?3:a.label==='Rotate phone'?4:2
  if(i>=0)states[i]=(states[i]+1)%cycle
  return a.run()
}
function prepare(item){
  if(item.id!==7)return
  const i=switches.findIndex(a=>a.label==='Slide wardrobe doors')
  if(['Meta Quest 3S Xbox Edition','Drone kits'].includes(item.name))setSwitch(i,1)
  if(['Pull-out phone rack','Phone with a copper ring','Headphone shelf','Review boxes'].includes(item.name))setSwitch(i,0)
  if(item.name==='The iPhone retrospective bin')setSwitch(switches.findIndex(a=>a.label==='Inspect the iPhone bin'),0)
  world.updateMatrixWorld(true)
}
function setSwitch(i,target){
  const a=switches[i],steps=a.label==='Rotate phone'?4:a.label==='Slide wardrobe doors'?3:2
  if(!Number.isInteger(target)||target<0||target>=steps)return
  while(states[i]!==target)change(a)
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
function toast(msg){
  $('#toast').textContent=msg;$('#toast').style.opacity=1;clearTimeout(timer)
  timer=setTimeout(()=>$('#toast').style.opacity=0,1900)
}
function updateTitle(){
  room=roomAt(pose.x,pose.z)
  if(room)index=room.id
  const gate=room?.id===1&&pose.z>13.77
  const title=gate?'Main entrance':room?.name??'Studio floor'
  const label=$('.name > :first-child')
  if(label.textContent===title&&$('#number').textContent===num(order.indexOf(index)+1))return
  label.textContent=title;$('#info').hidden=!room
  const number=order.indexOf(index)+1
  $('#number').textContent=room?num(number):'00';$('.track i').style.width=`${room?number*100/rooms.length:0}%`
  if(!external?.dataset.offline)document.title=`${title} | MKBHD Studio Tour`
}
function setPose(p){
  pin=null
  eyeHeight=viewHeight=p.y??1.57
  for(const k in pose)pose[k]=p[k]
  zoom=p.zoom??1;updateTitle();dirty=true
}
function cancelJump(){
  clearTimeout(transition);pending=null;$('#curtain').style.opacity=0
}
function jump(i){
  close();walk.exit();resetInput();cancelJump();pin=null
  pending=i;$('#curtain').style.opacity=1
  transition=setTimeout(()=>{
    setPose(rooms[i]);draw();cancelJump()
  },145)
}
function step(dir){jump(order[(order.indexOf(pending??index)+dir+order.length)%order.length])}
function focus(p,item,secret=false){
  walk.exit();cancelJump();resetInput();setPose(p);pin={item,secret};hideTips()
  toast(secret?'Tap the question mark to reveal the story':item.name)
}
function setLights(value){
  const dim=value===0
  light.value=dim?0:1;dirty=true
  $('#lighting').innerHTML=icon(dim?'moon':'sun');$('#lighting').ariaLabel=$('#lighting').title=dim?'Brighten studio lights':'Dim studio lights'
}
function restore(){
  intro.stop();cancelJump();walk.exit();resetInput();close();if(shot)viewfinder(null)
  const parts=(location.hash.slice(1)||document.body.dataset.view||'').split(',')
  const [x,z,yaw,pitch,zf,power]=parts.map(Number)
  setLights(power)
  switches.forEach((a,i)=>setSwitch(i,Number(parts[6]?.[i])||0))
  const y=clamp(Number(parts[7])||1.57,.62,2.36)
  balloons.visible=parts[8]==='1'
  if([x,z,yaw,pitch,zf].every(Number.isFinite)&&open(x,z)&&Math.abs(pitch)<1.51&&zf>=.85&&zf<=2.3)setPose({x,z,yaw,pitch,zoom:zf,y})
  else setPose(entrance)
}
restore();window.addEventListener('hashchange',restore)
function viewCode(){return [pose.x,pose.z,pose.yaw%(2*Math.PI),pose.pitch,zoom,light.value,states.join(''),eyeHeight,Number(balloons.visible)].join(',')}
function map(canvas,large=false){
  const g=canvas.getContext('2d'),s=canvas.width/width
  g.resetTransform();g.clearRect(0,0,canvas.width,canvas.height);g.scale(s,s);g.translate(0,(canvas.height/s-depth)/2)
  g.fillStyle='#ffffff18';g.fillRect(0,0,width,depth)
  if(room){g.fillStyle='#f12c454f';g.fillRect(room.l,room.top,room.w,room.len)}
  g.fillStyle=large?'#ffffff12':'#ffffff36'
  for(const [a,b,c,d] of blocks)g.fillRect(a,b,c-a,d-b)
  g.strokeStyle='#ffffffc9';g.lineWidth=large?.114:.252;g.strokeRect(.16,.16,width-.32,depth-.32)
  g.fillStyle='#ffffffbf'
  for(const [a,b,c,d] of walls)g.fillRect(a,b,Math.max(large?.13:.25,c-a),Math.max(large?.13:.25,d-b))
  if(walk.path){
    g.beginPath();for(const p of walk.path)g.lineTo(p.x,p.z)
    g.strokeStyle='#ff4a52';g.lineWidth=large?.16:.35;g.stroke();g.strokeStyle='white'
  }
  g.translate(pose.x,pose.z);g.rotate(-pose.yaw)
  const cone=g.createRadialGradient(0,0,0,0,0,6);cone.addColorStop(0,'#ff2539');cone.addColorStop(1,'#ff293600')
  g.beginPath();g.moveTo(0,0);g.arc(0,0,6,-2.36,-.78);g.fillStyle=cone;g.fill()
  g.beginPath();g.arc(0,0,large?.344:1.06,0,7);g.lineWidth=large?.16:.42;g.fillStyle='#ff2339';g.fill();g.stroke()
}
function panel(title,html,large=false){
  resetInput();cancelJump();dlg.classList.toggle('large',large);$('h2').textContent=title;content.innerHTML=html
  if(!dlg.open)dlg.showModal();else $('#close').focus()
  dlg.scrollTop=0
}
function picker(){
  const sorted=order.map(id=>rooms[id])
  panel('Floor plan',`<div class="floor" style="aspect-ratio:${width}/${depth}"><canvas width="${width*32}" height="${depth*32}"></canvas>${sorted.map((r,i)=>`<button aria-label="Go to ${r.name}" data-stop="${r.id}" style="left:${r.l/width*100}%;width:${r.w/width*100}%;top:${r.top/depth*100}%;height:${r.len/depth*100}%">${num(i+1)}</button>`).join('')}</div>
  <div class="roomList">${sorted.map((r,i)=>`<button class="${r===room?'selected':''}" data-stop="${r.id}"><span>${num(i+1)}</span>${r.name}</button>`).join('')}</div><button class="pill" id="gate">Return to main entrance</button>`,true)
  map($('.floor canvas'),true)
  for(const b of content.querySelectorAll('[data-stop]'))b.onclick=()=>jump(+b.dataset.stop)
  $('#gate').onclick=()=>{close();walk.exit();pin=null;setPose(entrance)}
}
function help(){
  const rows=[['Look around','Drag or arrow keys'],['Walk','W A S D or joystick'],['Full screen','F'],['Show or hide controls','Tap the view or press H'],['Move faster','Hold Shift'],['Crouch','Hold C'],['Zoom','Scroll, pinch or + / -'],['Inspect','Hover or tap an object'],['Guided tours and intro','T'],['Compare with footage','V'],['Stories and secrets','I'],['Interact','Tap a white dot'],['Photo','P'],['Floor plan','M'],['Return to room view','R']]
  panel('Tour controls',rows.map(([a,b])=>`<div class="row"><span>${a}</span><span>${b}</span></div>`).join('')+`<p>Tap a camera icon to frame a shot. Tap the shutter to save it or press Esc to step back.</p><p>Unofficial fan art of the studio in November 2026. Dimensions, room connections and some decor are estimated from the videos.</p><p><a href="${video}" target="_blank" rel="noopener">I'm Starting Over</a> &nbsp; / &nbsp; <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=HZvj8T5_oUE">The Studio documentary</a></p><p><a href="https://commons.wikimedia.org/wiki/File:MKBHD.svg" target="_blank" rel="noopener">MKBHD logo</a> by Marques Brownlee, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. The recolored header logo uses the same license.</p>`)
}
function save(blob,filename){
  const a=document.createElement('a');a.download=filename;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function photo(){
  dlg.close();draw();canvas.toBlob(b=>{if(b)save(b,`${room?.name??'Studio'}.jpg`)},'image/jpeg',.96)
  canvas.animate([{opacity:.25},{opacity:1}],{duration:240})
}
function viewfinder(next){
  resetInput();cancelJump();shot=next;dirty=true;lens=1
  document.body.classList.toggle('filming',!!shot);$('#finder').hidden=!shot
  if(!shot){canvas.focus();return}
  $('.shotbar strong').textContent=shot.title;$('#lens').textContent='1.0x'
  $('#take').textContent=shot.travel?'Move':'Grid';$('#guides').hidden=false;$('#back').focus()
}
$('#back').onclick=()=>viewfinder(null);$('#shutter').onclick=photo
$('#take').onclick=()=>{if(shot.travel)shot.travel.travel();else $('#guides').hidden=!$('#guides').hidden}
$('#lens').onclick=()=>{lens=lens>=2?1:lens+.5;$('#lens').textContent=lens.toFixed(1)+'x';dirty=true}
function share(){
  const hosted=location.protocol.startsWith('http')&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname)
  const code=viewCode(),url=location.origin+location.pathname+'#'+code
  const title=`${room?.name??'Studio floor'} | MKBHD Studio Tour`
  const native=hosted&&typeof navigator.share==='function'
  panel('Share this view',`<p>${hosted?'The link opens at this spot with your lighting and camera angle.':'The downloaded tour opens here and works offline.'}</p><div class="options">${native?'<button class="pill white" id="native-share">Share via device</button>':''}${hosted?'<button class="pill" id="link">Copy link to this view</button>':''}<button class="pill" id="download">${icon('save')}Download offline tour</button><button class="pill" id="photo">${icon('photo')}Save photo</button></div>`)
  $('#photo').onclick=photo
  if(native)$('#native-share').onclick=async()=>{
    try{await navigator.share({title,text:`Explore ${room?.name??'the studio floor'} in the 3D MKBHD studio tour.`,url});close()}
    catch(error){if(error.name!=='AbortError')$('#link').click()}
  }
  if(hosted)$('#link').onclick=async()=>{
    try{await navigator.clipboard.writeText(url);dlg.close();toast('Link copied')}catch{prompt('Copy this view',url)}
  }
  $('#download').onclick=async()=>{
    let src=original
    if(external){
      try{
        const read=async url=>{const r=await fetch(url);if(!r.ok)throw new Error();return r.text()}
        src=await read(external.dataset.offline||'./Studio%20Tour.html')
        if(!src.includes('<script type="module">'))throw new Error()
      }catch{dlg.close();toast('Could not load the tour file. Please retry.');return}
    }
    const html=src.replace(/<body(?: data-view="[^"]*")?>/,`<body data-view="${code}">`)
    save(new Blob([html],{type:'text/html'}),'MKBHD Studio Tour.html');dlg.close()
  }
}
$('#close').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
$('#rooms').onclick=$('#minimap').onclick=picker;$('#help').onclick=help;$('#share').onclick=share
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1)
$('#tours').onclick=walk.choose
$('#compare').onclick=()=>library.compare()
$('#stories').onclick=()=>library.catalog()
$('#info').onclick=()=>{
  const {name,time,description}=room
  const local=actions.filter(a=>a.room===room.id)
  panel(name,`<p>${description}</p><div class="options">${local.map(a=>`<button class="pill">${a.shot?icon('photo'):''}${a.label}</button>`).join('')}</div><p><a target="_blank" rel="noopener" href="${video}&t=${time}s">Watch this part of the tour (${Math.floor(time/60)}:${num(time%60)})</a></p>`)
  content.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    dlg.close();const a=local[i]
    activate(a)
  })
}
$('#lighting').onclick=()=>setLights(1-light.value)
function activate(a){
  library.hide();pin=null
  if(a.shot)viewfinder(a.shot);else toast(change(a));dirty=true
}
for(const a of actions){
  const b=document.createElement('button');b.className='spot';b.innerHTML=`<span>${a.label}</span>`;b.ariaLabel=a.label;b.hidden=true
  if(a.shot){b.classList.add('rig');b.insertAdjacentHTML('beforeend',icon('photo'))}
  b.onclick=e=>{if(!e.detail)activate(a)};$('#spots').append(b);a.button=b
}
const marker=document.createElement('button');marker.className='spot selected-item';marker.hidden=true
marker.onclick=e=>{if(!e.detail&&pin)library.compare(rooms[pin.item.id],pin.item,true)}
$('#spots').append(marker)
const labels=seats.map(item=>{
  const b=document.createElement('button');b.className='seat';b.hidden=true
  b.textContent=item.name.split("'")[0];b.onclick=()=>library.compare(rooms[item.id],item)
  $('#spots').append(b);return {item,b}
})
const up=new Vector3(0,1,0)
function cameraOrigin(shot){
  const origin=shot.pos.clone(),arm=shot.travel?.arm
  if(arm)origin.sub(arm.position).applyAxisAngle(up,arm.rotation.y).add(arm.position)
  return origin
}
function spots(){
  const obstacles=[...document.querySelectorAll('header,footer,#stick,#guide,#explore')].map(b=>b.getBoundingClientRect()).filter(r=>r.width)
  for(const {item,b} of labels){
    b.hidden=true
    if(!walk.seating||item.id!==room?.id)continue
    const p=item.pos.clone().project(camera)
    if(p.z>1||p.z<0||Math.abs(p.x)>1||Math.abs(p.y)>.83)continue
    const x=clamp((1+p.x)*innerWidth/2,71,innerWidth-71)
    let y=(1-p.y)*innerHeight/2-21
    while(y>90&&obstacles.some(r=>x>r.left-76&&x<r.right+76&&y>r.top-18&&y<r.bottom+18))y-=36
    if(y<90)continue
    b.hidden=false;b.style.left=x+'px';b.style.top=y+'px';obstacles.push(b.getBoundingClientRect())
  }
  marker.hidden=true
  if(pin){
    const p=pin.item.pos.clone().project(camera)
    if(Math.abs(p.x)<.91&&Math.abs(p.y)<.82&&p.z<1&&p.z>0){
      marker.hidden=false;marker.style.left=(1+p.x)*50+'%';marker.style.top=(1-p.y)*50+'%'
      marker.ariaLabel=pin.secret?'Reveal secret':pin.item.name
      marker.textContent=pin.secret?'?':''
      obstacles.push(marker.getBoundingClientRect())
    }
  }
  for(const a of actions){
    const {button,room:id,shot}=a
    if(id!==room?.id){button.hidden=true;continue}
    const p=(shot?.travel?cameraOrigin(shot):a.pos.clone()).project(camera)
    const x=(1+p.x)*innerWidth/2,y=(1-p.y)*innerHeight/2
    button.hidden=p.z>1||p.z<0||x<20||x>innerWidth-20||y<28||y>innerHeight-28||obstacles.some(r=>x>r.left-18&&x<r.right+18&&y>r.top-18&&y<r.bottom+18)
    if(!button.hidden){
      button.style.left=x+'px';button.style.top=y+'px'
      button.style.setProperty('--shift',clamp(x,115,innerWidth-115)-x+'px')
      obstacles.push({left:x-18,right:x+18,top:y-18,bottom:y+18})
    }
  }
}
function resetInput(){keys.clear();sprint=false;pointers.clear();joy=null;stickInput.x=stickInput.y=0;$('#stick i').style.transform='none';clearHover()}
function hideTips(){$('#tips').style.opacity=0}
function clearHover(){cancelAnimationFrame(hoverFrame);hoverFrame=null;library.hide();canvas.style.cursor=''}
function adjustZoom(d){clearHover();walk.interrupt();zoom=clamp(zoom+d,.85,2.3);dirty=true}
window.onkeydown=e=>{
  if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return
  const key=e.key.toLowerCase()
  if(key==='f'&&!e.repeat&&!shot){hud.toggle();return}
  if(intro.active){
    if(['a','w','s','d','t','v','i','m','r','?'].includes(key))intro.stop(true)
    else{intro.keydown(e);return}
  }
  if(hud.active&&key==='h'&&!e.repeat){if(hud.hidden)hud.reveal();else{document.activeElement.blur();hud.hide()}return}
  if(shot){if(key==='escape')viewfinder(null);else if(key==='p'&&!e.repeat)photo();return}
  if(!e.repeat){
    if(key==='escape'){walk.exit();pin=null;clearHover();dirty=true;return}
    if(key==='t')return walk.choose()
    if(key==='v')return library.compare()
    if(key==='i')return library.catalog()
    if(key==='m')return picker()
    if(key==='r')return jump(index)
    if(key==='p')return photo()
    if(key==='?')return help()
  }
  if(key==='+'||key==='=')adjustZoom(.1)
  if(key==='-')adjustZoom(-.1)
  if(key==='shift'){sprint=true;return}
  if(['a','w','s','d','c','arrowleft','arrowright','arrowup','arrowdown'].includes(key)){
    e.preventDefault();if(pending!=null)return
    clearHover();pin=null;walk.interrupt();keys.add(key);hideTips()
  }
}
window.onkeyup=e=>{if(e.key==='Shift')sprint=false;keys.delete(e.key.toLowerCase())};window.onblur=resetInput
scene.onpointerdown=e=>{
  if(intro.active||shot||pointers.size>=2||e.button!==0||pending!=null)return
  hideTips();clearHover();scene.setPointerCapture(e.pointerId)
  const target=e.target.closest('button')
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,target})
  if(pointers.size>1)for(const p of pointers.values())p.dragged=true
}
scene.onpointermove=e=>{
  const drag=pointers.get(e.pointerId)
  if(!drag){
    if(intro.active||hud.hidden||shot||e.pointerType==='touch'||e.buttons||pointers.size||dlg.open||keys.size||pending!=null)return
    const target=e.target.closest('button')
    if(target?.classList.contains('seat')||target===marker&&pin?.secret){clearHover();return}
    hoverSample=[e.clientX,e.clientY,actions.find(a=>a.button===target)]
    hoverFrame??=requestAnimationFrame(()=>{hoverFrame=null;library.hover(...hoverSample);canvas.style.cursor=$('#hint').hidden?'':'pointer'})
    return
  }
  if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)drag.dragged=true
  if(!drag.dragged)return
  walk.interrupt();pin=null
  if(pointers.size===2){
    const other=[...pointers.values()].find(p=>p!==drag)
    adjustZoom((Math.hypot(e.clientX-other.x,e.clientY-other.y)-Math.hypot(drag.x-other.x,drag.y-other.y))*.006)
  }else{
    const speed=2.28/Math.max(440,innerHeight)/zoom
    pose.yaw+=(e.clientX-drag.x)*speed;pose.pitch=clamp(pose.pitch+(e.clientY-drag.y)*speed,-1.48,1.48)
  }
  drag.x=e.clientX;drag.y=e.clientY;dirty=true
}
scene.onpointerup=e=>{
  const p=pointers.get(e.pointerId);pointers.delete(e.pointerId)
  if(!p||p.dragged||Math.hypot(e.clientX-p.startX,e.clientY-p.startY)>5)return
  if(hud.hidden){hud.reveal();return}
  if(p.target){p.target.click();return}
  const item=library.inspect(e.clientX,e.clientY)
  if(item)library.compare(room,item,true)
  else if(pin){pin=null;dirty=true}
  else library.compare()
}
scene.onpointerleave=()=>{cancelAnimationFrame(hoverFrame);hoverFrame=null;library.delayHide()}
scene.onlostpointercapture=e=>pointers.delete(e.pointerId)
scene.onwheel=e=>{e.preventDefault();if(!shot&&!intro.active)adjustZoom(-e.deltaY*.0014)}
stick.onpointerdown=e=>{if(joy!=null||pending!=null)return;walk.interrupt();pin=null;clearHover();joy=e.pointerId;stick.setPointerCapture(joy);stick.onpointermove(e)}
stick.onpointermove=e=>{
  if(joy!==e.pointerId)return
  const b=stick.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,n=Math.max(b.width*.37,Math.hypot(x,y))
  stickInput.x=x/n;stickInput.y=y/n;$('#stick i').style.transform=`translate(${x/n*30}px,${y/n*30}px)`
}
stick.onlostpointercapture=e=>{if(joy===e.pointerId){joy=null;stickInput.x=stickInput.y=0;$('#stick i').style.transform='none'}}
window.onresize=()=>{clearHover();display.resize();dirty=true}
canvas.addEventListener('webglcontextrestored',()=>{dirty=true})
function draw(){
  if(shot){
    camera.position.copy(cameraOrigin(shot))
    camera.lookAt(shot.focus);camera.translateZ(-.46)
    camera.fov=shot.fov;camera.zoom=lens
  }else{
    camera.position.set(pose.x,eyeHeight,pose.z);camera.rotation.set(pose.pitch,pose.yaw,0,'YXZ')
    camera.fov=clamp(61/Math.pow(camera.aspect/1.7,.31),50,91);camera.zoom=zoom
  }
  camera.updateProjectionMatrix();display.draw();dirty=false
  if(!shot&&!intro.active&&!hud.hidden){spots();map($('#minimap canvas'))}
}
let last=performance.now()
function loop(t){
  const dt=Math.min(.064,(t-last)*.001);last=t
  if(intro.active)intro.tick(dt)
  if(keys.size||joy!=null||walk.active)viewHeight=1.57
  const goal=keys.has('c')?1.064:viewHeight
  if(eyeHeight!==goal){
    eyeHeight+=clamp(goal-eyeHeight,-dt*2.53,dt*2.53);dirty=true
  }
  if(keys.size||joy!=null){
    const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
    pose.yaw+=axis('arrowleft','arrowright')*dt*1.72;pose.pitch=clamp(pose.pitch+axis('arrowup','arrowdown')*dt*1.39,-1.48,1.48)
    const a=axis('d','a')+stickInput.x,b=axis('s','w')+stickInput.y,speed=dt*(sprint?5.7:2.84)/Math.max(1,Math.hypot(a,b))
    const c=Math.cos(pose.yaw),s=Math.sin(pose.yaw)
    move(pose,(c*a+s*b)*speed,(c*b-s*a)*speed)
    dirty=true
  }
  if(!shot&&walk.active&&!document.querySelector('dialog[open]')&&walk.tick(dt)){clearHover();dirty=true}
  if(dirty&&(roomAt(pose.x,pose.z)!==room||room?.id===1))updateTitle()
  for(const update of updates)if(update(t))dirty=true
  if(dirty)draw()
  requestAnimationFrame(loop)
}
if(firstVisit())intro.start()
draw();requestAnimationFrame(loop);$('#loading').style.opacity=0
