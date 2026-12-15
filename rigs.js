import {PI,H,black,dark,white,red,steel,oak,colors,box,soft,ball,tube,rod,ring,plane,shadow,group,moving,furniture,solid,action,viewpoint} from './model.js'
import {desk,phone,lens,lightStand,display,sofa} from './gear.js'
export const updates=[]

const rubber=0x101116,graphite=0x27292e,chrome=0xb6bbc2,blue=0x1c74ab,green=0x37c59a
const sides=[-1,1]

function cable(points,d=.009,c=rubber){
  for(let i=1;i<points.length;i++)rod(...points[i-1],...points[i],d,c)
}
function slack(a,b,sag,d,c){
  const points=[]
  for(let i=0;i<=10;i++){
    const t=i/10,p=a.map((x,k)=>x+t*(b[k]-x))
    p[1]-=4*t*(1-t)*sag;points.push(p)
  }
  cable(points,d,c)
}
function coil(x,y,z,d,c){
  for(let i=0;i<4;i++)ring(x+.012*Math.sin(i*2),y-.013*i,z+.009*i,d+.008*i,c)
  box(x,y+d*.45,z+.012,.045,.048,.068,black)
}
function stand(x,z,h){
  furniture(x,z,.39,.39)
  tube(x,h*.27,z,.038,h*.54,chrome,'metal');tube(x,h*.76,z,.025,h*.48,chrome,'metal')
  for(const y of [.25,h*.52,h-.09]){
    tube(x,y,z,.059,.066,dark);rod(x,y,z,x+.074,y,z,.015,chrome,'metal');box(x+.074,y,z,.02,.058,.018,black)
  }
  for(let i=0;i<3;i++)group(x,0,z,2*PI*i/3,()=>{
    rod(0,.24,0,0,.035,.39,.028,chrome,'metal');tube(0,.031,.39,.045,.061,black)
    rod(0,.112,0,0,.11,.25,.013,chrome,'metal');shadow(0,.39,.16,.16)
  })
}

// The TV and flip-out monitor show the same feed as the plate on the desk.
function preview(w,backdrops){
  const h=w*.5625
  box(0,0,0,w,h,w*.036,black);box(0,0,.02*w,w*.99,h*.88,.003*w,0xe6dfea,'glow')
  backdrops.push(moving(0,0,.023*w,()=>box(0,0,0,w*.99,h*.88,.002*w,0x8f1326,'glow')))
  group(-.403*w,.175*w,.026*w,0,()=>{
    box(0,0,0,w*.135,w*.081,.003*w,red,'glow');box(.014*w,0,.003*w,.031*w,.073*w,.002*w,oak)
  },0,.54)
  group(.025*w,-.01*w,.028*w,0,()=>{
    soft(0,0,0,.093*w,.18*w,.01*w,0xe22043,'glow');soft(0,.056*w,.007*w,.083*w,.022*w,.009*w,black)
    box(0,.008*w,.014*w,.039*w,.002*w,.001*w,white,'glow');box(0,.008*w,.014*w,.002*w,.039*w,.001*w,white,'glow')
  },0,.28)
  for(let i=0;i<9;i++)for(const s of sides)box((i-4)*.112*w,s*.265*w,.02*w,w*.052,.008*w,.003*w,i===3?0xeed638:white,'glow')
}
function pixel(x,y,z){
  group(x,y,z,.28,()=>{
    shadow(0,0,.128,.209,.001);soft(0,.006,0,.079,.012,.161,0x99162f,'metal');soft(0,.012,0,.078,.005,.16,0xe32344)
    soft(0,.016,-.049,.072,.009,.022,0xab1b31,'metal');soft(-.007,.021,-.049,.053,.003,.018,rubber)
    for(const a of [-.024,-.007,.01]){
      tube(a,.023,-.049,.013,.002,0x465363,'metal');tube(a,.024,-.049,.009,.002,0x131632)
      tube(a-.002,.0251,-.051,.002,.0005,0x8d9fb9,'glow')
    }
    tube(.027,.021,-.049,.009,.002,0xffedcc);box(.04,.007,-.024,.002,.004,.022,0xca183b)
    group(0,.0146,.01,0,()=>ring(0,0,0,.012,0xf76d77),-H);box(.004,.0147,.01,.006,.0003,.001,0xf76d77)
  })
}
function overheadTable(backdrops){
  desk(3.05,2.911,2.78,1.158,oak,.91)
  box(3.05,.82,2.99,2.12,.026,1.06,oak,'wood');box(3.05,.73,2.97,1.93,.156,.83,black)
  const cloth=0x213539
  box(3.05,.917,2.911,2.13,.014,1.157,cloth,'fabric');box(3.05,.865,3.492,2.14,.123,.024,cloth,'fabric')
  for(let i=0;i<15;i++)box(2.06+i*.143,.853,3.501,.144,.093+.023*Math.sin(i*3.7),.012+.013*Math.sin(i)**2,cloth)
  box(3.05,.929,2.96,1.22,.01,.914,chrome,'metal');box(3.05,.936,2.96,1.22,.005,.914,0xf5eff0)
  backdrops.push(moving(3.05,.939,2.96,()=>box(0,0,0,1.22,.001,.914,0xa4142b)))
  pixel(3.052,.94,2.969)
  group(2.717,.941,2.693,.51,()=>{
    box(0,0,0,.46,.004,.29,red);box(-.05,.051,0,.147,.1,.045,0x935635,'wood')
    for(let i=0;i<4;i++)tube(-.098+.031*i,.113,0,.019,.047,i%2?black:oak)
    rod(.06,.015,.056,.173,.015,.056,.025,oak,'wood');rod(.165,.015,.056,.182,.015,.056,.026,dark)
  })
  tube(3.549,.98,2.62,.07,.082,black);tube(3.549,1.022,2.62,.065,.004,dark)
  for(let i=0;i<4;i++)group(2.15+i*.047,.927,3.18+.036*Math.cos(i*2),i*.83,()=>{
    box(0,0,0,.044,.005,.035,black);box(0,.003,0,.036,.001,.021,i===1?red:white)
  })
  soft(1.826,.935,3.15,.201,.048,.083,blue);box(1.826,.961,3.15,.15,.005,.079,black)
  lens(1.826,.91,2.721,.91)
  // Shotgun microphone on a ball-jointed tabletop tripod next to the power strip.
  group(3.969,.927,2.87,0,()=>{
    for(let i=0;i<3;i++)group(0,0,0,i*2*PI/3,()=>{
      rod(0,.343,0,0,.021,.186,.028);for(let j=0;j<10;j++)ball(0,.021+.034*j,.186-.019*j,.042,.04,.042,j===0?steel:graphite)
    })
    rod(-.297,.194,0,.093,.438,0,.055,black);rod(-.299,.193,0,-.078,.332,0,.068,graphite)
    slack([.087,.44,0],[.306,.055,.29],-.142)
  })
  box(4.22,.938,3.239,.382,.054,.13,black)
  for(let i=0;i<4;i++){
    const x=4.084+i*.087
    soft(x,.998,3.233,.061,.076,.082,i===0?white:dark)
    slack([x,1.032,3.23],[4.444,.85-.039*i,3.03+.067*i],-.118)
  }
  cable([[4.444,.85,3.03],[4.457,.32,3.08],[4.52,.012,3.14],[4.62,.012,3.42],[5.28,.012,3.633],[5.51,.012,3.49],[5.33,.012,2.97]])
  action(3.19,1.01,3.038,'Swap backdrop',()=>{
    for(const node of backdrops)node.visible=!node.visible
    return backdrops[0].visible?'Red surface':'White surface'
  })
}

