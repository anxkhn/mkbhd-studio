import {BufferAttribute,BufferGeometry} from 'three'
import {PI,H,black,dark,white,steel,red,geometry,box,soft,ball,tube,ring,rod,plane,print,shadow,group,solid,furniture,viewpoint,moving,action} from './model.js'
import {desk,display,cameraRig} from './gear.js'
import {rooms} from './layout.js'

const levels=[27,40,96,40,27,40,96,159,141]
const lanternRibs=[[.055,-.307],[.26,-.271],[.431,-.188],[.511,-.086],[.532,.025],[.492,.13],[.393,.218],[.314,.254]]

// The left half of the white waveform crosses over the red ribbon, the right under it.
export function waveArt(g){
  const bg=g.createLinearGradient(0,0,0,512)
  bg.addColorStop(0,'#555459');bg.addColorStop(1,'#424145')
  g.fillStyle=bg;g.fillRect(0,0,1024,512)
  const bars=side=>{
    g.fillStyle='#f7f5f4'
    for(let i=0;i<15;i++){
      const h=levels[i]??138,y=248+(i<9?0:side*(66-(i-9)*12))
      g.fillRect(497+side*(406-28*i),y-h/2,14,h)
    }
  }
  bars(1)
  for(const d of [0,8]){
    g.fillStyle=d?'#b43e48':'#d84b55'
    g.beginPath();g.moveTo(341+d,246+d*.65);g.lineTo(665-d,106+d*1.5)
    g.lineTo(665-d,250-d*.65);g.lineTo(341+d,390-d*1.5);g.closePath();g.fill()
  }
  bars(-1)
}

// Counterclockwise profiles, back to front. The inset last profile gives a sewn bevel.
function profile(points,layers){
  const verts=[],mesh=new BufferGeometry()
  const loops=layers.map(([s,z,offset=0])=>points.map(([x,y])=>[s*x+offset,s*y+offset,z]))
  for(let j=1;j<loops.length;j++){
    const a=loops[j-1],b=loops[j]
    for(let i=0;i<a.length;i++){
      const k=(i+1)%a.length
      verts.push(...a[i],...a[k],...b[k],...a[i],...b[k],...b[i])
    }
  }
  const back=loops[0],front=loops.at(-1)
  for(let i=1;i<points.length-1;i++)verts.push(...front[0],...front[i],...front[i+1],...back[0],...back[i+1],...back[i])
  mesh.setAttribute('position',new BufferAttribute(new Float32Array(verts),3));mesh.computeVertexNormals()
  return mesh
}

function shapes(){
  geometry.waveTile=profile([[-.5,-.5],[.5,-.5],[-.5,.5]],[[1,-.5],[1,.23],[.94,.5,-.012]])
  geometry.waveTable=profile([[0,0],[-1.78,-1.78],[-.86,-1.78],[0,-.92],[.86,-1.78],[1.78,-1.78]],[[1,-.5],[1,.5]])
  geometry.waveBack=profile([[-.33,-.5],[.33,-.5],[.39,-.43],[.41,-.12],[.49,.19],[.5,.34],[.46,.43],[.38,.48],[.22,.5],[-.22,.5],[-.38,.48],[-.46,.43],[-.5,.34],[-.49,.19],[-.41,-.12],[-.39,-.43]],[[.95,-.5],[1,-.25],[1,.25],[.95,.5]])
  const cloth=[]
  for(const side of [1,-1])for(let i=0;i<=24;i++){
    const t=i*PI/24
    cloth.push([side*.5*Math.cos(t),side*(.194+.306*Math.sin(t))])
  }
  geometry.waveSilk=profile(cloth,[[1,-.5],[1,.5]])
  const shade=Array.from({length:12},(_,i)=>[Math.cos(i*PI/6),Math.sin(i*PI/6)])
  geometry.waveLantern=profile(shade,lanternRibs)
}

function cable(points,c=black,d=.008){
  for(let i=1;i<points.length;i++)rod(...points[i-1],...points[i],d,c)
}

function tile(x,y,z,w,angle,c,depth=.052,h=w){
  group(x,y,z,0,()=>box(0,0,0,w,h,depth,c,'fabric','waveTile'),0,angle)
}

