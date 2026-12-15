import {PI,H,black,dark,white,red,steel,oak,colors,box,soft,ball,plane,print,tube,rod,ring,group,furniture,moving,action} from './model.js'
import {desk,phone,headphones,tripod,cameraBody,plant,crate,sofa} from './gear.js'

const green=0x17ae73, lime=0xdef45e, pink=0xff397a, orange=0xff6530, ply=0xd2b28b, graphite=0x484a50
const sides=[-1,1]

function interiorGlass(w,bottom){
  const panes=Math.round(w/1.26),h=3.29-bottom
  box(0,bottom+h/2,0,w,h,.016,0x788083)
  for(let j=0;j<panes;j++){
    const x=w*((j+.5)/panes-.5)
    group(x,2.763+j%2*.264,.012,0,()=>box(0,0,0,.693,.037,.005,0xcad5d5,'glow'),0,-.361)
    box(x,bottom+h/2,.023,w/panes,h,.012,0xd0dcdd,'frost')
  }
  for(let j=0;j<=panes;j++)box(w*(j/panes-.5),bottom+h/2,.026,.047,h,.054,steel,'metal')
  for(const y of [bottom,3.29])box(0,y,.026,w,.053,.066,steel,'metal')
}

// Black slotted angle, with the unfinished edge of each board above the rail.
function shelving(w,levels){
  const top=levels.at(-1)
  furniture(0,0,w,.74)
  for(const i of sides)for(const j of sides){
    const x=i*(w/2-.025),z=j*.346
    box(x,top/2,z,.05,top,.048,black)
    if(j===1)for(let h=.05;h<top;h+=.083)box(x,h,z+.025,.014,.032,.003,0x69676a)
  }
  for(const y of levels){
    box(0,y-.052,0,w,.076,.732,black);box(0,y-.009,0,w-.085,.018,.72,ply,'wood')
    box(0,y+.001,0,w-.09,.004,.71,0x29282b)
  }
}

function tape(x,y,z,w,c){
  box(x,y,z,w,.045,.004,c)
  for(let n=0;n<2;n++)box(x-.055*w*n,y+.007-n*.015,z+.003,w*(.68-n*.23),.005,.002,graphite)
}

function bin(x,y,z,w,c=lime){
  box(x,y+w*.21,z,w,.42*w,w*.76,0x899099)
  box(x,y+w*.427,z,w+.018,.026,w*.79,0xd6d9dc)
  for(const i of sides)box(x+i*w*.455,y+w*.21,z+w*.38,.012,w*.385,.009,0xb3bac0)
  tape(x,y+w*.23,z+w*.38+.004,w*.5,c)
}

function flightCase(x,y,z,w,c=dark){
  soft(x,y+w*.23,z,w,w*.46,w*.62,c);box(x,y+w*.31,z,w+.004,.016,w*.625,black)
  for(const i of sides){
    box(x+i*w*.307,y+.31*w,z+.32*w,.04,.067,.017,graphite)
    box(x+i*w*.102,y+.21*w,z+.332*w,.013,.017,.045,black)
  }
  box(x,y+.21*w,z+.35*w,w*.235,.021,.02,black)
}

function coil(x,y,z,d,c){
  for(let i=0;i<3;i++)ring(x+.012*i,y-.009*i,z+.016*i,d-i*.012,c)
  box(x,y+d*.435,z+.017,.033,.05,.063,black)
  rod(x+d*.43,y,z+.034,x+.06,y-d*.95,z+.06,.007,c)
  box(x+.06,y-d*.95,z+.06,.017,.047,.017,black)
}

function optic(x,z,h,d,c,band){
  const y=1.49
  tube(x,y+h*.49,z,d*.94,h*.98,c)
  for(const k of [.12,.56,.83])tube(x,y+h*k,z,d,.17*h,black)
  tube(x,y+h*.72,z,d*.97,.008,band)
  tube(x,y+h,z,d*.82,.013,dark);tube(x,y+h+.008,z,d*.65,.009,0x292340,'metal')
  for(let n=-4;n<=4;n++)group(x,y+h*.34,z,n*.13,()=>box(0,0,d*.472,.004,n%3?.01:.018,.002,white))
}

function body(x,z,monitor,y=.96){
  group(x,y,z,.084*Math.sin(x*54),()=>{
    soft(0,.062,0,.182,.121,.09,black);soft(-.069,.06,.043,.054,.118,.068,dark)
    soft(0,.129,-.004,.083,.043,.067,dark);tube(.061,.13,.002,.035,.016,graphite)
    rod(.012,.06,.04,.012,.06,.058,.092,steel,'metal');rod(.012,.06,.058,.012,.06,.076,.084,black)
    box(.012,.125,.045,.043,.009,.002,white);ball(-.039,.09,.05,.013,.013,.013,red)
    if(monitor){
      box(0,.172,0,.031,.066,.039,black);soft(0,.26,0,.237,.124,.032,dark)
      for(let j=-7;j<=7;j++)box(j*.012,.26,.017,.006,.065,.003,black)
    }
  })
}