function scrim(){
  solid(3.05,2.166,2.84,.13);solid(1.636,2.82,.046,1.31)
  box(3.05,1.57,2.16,2.84,2.18,.08,graphite);box(3.05,1.58,2.207,2.806,2.125,.02,0xfffbff,'glow')
  plane(3.05,1.61,2.229,3.69,2.65,0xa9a9b5,'halo')
  stand(3.05,1.421,1.485)
  box(3.05,1.716,1.421,.831,.437,.171,black);box(3.05,1.716,1.512,.761,.371,.014,white,'glow')
  for(const s of sides){
    box(3.05+s*.429,1.592,1.421,.035,.352,.055,blue);box(3.05+s*.217,1.43,1.421,.448,.039,.055,graphite)
  }
  for(let i=0;i<20;i++)box(2.713+i*.035,1.716,1.328,.016,.354,.022,graphite)
  box(3.05,1.681,1.306,.292,.136,.048,black);box(3.01,1.681,1.28,.134,.069,.006,blue,'glow')
  slack([3.162,1.645,1.287],[3.308,.014,1.432],.16,.014)
  for(const x of [1.634,4.466]){
    stand(x,2.12,2.69);rod(x,2.682,2.118,x,2.682,3.487,.027)
    soft(x,.1,2.23,.326,.184,.189,0xd6381c);box(x,.1,2.23,.054,.193,.201,black)
  }
  box(3.05,2.686,2.765,2.857,.018,1.422,graphite);rod(1.6,2.699,3.484,4.53,2.699,3.484,.028)
  for(let i=0;i<12;i++)box(1.629+.023*Math.sin(i*1.7),1.733,2.196+i*.111,.034,.19*Math.cos(i*.32)+1.887,.114,black)
  box(3.05,2.624,2.766,1.468,.087,.922,dark);box(3.05,2.575,2.766,1.44,.012,.898,0xfffaff,'glow')
  for(const y of [.22,.31])rod(1.626,y,2.12,4.477,y,2.12,.022,dark)
  for(const x of [2.198,3.812]){
    soft(x,.097,2.178,.395,.19,.29,black);slack([x,.163,2.174],[x+.51,.77,2.36],.152)
  }
  box(3.05,2.68,3.498,.039,.085,.062,black);tube(3.05,2.623,3.49,.03,.05,chrome,'metal')
}
function jib(backdrops){
  group(4.899,0,2.96,0,()=>{
    furniture(0,0,.81,.83)
    for(let i=0;i<3;i++)group(0,0,0,i*2*PI/3-.32,()=>{
      rod(-.038,.09,.886,.038,.09,.886,.161,rubber);rod(-.041,.09,.886,.041,.09,.886,.103,steel,'metal')
      tube(0,.183,.886,.062,.111,chrome,'metal');shadow(0,.89,.341,.302)
      for(const s of sides)rod(.036*s,.872,.591,.036*s,2.08,0,.042,black,'metal')
      rod(0,.19,.886,0,1.106,.469,.047,graphite,'metal');rod(0,.643,.68,.589,.643,-.34,.019)
      box(0,.882,.576,.14,.073,.098,black)
    })
    for(const x of [-.22,.48]){
      soft(x,.619,.502-.513*x,.316,.237,.09,0xea411f);box(x,.619,.502-.513*x,.059,.246,.104,black)
    }
    for(let j=0;j<6;j++)tube(0,2.031+j*.053,0,j%2?.195:.161,.055,j===2?graphite:black)
    for(const s of sides){
      const z=s*.082
      group(-.515,2.251,z,0,()=>box(0,0,0,2.238,.074,.041,graphite),0,.14)
      rod(-1.632,1.87,z,.595,2.184,z,.024);box(-1.62,1.986,z,.045,.244,.047,black)
      rod(-1.62,1.87,z,-1.49,2.114,z,.032);box(.585,2.298,z,.037,.234,.036,black)
    }
    for(const x of [-1.62,-.86,0,.582])rod(x,2.323+.14*x,-.112,x,2.323+.14*x,.112,.034,steel,'metal')
    soft(.614,2.377,0,.32,.265,.402,black);soft(.698,2.281,.124,.192,.226,.163,0xd3311d)
    cable([[.505,2.39,0],[.593,2.48,0],[.754,2.46,0],[.795,2.255,0]],.029)
  })
  box(2.896,1.949,2.96,.14,.009,.325,graphite);box(3.343,1.949,2.96,.49,.009,.325,graphite)
  for(const s of sides)box(3.032,1.949,2.96+s*.114,.132,.009,.097,graphite)
  box(3.365,2.051,2.96,.278,.032,.223,black)
  tube(3.234,1.969,2.96,.042,.328,black);tube(3.234,2.074,2.96,.155,.096,black);tube(3.234,2.128,2.96,.148,.035,red,'metal')
  rod(3.226,2.189,2.851,3.226,2.189,3.069,.135,black);box(3.153,2.19,2.96,.061,.194,.149,black)
  soft(3.032,2.187,2.96,.204,.187,.18,graphite);box(3.032,2.185,3.054,.193,.171,.009,0x48494d,'metal')
  for(let j=0;j<12;j++)box(3.071,2.147+.007*j,3.061,.062,.004,.005,rubber)
  plane(2.966,2.196,3.062,.058,.052,white,'glow','RED')
  group(3.032,2.108,2.96,0,()=>lens(0,0,0,.822),PI)
  group(2.868,2.191,2.964,-.24,()=>preview(.189,backdrops),0,.62)
  for(let i=0;i<2;i++){
    const z=2.951+.033*i,c=i?blue:rubber
    cable([[3.038,2.27,z],[3.069,2.358,z],[3.146,2.388,z],[3.25,2.352,z]],.009,c)
    slack([3.25,2.352,z],[4.242,2.284,z],.229+i*.055,.009,c)
    slack([4.242,2.284,z],[4.932,2.32,z],.073,.009,c)
    cable([[4.932,2.32,z],[5.023,2.126,z],[5.115,1.543,z],[5.258,.718,z],[5.33,.012,z]],.01,c)
  }
  viewpoint('overhead camera',[3.032,2.138,2.96],[3.032,.953,2.959],27)
}

