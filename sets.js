import {BufferGeometry,Float32BufferAttribute} from 'three'
import {PI,H,black,dark,white,red,steel,oak,colors,geometry,box,soft,tube,ball,rod,ring,plane,print,group,shadow,furniture,solid,moving,action,viewpoint} from './model.js'
import {desk,chair,display,lens,tripod,cameraRig,lightStand,phone,plant,crate} from './gear.js'

const teal=0x348794,cream=0xe8dbca,wood=0xe2b674,silver=0xc1c3c6,ink=0x111217
const sides=[-1,1]

// Cut the patterns into the curved cloth so stripes follow the folds right to the seam.
function pillow(x,y,z,yaw,roll,style,palette,w=.45,h=.43){
  const n=48,parts=palette.map(()=>[]),points=[],uv=[]
  if(!geometry[style+0]){
    for(const side of sides){
      for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
        const u=i/n,v=j/n,a=u*2-1,b=v*2-1,t=(1-a*a)*(1-b*b)
        const puff=t**.44*(1+.047*Math.cos(21*a+11*b)*(1-t)+.022*Math.sin(33*b+3*a))
        points.push(.5*a*(.9+.1*b*b),.5*b*(.89+.11*a*a),side*.52*puff)
        uv.push(u,v)
        if(!i||!j)continue
        const k=points.length/3-1,l=k-n-1
        let c=0
        if(style==='pinstripe')c=i%6===3?1:0
        if(style==='band')c=j<=11?0:j<=13?1:j<=17?2:j<=25?3:j<=34?4:j<=40?1:j<=46?5:6
        if(style==='check')c=i%4<2&&j%4<2?1:0
        if(style==='diamond')c=(i+j)%16===0||(i-j)%16===0?1:0
        if(style==='patch')c=(Math.floor((i+j)/10)+Math.floor((48+i-j)/10)*3)%palette.length
        if(side>0)parts[c].push(l-1,l,k,k,k-1,l-1)
        else parts[c].push(l-1,k,l,k,l-1,k-1)
      }
    }
    parts.forEach((indices,i)=>{
      const shape=new BufferGeometry()
      shape.setAttribute('position',new Float32BufferAttribute(points,3))
      shape.setAttribute('uv',new Float32BufferAttribute(uv,2))
      shape.setIndex(indices);shape.computeVertexNormals();geometry[style+i]=shape
    })
  }
  group(x,y,z,yaw,()=>palette.forEach((c,i)=>box(0,0,0,w,h,.208,c,'fabric',style+i)),-.27,roll)
}

function couch(x,z,rot,rec=false){
  const c=rec?0x294654:teal,piping=rec?0x192e39:0x205867
  group(x,0,z,rot,()=>{
    furniture(0,0,2.34,.9)
    for(const a of sides)for(const b of sides)rod(a*1.04,.013,b*.343,a*1.016,.22,b*.32,.054,oak,'wood')
    soft(0,.247,0,2.31,.167,.876,c,'fabric')
    for(const i of sides){
      soft(i*.544,.406,.084,1.082,.172,.717,c,'fabric')
      rod(i*.544-.5,.467,.44,i*.544+.5,.467,.44,.007,piping)
      if(!rec){
        soft(i*1.124,.43,-.015,.098,.502,.88,c,'fabric')
        rod(i*1.118,.677,-.415,i*1.118,.677,.394,.009,piping)
      }
    }
    group(0,.635,-.331,0,()=>{
      soft(0,0,0,2.29,.588,.202,c,'fabric')
      rod(-1.105,.279,.084,1.105,.279,.084,.009,piping)
      for(let i=-6;i<=6;i++)ball(i*.159,.022,.1,.022,.022,.009,piping)
    },-.106)
    if(rec){
      pillow(-.74,.658,-.018,.22,-.67,'plain',[0xffc21b],.49,.49)
      pillow(-.32,.602,.005,.1,.17,'plain',[red],.44,.34)
      pillow(.146,.64,.098,-.12,-.13,'patch',[0xe0b041,0x407487,0xeb5164,white,0x265564],.68,.33)
      soft(.65,.923,-.339,.62,.052,.266,0x244347,'fabric')
      soft(.65,.729,-.201,.62,.405,.06,0x244347,'fabric')
      for(let i=-3;i<=3;i++){
        const a=.65+i*.09
        box(a,.95,-.336,.026,.004,.27,0xeab936);box(a,.732,-.17,.026,.402,.006,0xeab936)
        box(.65,.732+i*.057,-.166,.616,.014,.006,i%2?0xeab936:0x91a59d)
      }
    }else{
      pillow(-.793,.656,-.041,.39,-.28,'band',[black,white,0x253594,0x357c48,0xc3c6d1,0xdbea45,red],.415,.437)
      pillow(.791,.675,-.037,-.28,.208,'pinstripe',[white,0xcc2433],.479,.466)
      group(-.825,.513,.132,0,()=>ring(0,0,0,.078,0x7fec3e),H)
      rod(-.424,.513,.177,-.361,.513,.3,.024,white);rod(-.426,.513,.173,-.411,.513,.2,.026,0xf64287)
    }
  })
}

