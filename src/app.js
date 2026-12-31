
'use strict';
const $=s=>document.querySelector(s),box=$('#box'),source=JSON.parse($('#data').textContent),script=document.currentScript.textContent,style=$('style').textContent,clone=x=>JSON.parse(JSON.stringify(x)),esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nn=n=>String(n).padStart(2,'0'),key='studio-guide:'+source.uid;
const paths={search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',edit:'M15 5l4 4M4 20l4-1L21 6l-4-4L4 15z',save:'M4 3h13l4 4v14H3V3h1M7 3v6h9V3M7 20v-7h10v7',book:'M12 6c-4-3-7-2-10-2v15q5-2 10 1 5-3 10-1V4q-5-1-10 2v14',list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',close:'M5 5l14 14M19 5 5 19',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',trash:'M3 6h18M10 3h4M6 6l1 15h10l1-15M10 10v7M14 10v7',plus:'M4 12h16M12 4v16'}
const ic=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
const logo='<svg viewBox="0 0 40 40"><path fill="#fa3945" d="M1 2h24L39 16v22H14L1 25Z"/><path d="M7 18h5v-5h5v5h5v5h-5v5h-5v-5H7zM26 14h5v5h-5zm-1 9h5v5h-5z" fill="#fff5ec"/></svg>';
const glyphs={P:'M0 0H43Q59 0 59 19V48Q59 65 42 65H21V100H0ZM21 17V48H33Q38 48 38 42V23Q38 17 33 17Z',L:'M0 0H21V82H55V100H0Z',A:'M0 100L15 0H47L62 100H40L38 80H23L21 100ZM25 63H36L31 16Z',Y:'M0 0H22L32 41L41 0H63L42 62V100H21V62Z',B:'M0 0H42Q59 0 59 17V35Q59 46 50 49Q61 52 61 65V83Q61 100 44 100H0ZM21 17V41H32Q38 41 38 34V23Q38 17 32 17ZM21 57V83H33Q39 83 39 77V63Q39 57 33 57Z',O:'M0 20Q0 0 20 0H40Q60 0 60 20V80Q60 100 40 100H20Q0 100 0 80ZM21 24V76Q21 83 30 83Q39 83 39 76V24Q39 17 30 17Q21 17 21 24Z',K:'M0 0H21V40L39 0H62L40 46L63 100H39L26 66L21 76V100H0Z'};
const word='<svg class="wordmark" aria-label="PLAYBOOK" viewBox="0 0 578 100"><g fill="currentColor" fill-rule="evenodd">'+[...'PLAYBOOK'].map((l,i)=>'<path transform="translate('+[0,66,125,186,255,324,392,460][i]+')" d="'+glyphs[l]+'"/>').join('')+'</g><path fill="#ff3746" d="M536 81h42v19h-42zM26 23l10 10-10 10z"/></svg>'
function notice(s){clearTimeout(timer);$('#msg').textContent=s;$('#msg').hidden=false;timer=setTimeout(()=>$('#msg').hidden=true,4100)}
function cmd(act,name,icon,cl='btn'){
 if(readOnly&&/^(edit|chapter|body:|new|newsec|save|delete|import)/.test(act))return ''
 return '<button class="'+cl+'" data-act="'+act+'" title="'+esc(name)+'" aria-label="'+esc(name)+'">'+(icon?ic(icon):'')+(cl==='icon'?'':esc(name))+'</button>'}
function drawHead(){
document.title=(idx>=0?data.ch[idx].name+' · ':'')+data.title+' · '+data.brand;
$('header').innerHTML='<div class="shell row"><a class="logo row" aria-label="'+esc(data.brand)+'首页" href="#home">'+logo+'<span>'+esc(data.brand)+'</span></a><nav class="row"><a class="'+(idx<0?'sel':'')+'" href="#home">首页</a><a href="#index">目录</a><a class="'+(idx>=0?'sel':'')+'" href="#c1">阅读</a></nav><div class="actions row">'+'<button class="find row" aria-label="搜索规范" data-act="find">'+ic('search')+'<span>搜索</span><kbd>Ctrl K</kbd></button>'+cmd('theme','切换明暗',document.body.classList.contains('lite')?'moon':'sun','icon')+(readOnly?'<a class="gitlink" target="_blank" rel="noopener noreferrer" href="'+repo+'" title="查看 GitHub 项目">GitHub ↗</a>':cmd('edit','编辑','edit').replace('title="编辑"','title="编辑基本信息"'))+cmd('download',readOnly?'下载 HTML':'下载','download','btn hot').replace('title="下载"','title="下载完整 HTML"')+'</div></div>';
$('footer').innerHTML='<div class="shell row spread"><span>'+esc(data.brand)+' · '+esc(data.title)+'　'+esc(data.ver)+'</span><div class="row">' + (readOnly?'<a href="'+repo+'#readme" target="_blank" rel="noopener noreferrer">GitHub 全文 ↗</a>':'') + '<button data-act="help">使用说明</button>' + (readOnly?'<a href="'+repo+'/issues" target="_blank" rel="noopener noreferrer">提出建议 ↗</a>':'<button data-act="import">导入手册</button>') + '<a href="#home">回到首页</a></div></div>'
}
function home(){let n=data.ch.reduce((s,c)=>s+c.list.length,0);
return '<div class="cover"><div class="hero shell"><button class="motion" type="button" aria-label="暂停动效" title="暂停动效"><i></i></button><div class="ghost" aria-hidden="true">PLAY</div><div class="art" role="img" aria-label="戴红色耳机、手持游戏手柄的原创角色"><div class="portrait" aria-hidden="true"><svg class="fx" viewBox="0 0 1254 1254" fill="none"><defs><linearGradient id="lid1" x1="0" x2=".28" y1=".1" y2="1"><stop stop-color="#aa5037"/><stop offset=".46" stop-color="#e99670"/><stop offset=".75" stop-color="#faaf8a"/><stop offset="1" stop-color="#f8b18b"/></linearGradient><linearGradient id="lid2" x1="0" y1=".5" x2="1" y2=".6"><stop stop-color="#55221a"/><stop offset=".48" stop-color="#cb795c"/><stop offset=".84" stop-color="#f1a278"/><stop offset="1" stop-color="#e99070"/></linearGradient><radialGradient id="shine"><stop stop-color="#fff5c3"/><stop offset=".2" stop-color="#ffa966" stop-opacity=".85"/><stop offset=".56" stop-color="#ff422e" stop-opacity=".42"/><stop offset="1" stop-color="#ff4949" stop-opacity="0"/></radialGradient><radialGradient id="spark"><stop stop-color="#fffbe9"/><stop offset=".28" stop-color="#ffd78d"/><stop offset=".45" stop-color="#ff6551" stop-opacity=".85"/><stop offset="1" stop-color="#ff4130" stop-opacity="0"/></radialGradient></defs><g class="lids"><path fill="url(#lid1)" d="M398 316Q406 298 414 284Q442 256 483 265L495 270Q496 285 481 300Q448 319 408 328Z"/><path stroke="#984c37" stroke-width="1.6" d="M407 307Q433 273 475 279"/><path fill="#240e13" d="M405 317Q433 321 471 294L486 281L480 290L494 282Q476 308 442 316Q420 323 405 317Z"/><path stroke="#291013" stroke-width="2.2" d="M465 303Q481 298 488 291M461 306L476 302M451 311L464 310"/><path fill="url(#lid2)" d="M310 359Q329 337 361 347Q363 359 345 380L333 391L322 382Z"/><path stroke="#743522" stroke-width="1.4" d="M322 362Q343 346 357 354"/><path fill="#1e0a11" d="M356 365Q343 387 321 386L310 380L321 380L312 374Q334 385 356 365Z"/></g><g class="lighttrail" stroke-linecap="round" stroke-width="2.8" stroke-dasharray="82 658"><path stroke="#ffaf7a" d="M165 340Q235 269 271 194Q323 93 402 114"/><path stroke="#ff8967" d="M732 139C822 206 853 262 961 228S1125 171 1182 250"/><path stroke="#91beff" d="M846 32C909 166 1065 183 1069 98"/><path stroke="#81bbff" d="M921 397C1030 446 1124 377 1136 322"/></g><g class="headset"><circle cx="716" cy="294" r="117" fill="url(#shine)"/><path fill="#fff3cd" d="M711 248L722 284L751 298L724 300L721 339L711 302L682 290L709 286Z"/></g><g class="flare"><path fill="#fffbe3" d="M715 209Q720 288 723 288L786 299L722 300L721 384L710 301L650 287L710 287Z"/></g><g class="pad" fill="url(#spark)"><circle cx="728" cy="824" r="43"/><circle cx="761" cy="803" r="43"/><circle cx="791" cy="830" r="42"/><circle cx="756" cy="854" r="38"/></g></svg></div></div><div class="copy"><div class="eyebrow"><span class="bar"></span>GAME DESIGN &amp; DEVELOPMENT</div>'+word+'<h1>'+esc(data.title)+'<span>。</span></h1><p>'+esc(data.intro)+'</p><div class="row"><a class="btn hot" href="#c1">'+ic('book')+'开始阅读</a><a class="btn glass" href="#index">'+ic('list')+'浏览目录</a></div><div class="tags">'+data.values.split(/\s+/).map(v=>'<i>'+esc(v)+'</i>').join('')+'</div></div><span class="mono sideprint">STUDIO　//　GUIDELINES</span><span class="cross c1">+</span><span class="cross c2">+</span><span class="ver mono">EDITION　'+esc(data.ver)+'</span></div></div><div id="index" class="index shell"><div class="row spread"><h2>手册目录</h2><span class="mono">'+data.ch.length+' 章　/　'+n+' 节</span></div><div class="columns">'+data.ch.map((c,i)=>'<a class="entry" href="#c'+(i+1)+'"><span class="no">'+nn(i+1)+'</span><div><h3>'+esc(c.name)+'</h3><p>'+esc(c.list.map(l=>l[0]).join('、'))+'</p></div></a>').join('')+'</div></div>'}
function show(){clearMotion();lastHash=location.hash;let m=location.hash.match(/^#c(\d+)(?:-(\d+))?$/);idx=m&&data.ch[+m[1]-1]?+m[1]-1:-1;drawHead();$('main').innerHTML=idx<0?home():read(idx);if(idx<0)scene();window.scrollTo(0,0);if(location.hash==='#index')$('#index').scrollIntoView();if(idx>=0&&m[2])$('#s'+m[2])?.scrollIntoView();sync()}
function sync(){let current=0;document.querySelectorAll('article section').forEach((el,j)=>{if(el.getBoundingClientRect().top<=124)current=j});let a=document.querySelectorAll('.right a');if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4)current=a.length-1;a.forEach((el,j)=>el.classList.toggle('sel',j===current))}
function modal(title,body,foot='',cls=''){box.className=cls;box.innerHTML='<div class="row spread dhead"><h2>'+title+'</h2>'+cmd('close','关闭','close','icon')+'</div><div class="dmain">'+body+'</div>'+(foot?'<div class="dfoot row">'+foot+'</div>':'');if(!box.open)box.showModal()}
function search(){sheet='find';modal('搜索手册','<input id="query" placeholder="输入关键词，搜索全部章节" aria-label="搜索关键词"><div class="results"></div>');let q=$('#query');q.focus();q.oninput=()=>{let t=q.value.trim().toLowerCase(),out=[];function hit(txt){let p=txt.toLowerCase().indexOf(t);if(!t||p<0)return esc(txt.slice(0,65));return (p>21?'…':'')+esc(txt.slice(Math.max(0,p-21),p))+'<mark>'+esc(txt.slice(p,p+t.length))+'</mark>'+esc(txt.slice(p+t.length,p+t.length+45))}
data.ch.forEach((c,i)=>{[[c.name,c.intro],...c.list].forEach(([name,...ps],j)=>{let txt=ps.join(' ');if((!t&&!j)||(t&&(name+txt).toLowerCase().includes(t)))out.push('<a class="result" href="#c'+(i+1)+(j?'-'+j:'')+'"><span class="no">'+(i+1)+(j?'.'+j:'')+'</span>　'+hit(name)+'<p>'+hit(txt)+'</p></a>')})});$('.results').innerHTML=out.join('')||'没有匹配内容，换个关键词试试。';$('.results').scrollTop=0};q.oninput();q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('.result')?.click()}}

function input(name,k,v,rows=0){return '<label>'+name+(rows?'<textarea rows="'+rows+'" data-f="'+k+'">'+esc(v)+'</textarea>':'<input data-f="'+k+'" value="'+esc(v)+'">')+'</label>'}
function validate(obj){
for(let x of ['title','brand','ver','intro','values'])if(typeof obj[x]!=='string'||!obj[x].trim())return -1;
if(!Array.isArray(obj.ch)||!obj.ch.length)throw Error();
for(let [i,c] of obj.ch.entries()){if(!c.name.trim()||![c.name,c.en,c.intro].every(x=>typeof x==='string')||!Array.isArray(c.list)||(c.rich!=null&&!Array.isArray(c.rich))||!c.list.every(l=>Array.isArray(l)&&l.length>1&&l.every(x=>typeof x==='string')&&l[0].trim()&&l.slice(1).join('').trim()))return i}return null}
function portable(data){
let json=JSON.stringify(data).replace(/</g,'\\u003c').replace(/>/g,'\\u003e');
return '<!DOCTYPE html>\n<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(data.title+' · '+data.brand)+'</title><style>'+style+'</style></head><body><header></header><main></main><footer></footer><dialog id="box"></dialog><div id="msg" role="status" hidden></div><script id="data" type="application/json">'+json+'<\/script><script>'+script+'<\/script></body></html>'}
let data=source,idx=-1,sheet=null,timer,edit=null,busy=false,handle=null,lastHash=location.hash
const repo='https://github.com/galuome/studio-playbook'
const readOnly=location.protocol!=='file:'
const direct=location.protocol==='file:'&&typeof showOpenFilePicker==='function'
Object.assign(paths,{download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',undo:'M9 5 4 10l5 5M4 10h10q7 0 6 6t-5 4',redo:'M15 5l5 5-5 5m5-5H10q-7 0-6 6t5 4',bold:'M6 4h7a4 4 0 0 1 0 8H6zM6 12h8a4 4 0 0 1 0 8H6z',italic:'M11 4h8M5 20h8M15 4 9 20',underline:'M6 3v7a6 6 0 0 0 12 0V3M4 21h16',ordered:'M9 5h12M9 12h12M9 19h12M3 4l1-1v5M3 15q2-2 2 0l-2 4h2',clean:'M4 5h16M12 5l-4 14M15 14l6 6m0-6-6 6'})
try{if(localStorage.getItem('pb-theme')==='light')document.body.classList.add('lite')
}catch{}
const tags=['b','strong','i','em','u','s','strike','p','div','ul','ol','li','br']
function richText(nodes,depth=0){
 if(!Array.isArray(nodes)||depth>32)return ''
 return nodes.map(n=>typeof n==='string'?esc(n):Array.isArray(n)&&tags.includes(n[0])?n[0]==='br'?'<br>':'<'+n[0]+'>'+richText(n[1],depth+1)+'</'+n[0]+'>':'').join('')
}
function tree(el,depth=0){
 if(depth>32)return [el.textContent]
 return Array.from(el.childNodes,n=>{if(n.nodeType===3)return n.data;let t=n.localName;if(t==='span'){let r=tree(n,depth+1);for(let [ok,b] of [[n.style.fontWeight==='bold','b'],[n.style.fontStyle==='italic','i'],[n.style.textDecoration.includes('underline'),'u']])if(ok)r=[[b,r]];return ['div'===n.style.display?'div':'span',r]}return tags.includes(t)?[t,tree(n,depth+1)]:n.textContent||''})
}
tags.push('span')
function prose(c,j){return richText(c.rich?.[j])||c.list[j].slice(1).map(p=>'<p>'+esc(p)+'</p>').join('')}
function readingProse(c,j){
 // Keep the editable paragraphs as plain text, including the exercise label.
 return prose(c,j).replace(/<p>过河练习｜/g,'<p class="river"><strong>过河练习</strong>')
}
function read(i){
 let c=data.ch[i],h='#c'+(i+1)
 let left='<aside class="rail"><label>手册目录</label>'+cmd('new','新增章节','plus','btn add')+data.ch.map((x,j)=>'<a class="'+(j===i?'sel':'')+'" href="#c'+(j+1)+'"><span>'+nn(j+1)+'</span>'+esc(x.name)+'</a>').join('')+'<a href="#index">全部章节</a></aside>'
 let right='<aside class="rail right"><label>本章内容</label>'+c.list.map((l,j)=>'<a href="'+h+'-'+(j+1)+'">'+esc(l[0])+'</a>').join('')+'</aside>'
 let top='<div id="chapter"><div class="row chbar"><div class="idx">'+nn(i+1)+(c.en?'　/　'+esc(c.en):'')+'</div>'+cmd('new','新增章节','plus','flat mobileadd')+cmd('chapter','编辑章节','edit','flat')+'<a href="#index" class="mobile quiet">全部章节</a></div><h1>'+esc(c.name)+'</h1><p class="lead">'+esc(c.intro)+'</p></div>'
 let notes=c.list.map(([t],j)=>'<section id="s'+(j+1)+'"><div class="sectionbar"><h2><a class="no" href="'+h+'-'+(j+1)+'">'+(i+1)+'.'+(j+1)+'</a>'+esc(t)+'</h2>'+cmd('body:'+j,'编辑正文','edit','flat')+'</div><div class="prose">'+readingProse(c,j)+'</div></section>').join('')
 let next='<div class="next row spread">'+[i-1,i+1].map((k,j)=>'<a style="text-align:'+(j?'right':'left')+'" href="'+(data.ch[k]?'#c'+(k+1):'#index')+'"><small>'+(j?'下一章':'上一章')+'</small>'+esc(data.ch[k]?.name||'手册目录')+'</a>').join('')+'</div>'
 return '<div class="read">'+left+'<article>'+top+notes+(readOnly?'':'<div class="addrow">'+cmd('newsec','新增小节','plus','btn add')+'</div>')+next+'</article>'+right+'</div>'
}
function hint(){
 if(handle)return '将写入 '+handle.name
 if(direct)return '首次保存请选中当前打开的 HTML 并允许写入。本页后续保存将直接更新它。'
 return '此浏览器无法覆盖原文件。保存将下载新版 HTML，请用新版替换旧文件。'
}
const where=()=>'<small class="savehint" role="status">'+esc(hint())+'</small>'
function finish(text,remove=''){return '<div class="row finish">'+(remove?cmd('delete','删除'+remove,'trash','flat danger'):'<span class="spacer"></span>')+cmd('cancel','取消')+cmd('save',text,'save','btn hot')+'</div>'+where()}
function position(a,j,adding){
 let len=a.length+Number(adding)
 if(len<2)return ''
 return '<label>排列位置<select id="position">'+Array.from({length:len},(_,k)=>'<option value="'+k+'" '+(k===j?'selected':'')+'>第 '+(k+1)+' 位</option>').join('')+'</select></label>'
}
function toolbar(){return '<div class="tools" role="toolbar" aria-label="正文格式">'+[['undo','撤销'],['redo','重做'],null,['bold','加粗'],['italic','斜体'],['underline','下划线'],null,['insertUnorderedList','项目符号','list'],['insertOrderedList','编号列表','ordered'],['removeFormat','清除文字格式','clean']].map(x=>x?cmd('fmt:'+x[0],x[1],x[2]||x[0],'icon'):'<i></i>').join('')+'</div>'}
function start(kind,j){
 if(readOnly)return
 if(edit||busy)return notice('请先保存或取消当前编辑')
 edit={kind,j,dirty:false,y:scrollY};document.body.classList.add('editmode')
 if(kind==='info'){
  sheet='info';modal('编辑基本信息',input('工作室名称','brand',data.brand)+input('手册名称','title',data.title)+input('版本号','ver',data.ver)+input('首页简介','intro',data.intro,3)+input('品质关键词 · 用空格分隔','values',data.values),where()+cmd('cancel','取消')+cmd('save','保存','save','btn hot'),'editor');return
 }
 let c=data.ch[idx],body=kind==='body',add=j<0,arr=body?c.list:data.ch,p=add?arr.length:j
 let target=body?add?$('.addrow'):$('#s'+(j+1)):$('#chapter'),x=add?{}:c
 let form=body?input('小节标题','heading',add?'':c.list[j][0])+position(arr,p,add)+toolbar()+'<div class="rich" contenteditable="true" role="textbox" aria-label="正文" aria-multiline="true" spellcheck="false">'+(add?'':prose(c,j))+'</div>':input('章节标题','name',x.name||'')+input('英文短标题（选填）','en',x.en||'')+input('章节导言（选填）','intro',x.intro||'',2)+position(arr,p,add)
 target.innerHTML='<div class="paper"><div class="title">'+(add?'新增':'编辑')+(body?add?'小节':'正文':'章节')+'</div>'+form+finish(body?'保存正文':'保存章节',add||(!body&&arr.length===1)?'':body?'小节':'章节')+'</div>'
 target.scrollIntoView({block:'start'});let rich=$('.rich')
 if(rich){rich.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))};rich.ondrop=e=>e.preventDefault();$('.tools').onmousedown=e=>e.preventDefault()}
 ;(rich&&!add?rich:$('.paper input')).focus({preventScroll:true})
}
function makeNext(del){
 let next=clone(data),{kind,j}=edit,add=j<0,chap=kind==='chapter',val=k=>$('[data-f="'+k+'"]').value.trim()
 let to=+($('#position')?.value||0),target=location.hash
 if(kind==='info'){for(let k of ['brand','title','ver','intro','values'])next[k]=val(k)}
 else if(kind==='import'){next=clone(edit.value);target='#home'}
 else{
  let c=next.ch[idx],a=chap?next.ch:c.list
  if(chap){
   let x=add?{list:[]}:a.splice(j,1)[0]
   if(!del)a.splice(to,0,Object.assign(x,{name:val('name'),en:val('en'),intro:val('intro')}))
   target='#c'+(del?Math.min(j+1,a.length):to+1)
  }else{
   if(!c.rich)c.rich=a.map(()=>null)
   if(!add){a.splice(j,1);c.rich.splice(j,1)}
   if(!del){let r=$('.rich');a.splice(to,0,[val('heading'),...r.innerText.trim().split(/\n+/)]);c.rich.splice(to,0,tree(r))}
   target='#c'+(idx+1)+(del?'':'-'+(to+1))
  }
 }
 if(validate(next)!==null)throw Error(kind==='info'?'请补全基本信息。':chap?'请填写章节标题。':'请填写小节标题和正文。')
 next.uid=Date.now().toString(36)+Math.random().toString(36).slice(2,10)
 return {next,target}
}
function filename(v){return (v.brand+'-'+v.title+'-'+v.ver).replace(/[\\/:*?"<>|]/g,'-').slice(0,120)+'.html'}
function download(v){
 let a=document.createElement('a'),url=URL.createObjectURL(new Blob([portable(v)],{type:'text/html;charset=utf-8'}))
 a.href=url;a.download=filename(v);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
function decode(raw){
 let match=raw.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)
 if(!match)throw Error('请选择本手册导出的 HTML。')
 let obj=JSON.parse(match[1]);if(validate(obj)!==null)throw Error('文件内容不完整。');return obj
}
let written=null
async function persist(next){
 if(readOnly)throw Error('在线预览为只读，请下载后编辑。')
 if(!direct){download(next);return '已请求下载新版 HTML，原文件没有改变。请保留下载的新版。'}
 const name=decodeURIComponent(location.pathname.split('/').pop())
 let file=handle
 if(!file){
  ;[file]=await window.showOpenFilePicker({multiple:false,types:[{description:'当前手册 · '+name,accept:{'text/html':['.html','.htm']}}]})
  if(file.name!==name)throw Error('请选择当前打开的文件「'+name+'」。')
 }
 if(file.requestPermission&&(await file.requestPermission({mode:'readwrite'}))!=='granted')throw Error('未获得写入权限。可重试或下载草稿。')
 let stream
 try{
  stream=await file.createWritable({mode:'exclusive'})
  let raw=await (await file.getFile()).text()
  if(written!==null?raw!==written:JSON.stringify(decode(raw))!==JSON.stringify(data)||!raw.includes(script.trim().slice(-96)))throw Error('所选文件与当前版本不一致，已停止写入。请下载草稿后核对。')
  let out=portable(next);await stream.write(out);await stream.close();stream=null
  handle=file;written=out
  return '已写入 '+handle.name
 }catch(e){if(stream)try{await stream.abort()}catch{}throw e}
}
function end(){
 edit=null;sheet=null;box.close();box.innerHTML='';document.body.classList.remove('editmode')
}
function warn(s,backup){
 let h=$('.savehint');if(!h)return
 h.classList.add('error');h.textContent=s
 if(backup)h.insertAdjacentHTML('beforeend',cmd('backup','下载草稿','','backup'))
 h.scrollIntoView({block:'nearest'})
}
async function save(del=false){
 if(!edit||busy)return
 if(del&&!confirm(edit.kind==='chapter'?'删除整章和其中的全部正文并保存？':'删除这个小节及正文并保存？'))return
 let plan
 try{plan=makeNext(del)}catch(e){return warn(e.message)}
 if(edit.kind!=='import'&&!edit.dirty&&!del&&edit.j!==-1){cancel();notice('没有新改动');return}
 let {next,target}=plan
 busy=true;let panel=box.open?box:$('.paper');panel.inert=true
 let h=$('.savehint');h.classList.remove('error');h.textContent='正在保存…'
 try{
  let status=await persist(next),keep=edit.kind==='info',y=edit.y
  data=next;end();if(location.hash!==target)history.replaceState(null,'',target||location.pathname+location.search)
  show();if(keep)scrollTo(0,y);notice(status)
 }catch(e){
  if(e.name==='NotFoundError')handle=null
  warn(e.name==='AbortError'?'已取消保存，修改仍保留在编辑器中。':e.name==='Error'?e.message:'保存失败，原稿仍在编辑器里。请检查文件权限、网络或其他编辑窗口。',true)
 }finally{busy=false;panel.inert=false}
}
function cancel(){
 if(busy)return false
 if(edit?.dirty&&!confirm('放弃尚未保存的修改？'))return false
 let old=edit;end()
 if(old&&!['info','import'].includes(old.kind)){$('main').innerHTML=read(idx);scrollTo(0,old.y);sync()}
 return true
}
function importing(v){
 edit={kind:'import',value:v,dirty:true};sheet='import'
 modal('导入手册','<p>用「'+esc(v.title)+'」'+esc(v.ver)+' 的 '+v.ch.length+' 章内容替换当前手册？保存前可以取消。</p>',where()+cmd('cancel','取消')+cmd('save','保存','save','btn hot'))
 edit.dirty=false
}
function loadFile(){
 let f=document.createElement('input');f.type='file';f.accept='.html,.htm'
 f.onchange=async()=>{if(f.files.length)try{let v=decode(await f.files[0].text());if(!edit)importing(v)}catch{alert('请选择由此手册导出的有效 HTML 文件。')}}
 f.click()
}
function help(){
 if(readOnly){sheet='help';return modal('在线阅读','<p>本页只读。按 Ctrl / ⌘ + K 搜索全部章节，点击小节编号可分享当前位置。</p><h3>制作自己的手册</h3><p>点击右上角「下载 HTML」，用浏览器打开下载的文件，即可编辑封面、章节和正文。修改只保留在你的文件中。</p><a class="btn" target="_blank" rel="noopener noreferrer" href="'+repo+'/issues">去 GitHub 提建议 ↗</a>')}
 sheet='help';modal('使用说明','<h3>阅读与查找</h3><p>从目录打开章节，点击编号定位小节。按 Ctrl / ⌘ + K 全文搜索。</p><h3>分开编辑</h3><p>顶部「编辑」只改基本信息。打开章节后，可新增或编辑章节，在每个小节旁点「编辑正文」。排列位置决定第几章或第几节。按 Ctrl / ⌘ + S 保存当前修改。</p><h3>保存与下载</h3><p>'+esc(hint())+'</p><p>右上角「下载」会生成一份完整可编辑的 HTML。修改只影响你自己的文件。要合并另一份手册，可先下载备份，再用页脚的「导入手册」整体替换。</p><p>本地文件请用桌面版 Chrome 或 Edge 打开。首次保存请选择同一文件夹里的同一份文件，重新打开后可能需要再次选择。</p>')
}
function action(a){
 if(readOnly&&!['theme','find','download','help','close','cancel'].includes(a))return
 if(busy)return
 if(a==='cancel'||a==='close')return cancel()
 if(a==='theme'){document.body.classList.toggle('lite');try{localStorage.setItem('pb-theme',document.body.classList.contains('lite')?'light':'dark')}catch{}drawHead();return}
 if(a==='save')return save()
 if(a==='delete')return save(true)
 if(a==='backup'){try{download(makeNext(false).next)}catch(e){warn(e.message)}return}
 if(a.startsWith('fmt:')){let r=$('.rich');if(r){r.focus();document.execCommand(a.slice(4),false,null)}return}
 if(edit){notice('请先保存或取消当前编辑');return}
 if(a==='find')return search()
 if(a==='download'){download(data);notice('已请求下载完整的 HTML 副本');return}
 if(a==='help')return help()
 if(a==='import')return loadFile()

 if(a==='edit')return start('info')
 if(a==='new'||a==='chapter')return start('chapter',a==='new'?-1:idx)
 if(a==='newsec'||a.startsWith('body:'))return start('body',a==='newsec'?-1:+a.split(':')[1])
}
box.oncancel=e=>{e.preventDefault();cancel()}
for(let k of ['input','change'])document.addEventListener(k,e=>{if(edit&&e.target.closest('.paper,.dmain'))edit.dirty=true})
document.addEventListener('selectionchange',()=>{if(!$('.rich'))return;for(let b of document.querySelectorAll('.tools button'))b.classList.toggle('on',document.queryCommandState(b.dataset.act.slice(4)))})
window.addEventListener('scroll',sync,{passive:true})
window.addEventListener('hashchange',()=>{if((edit||box.open)&&!cancel()){history.replaceState(null,'',lastHash||location.pathname+location.search);return}show()})
document.addEventListener('click',e=>{
 let a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey){
  if((edit||box.open)&&!cancel()){e.preventDefault();return}
  if(a.hash===location.hash){e.preventDefault();show()}
 }
 let b=e.target.closest('[data-act]');if(b)action(b.dataset.act)
})
document.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if(e.key==='Escape'&&!box.open&&edit){e.preventDefault();cancel();return}
 if(!(e.ctrlKey||e.metaKey))return
 let k=e.key.toLowerCase();if(k==='k'&&!box.open){e.preventDefault();action('find')}
 if(k==='s'){e.preventDefault();if(readOnly&&!box.open)return action('download');if(edit)save();else if(!box.open)notice('当前没有待保存的修改。右上角可下载完整副本。')}
})
window.addEventListener('beforeunload',e=>{if(edit?.dirty||busy){e.preventDefault();e.returnValue=''}})
let clearMotion=()=>{},seenCover=false
function scene(){
 const hero=$('.hero'),toggle=$('.motion'),pref=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)')
 let paused=pref.matches,frame=0,x=0,y=0,visible=true,timeout
 try{paused=paused||localStorage.getItem('pb-motion')==='off'}catch{}
 if(!seenCover&&location.hash!=='#index'&&!paused){hero.classList.add('intro');setTimeout(()=>hero.classList.remove('intro'),1100)}
 seenCover=true
 hero.querySelectorAll('.wordmark g path').forEach((el,k)=>el.style.setProperty('--delay',(60+36*k)+'ms'))
 let dots=document.createElement('div')
 dots.className='motes';dots.setAttribute('aria-hidden','true')
 for(let [i,l] of [51,54,49,60,55,95,90,98,93,85,97,54,87,46,99,91].entries()){
  let b=document.createElement('b');b.style.cssText='--l:'+l+'%;--b:'+(i*37%83)+'%;--w:'+(2+i%4)+'px;--t:'+(5+i%5)+'s;--d:-'+(i*5.36%8)+'s';dots.appendChild(b)
 }
 hero.insertBefore(dots,hero.querySelector('.copy'))
 const update=()=>{
  frame=0
  hero.style.setProperty('--px',x+'px');hero.style.setProperty('--py',y+'px')
  hero.style.setProperty('--dy',(paused||!fine.matches?0:Math.min(16,Math.max(0,scrollY)*.045))+'px')
 }
 const schedule=()=>{if(!paused&&visible&&!frame)frame=requestAnimationFrame(update)}
 function setMotion(){
  hero.classList.toggle('still',paused);document.body.classList.toggle('nomotion',paused)
  toggle.title=paused?'开启动效':'暂停动效';toggle.setAttribute('aria-label',toggle.title)
  x=y=0;update()
 }
 toggle.onclick=()=>{paused=!paused;setMotion();try{localStorage.setItem('pb-motion',paused?'off':'on')}catch{}}
 function reduce(){paused=pref.matches;try{paused=paused||localStorage.getItem('pb-motion')==='off'}catch{}setMotion()}
 hero.addEventListener('pointermove',e=>{
  if(paused||!fine.matches||e.pointerType==='touch'||!visible)return
  x=(e.clientX/innerWidth-.5)*18;y=(e.clientY/innerHeight-.5)*12;schedule()
 })
 hero.addEventListener('pointerleave',()=>{x=y=0;schedule()})
 hero.addEventListener('pointerdown',e=>{
  if(paused||e.target.closest('button,a'))return
  let rect=hero.getBoundingClientRect()
  if(innerWidth>740&&e.clientX<rect.left+rect.width*.49)return
  hero.classList.add('playing');clearTimeout(timeout);timeout=setTimeout(()=>hero.classList.remove('playing'),1250)
 })
 let observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;hero.classList.toggle('out',!visible);if(visible)schedule()})
 observer.observe(hero);pref.addEventListener('change',reduce);window.addEventListener('scroll',schedule,{passive:true});setMotion()
 clearMotion=()=>{observer.disconnect();cancelAnimationFrame(frame);clearTimeout(timeout);pref.removeEventListener('change',reduce);window.removeEventListener('scroll',schedule);clearMotion=()=>{}}
}

show()
if(readOnly&&location.hash==='#download'){history.replaceState(null,'',location.pathname);lastHash='';action('download')}
