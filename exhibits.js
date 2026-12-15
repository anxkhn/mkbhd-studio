import {Raycaster,Vector3} from 'three'
import {rooms,open,place,order,roomAt} from './layout.js'
import {real,aisle} from './references.js'
import {angle} from './routes.js'
import {icon} from './icons.js'
import {balloons} from './bullpen.js'
const images=import.meta.glob('./artwork/*.jpg',{eager:true,query:'?inline',import:'default'})
const celebration=images['./artwork/balloons.jpg'],entry=images['./artwork/entrance.jpg']

const files=import.meta.glob('./collection/*.js',{eager:true,import:'default'})
const frames=import.meta.env.VITE_LABS==='1'?null:import.meta.glob('./stills/*.webp',{eager:true,query:'?inline',import:'default'})
const $=s=>document.querySelector(s)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const clock=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`
const link=(id,s,label)=>`<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${id}&t=${Math.floor(s)}s">${label} ${clock(s)} ${icon('external')}</a>`
export const items=Object.values(files).flat().map(([id,name,x,y,z,radius,fact,time,note,source,when],key)=>({
  key,id,name,pos:new Vector3(...place(id,x,y,z)),radius,fact,time,note,source,when
}))
export const seats=items.filter(i=>/Embody|Ellis Rovin's chair|'s seat$|producer station$/.test(i.name))
const spaces=[...rooms,aisle]
const byRoom=spaces.map(r=>items.filter(item=>item.id===r.id))
const actionSubjects={
  'Switch displays':'Right Pro Display XDR',
  'Look through desk camera':'Tripod camera facing the desk',
  'Check production schedule':'First-look workstation',
  'Swap backdrop':'dbrand aluminum surface',
  'Look through overhead camera':'RED overhead camera',
  'Flip game table':'Ping-pong conversion top',
  'Run camera move':'Motorized Precision Colossus',
  'Look through robot camera':'Robot wrist mount',
  'Pick up the camera rig':'Camera cart',
  'Slide wardrobe doors':'IKEA sliding wardrobe',
  'Inspect the iPhone bin':'The iPhone retrospective bin',
  'Open or close the casket':'Red casket',
  'Run the 3D printer':'Original Prusa XL',
  'Recall mixer scene':'Eight-fader mixing surface',
  'Switch TV':'Gaming TV',
  'Change gel':'Color tube',
  'Toggle on air':'Waveform acoustic wall'
}
const clues=[
  [1,/candy|halloween|sweet|trick/i,'Halloween left something behind at the front desk.'],
  [0,/paddle|ping.pong|table tennis/i,'A game made it onto the editing desk.'],
  [4,/pop art|portrait|dog|mac\b/i,'Find four faces with the same head tilt.'],
  [5,/controller|dualsense|playstation/i,'A gaming accessory controls something much larger.'],
  [8,/casket|coffin/i,'A prop with a lid that nobody got rid of.'],
  [9,/piano|keyboard|midi/i,'These keys play music instead of typing.'],
  [13,/diffuser|reflector|5.in.1/i,'A portable sun shade doubles as a thumbnail background.']
].flatMap(([id,test,clue])=>{
  const item=byRoom[id].find(v=>test.test(v.name))
  return item?[{item,clue}]:[]
})
const seen=new Set(),storageKey='mkbhd-studio:secrets-v2'
try{for(const name of JSON.parse(localStorage.getItem(storageKey)||'[]'))seen.add(name)}catch{}
const found=item=>seen.has(`${item.id}:${item.name}`)
const complete=()=>clues.every(c=>found(c.item))
const bonus=items.find(i=>i.name==='Balloon wall')
const viewpoints=new Map([
  ["Adam Molina's producer station",{x:38.609,y:1.24,z:12.887}],
  ['Headphone shelf',{x:9.195,y:.77,z:14.056}],
  ['Drone kits',{x:8.18,y:1.24,z:14.064}]
])