function treatment(){
  // Upper and lower halves of each square, read across the set from the hosts' left.
  const rows=[
    'rk km sg kg bk/ ms/ kg km/ gs/ bs/ kk/ gm/',
    'sk ss sk/ kg/ gk/ rm rk/ ks kg gm/ sr/ ss/',
    'ss rs gr . . . . . . ks/ mg/ gr/',
    'sk gr/ sg/ . . . . . . sk sr/ rs/',
    'gk ss ks . . . . . . sr/ rs/ sk/',
    'sg kg sk . . . . . . ss gm/ mg/',
    'rg kr sg/ gs/ ss ks sk/ sg/ gs mg sk gs/',
    'ks kg gm sm gs/ mg sg ss/ sm/ mg/ gm/ sk/'
  ]
  const color={b:0x28282c,k:0x414146,m:0x66656c,g:0x929299,s:0xbabac0,r:0xec1436}
  const aspect=rooms[13].sx??1,mid=1.6
  box(2.47,mid,1.523,3.848,2.568*aspect,.025,0x4b4a4e,'fabric')
  rows.forEach((row,j)=>row.split(' ').forEach((cell,i)=>{
    if(cell==='.')return
    const x=2.47+(i-5.5)*.32,y=mid+(3.5-j)*.32*aspect,a=cell[2]?-H:PI
    for(let n=0;n<2;n++){
      const depth=.047+((i*3+j*5+n*2)%7)*.002
      const w=.318,h=w*aspect
      tile(x,y,1.536+depth/2,cell[2]?h:w,a+n*PI,color[cell[n]],depth,cell[2]?w:h)
    }
  }))
  box(2.47,mid,1.55,1.923,1.283*aspect,.039,white)
  box(2.47,mid,1.614,1.876,1.085*aspect,.081,0x363539,'fabric')
  print(2.47,mid,1.655,1.871,1.08*aspect,'wave')
  for(const x of [.43,4.43])box(x,1.68,1.567,.016,2.39,.026,white,'glow')
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
    const h=.065+i*.058
    box(1.455+j*2.04,h,1.635-i*.012,1.99,.055,.19-i*.018,0x252428,'fabric')
    box(1.455+j*2.04,h+.017,1.735-i*.021,1.99,.018,.014,black,'fabric')
  }
  for(const x of [.67,1.85,3.46,4.08]){
    box(x,.389,1.529,.078,.115,.024,black)
    for(const y of [.369,.41])box(x,y,1.544,.026,.015,.008,steel)
  }
}

function seat(x,z,angle){
  group(x,0,z,angle,()=>{
    furniture(0,0,.5,.52);tube(0,.27,0,.068,.386,dark,'metal')
    for(let i=0;i<5;i++)group(0,0,0,i*PI*.4,()=>{
      rod(0,.148,0,0,.079,.316,.04,dark);rod(-.032,.048,.316,.032,.048,.316,.08,black)
    })
    soft(0,.445,0,.48,.054,.45,black);soft(0,.475,0,.5,.064,.47,0x3f3e43,'fabric')
    group(0,.778,.226,0,()=>{
      box(0,0,0,.533,.588,.033,0x303035,'paint','waveBack')
      box(0,0,0,.505,.557,.038,0x555459,'fabric','waveBack')
      for(let i=-12;i<=12;i++)box(i*.016,0,-.0195,.002,.504,.001,0x39383e)
      soft(0,-.137,.024,.092,.262,.053,black)
      for(const s of [-1,1]){
        rod(0,-.18,.04,s*.205,.028,.021,.032,dark)
        rod(0,-.16,-.019,s*.198,.025,-.019,.022,0x404045,'fabric')
      }
    },.17)
    for(const s of [-1,1]){
      rod(s*.18,.416,.152,s*.281,.665,.094,.038,dark)
      soft(s*.281,.674,.05,.082,.044,.239,black)
    }
  })
}

