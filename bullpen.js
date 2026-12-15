import {PI,H,black,dark,white,steel,red,oak,colors,box,soft,tube,ring,ball,group,rod,plane,print,shadow,furniture,moving,action,viewpoint} from './model.js'
import {desk,chair,keyboard,display,speaker,headphones,tripod} from './gear.js'

const silver=0xd6d6d4, rubber=0x101014, crimson=0xb40024, gold=0xffcf60
const sides=[-1,1]

function cable(points,d=.006,c=rubber){
  for(let i=1;i<points.length;i++)rod(...points[i-1],...points[i],d,c)
}

function badge(x,y,z,s,base){
  for(const i of sides)ball(x+i*s*.21,y,z,s*.57,.001,s*.76,black)
  ball(x+s*.45,y+.0004,z-s*.1,s*.29,.001,s*.29,base)
  group(x+.09*s,y,z-.486*s,-.7,()=>ball(0,0,0,s*.145,.001,s*.33,black))
}

function laptop(x,z,angle,open=false,c=silver){
  group(x,0,z,angle,()=>{
    shadow(0,0,.51,.35,.002)
    soft(0,.006,0,.356,.012,.248,c,'metal')
    box(0,.012,0,.349,.001,.241,rubber)
    soft(0,.012,.123,.065,.004,.003,steel)
    for(const i of sides){
      for(let j=0;j<2;j++)soft(.178*i,.007,-.062+.019*j,.002,.003,.01,rubber)
      box(.178*i,.007,-.094,.002,.004,.018,rubber)
    }
    if(!open){
      soft(0,.015,0,.356,.005,.248,c,'metal');group(0,.0177,0,PI,()=>badge(0,0,0,.039,c))
      return
    }
    box(0,.013,0,.352,.002,.245,c)
    soft(0,.014,.064,.156,.001,.099,steel);soft(0,.0146,.064,.154,.001,.097,c)
    soft(0,.014,-.053,.289,.003,.118,rubber)
    for(let j=0;j<6;j++)for(let i=0;i<15;i++){
      if(j===5&&i>3&&i<10)continue
      box((i-7)*.019,.017,j*.019-.1,.017,.003,.017,dark)
    }
    box(0,.017,-.005,.11,.003,.017,dark)
    group(0,.014,-.117,0,()=>{
      soft(0,.121,0,.356,.242,.006,c,'metal');soft(0,.121,.003,.354,.24,.002,black)
      print(0,.124,.0045,.342,.216,'schedule');soft(0,.23,.005,.032,.007,.001,black)
      group(0,.121,-.0033,0,()=>group(0,0,0,PI,()=>badge(0,0,0,.039,c)),-H)
    },-.27)
  })
}

function handset(x,z,c,kind,angle=0){
  group(x,0,z,angle,()=>{
    shadow(0,0,.107,.19,.001)
    soft(0,.005,0,.078,.01,.158,steel,'metal');soft(0,.01,0,.077,.002,.157,c)
    for(let i=0;i<7;i++)tube((i-3)*.008,.011,.078,.002,.0015,rubber)
    box(.039,.006,-.016,.002,.003,.022,c)
    if(kind==='screen'||kind==='twin'){
      if(kind==='twin')for(const u of [-.026,-.006]){
        tube(u,.013,-.066,.019,.004,steel,'metal');tube(u,.016,-.066,.015,.002,rubber)
      }
      return
    }
    const round=kind==='circle',bar=kind==='bar',a=round||bar?0:-.014
    if(round){
      tube(0,.013,-.042,.065,.005,steel,'metal');tube(0,.016,-.042,.06,.003,rubber)
    }else soft(a,.013,-.05,bar?.069:.043,.006,bar?.028:.044,bar?dark:c)
    for(let j=0;j<3;j++){
      const u=a+(bar?(j-1)*.019:j===2?.01:-.01),v=(round?-.042:-.05)+(bar||j===2?0:j*.021-.01)
      tube(u,.017,v,.019,.003,kind==='clear'?silver:rubber)
      tube(u,.019,v,.013,.002,0x111626,'metal');tube(u-.002,.0202,v-.003,.003,.0005,0x425372)
    }
    tube(.017,.017,-.06,.006,.002,0xffefd0)
    if(kind==='clear')group(0,.012,.018,0,()=>ring(0,0,0,.052,white),H)
  })
}

// The two independent feet and the computer occupy the row behind the keyboard at 6:12.
function displays(){
  const faces=[]
  for(const i of sides)group(.36*i,0,-.231,-i*.085,()=>{
    shadow(0,.021,.32,.34,.002)
    soft(0,.005,.018,.18,.01,.219,silver,'metal')
    box(0,.165,-.077,.18,.32,.021,silver,'metal')
    rod(0,.179,-.087,0,.179,-.065,.041,steel,'metal')
    rod(0,.179,-.088,0,.179,-.064,.031,0x737378)
    rod(0,.354,-.098,0,.354,-.018,.114,steel,'metal')
    soft(0,.36,-.013,.718,.412,.032,silver,'metal')
    box(0,.36,.004,.717,.411,.004,rubber)
    print(0,.36,.0065,.698,.393,'edit')
    faces.push(moving(0,.36,.0075,()=>print(0,0,0,.698,.393,i<0?'orbitL':'orbitR')))
    for(let j=0;j<5;j++)box(-.031+j*.015,.155,.006,.004,.001,.001,0x575755)
    for(let j=0;j<2;j++){
      const a=-i*(.19+j*.027)
      cable([[a,.168,-.025],[a,.111,-.059],[a+i*.044,.045,-.101],[a+.13*i,.008,-.128],[.31*i,.005,-.18]])
    }
  })
  action(.603,.586,-.19,'Switch displays',()=>{
    for(const face of faces)face.visible=!face.visible
    return faces[0].visible?'Desktop wallpaper':'Editing timeline'
  })
  shadow(0,-.221,.34,.36,.002);tube(0,.004,-.221,.174,.008,black)
  soft(0,.05,-.221,.197,.092,.197,silver);badge(0,.0964,-.221,.052,silver)
  for(const x of [-.076,-.059])soft(x,.032,-.122,.01,.004,.002,rubber)
  box(-.029,.032,-.122,.025,.003,.002,black);ball(.072,.032,-.122,.003,.003,.002,white,'glow')
  soft(-.635,.067,-.215,.074,.134,.158,black);box(-.635,.07,-.135,.002,.093,.003,steel)
  for(let i=0;i<14;i++)box(-.635,.134,-.275+.01*i,.065,.002,.004,rubber)
  soft(-.55,.008,-.195,.074,.016,.104,white)
  group(-.55,.068,-.2,0,()=>soft(0,0,0,.067,.121,.014,white),-.34)
  cable([[-.55,.01,-.24],[-.552,.009,-.307],[-.612,.005,-.372],[-.669,.005,-.409]],.005,red)
}