function cable(points,d=.012,c=black){
  for(let j=1;j<points.length;j++)rod(...points[j-1],...points[j],d,c)
}

function outlet(x,z){
  box(x,.326,z,.08,.126,.012,dark)
  for(const y of [.301,.351]){
    box(x,y,z+.007,.041,.038,.004,silver)
    for(const a of sides)box(x+a*.008,y+.003,z+.011,.005,.014,.003,ink)
  }
}

function rollerShades(closed){
  for(let i=1;i<=5;i+=2){
    const h=closed?3.03:i===1?1.53:.67
    box(i,3.98-h/2,.27,1.955,h,.026,0x212127,'fabric')
    rod(i-.967,3.98-h,.272,i+.967,3.98-h,.272,.033,black)
    rod(i-.972,4.0,.28,i+.972,4.0,.28,.112,dark)
    for(const a of sides)box(i+a*.982,2.37,.266,.033,3.38,.067,silver,'metal')
  }
  box(3,.434,.184,5.81,.856,.22,closed?0x68646a:white)
  box(3,.874,.241,5.812,.051,.343,closed?0x777579:white)
  for(const i of [1,1.38,4.82])outlet(i,.298)
}

function product(x,y,z){
  moving(x,y,z,()=>{
    const model=moving(0,0,0,()=>phone(0,0,0,0xb4b9c6,.32))
    action(0,.103,0,'Rotate phone',()=>{model.rotation.y+=H;return 'Product rotated'})
  })
}

function setCamera(x,z,tx,ty,tz,fov){
  cameraRig(x,z,Math.atan2(tx-x,tz-z))
  viewpoint('set camera',[x,1.645,z],[tx,ty,tz],fov)
}

function boom(x,z,tx,tz){
  tripod(x,z,2.5,.438)
  const dx=tx-x,dz=tz-z
  rod(x-.29*dx,2.407,z-.29*dz,tx,2.82,tz,.034,steel,'metal')
  rod(x-.29*dx,2.407,z-.29*dz,x-.184*dx,2.441,z-.184*dz,.123,black)
  cable([[x,.15,z],[x+.05,2.54,z],[(tx+x)/2,2.442,(tz+z)/2],[tx,2.81,tz],[tx,2.667,tz]])
  rod(tx,2.689,tz,tx,2.59,tz,.043,red);rod(tx,2.616,tz,tx-.063,2.29,tz,.066,ink)
  soft(x,.098,z+.18,.352,.172,.228,black,'fabric')
}

function writingDesk(){
  group(5.503,0,1.402,-H,()=>{
    furniture(0,0,1.668,.677)
    for(const a of sides){
      for(const b of sides)rod(a*.789,.02,b*.293,a*.789,.742,b*.293,.035,black)
      box(a*.811,.824,-.124,.022,.206,.427,oak,'wood')
      group(a*.811,.816,.175,0,()=>box(0,0,0,.021,.112,.316,oak,'wood'),.376)
      box(a*.393,.669,.01,.772,.116,.616,white);box(a*.393,.674,.322,.23,.021,.014,wood)
    }
    box(0,.747,0,1.629,.036,.672,white);box(0,.908,-.217,1.61,.023,.243,white)
    box(0,.86,-.324,1.63,.156,.023,oak,'wood')
    for(const i of [-1,0,1])box(.531*i,.837,-.212,.02,.13,.208,i?0xf06c24:0xe5da32)
    soft(.26,.814,-.176,.194,.097,.156,0x62cbd8)
    box(0,.769,.045,1.533,.006,.496,0xf9bc49)
    for(const [x,z,w,d,c] of [[-.547,.082,.426,.394,0x62ade6],[-.416,.169,.444,.24,0x953989],[-.32,.214,.299,.147,0xf455a1],[.47,.061,.429,.325,0xf85436]]){
      ball(x,.773,z,w,.008,d,c)
    }
    soft(-.345,.799,.027,.376,.051,.286,0x14a8ad);soft(-.345,.821,.028,.327,.027,.226,white)
    ball(-.345,.836,.028,.032,.003,.042,0x1db5bf)
    group(.44,.794,.109,.26,()=>{soft(0,0,0,.307,.037,.218,0x759de9);box(0,.001,.109,.291,.023,.002,cream)})
    box(.084,.93,-.208,.174,.019,.086,black);ring(.084,1.154,-.217,.476,0x35291e)
    ring(.084,1.154,-.208,.461,0xffedc0,'glow');plane(.084,1.154,-.307,1.21,1.087,0xffb057,'halo')
    const ivory=0xe0ba98
    tube(.069,.981,-.113,.067,.125,ivory);ball(.069,1.087,-.113,.076,.115,.052,ivory)
    for(let j=0;j<4;j++){
      const a=.041+.019*j,b=1.163+j*.007
      rod(a,1.106,-.102,a+.013,b,-.101,.017,ivory)
      rod(a+.013,b,-.101,a+.017,j===3?b+.067:b-.029,j===3?-.1:-.071,.015,ivory)
    }
    rod(.098,1.066,-.105,.119,1.109,-.073,.018,ivory)
    group(.548,1.084,-.235,-.115,()=>{
      box(0,0,0,.237,.316,.015,0xffcab5)
      for(let i=0;i<11;i++)box(.078*Math.sin(i*5),.119*Math.cos(i*3),.009,.04,.038,.003,[white,0x908968,0xff9a7b][i%3])
    },-.12)
  })
}