function capsule(x,y,z,tilt){
  group(x,y,z,0,()=>{
    tube(0,-.026,0,.061,.116,black);tube(0,.022,0,.065,.01,red)
    tube(0,.04,0,.067,.021,dark);tube(0,.082,0,.074,.071,0x232226,'fabric')
    ball(0,.116,0,.074,.028,.074,0x232226,'fabric')
    tube(0,-.086,0,.053,.008,dark);tube(0,-.106,0,.019,.035,black,'metal')
    for(let i=0;i<3;i++)tube(0,-.008-i*.01,0,.063,.003,0x4b4b4f)
    for(const s of [-1,1]){
      rod(s*.039,.004,0,s*.039,-.066,-.05,.011)
      rod(s*.039,-.066,-.05,0,-.066,-.05,.012)
      rod(s*.032,.004,0,s*.046,.004,0,.027,dark,'metal')
    }
  },tilt)
}

function boom(x,z,angle,side){
  group(x,.75,z,angle,()=>{
    tube(0,.019,0,.082,.038,black);tube(0,.077,0,.035,.114,dark)
    const a=side*.091,b=side*.06
    for(const i of [-1,1]){
      const dx=i*.014
      rod(dx,.123,0,a+dx,.322,.218,.022,dark)
      rod(a+dx,.322,.218,b+dx,.385,.47,.018,black)
    }
    for(const [u,y,v] of [[0,.123,0],[a,.322,.218],[b,.385,.47]]){
      rod(u-.036,y,v,u+.036,y,v,.047,black);rod(u-.037,y,v,u+.037,y,v,.023,0x46464a,'metal')
    }
    rod(b,.385,.47,b,.325,.503,.019,dark);capsule(b,.374,.582,.51)
    cable([[0,.016,0],[a+.037,.304,.192],[b+.02,.37,.434],[b,.24,.47],[b,.264,.526]])
    shadow(0,.255,.22,.72,.002)
  })
}

function cans(x,z,angle){
  group(x,.75,z,angle,()=>{
    shadow(0,0,.315,.27,.004)
    group(0,.026,0,0,()=>{
      ring(0,0,0,.185,black);ring(0,0,0,.174,dark)
      for(const s of [-1,1]){
        tube(s*.068,-.052,0,.012,.045,steel)
        rod(s*.068,-.062,-.024,s*.068,-.062,.029,.095,black)
        ring(s*.068,-.062,.028,.079,0x737277);ring(s*.068,-.062,.033,.065,black)
      }
    },-H)
    cable([[-.072,.019,.086],[-.112,.008,.132],[-.213,.008,.15],[-.25,.009,.121],[-.244,.01,.016]],black,.004)
  })
}

function hostDesk(){
  group(2.47,.738,2.36,0,()=>box(0,0,0,1,1,.024,white,'paint','waveTable'),-H)
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const d=.178+i*.356
      solid(2.47+s*d,2.36+d+Math.min(.46,(1.78-d)/2),.356,Math.min(.92,1.78-d)+.178)
    }
    group(2.47+s*.897,0,3.717,-s*PI/4,()=>{
      shadow(0,0,3.04,1.42);shadow(0,0,2.18,.87)
      box(-s*.34,.65,0,1.396,.15,.425,0xcacacf)
      box(-s*.34,.65,.214,1.361,.122,.012,black)
      for(const x of [-s*.912,s*.273])for(const z of [-.173,.173]){
        rod(x,.65,z,x*1.1,.032,z*1.18,.044,white);tube(x*1.1,.024,z*1.18,.047,.018,dark)
      }
    })
  }
  seat(1.07,3.17,-2.33);seat(1.78,2.46,-2.43);seat(3.69,2.99,2.34)
  boom(1.58,3.91,-2.36,1);boom(2.16,3.49,-2.51,-1);boom(3.2,3.85,2.51,1)
  cans(1.008,4.01,.3);cans(3.81,3.996,-.28);cans(2.56,2.58,.32)
  group(1.862,.751,3.189,-.74,()=>{
    box(0,.002,0,.207,.004,.271,0xedebea);box(0,.009,-.124,.216,.013,.035,black)
    for(let i=0;i<5;i++)box(i*.042-.092,.016,-.124,.02,.003,.033,white)
    for(let i=0;i<7;i++)box(-.014,.005,-.067+i*.021,.14,.001,.002,steel)
  })
  group(3.607,.75,3.895,-.46,()=>{
    box(0,.018,0,.16,.036,.215,0xd3b07b);box(0,.038,0,.164,.004,.219,0x414568)
    for(let i=-2;i<=2;i++)box(i*.026,.041,0,.009,.002,.184,i%2?red:steel)
  })
  for(const [x,z] of [[1.39,4.05],[3.415,4.045]]){
    box(x,.807,z,.195,.116,.021,black);box(x,.807,z+.011,.18,.1,.004,0x26272b)
    rod(x,.758,z,x,.719,z+.1,.015);box(x,.705,z+.088,.057,.04,.063,black)
    cable([[x,.772,z+.014],[x,.746,z+.109],[x+.015,.553,z+.119],[x+.07,.433,z+.1],[x+.109,.4,z],[x+.115,.586,z-.142]])
  }
}