function reviewDesk(backdrops){
  group(.594,0,4.528,H,()=>{
    furniture(0,0,1.94,.735);box(0,.754,0,1.94,.042,.735,white)
    for(const s of sides){
      for(const t of sides)tube(.892*s,.375,.286*t,.048,.75,red)
      rod(.564*s,.789,-.041,.499*s,.866,-.241,.026,red)
    }
    group(0,1.27,-.232,0,()=>preview(1.478,backdrops))
    box(-.62,.781,.205,.426,.009,.229,red);soft(-.145,.792,.194,.051,.026,.198,black)
    soft(.234,.782,.157,.35,.013,.206,steel,'metal');lens(.626,.776,.154,.81)
    group(-.341,.786,-.026,0,()=>coil(0,0,0,.141,black),H)
    box(.798,.856,.048,.206,.16,.19,black,'metal','shade');tube(.798,.941,.048,.197,.012,chrome,'metal')
    for(let i=0;i<4;i++)box(-.809,.094+.094*i,.025,.205,.088,.343,i%2?white:graphite)
    for(const s of sides)for(const t of sides)rod(.212*s,.014,.833+t*.207,.134*s,.419,.833+t*.121,.036,oak,'wood')
    furniture(0,.833,.48,.494);soft(0,.461,.833,.495,.116,.476,graphite)
    soft(0,.558,1.041,.516,.228,.098,graphite);soft(0,.56,1.091,.468,.201,.03,0x936542,'wood')
  })
}
function shelving(w,d,levels){
  const h=levels[levels.length-1]
  furniture(0,0,w,d)
  for(const s of sides)for(const t of sides){
    const x=s*(w/2-.024),z=t*(d/2-.019)
    box(x,h*.5,z,.048,h+.024,.038,black)
    if(t>0)for(let i=.071;i<h;i+=.066)box(x,i,z+.02,.012,.028,.003,0x535457)
  }
  for(const y of levels){
    box(0,y-.042,0,w,.067,d,black);box(0,y-.008,0,w-.021,.016,d-.023,oak,'wood')
  }
}
function backingRack(){
  const finishes=[0x12151c,0x373338,0x201e23,0x423832,0xe7e6e2,0xd1d2cd,white,0xbdbdc1,0x94989c,0x413a32,oak,0xf2bf16,0xffd822,
    0x772b9e,0x442a5a,0xda7989,0xf84924,0xb81e23,0x1d202c,0x1d4498,0x19bab1,0x81d4ae,0x128446,0x242427,0x18191e,0x8e0b22]
  group(5.417,0,6.085,-H,()=>{
    for(const s of sides)group(s*.845,0,0,0,()=>shelving(1.664,.86,[1.396,1.936,2.055]))
    for(let i=0;i<finishes.length;i++){
      const c=finishes[i],x=(i%13-6)*.117+(i<13?-.845:.845)
      box(x,.688,0,.014,1.22,.914,steel,'metal');box(x,.688,0,.016,1.219,.912,c,i===10?'wood':'paint')
      box(x,1.303,0,.064,.061,.31,oak);box(x,1.349,.436,.108,.042,.015,c)
      if(i===1||i===2||i===6)for(let j=0;j<6;j++){
        const y=.11+j*.164,k=i===6?0xbbb9bd:0xaaa5a9
        cable([[-.008,y,-.447],[-.008,y+.14,-.17],[-.008,y+.119,-.066],[-.008,y+.218,.22],[-.008,y+.309,.457]],.004,k)
      }
    }
    for(const x of [-1.247,-.533,.829,1.391]){
      box(x,1.459,-.048,.482,.126,.627,0x686c70);box(x,1.463,.269,.207,.064,.009,0x11904d)
      for(let i=-1;i<=1;i++)soft(x+i*.133,1.566,.108,.13,.085,.204,i===0?black:white)
    }
    for(let j=0;j<3;j++){
      const x=-.191+j*.268
      soft(x,1.471,.304,.181,.15,.121,[steel,black,0xa6cfdb][j]);box(x+.035,1.556,.312,.064,.039,.091,dark)
      rod(x,1.464,.357,x,1.464,.401,.11,black);rod(x,1.464,.399,x,1.464,.41,.077,0x27344d,'metal')
    }
    for(let j=0;j<6;j++){
      const x=-1.38+.527*j
      soft(x,1.958,.26,.414,.044,.252,j%2?graphite:black)
      for(let k=0;k<2+j%3;k++)box(x,2.074+k*.042,.19,.31+.046*k,.039,.287,colors[(j+k)%9])
    }
    tube(-1.191,2.226,-.079,.112,.342,0x92324b);box(-1.191,2.231,-.022,.009,.245,.008,white);box(-1.191,2.299,-.022,.081,.01,.008,white)
    tube(-1.461,2.148,.025,.127,.186,green);coil(0,1.862,.465,.419,rubber)
    for(let i=0;i<4;i++)rod(1.764,1.96,.392-.22*i,1.764,.084,.435-.22*i,.119,[oak,blue,dark,white][i])
    solid(1.764,0,.13,.944)
  })
}
function propRack(){
  group(.519,0,6.887,H,()=>{
    shelving(2.204,.693,[.21,.786,1.371,2.079])
    for(const s of sides)for(const y of [.21,.786,1.371,2.079])for(let i=0;i<2;i++){
      const x=s*(.262+i*.513)
      box(x,y-.042,.35,.128,.036,.006,y===1.371?0xe3ff52:0x10b77d)
      for(let j=0;j<3;j++)box(x-.024+j*.025,y-.045,.354,.018,.006,.002,dark)
    }
    for(let j=0;j<21;j++){
      const x=-.992+j*.043,h=.286+.126*Math.cos(j*.59)**2
      box(x,.786+h/2,-.052,.04,h,.29,[0x233752,white,red,black,0x233629,0xdaad38,0x625789][j%7])
      for(let k=0;k<3;k++)box(x,.786+h-.045-k*.014,.095,.028,.006,.004,j%7===1?dark:white)
    }
    for(let i=0;i<3;i++)for(let j=0;j<12-i*3;j++)group(.116+.276*i,.8+j*.031,-.077,Math.sin(i+j)*.115,()=>{
      box(0,0,0,.223,.025,.266,white);box(0,-.012,0,.227,.006,.27,j%4?black:red)
    })
    box(-.448,.817,.221,.871,.062,.191,graphite);box(.742,.832,.214,.632,.092,.213,steel)
    for(let i=0;i<12;i++)ball(-.832+i*.071,.859,.232,.062,.053,.071,colors[i%9])
    for(let i=0;i<4;i++)group(.52+i*.144,.952+.043*(i%2),.227,.29-i*.19,()=>{
      box(0,0,0,.127,.127,.127,rubber)
      for(let j=0;j<9;j++){
        const a=(j%3-1)*.041,b=(Math.floor(j/3)-1)*.041
        box(a,b,.064,.036,.036,.003,colors[(i*3+j*5)%8]);box(a,.064,b,.036,.003,.036,colors[(i+j)%8])
      }
    },.09,i>.99?i*.3:0)
    for(let i=0;i<12;i++){
      const x=-.943+.17*i,h=.093+.188*Math.sin(i*.647)**2
      if(i%3)tube(x,1.371+h/2,.08,.121,h,[oak,white,0x8d553a,green][i%4])
      else ball(x,1.45,.111,.156,.156,.156,colors[i%9])
      if(i%2)soft(x,2.191,-.07,.22,.22,.266,colors[i%9])
      box(x,.31,-.031,.163,.199,.41,i%2?black:dark);box(x,.339,.177,.083,.042,.005,white)
    }
    for(let i=0;i<3;i++)coil(-1.063,1.826,.401+i*.019,.221+i*.067,i===1?0xff4c26:red)
    rod(1.131,.046,.19,.973,2.469,-.145,.166,0x3cc18b);rod(1.001,2.109,-.098,.999,2.145,-.103,.171,0xc5fa3e)
  })
}