function pineShelves(){
  group(.354,0,3.651,H,()=>{
    furniture(0,0,1.352,.422)
    for(const a of sides)for(const b of sides){
      box(.654*a,.922,b*.182,.043,1.844,.048,wood,'wood')
      for(let i=0;i<27;i++)box(.654*a,.242+i*.056,b*.182+.025,.009,.009,.002,0x815132)
    }
    for(let i=0;i<5;i++)box(0,.18+.408*i,0,1.323,.03,.399,wood,'wood')
    for(let i=0;i<3;i++)soft(-.17,1.846+.033*i,0,.388,.032,.227,colors[(i+1)*2])
    for(let i=0;i<15;i++)box(-.33+i*.023,1.913,.119,.017,.025,.008,colors[(i*5)%9])
    for(const a of sides)ring(.219+a*.102,1.474,.056,.136,0x5cc3e7)
    cable([[.117,1.474,.056],[.175,1.547,.056],[.282,1.54,.056],[.321,1.474,.056]],.009,oak)
    cable([[.117,1.474,.056],[.221,1.474,.056],[.162,1.582,.056]],.007,red)
    rod(.221,1.474,.056,.282,1.54,.056,.009,steel);box(.16,1.582,.056,.046,.011,.022,black)
    box(.241,1.514,-.082,.094,.225,.093,red)
    soft(.18,1.044,.011,.442,.06,.318,0xa1162e);tube(.135,1.082,.017,.28,.019,ink);tube(.135,1.094,.017,.064,.004,cream)
    rod(.349,1.114,-.1,.302,1.108,.088,.012,steel);box(.299,1.106,.093,.031,.019,.045,black)
    plant(-.409,.013,.29,1.419);tube(-.315,.719,.133,.112,.217,cream)
    for(let j=0;j<6;j++){
      const a=-.315+.118*Math.sin(j*3.95),b=.94+.059*Math.cos(j*1.2)
      rod(-.315,.741,.133,a,b,.12,.008,0x467641);ball(a,b,.12,.092,.068,.092,j%2?0xffdd68:white)
    }
    for(let i=0;i<9;i++)box(-.502+.057*i,.347,.055,.053,.297-.047*Math.sin(i*4),.218,colors[i])
  })
}