function lantern(){
  const x=2.47,z=3.49
  tube(.426,1.488,4.823,.035,2.947,black);tube(.426,1.029,4.823,.058,1.604,dark)
  rod(.426,2.947,4.823,x,2.864,z,.029,black);rod(.426,2.947,4.823,.227,2.955,4.96,.055,dark)
  cable([[.426,2.947,4.823],[1.33,2.791,4.24],[x,2.862,z]],black,.012)
  solid(.426,4.823,.188,.188)
  group(x,2.232,z,0,()=>{
    group(0,0,0,0,()=>box(0,0,0,1,1,1,0xfffbf6,'glow','waveLantern'),-H)
    for(let i=0;i<12;i++)group(0,0,0,i*PI/6,()=>{
      cable(lanternRibs.map(([r,y])=>[0,y,r]),0xe4dedc,.005)
      rod(0,.254,.314,0,.405,.082,.006,steel)
    })
    group(0,.33,0,0,()=>box(0,0,0,.646,.158,.646,0x434247,'fabric','shade'),PI)
    tube(0,.446,0,.162,.086,dark);soft(0,.566,0,.126,.212,.135,black)
    for(const s of [-1,1]){
      box(s*.071,.562,0,.017,.217,.126,red)
      for(let i=0;i<6;i++)box(0,.518+i*.02,s*.068,.082,.009,.006,0x424349)
    }
    plane(0,-.03,0,1.98,1.98,0x8f847b,'halo','',H)
  })
}

function mixer(x,z,large){
  const n=large?12:6
  group(x,.818,z,0,()=>{
    const width=n*.033+.142
    soft(0,0,0,width,.073,.283,black);box(0,.032,-.097,width-.019,.057,.095,dark)
    box(-.06,.062,-.097,.171,.004,.081,0x1f2f47,'glow')
    for(let i=0;i<n;i++){
      const u=i*.033-width/2+.027
      box(u,.039,.036,.006,.003,.115,0x080909);box(u,.05,.018+.041*Math.sin(i*2),.022,.017,.02,steel)
      box(u,.041,.115,.018,.009,.012,i%3?0x29dd87:0xff2643,'glow')
      tube(u,.05,-.046,.019,.021,dark);box(u,.062,-.046,.003,.003,.013,white)
      box(u,.064,-.106,.009,.002,.024+.047*Math.abs(Math.sin(i)),0x39d589,'glow')
      rod(u,0,-.133,u,0,-.159,.021,steel,'metal')
      const color=[black,0x614aa4,black,0x5194c7,0xe2bb42,0xcd3a44][i%6]
      cable([[u,0,-.157],[u,.014,-.194],[u+.022,-.003,-.231],[u+.05,-.052,-.243],[.094,-.054,-.289+i*.003],[.173,-.054,-.301],[.193,-.227,-.331]],color,.006)
    }
    for(let j=0;j<4;j++)for(let i=0;i<2;i++)box(width/2-.091+i*.041,.043,.107-j*.041,.034,.009,.034,[0x838bf8,0xff849a,0x61efae,0x55bcff][j],'glow')
    for(let i=0;i<3;i++){
      tube(width/2-.112+i*.035,.065,-.089,.029,.006,[red,0x5fffe1,0x9c81fe][i],'glow')
      tube(width/2-.112+i*.035,.079,-.089,.026,.024,black)
    }
  },.142)
}