function monitorSpeaker(i){
  group(i*.866,0,-.235,-i*.072,()=>{
    shadow(0,0,.48,.52,.002)
    box(0,.014,0,.238,.028,.315,black);box(0,.042,0,.22,.03,.293,0x464542)
    box(0,.065,0,.24,.018,.316,rubber);ball(0,.025,.16,.039,.015,.005,steel,'metal')
    soft(0,.269,0,.25,.39,.334,0x363639)
    box(0,.269,.166,.245,.385,.004,0x333336)
    for(const [y,d] of [[.217,.211],[.383,.132]]){
      rod(0,y,.166,0,y,.175,d,rubber);ring(0,y,.176,d,0x151518)
      for(let j=0;j<6;j++){
        const a=j*PI/3
        ball(Math.cos(a)*d*.456,y+Math.sin(a)*d*.456,.181,.006,.006,.004,0x424244,'metal')
      }
    }
    rod(0,.217,.174,0,.217,.178,.171,0xd0d0cc)
    rod(0,.217,.178,0,.217,.18,.164,white);ring(0,.217,.181,.061,steel)
    ball(0,.217,.181,.057,.057,.019,0xe9e8e5)
    ball(0,.383,.175,.12,.12,.018,0x212124,'metal');ball(0,.383,.183,.036,.036,.015,rubber)
    rod(0,.099,.166,0,.099,.17,.026,rubber);ring(0,.099,.171,.021,white,'glow')
    for(let j=0;j<3;j++)group(0,.099,.172,0,()=>box(0,0,0,.002,.017,.001,white,'glow'),0,PI*j/3)
    cable([[0,.14,-.16],[0,.072,-.19],[-i*.11,.028,-.196],[-i*.184,.004,-.162]])
  })
}

function audio(){
  for(const i of sides)monitorSpeaker(i)
  group(.624,0,-.17,-.09,()=>{
    shadow(0,0,.31,.31,.003);soft(0,.024,0,.182,.047,.151,dark)
    group(0,.046,0,0,()=>{
      box(0,0,0,.182,.019,.15,0x424246);box(0,.01,-.013,.135,.003,.042,black)
      tube(0,.014,-.015,.057,.024,rubber);tube(0,.029,-.015,.041,.009,silver,'metal')
      for(let j=0;j<6;j++)tube((j-2.5)*.014,.011,.047,.007,.003,white)
      for(const i of sides)for(let j=0;j<5;j++)box(i*.044,.013,-.028+.007*j,.008,.002,.003,j===4?0x5fbb82:0x393c38)
    },.16)
    for(const i of sides){
      rod(i*.068,.022,.075,i*.068,.022,.082,.018,steel,'metal')
      rod(i*.068,.022,.082,i*.068,.022,.083,.011,rubber)
      cable([[i*.04,.028,-.072],[i*.04,.027,-.123],[i*.071,.01,-.152],[.2,.004,-.18]])
    }
    for(let j=0;j<6;j++)box(-.04+j*.015,.022,.076,.005,.004,.002,0x8caf6b,'glow')
  })
  group(1.109,0,-.186,-.12,()=>{
    shadow(0,0,.267,.253,.002);soft(0,.005,0,.154,.01,.156,black)
    soft(0,.136,0,.046,.264,.054,dark);soft(0,.268,0,.083,.023,.066,black)
    for(const i of sides){
      for(let j=0;j<8;j++){
        const a=j*PI/16,b=a+PI/16
        rod(i*.089*Math.sin(a),.2+.091*Math.cos(a),0,i*.089*Math.sin(b),.2+.091*Math.cos(b),0,.014,black)
      }
      rod(i*.09,.209,0,i*.093,.145,0,.011,steel,'metal')
      group(i*.076,.134,.003,0,()=>{
        ball(0,0,0,.046,.118,.087,rubber);ball(.019*i,0,0,.036,.103,.081,0x262729)
        ball(.034*i,0,0,.011,.085,.066,black,'metal');ball(-.021*i,0,0,.008,.075,.052,0x28292b)
      },.19,-i*.18)
    }
  })
  cable([[.688,.023,-.09],[.688,.017,-.058],[.675,.005,-.024],[.705,.005,.015],[.847,.005,.044],[.912,.005,.036],[.931,.005,-.008],[.913,.005,-.04],[.873,.005,-.045],[.845,.005,-.013],[.866,.007,.02],[.91,.008,.021],[.943,.008,-.037],[.96,.006,-.058],[1.071,.005,-.056],[1.044,.008,-.106],[1.021,.087,-.191]])
  cable([[1.071,.005,-.056],[1.173,.013,-.11],[1.196,.087,-.17]],.004)
}

function controls(){
  soft(-.269,.003,.224,.162,.006,.115,steel,'metal');soft(-.269,.006,.224,.16,.002,.114,rubber)
  group(-.018,0,.224,0,()=>{
    shadow(0,0,.449,.221,.002);soft(0,.013,0,.317,.026,.135,0x2b2b2e)
    const rows=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,2,1],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.5,1],[1.75,1,1,1,1,1,1,1,1,1,1,1,2.25,1],[2.25,1,1,1,1,1,1,1,1,1,1,1.75,1,1],[1.25,1.25,1.25,6.25,1,1,1,1,1,1]]
    rows.forEach((row,j)=>{
      let u=-.152
      row.forEach((size,k)=>{
        const x=u+size*.0095,z=(j-2.5)*.0194-(j===0?.005:0)
        u+=size*.019
        const c=(!j&&!k||j===1&&k===13)?red:!j&&(k>=1&&k<=4||k>=9&&k<=12)?white:j&&k&&k<row.length-2&&j<5?0x616165:0x2c2c30
        box(x,.03,z,size*.019-.001,.009,.018,c);box(x,.036,z,size*.019-.004,.004,.015,c)
        if(!j&&!k)plane(x,.0384,z,.01,.011,white,'glow','brand',-H)
        else if(size<4)box(x-.002,.0382,z-.002,size>.999&&size<1.1?.003:.006,.0004,.0014,c===white?black:silver)
      })
    })
  })
  soft(.439,.002,.239,.482,.004,.405,crimson,'fabric')
  for(let j=0;j<8;j++)box(.605+j*.006,.0045,.414,.004,.001,.004+(j%3)*.002,0xf2aeb3)
  group(.415,.005,.226,-.17,()=>{
    shadow(0,0,.147,.215,.001);ball(-.007,.017,.007,.084,.027,.119,white)
    ball(-.011,.022,0,.067,.035,.105,dark);ball(.006,.026,.005,.063,.054,.12,white)
    for(const i of sides)soft(i*.015+.003,.036,-.035,.028,.016,.052,0xe8e8e8)
    rod(-.001,.044,-.034,.007,.044,-.034,.017,steel,'metal');tube(.004,.053,-.014,.006,.002,red)
    rod(-.031,.033,-.014,-.031,.033,.008,.009,steel,'metal')
  })
}