function whiteRoom(){
  box(3,.006,4.111,5.642,.012,7.37,0xb71639,'flooring')
  rollerShades(false)
  box(3.671,1.669,.219,1.952,1.535,.012,0x324447,'glass')
  for(const x of [2.696,4.641])for(const y of [.998,2.403])box(x,y,.247,.135,.035,.013,0xdcff37)
  couch(3.362,.902,0);writingDesk();pineShelves()
  lens(1.689,.901,.314,.79);tube(1.689,.969,.314,.099,.062,white);plant(4.671,.297,.243,.901)
  for(let i=0;i<3;i++)box(4.853,.916+i*.032,.288,.199-i*.023,.031,.131,colors[4-i])
  group(.113,0,1.79,H,()=>{
    for(const [x,y,r,w,h,c] of [[-.61,1.54,.54,.379,.33,black],[-.059,1.51,-.302,.601,.312,0xaf1532],[.551,1.413,.716,.401,.626,0xb31935]]){
      group(x,y,0,0,()=>soft(0,0,0,w,h,.062,c,'fabric'),0,r)
    }
  })
  box(.805,1.223,.421,.947,.675,.087,white);solid(.805,.421,.947,.117)
  for(let j=0;j<6;j++)box(.805,1.011+j*.09,.47,.864,.061,.018,0xd3d2cf)
  tube(.591,.24,2.376,.537,.472,0xe0c51f,'fabric');furniture(.591,2.376,.52,.52)
  tripod(.938,1.211,1.373,.402)
  desk(1.957,3.28,1.944,.924);chair(1.912,2.284,PI);product(2.281,.755,3.29)
  soft(1.467,.789,3.21,.356,.074,.266,black);plane(1.447,.827,3.211,.214,.099,dark,'paint','',-H)
  lightStand(.562,4.093,2.54,2.204,1.234);boom(4.997,4.456,2.576,2.368)
  setCamera(3.867,5.485,3.588,.856,1.013,32)
  cable([[1.31,.755,3.087],[1.067,.756,3.548],[.975,.609,3.689],[.927,.03,3.735],[1.09,.025,4.176],[1.467,.025,4.295],[1.602,.025,4.083],[1.354,.025,4.062],[1.397,.025,4.404],[.562,.026,4.093]],.016,cream)
  group(5.498,0,6.637,-H,()=>{
    furniture(0,0,2.158,.587);box(0,.373,0,2.158,.734,.568,white)
    for(let i=0;i<3;i++)box((i-1)*.714,.396,.292,.706,.676,.035,0xececec)
    display(-.389,.744,-.045,.744,'edit',PI-.174);lens(.728,.744,.117,.78)
    for(let i=0;i<4;i++)ring(.057+i*.016,.867,.01,.233,dark)
    for(let i=0;i<3;i++)tube(.388,.76+i*.032,.142,.104,.033,[0xfd71b1,0xebff2f,0x3ad494][i])
  })
  group(.812,0,7.282,.406,()=>{
    furniture(0,0,1.271,.415);box(0,1.299,0,1.304,2.309,.084,wood,'wood');box(0,1.3,0,1.222,2.223,.096,white,'fabric')
    for(const a of sides)box(a*.49,.092,0,.06,.181,.418,steel)
  })
}

function armchair(x,z,rot,c,check=false){
  group(x,0,z,rot,()=>{
    furniture(0,0,.807,.794)
    for(const a of sides){
      rod(.382*a,.016,.351,.382*a,.632,.293,.051,wood,'wood')
      rod(.382*a,.016,-.35,.382*a,.632,-.283,.051,wood,'wood')
      soft(.382*a,.628,0,.069,.054,.704,wood,'wood')
      box(.364*a,.337,0,.059,.067,.707,wood,'wood')
    }
    soft(0,.399,.032,.699,.166,.679,c,'fabric')
    group(0,.657,-.29,0,()=>soft(0,0,0,.695,.589,.16,c,'fabric'),-.17)
    if(check)pillow(0,.671,-.086,.036,.075,'check',[0xcd364a,0xffeeeb],.488,.423)
  })
}

function lantern(){
  tripod(5.334,2.309,2.727,.489)
  rod(5.334,2.727,2.309,3.807,2.727,2.309,.047,steel,'metal')
  cable([[5.334,.132,2.312],[5.398,2.602,2.312],[5.266,2.779,2.312],[4.468,2.68,2.312],[3.824,2.776,2.312]])
  group(3.827,2.159,2.309,0,()=>{
    tube(0,.436,0,.224,.317,dark);tube(0,.546,0,.246,.039,steel,'metal')
    ball(0,0,0,.78,.735,.78,0xfff6ed,'glow')
    ball(0,.192,0,.816,.589,.816,ink,'fabric')
    for(let i=0;i<10;i++)group(0,0,0,i*PI/5,()=>{
      for(let k=0;k<8;k++){
        const a=k*.252,b=a+.252
        rod(0,-.369*Math.cos(a),.393*Math.sin(a),0,-.369*Math.cos(b),.393*Math.sin(b),.007,k<6?0xe5ddd2:dark)
      }
    })
    tube(0,-.369,0,.062,.009,white)
    plane(0,-.42,0,1.912,1.912,0x847368,'halo','',H)
  })
}

