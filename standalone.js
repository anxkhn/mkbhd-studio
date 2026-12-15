import {readFileSync,writeFileSync} from 'node:fs'

const load = path => readFileSync('dist/'+path,'utf8')
let html=load('index.html')
const code=load(html.match(/src="(.+?\.js)"/)[1])
html=html.replace(/<script [^>]*src="[^>]*><\/script>/,'')
  .replace(/<link rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/,(_,path)=>`<style>${load(path)}</style>`)
  .replace('</body>',()=>`<script type="module">/* TOUR_BUNDLE */</script></body>`)
writeFileSync('dist/portable.txt',html)
html=html.replace('/* TOUR_BUNDLE */',()=>code.replaceAll('</script','<\\/script'))
writeFileSync('dist/index.html',html)
writeFileSync('Studio Tour.html',html)
console.log(`Studio Tour.html: ${(Buffer.byteLength(html)/1024).toFixed(1)} KiB, standalone`)