function reviewMat(){
  soft(-.956,.002,.239,.49,.004,.42,crimson,'fabric')
  group(-.853,.005,.214,0,()=>{
    for(let j=0;j<6;j++)handset((j%3-1)*.085,j<3?-.084:.093,[dark,black,white,0xbab0cf,0x17171c,0xefe9e3][j],['bar','twin','bar','twin','screen','twin'][j],j===4?-.035:.013)
    group(-.261,0,.05,-.31,()=>{
      tube(0,.005,-.025,.154,.009,0x617a27);tube(0,.011,-.025,.151,.004,0x171d13)
      soft(0,.009,.086,.033,.017,.105,oak,'wood');soft(0,.018,.086,.027,.003,.095,black)
    })
    for(let i=0;i<3;i++)soft(-.25,.009,-.153+i*.027,.093,.015,.019,black)
    box(.102,.002,.198,.022,.004,.03,black);box(.102,.005,.202,.018,.002,.01,0x3878ae)
  })
  group(-.663,0,.155,0,()=>{
    shadow(0,0,.135,.143,.001);tube(0,.086,0,.074,.172,white)
    tube(0,.179,0,.075,.042,steel,'metal');tube(0,.2,0,.073,.008,black)
    tube(0,.215,0,.071,.023,black);tube(-.015,.236,0,.034,.022,rubber)
    group(.002,.076,.036,0,()=>box(0,0,0,.041,.027,.003,red),0,.38)
    box(-.011,.107,.036,.014,.023,.003,black);ball(.011,.078,.038,.013,.013,.003,white)
  })
  tube(-.567,.001,.066,.067,.002,white);box(-.567,.002,.053,.054,.001,.013,red);box(-.567,.002,.078,.053,.001,.009,0x33548b)
}

function poweredDesk(w,d,h,frame,pro=false){
  furniture(0,0,w,d)
  const top=pro?.00635:.028
  if(pro)box(0,h-top/2,0,w,top,d,white)
  else soft(0,h-top/2,0,w,top,d,white)
  box(0,h-top-.041,0,w-.4,.082,.114,frame)
  for(const i of sides){
    const x=(w/2-.219)*i
    box(x,.034,0,.094,.046,d*.87,frame);box(x,h-top-.021,0,.098,.042,d*.8,frame)
    for(const k of sides)box(x,.015,k*d*.372,.075,.028,.068,rubber)
    for(const z of pro?[-.286,.286]:[0])for(let j=0;j<3;j++)box(x,.047+(.5+j)*(h-.09-top)/3,z,.078+j*.006,(h-.089-top)/3,.092+j*.006,frame)
    shadow(x,0,.28,d*1.2)
    tube(i*(w/2-.55),h+.001,-d/2+.073,.072,.003,dark)
  }
  soft(w/2-.287,h-top-.021,d/2-.031,.156,.042,.064,rubber)
  for(let j=0;j<5;j++)box(w/2-.327+j*.022,h-top-.021,d/2+.001,.008,.004,.002,j?steel:0x54a999)
}

function editingDesk(){
  poweredDesk(2.438,.965,.75,black,true)
  group(0,.75,0,0,()=>{
    displays();audio();controls();reviewMat();laptop(1.014,.326,-.018)
  })
  for(const [a,b,sag] of [[-.88,-.24,.28],[-.76,-.1,.33],[-.38,.29,.44],[.15,-.17,.39],[.34,.87,.19],[.83,.69,.35]]){
    const loop=[]
    for(let j=0;j<=12;j++){
      const t=j/12
      loop.push([a+(b-a)*t,.744-sag*Math.sin(t*PI),-.374+.118*Math.sin(PI*t+a)])
    }
    cable(loop,.007)
  }
  cable([[-.17,.72,-.31],[-.12,.53,-.35],[-.21,.084,-.37],[-.31,.022,-.4],[-.86,.019,-.532],[-1.23,.022,-.38]],.011)
  furniture(-1.188,.047,.25,.45);soft(-1.188,.275,.047,.242,.55,.441,rubber)
  soft(-1.188,.483,.202,.123,.143,.15,steel,'metal');box(-1.188,.43,.279,.12,.006,.003,dark)
  furniture(1.195,-.124,.231,.31);soft(1.195,.132,-.124,.231,.259,.31,black)
  box(1.195,.264,-.124,.208,.014,.284,0x09090b)
}

function meshChair(){
  furniture(0,0,.61,.603)
  tube(0,.262,0,.068,.369,black);tube(0,.38,0,.051,.108,steel,'metal')
  for(let j=0;j<5;j++)group(0,0,0,.26+j*PI*2/5,()=>{
    rod(0,.155,0,0,.106,.335,.047,0x343536)
    tube(0,.085,.333,.03,.055,black)
    for(const i of sides)rod(.005*i,.047,.345,.029*i,.047,.345,.075,rubber)
    rod(-.03,.047,.345,.03,.047,.345,.041,dark);shadow(0,.345,.153,.155)
  })
  soft(0,.403,.01,.32,.087,.339,rubber);soft(0,.464,0,.526,.072,.489,black)
  soft(0,.498,0,.485,.042,.482,0x363537,'fabric')
  for(const i of sides){
    rod(.152*i,.422,.088,.296*i,.439,.074,.048,black)
    rod(.296*i,.439,.074,.294*i,.651,.103,.046,dark)
    soft(.294*i,.672,.035,.081,.04,.265,rubber)
    rod(.196*i,.423,-.118,.196*i,.404,.133,.018,black)
    ball(.213*i,.414,.128,.035,.061,.061,dark)
  }
  group(0,.788,.236,0,()=>{
    soft(0,.177,0,.515,.207,.052,0x252529,'fabric')
    soft(0,.172,-.024,.5,.19,.022,0x39383b,'fabric')
    for(let j=0;j<14;j++){
      const t=j/13,w=.474-.092*Math.sin(PI*t),y=.074-.023*j,z=-.04*Math.sin(t*PI)
      soft(0,y,z,w,.019,.032,0x303134)
      box(0,y,z-.018,w*.95,.022,.008,black,'fabric')
    }
    for(const i of sides){
      for(let j=0;j<7;j++)rod(.041*i,.1-.045*j,.072,.206*i,.084-.046*j,.011,.015,black)
      rod(.05*i,.157,.065,.044*i,-.219,.058,.029,black)
      rod(.044*i,-.219,.058,.084*i,-.367,-.101,.039,black)
      rod(.084*i,-.367,-.101,0,-.37,-.259,.035,dark)
    }
    soft(0,-.063,.078,.075,.426,.042,dark);soft(0,.161,.07,.189,.086,.031,black)
    for(let j=0;j<16;j++)box(0,.092-j*.018,.1,.059,.006,.004,black)
  },.18)
}

