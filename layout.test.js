import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Euler,Vector3} from 'three'
import {rooms,roomAt,open,move,blocks,width as meters,depth,entrance} from './layout.js'
import {route,clear} from './routes.js'
import {build} from './studio.js'
import {world,actions} from './model.js'

// The navigation check needs the actual scene transforms, not the artwork.
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>({addColorStop(){}})})})}
build()
test('Every saved view starts on open floor in its own room',()=>{
  const bad=rooms.filter(r=>roomAt(r.x,r.z)!==r||!open(r.x,r.z)).map(r=>r.name)
  assert.deepEqual(bad,[])
})
test('A walking route links every stop to the main aisle',()=>{
  const width=meters*10,queue=[83*width+100],seen=new Set(queue)
  for(const n of queue)for(const delta of [1,-1,width,-width]){
    const next=n+delta
    if(!seen.has(next)&&open(next%width/10,Math.floor(next/width)/10)){
      queue.push(next);seen.add(next)
    }
  }
  const lost=rooms.filter(r=>!seen.has(Math.round(r.z*10)*width+Math.round(r.x*10)))
  assert.deepEqual(lost.map(r=>r.name),[])
  let count=0;world.traverse(o=>{if(o.isInstancedMesh)count+=o.count})
  console.log(`${rooms.length} rooms, ${meters*depth} m², ${count} model parts, ${actions.length} controls, ${blocks.length} collision bounds`)
})
test('A long step cannot skip a partition or leave the building',()=>{
  const p={x:11,z:8.3};move(p,0,-16);assert.ok(p.z>7.34&&p.z<8&&open(p.x,p.z))
  const q={x:5,z:9.49};move(q,-9,0);assert.ok(q.x>0&&q.x<.4)
})
test('Guided walks connect the gate and every pair of room views without clipping',()=>{
  assert.ok(open(entrance.x,entrance.z))
  assert.equal(roomAt(entrance.x,entrance.z)?.name,'Reception')
  for(const a of [entrance,...rooms])for(const b of rooms){
    const path=route(a,b),label=`${a.name??'Entrance'} to ${b.name}`
    assert.ok(path,label)
    assert.deepEqual(path.at(-1),{x:b.x,z:b.z},label)
    for(let i=1;i<path.length;i++)assert.ok(clear(path[i-1],path[i]),label)
  }
})
test('Tour stops and viewfinders have clear sightlines past the housing and furniture',()=>{
  world.updateMatrixWorld(true)
  const ray=new Raycaster()
  function check(eye,direction,length,name){
    ray.set(eye,direction);ray.far=length
    const hits=ray.intersectObjects(world.children).filter(hit=>{
      if(hit.object.material.transparent)return false
      for(let node=hit.object;node;node=node.parent)if(!node.visible)return false
      return true
    })
    assert.equal(hits.length,0,`${name}: obstruction ${hits[0]?.distance} m ahead`)
  }
  for(const r of rooms){
    const dir=new Vector3(0,0,-1).applyEuler(new Euler(r.pitch,r.yaw,0,'YXZ'))
    check(new Vector3(r.x,1.57,r.z),dir,.72,r.name)
  }
  for(const {shot} of actions.filter(a=>a.shot)){
    const dir=shot.focus.clone().sub(shot.pos).normalize()
    check(shot.pos.clone().addScaledVector(dir,.46),dir,.18,shot.title)
  }
})
test('Interaction markers travel with lifted objects and return to the starting point',()=>{
  for(const label of ['Inspect the iPhone bin','Pick up the camera rig']){
    const item=actions.find(a=>a.label===label),origin=item.pos
    item.run();assert.ok(item.pos.distanceTo(origin)>.3,label)
    item.run();assert.ok(item.pos.distanceTo(origin)<.0001,label)
  }
})