function cameraRack(){
  shelving(3.44,[.2,.96,1.49,2.19])
  for(const [i,title] of ['PL','EF','RF'].entries()){
    const x=-1.222+i*.984
    box(x,1.438,.37,.156,.062,.006,pink)
    plane(x,1.438,.374,.115,.058,pink,'glow',title)
    for(let j=0;j<8;j++){
      const n=i*8+j,tele=n===22||n===13
      optic(x-.345+j%4*.229,j<4?.18:-.093,tele?.419:.139+(n*7%6)*.029,tele?.16:.119+(n%4)*.016,tele?white:dark,i===0?0x5171ca:red)
    }
  }
  for(let j=0;j<4;j++)soft(1.408,1.522+j*.054,.048,.346,.052,.328,black)
  ring(1.408,1.706,.225,.16,graphite)
  for(let j=0;j<12;j++)body(-1.49+j%6*.222,j<6?.21:-.032,j===8||j===11)
  for(let j=0;j<3;j++)cameraBody(.153+j*.478,1.106,-.077,.11-j*.13)
  for(let j=0;j<4;j++)flightCase(-1.22+.8*j,.2,.005,.708,j===1?graphite:dark)
  for(let j=0;j<6;j++)bin(-1.4+j*.55,2.19,-.03,.423+j%2*.045,j%2?green:orange)
  tape(-.94,.91,.37,.226,pink);tape(.66,.91,.37,.127,pink)
  coil(-1.69,1.42,.417,.288,0x057ce1)
}

function accessories(){
  shelving(2.48,[.21,.81,1.46,2.14])
  flightCase(.743,.21,.01,.797);bin(.033,.21,.04,.49,green)
  for(let j=0;j<3;j++)flightCase(-.678,.21+j*.171,.02,.368)
  for(let j=0;j<5;j++){
    const x=-.916+j*.44
    if(j===1)headphones(x,.81,.049)
    else if(j===2||j===4)bin(x,.81,.083,.403,orange)
    else {
      soft(x,.886,.042,.36,.15,.371,black)
      for(let k=0;k<=j;k++){
        const a=x-.093+k*.063
        rod(a,.992,.23,a,.992,-.12,.042,graphite);ball(a,.992,.204,.062,.068,.133,black)
      }
    }
    if(j>0)flightCase(x+.076,1.46,.101,.341)
    bin(x,2.14,-.033,.39,j%2?orange:green)
  }
  for(const x of [-1.05,-.874,-.698])for(let j=0;j<3;j++){
    const y=1.52+j*.12
    box(x,y,0,.167,.116,.376,0xc3c3c6);box(x,y,.19,.137,.082,.009,graphite)
    tape(x,y+.032,.198,.097,j===2?orange:lime)
  }
  bin(.48,1.62,.046,.327)
  soft(-1.22,1.767,.405,.293,.233,.124,0x6f774d);tape(-1.22,1.791,.473,.092,white)
  for(const y of [.758,1.41,2.09])tape(.155,y,.371,.123,orange)
}

function chargingBench(){
  desk(0,0,3.03,.85,oak,.89)
  box(0,.894,0,1.386,.008,.741,graphite)
  for(let j=0;j<4;j++){
    const x=.32*j+.171
    box(x,.924,.124,.292,.06,.311,black);tape(x,.923,.282,.098,green)
    for(let k=0;k<3;k++){
      const a=x+(k-1)*.089,h=j<2?.168:.096
      soft(a,.954+h/2,.129,.078,h,.117,dark);box(a,.982,.19,.033,.012,.004,lime,'glow')
      for(let i=0;i<4;i++)box(a,.999+i*.008,.19,.043,.003,.003,black)
    }
    group(x,.906,-.205,0,()=>ring(0,0,0,.22,j===2?white:black),H)
    rod(x,.93,.08,x-.055,.903,-.24,.008,black);rod(x-.055,.903,-.24,x+.07,1.184,-.412,.008,black)
    box(x+.07,1.184,-.413,.077,.11,.025,steel);box(x+.07,1.184,-.388,.039,.045,.042,black)
  }
  for(let j=0;j<3;j++)bin(-1.22,.89+j*.19,-.117,.397,green)
  for(const i of sides)rod(-.195,.919,i*.068,-.549,.919,i*.068,.032,steel,'metal')
  ball(-.933,.934,.251,.142,.093,.107,red);rod(-.893,.951,.24,-.81,.971,.212,.018,black)
  flightCase(.587,.02,0,.771);bin(-.568,.02,0,.636,green)
}

