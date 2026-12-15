const cdn=import.meta.env.VITE_LABS==='1'?'https://cdn.anaskhan.me/mkbhd-studio/':''
const photos=cdn?null:import.meta.glob('./artwork/*.jpg',{eager:true,query:'?inline',import:'default'})
const frames=cdn?null:import.meta.glob('./stills/*.webp',{eager:true,query:'?inline',import:'default'})

export const artwork=name=>cdn?`${cdn}images/${name}.jpg`:photos[`./artwork/${name}.jpg`]
export const still=time=>cdn?`${cdn}stills/${time}.webp`:frames[`./stills/${time}.webp`]