function swatches(x,y,z,w){
  const rows=[[0x835446,0xddad93,0x6b85ac,0x66764e,0x8d8cbd,0x77c5b7],[0xe5822d,0x5059a5,0xc65161,0x603c6c,0x9fbd41,0xf0a433],[0x273a96,0x44904f,0xb12739,0xffd51d,0xc15795,0x007795],[white,0xcfcfcd,steel,0x666667,0x353638,rubber]]
  box(x,y+.002,z,w,.004,w*.7,black)
  rows.forEach((row,j)=>row.forEach((c,i)=>box(x+w*(i-2.5)*.16,y+.004,z+(j-1.5)*.16*w,w*.143,.001,w*.143,c)))
}

function tower(){
  furniture(0,0,.585,.713)
  box(0,.585,0,.574,1.092,.7,rubber);box(0,1.135,0,.579,.012,.71,0x2b2c2d)
  for(let j=0;j<51;j++)box(0,.062+.021*j,.355,.577,.012,.017,0x2b2b2c)
  for(const i of sides)for(const k of sides)tube(i*.227,.033,k*.29,.054,.062,black)
  for(let j=0;j<3;j++)group(-.175+.171*j,1.141,-.182,.025-.095*j,()=>{
    const c=j===2?black:white,face=j===1?gold:c
    for(const i of sides){
      soft(.026*i,.044,0,.046,.088,.049,c);soft(.026*i,.015,.013,.046,.03,.079,c)
      rod(i*.056,.16,0,i*.072,.101,.006,.036,c);ball(i*.073,.094,.009,.035,.041,.039,c)
      ball(.045*i,.252,0,.047,.046,.035,c)
    }
    soft(0,.131,0,.096,.097,.074,c);ball(0,.129,.022,.092,.096,.066,c)
    ball(0,.215,0,.119,.103,.101,face,j===1?'metal':'paint');ball(0,.201,.041,.071,.044,.039,face)
    if(!j)soft(0,.218,.047,.082,.021,.012,gold,'metal')
    else for(const i of sides)ball(.025*i,.219,.046,.009,.009,.007,rubber)
    ball(0,.207,.061,.017,.009,.006,j?black:gold)
  })
  swatches(-.108,1.141,.207,.265)
  soft(.063,1.163,.037,.177,.038,.081,black);soft(.071,1.191,.037,.089,.025,.072,dark)
  for(const i of sides)for(const k of sides)rod(.061*k,1.16,.03*i+.037,.061*k,1.16,.046*i+.037,.033,rubber)
}

function calendar(){
  box(3.016,2.101,.133,1.86,1.056,.096,black)
  plane(3.016,2.101,.183,1.832,1.029,0xacb0ee,'glow','schedule')
  plane(3.016,2.101,.186,1.832,1.029,0x5763bb,'glass')
  cable([[2.487,1.58,.121],[2.466,1.365,.126],[2.404,1.096,.131],[2.41,.797,.117],[2.448,.371,.111]])
  cable([[3.094,1.58,.115],[3.076,1.124,.109],[3.095,.416,.119]])
  for(const x of [6.554,.779]){
    soft(x,1.241,.098,.156,.126,.037,white);box(x,1.253,.118,.099,.059,.003,0x686b64)
    for(let j=0;j<3;j++)box(x-.025+.025*j,1.204,.118,.012,.007,.002,steel)
  }
  group(3.176,0,.727,0,()=>{
    furniture(0,0,.949,.648)
    for(const i of sides){
      box(i*.46,.401,0,.026,.711,.648,white)
      for(const k of sides)tube(.431*i,.033,k*.286,.025,.066,steel,'metal')
    }
    box(0,.386,-.307,.923,.685,.031,white);box(0,.738,0,.926,.024,.649,0xc3c2c3)
    box(0,.226,0,.89,.354,.64,white);box(0,.575,0,.89,.021,.641,white)
    box(.22,.565,.303,.436,.32,.035,white);box(.22,.564,.322,.435,.004,.001,steel)
    for(const y of [.34,.493,.658])soft(y>.4?.21:0,y,.338,.136,.017,.033,white)
    for(let j=0;j<4;j++)box(-.394+j*.087,.471,.166,.08,.127,.221,colors[j])
    for(let j=0;j<3;j++)group(-.224,.812+j*.046,.14-j*.079,0,()=>{
      soft(0,0,0,.327,.022,.127,[black,dark,crimson][j])
      for(let r=0;r<5;r++)for(let k=0;k<15;k++)box(.02*(k-7),.016,.02*(r-2),.018,.01,.016,k===13&&r===1?red:[dark,steel,white][j])
    },.86)
    soft(.106,.77,.046,.085,.04,.29,white);soft(.106,.933,-.086,.083,.359,.044,white)
    soft(.106,1.105,.001,.084,.045,.209,white)
    group(.106,.954,.083,0,()=>{
      soft(.046,0,0,.029,.24,.109,white);soft(0,0,0,.074,.238,.106,black)
      ball(0,.087,.015,.077,.086,.12,red);box(0,.148,0,.013,.061,.018,black)
    },-.16)
    soft(.34,.883,-.121,.17,.266,.061,dark);soft(.34,.897,-.089,.161,.231,.015,black)
    group(.215,.754,.21,0,()=>{ring(0,0,0,.03,steel,'metal');box(.021,.002,0,.032,.005,.01,gold);soft(-.018,0,.009,.035,.009,.021,red)},H)
    tube(.338,.838,.081,.078,.176,white);tube(.338,.945,.081,.033,.055,white)
    soft(.338,.984,.077,.033,.032,.083,red)
  })
}

