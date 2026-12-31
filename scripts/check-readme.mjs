import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {renderReadme} from './readme.mjs'

const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8')
const book = JSON.parse(read('src/handbook.json'))
const md = read('README.md')
const html = read('index.html')
const embedded = JSON.parse(html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1])
assert.deepEqual(embedded,book)
let count = 0
for (const [i,chapter] of book.ch.entries()) {
  for (const [j,section] of chapter.list.entries()) {
    count++
    const id = 'c'+(i+1)+'-'+(j+1)
    const anchor = '<a name="'+id+'"></a>'
    const block = md.split(anchor)[1].split('<a name=')[0]
    assert(block.includes('### '+(i+1)+'.'+(j+1)+' '), id)
    if (chapter.rich?.[j]) continue
    for (const line of section.slice(1)) {
      const plain = block.replaceAll('> **过河练习**　','过河练习｜')
        .replace(/\\([\\|*_\x60\[\]~#+.\-)])/g,'$1').replace(/\n> /g,'\n')
        .replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&')
      assert(plain.includes(line), '正文可能遗漏段落 '+id)
    }
  }
}
assert.equal((md.match(/^### \d+\.\d+ /gm)||[]).length,count)
const sample=structuredClone(book)
sample.ch=[{name:'测试章节',intro:'',list:[['列表','原文']],rich:[[['ul',[['li',[['b',['<测试>']]]]]],['script',['ignored']]]]}]
const rendered=renderReadme(sample,'','')
assert(rendered.includes('<ul><li><b>&lt;测试&gt;</b></li></ul>'))
assert(!rendered.includes('<script>'))
console.log('GitHub 目录、章节正文和 HTML 一致，富文本示例通过')