function producers(){
  group(5.689,0,5.053,H,()=>{
    desk(0,0,2.177,1.157);seat(-.525,.903,.09);seat(.492,.948,-.098)
    soft(-.07,.753,.158,1.51,.006,.733,0x29292d,'fabric')
    display(-.639,.752,-.365,.718,'edit',.32)
    group(.551,.75,.338,-.18,()=>{
      soft(0,.01,0,.337,.019,.236,steel,'metal');box(0,.021,-.028,.306,.004,.126,black)
      for(let i=0;i<5;i++)box(0,.024,-.079+i*.025,.3,.002,.002,steel)
      soft(0,.022,.074,.128,.003,.073,0xc2c3c5)
      group(0,.12,-.126,0,()=>{
        soft(0,0,0,.341,.226,.011,black);print(0,0,.006,.326,.204,'audio')
      },-.172)
    })
    mixer(-.266,.217,false);mixer(.169,-.22,true)
    for(const x of [-.799,.865]){
      tube(x,.766,.262,.136,.027,black);tube(x,.9,.262,.014,.25,dark)
      rod(x,1.013,.262,x,.998,.319,.019,dark);capsule(x,1.023,.389,1.238)
      cable([[x,.99,.28],[x-.052,.901,.221],[x-.037,.76,.22],[x-.098,.762,-.02],[x-.087,.778,-.363]])
    }
    cans(-.687,.043,-.7)
    soft(.769,.784,-.334,.227,.066,.21,0xcbcaca,'metal')
    box(.769,.897,-.334,.046,.18,.034,steel);soft(.769,.993,-.334,.193,.108,.029,black)
    box(.769,.993,-.35,.167,.076,.01,dark);print(.769,.993,-.318,.178,.095,'edit')
    box(.401,.835,-.444,.302,.16,.139,black)
    for(let i=0;i<9;i++)rod(.274+i*.031,.873,-.508,.274+i*.031,.873,-.53,.02,steel,'metal')
    tube(.938,.882,-.117,.087,.252,white);tube(.938,.922,-.117,.088,.047,red);tube(.938,1.023,-.117,.079,.03,black)
  })
}

function booth(){
  box(3.5,1.595,1.43,6.78,3.19,.158,white);solid(3.5,1.471,6.78,.36,true)
  box(3.5,.005,3.916,6.78,.01,4.815,0x6a696d,'flooring')
  box(3.5,3.197,3.969,6.78,.092,5.03,0x39383c)
  for(const x of [.16,6.84]){
    box(x,1.58,3.95,.153,3.16,4.91,white);solid(x,3.95,.153,4.91,true)
    box(x,.061,3.95,.17,.116,4.91,dark)
  }
  for(const z of [2.67,4.707]){
    box(.279,1.881,z,.082,2.278,1.856,0x29282b,'fabric')
    for(const i of [-1,1])box(.311,1.876,z+i*.969,.04,2.31,.041,steel,'metal')
    for(let j=0;j<5;j++)box(.37-j*.018,.068+j*.058,z,.249-j*.02,.052,1.895,0x28272a,'fabric')
  }
  for(const x of [1.072,2.828,4.615,6.121]){
    box(x,3.019,3.95,.074,.159,4.829,0xd4d3d4)
    box(x,2.947,3.95,.115,.028,4.829,steel)
  }
  for(const z of [2.179,5.761]){
    box(3.58,2.921,z,2.2,.058,.202,black);box(3.58,2.885,z,2.126,.019,.166,white,'glow')
  }
  for(let j=0;j<4;j++)box(2.519,2.923,1.73+j*.044,2.89,.068,.022,dark)
  for(let i=0;i<2;i++){
    const x=5.068+i*1.113
    box(x,1.846,1.576,1.023,2.213,.11,0x272629,'fabric')
    box(x,.683,1.621,1.113,.066,.231,white)
  }
  box(.443,1.58,5.981,.383,3.138,.391,0x8c8c92,'metal');solid(.443,5.981,.401,.407)
  box(.462,1.987,5.981,.437,.29,.457,steel)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)ball(.685,1.899+j*.088,5.835+i*.142,.033,.031,.031,steel,'metal')
  group(6.718,0,4.966,-H,()=>{
    for(const i of [-1,1]){
      box(i*.716,1.948,0,.65,.467,.069,0x141717,'fabric')
      tile(i*.39,1.437,0,.46,-PI/4+(i>0?PI:0),0xb2102c)
    }
    box(0,1.437,0,.65,.467,.069,0x141717,'fabric')
    tile(0,1.734,0,.46,-PI*.75,0xb2102c)
  })
}

