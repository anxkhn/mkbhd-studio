import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {surface} from './render.js'
import {texture} from './art.js'
import {block} from './layout.js'

export const world=new T.Scene(), actions=[]
export const PI=Math.PI, H=PI/2, black=0x181a20, dark=0x303137, white=0xf9f8f6, red=0xdc132c, steel=0x999ca0, oak=0xd89f68
export const colors=[red,0xfc9133,0xfbc835,0x259f82,0x3374be,0x714880,0xf65b96,white,dark]
export const geometry={box:new T.BoxGeometry(),round:new RoundedBoxGeometry(1,1,1,2,.095),
  tube:new T.CylinderGeometry(.5,.5,1,24),ball:new T.SphereGeometry(.5,16,12),plane:new T.PlaneGeometry(),
  ring:new T.TorusGeometry(.46,.04,8,40),shade:new T.CylinderGeometry(.5,.21,1,8),disc:new T.CylinderGeometry(.5,.5,1,8)}
const mats=new Map(), batches=new Map()
let parent=world, transform=new T.Matrix4(), frame=new T.Matrix4(),roomId=-1
const v=(x,y,z)=>new T.Vector3(x,y,z)
function matrix(x,y,z,rx,ry,rz,w=1,h=1,d=1){
  return new T.Matrix4().compose(v(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),v(w,h,d))
}
export function group(x,y,z,rot,fn,tilt=0,roll=0){
  const prev=transform
  transform=transform.clone().multiply(matrix(x,y,z,tilt,rot,roll))
  fn();transform=prev
}
export function room(id,x,z,rot,fn,sx=1,sz=1){
  roomId=id;group(x,0,z,rot,()=>{transform.scale(v(sx,1,sz));fn()})
}
export function moving(x,y,z,fn){
  const node=new T.Group(),p=parent,f=frame,t=transform
  const local=t.clone().multiply(matrix(x,y,z,0,0,0))
  local.decompose(node.position,node.quaternion,node.scale);parent.add(node)
  frame=f.clone().multiply(local);transform=new T.Matrix4();parent=node
  fn();parent=p;frame=f;transform=t
  return node
}
function add(shape,m,c,type='paint',art=''){
  const key=[roomId,parent.id,shape,type,art].join(':')
  if(!batches.has(key))batches.set(key,{parent,shape,type,art,roomId,items:[]})
  batches.get(key).items.push([transform.clone().multiply(m),new T.Color(c)])
}
export function finish(){
  for(const {parent,shape,type,art,roomId,items} of batches.values()){
    const key=type+art
    if(!mats.has(key))mats.set(key,surface(type,art?texture(art):null))
    const mesh=new T.InstancedMesh(geometry[shape],mats.get(key),items.length)
    items.forEach(([mat,c],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,c)})
    mesh.userData.room=roomId
    mesh.renderOrder=type==='glass'||type==='frost'?2:type==='halo'?3:0
    parent.add(mesh)
  }
  batches.clear()
}
export function box(x,y,z,w,h,d,c,type,shape='box'){add(shape,matrix(x,y,z,0,0,0,w,h,d),c,type)}
export function soft(x,y,z,w,h,d,c,type){box(x,y,z,w,h,d,c,type,'round')}
export function ball(x,y,z,w,h,d,c,type){box(x,y,z,w,h,d,c,type,'ball')}
export function tube(x,y,z,d,h,c,type){box(x,y,z,d,h,d,c,type,'tube')}
export function ring(x,y,z,d,c,type){box(x,y,z,d,d,d,c,type,'ring')}
export function rod(x,y,z,a,b,c,d,color=black,type){
  const dir=v(a-x,b-y,c-z)
  const m=new T.Matrix4().compose(v((x+a)/2,(y+b)/2,(z+c)/2),new T.Quaternion().setFromUnitVectors(v(0,1,0),dir.clone().normalize()),v(d,dir.length(),d))
  add('tube',m,color,type)
}
export function plane(x,y,z,w,h,c,type='paint',art='',rx=0,ry=0){add('plane',matrix(x,y,z,rx,ry,0,w,h,1),c,type,art)}
export function print(x,y,z,w,h,art){plane(x,y,z,w,h,0xffffff,'glow',art)}
export function shadow(x,z,w,d,y=.017){plane(x,y,z,w,d,0,'shadow','',-H)}
export function solid(x,z,w,d,wall=false){
  const b=new T.Box3().setFromCenterAndSize(v(x,0,z),v(w,0,d)).applyMatrix4(frame.clone().multiply(transform))
  block((b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2,b.max.x-b.min.x,b.max.z-b.min.z,wall)
}
export function action(x,y,z,label,run,anchor=null){
  const pos=v(x,y,z).applyMatrix4(frame.clone().multiply(transform))
  const local=anchor?.worldToLocal(pos.clone())
  actions.push({room:roomId,get pos(){return anchor?anchor.localToWorld(local.clone()):pos},label,run})
}
export function viewpoint(title,eye,target,fov,travel,marker=eye){
  const basis=frame.clone().multiply(transform)
  const pos=v(...eye).applyMatrix4(basis),focus=v(...target).applyMatrix4(basis)
  actions.push({room:roomId,pos:v(...marker).applyMatrix4(basis),label:`Look through ${title}`,shot:{title,pos,focus,fov,travel}})
}
export function furniture(x,z,w,d){solid(x,z,w,d);shadow(x,z,w*1.65+.32,d*1.65+.32);shadow(x,z,w*1.18,d*1.18)}
