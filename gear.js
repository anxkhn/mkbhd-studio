import {PI,H,black,dark,white,steel,red,colors,oak,box,soft,plane,print,tube,ring,ball,group,rod,shadow,furniture,moving,action} from './model.js'

export function desk(x,z,w,d,c=white,y=.75){
  furniture(x,z,w,d);box(x,y-.028,z,w,.056,d,c,c===oak?'wood':'paint')
  for(const i of [-1,1]){
    const a=x+i*(w/2-.17)
    box(a,.035,z,.095,.052,d*.88,dark);box(a,y/2,z,.082,y-.08,.082,dark)
    box(a,y*.72,z,.094,y*.42,.094,black);box(a,y-.085,z,.09,.06,d*.76,black)
    shadow(a,z,.28,d+.34)
  }
  box(x,y-.09,z,w-.38,.079,.09,black)
}
export function chair(x,z,angle=0,c=black){
  group(x,0,z,angle,()=>{
    furniture(0,0,.55,.58);tube(0,.27,0,.077,.41,dark,'metal')
    for(let i=0;i<5;i++)group(0,0,0,i*2*PI/5,()=>{
      rod(0,.16,0,0,.083,.34,.046,dark);rod(-.033,.048,.34,.033,.048,.34,.085,black);shadow(0,.34,.23,.18)
    })
    soft(0,.48,0,.53,.10,.5,c);soft(0,.419,0,.38,.044,.36,black)
    for(let i of [-1,1])rod(i*.202,.429,.074,i*.202,.394,-.192,.021,dark)
    group(0,.81,.245,0,()=>{
      soft(0,0,0,.49,.59,.062,c);soft(0,.19,.032,.41,.053,.053,dark)
      for(let i=-12;i<=12;i++){
        box(0,i*.019,-.032,.43,.008,.012,dark)
        box(0,i*.019,.031,.43,.006,.003,0x33343a)
      }
      for(const i of [-1,1])rod(i*.19,.2,.05,0,-.32,.065,.038,dark)
    },.16)
    for(const i of [-1,1]){
      rod(i*.18,.4,.11,i*.29,.66,.08,.038,dark);soft(i*.295,.675,.039,.08,.037,.26,black)
    }
  })
}
export function display(x,y,z,w,art,rot=0,swap=false){
  group(x,y,z,rot,()=>{
    const h=w*.5625
    shadow(0,.02,.49,.38,.003);soft(0,.014,.036,.25,.024,.195,steel,'metal');box(0,.17,-.019,.106,.32,.04,steel,'metal')
    soft(0,.31,0,w+.021,h+.023,.037,black);box(0,.31,.019,w+.01,h+.01,.004,black)
    const face=moving(0,.31,.023,()=>print(0,0,0,w,h,art))
    if(swap){
      print(0,.31,.0215,w,h,'edit');return face
    }
    box(w*.45,.31-h/2-.006,.022,.005,.003,.002,white,'glow')
  })
}
export function keyboard(x,y,z,mat=false){
  if(mat)soft(x+.34,y+.003,z,.395,.005,.328,red)
  shadow(x,z,.59,.25,y+.004);soft(x,y+.014,z,.361,.025,.137,black)
  for(let j=0;j<6;j++)for(let i=0;i<16;i++){
    if(j===5&&i>=4&&i<11)continue
    box(x+(i-7.5)*.0217,y+.031,z+(j-2.5)*.021,.019,.012,.018,(j===0&&i===0||j===3&&i===15)?red:0x48494c)
  }
  box(x-.011,y+.031,z+.052,.149,.012,.018,dark)
  shadow(x+.32,z,.12,.2,y+.007);ball(x+.32,y+.029,z,.069,.045,.112,white)
}
export function speaker(x,y,z){
  shadow(x,z,.48,.52,y+.003);soft(x,y+.193,z,.239,.38,.24,black)
  for(const [dy,r] of [[.151,.16],[.305,.068]]){
    rod(x,y+dy,z+.119,x,y+dy,z+.132,r*1.17,0x0a0b0c)
    rod(x,y+dy,z+.13,x,y+dy,z+.14,r,dy<.2?white:dark)
    ball(x,y+dy,z+.139,r*.42,r*.42,r*.23,dy<.2?0xe7e5e0:black)
    ring(x,y+dy,z+.141,r*.97,dy<.2?0xdedce1:black)
  }
  ball(x,y+.035,z+.122,.013,.013,.006,white,'glow')
}
export function phone(x,y,z,c=white,rot=0){
  group(x,y,z,rot,()=>{
    shadow(0,0,.13,.2,.002);soft(0,.008,0,.081,.013,.16,c);soft(-.013,.017,-.051,.047,.006,.046,c)
    for(let j=0;j<3;j++){
      const a=j===2?-.001:-.024,b=j===2?-.05:-.062+j*.024
      tube(a,.021,b,.021,.005,black);tube(a,.024,b,.012,.003,0x283249,'metal')
    }
  })
}
export function headphones(x,y,z){
  ring(x,y+.146,z,.185,dark);tube(x,y+.139,z,.013,.278,steel,'metal');tube(x,y+.009,z,.145,.018,black)
  for(const i of [-1,1]){
    ball(x+i*.078,y+.105,z,.059,.119,.089,black);ball(x+i*.101,y+.105,z,.026,.102,.081,dark,'metal')
  }
}
export function sofa(x,z,rot,c=0x2b8a98){
  group(x,0,z,rot,()=>{
    furniture(0,0,2.39,.88);soft(0,.242,0,2.32,.25,.86,c,'fabric')
    for(let i of [-1,1]){
      soft(i*1.108,.394,0,.203,.49,.887,c,'fabric');soft(i*.5,.404,.073,.995,.163,.734,c,'fabric')
      soft(i*.503,.637,-.337,1,.595,.21,c,'fabric')
      group(i*.739,.677,-.116,-i*.32,()=>soft(0,0,0,.43,.428,.154,i===1?0xf6b244:white,'fabric'),-.21,i*.19)
    }
  })
}
export function crate(x,z,y,w=.52,c=0xb98a5f){
  box(x,y+w*.386,z,w,w*.772,w*.8,c);box(x,y+w*.39,z,w*.135,w*.782,w*.809,0xe5c99c)
  box(x+.23*w,y+.42*w,z+.407*w,w*.286,w*.166,.005,white)
  for(let i=0;i<8;i++)box(x+(.13+i*.023)*w,y+.425*w,z+.414*w,.004,w*.105,.003,black)
}
export function tripod(x,z,h,r=.54){
  furniture(x,z,r*1.17,r*1.17)
  tube(x,h*.68,z,.038,h*.64,steel,'metal')
  for(let i=0;i<3;i++)group(x,0,z,PI*2*i/3,()=>{
    rod(0,.034,r,0,h*.69,0,.035,black);rod(0,h*.32,r*.568,0,h*.69,0,.051,dark)
    rod(0,h*.41,0,0,h*.225,r*.68,.016,steel,'metal');ball(0,.037,r,.066,.073,.067,black);shadow(0,r,.28,.265)
    tube(0,h*.69,0,.11,.07,black)
  })
  tube(x,h-.025,z,.071,.05,red);tube(x,h+.025,z,.095,.058,black)
}
export function lens(x,y,z,s=1){
  for(let i=0;i<8;i++){
    tube(x,y+(.012+.024*i)*s,z,(i===0||i===7?.126:.116)*s,.024*s,i===5?0x3f4143:black)
    if(i===3||i===6)tube(x,y+.024*i*s,z,.119*s,.004*s,i===3?red:steel,'metal')
  }
  tube(x,y+.195*s,z,.109*s,.009*s,0x0a0e14);tube(x,y+.2*s,z,.088*s,.008*s,0x1a2639,'metal')
  ball(x,y+.205*s,z,.065*s,.006*s,.065*s,0x29204a,'metal')
}
export function cameraBody(x,y,z,ry=0,rx=0){
  group(x,y,z,ry,()=>{
    soft(0,0,0,.238,.201,.266,black);soft(0,0,-.171,.196,.188,.106,dark)
    box(0,-.122,0,.243,.047,.277,dark);box(0,.144,0,.036,.027,.24,dark)
    for(let i of [-1,1]){
      rod(i*.082,-.135,-.25,i*.082,-.135,.36,.017,black,'metal');box(0,.115,i*.09,.033,.065,.032,black)
      for(let j=0;j<9;j++)box(i*.121,.03,-.09+j*.012,.008,.078,.006,0x070707)
      ball(i*.122,-.041,.062,.018,.036,.036,red)
    }
    group(0,0,.128,0,()=>lens(0,0,0,1.43),H)
    box(0,0,.384,.305,.218,.021,black);rod(0,0,.389,0,0,.419,.172,dark);rod(0,0,.415,0,0,.426,.121,0x141329,'metal')
    group(-.184,.19,-.12,PI-.32,()=>{
      soft(0,0,0,.203,.125,.031,black);print(0,0,.017,.188,.109,'edit')
    });rod(-.06,.04,0,-.181,.196,-.118,.016,black)
  },rx)
}
export function cameraRig(x,z,rot,h=1.44){
  tripod(x,z,h);cameraBody(x,h+.205,z,rot)
  group(x,0,z,rot,()=>rod(.1,h,0,.173,h-.21,-.48,.034))
}
export function lightStand(x,z,rot,h=2.17,d=1.24){
  tripod(x,z,h,.48)
  group(x,h,z,rot,()=>{
    soft(0,0,-.17,.244,.21,.39,dark);box(0,0,-.36,.21,.17,.024,black)
    box(0,.25,0,d,.58,d,black,'paint','shade');box(0,.533,0,d*1.02,.08,d*1.02,dark,'paint','disc')
    box(0,.576,0,d*.97,.023,d*.97,0xfffcf8,'glow','disc')
    for(let i=0;i<8;i++)group(0,0,0,i*PI/4,()=>rod(0,-.04,d*.21,0,.531,d*.5,.012,0x46474a))
  },H+.39)
}
export function microphone(x,y,z,dir){
  tube(x,y+.022,z,.09,.037,black)
  for(const i of [-1,1]){
    const a=z+i*.012
    rod(x,y,a,x-.225*dir,y+.41,a,.014);rod(x-.225*dir,y+.41,a,x+.165*dir,y+.523,a,.014)
  }
  ball(x-.225*dir,y+.41,z,.063,.063,.055,black);rod(x+.165*dir,y+.523,z,x+.195*dir,y+.432,z,.022)
  group(x+.2*dir,y+.4,z,0,()=>{
    tube(0,0,0,.069,.14,dark);tube(0,-.062,0,.078,.087,black);ball(0,-.102,0,.078,.045,.078,black)
  },0,dir*.76)
}
export function plant(x,z,s=1,y=0){
  if(!y)furniture(x,z,.37*s,.37*s)
  tube(x,y+.174*s,z,.392*s,.346*s,white);tube(x,y+.346*s,z,.354*s,.019*s,0x322623)
  for(let j=0;j<21;j++)group(x,y+.32*s,z,j*2.4,()=>{
    const h=(.36+.046*j)*s,r=(.42-.012*j)*s
    rod(0,0,0,0,h,r,.011*s,0x345731)
    group(0,h,r,0,()=>ball(0,0,0,.155*s,.44*s,.039*s,[0x305b31,0x477a36,0x1f562e,0x658943][j%4]),1.4-j*.054)
  })
}
