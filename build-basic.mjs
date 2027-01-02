// Render a no-script reading copy using the same data, without progress or network access.
import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const path=new URL('./docs/index.html',import.meta.url);
const source=filename=>readFileSync(new URL('library/'+filename,import.meta.url),'utf8').trimEnd();
const page=readFileSync(path,'utf8')
 .replace(/\/\* library:start \*\/[\s\S]*?\/\* library:end \*\//,()=>['/* library:start */',source('view.css'),'/* library:end */'].join('\n'))
 .replace(/\/\/ library:start[\s\S]*?\/\/ library:end/,()=>['// library:start',...['topics.js','classify.js','usage.js','context.js','index.js','view.js'].map(source),'// library:end'].join('\n'));
const js=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const {lessonUnits,units,byId,catalog,supplemental,profiles,lessons,senses,letters,no,all}=runInNewContext(
 js.slice(0,js.indexOf('// library:start'))+';({lessonUnits,units,byId,catalog,supplemental,profiles,lessons,senses,letters,no,all})',
 {document:{querySelector:()=>({})}});
const each=(items,fn)=>items.map(fn).join('');
function question(id,n){
 const q=byId(id);
 const [title,skeleton,detail,,phrase,zh,usage]=lessons[id];
 const choices=each(q.choices,(v,i)=>`<label><input type="radio" name="q${id}"><span class="${v===q.key?'correct':'incorrect'}">${letters[i]}. ${v}</span></label>`);
 const options=each(q.choices,(v,i)=>`<p><b>${v}</b>　${q.why[i]}</p>`);
 const parts=each(q.parts,([en,cn])=>`<div><b lang="en">${en}</b><p>${cn}</p></div>`);
 const terms=each(q.terms.split(';').map(p=>p.split('|')),([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`);
 return `<article><b>Task ${n}.8　·　第 ${no(id)} / 15 题</b><p lang="en" class="question">${q.en.replace('___','<span class="blank"></span>')}</p>
${choices}<details><summary>查看解析</summary>
<p><b>${q.key}</b>　${q.cue}</p><p>${q.zh}</p><h3>顺着英文读</h3><div class="breakdown">${parts}</div>
<h3>句法 · ${title}</h3><div class="syntax"><p lang="en">${skeleton}</p><p>${detail}</p></div>
<h3>选项辨析</h3>${options}<h3>${q.extra[0]}</h3><p>${q.extra[1]}</p>
<h3>${phrase} · ${zh}</h3><p>${usage}</p><div class="terms">${terms}</div>
<span class="source">教材第 ${q.page} 页</span></details><a href="#unit${n}">回到本单元 ↑</a></article>`;
}
const menu=each(lessonUnits,n=>`<a href="#unit${n}">Unit ${n}</a>`);
const basic=each(lessonUnits,n=>{
 const unit=units[n],profile=profiles[n];
 const preview=each([...catalog[n],...(n===2?supplemental:[])],([w,pos,meaning])=>
  `<p><b>${w}</b> · ${pos} · ${meaning}<br>${senses[w][1]}</p>`);
 const recap=each(unit.ids,id=>`<p><b>${lessons[id][4]}</b> · ${lessons[id][5]}</p>`)+
  each(profile.writing,([,before,after])=>`<p>${before}<br>→ ${after}</p>`);
 return `<h2 id="unit${n}">${unit.label} · ${unit.title}</h2><details class="intro"><summary>学前预习</summary>${profile.intro}${preview}</details>
<a href="#notes${n}">学后总结 ↓</a>${each(unit.ids,id=>question(id,n))}<details class="intro" id="notes${n}"><summary>学后总结 · 搭配与改写</summary>${recap}</details><a href="#basic">回到顶部 ↑</a>`;
});
const html=`<main id="basic"><div class="intro"><strong>研英词汇 · 简易版</strong><h2>${lessonUnits.length} 个单元 · ${all.length} 题</h2><p>点选答案后展开解析。简易版不保存进度，完整功能请用支持脚本和弹窗的浏览器打开。</p>${menu}</div>${basic}</main>`;
const output=page.replace(/<main id="basic">[\s\S]*?<\/main>|<!--FALLBACK-->/,()=>html);
if(process.argv.includes('--check')){
 if(output!==readFileSync(path,'utf8'))throw Error('Run node build-basic.mjs to update the static copy.');
}else writeFileSync(path,output);