function gear(){
  group(4.903,0,3.152,-H,()=>interiorGlass(4.514,.185))
  group(2.95,0,.555,0,accessories)
  group(4.46,0,2.91,-H,cameraRack)
  group(.546,0,3.018,H,chargingBench)
  for(let j=0;j<2;j++){
    box(.902,1.69-j*.416,.104,1.41,.059,.033,black)
    for(let k=0;k<4-j;k++)coil(.349+k*.332,1.586-j*.416,.149,.26-.063*(k%2),!j&&(k===1||k===2)?red:black)
  }
  for(let j=0;j<3;j++){
    const x=.557+j*.357,h=.893-j*.118
    tripod(x,.667,h,.158);soft(x,h+.099,.667,.118,.082,.141,dark);rod(x,h+.084,.669,x+.04,h-.206,.892,.017)
  }
  group(3.89,0,5.81,-.274,()=>{
    furniture(0,0,1.271,.708)
    for(const i of sides)for(const j of sides){
      const x=i*.55,z=j*.274
      tube(x,.59,z,.036,.91,steel,'metal');rod(x,.095,z-.037,x,.095,z+.037,.178,black)
      rod(x,.115,z-.04,x,.115,z+.04,.078,steel,'metal')
    }
    for(const y of [.221,.954]){
      box(0,y,0,1.249,.056,.706,black);box(0,y+.029,0,1.174,.011,.646,graphite)
      for(const i of sides)box(i*.609,y+.049,0,.029,.08,.698,dark)
    }
    flightCase(0,.256,0,.948);bin(-.453,.989,0,.247,green)
    const rig=moving(.053,1.135,-.094,()=>cameraBody(0,0,0))
    let raised=false
    action(.053,1.293,.004,'Pick up the camera rig',()=>{
      raised=!raised;rig.position.y=raised?1.56:1.135;rig.rotation.y+=raised?1.19:-1.19
      return raised?'Rig ready to shoot':'Rig back on the cart'
    },rig)
  })
  group(.512,0,6.97,H,()=>{
    furniture(0,0,2.475,.708)
    for(const i of sides)for(const j of sides)tube(i*1.176,.455,j*.303,.068,.91,steel)
    for(const y of [.173,.892]){
      box(0,y,0,2.475,.06,.704,steel)
      for(let j=0;j<39;j++)box(-1.164+j*.061,y,.353,.032,.032,.003,0x65676b)
    }
    crate(.745,.03,.922,.467);crate(-.652,.017,.203,.663)
    flightCase(.366,.203,0,.693);box(-.487,1.04,0,.837,.236,.352,white);box(-.487,1.163,0,.481,.012,.082,black)
  })
}

function phoneTray(){
  box(0,0,0,1.177,.033,.644,dark)
  for(const i of sides)box(i*.579,.048,0,.025,.095,.645,steel)
  box(0,.049,.31,1.157,.105,.018,0x789598,'glass');box(0,.103,.31,1.16,.011,.019,steel)
  const finishes=[steel,0x1a1a1a,0xde8865,0x8dacc1,black,white,0x627556,0x979396,0x127c97,0x302948,red,0xefd4a7]
  for(let row=0;row<4;row++){
    const x=-.49+row*.215
    for(let i=0;i<18-row;i++){
      const z=.262-i*.03,h=.138+(i*11+row)%5*.006,c=finishes[(row*5+7*i)%12]
      box(x,h/2+.017,z,.084,h,.016,c,'metal')
      box(x,h/2+.017,z+.009,.079,h-.008,.003,0x14181d)
      box(x+.022,h+.006,z-.011,.032,.013,.007,black)
    }
    for(const i of sides)rod(x+i*.051,.092,-.31,x+i*.051,.092,.292,.006,black)
  }
  for(let j=0;j<3;j++)for(const i of sides)phone(.34+i*.067,.017,.192-j*.193,j===1?red:steel,i*.048)
  box(.273,.049,.193,.072,.009,.146,black)
  group(.273,.055,.193,0,()=>ring(0,0,0,.058,0xbb6e4f),H)
}