function mirrorless(x,y,z,yaw,tilt=0,flip=false){
  group(x,y,z,yaw,()=>{
    soft(0,0,0,.144,.094,.069,black);soft(-.053,-.002,.026,.044,.091,.061,rubber)
    soft(-.004,.047,-.007,.054,.028,.06,dark);soft(-.004,.047,-.038,.037,.025,.014,rubber)
    box(-.004,.048,-.046,.026,.017,.002,0x272238,'metal')
    soft(-.014,-.009,-.036,.083,.055,.006,dark)
    if(flip){
      rod(.063,-.031,-.036,.063,.02,-.036,.01,dark)
      group(.063,-.006,-.036,.27,()=>{
        soft(.042,0,0,.087,.057,.006,black);group(.042,0,-.004,PI,()=>print(0,0,0,.079,.048,'edit'))
      })
    }
    for(const i of sides)tube(i*.048,.052,.001,.026,.011,dark)
    for(let j=0;j<6;j++)ball(.039+j%3*.011,.025-.014*Math.floor(j/3),-.035,.007,.007,.004,steel)
    rod(.05,-.017,-.036,.05,-.017,-.039,.028,dark);ring(.05,-.017,-.04,.02,black)
    for(let j=0;j<7;j++){
      const a=.034+j*.016
      rod(.008,0,a,.008,0,a+.016,j===0?.072:j===2||j===5?.091:.088,j===0?steel:j===2||j===5?dark:rubber)
    }
    ring(.008,0,.134,.091,crimson);rod(.008,0,.145,.008,0,.148,.07,0x151629,'metal')
    ball(.008,0,.148,.057,.057,.006,0x1b273d,'metal');ring(.008,0,.151,.061,rubber)
  },tilt)
}

function parcel(x,y,z,w,h,d,c=0xaf8053){
  box(x,y+h/2,z,w,h,d,c)
  box(x,y+h/2,z,.049,h+.002,d+.002,0xd5ae81)
  const a=x-w*.21,b=y+h*.6
  const label=Math.min(.116,w*.55),tape=Math.min(.186,w*.84)
  box(a,b,z+d*.5,label,.074,.003,white)
  for(let j=0;j<14;j++)box(a+label*(j-6.5)*.06,b+.008,z+d*.5+.002,.002+j%3*.001,.036,.001,rubber)
  box(x,y+h+.002,z,tape,.002,.036,white)
  for(let j=0;j<3;j++)box(x+tape*(j-1)*.32,y+h+.004,z,tape*.15,.002,.031,red)
}

function deliveries(){
  furniture(-.131,.58,1.307,.59)
  parcel(-.686,0,.659,.117,.598,.47);parcel(-.49,0,.648,.235,.483,.481)
  box(-.49,.498,.646,.201,.026,.336,dark)
  for(let j=0;j<2;j++)parcel(-.158,.103*j,.656,.382,.101,.342)
  group(-.158,.205,.656,-.039,()=>{
    box(0,0,0,.298,.008,.243,0x986439);box(0,.045,0,.117,.09,.153,white)
    for(const i of sides){
      box(.145*i,.118,0,.007,.236,.24,0xbf925f);box(0,.118,.12*i,.29,.236,.006,0xaf8053)
      group(.187*i,.271,0,0,()=>box(0,0,0,.109,.005,.24,0xcd9968),0,.709*i)
      group(0,.252,.182*i,0,()=>box(0,0,0,.288,.005,.128,0xcd9968),-i*.25)
    }
    box(.084,.145,.124,.047,.067,.002,white);box(.084,.158,.126,.036,.016,.001,red)
  })
  soft(-.316,.189,.212,.207,.356,.294,rubber)
  parcel(.031,0,.185,.32,.13,.308);box(.031,.291,.185,.314,.32,.291,white)
  print(.031,.379,.332,.178,.056,'Mac Studio');soft(.031,.453,.185,.138,.01,.066,steel)
  box(.456,.251,.179,.451,.482,.42,black);soft(.456,.506,.179,.443,.028,.425,dark)
  for(let j=0;j<3;j++)box(.456,.404-j*.14,.392,.428,.007,.006,0x525257)
  box(.38,.017,.528,.296,.034,.256,black)
  for(let j=0;j<4;j++)box(.38,.082+j*.096,.528,.285-.026*j,.096,.24,white)
  box(.38,.422,.528,.207,.008,.21,silver)
  soft(.38,.466,.528,.194,.082,.194,white);box(.38,.571,.528,.164,.127,.164,white)
  soft(.38,.635,.528,.132,.003,.132,silver);badge(.38,.637,.528,.042,silver);print(.38,.575,.611,.077,.029,'Mac')
}

function testingDesk(){
  poweredDesk(1.846,.801,1.136,white);deliveries()
  group(0,1.136,0,0,()=>{
    soft(-.56,.003,.119,.674,.006,.52,0x27262a,'fabric')
    for(const [x,z,w,d] of [[-.741,.248,.295,.213],[-.65,.061,.155,.155]]){
      soft(x,.011,z,w,.01,d,0x424248,'metal')
      for(let j=0;j<2;j++)tube(x+w/2-.018,.018,z-d/2+.017+j*.022,.019,.005,rubber)
    }
    ball(-.798,.034,.048,.092,.066,.112,dark)
    group(0,.006,0,0,()=>{
      for(let j=0;j<4;j++)handset(-.54+j*.091,.263,[steel,white,white,0x92999b][j],j?'circle':'clear')
      for(let j=0;j<2;j++)handset(-.351+j*.094,.07,[0xa396a4,0xb4a7b3][j],j?'bar':'triple')
    })
    box(-.464,.037,.076,.101,.066,.131,white)
    for(let j=0;j<3;j++)soft(-.588,.025+j*.022,-.029,.068,.021,.051,black)
    box(0,.119,-.245,1.57,.019,.211,rubber)
    for(const i of sides){
      box(i*.701,.056,-.245,.027,.112,.201,black)
      soft(i*.374,.079,-.236,.626,.052,.163,black);box(i*.374,.078,-.149,.604,.042,.014,silver)
    }
    box(-.436,.008,-.116,.433,.014,.144,dark);mirrorless(-.649,.176,-.208,PI+.06)
    group(-.44,.129,-.231,.029,()=>{
      soft(0,.036,0,.112,.072,.038,black);rod(.011,.038,.016,.011,.038,.044,.05,dark)
      rod(.011,.038,.044,.011,.038,.048,.039,0x13152b,'metal');tube(-.029,.075,0,.018,.009,steel)
    })
    swatches(-.193,.129,-.232,.241)
    for(let j=0;j<2;j++){
      box(-.149,.021+j*.044,.07,.09,.042,.18,0x57535e);box(-.149,.021+j*.044,.161,.074,.028,.001,white)
      box(.251,.029+j*.06,.227,.245,.059,.209,white);box(.251,.059+j*.06,.227,.242,.001,.206,j?0xd8f195:silver)
      for(let k=0;k<5;k++)box(.232,.017+j*.06+k*.006,.332,.112-.008*k,.002,.001,steel)
    }
    box(-.118,.015,.288,.181,.03,.163,white);soft(-.118,.03,.288,.163,.002,.14,black)
    soft(-.118,.032,.288,.156,.002,.132,0xe6d6b7);box(.055,.052,.298,.102,.104,.128,dark)
    box(.055,.052,.362,.1,.101,.001,white);tube(.055,.105,.298,.06,.002,black)
    soft(.246,.166,.226,.224,.096,.151,black,'fabric');soft(.246,.218,.226,.221,.019,.149,rubber)
    group(.246,.228,.227,0,()=>print(0,0,0,.067,.027,'beats'),-H)
    box(-.037,.089,-.063,.13,.178,.065,white);soft(-.037,.19,-.063,.044,.024,.003,white)
    soft(-.037,.075,-.029,.088,.056,.001,dark);box(-.037,.137,-.029,.074,.006,.001,steel)
    soft(.145,.062,.027,.197,.124,.102,rubber);soft(.145,.069,.028,.171,.119,.104,0x242427)
    ball(.225,.137,.028,.074,.076,.08,0x3f3f42,'fabric')
    box(.364,.031,-.007,.17,.062,.187,dark);box(.512,.035,.257,.206,.07,.234,white)
    soft(.512,.071,.257,.181,.002,.203,0x2b3138);box(.547,.094,.25,.087,.044,.099,white)
    badge(.51,.118,.25,.014,silver)
    soft(.664,.005,-.012,.121,.01,.294,rubber)
    tube(.798,.02,-.228,.076,.04,white);ball(.798,.07,-.228,.091,.092,.093,white)
    rod(.798,.071,-.21,.798,.071,-.184,.076,rubber);rod(.798,.071,-.183,.798,.071,-.181,.015,0x192140,'metal')
    ball(.798,.097,-.181,.004,.004,.003,0x47bd84,'glow')
    cable([[.79,.023,-.248],[.721,.008,-.276],[.661,.007,-.21],[.61,.014,-.072],[.651,.014,.023]])
    cable([[.624,.01,-.118],[.594,.006,-.23],[.644,.006,-.41],[.651,-.454,-.447],[.565,-1.104,-.514]])
  })
}