function bounceBoards(){
  group(1.689,0,1.202,.742,()=>{
    tripod(0,-.198,1.729,.436);solid(0,0,1.59,.28)
    group(0,1.734,0,0,()=>{
      box(0,0,0,1.581,1.172,.196,ink);soft(0,0,.102,1.485,1.077,.027,0xd9d8e3,'fabric')
      for(const a of sides)for(const b of sides)rod(0,0,-.241,a*.763,b*.558,-.105,.019,dark)
      tube(0,0,-.198,.172,.203,black)
    },.26,-.081)
  })
  group(5.414,0,5.17,-1.283,()=>{
    furniture(0,0,1.212,.47);box(0,1.162,0,1.193,2.218,.064,wood,'wood');box(0,1.159,0,1.119,2.141,.069,0x111525,'fabric')
    tube(.427,1.109,.264,.026,2.218,steel,'metal');rod(.427,2.125,.264,-.42,2.125,.264,.021,steel,'metal')
    for(const i of sides){
      box(i*.24,2.09,.265,.04,.106,.044,steel,'metal');box(i*.447,.053,0,.065,.106,.428,black)
    }
    for(let i=0;i<=26;i++)box(-.394+i*.026,1.514,.268,.003,1.092,.004,silver)
    for(let i=0;i<=42;i++)box(-.056,.968+i*.026,.272,.676,.003,.004,silver)
  })
}

function sideboard(){
  group(.457,0,2.72,H,()=>{
    furniture(0,0,1.812,.492)
    for(const a of sides)for(const b of sides)box(a*.841,.101,b*.189,.029,.202,.029,black)
    box(0,.432,0,1.799,.519,.452,oak,'wood');box(-.435,.432,.227,.886,.469,.009,0x392922)
    for(let i=0;i<16;i++)box(-.437,.209+i*.03,.243,.881,.017,.025,wood,'wood')
    for(let i=0;i<2;i++)box(.445,.433+.124*i,.229,.89,.005,.004,0x89502d)
    box(.445,.533,.252,.117,.014,.037,black);box(-.196,.739,-.02,.506,.092,.329,0x226156)
    tube(-.168,.82,-.043,.139,.077,0xbc9156,'metal');ball(-.168,.96,-.043,.243,.243,.243,0xffefc8,'glow')
    plane(-.177,.988,-.282,1.782,1.362,0xff9a5a,'halo')
    soft(.217,.801,.014,.238,.215,.077,cream);box(.217,.821,.056,.194,.123,.011,white)
    for(let j=0;j<7;j++)box(.142+j*.025,.836,.063,.012,.029,.003,j>4?red:dark)
    plant(.666,-.024,.459,.692)
  })
}

function grayRoom(){
  rollerShades(true)
  box(3,.006,4.09,5.56,.012,7.351,0x65646b,'flooring')
  for(const x of [.149,5.851]){
    box(x,1.86,3.974,.023,3.479,7.749,0x69666d);box(x,.074,3.974,.041,.148,7.749,dark)
  }
  sideboard()
  group(.176,0,4.647,H,()=>{
    outlet(-.741,0);outlet(.723,0)
    const tubes=[0x347aff,0xff972d].map(c=>moving(0,0,0,()=>{
      rod(-.601,.192,.103,.601,.192,.103,.044,c,'glow')
      plane(0,.692,.011,2.813,2.396,c,'halo');plane(0,.32,.013,2.16,.807,c,'halo')
      plane(0,.018,.426,2.012,.945,c,'halo','',-H)
    }))
    for(const a of sides)rod(.595*a,.192,.103,.638*a,.192,.103,.056,black)
    tubes[1].visible=false
    action(0,.449,.155,'Change gel',()=>{tubes[0].visible=!tubes[0].visible;tubes[1].visible=!tubes[0].visible;return tubes[0].visible?'Blue wash':'Amber wash'})
  })
  armchair(2.523,3.552,1.088,cream,true)
  setCamera(5.07,4.074,2.43,.943,3.457,38)
  lantern();bounceBoards()
  group(3.62,0,4.831,-2.822,()=>{
    tripod(0,0,.817,.298)
    group(0,.916,0,0,()=>{
      box(0,0,0,.826,.022,.51,white);box(-.326,.02,.194,.08,.039,.146,steel,'metal')
      product(.122,.013,.028)
    },-.284)
  })
  group(4.183,0,.987,0,()=>{
    furniture(0,0,1.372,.723)
    tube(.443,.267,0,.567,.533,0xb2986c,'fabric');lens(.441,.536,.01,.806)
    soft(-.314,.434,0,.629,.132,.633,dark,'fabric');soft(-.314,.627,-.281,.629,.481,.122,0x3a383c,'fabric')
    for(const a of sides)for(const b of sides)rod(-.314+a*.263,0,b*.234,-.314+a*.218,.4,b*.205,.031,wood)
    soft(-.32,.858,-.28,.578,.082,.257,cream,'fabric');soft(-.32,.707,-.172,.58,.363,.082,cream,'fabric')
    for(let i=0;i<14;i++)rod(-.58+i*.04,.552,-.144,-.57+i*.04,.476,-.131,.012,white)
  })
  group(1.012,0,7.299,PI,()=>{
    desk(0,0,1.566,.733,oak);display(-.136,.75,-.118,.592,'edit');lens(.431,.75,.109,.734)
    chair(-.037,.794,-.369,teal)
    tube(-.919,.572,.512,.402,.053,wood,'wood');furniture(-.919,.512,.388,.388)
    for(let i=0;i<3;i++)group(-.919,0,.512,i*2*PI/3,()=>rod(0,.557,.121,0,.023,.17,.034))
  })
  group(5.436,0,6.811,-H,()=>{
    desk(0,0,1.771,.604,black);display(-.44,.75,-.04,.594,'edit')
    for(let i=0;i<4;i++)lens(.079+i*.185,.751,.139,.842+.119*i)
    soft(.393,.768,-.109,.525,.036,.213,steel,'metal')
    for(let i=0;i<5;i++)ring(.566+i*.014,.89,-.105,.229,black)
  })
  cable([[5.339,.149,2.324],[5.268,.026,2.64],[5.464,.026,3.27],[5.497,.026,3.59],[5.328,.026,3.273],[5.701,.026,2.783],[5.71,.026,.477],[4.821,.324,.329]])
}