function archiveBay(){
  for(const y of [.328,.646,1.049,1.35])box(0,y-.014,0,1.218,.028,.65,dark)
  for(let j=0;j<5;j++){
    if(j<4)headphones(-.438+j*.288,.328,.059)
    soft(-.456+j*.223,.194,.049,.21,.202,.28,j%2?0x484447:black)
    for(let k=0;k<[8,0,2,7,10][j];k++){
      const x=-.457+j*.229,z=.12-.033*(k%3)
      group(x,1.35+k*.077,z,.048*Math.sin(k*4+j),()=>{
        const c=[white,0xdddadd,black,0xeeeeee,0x39373d,0xb9b5c3,white][(k+j*2)%7]
        box(0,.038,0,.201,.074,.316,c)
        box(0,.029,.159,.067,.01,.003,c===white?steel:white)
        if(k%3===0)box(.078,.044,.16,.023,.023,.004,j%2?green:steel)
      })
    }
  }
  for(let j=0;j<4;j++)group(-.299+j*.048,1.558,.089,0,()=>box(0,0,0,.041,.416,.298,j%2?white:0xb09ead),0,-.14)
  box(0,1.074,.037,1.14,.049,.59,steel)
  for(let j=0;j<7;j++){
    const x=-.49+j*.156
    soft(x,1.129,-.032,.139,.062,.22,j%3?black:0xb97452)
    group(x,1.12,.185,0,()=>ring(0,0,0,.116,j%2?dark:white),H)
    box(x,1.126,.245,.046,.039,.037,j%2?steel:dark)
  }
}

function droneBay(){
  for(const y of [.703,1.46])box(0,y-.017,0,1.218,.034,.65,dark)
  for(const i of sides){
    for(let j=0;j<2;j++){
      box(i*.304,.222+j*.305,.022,.581,.287,.585,0x252528)
      box(i*.304,.353+j*.305,.316,.146,.019,.004,black)
    }
    flightCase(i*.305,1.46,.036,.542)
    soft(i*.305,1.885,.038,.382,.338,.341,graphite)
    box(i*.305,1.967,.21,.269,.035,.015,dark)
  }
  box(.261,.913,0,.56,.42,.511,black);print(.261,1.067,.258,.335,.099,'META QUEST 3S')
  print(.261,.997,.258,.219,.054,'XBOX EDITION')
  soft(.261,.864,.259,.317,.112,.007,0x103625);soft(.261,.86,.265,.272,.088,.006,0x1b1e20)
  for(const i of sides)ball(.261+i*.096,.871,.27,.022,.018,.008,0x5ba64f)
  soft(.25,1.188,.09,.342,.136,.172,white);soft(.25,1.194,.177,.307,.097,.048,dark)
  group(-.312,.779,.056,.166,()=>{
    soft(0,0,0,.157,.13,.241,graphite);rod(0,0,.119,0,0,.16,.071,black)
    for(const i of sides)for(const j of sides){
      rod(0,0,0,i*.166,.037,j*.161,.027,dark);tube(i*.166,.052,j*.161,.047,.049,steel)
      group(i*.166,.08,j*.161,i*j*.52,()=>soft(0,0,0,.192,.011,.023,black))
    }
  })
}

function wardrobe(){
  furniture(0,.3,2.6,1.372)
  box(0,1.21,-.342,2.6,2.42,.035,black)
  for(const i of [-1,0,1])box(i*1.265,1.21,0,.044,2.42,.702,dark)
  for(const y of [.053,2.393])box(0,y,0,2.602,.056,.793,steel)
  group(-.63,0,0,0,archiveBay);group(.63,0,0,0,droneBay)
  for(let j=0;j<6;j++){
    if(j===2||j===3)continue
    for(let k=0;k<[2,3,0,0,1,2][j];k++)bin(-1.055+.42*j,2.421+k*.166,0,.362,j===0?orange:lime)
  }
  ball(-.253,2.522,.051,.246,.225,.219,0x71d32c)
  for(const i of sides)ball(-.253+i*.053,2.547,.154,.118,.073,.041,black,'metal')
  ball(-.253,2.512,.177,.046,.042,.042,orange)

  function panel(z){
    return moving(.63,0,z,()=>{
      box(0,1.225,0,1.282,2.346,.034,0xdddde0,'metal')
      for(let j=0;j<4;j++)box(0,.347+.585*j,.02,1.249,.565,.016,0x2b2224,'wood')
    })
  }
  const front=panel(.45),rear=panel(.391),tray=moving(-.63,.766,.619,phoneTray)
  let view=0
  action(.014,1.578,.503,'Slide wardrobe doors',()=>{
    view=(view+1)%3
    front.position.x=view===0?.63:-.63;rear.position.x=view===1?-.63:.63
    tray.position.z=view===0?.619:0
    return ['Phones, headphones and review boxes','Drone kits, batteries and VR gear','Wardrobe closed'][view]
  })

  const tub=moving(.244,2.421,.028,()=>{
    box(0,.01,0,.438,.02,.363,steel)
    for(const i of sides){
      box(i*.213,.093,0,.012,.177,.373,0x94a9bd,'glass')
      box(0,.093,i*.181,.438,.177,.012,0x94a9bd,'glass')
      box(0,.181,i*.181,.448,.012,.019,0xd7dde1);box(i*.213,.181,0,.019,.012,.362,0xd7dde1)
    }
    tape(0,.105,.19,.159,green)
    for(let j=0;j<4;j++)for(const i of sides){
      const x=-.148+j*.098,z=i*.084
      soft(x,.034,z,.081,.026,.142,j%3?black:white);tube(x-.024,.049,z-.049,.016,.008,dark)
      box(x,.049,z,.041,.003,.029,lime);box(x,.051,z,.025,.002,.004,black)
    }
  })
  let down=false
  action(.229,2.566,.232,'Inspect the iPhone bin',()=>{
    down=!down;tub.position.y=down?1.138:2.421;tub.position.z=down?.843:.028
    return down?'The labeled iPhones from the retrospective':'iPhones back on top'
  },tub)
}

