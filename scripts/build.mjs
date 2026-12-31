import {renderReadme} from './readme.mjs'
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
const markdown = renderReadme(book, read('src/foreword.md'), read('src/afterword.md'))
const anchors = [...markdown.matchAll(/<a name="([^"]+)"><\/a>/g)].map(m=>m[1])
const targets = new Set(anchors)
assert.equal(targets.size,anchors.length,'目录锚点不可重复')
for (const [,id] of markdown.matchAll(/\]\(#([^)]+)\)/g)) assert(targets.has(id),'失效的目录跳转 '+id)
for (const [i,chapter] of book.ch.entries()) {
  const id = 'c'+(i+1)
  assert(targets.has(id) && markdown.includes('](#'+id+')'))
  chapter.list.forEach((_,j)=>{
    const key=id+'-'+(j+1)
    assert(targets.has(key) && markdown.includes('](#'+key+')'),'缺少小节 '+key)
  })
}
for (const file of ['CHANGELOG.md','CONTRIBUTING.md','assets/cover.jpg','.github/ISSUE_TEMPLATE/practice.md']) assert(fs.existsSync(file),file)
for (const [file,output] of [['README.md',markdown],['index.html',html]]) {
  if (process.argv.includes('--check')) {
    assert.equal(read(file)===output,true,'请运行 npm run build 同步 '+file)
  } else fs.writeFileSync(file,output)
}
console.log(book.title,book.ver,book.ch.length+' 章',book.ch.reduce((s,c)=>s+c.list.length,0)+' 节')