function deskCamera(){
  const x=3.605,z=2.787,y=1.457,focus=[4.942,.92,.839]
  const yaw=Math.atan2(focus[0]-x,focus[2]-z),tilt=Math.atan2(y-focus[1],Math.hypot(focus[0]-x,focus[2]-z))
  tripod(x,z,y-.186,.54)
  group(x,0,z,yaw,()=>{
    for(let j=0;j<3;j++)group(0,0,0,2*PI*j/3-yaw,()=>{
      rod(0,.522,.335,0,.885,.013,.068,black);rod(0,.788,.09,0,.82,.068,.078,crimson)
    })
    tube(0,1.348,0,.114,.096,rubber);soft(0,1.397,0,.113,.024,.141,dark)
    for(const i of sides)rod(i*.049,1.357,0,i*.069,1.357,0,.065,dark)
    box(0,1.41,0,.122,.004,.119,crimson)
    cable([[-.067,1.453,0],[-.122,1.387,.022],[-.115,1.114,.024],[-.142,.993,.018],[-.12,.956,0],[0,1.011,0],[0,1.271,0]])
  })
  mirrorless(x,y,z,yaw,tilt,true)
  viewpoint('desk camera',[5.7,1.97,2.98],[4.91,.888,.949],43,null,[x,y,z])
}

function skyPanel(){
  furniture(0,0,.728,.715)
  for(let j=0;j<3;j++)group(0,0,0,2*PI*j/3,()=>{
    rod(0,.266,0,0,.126,.572,.038);rod(0,.142,0,0,.209,.246,.018,crimson)
    tube(0,.102,.57,.031,.058,steel,'metal');rod(-.024,.062,.578,.024,.062,.578,.102,steel)
    rod(-.027,.062,.578,.027,.062,.578,.057,silver,'metal');shadow(0,.578,.182,.195)
  })
  tube(0,.746,0,.073,1.31,black);tube(0,1.563,0,.054,.533,dark,'metal')
  for(const y of [.281,1.22,1.39,1.765])tube(0,y,0,.096,.063,black)
  rod(0,1.223,0,.126,1.182,0,.028);rod(.126,1.182,0,.126,1.174,-.115,.041)
  box(0,1.829,0,.75,.042,.048,rubber)
  for(const i of sides)box(.364*i,1.975,0,.026,.323,.053,black)
  group(0,2.104,0,0,()=>{
    soft(0,0,0,.692,.356,.183,black);soft(0,.011,-.103,.638,.303,.067,0x434346)
    soft(0,.005,-.167,.344,.204,.083,black)
    for(let i=0;i<14;i++)box(-.135+i*.021,.008,-.211,.011,.152,.005,dark)
    for(const i of sides){
      rod(.31*i,0,0,.409*i,0,0,.086,black)
      box(0,i*.131,-.142,.604,.024,.012,silver,'metal')
      box(i*.468,0,.315,.024,.767,.53,black,'fabric')
      box(0,i*.38,.315,.961,.032,.535,black,'fabric')
      for(const j of sides)rod(i*.462,j*.373,.045,i*.462,j*.373,.597,.024,rubber)
    }
    box(0,0,.051,.944,.758,.024,0x242426,'fabric');box(0,0,.582,.927,.728,.017,0xfff8f1,'glow')
    plane(0,0,.601,1.916,1.519,0x928779,'halo')
    group(.481,.013,.244,H,()=>group(0,0,0,0,()=>print(0,0,0,.169,.058,'SkyPanel'),0,H))
    cable([[.114,.037,-.21],[.21,-.107,-.26],[.246,-.566,-.194],[.21,-.697,-.17],[.147,-.721,-.171],[.084,-.66,-.197],[.032,-.42,-.157],[0,-.29,-.057]],.011)
    for(let i=0;i<3;i++)ring(.198,-.697,-.155+i*.011,.169,rubber)
  },.329)
  cable([[0,1.793,-.057],[.042,1.554,-.061],[.045,.739,-.045],[.09,.217,-.068],[.244,.023,-.228],[.532,.019,-.328],[.781,.014,-.268]],.012)
}

function wornTiles(){
  for(const [u,v] of [[7,2],[8,2],[8,3],[9,3],[8,4],[7,4]]){
    const x=(u+.5)*.6096,z=(v+.5)*.6096
    box(x,.002,z,.609,.003,.609,0x534f48,'flooring')
    for(let j=0;j<32;j++){
      const a=.254*Math.sin(j*73+z),b=.267*Math.cos(j*141+x)
      box(x+a,.0037,z+b,.033+.037*Math.sin(j)**2,.0003,.005+.019*Math.cos(j)**2,j%3?0x6d6556:0x383632,'flooring')
    }
  }
  soft(4.393,.012,1.726,.326,.019,.29,0x29282a)
  box(4.393,.022,1.726,.004,.002,.287,black)
  soft(4.249,.155,1.259,.284,.306,.19,black);soft(4.249,.231,1.366,.226,.136,.066,rubber)
  cable([[4.214,.302,1.292],[4.252,.224,1.431],[4.36,.042,1.498],[4.464,.016,1.539],[4.724,.011,1.484],[4.86,.01,1.305]],.005,white)
}