export function topDown(){
  const backdrops=[]
  scrim();overheadTable(backdrops);jib(backdrops);reviewDesk(backdrops)
  for(const mat of backdrops)mat.visible=false
  backingRack();propRack()
}

function nameplate(x,y,z,w,angle=0){
  const letters={C:57,O:63,L:56,S:109,U:62}
  const strokes=[[0,4,3,0],[1.5,2,0,4],[1.5,-2,0,4],[0,-4,3,0],[-1.5,-2,0,4],[-1.5,2,0,4],[0,0,3,0]]
  group(x,y,z,0,()=>{
    const u=w/48
    for(let i=0;i<8;i++)strokes.forEach(([a,b,h,v],j)=>{
      if(letters['COLOSSUS'[i]]&(1<<j))box((i*6-21+a)*u,b*u,0,(h+1.25)*u,(v+1.25)*u,.002,0x268659,'glow')
    })
  },0,angle)
}
function ballast(){
  furniture(2.23,3.132,2.019,1.545)
  group(2.23,0,3.132,0,()=>{
    box(0,.212,0,1.973,.097,1.534,graphite);box(0,.49,0,.67,.49,.656,black)
    for(const s of sides){
      group(0,.484,s*.329,s===1?0:PI,()=>{
        for(const t of sides){
          box(t*.138,0,0,.031,.251,.005,rubber);box(t*.138,-.122,0,.081,.026,.005,rubber)
          group(t*.069,.062,0,0,()=>box(0,0,0,.032,.177,.005,rubber),0,t*-.88)
        }
      })
      for(const t of sides){
        const x=s*.51,z=t*.708
        tube(x,.028,z,.141,.049,steel,'metal');tube(x,.21,z,.048,.38,chrome,'metal')
        for(const y of [.161,.279,.392])tube(x,y,z,.081,.036,chrome,'metal')
        tube(x,.32,z,.057,.037,0xfecb28);rod(x-.08,.417,z,x+.08,.417,z,.023,chrome,'metal')
        tube(.87*s,.114,.667*t,.071,.171,dark);tube(.87*s,.033,.667*t,.116,.045,steel,'metal')
        tube(.272*s,.766,.267*t,.058,.047,chrome,'metal')
      }
      for(let j=-1;j<=1;j++){
        const x=.81*s,z=.501*j
        for(let i=0;i<8;i++)box(x,.279+i*.034,z,.374,.03,.474,i%2?black:0x222328)
        for(const t of sides){
          box(x,.519,z+t*.19,.148,.011,.046,rubber);box(x,.528,z+t*.224,.17,.011,.009,dark)
          tube(x,.532,z+t*.087,.026,.059,chrome,'metal');rod(x-.033,.566,z+t*.087,x+.033,.566,z+t*.087,.013,chrome,'metal')
        }
      }
    }
    for(let j=0;j<4;j++)tube(0,.765+.057*j,0,[.692,.541,.462,.53][j],.061,j===1?dark:graphite,'metal')
    group(-.804,.555,.008,0,()=>coil(0,0,0,.238,blue),H)
    box(.353,.569,.235,.082,.121,.118,rubber);box(.401,.57,.234,.022,.072,.072,blue)
    cable([[.419,.57,.231],[.51,.49,.232],[.503,.372,.396],[.42,.263,.59],[.313,.265,.775],[.31,.078,.879],[.22,.019,.912],[-.655,.019,1.012],[-1.17,.019,1.41],[-1.38,.019,1.46]],.035)
  })
}
function pivot(x,y,d,width){
  rod(x,y,-width/2,x,y,width/2,d,graphite)
  for(const s of sides){
    const z=s*width/2
    rod(x,y,z,x,y,z+s*.032,d*.88,black);rod(x,y,z+s*.032,x,y,z+s*.04,d*.62,dark,'metal')
    for(let j=0;j<8;j++){
      const a=x+d*.367*Math.cos(j*PI/4),b=y+d*.367*Math.sin(j*PI/4)
      rod(a,b,z+.031*s,a,b,z+.039*s,.014,steel,'metal')
    }
  }
}
function colossus(){
  tube(0,.168,0,.413,.263,black);pivot(0,.387,.522,.596)
  soft(-.214,.427,.018,.652,.264,.401,black);box(-.538,.419,.016,.026,.19,.32,graphite)
  group(-.22,.265,.155,-.04,()=>{
    box(0,0,0,.219,.187,.222,graphite);box(0,0,.113,.138,.058,.007,0xf4c434)
    for(let i=0;i<3;i++)slack([-.062,.018,.121],[.061,.037,.115+i*.016],.093+i*.01,.008,i===2?0xcbb82b:rubber)
  },0,.22)
  // Short overhang behind the elbow, a curved upper arm and a forked wrist.
  rod(.019,.39,0,.161,.959,0,.39,black);rod(.161,.949,0,-.125,2.009,0,.34,black)
  group(.03,1.433,0,0,()=>{
    soft(0,0,0,.29,1.225,.34,black);nameplate(-.061,.057,.172,.465,H)
    for(let i=0;i<4;i++)group(.071,-.375+.139*i,.172,0,()=>{
      for(const a of [0,H])group(0,0,0,0,()=>box(0,0,0,.016,i===3?.127:.072,.006,green,'glow'),0,a)
    },0,i===3?0:.78)
  },0,.264)
  pivot(-.124,2.004,.326,.321)
  group(.695,1.827,0,0,()=>{
    soft(-.362,0,0,1.593,.338,.315,black);soft(-1.079,0,0,.246,.321,.322,graphite)
    nameplate(-.728,.003,.16,.411)
    for(let j=0;j<5;j++)box(-.378+j*.036,.06,.16,.012,.064,.005,dark)
    for(const [x,b,d,c] of [[.277,.504,.309,graphite],[.504,.565,.315,black],[.565,.934,.272,black],[.934,.986,.268,graphite],[.986,1.181,.219,black]])rod(x,0,0,b,0,0,d,c)
  },0,-.219)
  pivot(1.836,1.572,.254,.347)
  for(const s of sides){
    const z=.176*s
    rod(1.834,1.572,z,1.905,1.334,z,.118,black);rod(1.905,1.334,z,1.905,1.334,0,.119,black)
  }
  tube(1.91,1.264,0,.17,.123,graphite);tube(1.91,1.194,0,.203,.037,black)
  box(1.91,1.151,0,.282,.062,.249,dark,'metal');tube(1.91,1.086,0,.152,.085,black)
  slack([-.134,1.934,-.132],[.107,.421,-.281],.217,.041)
  for(let i=0;i<3;i++)slack([-.094,1.942,.094+.031*i],[1.889,.729,.152+.027*i],.339+i*.014,.021)
}
function cinemaHead(){
  soft(0,0,0,.231,.199,.242,black);box(0,0,-.169,.201,.18,.103,graphite)
  for(const s of sides){
    const x=s*.118
    for(const y of [-.112,.112]){
      box(x,y,0,.032,.034,.317,graphite)
      for(let j=0;j<12;j++)rod(x,y,-.137+j*.025,x+s*.018,y,-.137+j*.025,.014,rubber)
    }
    rod(x,-.143,-.211,x,-.143,.314,.014,chrome,'metal');rod(x,-.133,.237,x,-.034,.237,.026,black)
    tube(x,-.122,.237,.028,.016,blue);rod(x,-.113,-.093,x,.119,.079,.031,graphite)
    for(let j=0;j<5;j++)box(x,.039,-.094+j*.014,.009,.091,.007,rubber)
    rod(x,-.041,.065,x+s*.014,-.041,.065,.031,red,'metal')
    slack([x,.057,.082],[x+s*.033,.061,-.152],.145,.007)
  }
  for(let i=0;i<9;i++){
    const z=.12+.028*i,d=[.12,.14,.158,.154,.142,.157,.162,.159,.171][i]
    rod(0,0,z,0,0,z+.028,d,i===0?steel:i%2?black:0x202126)
    if(i===2||i===6)for(let j=0;j<22;j++)group(0,0,z,0,()=>box(0,d*.5,.01,.003,.002,.016,j%5?steel:white),0,j*PI/11)
  }
  rod(0,0,.372,0,0,.38,.151,rubber);rod(0,0,.38,0,0,.384,.12,0x233448,'metal')
  ball(0,0,.385,.085,.085,.008,0x192342,'metal');ring(0,0,.381,.154,dark)
  box(.061,.113,-.19,.219,.124,.067,black);box(.111,.094,-.227,.069,.023,.005,blue,'glow')
  for(let j=0;j<6;j++)rod(.15-j*.03,.136,-.22,.15-j*.03,.136,-.232,.014,steel,'metal')
  coil(0,.161,-.247,.158,black);box(0,.159,-.243,.02,.097,.069,green)
  rod(-.105,.06,.084,-.236,.084,.114,.019);rod(-.236,.084,.114,-.236,.125,.114,.024);tube(-.236,.133,.114,.064,.037,graphite)
}
function armMove(){
  let head,gimbal
  const arm=moving(2.23,.883,3.132,()=>{
    colossus()
    gimbal=moving(1.91,.658,0,()=>{
      tube(0,.358,0,.17,.092,graphite);box(0,.301,0,.392,.045,.136,black)
      for(const s of sides){
        box(s*.181,.157,0,.029,.311,.11,black);rod(s*.121,0,0,s*.206,0,0,.118,graphite)
        rod(s*.205,0,0,s*.213,0,0,.076,black);rod(s*.212,0,0,s*.219,0,0,.025,blue,'metal')
      }
      head=moving(0,0,0,cinemaHead)
    })
  })
  solid(4.063,3.132,.537,1.774)
  // Transform the stationary phone into arm coordinates, including the room's depth scale.
  function aim(angle){
    const c=Math.cos(angle),s=Math.sin(angle),ratio=arm.scale.z/arm.scale.x
    const dx=2.658*c+.001*ratio*s-1.91,dz=2.658*s/ratio-.001*c
    arm.rotation.y=angle;gimbal.rotation.y=Math.atan2(dx,dz)
    head.rotation.x=Math.atan2(.781,Math.hypot(dx,dz))
  }
  aim(0)
  let start=null
  const travel=()=>{start=performance.now();return 'Motion control  •  4.2 s'}
  updates.push(t=>{
    if(start===null)return false
    const f=Math.max(0,(t-start)/4200)
    if(f>=1){aim(0);start=null}
    else aim(Math.sin(f*PI*2)*.51*Math.sin(f*PI))
    return true
  })
  action(2.595,2.68,3.37,'Run camera move',travel)
  viewpoint('robot camera',[4.14,1.541,3.132],[4.888,.76,3.131],24,{travel,arm})
}