function lunch(){
  group(1.244,0,6.816,H,()=>{
    desk(0,0,3.272,1.123,0x686566)
    for(const i of sides){
      box(i*.54,.751,0,.008,.003,1.12,graphite)
      for(let j=0;j<4;j++)group(-1.21+j*.797,0,i*.81,i<0?PI:0,()=>{
        const c=i===-1&&j>1?0x308897:0x49474a
        furniture(0,0,.537,.532);soft(0,.448,0,.558,.112,.507,c,'fabric');soft(0,.669,.206,.563,.44,.104,c,'fabric')
        for(const k of sides){
          soft(k*.243,.558,.01,.076,.223,.436,c,'fabric')
          for(const t of sides)rod(k*.212,.017,t*.204,k*.162,.404,t*.15,.035,oak)
        }
      })
    }
    for(let j=0;j<10;j++){
      const x=-.183+j%5*.098,z=-.15+Math.floor(j/5)*.107,h=.117+j%4*.021,c=[red,0xe5a211,0x74190c,green][j%4]
      tube(x,.75+h/2,z,.075,h,c);tube(x,.811,z,.076,.051,white)
      tube(x,.771+h,z,.035,.046,j%2?red:lime)
    }
    group(.845,.754,.064,.193,()=>{
      box(0,.049,0,.37,.098,.255,0xc59062);box(0,.1,0,.34,.012,.216,0xe1bb82)
      group(0,.192,-.207,0,()=>box(0,0,0,.37,.261,.012,ply),-.69)
      for(let j=0;j<6;j++)ball(-.119+j%3*.116,.122,-.053+Math.floor(j/3)*.103,.107,.069,.087,j%2?0x985020:0xc9853a)
    })
    for(let j=0;j<4;j++)group(-1.177+j*.176,.762,.097*j-.16,j*.527,()=>soft(0,0,0,.139,.018,.216,colors[6-j]))
    phone(-.402,.75,.339,black,.19);tube(1.287,.819,-.29,.078,.137,orange);tube(1.287,.89,-.29,.077,.006,steel,'metal')
  })
}

function devices(){
  group(4.899,0,3.88,-H,()=>interiorGlass(4.584,1.395))
  group(.096,0,2.888,H,()=>{
    box(0,2.067,.013,3.681,1.947,.021,white)
    for(const i of sides)for(let j=0;j<5;j++)box(-1.818+j*.909,2.067+i*.955,.034,.047,.093,.007,0x385db9)
  })
  // A local frame keeps the two sliding leaves and the pull-out tray in cabinet coordinates.
  moving(2.49,0,.534,wardrobe)
  group(.964,0,.446,.114,()=>{
    furniture(0,0,.618,.52)
    for(const i of sides)rod(i*.25,.025,.193,i*.25,2.231,-.16,.082,0x0681bc)
    for(let j=0;j<7;j++)box(0,.276+j*.286,.154-j*.045,.483,.044,.106,steel,'metal')
    box(0,2.209,-.156,.601,.097,.162,black)
  })
  tripod(.614,1.35,1.799,.407)
  group(.614,2.034,1.35,.673,()=>{
    box(0,-.165,0,.641,.03,.04,black);box(0,-.2,0,.034,.086,.036,black)
    box(0,0,0,.581,.248,.148,steel);box(0,0,.079,.536,.197,.014,white,'glow')
    for(const i of sides)box(i*.304,-.04,0,.052,.328,.172,0x0277c5)
    rod(-.153,-.165,0,-.153,-.345,-.114,.013,black);coil(-.153,-.345,-.114,.14,black)
  })
  tripod(4.404,1.063,1.545,.468);soft(4.404,1.754,1.063,.192,.318,.166,dark)
  sofa(.577,3.207,H,0x228a9f);sofa(4.403,3.4,-H,0x534e4d)
  for(let j=0;j<4;j++)box(2.5,.008,2.335+j*.635,3.851,.016,.635,[0x388da0,0xb43878,0xdba41d,0x5d954b][j])
  group(1.896,0,3.372,H,()=>{
    furniture(0,0,1.396,.631)
    for(const y of [.186,.404])box(0,y,0,1.397,.039,.634,oak,'wood')
    for(const i of sides){
      box(i*.681,.299,0,.036,.212,.633,oak,'wood')
      for(const j of sides)rod(i*.498,.035,j*.231,i*.586,.18,j*.232,.028,black)
    }
    body(-.236,.064,false,.424)
    soft(.296,.439,0,.371,.027,.256,steel,'metal');soft(.296,.55,-.146,.371,.228,.018,graphite)
  })
  lunch()
}

