import * as T from 'three'
import {waveArt} from './waveform.js'

const palette=['#eb1737','#ec6853','#fbb746','#52aca3','#4777eb','#a079e5']
export const photos={}
export function texture(name){
  if(photos[name]){
    const map=new T.Texture(photos[name]);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;map.needsUpdate=true;return map
  }
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=512
  const g=canvas.getContext('2d')
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const text=(t,x,y,s,c='white')=>{g.fillStyle=c;g.font=`bold ${s}px Arial`;g.fillText(t,x,y)}
  const grad=(x,y,x2,y2,a,b)=>{let c=g.createLinearGradient(x,y,x2,y2);c.addColorStop(0,a);c.addColorStop(1,b);return c}
  rect(0,0,1024,512,'#0a0b10')
  if(name==='sky'){
    rect(0,0,1024,512,grad(0,0,0,512,'#c2dce8','#eff5f1'))
    for(let i=0;i<22;i++)rect(i*49,400+28*Math.sin(i*24),50,155,i%2?'#afc6bd':'#b6c6c9')
  }else if(name==='mac'){
    for(let i=0;i<4;i++){
      const x=256+512*(i%2),y=i<2?138:394
      rect(x-256,y-138,512,256,palette[(i+2)%6]);g.fillStyle='#272830'
      for(const s of [-1,1]){g.beginPath();g.ellipse(x+118*s,y-37,49,60,-.53*s,0,7);g.fill()}
      g.fillStyle='white';g.beginPath();g.ellipse(x,y,121,94,.08,0,7);g.fill()
      rect(x-71,y-28,21,12,'black');rect(x+51,y-28,21,12,'black');rect(x-20,y+16,40,16,'black')
    }
  }else if(name==='orbitL'||name==='orbitR'){
    for(let j=0;j<90;j++){
      g.beginPath();g.strokeStyle=`hsl(${218+j*1.6} 78% ${71-j*.49}%)`;g.lineWidth=3
      g.ellipse(name==='orbitL'?1030:-6,121,550+j*7,132+j*2.82,0,0,Math.PI);g.stroke()
    }
  }else if(name==='brand'){
    g.clearRect(0,0,1024,512);g.scale(1024/174.3292,512/190.5)
    if(typeof Path2D!=='undefined'){
      g.fillStyle='#25282d';g.fill(new Path2D('M174.3292 0 .0004 95.25v95.25l174.3288-95.25Z'))
      g.fillStyle='#e5202b';g.fill(new Path2D('M0 0v95.2504l174.3292 95.2492V95.2504l-9.1964 5.0244v75.1525L9.1955 90.2259V15.0731L77.9683 52.65l9.1964-5.0254Z'))
    }
  }else if(name==='schedule'){
    rect(0,0,1024,512,'#e9ecff');text('Studio    /    Production',25,39,24,'#3b406d')
    for(let i=0;i<7;i++){
      rect(19+i*141,64,1,430,'#b5b7d1');text(['MON','TUE','WED','THU','FRI','SAT','SUN'][i],30+i*141,89,15,'#494973')
      for(let j=0;j<10;j++)rect(20,100+j*39,983,1,'#b5b7d1')
    }
    for(let i=0;i<17;i++){
      let x=26+(i*13%6)*141,y=110+(i*5%9)*39
      rect(x,y,124,30,palette[(i*7+4)%6]+'a0');text(['Review','Studio','WVFRM','Edit','B-roll'][i%5],x+7,y+21,16,'#303455')
    }
  }else if(name==='wave'){
    waveArt(g)
  }else if(name==='preview'){
    rect(172,0,680,512,grad(173,0,829,514,'#b6afaf','#eeeeef'))
    rect(442,0,410,185,'#b1c4e8');rect(591,141,261,164,'#b4a59b');rect(611,134,241,22,'#36363e')
    rect(676,76,169,100,'#10151d');rect(685,82,151,85,'#162517');rect(751,169,16,32,'#141414')
    rect(152,484,721,4,'#373739');rect(154,484,241,4,'#d11f34')
  }else if(name==='audio'){
    rect(0,0,1024,512,'#272932')
    for(let i=0;i<18;i++){
      const y=29+i*25,c=['#75abdc','#4cb798','#a777c6','#869dd8','#44a378'][Math.floor(i/4)]
      rect(0,y,185,24,'#343745');rect(3,y,7,22,c);rect(21,y+5,49+(i*46)%112,3,'#c6c7ca')
      rect(186,y,837,24,i%2?'#454751':'#3c3e4a')
      for(let j=0;j<5;j++){
        const a=191+j*165;if((i+j*7)%5===2)continue
        rect(a,y,162,23,c)
        for(let k=0;k<79;k++)rect(a+k*2,y+11,1,Math.sin(k*429+i*41)*10,'#161b29')
      }
    }
    rect(534,10,2,466,'#fcfcf5');rect(391,495,242,7,'#5b6275')
  }else if(name==='edit'){
    rect(0,0,1024,512,'#22242b');rect(9,23,270,255,'#18191d');rect(738,23,280,255,'#17181b')
    for(let i=0;i<6;i++){
      rect(20+i%2*128,40+76*Math.floor(i/2),115,65,grad(0,25,150,240,palette[i],'#242125'))
      rect(752,38+i*37,100+i*18,4,'#62646b');rect(752,49+i*37,236,9,'#33353a')
      rect(767+i*38,217+(i%2)*9,12,22,palette[i])
    }
    rect(296,27,426,243,grad(300,0,690,240,'#ee172a','#080918'))
    g.save();g.translate(505,148);g.rotate(.48);rect(-44,-92,88,184,'#232325');rect(-41,-89,82,178,'#c8bbb1');rect(-36,-82,35,35,'#171717');g.restore()
    for(let i=0;i<7;i++)for(let j=0;j<8;j++){
      let x=47+j*127+(i*41%97),y=306+i*28;rect(x,y,124,25,i<3?'#516bb6':'#236f60')
      for(let k=0;k<60;k++)rect(x+k*2,y+12,1,Math.sin((k+i)*161)*11,'#b1cfe0')
    }
    rect(415,289,2,215,'#ee3345')
  }else if(name==='art'){
    for(let i=0;i<19;i++){
      g.fillStyle=palette[i%6];g.beginPath();g.ellipse(512,255,380-i*16,178-i*7,i*.44,0,6.29);g.fill()
    }
  }else if(name==='notes'){
    rect(0,0,1024,512,'#f6f6f6');text('THIS WEEK',51,74,30,'#181e39')
    for(let i=0;i<26;i++){
      let x=52+i%7*135,y=97+Math.floor(i/7)*98
      rect(x,y,100,85,['#ffeb66','#fa8998','#abed78'][i%3]);for(let j=0;j<4;j++)rect(x+10,y+15+j*12,37+(i*j*57)%43,2,'#827578')
    }
  }else{
    rect(0,0,1024,512,'#14161b');text(name,54,307,Math.min(180,1480/name.length))
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
