// About 7,000 square feet in the tour. The aspect ratio and boundaries are estimates.
export const width=42,depth=15.5
export const entrance={x:3.2,z:14.37,yaw:.04,pitch:-.063,zoom:1}
export const order=[1,0,2,3,4,5,6,7,8,9,10,11,12,13]
const lengths=[8.94,5.456,7.34,7.32,7.92,7.42,7.21,6.21,6.49,5.17,4.531,6.78,6.61,5.56]
const scaleZ=[1,1,.88,.89,1,.885,.868,.76,.78,1,1,.829,.83,.882]
// [name, left, right, side, eye x, eye z, focus x, focus y, focus z, tour time, description]
export const rooms = [
  ["The Bullpen",0,10,0, 6.1,4.125, 4.70,1.13,.78, 335,"Marques writes and edits here. New devices land on the adjacent testing desk. The worn carpet tiles came downstairs from the team's previous space."],
  ["Reception",0,6,1, 3,5.18,3,1.38,1, 418,"The orange lobby sits just outside the work area. Frosted glass divides it from the rows of edit desks."],
  ["Top-down Room",10,16,0, 4.42,6.2,2.7,1.44,2.4, 449,"An overhead camera looks straight down at the worktop. Swapping the colored surface and the backlight changes the look of an unboxing without moving the rig."],
  ["White Wall Room",16,22,0, 1.66,6.3,3.26,1.3,2.25, 557,"A teal sofa, red rug and movable acoustic panels make this a flexible talking-head set. The lights and cameras live just outside the shot."],
  ["Recreation",22,30,0, 1.52,6.87,4.11,1.12,3.55, 614,"The ping-pong top hides a red pool table. Mia, the team's first robot, retired to this room when Colossus took over."],
  ["Robot Room",30,37,0, 5.45,6.44,3.25,1.37,3.38, 638,"Colossus carries a cinema camera through repeatable moves. Tap the camera icon and select Move to see the shot from the arm itself."],
  ["Gear Room",37,42,0, 1.68,6.45,2.7,1.41,1.5, 688,"Cinema bodies, batteries and rows of interchangeable lenses live on open racks so the crew can build a camera package quickly."],
  ["Device Archive",6,11,1, 3.37,5.4,2.4,1.25,1.65, 764,"Phones and their boxes stay here after a review, ready to come back out for the next comparison."],
  ["Prop Workshop",11,16,1, 3.4,6.15,.55,1.37,3.22, 822,"Paper rolls, unusual objects and small tools share space with the 3D printer. Many of the backgrounds in product shots start here."],
  ["Audio Room",16,22,1, 4.26,4.67,2.64,1.29,1.52, 884,"Dark absorbers surround Ellis Rovin's audio post-production desk. The curtains, rug and couch help control reflections."],
  ["Back Storage",22,25,1, 1.56,4.13,1.22,1.3,.66, 940,"The shipping desks are outside this room. Inside are bags for traveling with gear and the original boxes for monitors."],
  ["The Commons",25,31,1, 1.28,6.76,3.46,1.25,3.15, 975,"The Herman Miller table was the first piece of furniture Marques bought for this space. The nearby windows provide daylight for product shots."],
  ["Gray Wall Room",31,37,1, 4.46,6.53,2.83,1.44,2.15, 1007,"Gray walls take colored light well. With a second set room the team can leave one shoot in place while building another."],
  ["Waveform",37,42,1, 3.29,5.92,2.47,1.38,2.65, 1074,"The podcast desk is surrounded by microphones and locked-off cameras. Triangular acoustic tiles frame the Waveform mark behind the hosts."]
].map(([name,l,r,side,x,z,tx,ty,tz,time,description],id)=>{
  const flip = side===1
  const len=lengths[id],sx=id===13?5/7:id===11?6/7:1,sz=scaleZ[id]
  const dx=(x-tx)*sx,dz=(z-tz)*sz,inset=id===13?1.274:0
  return {name,id,l,r,side,w:r-l,time,description,len,sx,sz,inset,top:flip?depth-len:0,
    x:flip?r-x*sx:l+x*sx,z:flip?depth-(z-inset)*sz:z*sz,
    yaw:Math.atan2(dx,dz)+(flip?Math.PI:0),pitch:Math.atan2(ty-1.57,Math.hypot(dx,dz))}
})
export const walls=[],blocks=[]
export function place(id,x,y,z){
  if(id===14)return [x,y,z]
  const {side,l,r,sx,sz,inset}=rooms[id]
  return [side?r-x*sx:l+x*sx,y,side?depth-(z-inset)*sz:z*sz]
}
export function block(x,z,w,d,wall=false){
  const b=[x-w/2,z-d/2,x+w/2,z+d/2]
  blocks.push(b)
  if(wall) walls.push(b)
}
export function open(x,z,pad=.22){
  return x>pad && x<width-pad && z>pad && z<depth-pad && !blocks.some(([a,b,c,d])=>x>a-pad&&x<c+pad&&z>b-pad&&z<d+pad)
}
export function move(p,dx,dz){
  const steps=Math.ceil(Math.hypot(dx,dz)/.08)
  for(let j=0;j<steps;j++){
    if(open(p.x+dx/steps,p.z))p.x+=dx/steps
    if(open(p.x,p.z+dz/steps))p.z+=dz/steps
  }
}
export function roomAt(x,z){
  return rooms.find(r=>r.l<=x&&r.r>x&&z>=r.top&&z<=r.top+r.len)??null
}