export function setRoom(flex){
  if(flex)grayRoom()
  else whiteRoom()
}

function paddle(x,z,rot,c){
  group(x,0,z,rot,()=>{
    tube(0,.009,0,.161,.017,wood);tube(0,.02,0,.158,.005,c)
    soft(0,.015,.112,.035,.027,.128,oak,'wood');box(0,.029,.119,.008,.003,.106,0x643b25)
  })
}

function gameTable(){
  group(4.035,0,4.214,H,()=>{
    furniture(0,0,3.132,1.776)
    const slate=0x36383b
    for(const i of sides)for(const j of sides){
      box(i*1.427,.393,j*.761,.167,.751,.167,slate)
      box(i*1.427,.031,j*.761,.169,.031,.169,black)
    }
    box(0,.745,0,3.091,.154,1.706,slate);box(0,.829,0,2.979,.026,1.596,0xb71036,'fabric')
    for(const i of sides){
      box(0,.86,i*.835,3.111,.094,.113,dark);box(i*1.502,.86,0,.107,.094,1.558,dark)
      box(1.447*i,.856,0,.028,.053,1.333,0xa50e2c,'fabric')
      for(const j of sides){
        box(.725*j,.856,i*.764,1.288,.053,.036,0xa50e2c,'fabric')
        for(let n=1;n<=3;n++)tube(.363*n*j,.908,.838*i,.016,.003,cream)
      }
      for(let j=-1;j<=1;j++){
        tube(j*1.434,.856,.748*i,.144,.059,0x07080d);tube(j*1.434,.886,.748*i,.129,.004,ink)
      }
    }
    for(let j=0;j<3;j++)crate(-.776,.544*j-.54,.018,.596,0x956d4b)
    for(let j=0;j<5;j++)box(.176,.044+j*.053,.466,1.216,.046,.548,j%2?wood:oak,'wood')
    box(.404,.438,-.502,1.7,.088,.351,slate)
    for(const i of sides)box(.404+i*.713,.236,-.502,.079,.428,.329,slate)
    const pool=moving(0,.842,0,()=>{
      const paint=[0xeaa911,0x265ac4,red,0x784795,0xf28b1d,0x247751,0x8e2030,ink]
      for(let j=0;j<16;j++){
        const a=Math.sin(j*45.26)*1.219,b=Math.cos(j*31.91)*.616
        ball(a,.03,b,.059,.059,.059,j<15?paint[j%8]:white)
        if(j>7&&j<15)for(const s of sides)ball(a,.03+s*.019,b,.043,.022,.043,white)
      }
      rod(-1.303,.015,-.706,.171,.015,-.672,.016,wood);rod(-1.303,.015,-.706,-.875,.015,-.696,.028,black)
    })
    const ping=moving(0,.954,0,()=>{
      for(const i of sides){
        box(.794*i,-.025,0,1.585,.048,1.809,0x28486c)
        box(i*1.568,.002,0,.019,.003,1.787,white);box(0,.002,i*.887,3.151,.003,.018,white)
        box(0,-.029,i*.906,3.174,.044,.006,black)
        box(0,-.038,i*.943,.043,.092,.119,black);box(0,-.086,i*.891,.047,.012,.111,steel,'metal')
        tube(0,.056,i*.969,.022,.232,dark);tube(0,.166,i*.969,.024,.017,white)
      }
      box(0,.002,0,3.149,.003,.006,white)
      for(let i=-53;i<=53;i++)box(0,.088,i*.018,.002,.153,.0028,black)
      for(let i=0;i<9;i++)box(0,.018+i*.018,0,.003,.0026,1.926,black)
      box(0,.159,0,.009,.014,1.945,white);box(0,.01,0,.008,.009,1.945,black)
      paddle(.989,.494,1.155,red);paddle(-1.253,-.316,-2.01,black)
      ball(.737,.022,.323,.04,.04,.04,white);shadow(.737,.323,.078,.069,.005)
    })
    pool.visible=false
    action(0,1.152,0,'Flip game table',()=>{pool.visible=!pool.visible;ping.visible=!pool.visible;return pool.visible?'Pool':'Table tennis'})
  })
}