function casket(){
  const enamel=0xac0e23,satin=0xfff9f6
  furniture(0,0,2.513,.912)
  soft(0,.155,0,2.486,.254,.867,enamel)
  for(const i of sides){
    soft(i*1.173,.386,0,.146,.485,.864,enamel);soft(0,.392,i*.371,2.488,.489,.13,enamel)
    soft(i*1.096,.492,0,.144,.261,.716,satin);soft(0,.497,i*.313,2.156,.262,.112,satin)
  }
  soft(0,.295,0,2.145,.213,.573,satin);soft(-.784,.463,0,.433,.128,.545,white)
  for(const i of sides){
    rod(i*.161,.346,.515,i*1.058,.346,.515,.039,steel,'metal')
    for(const k of [.203,.606,1.012]){
      box(i*k,.37,.472,.084,.108,.101,steel,'metal');ball(i*k,.372,.525,.071,.085,.037,white,'metal')
    }
  }
  const lids=sides.map(i=>moving(i*.62,.639,-.437,()=>{
    soft(0,.061,.435,1.236,.133,.87,enamel);soft(0,.138,.435,1.171,.213,.811,enamel)
    soft(0,-.007,.438,1.139,.034,.773,satin)
    for(const k of sides){
      soft(0,-.033,.435+k*.349,1.126,.096,.082,white);soft(k*.537,-.033,.435,.082,.095,.763,white)
    }
    if(i===-1)for(let j=-12;j<=12;j++)rod(j*.013,-.022,.139,j*.04,-.022,.732,.017,0xe4dadd)
  }))
  for(const lid of lids)lid.rotation.x=-1.702
  let open=true
  action(0,.805,.361,'Open or close the casket',()=>{
    open=!open;for(const lid of lids)lid.rotation.x=open?-1.702:0
    return open?'Lids open':'Casket closed'
  })
}

