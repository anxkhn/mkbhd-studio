import {PI,H,black,dark,white,red,steel,oak,colors,box,plane,soft,tube,ball,rod,ring,print,group,furniture,solid,action,moving} from './model.js'
import {desk,chair,display,keyboard,headphones,phone,plant,sofa,crate} from './gear.js'

function ottoman(x,z){
  furniture(x,z,1.1,.58)
  soft(x,.228,z,1.1,.424,.58,0x50535a,'fabric')
  soft(x,.425,z,1.1,.06,.58,0x676971,'fabric')
}
function coats(x,z){
  furniture(x,z,1.46,.55)
  for(let i of [-1,1]){
    rod(x+i*.68,.04,z,x+i*.68,1.86,z,.036,dark)
    rod(x+i*.68,.04,z-.264,x+i*.68,.04,z+.264,.043,dark)
  }
  rod(x-.723,1.85,z,x+.723,1.85,z,.037,dark)
  for(let j=0;j<9;j++)group(x-.532+j*.132,1.806,z,-.19,()=>{
    ring(0,.02,0,.078,steel,'metal')
    for(let i of [-1,1])rod(0,-.01,0,0,-.13,.257*i,.009,steel,'metal')
    const c=[black,0xef7a9d,0x464749,0xa52428,black,0x47454a,white,dark,black][j]
    soft(0,-.543,0,.104,.833,.452,c,'fabric')
    for(let i of [-1,1])group(0,-.402,i*.235,0,()=>soft(0,0,0,.104,.582,.154,c,'fabric'),-.213*i)
    if(j===3)for(let i=0;i<8;i++)box(0,-.32-i*.077,.267,.107,.022,.038,white)
  })
}
export function reception(){
  // Black metal mullions and the low orange light are visible through the frosted doors.
  box(3,2.263,.138,5.88,2.121,.071,0x666466)
  for(let i=0;i<12;i++){
    box(.137+i*.519,2.263,.193,.03,2.121,.044,black)
    if(i<11)for(let j=0;j<4;j++)box(.394+i*.519,1.456+j*.529,.181,.484,.504,.012,[0x97938e,0xaaa69e,0xbcb8ae,0xcfcabf][j],'metal')
  }
  for(let i=0;i<5;i++)box(3,1.203+i*.529,.193,5.886,.035,.057,black)
  box(2.002,.664,.278,3.842,.09,.403,0xb94421)
  box(2.002,.602,.331,3.82,.033,.198,0xffb77e,'glow')
  for(let i=0;i<6;i++)plane(.422+i*.62,.514,.465,1.27,1.36,0xff6925,'halo')
  ottoman(1.362,1.247);ottoman(4.286,1.035);plant(5.49,.732,1.198)
  group(5.334,0,3.649,-H,()=>{
    desk(0,0,2.73,.754,white,.923)
    for(let i=0;i<4;i++)crate(-.864+.439*i,0,0,.399)
    for(let i=0;i<3;i++)crate(-.833+.39*i,.012,.31,.371)
    crate(-.961,0,.923,.358);crate(-.965,-.037,1.202,.26)
    for(let i=0;i<9;i++)box(-.432,.931+i*.014,-.011,.249,.012,.192,i===4?red:white)
    box(.225,.949,.162,.303,.041,.233,red,'paint','shade')
    tube(.225,.993,.162,.277,.086,0xaf1827);tube(.225,1.04,.162,.279,.012,white)
    for(let j=0;j<19;j++)group(.225,1.06,.162,j*2.37,()=>{
      const z=j<14?.047+.058*(j%4)/3:.017
      const y=j<14?0:.022
      soft(0,y,z,.048,.029,.029,colors[j%6]);box(0,y+.012,z,.023,.007,.015,white)
      for(const s of [-1,1])box(.027*s,y,z,.009,.024,.026,colors[j%6])
    })
    soft(.574,1.02,.111,.084,.187,.061,0xbce1d5);tube(.574,1.147,.111,.022,.096,white);box(.558,1.197,.111,.064,.016,.015,white)
    phone(.818,.923,.06,black,.053)
    for(let i=0;i<4;i++)box(1.074,.98+i*.112,-.05,.131,.11,.116,colors[(i+1)%9])
  })
  group(.65,0,4.436,H,()=>coats(0,0))
  group(.649,0,2.392,H,()=>{
    desk(0,0,2.178,.711,0x977b63);display(0,.75,-.179,.76,'schedule');keyboard(0,.75,.101);chair(-.424,1.057,-.328)
    action(0,1.139,-.14,'Check production schedule',()=> 'Production calendar  •  Mon to Fri')
    for(let i=0;i<3;i++)crate(.772,.022,.75+i*.198,.254)
  })
  plant(5.476,1.794,.73)
}

