import {width,depth} from './layout.js'
import {H,black,dark,white,red,steel,box,plane,rod,print,group,solid} from './model.js'
import {shipping} from './interiors.js'

const aluminum=0xc7c9cb
function windows(w,shades){
  solid(w/2,.145,w,.297,true)
  print(w/2,2.31,.11,w,3.48,'sky')
  const count=Math.round(w/1.81)
  for(let i=0;i<count;i++){
    const span=w/count,x=(i+.5)*span
    for(let k=0;k<3;k++)box(i*span+k*span/3,2.32,.163,k===0?.066:.026,3.54,.078,0x41474b)
    if(shades){
      const height=3.168+.032*(i%3)
      box(x,4-height/2,.238,span-.048,height,.018,0x303035,'fabric')
      box(x,4-height,.239,span-.044,.037,.028,dark)
      rod(x-span*.497,3.976,.254,x+span*.497,3.976,.254,.081,steel,'metal')
    }else plane(x,2.6,.245,span*1.6,4,0x505967,'halo')
  }
  for(let y of [.57,1.39,2.26,3.14,4.01])box(w/2,y,.167,w,.039,.079,0x41474b)
  box(w/2,.57,.212,w,.093,.26,white)
}
function panel(x,z,w,style,wall){
  if(w<=0)return
  const sill=style==='inset'?.915:0
  if(style==='solid'){
    box(x,2.132,z,w,4.264,.112,wall);box(x,.058,z,w,.116,.14,dark)
  }else{
    if(sill)box(x,sill/2,z,w,sill,.106,white)
    box(x,1.676+sill/2,z,w,3.35-sill,.016,0xb2c8cd,style==='frost'?'frost':'glass')
    box(x,3.817,z,w,.928,.114,white)
    const n=Math.ceil(w/1.46)
    for(let i=0;i<=n;i++)box(x-w/2+w*i/n,1.675+sill/2,z,.046,3.35-sill,.083,aluminum,'metal')
    for(let y of [sill+.03,2.397,3.35])box(x,y,z,w,.058,.107,aluminum,'metal')
  }
  solid(x,z,w,.114,true)
}
function opening(w,z,center,span,mode,wall){
  const a=center-span/2,b=center+span/2
  panel(a/2,z,a,mode,wall);panel((b+w)/2,z,w-b,mode,wall)
  box(center,3.86,z,span,.832,.119,wall)
  box(center,2.904,z,span,1.082,.031,0xb3c9cc,'glass')
  for(const i of [a,b])box(i,1.717,z,.055,3.434,.11,aluminum,'metal')
  for(const y of [2.354,3.434])box(center,y,z,span,.091,.113,aluminum,'metal')
  // Park the sliding panel outside the opening so both sides stay walkable.
  const dir=a>w-b?-1:1,x=center+dir*(span-.088),handle=center+dir*(span/2+.061)
  box(x,1.16,z+.079,span,2.296,.019,0xbbc7ca,'frost')
  for(let i of [-1,1])box(x+i*span/2,1.16,z+.087,.044,2.306,.041,aluminum,'metal')
  rod(handle,.693,z+.154,handle,1.463,z+.154,.029,steel,'metal')
  for(const y of [.751,1.411])rod(handle,y,z+.088,handle,y,z+.154,.024,steel,'metal')
  box((center+x)/2,2.348,z+.088,span*2-.088,.07,.086,aluminum)
}
export function shell({id,w,side,len}){
  const mid=w/2,wall=id===12?0x62616a:0xf1f0f1
  const carpet=[0,2,6,7,9,10,13].includes(id)
  box(mid,-.053,len/2,w,.106,len,carpet?0x999794:0xbab7b4,carpet?'flooring':'concrete')
  box(mid,2.13,0,w,4.26,.154,id===1?0xde5123:wall)
  box(mid,.061,.085,w,.118,.04,dark)
  if([3,4,5,11,12].includes(id))windows(w,id===5||id===11)
  if(id===1){
    box(3,.006,1.325,1.65,.012,1.176,0x303239,'fabric')
    for(let i=0;i<23;i++)box(3,.013,.793+i*.048,1.57,.002,.011,0x48494d)
    group(mid,1.508,len-.018,Math.PI,()=>print(-1.205,0,0,.471,.515,'brand'))
    rod(mid+.722,.686,len-.136,mid+.722,1.485,len-.136,.032,steel,'metal')
    for(const y of [.775,1.415])rod(mid+.722,y,len-.136,mid+.722,y,len-.006,.024,steel,'metal')
    print(mid+1.205,1.508,len+.108,.471,.515,'brand')
  }
  if(!side){
    if(!id)panelSide(0,depth,'solid',wall)
    if(id===2)panelSide(0,len,'solid',white)
    if(id===3)panelSide(0,len,'inset',white)
    if(id===4)panelSide(0,7.32,'solid',white)
    if(id===5)group(0,0,len,H,()=>opening(len,0,2.016,1.586,'solid',white))
    if(id===6){panelSide(0,7.42,'inset',white);panelSide(w,depth,'solid',white)}
  }else{
    if(id===1)panelSide(0,len,'frost',white)
    if([8,9,10].includes(id))panelSide(0,len,'solid',wall)
    if(id===8)panelSide(w,len,'solid',wall)
    if(id===12){panelSide(0,len,'solid',wall);panelSide(w,len,'inset',wall)}
  }
  if(![0,4,7,11,13].includes(id)){
    const center=id===9?2.046:mid
    opening(w,len,center,id===10?1.053:1.294,[1,6,8,9,10,13].includes(id)?'frost':'inset',wall)
  }
  if([2,6,8,9,10,13].includes(id)){
    box(mid,3.397,len/2,w,.065,len,id===13?dark:white)
    if(id!==13)for(let j of [.26,.75])box(mid,3.347,len*j,w*.532,.039,.204,white,'glow')
  }
}
function panelSide(x,length,style,wall){
  group(x,0,length/2,H,()=>panel(0,0,length,style,wall))
}
export function infrastructure(){
  box(width/2,-.084,depth/2,width,.148,depth,0x969695,'flooring')
  box(27,-.008,8.538,9.5,.012,3.132,0xbab9b7,'concrete')
  box(width/2,4.32,depth/2,width,.14,depth,0xb9babd)
  for(let i=0;i<86;i++)box(width/2,4.227,i*.182,width,.054,.069,0xd4d4d7)
  for(let x=1.5;x<width;x+=3){
    const c=x<9?0x9c9c9e:0x464648
    for(const y of [3.814,4.185])box(x,y,depth/2,.097,.045,depth,c)
    for(let i=0;i<36;i++)rod(x,i%2?4.185:3.814,i*.434,x,i%2?3.814:4.185,i*.434+.434,.028,c)
    for(let z=1.38;z<depth;z+=3.36){
      for(let i of [-1,1]){
        rod(x+i*.87,3.582,z,x+i*.87,4.19,z,.011,black)
        rod(x-1.039,3.486,z+i*.065,x+1.039,3.486,z+i*.065,.057,0xffffff,'glow')
      }
      box(x,3.564,z,2.12,.092,.214,white);box(x,3.515,z,2,.014,.218,steel)
      plane(x,3.447,z,3.63,.924,0xaaa8a1,'halo','',H)
    }
  }
  for(let z of [2.5,7.926,12.464]){
    rod(0,3.74,z,width,3.74,z,.38,0xbfc4ca,'metal')
    for(let i=0;i<width;i++)rod(i,3.74,z,i+.042,3.74,z,.396,steel,'metal')
    for(let j=0;j<3;j++)rod(0,3.79,z+.34+j*.091,width,3.79,z+.34+j*.091,.045,j===0?red:white)
  }
  shipping()
}
