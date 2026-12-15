import {blocks,depth,width,open} from './layout.js'

// A ten-centimeter grid is fine enough to navigate the gap beside the shipping stools.
const step=.1, stride=Math.round(width/step)+1, count=stride*(Math.round(depth/step)+1)
let floor
function point(i){return {x:(i%stride)*step,z:Math.floor(i/stride)*step}}
export const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z)
export const angle=(a,b)=>Math.atan2(a.x-b.x,a.z-b.z)
export const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
export function clear(a,b,pad=.22){
  const dx=b.x-a.x,dz=b.z-a.z
  for(const [l,t,r,d] of blocks){
    if(Math.max(a.x,b.x)<=l-pad||Math.min(a.x,b.x)>=r+pad||Math.max(a.z,b.z)<=t-pad||Math.min(a.z,b.z)>=d+pad)continue
    if(!dx||!dz)return false
    const x1=(l-pad-a.x)/dx,x2=(r+pad-a.x)/dx,z1=(t-pad-a.z)/dz,z2=(d+pad-a.z)/dz
    if(Math.max(0,Math.min(x1,x2),Math.min(z1,z2))<Math.min(1,Math.max(x1,x2),Math.max(z1,z2)))return false
  }
  return true
}
function grid(){
  const map=new Uint8Array(count)
  for(let i=0;i<count;i++){
    const {x,z}=point(i)
    if(open(x,z))map[i]=open(x,z,.34)?2:1
  }
  return map
}
function nearest(p){
  const origin=Math.round(p.z/step)*stride+Math.round(p.x/step)
  let best=-1,cost=Infinity
  for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
    const i=origin+j*stride+k
    if(!floor[i])continue
    const b=point(i),d=distance(p,b)
    if(d<cost&&clear(p,b)){best=i;cost=d}
  }
  return best
}
export function route(from,to){
  floor??=grid()
  const start=nearest(from),end=nearest(to)
  if(start<0||end<0)return null
  const previous=new Int32Array(count).fill(-1),queue=new Int32Array(count)
  let head=0,tail=1
  previous[start]=start;queue[0]=start
  while(head<tail&&previous[end]===-1){
    const i=queue[head++]
    for(const n of [i+1,i-1,i+stride,i-stride,i+stride+1,i+stride-1,i-stride+1,i-stride-1]){
      if(!floor[n]||previous[n]!==-1)continue
      const diagonal=Math.abs(n-i)!==stride&&Math.abs(n-i)!==1
      if(diagonal){
        const row=n>i?stride:-stride
        if(!floor[i+row]||!floor[n-row])continue
      }
      previous[n]=i;queue[tail++]=n
    }
  }
  if(previous[end]===-1)return null
  const raw=[{x:to.x,z:to.z}]
  for(let i=end;i!==start;i=previous[i])raw.push(point(i))
  raw.push(point(start),{x:from.x,z:from.z});raw.reverse()
  const path=[raw[0]]
  for(let i=0;i<raw.length-1;){
    let next=i+1
    for(let j=raw.length-1;j>i+1;j--){
      if(clear(raw[i],raw[j],.31)){next=j;break}
    }
    if(next===i+1)for(let j=raw.length-1;j>next;j--){
      if(clear(raw[i],raw[j])){next=j;break}
    }
    if(!clear(raw[i],raw[next]))return null
    if(distance(path.at(-1),raw[next])>.00001)path.push(raw[next])
    i=next
  }
  return path
}
export function along(path,meters){
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],d=distance(a,b)
    if(d>meters)return {x:a.x+(b.x-a.x)*meters/d,z:a.z+(b.z-a.z)*meters/d,yaw:angle(a,b)}
    meters-=d
  }
  return path.at(-1)
}
export function length(path){return path.reduce((sum,p,i)=>i?sum+distance(p,path[i-1]):0,0)}
