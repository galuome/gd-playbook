// Generate GitHub's native reading view from the same data as the offline book.
const site = 'https://galuome.github.io/studio-playbook/'
const issues = 'https://github.com/galuome/studio-playbook/issues'
const label = '过河练习｜'
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const text = s => escape(s).replace(/([\\|*_\x60\[\]~])/g, '\\$1')
  .replace(/^(\s*)([#+-])(?=\s)/gm, '$1\\$2').replace(/^(\s*\d+)([.)])(?=\s)/gm,'$1\\$2')
const heading = s => text(s.replace(/[\r\n]+/g,' '))
const pad = n => String(n).padStart(2,'0')
const anchor = name => '<a name="'+name+'"></a>'

// A rich edit also has a plain-text mirror in list. Preserve lists and emphasis
// when present. Never include imported attributes or arbitrary HTML.
const tags = new Set(['b','strong','i','em','u','s','strike','p','div','ul','ol','li','br','span'])
function rich(nodes, depth = 0) {
  if (!Array.isArray(nodes) || depth > 32) return ''
  return nodes.map(n => {
    if (typeof n === 'string') return escape(n).replace(/\n/g,'<br>')
    if (!Array.isArray(n) || !tags.has(n[0])) return ''
    if (n[0] === 'br') return '<br>'
    return '<'+n[0]+'>'+rich(n[1], depth+1)+'</'+n[0]+'>'
  }).join('')
}

function paragraph(s) {
  if (s.startsWith(label)) return '> **过河练习**　'+text(s.slice(label.length)).replace(/\n/g,'\n> ')
  return text(s)
}

export function renderReadme(book, foreword, afterword) {
  const sections = book.ch.reduce((total,c)=>total+c.list.length,0)
  const chapters = book.ch.map((c,i)=>({
    ...c, n:i+1, id:'c'+(i+1), title:pad(i+1)+' '+heading(c.name)
  }))
  const entries = chapters.map(c=>{
    const parts = c.list.map(([name],i)=>'['+heading(name)+'](#'+c.id+'-'+(i+1)+')')
    return '| **['+c.title+'](#'+c.id+')** | '+parts.join(' · ')+' |'
  })
  const out = [
    '<!-- 由 npm run build 生成。正文请编辑 src/handbook.json。 -->',
    '# '+heading(book.brand)+' · '+heading(book.title),
    '**[从头读](#c1)　·　[按章节读](#contents)　·　[网页版]('+site+')　·　[下载可编辑 HTML]('+site+'#download)　·　[修订记录](CHANGELOG.md)**',
    '[!['+heading(book.brand+book.title)+' 封面](assets/cover.jpg)]('+site+')',
    '**'+heading(book.ver)+'　/　'+chapters.length+' 章　/　'+sections+' 节**　　'+text(book.intro),
    foreword.trim(),
    anchor('contents'),
    '## 全文目录',
    '点击章节或小节，就能在本页跳转。每章都有一道「过河练习」。带着同一条河，从任务描述一直走到上线后的玩家反馈。',
    ['| 章节 | 小节 |','| --- | --- |',...entries].join('\n'),
    '[如何在本地编辑](#local-copy)　·　[分享实践与反例]('+issues+'/new?template=practice.md)　·　[参与修订](CONTRIBUTING.md)'
  ]
  for (const c of chapters) {
    out.push(anchor(c.id), '## '+c.title)
    if (c.intro) out.push('**'+text(c.intro)+'**')
    c.list.forEach(([title,...ps],i)=>{
      out.push(anchor(c.id+'-'+(i+1)), '### '+c.n+'.'+(i+1)+' '+heading(title))
      const formatted=rich(c.rich?.[i])
      if(formatted) out.push('<div>'+formatted+'</div>')
      else out.push(...ps.map(paragraph))
    })
    const next=chapters[c.n]
    const feedback=issues+'/new?template=practice.md&title='+encodeURIComponent('['+book.ver+' · '+c.name+'] ')
    out.push('[↑ 目录](#contents)　·　[网页版本章]('+site+'#'+c.id+')　·　[讨论本章]('+feedback+')'+
      (next?'　·　[下一章 · '+heading(next.name)+' →](#'+next.id+')':''))
  }
  out.push(anchor('local-copy'), afterword.trim(), '[↑ 回到目录](#contents)　·　[修订记录](CHANGELOG.md)　·　[维护与投稿说明](CONTRIBUTING.md)')
  return out.join('\n\n')+'\n'
}
