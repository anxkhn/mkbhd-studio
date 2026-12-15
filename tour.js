import {BufferGeometry,Float32BufferAttribute,InstancedMesh,MeshBasicMaterial,DoubleSide,Matrix4} from 'three'
import {angle,along,distance,length,route,turn} from './routes.js'
import {rooms,order,entrance,roomAt} from './layout.js'
import {icon} from './icons.js'

export const walks=[
  ['The full studio','Start at the front gate and visit all 14 spaces.',order],
  ['Making a review','Follow a delivery through testing, filming and sound.',[1,0,7,6,2,3,5,9]],
  ['After the edit','A detour for ping-pong, props, snacks and Waveform.',[4,8,11,13]],
  ['Who sits where','Find the edit chair, audio desk and five Waveform seats.',[0,9,13]]
]
const stories=[
  ["Marques's seat",'The black Embody faces two 32-inch displays. Look to the right for the separate testing desk, where new devices wait their turn.'],
  ['The front gate','Deliveries start here. A package can go straight from the courier to the first unboxing. Spot the red bowl of leftover Halloween candy.'],
  ['A permanent overhead shot','The camera stays on the jib. A different board under the phone can make the same table look like a completely different set.'],
  ['Two sets at once','The white and gray rooms let one team leave a shoot assembled while another builds a different scene. Look for the striped cushions.'],
  ['The first robot','Mia retired beside the game table when Colossus arrived. The team played so much ping-pong that the blue top stayed on the pool table.'],
  ['Meet Colossus','The team can steer the camera with a PlayStation 5 controller. Open the camera and press Move to see a pass over the phone.'],
  ['Build a camera','In the earlier space, the gear fit into a closet. Here the crew can pick a body, the right lens mount and a fresh battery on the way to a set.'],
  ['A library of phones','The team keeps phones it bought for later comparisons. Marques checks the collection for swollen batteries. Open the wardrobe to see inside.'],
  ['A very unusual prop','The printer shares this workshop with enough odd objects for a skit. Find the red casket that was still here on moving day.'],
  ["Ellis's seat",'Behind the mixer, curtains and thick corner absorbers keep reflections down. Even the rug and couch help tame the room.'],
  ['The original boxes','The crew saved monitor boxes here for the next move. Outside, the shipping team tracks when review devices have to go back.'],
  ['The first piece of furniture','Marques says the large Herman Miller table was the first thing he bought for this floor. The windows made this corner a useful set, too.'],
  ['Color on demand','The team chose gray because it takes colored light well. Try the gel control to see how light changes the wall.'],
  ['The Waveform table','The team chose a small room for sound treatment. One central lantern lights the hosts. Turn around to find the producer station.']
]
const $=s=>document.querySelector(s)
function trail(world){
  const geo=new BufferGeometry()
  geo.setAttribute('position',new Float32BufferAttribute([-.14,0,.08,0,0,-.06,0,0,-.14, -.14,0,.08,-.14,0,0,0,0,-.14, .14,0,.08,0,0,-.06,0,0,-.14,.14,0,.08,.14,0,0,0,0,-.14],3))
  const mesh=new InstancedMesh(geo,new MeshBasicMaterial({color:0xff3344,side:DoubleSide}),100)
  mesh.visible=false;mesh.frustumCulled=false;world.add(mesh)
  const matrix=new Matrix4()
  return path=>{
    const total=path?length(path):0
    mesh.count=0
    for(let i=.32;i<total-.05&&mesh.count<100;i+=.74){
      const p=along(path,i)
      mesh.setMatrixAt(mesh.count++,matrix.makeRotationY(p.yaw).setPosition(p.x,.038,p.z))
    }
    mesh.instanceMatrix.needsUpdate=true;mesh.visible=mesh.count>0
  }
}
export function guide({world,pose,panel,close,reset,refresh,compare,teleport,catalog,replay}){
  const drawPath=trail(world),bar=$('#guide')
  let stops,at,path,total,meters,mode,phase,paused,elapsed,lastPlan
  const target=()=>rooms[stops[at]]
  function exit(){
    stops=null;path=null;drawPath(null);bar.hidden=true;bar.replaceChildren()
    document.body.classList.remove('touring');refresh()
  }
  function paint(){
    const r=target(),done=phase==='stop',last=at===stops.length-1
    const [title,copy]=stories[r.id]
    const seating=stops===walks[3][2]
    const progress=done?elapsed/12:total?meters/total:0
    bar.style.setProperty('--progress',`${100*progress}%`)
    bar.innerHTML=`<div class="guide-head"><span>${at+1} / ${stops.length}</span><strong>${done?title:`${mode==='manual'?'Walk':'Heading'} to ${r.name}`}</strong><button aria-label="End tour" title="End tour" id="leave">${icon('close')}</button></div>
      <p>${done?copy:phase==='lost'?'Step back into the open to pick up the arrows again.':mode==='manual'?'Follow the red arrows with WASD or the joystick.':paused?'Look around freely. Resume to keep walking.':'Walking automatically. Drag to take control.'}</p>
      <nav><button id="earlier" aria-label="Previous stop" ${at?'':'disabled'}>${icon('left')}</button>
      ${mode==='auto'?`<button id="hold" title="${paused?'Resume':'Pause'}" aria-label="${paused?'Resume':'Pause'} tour">${icon(paused?'play':'pause')}</button>`:''}
      ${done?`<button class="pill" id="see">${icon(seating?'stories':'compare')}${seating?'Seats':'Compare'}</button>`:''}
      <button class="pill white" id="continue">${done?(last?'Finish':'Next stop'):'Skip walk'}${icon('right')}</button></nav><i></i>`
    $('#leave').onclick=exit
    $('#earlier').onclick=()=>go(at-1)
    if($('#hold'))$('#hold').onclick=()=>{if(paused&&phase!=='stop')go(at);else{paused=!paused;paint()}}
    if(done)$('#see').onclick=()=>seating?catalog('seats'):compare(r)
    $('#continue').onclick=()=>{
      if(!done){teleport(r);arrive()}
      else if(last)exit();else go(at+1)
    }
  }
  function arrive(){
    phase='stop';path=null;drawPath(null);elapsed=0;paint();refresh()
  }
  function plan(){
    path=route(pose,target());lastPlan={x:pose.x,z:pose.z}
    if(!path){phase='lost';drawPath(null);return}
    phase='walk';total=length(path);meters=0;drawPath(path)
  }
  function go(index){
    reset();at=index;phase='walk';paused=false;elapsed=0;plan()
    if(phase==='lost'){if(mode==='manual'){paint();refresh()}else{teleport(target());arrive()}return}
    if(total<.05){teleport(target());arrive();return}
    paint();refresh()
  }
  function start(id,follow='auto'){
    close();stops=walks[id][2];mode=follow
    if(stops[0]===1)teleport(entrance)
    document.body.classList.add('touring');bar.hidden=false;go(0)
  }
  function choose(){
    panel('Guided tours',`<button class="replay" id="replay">${icon('play')}Replay studio intro <small>48 sec</small></button><div class="modes"><button aria-pressed="true">Walk for me</button><button aria-pressed="false">Follow arrows</button></div><div class="tour-list">${walks.map(([title,desc,ids])=>`<button><span>${icon('route')}</span><span><strong>${title}</strong><small>${desc}</small></span><em>${ids.length} stops</em></button>`).join('')}</div>`)
    $('#replay').onclick=replay
    let chosen='auto'
    const buttons=document.querySelectorAll('.modes button')
    buttons.forEach((b,i)=>b.onclick=()=>{chosen=i?'manual':'auto';buttons.forEach(o=>o.setAttribute('aria-pressed',o===b))})
    document.querySelectorAll('.tour-list button').forEach((b,i)=>b.onclick=()=>start(i,chosen))
  }
  function interrupt(){
    if(stops&&mode==='auto'&&!paused){paused=true;paint()}
  }
  function tick(dt){
    if(!stops||paused)return false
    if(phase==='stop'){
      if(mode==='manual'||at===stops.length-1)return false
      elapsed+=dt;bar.style.setProperty('--progress',`${100*elapsed/12}%`)
      if(elapsed>=12)go(at+1)
      return false
    }
    const end=target()
    if(mode==='manual'){
      if(roomAt(pose.x,pose.z)===end&&distance(pose,end)<.72){arrive();return true}
      if(distance(lastPlan,pose)>(path?.38:.13)){
        const prev=phase;plan();if(prev!==phase)paint();return true
      }
      return false
    }
    const ahead=along(path,Math.min(total,meters+.83))
    const yaw=total-meters<.05?end.yaw:angle(pose,ahead)
    const face=turn(pose.yaw,yaw)
    pose.yaw+=Math.sign(face)*Math.min(Math.abs(face)*(1-Math.exp(-dt*7)),dt*2.45)
    pose.pitch+=((total-meters<.4?end.pitch:-.14)-pose.pitch)*(1-Math.exp(-dt*6))
    if(meters<total){
      meters=Math.min(total,meters+dt*Math.min(2.66,.64+(total-meters)*2.85)*Math.max(.08,Math.cos(face)))
      const next=along(path,meters);pose.x=next.x;pose.z=next.z
      bar.style.setProperty('--progress',`${100*meters/total}%`)
    }else if(Math.abs(face)<.024&&Math.abs(pose.pitch-end.pitch)<.02){teleport(end);arrive()}
    return true
  }
  return {start,choose,exit,interrupt,tick,get active(){return !!stops},get path(){return path},get seating(){return stops===walks[3][2]&&phase==='stop'}}
}