function controller(x,y,z){
  group(x,y,z,-.31,()=>{
    shadow(0,0,.239,.161,.002);soft(0,.031,0,.152,.047,.067,black)
    for(const s of sides){
      group(.064*s,.028,.018,s*.232,()=>soft(0,0,0,.041,.052,.106,graphite))
      tube(s*.029,.057,.022,.032,.009,rubber);tube(s*.029,.065,.022,.021,.009,dark)
      soft(s*.052,.039,-.037,.041,.023,.017,black)
    }
    for(let i=0;i<4;i++){
      const dx=.012*Math.cos(i*H),dz=.012*Math.sin(i*H)
      tube(.059+dx,.056,-.012+dz,.008,.004,steel);box(-.059+dx,.056,-.012+dz,.009,.005,.009,dark)
    }
    soft(0,.055,-.016,.063,.006,.033,dark);box(0,.058,.002,.05,.002,.002,blue,'glow')
  })
}
function motionControl(){
  for(let j=0;j<3;j++){
    const z=.787+j*1.033
    box(.091,2.098,z,.058,2.452,.991,0x232329,'fabric')
    box(.096,2.091,z-.512,.032,2.523,.037,chrome,'metal')
    box(.071,.383,z+.152,.016,.127,.079,dark)
  }
  group(1.878,0,7.734,PI-.11,()=>{
    desk(0,0,1.738,.834,oak,.86);box(0,.864,.16,1.327,.006,.497,graphite)
    box(.381,.876,-.221,.128,.032,.139,white);rod(.381,.879,-.221,.381,1.055,-.221,.061,white)
    rod(.381,1.05,-.221,.19,1.267,-.224,.056,white);rod(.19,1.267,-.224,0,1.213,-.183,.046,white)
    group(0,1.251,-.15,0,()=>{
      soft(0,0,0,.936,.534,.041,black);box(0,0,.021,.918,.519,.003,0x242933,'glow')
      box(0,.249,.025,.914,.014,.002,white,'glow');box(0,-.243,.025,.914,.024,.002,0xdce1eb,'glow')
      box(-.239,.079,.025,.22,.255,.002,0x797f84,'glow');box(.059,.079,.025,.371,.255,.002,0x0b0b11,'glow')
      for(let i=0;i<8;i++){
        box(-.239,-.03+.0039*i*i,.027,.218,.002,.002,steel,'glow')
        rod(-.337+i*.028,-.046,.027,-.26+i*.011,.202,.027,.002,steel,'glow')
        box(.33,.192-.021*i,.026,i%2?.121:.084,.005,.002,0x757f93,'glow')
      }
      for(const s of sides){
        box(.059+s*.062,.079,.027,.002,.254,.002,0x782539,'glow');box(.059,.079+s*.043,.027,.368,.002,.002,0x782539,'glow')
      }
      box(.059,.079,.028,.019,.002,.002,0xd3c556,'glow');box(.059,.079,.028,.002,.019,.002,0xd3c556,'glow')
      for(let j=0;j<4;j++){
        const y=-.111-j*.027
        box(-.135,y,.026,.491,.003,.002,[green,blue,0xc85fd9,0x848434][j],'glow')
        for(let k=0;k<6;k++)box(-.359+k*.085,y,.029,.006,.009,.002,steel,'glow')
      }
      for(let i=0;i<30;i++){
        box(-.371+i*.026,-.077,.026,.002,i%4?.008:.015,.002,white,'glow')
        box(-.377+i*.026,-.241,.027,.02,.018,.002,colors[i%9],'glow')
      }
    })
    soft(0,.875,.198,.346,.015,.126,white);ball(-.265,.884,.204,.067,.035,.109,white)
    for(let i=0;i<5;i++)for(let j=0;j<15;j++)box((j-7)*.022,.884,.198+(i-2)*.024,.02,.006,.02,0xdedddf)
    controller(.393,.869,.254)
    soft(-.537,.927,.064,.248,.115,.184,black);box(-.537,.963,.064,.258,.02,.19,dark)
    tube(-.537,.993,.064,.083,.018,0xffbd16);tube(-.537,1.018,.064,.061,.038,red)
    for(const s of sides)box(-.537+s*.087,.987,.064,.02,.007,.116,0xebbc18)
    ball(-.239,.96,-.024,.083,.187,.083,red);tube(-.239,1.084,-.024,.01,.076,chrome,'metal')
    tube(.256,.975,-.032,.077,.21,white);tube(.256,1.084,-.032,.058,.015,steel);tube(.256,1.103,-.032,.018,.025,white)
    tube(.643,.935,.046,.111,.142,black);tube(.643,1.008,.046,.1,.006,0x8e1627)
    for(let i=0;i<4;i++)slack([.07+i*.015,1.164,-.191],[-.407+i*.367,.448,-.425],.391+i*.069)
    furniture(-.236,.865,.46,.444);soft(-.236,.536,.865,.482,.096,.468,black);soft(-.236,.733,1.07,.483,.386,.086,black)
    for(const s of sides)for(const t of sides)rod(-.236+s*.205,.02,.865+t*.19,-.236+s*.16,.497,.865+t*.136,.03,chrome,'metal')
  })
  group(.502,0,7.723,PI,()=>{
    furniture(0,0,.822,.549);box(0,.878,0,.821,1.507,.527,0x878b8d,'metal');box(0,1.65,0,.888,.042,.595,steel)
    box(0,.911,.273,.782,1.37,.032,0x757a7f);box(.33,.936,.303,.052,.188,.044,black)
    box(0,1.476,.294,.276,.069,.005,white);box(.248,.936,.294,.073,.058,.004,0xf6c126)
    for(const s of sides){
      tube(-.386,.846+s*.579,.294,.033,.107,chrome,'metal')
      for(const t of sides)tube(.354*s,.094,.188*t,.061,.179,black)
    }
    coil(.02,1.782,0,.257,rubber)
  })
  group(.59,0,4.506,H,()=>{
    furniture(0,0,.786,.665);box(0,.731,0,.733,1.427,.659,black);box(0,.799,.334,.665,1.19,.021,graphite)
    nameplate(0,1.097,.349,.394);soft(-.151,1.294,.36,.238,.051,.048,rubber)
    for(let j=0;j<13;j++)box(0,.246+j*.019,.346,.571,.011,.005,rubber)
    tube(-.175,1.489,.035,.067,.088,red);box(.245,.659,.351,.061,.123,.006,0xffcc17)
  })
  stand(1.525,4.162,1.442)
  group(1.525,1.29,4.203,.424,()=>{
    box(0,0,0,.517,.314,.074,black);box(0,0,.039,.483,.266,.005,0x182225,'glass')
    for(let i=0;i<9;i++)box(-.22+i*.035,-.141,.039,.012,.008,.004,i===0?green:steel)
    coil(0,-.419,.064,.406,0xe7ba21);coil(-.023,-.37,.124,.291,blue)
    slack([.064,-.19,.09],[.331,-1.26,.116],.264,.011,0xe4ba2b)
  })
}