function darkScreen(y,z){
  shadow(0,z,.33,.31,y+.003);soft(0,y+.006,z,.181,.012,.201,silver,'metal')
  box(0,y+.166,z-.069,.158,.325,.021,silver,'metal')
  soft(0,y+.345,z,.693,.402,.034,silver,'metal');box(0,y+.345,z+.018,.69,.4,.004,0x0b0b0d)
  plane(0,y+.345,z+.021,.672,.382,0x121317)
  cable([[.083,y+.164,z-.013],[.11,y+.056,z-.115],[.177,y+.01,z-.135],[.269,y+.005,z-.132]])
}

function colorfulMat(y){
  box(0,y+.002,.133,.892,.004,.371,0xde4756)
  for(let i=0;i<7;i++)box(-.38+i*.126,y+.004,.133,.126,.002,.371,[0x4952ae,0x856ba6,0xe96288,0xefa038,0xf04f35,0xad5281,0x4d7fc5][i])
  keyboard(-.046,y+.006,.159)
  soft(-.335,y+.011,.172,.155,.009,.113,white)
}

function cornerStation(){
  desk(0,0,1.924,.827,black)
  box(0,.728,.413,1.913,.018,.004,oak,'wood');box(0,.849,-.183,1.028,.027,.337,oak,'wood')
  for(const i of sides){
    box(i*.421,.791,-.193,.026,.088,.286,dark)
    speaker(.679*i,.75,-.162)
    tube(-.541,.85,i*.062+.18,.077,.2,i<0?0x6a7846:black)
  }
  darkScreen(.863,-.201);colorfulMat(.75)
  ball(-.679,1.199,-.16,.15,.132,.148,red);soft(-.679,1.198,-.119,.147,.037,.079,black)
  soft(-.679,1.178,-.096,.146,.013,.025,white);ball(-.679,1.232,-.1,.021,.021,.013,gold)
  tube(.681,1.159,-.158,.043,.057,0x4978bb);ball(.681,1.203,-.158,.055,.053,.052,0xeeab7c)
  tube(.681,1.232,-.158,.071,.012,0x235ccc)
  group(-.503,.974,-.083,.038,()=>{soft(0,0,0,.265,.175,.013,white);print(0,0,.007,.245,.152,'art')},-.181)
  for(let i=0;i<2;i++){
    tube(.569+i*.126,.812,.123,.084,.124,white);tube(.569+i*.126,.875,.123,.072,.002,0x473026)
    ring(.616+i*.126,.82,.123,.056,white)
  }
  box(.701,.325,0,.332,.627,.537,steel,'metal')
  for(let i=0;i<22;i++)box(.701,.058+.025*i,.272,.319,.011,.007,dark)
  soft(-.802,.309,0,.311,.603,.482,black);box(-.802,.449,.244,.287,.007,.005,steel)
  group(-.076,0,.81,-.3,meshChair)
}

function cableBench(){
  furniture(0,0,2.214,.85)
  box(0,.716,0,2.214,.054,.85,black);box(0,.749,0,2.214,.014,.85,white)
  for(const i of sides){
    for(const k of sides)box(i*.994,.352,k*.369,.057,.697,.057,black)
    box(i*.994,.064,0,.056,.049,.803,black)
    box(0,.18,i*.365,2.033,.05,.059,black)
  }
  box(.313,.187,0,1.356,.035,.753,white)
  parcel(.782,.205,-.051,.365,.214,.331);soft(.346,.312,.016,.412,.224,.504,black)
  soft(.346,.467,.016,.376,.086,.475,white);soft(.346,.559,.016,.34,.097,.438,0x254236)
  box(.51,.517,.403,.795,.327,.03,steel,'metal')
  for(let j=0;j<5;j++){
    const a=.217+.142*j
    box(a,.591,.438,.104,.038,.051,dark);box(a,.591,.465,.068,.018,.003,0x138b48)
    for(let k=0;k<3;k++)ring(a,.474,.476+k*.009,.192-.019*k,j%2?black:silver)
  }
  group(0,.756,0,0,()=>{
    box(.823,.021,.048,.403,.042,.288,oak,'wood');box(.823,.042,.048,.385,.002,.268,0x86613c)
    for(let i=0;i<6;i++)soft(.676+i*.058,.053,.05,.051,.023,.134,colors[i])
    for(let i=0;i<2;i++)box(.423,.062+i*.125,-.093,.312,.124,.251,dark)
    soft(-.232,.113,-.078,.093,.226,.089,white);tube(-.232,.238,-.078,.039,.066,white)
    soft(-.232,.278,-.064,.047,.03,.111,0x606464)
    for(let i=0;i<9;i++)group(-.699+.126*i,0,.19+.047*Math.sin(i*5),.451*i,()=>{
      const c=[black,rubber,black,white,0xff681b,0xff681b,0x13854d,0x116242,black][i]
      for(let j=0;j<3;j++)group(0,.005+.007*j,0,0,()=>ring(0,0,0,.092,c),-H)
      box(0,.013,0,.024,.026,.1,white);soft(.05,.008,-.037,.02,.016,.029,c)
    })
    ball(-.572,.038,-.059,.074,.075,.137,red);tube(-.572,.042,-.146,.01,.109,red)
    for(let i=0;i<4;i++)soft(-.959+i*.068,.014,-.126,.056,.028,.061,i%2?black:steel)
    soft(-.398,.013,-.331,.371,.025,.028,dark)
  })
}