// Mia is parked with the bare mounting plate, not the camera payload on Colossus.
function mia(){
  const shell=0x242829,bolt=0x474b4b
  group(7.386,0,1.861,-1.493,()=>{
    furniture(0,0,.692,.666)
    box(0,.442,0,.601,.866,.592,ink);soft(0,.873,0,.639,.047,.632,black)
    box(0,.564,.299,.341,.127,.012,0x090a0a);box(0,.619,.308,.329,.012,.016,dark)
    for(const a of sides)for(const b of sides)tube(a*.249,.902,b*.239,.028,.017,bolt,'metal')
    tube(0,.969,0,.372,.147,shell);tube(0,1.058,0,.342,.033,black);tube(0,1.115,0,.351,.087,shell)
    soft(0,1,.17,.352,.25,.211,shell);soft(0,.998,.282,.309,.214,.047,ink)
    for(const x of [-.109,-.033,.063]){
      box(x,1.028,.308,x>0?.096:.054,.107,.016,steel,'metal')
      for(let j=0;j<4;j++)for(let k=0;k<4;k++)box(x-.017+j*.011,1.012+k*.011,.318,.006,.006,.005,ink)
    }
    for(let j=0;j<5;j++){
      const x=-.112+j*.055
      rod(x,.944,.302,x,.944,.33,.038,silver,'metal');rod(x,.944,.326,x,.944,.334,.026,j%2?0x3b929d:black)
    }
    box(-.079,1.083,.31,.06,.012,.004,0xec793b)
    function joint(x,y,z,d){
      rod(x,y,z-d*.406,x,y,z+d*.406,d,shell);ball(x,y,z,d*.959,d*.959,d*1.053,shell)
      for(const side of sides){
        const a=z+side*d*.409
        for(let j=0;j<10;j++){
          const b=x+.413*d*Math.cos(j*PI/5),c=y+.413*d*Math.sin(j*PI/5)
          rod(b,c,a,b,c,a+.012*side,.023,ink);rod(b,c,a+.012*side,b,c,a+.014*side,.012,bolt,'metal')
        }
      }
    }
    joint(0,1.278,0,.348)
    group(0,1.278,0,0,()=>{
      box(0,.389,0,.22,.806,.198,shell)
      for(const a of sides){
        group(a*.112,.208,0,0,()=>soft(0,0,0,.048,.389,.212,shell),0,a*.148)
        group(a*.112,.62,0,0,()=>soft(0,0,0,.047,.386,.207,shell),0,-a*.136)
      }
      box(0,.38,.103,.176,.317,.008,0x202425)
    },0,-.334)
    joint(.27,2.056,0,.298)
    group(.27,2.056,0,0,()=>{
      soft(.426,0,0,.816,.17,.199,shell);box(.391,.074,0,.559,.03,.184,0x303434)
      soft(.463,0,.098,.511,.116,.017,0x1f2123);box(.73,0,0,.03,.176,.203,black)
      rod(.61,.043,.094,.61,.043,.123,.032,silver,'metal');rod(.61,.043,.122,.61,.043,.126,.02,black)
      rod(.011,.134,0,.011,.179,0,.046,black)
    },0,-.535)
    joint(.992,1.627,0,.17)
    tube(.993,1.519,0,.104,.11,shell);tube(.993,1.463,0,.139,.037,bolt,'metal')
    soft(.993,1.428,0,.272,.046,.181,dark);box(.993,1.402,0,.184,.012,.118,ink)
    for(const a of sides)for(const b of sides)tube(.993+a*.112,1.44,b*.071,.017,.038,steel,'metal')
    solid(.604,0,1.064,.309)
  })
}

function dogPrint(){
  group(7.866,1.853,3.625,-H,()=>{
    box(0,0,0,1.337,1.337,.052,cream)
    print(0,0,.029,1.332,1.332,'mac')
    box(.809,-.046,-.017,.173,.266,.012,0xe4e3dd)
    for(let j=0;j<4;j++)box(.8,.038-j*.021,-.008,.117-j*.014,.007,.004,steel)
  })
}