function lampShelf(){
  const y=1.672
  // Two tiers of small lights, display pieces and costume props.
  shelving(3.104,[.19,.921,y])
  for(const h of [.138,.869,1.62])for(const i of sides)tape(i*.77,h,.371,.24,green)
  crate(-1.134,0,.19,.523);bin(-.529,.19,0,.504,green);flightCase(.086,.19,.021,.604)
  box(.819,.371,-.02,.661,.362,.508,0xeadfcd)
  for(let j=0;j<9;j++)box(.66+j*.038,.455,.236,.019,.065,.003,graphite)
  // Pink ring light, desk lamps, red mushroom shade and a pair of white display cubes.
  ring(-1.299,y+.239,.062,.461,0xf8c5b7,'metal');tube(-1.299,y+.017,.058,.258,.034,white)
  box(-.974,y+.204,-.075,.155,.407,.166,0x254790)
  tube(-.833,y+.043,.182,.121,.085,white);ball(-.833,y+.158,.182,.111,.217,.111,steel,'metal')
  tube(-.58,y+.022,0,.246,.044,black);rod(-.615,y,0,-.65,y+.39,0,.016);rod(-.65,y+.39,0,-.49,y+.429,.048,.015)
  box(-.487,y+.369,.047,.173,.153,.173,black,'paint','shade')
  tube(-.277,y+.02,.165,.166,.04,black);tube(-.277,y+.15,.165,.021,.246,dark)
  rod(-.277,y+.297,.148,-.277,y+.297,.19,.137,dark)
  tube(.004,y+.016,.029,.239,.032,red);tube(.004,y+.181,.029,.044,.35,red)
  ball(.004,y+.376,.029,.315,.228,.315,white);ball(.004,y+.421,.029,.326,.176,.326,red,'metal')
  for(let k=0;k<2;k++){
    const h=y+.146+k*.292
    soft(.352,h,.06,.287,.289,.287,0xeae6e0)
    for(const i of sides)for(const j of sides)soft(.352+i*.098,h+j*.098,.182,.094,.094,.077,white)
    ring(.352,h,.207,.189,graphite);ring(.352,h,.213,.151,0xef9faf)
    ball(.352,h,.215,.084,.084,.012,0xffb6c8)
  }
  for(const i of sides){
    const x=.918+i*.193
    box(x,y+.093,0,.373,.186,.229,i===1?dark:white)
    for(let j=0;j<32;j++){
      const a=x+(j%8-3.5)*.036,b=.029*(Math.floor(j/8)-1.5)
      rod(a,y+.152,b,a+.083*Math.cos(j*34),y+(i===1?.651:.338)+.108*Math.cos(j*9),b+.051*Math.sin(j*5),.015,j%2?0x46822f:0x719c42)
    }
  }
  ball(1.426,1.932,.266,.208,.303,.125,0x902237)
  for(const i of sides)ball(1.426+i*.046,1.954,.325,.047,.023,.015,white)
  for(const [x,h,c] of [[-1.506,1.426,black],[-1.496,1.928,0x6b8138],[-1.124,1.076,steel]]){
    const z=x<-1.2?.396:.085
    ball(x,h,z,.36,.316,.361,c,'metal');soft(x,h-.017,z+.143,.295,.108,.067,c===steel?black:0x483a14,'metal')
    for(const i of sides)ball(x+i*.134,h-.045,z+.081,.072,.146,.129,c)
  }
  for(let j=0;j<3;j++)box(-.77+j*.049,1.086,.025,.047,.33,.33,[0x806240,ply,0x2e4783][j])
  box(-.413,1.102,.013,.359,.361,.352,ply);rod(-.413,1.103,.189,-.413,1.103,.199,.237,0x8e3b1e)
  rod(-.413,1.103,.198,-.413,1.103,.202,.179,black)
  tube(-.719,.934,.25,.176,.024,0xffc429);tube(-.719,.999,.25,.117,.119,0xffcb13);ring(-.655,1.004,.25,.084,0xffcb13)
  group(.165,1.215,.115,-.135,()=>{
    box(0,0,0,.479,.59,.027,0x0f7450)
    for(let i=-4;i<=4;i++){
      const a=i*.047,b=.177*Math.sin(i*4)
      box(a,(b+.234)/2,.015,.003,.234-b,.002,0x93c59a);rod(a,b,.016,-a,-.209,.016,.004,0xa1c9a5)
      box(a,b,.017,.018,.018,.003,white)
    }
  },-.164)
  for(let j=0;j<6;j++)ring(-.112+j*.088,1.003,.291,.129,j%2?0x599ebf:0xd7ac49)
  for(let j=0;j<3;j++){
    soft(.696,1.001+j*.161,-.026,.414,.16,.423,j===1?white:black)
    box(.696,.997+j*.161,.188,.361,.022,.029,graphite)
  }
  soft(1.169,1.004,.15,.302,.102,.162,0xf2b41e);soft(1.196,1.069,.15,.165,.075,.14,black)
  for(const i of sides)rod(1.168+i*.095,.969,.079,1.168+i*.095,.969,.243,.091,black)
  for(let j=0;j<3;j++){
    const x=1.012+j*.144
    tube(x,1.062,-.099,.108,.282,steel,'glass');tube(x,1.22,-.099,.064,.052,black)
  }
}

