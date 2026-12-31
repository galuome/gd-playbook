import fs from 'node:fs'
import {resolve} from 'node:path'
if(!process.argv[2])throw Error('请指定本地编辑后保存的 HTML 路径')
const raw=fs.readFileSync(resolve(process.argv[2]),'utf8')
const match=raw.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)
if(!match)throw Error('无法识别手册数据')
const book=JSON.parse(match[1])
const script=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8')
const validate=new Function(script.slice(script.indexOf('function validate('),script.indexOf('function portable('))+'\nreturn validate')()
if(validate(book)!==null)throw Error('手册数据不完整')
fs.writeFileSync(new URL('../src/handbook.json',import.meta.url),JSON.stringify(book,null,2)+'\n')
console.log('已导入内容。请核对 git diff，再运行 npm run build。')