function productSet(){
  desk(4.888,3.131,1.11,1.183,oak);box(4.888,.752,3.131,.939,.004,1.081,0xf0ebea)
  phone(4.888,.754,3.131,red,-H)
  group(6.647,0,3.131,-H,()=>{
    solid(0,0,2.91,.15);box(0,1.362,0,2.742,2.701,.018,0xcb142f)
    rod(-1.534,2.722,0,1.534,2.722,0,.054);rod(-1.37,2.722,0,1.37,2.722,0,.096,0xbb1028)
    for(const s of sides){
      tube(s*1.475,1.378,0,.028,2.756,black);box(s*1.475,.037,0,.292,.069,.412,black)
      for(let j=0;j<3;j++)tube(s*1.475,.86+j*.686,0,.058,.066,chrome,'metal')
    }
  })
  lightStand(5.93,2.1,-.79,2.163,1.048)
  stand(6.029,4.965,2.223)
  group(6.029,2.223,4.965,-2.57,()=>{
    soft(0,0,-.05,.51,.367,.239,graphite);box(0,0,.135,1.295,1.088,.25,black)
    box(0,0,.263,1.255,1.047,.014,0xfffefa,'glow');box(0,0,-.179,.46,.297,.034,black)
    for(let j=0;j<17;j++)box(-.195+j*.024,0,-.2,.009,.227,.012,dark)
    for(const s of sides){
      rod(.242*s,-.021,-.162,.628*s,-.494,.021,.014,dark);rod(.242*s,.051,-.162,.628*s,.494,.021,.014,dark)
    }
  },.558)
  slack([6.128,2.307,5.126],[6.151,.023,5.217],.269,.014)
  for(let i=0;i<4;i++)group(6.608-.076*i,0,6.403,-H,()=>{
    box(0,1.011,0,1.287,1.993,.038,black);box(0,1.011,.021,1.24,1.941,.006,i%2?white:graphite)
  },-.078)
  furniture(6.417,6.403,.573,1.303)
  stand(1.073,2.248,2.253);group(1.073,2.171,2.248,.775,()=>box(0,0,0,.543,.324,.012,white),.517)
}
function lounge(){
  box(2.38,.008,1.302,3.176,.012,1.995,0xcac6be,'flooring')
  sofa(2.38,.855,0,0xf2f0e9)
  for(const s of sides)group(2.38+s*.721,.688,.783,-s*.18,()=>soft(0,0,0,.467,.464,.175,0x2947b1),-.19,s*.133)
  box(2.38,.902,.511,.472,.094,.234,0xffe052);box(2.38,.721,.632,.472,.399,.031,0xffe052)
  box(2.38,.505,.894,.472,.022,.563,0xffe052);box(2.38,.467,1.178,.472,.105,.025,0xffe052)
  furniture(2.38,1.806,1.33,.569)
  for(const y of [.169,.349])box(2.38,y,1.806,1.33,.038,.569,oak,'wood')
  for(const s of sides){
    box(2.38+s*.646,.26,1.806,.038,.182,.569,oak,'wood')
    for(const t of sides)tube(2.38+s*.584,.088,1.806+t*.209,.022,.153,0xcfaf76,'metal')
  }
  tube(3.887,.823,.554,.031,1.646,black);tube(3.887,.036,.554,.333,.068,black);tube(3.887,1.607,.554,.459,.309,0xfff0d2,'glow')
  group(4.928,0,.807,-.22,()=>{
    furniture(0,0,1.267,.591);box(0,.735,0,1.267,.03,.591,white)
    for(const s of sides)for(const t of sides)rod(.496*s,.014,t*.274,.496*s,.721,t*.114,.041,oak,'wood')
    display(0,.75,-.127,.662,'edit');ring(0,1.066,-.152,.17,0xe1ff96,'glow')
    box(.04,.764,.165,.372,.022,.137,black);box(-.445,.762,.118,.117,.024,.09,0xffdc35)
  })
}
export function robot(){
  ballast();armMove();motionControl();lounge();productSet()
}