function entrance(){
  for(const x of [1.329,5.671]){
    solid(x,6.427,2.45,.152,true)
    box(x,1.571,6.427,2.45,3.142,.092,white)
    for(let i=0;i<2;i++)box(x-.581+i*1.162,1.842,6.317,1.073,2.268,.092,0x2e2d31,'fabric')
    box(x,.697,6.263,2.41,.052,.207,white)
  }
  box(3.5,2.808,6.427,1.968,.719,.154,white)
  for(const x of [2.539,4.461])box(x,1.237,6.418,.07,2.474,.176,steel,'metal')
  box(5.477,1.208,6.555,1.962,2.416,.034,0xbcd1cd,'frost')
  for(const x of [4.495,6.466])box(x,1.225,6.565,.059,2.45,.061,steel,'metal')
  for(const y of [.034,2.443])box(5.482,y,6.565,2.008,.061,.063,steel,'metal')
  rod(4.616,.809,6.684,4.616,1.297,6.684,.026,steel,'metal')
  for(const y of [.857,1.249])rod(4.616,y,6.569,4.616,y,6.684,.024,steel,'metal')
  group(5.371,1.49,6.589,0,()=>{
    for(let i=0;i<15;i++)for(const s of [-1,1]){
      const h=levels[i]??138
      box(s*(406-28*i)*.00104,i<9?0:s*(66-(i-9)*12)*.00066,0,.013,h*.00066,.006,black)
    }
    cable([[-.17,0,.005],[-.17,.096,.005],[.17,-.096,.005],[.17,0,.005]],black,.009)
  })
  group(5.969,.923,6.98,-.108,()=>{
    box(0,0,0,1.54,1.86,.036,black,'fabric','waveSilk')
    box(0,0,0,1.492,1.828,.04,0xf8f6f3,'fabric','waveSilk')
  },-.193)
  solid(5.969,7.04,1.56,.387);shadow(5.969,7.14,1.92,.47)
  group(4.997,2.244,6.21,PI,()=>{
    box(0,0,0,.714,.2,.094,black)
    const led=moving(0,0,.049,()=>{
      box(0,0,0,.684,.173,.009,red,'glow');print(0,0,.006,.511,.164,'ON AIR')
      plane(0,0,.013,1.38,.644,0x990016,'halo')
    })
    led.visible=false
    action(0,0,.09,'Toggle on air',()=>{led.visible=!led.visible;return led.visible?'On air':'Standby'})
  })
}

function cameras(){
  for(const [x,z,yaw] of [[.87,5.104,2.29],[4.55,4.867,-2.11],[4.517,5.724,1.891]]){
    cameraRig(x,z,yaw,1.244)
    group(x,0,z,yaw,()=>{
      if(x===4.517){
        soft(0,1.45,-.21,.183,.184,.124,black)
        for(let i of [-1,1])group(i*.121,1.42,-.059,i*H,()=>print(0,0,.008,.068,.026,'C500'))
        rod(-.09,1.56,-.211,-.09,1.617,-.211,.018,black);rod(-.09,1.617,-.211,-.09,1.617,.021,.018,black)
      }
      tube(0,.91,0,.161,.057,red);tube(0,.954,0,.169,.031,black)
      for(const s of [-1,1])rod(s*.077,1.564,-.087,s*.077,1.564,.117,.017,steel,'metal')
      cable([[.118,1.46,-.106],[.19,1.396,-.202],[.14,1.103,-.131],[.068,.922,0],[.127,.485,.218],[.082,.04,.545]])
    })
  }
  viewpoint('podcast camera',[.87,1.449,5.104],[3.46,1.187,2.834],39)
}

export function waveform(){
  shapes();booth();treatment();entrance();hostDesk();lantern();producers();cameras()
}