function printer(){
  const amber=0xf55e17
  desk(0,0,.907,.883,steel,.744)
  box(0,.818,0,.727,.148,.702,black);box(0,1.164,-.329,.703,.584,.045,dark)
  for(const i of sides){
    for(const j of sides){
      box(i*.334,1.392,j*.32,.05,1.137,.056,black)
      rod(i*.303,.888,j*.314,i*.303,1.447,j*.314,.017,steel,'metal')
      if(j===1)box(i*.335,1.152,.35,.009,.554,.004,amber)
    }
    box(i*.331,1.696,0,.026,.472,.611,0x6f747d,'glass')
    box(i*.333,1.927,0,.047,.056,.633,dark)
    for(let j=0;j<2;j++){
      const y=1.039+j*.266,z=-.074+j*.094
      rod(i*.323,y,z,i*.48,y,z,.028,black)
      rod(i*.357,y,z,i*.453,y,z,.202,[0xc3c9cf,green,0xdc721c,black][j+(i===1?2:0)])
      for(const k of [.357,.454])rod(i*k,y,z,i*(k+.008),y,z,.228,graphite)
      rod(i*.413,y,z,i*.413,y,z-.162,.008,black);rod(i*.413,y,z-.162,i*.294,1.395,-.197,.008,black)
    }
  }
  box(0,1.445,0,.72,.069,.706,black);print(.218,1.444,.354,.198,.065,'PRUSA XL')
  box(0,1.704,.33,.619,.438,.019,0x8396a6,'glass');box(0,1.951,0,.715,.043,.693,black)
  for(let j=0;j<5;j++){
    const x=-.215+j*.109
    box(x,1.587,-.237,.085,.177,.095,dark);box(x,1.553,-.182,.061,.022,.015,amber)
    rod(x,1.666,-.237,x*.512,1.923,-.078,.012,black)
  }
  group(-.101,.821,.404,0,()=>{
    box(0,0,0,.208,.128,.052,dark);box(-.019,0,.028,.138,.093,.003,0x314a59,'glow')
    box(-.031,.018,.031,.094,.011,.002,amber,'glow');rod(.077,0,.027,.077,0,.043,.033,steel)
  },-.445)
  const bed=moving(0,1.259,0,()=>{
    box(0,0,0,.555,.039,.557,dark);box(0,.025,0,.53,.013,.548,0x807460,'metal')
  })
  const part=moving(0,.972,0,()=>{
    for(let k=0;k<17;k++)group(0,k*.012,0,k*.069,()=>box(0,0,0,.14,.012,.14,amber))
  })
  part.visible=false
  let printed=false
  action(0,1.23,.377,'Run the 3D printer',()=>{
    printed=!printed;bed.position.y=printed?.941:1.259;part.visible=printed
    return printed?'Print finished':'Bed reset'
  })
  bin(0,.015,.013,.568,green)
}

function workshop(){
  group(2.5,0,.102,0,()=>interiorGlass(4.763,.161))
  group(.098,0,6.364,H,()=>interiorGlass(3.544,.164))
  moving(2.476,0,.988,casket)
  group(.54,0,2.928,H,lampShelf)
  group(.747,0,5.143,.818,printer)
  const yellow=0xf2d90c
  group(3.517,0,2.155,.32,()=>{
    furniture(0,0,.458,.458);tube(0,.044,0,.431,.079,yellow);tube(0,.916,0,.069,1.796,yellow)
    ball(0,1.813,0,.069,.069,.069,yellow)
    for(let j=0;j<6;j++)group(0,.983+j*.132,0,j*2.34,()=>{
      const r=.277-j*.024
      rod(0,0,0,r*.78,.018,0,.058,yellow);rod(r*.78,.018,0,r,.079,0,.059,yellow)
      rod(r,.079,0,r,.197,0,.06,yellow);ball(r,.197,0,.061,.061,.061,yellow)
    })
  })
  furniture(4.29,1.263,.425,.425);tube(4.29,.039,1.263,.41,.073,steel);tube(4.29,.866,1.263,.046,1.67,0x34929f)
  box(4.29,1.661,1.263,.584,.384,.542,0xffedcb,'glow')
  group(4.436,0,3.683,-H,()=>{
    shelving(2.916,[.182,.902,1.628])
    for(let j=0;j<3;j++){
      flightCase(-.92+j*.92,1.628,-.032,.782,j===1?graphite:black)
      if(j===1)bin(0,.182,.031,.612,green)
      else crate(-.919+j*.92,.018,.182,.729)
    }
    box(-.603,1.239,0,1.118,.649,.104,black);box(-.603,1.239,.055,1.073,.599,.012,0x1d2127,'metal')
    for(let j=0;j<4;j++)soft(.629,.969+j*.134,.042,.847,.132,.469,j%2?0x444147:black)
    tape(.661,1.572,.371,.206,green)
  })
  group(4.491,0,6.467,-H,()=>{
    furniture(0,0,1.973,.705)
    for(let j=0;j<4;j++)group(-.388+j*.227,.632,.147-j*.072,.042*j,()=>{
      box(0,0,0,.867,1.237,.054,black);plane(0,0,.029,.793,1.151,white,'paint',j%2?'art':'orbitL')
    },-.166)
    for(let j=0;j<4;j++){
      const h=1.547+j*.199
      tube(-.905+j%2*.155,h/2,-.151+Math.floor(j/2)*.159,.139,h,[white,black,0x858385,0xd1b897][j])
      tube(-.905+j%2*.155,h+.001,-.151+Math.floor(j/2)*.159,.089,.006,0x624730)
    }
  })
  plant(.478,6.887,.98);crate(.596,7.667,0,.66);bin(.596,.51,7.667,.441,green)
}

export function store(id){
  if(id===6)gear()
  if(id===7)devices()
  if(id===8)workshop()
}