function loungeSeat(z,c,throwBlanket){
  group(7.335,0,z,-H,()=>{
    furniture(0,0,.935,.879)
    for(const a of sides)for(const b of sides)rod(a*.404,.014,b*.377,a*.382,.211,b*.344,.033,dark)
    soft(0,.307,0,.891,.206,.819,c,'fabric');soft(0,.469,.042,.746,.148,.737,c,'fabric')
    soft(0,.63,-.346,.856,.619,.153,c,'fabric')
    for(const a of sides)soft(a*.415,.529,-.041,.124,.555,.815,c,'fabric')
    if(throwBlanket){
      soft(0,.936,-.325,.571,.081,.283,0x93302b,'fabric');soft(0,.858,-.214,.575,.185,.071,0x8d312a,'fabric')
      for(let j=0;j<14;j++){
        const x=-.259+j*.04,c=j%3===0?black:j%3===1?cream:0xc57b56
        box(x,.976,-.328,.026,.006,.225,c,'fabric');box(x,.855,-.178,.025,.163,.009,c,'fabric')
        for(let n=0;n<3;n++)rod(x+.012*n,.789,-.177,x+.012*n-.011,.71+.013*Math.sin(n+j),-.164,.009,n===1?cream:steel)
      }
    }else{
      pillow(.089,.698,-.092,-.184,-.044,'diamond',[0x265ca9,white],.397,.401)
      pillow(-.111,.665,.034,.096,.116,'check',[0x029b76,0x48d0a0],.323,.319)
    }
  })
}

function pouf(x,z,c){
  furniture(x,z,.638,.586);ball(x,.19,z,.681,.358,.632,c,'fabric')
  for(let i=0;i<26;i++)group(x,.19,z,i*PI/13,()=>ball(0,0,.244,.076,.264,.184,c,'fabric'))
  ball(x,.357,z,.107,.021,.093,c,'fabric')
}

function cueRack(){
  group(.128,0,1.526,H,()=>{
    for(const y of [.171,1.272])box(0,y,0,.36,.046,.091,oak,'wood')
    for(let i=-2;i<=2;i++){
      const x=i*.067
      rod(x,.177,.054,x,.638,.054,.032,black);rod(x,.638,.054,x,.899,.054,.027,cream)
      rod(x,.899,.054,x,1.649,.054,.021,wood);tube(x,1.649,.054,.019,.017,dark)
      for(const y of [.882,.906,1.27])tube(x,y,.054,.032,.021,black)
    }
    cable([[-.159,1.309,.014],[0,1.61,.014],[.159,1.309,.014],[-.159,1.309,.014]],.027)
  })
}

export function recreation(){
  box(4,.007,4.101,4.553,.014,5.86,0x524f4c,'fabric')
  gameTable();mia();dogPrint();cueRack()
  for(const x of [3.31,4.71,5.36])outlet(x,.116)
  armchair(1.054,.926,.208,0xb87643);plant(1.918,.758,1.139)
  couch(.669,3.816,H,true)
  loungeSeat(3.889,0xc51c24,true);loungeSeat(6.271,0x087a86,false)
  pouf(6.286,3.243,0x931532);pouf(6.214,6.164,0x65b7ba)
  tube(6.358,.203,.864,.883,.405,0x887f70,'fabric');tube(6.358,.41,.864,.897,.045,0x9d9486,'fabric');furniture(6.358,.864,.871,.871)
  group(7.873,0,1.043,-H,()=>{
    box(0,1.414,0,.15,.13,.055,white);box(0,1.433,.031,.109,.049,.012,0x395249);outlet(.112,0)
  })
  group(.624,0,6.783,H,()=>{
    desk(0,0,1.921,.751,dark);display(-.124,.751,-.142,.669,'edit');print(.389,1.86,-.511,1.037,1.137,'art')
    soft(.013,.765,.156,.405,.027,.142,black);tube(.622,.819,.107,.087,.139,white);ring(.674,.832,.107,.066,white)
    chair(-.727,1.023,-.213)
  })
  group(7.347,0,7.331,-H,()=>{
    furniture(0,0,.786,.647);box(0,.313,0,.754,.599,.629,0xe8781a)
    for(let j=0;j<5;j++){
      const c=j<2?dark:0x46577a
      soft(.013*Math.cos(j),.646+.078*j,0,.735,.084,.615,c,'fabric')
      box(.013*Math.cos(j),.637+.078*j,.308,.68,.007,.009,j<2?black:0x8390a9)
    }
  })
}