function nearfield(x,z){
  tube(x,.024,z,.319,.046,black);tube(x,.502,z,.037,.961,black);box(x,.998,z,.221,.046,.226,dark)
  soft(x,1.175,z,.256,.345,.239,black)
  for(const i of [0,1]){
    const d=i?.046:.154,y=1.13+i*.157
    rod(x,y,z+.11,x,y,z+.124,d,dark);ring(x,y,z+.128,d,black);ball(x,y,z+.121,d*.35,d*.35,.032,black)
  }
  ball(x+.062,1.048,z+.121,.008,.008,.006,0x89de8a,'glow')
}
function piano(x,y,z){
  soft(x,y,z,.69,.058,.231,white)
  for(let i=0;i<22;i++){
    box(x-.305+i*.029,y+.036,z+.038,.0273,.022,.148,white)
    if(![2,6].includes(i%7)&&i<21)box(x-.29+i*.029,y+.052,z+.011,.016,.022,.096,black)
  }
  for(let i=0;i<9;i++)tube(x-.287+i*.045,y+.037,z-.068,.017,.024,dark)
}
export function audio(){
  box(3,.009,2.57,4.98,.012,4.441,0x545256,'fabric')
  for(let i of [-1,1]){
    group(3+i*2.519,0,.492,-i*PI/4,()=>{
      furniture(0,0,.897,.347)
      for(let j=0;j<6;j++)for(let k=0;k<7;k++)box(-.38+k*.125,.237+j*.471,.034*(k%2),.12,.466,.292,0x222327,'fabric')
    })
    for(let j=0;j<32;j++)box(3+i*(2.73+.034*Math.sin(j*1.44)),1.56,1.18+j*.114,.147,3.12,.126,0x222124,'fabric')
    solid(3+i*2.73,2.947,.209,3.667)
  }
  desk(2.51,1.523,3.034,1.07)
  chair(2.842,2.598,-.198,0x282728);nearfield(1.11,.84);nearfield(3.70,.84)
  desk(2.408,.726,2.179,.443,oak,.976)
  soft(2.386,1.402,.752,1.64,.762,.062,black);print(2.386,1.402,.789,1.61,.723,'preview')
  for(let i of [-1,1])rod(2.386+i*.598,.983,.884,2.386+i*.509,1.095,.742,.019)
  box(2.502,.754,1.576,2.629,.008,.912,0x929093,'fabric')
  for(const [x,w] of [[2.179,.61],[2.775,.538]])group(x,.99,1.231,0,()=>{
    box(0,0,0,w,.353,.035,dark);print(0,.004,.019,w-.021,.318,'audio')
  },-.362)
  soft(2.19,.791,1.597,.604,.072,.409,0x1d1d22)
  const faders=[]
  for(let i=0;i<8;i++){
    const a=1.953+i*.066
    box(a,.829,1.64,.012,.006,.202,0x090a0e)
    const knob=moving(a,.838,1.623+.057*Math.cos(i),()=>soft(0,0,0,.032,.017,.041,steel))
    faders.push({knob,origin:knob.position.z})
    for(let j=0;j<2;j++)tube(a,.843,1.445+j*.049,.031,.035,black)
    for(let j=0;j<6;j++)box(a-.021,.829,1.71-j*.016,.006,.004,.01,j===5?0xfed148:0x68dcb1,'glow')
  }
  let mix=false
  action(2.201,.871,1.622,'Recall mixer scene',()=>{
    mix=!mix;faders.forEach(({knob,origin},i)=>knob.position.z=origin+(mix?.05*Math.sin(i):0));return mix?'Voice mix':'Edit mix'
  })
  keyboard(2.577,.759,1.94);box(2.588,.772,1.944,.407,.013,.157,steel,'metal')
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)box(2.775+i*.018,.79,1.892+j*.019,.016,.012,.017,black)
  soft(1.68,.78,1.703,.366,.044,.17,white);tube(1.776,.818,1.725,.07,.037,dark)
  for(const a of [1.786,3.129]){
    soft(a,.778,1.914,.137,.043,.097,black)
    for(let j=0;j<15;j++)box(a-.047+j%5*.024,.802,1.891+Math.floor(j/5)*.024,.019,.01,.019,colors[j%9])
  }
  soft(3.215,.786,1.639,.261,.064,.181,dark);tube(3.176,.824,1.652,.09,.037,black)
  tube(3.671,.902,1.471,.103,.293,white);tube(3.671,1.069,1.471,.063,.055,red);tube(3.671,.756,1.471,.146,.007,red)
  for(let j=0;j<33;j++)tube(3.728+j*.057,1.603,.266+Math.sin(j*2.746)*.043,.113,3.167,0x202125,'fabric')
  desk(4.669,1.087,1.093,.454,black,.978);piano(4.69,1.009,1.127);headphones(4.228,.978,1.09)
  box(4.962,1.19,.919,.189,.301,.035,oak);print(4.962,1.195,.941,.153,.261,'art')
  tube(5.165,.964,1.624,.032,1.91,black);tube(5.165,.025,1.624,.377,.043,dark)
  box(5.165,1.962,1.624,.393,.286,.393,dark,'paint','shade');tube(5.165,2.108,1.624,.373,.022,0xffefcf,'glow')
  rod(4.727,.034,3.015,4.727,2.465,3.015,.032);rod(4.727,2.465,3.015,2.903,2.104,2.404,.026)
  rod(2.903,2.104,2.404,2.903,2.008,2.404,.035);rod(2.903,2.008,2.404,2.903,1.796,2.404,.053,0x193957)
  tube(4.727,.028,3.015,.311,.056,black);solid(4.727,3.015,.311,.311);sofa(.85,3.707,H,0x383537)
}
function bag(x,y,z,w){
  soft(x,y+.201,z,w,.396,.348,0x19191b,'fabric');soft(x,y+.18,z+.164,w*.84,.268,.108,dark,'fabric')
  for(let i of [-1,1])box(x+i*w*.236,y+.215,z+.211,.022,.294,.025,black)
  ring(x,y+.406,z,.162,black);box(x,y+.26,z+.221,.091,.026,.009,0x882032)
}
function ladder(x,z){
  furniture(x,z,.708,.765)
  for(let i of [-1,1])rod(x+i*.304,.032,z+.318,x+i*.304,2.778,z-.312,.075,red)
  for(let i=0;i<10;i++)box(x,.173+i*.268,z+.288-i*.061,.593,.038,.131,steel,'metal')
}
export function storage(){
  for(let i of [-1,1])group(1.5+i*.997,0,2.349,-i*H,()=>{
    furniture(0,0,3.78,.705)
    for(let j=0;j<4;j++)box(-1.854+j*1.236,1.083,0,.042,2.163,.696,black)
    for(let j=0;j<3;j++){
      const y=.099+j*.766
      box(0,y,0,3.763,.043,.693,oak,'wood')
      for(let k=0;k<3;k++){
        const a=(k-1)*1.236
        if(i===1&&k===2&&j===1){
          box(a,y+.143,0,.711,.24,.59,white);box(a,y+.415,0,.68,.3,.582,white)
          print(a,y+.116,.298,.274,.078,'Mac Studio')
          soft(a,y+.185,.296,.076,.043,.007,steel,'metal')
          ball(a,y+.434,.295,.286,.126,.011,black);print(a,y+.334,.295,.26,.053,'Apple Vision Pro')
        }else if((k+j+i+2)%3===1){
          bag(a-.231,y+.022,0,.61);bag(a+.342,y+.022,.064,.456)
        }
        else if((k+j)%3===0){
          for(let n=0;n<(j===2?4+k:3);n++){
            box(a,y+.113+n*.183,.03,1.03-n*.061,.18,.56,white)
            box(a,y+.119+n*.183,.312,.117,.035,.005,grayLabel)
          }
        }else{
          crate(a-.237,0,y+.022,.62,[0xb99871,0x534836,0xede9df,0x343637][(k+j)%4])
          box(a+.326,y+.306,.057,.421,.566,.591,0xe0d8cf)
        }
      }
    }
  })
  furniture(1.491,.694,1.068,.886);crate(1.49,.694,0,1.04)
  bag(1.22,.806,.572,.522);bag(1.737,.806,.702,.475);bag(1.574,1.212,.642,.782)
  group(2.041,0,2.676,-.046,()=>{
    furniture(0,0,.57,.489)
    for(const i of [-1,1]){
      box(.278*i,.291,0,.014,.582,.477,0xbb9061);box(0,.291,.229*i,.57,.582,.014,0xbb9061)
      group(.317*i,.659,0,0,()=>box(0,0,0,.014,.179,.477,0xb6906a),0,-.448*i)
    }
    bag(0,.191,0,.48)
  })
  group(.964,0,1.6,-.074,()=>{box(0,.635,0,.049,1.27,1.682,0xb79a76);solid(0,0,.049,1.68)})
  ladder(.492,5.076)
  group(2.661,0,4.68,0,()=>print(0,1.62,0,.612,.815,'schedule'))
  tube(2.648,.357,4.986,.559,.705,0x696c70);tube(2.648,.713,4.986,.586,.096,black);solid(2.648,4.986,.566,.566)
}
export function shipping(){
  desk(17.848,9.887,2.881,.685,oak,.936)
  for(let i=0;i<2;i++){
    const a=17.089+i*1.164
    display(a,.936,10.015,.733,'edit',PI);keyboard(a,.936,9.743)
    group(a,0,9.118,PI,()=>{
      furniture(0,0,.557,.554)
      for(let x of [-1,1])for(let z of [-1,1])rod(.222*x,0,.212*z,.172*x,.655,.176*z,.031,black)
      soft(0,.679,0,.503,.047,.474,oak,'wood');soft(0,.925,.213,.509,.372,.057,oak,'wood')
    })
  }
  for(let i=0;i<3;i++)crate(18.995,9.924,.936+.315*i,.403)
  coats(21.222,9.789)
  for(let j=0;j<2;j++)bag(16.855+j*.719,.012,9.793,.651)
}
const grayLabel=0x585a60
function drinks(x,y,z){
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){
    const a=x+i*.082,b=z+j*.082
    tube(a,y+.067,b,.076,.134,colors[i%9]);tube(a,y+.137,b,.069,.007,steel,'metal')
    box(a,y+.066,b+.038,.037,.046,.002,white)
  }
}
export function commons(){
  desk(3.555,4.241,4.418,1.47,white,.985)
  for(let i=0;i<7;i++){
    const a=1.695+i*.619
    box(a,.463,4.189,.613,.925,1.278,0x222327)
    box(a-.23,.751,4.849,.016,.245,.039,black)
  }
  for(let i=0;i<3;i++)box(1.942+i*1.478,.987,4.25,.25,.004,.089,dark)
  for(let i=0;i<5;i++){
    const a=3.128+i*.734
    box(a,.442,.663,.724,.884,.738,dark);box(a,.906,.663,.73,.048,.748,white);box(a,.746,1.047,.345,.031,.033,steel,'metal')
  }
  solid(4.598,.663,3.718,.749);desk(1.416,.746,2.47,.778,black,.895)
  for(let i=0;i<3;i++){
    const x=.457+.79*i
    for(let j=0;j<2;j++)crate(x,.742,.384*j,.486,[0x175789,red,0xb08967][(i+j)%3])
  }
  drinks(.398,.896,.826)
  for(let j=0;j<3;j++){
    const x=1.264+j*.516
    box(x,.971,.89,.476,.146,.361,[0x2d4733,0xb72728,0xe9a82f][j]);box(x,.967,1.074,.291,.053,.009,white)
    for(let i=0;i<4;i++)group(x-.162+i*.107,1.119,.907,0,()=>{
      soft(0,0,0,.129,.259,.066,colors[(i*2+j)%9]);box(0,.123,0,.131,.019,.071,steel,'metal')
      ball(0,.035,.034,.089,.051,.006,white)
    },-.14,.167*Math.cos(i+j))
  }
  box(3.363,1.281,.468,.552,.703,.068,black);box(3.363,1.283,.51,.481,.623,.012,0xc9edff,'glow')
  for(const s of [-1,1]){
    box(3.363+s*.258,1.281,.724,.041,.703,.562,black);box(3.363,1.281+s*.332,.724,.552,.039,.562,black)
  }
  box(3.363,1.281,.992,.471,.621,.018,0xadcced,'glass')
  for(let i=0;i<2;i++){
    box(3.363,1.01+i*.251,.743,.474,.017,.393,steel)
    for(let j=0;j<5;j++)tube(3.184+.087*j,1.102+i*.251,.876,.076,.177,colors[(j+i*3)%9])
  }
  soft(4.124,1.172,.723,.374,.482,.395,black);tube(4.124,1.089,.965,.139,.193,white);ring(4.214,1.105,.965,.088,white)
  for(let i=0;i<4;i++)tube(5.263+i*.163,1.054,.745,.121,.252,[steel,black,white,red][i])
  group(6.866,0,3.483,-H,()=>{
    box(0,1.717,0,2.271,1.294,.082,black)
    const tv=moving(0,1.717,.048,()=>print(0,0,0,2.215,1.24,'orbitL'))
    tv.visible=false;action(0,1.717,.068,'Switch TV',()=>{tv.visible=!tv.visible;return tv.visible?'TV on':'TV off'})
    box(0,.31,.305,2.354,.611,.499,white);furniture(0,.305,2.354,.499)
    for(let i=0;i<3;i++)box(-.761+i*.761,.37,.56,.75,.358,.019,dark)
    soft(0,.682,.353,1.56,.117,.198,black)
  })
  group(.125,0,6.637,H,()=>{
    box(0,1.641,0,2.157,1.327,.045,steel);print(0,1.641,.03,2.122,1.293,'notes')
    box(0,.957,.056,2.162,.036,.109,steel)
  })
  sofa(5.897,6.692,-H,0xbbab99);plant(.624,7.543,.955)
  box(4.624,.011,6.672,2.217,.013,2.69,0xa5a1a1,'fabric')
}
