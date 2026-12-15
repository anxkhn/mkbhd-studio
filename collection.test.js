import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {place,rooms,width,depth} from './layout.js'
import {real} from './references.js'

const items=[]
for(const file of readdirSync(new URL('./collection/',import.meta.url))){
  if(file.endsWith('.js'))items.push(...(await import(`./collection/${file}`)).default)
}

test('Every story has a unique name, a physical anchor and a valid source',()=>{
  const names=new Set()
  for(const [id,name,x,y,z,radius,fact,time,note,source,when] of items){
    assert.ok(!names.has(name),name);names.add(name)
    const [a,b,c]=place(id,x,y,z)
    assert.ok(a>=0&&a<=width&&b>=0&&b<=4.32&&c>=0&&c<=depth&&radius>0,name)
    assert.ok(fact&&note&&time>=335&&time<1155,name)
    if(source){assert.match(source,/^[a-zA-Z0-9_-]{11}$/);assert.ok(Number.isFinite(when)&&when>=0,name)}
  }
  for(const {id,name} of rooms)assert.ok(items.some(row=>row[0]===id),name)
})

test('References have timecodes and optional local stills are intact',()=>{
  const times=new Set([...real.map(r=>r[0]),...items.map(r=>r[7])])
  for(const t of times){
    assert.ok(Number.isFinite(t)&&t>=335&&t<1155)
    const file=new URL(`./stills/${t}.webp`,import.meta.url)
    if(!existsSync(file))continue
    const data=readFileSync(file)
    assert.equal(data.toString('ascii',8,12),'WEBP')
    assert.equal(data.readUInt32LE(4)+8,data.length,`Incomplete still at ${t}s`)
  }
  console.log(`${items.length} object stories, ${times.size} distinct farewell tour timestamps`)
})