function jacketDesk(){
  desk(0,0,2.133,.81,white)
  // The fine line print covers the whole worktop beside the testing table.
  box(0,.751,0,2.127,.004,.806,0xcbcacc,'flooring')
  for(let j=0;j<51;j++)group(.976*Math.sin(j*159),.754,.313*Math.cos(71*j),j*.57,()=>{
    for(let k=0;k<3;k++)box(0,0,.008*k,.094+.047*Math.sin(j),.001,.003,0x4a4849)
    box(-.036,0,.018,.002,.001,.059,black)
  })
  darkScreen(.753,-.197)
  for(const i of sides){
    soft(i*.571,.783,-.156,.195,.06,.244,black);soft(i*.571,.966,-.156,.188,.313,.237,white)
    for(const [y,d] of [[.918,.14],[1.046,.046]]){
      rod(i*.571,y,-.038,i*.571,y,-.026,d,black)
      rod(i*.571,y,-.025,i*.571,y,-.021,d*.831,white);ball(i*.571,y,-.022,d*.375,d*.375,.016,silver)
    }
  }
  group(-.807,.767,.131,0,()=>{
    ring(0,0,0,.18,black);for(const i of sides)ball(.071*i,-.036,0,.079,.108,.067,rubber)
  },H)
  keyboard(-.102,.755,.14)
  tube(.449,.864,.161,.091,.219,0xabb6bd);tube(.449,.985,.161,.098,.034,0xec5826);tube(.449,1.01,.161,.021,.027,white)
  soft(.79,.776,.178,.327,.045,.266,white);box(.79,.8,.178,.088,.003,.102,rubber)
  tube(.892,.872,-.047,.089,.232,black);tube(.892,1.004,-.047,.043,.049,dark);tube(.892,1.035,-.047,.015,.027,0xd23474)
  group(-.148,0,.957,-.193,()=>{
    chair(0,0);soft(0,.872,.31,.521,.499,.13,rubber,'fabric')
    for(const i of sides)group(.255*i,.773,.315,0,()=>{
      soft(0,0,0,.118,.612,.114,black);box(0,.113,.054,.111,.084,.013,0x263b95)
      box(i*.048,-.013,.055,.016,.539,.009,0x2c4193)
    },-.188,i*.111)
  })
}

export let balloons
function surprise(){
  const foil=0xe21021
  for(let i=0;i<8;i++)group((i-3.5)*.489,.023*Math.sin(i*4),.025*Math.cos(i*7),0,()=>{
    const curve=[]
    if(i===0||i===7){
      for(let j=0;j<=14;j++){
        const angle=PI*(1.06-j/12)
        curve.push([Math.cos(angle)*.153,.153+Math.sin(angle)*.155])
      }
      curve.push([.065,-.087],[-.126,-.253],[-.141,-.288],[.148,-.288])
    }else{
      for(let j=0;j<=24;j++){
        const angle=j*PI/12
        curve.push([.139*Math.sin(angle),.298*Math.cos(angle)])
      }
    }
    for(let j=0;j<curve.length;j++){
      const [x,y]=curve[j]
      ball(x,y,0,.136,.136,.136,foil,'metal')
      if(j)rod(...curve[j-1],0,x,y,0,.135,foil,'metal')
      if(j%4===1)ball(x-.014,y+.013,.066,.014,.032,.005,0xff9290,'glow')
    }
    box(.036,-.373,0,.033,.045,.009,foil,'metal')
  },0,Math.sin(i*2)*.095)
}
function rows(){
  group(1.621,0,.736,0,cornerStation)
  group(1.724,0,3.328,H,cableBench)
  group(1.772,0,4.907,-.074,()=>{
    desk(0,0,1.263,.746,oak)
    box(.006,.752,.013,1.099,.004,.627,0x294f45)
    group(.214,.755,.067,0,()=>laptop(0,0,.119,true,0xe4aba6))
    soft(.457,.766,-.118,.194,.022,.287,dark);box(-.312,.755,.298,.296,.003,.011,0xff9772)
  })
  group(8.273,0,3.994,-H,jacketDesk)
  for(const z of [1.2,2.63,4.06]){
    group(9.889,1.729,z,-H,()=>soft(0,0,0,1.342,2.23,.071,0xbdbabc,'fabric'))
  }
  group(9.731,2.22,2.63,-H,()=>{balloons=moving(0,0,0,surprise);balloons.visible=false})
  for(const i of sides)for(let j=0;j<2;j++)group(i<0?1.183:8.817,0,6.092+j*1.519,-H*i,()=>{
    const high=i>0&&j===0,h=high?1.087:.75
    desk(0,0,1.475,.771,j?white:oak,h)
    display(0,h,-.161,.692,j?'edit':'schedule')
    keyboard(-.029,h,.181);headphones(.59,h,-.084)
    soft(-.51,h+.049,-.11,.19,.098,.24,black);tube(.481,h+.096,.198,.077,.192,colors[2+j+i])
    for(let k=0;k<3;k++)box(-.584,h+.016+.033*k,.19,.234,.032,.15,colors[k+3+j])
    chair(.039,.929,-.17*i)
    cable([[.17,h-.032,-.351],[.29,.356,-.391],[.378,.034,-.334],[.612,.014,-.212]])
  })
  for(let j=0;j<2;j++)group(9.923,1.911,5.791+j*1.028,-H,()=>{
    box(0,0,0,.916,1.244,.037,j?white:black)
    if(j)print(0,0,.022,.87,1.197,'art')
    else{
      plane(0,0,.021,.87,1.197,0xffdfeb)
      ball(0,.017,.025,.732,.745,.006,black)
      for(let k=0;k<30;k++){
        const y=(k-14.5)*.024,w=Math.sqrt(.365**2-y*y)
        box(-w/2,.017+y,.03,w,.024,.002,[0xeaa8dc,0x75e6cd,0x88809f,0x2b2331,0xde95aa][Math.floor(k/6)])
      }
      box(0,.017,.033,.017,.747,.003,0xc886d4)
    }
  })
  group(4.802,0,6.429,0,()=>{
    desk(0,0,1.964,.933);colorfulMat(.75)
    box(0,.85,-.128,1.328,.022,.324,oak,'wood')
    for(const i of sides)box(.514*i,.795,-.118,.022,.09,.267,black)
    display(0,.861,-.174,.811,'schedule')
    tube(-.594,.879,.216,.084,.258,0xe4e13a);tube(-.594,1.021,.216,.077,.029,black)
    mirrorless(.779,.798,.274,2.959);ball(-.276,.897,.002,.071,.072,.071,red)
    for(let j=0;j<6;j++)soft(-.435+j*.155,.78,-.048,.128,.043,.155,colors[j])
    headphones(-.788,.75,.085);shadow(.793,.139,.333,.372,.753)
    for(let j=0;j<3;j++)box(.702,.772+j*.044,-.245,.271,.043,.26,j===1?dark:white)
    soft(.559,.925,-.096,.181,.128,.15,dark);print(.559,.924,-.019,.144,.094,'art')
    chair(-.051,1.016,.192,white);soft(-.044,.903,1.292,.365,.446,.142,black)
    parcel(-.67,0,-.106,.403,.363,.31);soft(.763,.328,-.039,.317,.635,.545,dark)
  })
}

export function bullpen(){
  calendar()
  group(5,0,.9,0,editingDesk)
  group(4.837,0,1.856,-.163,meshChair)
  group(6.649,0,.525,-.018,tower)
  group(7.853,0,1.829,-H,testingDesk)
  wornTiles()
  deskCamera()
  group(2.694,0,2.182,2.079,skyPanel)
  rows()
}
