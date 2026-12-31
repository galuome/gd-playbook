import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=name=>fs.readFileSync(name,'utf8').replace(/\r\n/g,'\n')
const portrait=fs.readFileSync('assets/portrait.webp').toString('base64')
const book=JSON.parse(read('src/handbook.json'))
const script=read('src/app.js')
new Function(script)
const validate=new Function(script.slice(script.indexOf('function validate('),script.indexOf('function portable('))+'\nreturn validate')()
assert.equal(validate(book),null,'手册数据格式错误')
const parts={
 TITLE:(book.title+' · '+book.brand).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),
 CSS:read('src/style.css').replace('{{PORTRAIT}}',portrait),
 BOOK:JSON.stringify(book).replace(/</g,'\\u003c').replace(/>/g,'\\u003e'),
 SCRIPT:script
}
const html=read('src/page.html').replace(/\{\{(TITLE|CSS|BOOK|SCRIPT)\}\}/g,(_,name)=>parts[name])
assert.equal((html.match(/<\/script>/gi)||[]).length,2)
assert(!html.includes('/api/book')&&!html.includes('data-hosted')&&!html.includes('appgprj_'))
assert(html.includes("readOnly=location.protocol!=='file:'"))
assert(html.includes('if(readOnly)throw Error'))
assert.deepEqual(JSON.parse(html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1]),book)
if(process.argv.includes('--check')){
 assert.equal(read('index.html')===html,true,'请先运行 npm run build 以同步 index.html')
}else{
 fs.writeFileSync('index.html',html)
}
console.log(book.title,book.ver,book.ch.length+' 章',book.ch.reduce((s,c)=>s+c.list.length,0)+' 节')