export function exhibits({world,camera,canvas,display,panel,draw,focus,location,close,prepare}){
  const groups=spaces.map(()=>[]),ray=new Raycaster(),hint=$('#hint')
  world.traverse(m=>{if(m.isInstancedMesh&&(!m.material.transparent||m.material.defines?.FROST)&&m.userData.room!=null)groups[m.userData.room<0?14:m.userData.room].push(m)})
  function hit(id){
    return ray.intersectObjects(groups[id]||[],false).find(h=>{
      for(let n=h.object;n;n=n.parent)if(!n.visible)return false
      return true
    })
  }
  function nearest(id,point,slop=0){
    let best,score=Infinity
    for(const item of byRoom[id]||[]){
      const d=point.distanceTo(item.pos),ratio=d/(item.radius+slop)
      const cost=ratio+Math.min(.49,item.radius*.47)
      if(ratio<=1.23&&cost<score){score=cost;best=item}
    }
    return best
  }
  function inspect(x,y){
    const r=location()||aisle
    ray.far=10;ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera)
    const surface=hit(r.id)
    if(!surface)return null
    return nearest(r.id,surface.point,Math.min(.065,.008*surface.distance))
  }
  // Test several clear floor positions around a small object before choosing a close-up.
  function viewpoint(item){
    if(item===bonus)return {x:6.36,z:2.86,yaw:-1.503,pitch:.174,zoom:1.12}
    if(item.name==='Gray bin by the door')return {x:23.48,z:9.8,yaw:.995,pitch:-.588,zoom:1.7}
    prepare(item)
    const r=spaces[item.id],p=item.pos,preferred=angle(r,p)
    const d=Math.min(2.45,Math.max(.59,item.radius*2.5))
    let best=viewpoints.get(item.name)??r,score=best===r?Infinity:0
    const candidates=[]
    for(const factor of [1,1.5,2.2,.68,3.1])for(const k of [0,-1,1,-2,2,-3,3,4]){
      const a=preferred+k*Math.PI/4,dist=d*factor
      const x=p.x+Math.sin(a)*dist,z=p.z+Math.cos(a)*dist
      if(!open(x,z)||(roomAt(x,z)||aisle)!==r)continue
      for(const height of [1.57,1.97,Math.max(.65,Math.min(2.345,p.y+.185)),1.176]){
        const eye=new Vector3(x,height,z),len=eye.distanceTo(p)
        const cost=Math.abs(k)*.35+Math.abs(1-factor)+Math.abs(len-dist)*.47+Math.abs(height-1.57)*.6
        candidates.push({eye,cost,len})
      }
    }
    for(const {eye,cost,len} of candidates.sort((a,b)=>a.cost-b.cost)){
      if(cost>=score)break
      ray.far=len+item.radius;ray.set(eye,p.clone().sub(eye).normalize())
      const obstacle=hit(r.id)
      const visible=obstacle&&nearest(r.id,obstacle.point,.008*obstacle.distance)===item
      const blocked=obstacle&&obstacle.distance<len-item.radius*1.24-.03
      const ranked=cost+(visible?0:blocked?12:4)
      if(ranked<score){score=ranked;best=eye}
    }
    const dist=Math.hypot(best.x-p.x,best.z-p.z)
    const y=best.y??1.57
    return {x:best.x,y,z:best.z,yaw:angle(best,p),pitch:Math.atan2(p.y-y,dist),zoom:Math.max(1,Math.min(2.3,Math.hypot(dist,p.y-y)/(item.radius*3.7)))}
  }
  function capture(p,item){
    const preview=document.createElement('canvas');preview.width=854;preview.height=428
    const saved=camera.clone()
    try{
      if(p){
        camera.position.set(p.x,p.y??1.57,p.z);camera.rotation.set(p.pitch,p.yaw,0,'YXZ')
        camera.aspect=854/428;camera.fov=item?49:58;camera.zoom=p.zoom??1;camera.updateProjectionMatrix()
      }
      display.draw()
      const g=preview.getContext('2d')
      if(p)g.drawImage(canvas,0,0,854,428)
      else{
        const scale=Math.min(854/canvas.width,428/canvas.height),w=canvas.width*scale,h=canvas.height*scale
        g.drawImage(canvas,(854-w)/2,(428-h)/2,w,h)
      }
    }finally{camera.copy(saved);draw()}
    return preview
  }
  function compare(r=location()||aisle,item=null,discovered=false){
    hide()
    if(item)r=spaces[item.id]
    const special=item===bonus&&complete(),door=item?.name==='Frosted sliding door'
    const [sec,match,diff]=real[r.id],time=special?1732:door?1724.5:item?.time??sec
    const pose=item?viewpoint(item):r
    if(special)balloons.visible=true
    const file=`./stills/${time}.webp`
    const image=capture(pose,item),frame=special?celebration:door?entry:frames?frames[file]:file
    const egg=clues.find(c=>c.item===item)
    if(egg&&discovered){
      seen.add(`${item.id}:${item.name}`)
      try{localStorage.setItem(storageKey,JSON.stringify([...seen]))}catch{}
    }
    const sources=link('cc5C8hRblBY',item?.time??sec,'Final tour')+(door?link('HZvj8T5_oUE',time,'Documentary'):item?.source&&Number.isFinite(item.when)?link(item.source,item.when,'More context'):'')+(item?.name==='Mac pop art print'?'<a href="https://x.com/MKBHD/status/1648132163441762308" target="_blank" rel="noopener">Marques on Mac</a>':'')
    const list=byRoom[r.id]||[]
    panel(esc(item?.name||r.name),`<div class="comparison">
      <div class="pair${frame?'':' single'}">${frame?`<figure><figcaption>Real studio <span>${special||door?'Documentary · ':''}${clock(time)}</span></figcaption><img src="${frame}" alt="Original studio at ${clock(time)}"></figure>`:''}<figure><figcaption>3D recreation</figcaption></figure></div>
      <div class="sources">${sources}</div>
      ${egg?`<button id="egg" class="pill">${complete()?'Reveal the surprise':found(item)?icon('check')+' Secret found':'Find this secret in 3D'} · ${clues.filter(c=>found(c.item)).length} / ${clues.length}</button>`:''}
      <p>${esc(item?.fact||r.description)}</p><div class="difference"><strong>${item?'In the model':'What matches'}</strong> ${special?'The November wall now wears the red numbers from the subscriber celebration.':esc(item?.note||match)}${item?'':`<div><strong>Estimated</strong> ${esc(diff)}</div>`}</div>
      <nav>${item?`<button class="white pill" id="locate">${icon('route')}Show in 3D</button>`:''}<button id="browseItems" class="pill">${icon('stories')}${list.length?`Room stories (${list.length})`:'All stories'}</button>
      ${item?`<button id="another" aria-label="Next story" title="Next story">${icon('right')}</button>`:''}</nav></div>`,true)
    $('.pair figure:last-child').append(image)
    const pair=$('.pair')
    if(!frame)pair.firstElementChild.style.cursor='default'
    for(const side of frame?pair.children:[]){
      side.tabIndex=0;side.setAttribute('role','button');side.setAttribute('aria-label','Enlarge '+side.querySelector('figcaption').textContent)
      side.onclick=()=>{
        const large=pair.classList.toggle('single')
        side.setAttribute('aria-pressed',large)
        for(const other of pair.children)if(other!==side)other.hidden=large
      }
      side.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();side.click()}}
    }
    $('#browseItems').onclick=()=>catalog(r.id)
    if(egg)$('#egg').onclick=()=>{
      if(complete())compare(rooms[0],bonus)
      else if(!found(item)){close();focus(pose,item,true)}
      else catalog('hunt')
    }
    if(item){
      $('#locate').onclick=()=>{close();focus(pose,item)}
      $('#another').onclick=()=>compare(r,list[(list.indexOf(item)+1)%list.length])
    }
  }
  function catalog(initial=location()?.id??'all'){
    const roomOptions=[...order,14].map(id=>`<option value="${id}">${spaces[id].name}</option>`).join('')
    panel('Studio stories',`<div class="library"><div class="search"><input type="search" id="query" aria-label="Search stories" placeholder="Search ${items.length} stories"><select id="area" aria-label="Filter by room"><option value="all">All rooms</option><option value="seats">Who sits where</option>${roomOptions}</select></div>
      <button class="pill" id="hunt">${icon('route')}Easter egg hunt <span>${clues.filter(c=>found(c.item)).length} / ${clues.length}</span></button>
      ${complete()?'<button class="pill" id="bonus">Reveal the surprise</button>':''}
      <div id="results"></div></div>`,true)
    if($('#bonus'))$('#bonus').onclick=()=>compare(rooms[0],bonus)
    const query=$('#query'),area=$('#area'),results=$('#results')
    function list(hunt=false){
      $('#hunt').setAttribute('aria-pressed',String(hunt))
      const q=query.value.trim().toLowerCase()
      const entries=hunt?clues:items.filter(i=>(area.value==='all'||Number(area.value)===i.id||area.value==='seats'&&seats.includes(i))&&[i.name,i.fact,i.note,spaces[i.id].name].join(' ').toLowerCase().includes(q)).map(item=>({item}))
      results.innerHTML=entries.map(({item,clue})=>`<button data-item="${item.key}"><small>${spaces[item.id].name}</small><span>${esc(clue&&!found(item)?clue:item.name)}</span>${icon(found(item)?'check':'right')}</button>`).join('')||'<p>No match. Try a brand, a room or a piece of gear.</p>'
      results.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        const item=items[Number(b.dataset.item)]
        if(hunt&&!found(item)){close();focus(viewpoint(item),item,true)}
        else compare(rooms[item.id],item)
      })
    }
    area.value=initial==='hunt'?'all':String(initial)
    query.oninput=()=>{if(query.value)area.value='all';list()};area.onchange=()=>list()
    $('#hunt').onclick=()=>{query.value='';area.value='all';list($('#hunt').getAttribute('aria-pressed')!=='true')}
    list(initial==='hunt')
  }
  let hovering,hideTimer
  function hide(){clearTimeout(hideTimer);hideTimer=null;hovering=null;hint.hidden=true}
  function hover(x,y,action){
    const r=location()||aisle
    const item=action?byRoom[r.id]?.find(i=>i.name===actionSubjects[action.label])||nearest(r.id,action.pos,.38):inspect(x,y)
    if(!item&&!action){if(!hint.hidden&&!hideTimer)hideTimer=setTimeout(hide,170);return}
    clearTimeout(hideTimer);hideTimer=null
    if(hovering===(item||action)&&!hint.hidden)return
    hovering=item||action
    hint.innerHTML=`<button type="button"><span>${esc(item?.name||r.name)}</span>${icon('compare')}Compare</button>`
    hint.hidden=false;hint.classList.toggle('below',y<116)
    const left=Math.max(8,Math.min(innerWidth-hint.offsetWidth-8,x-hint.offsetWidth/2))
    hint.style.left=`${left}px`;hint.style.top=`${y<116?y+17:y-hint.offsetHeight-15}px`
    hint.firstChild.onclick=()=>compare(r,item,true)
  }
  hint.onpointerenter=()=>{clearTimeout(hideTimer);hideTimer=null}
  hint.onpointerleave=()=>hideTimer=setTimeout(hide,170)
  return {compare,catalog,hover,hide,inspect,nearest,delayHide:()=>{clearTimeout(hideTimer);hideTimer=setTimeout(hide,230)}}
}
