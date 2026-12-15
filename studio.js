import {depth,rooms} from './layout.js'
import {PI,finish,group,room} from './model.js'
import {infrastructure,shell} from './building.js'
import {bullpen} from './bullpen.js'
import {reception,audio,storage,commons} from './interiors.js'
import {topDown,robot} from './rigs.js'
import {setRoom,recreation} from './sets.js'
import {store} from './archive.js'
import {waveform} from './waveform.js'

export {updates} from './rigs.js'

export function build(){
  room(-1,0,0,0,infrastructure)
  const contents=[bullpen,reception,topDown,()=>setRoom(false),recreation,robot,store,store,store,audio,storage,commons,()=>setRoom(true),waveform]
  for(const r of rooms){
    const flip=r.side===1
    const base=[r.id,flip?r.r:r.l,flip?depth:0,flip?PI:0]
    room(...base,()=>shell(r))
    room(...base,()=>group(0,0,-r.inset,0,()=>contents[r.id](r.id)),r.sx,r.sz)
  }
  finish()
}
