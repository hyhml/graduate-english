const statuses=['未学习','待复习','已掌握'];
const freshShelf=()=>({query:'',group:0,sort:'topic',filter:'all',source:'all',hide:false,focus:null,limit:40});
let shelf=freshShelf(), trail=[], fromPractice=null;
const inShelf=()=>Object.hasOwn(libraryModes,tab);
const stageList=()=>state.unit===3?[['quiz','乱序练习'],...Object.entries(libraryModes)]:stages;
const joinRows=(items,fn)=>items.map(fn).join('');
const valueOf=c=>state.study?.[c.key]||0;
const isSaved=c=>!!(valueOf(c)&4);
const levelOf=c=>valueOf(c)&3;
function matchesSource(c){
 switch(shelf.source){
 case 'all':return true;
 case 'core':return c.kind==='教材核心';
 case 'extra':return c.kind==='易混补充';
 case 'terms':return ['题干与延伸','选项补充'].includes(c.kind);
 default:return c.examples.some(e=>e.source===shelf.source);
 }
}
function selectedCards(){
 const query=norm(shelf.query);
 const group=cardGroups[tab][shelf.group]?.[0];
 const rank=c=>norm(c.title)===query?0:c.forms.includes(query)?1:norm(c.title).startsWith(query)?2:norm(c.title).includes(query)?3:4;
 let list=cards.filter(c=>{
  if(shelf.focus!==null)return c===cards[shelf.focus];
  if(query&&!c.text.includes(query))return false;
  if(!query&&c.type!==tab)return false;
  if(!query&&shelf.sort==='topic'&&shelf.filter==='all'&&!groupMatch(c,group))return false;
  if(!query&&!matchesSource(c))return false;
  return shelf.filter==='all'||(shelf.filter==='saved'?isSaved(c):levelOf(c)===Number(shelf.filter));
 });
 if(query)list.sort((a,b)=>rank(a)-rank(b));
 else if(shelf.sort==='abc')list.sort((a,b)=>a.title.localeCompare(b.title,'en'));
 else if(shelf.sort==='unit')list.sort((a,b)=>a.ids[0]-b.ids[0]);
 return list;
}
function groupMatch(c,name){return !name||c.groups.includes(name)}
function selectControl(key,label,options){
 return '<select aria-label="'+label+'" data-shelf="'+key+'">'+joinRows(options,([k,v])=>'<option value="'+k+'" '+(String(shelf[key])===String(k)?'selected':'')+'>'+v+'</option>')+'</select>';
}
function shelfPanel(){
 const options=tab==='lex'?[['all','全部词汇'],['core','教材核心'],['terms','题干与选项'],['extra','易混补充']]:tab==='phrases'?[['all','全部来源'],...['重点搭配','题干与延伸','词卡搭配','拓展句型'].map(k=>[k,k])]:null;
 const active=cards.filter(c=>c.type===tab);
 const back=trail.length||fromPractice?action('libBack',icon('left',15)+(trail.length?'返回上页':'返回原题'),'textbtn'):'';
 return `<div class="study shelf-view">
 <div class="lib-head"><h2>${libraryModes[tab]} <small>${active.length} 条</small></h2>${back}
 <div class="lib-search"><input id="libSearch" type="search" aria-label="跨板块搜索" placeholder="搜索英文、中文、搭配或原句">${action('libClear','清除','textbtn')}</div></div>
 <div class="lib-controls">${options?selectControl('source','内容范围',options):''}
 ${selectControl('sort','排列方式',[['topic','按主题'],['abc','按字母'],['unit','按单元']])}
 ${selectControl('filter','学习状态',[['all','全部状态'],['saved','已收藏'],...statuses.map((v,i)=>[i,v])])}
 ${action('libHide',shelf.hide?'显示中文':'隐藏中文','outline','aria-pressed="'+shelf.hide+'"')}
 ${action('libSaved',icon('star',15)+'全部收藏','textbtn')}</div>
 <div id="libResults">${shelfResults()}</div></div>`;
}
function shelfResults(){
 const list=selectedCards(),query=!!norm(shelf.query),focus=shelf.focus!==null;
 const grouped=!query&&!focus&&shelf.sort==='topic'&&shelf.filter==='all';
 const groups=cardGroups[tab];
 const topic=groups[shelf.group];
 const saved=shelf.filter==='saved'&&shelf.global;
 const global=query||saved;
 const result= saved?cards.filter(c=>isSaved(c)&&(!query||c.text.includes(norm(shelf.query)))):list;
 const showGroups=grouped&&!saved;
 const title=focus?'关联阅读':saved?'跨板块收藏':query?'跨板块搜索':grouped?topic[0]:libraryModes[tab];
 const picker=showGroups?'<div class="topic-list"><h3>主题目录</h3>'+joinRows(groups,([name],i)=>{
  const total=cards.filter(c=>c.type===tab&&c.groups.includes(name)&&matchesSource(c)).length;
  if(!total)return '';
  return action('libGroup',name+'<small>'+total+'</small>','','data-group="'+i+'" aria-pressed="'+(i===shelf.group)+'"');
 })+'</div>':'';
 const compare=showGroups&&['lex','phrases'].includes(tab)&&!shelf.hide?cards.filter(c=>c.type==='compare'&&c.title.split(' · ').filter(s=>list.some(item=>item.title===s)).length>=2).slice(0,3):[];
 const intro=showGroups&&!shelf.hide?'<p>'+topic[1]+'</p>'+(compare.length?'<div class="lib-chips">'+joinRows(compare,c=>linkCard(c,'对比 · '+c.title))+'</div>':''):'';
 const mobile=showGroups?selectControl('group','选择主题',groups.map(([n],i)=>[i,n]).filter(([,n])=>cards.some(c=>c.type===tab&&matchesSource(c)&&c.groups.includes(n)))):'';
 const summary=global?Object.entries(libraryModes).map(([type,label])=>{
  const count=result.filter(c=>c.type===type).length;
  return count?action('libType',label+' '+count,'','data-type="'+type+'" aria-pressed="'+(shelf.type===type)+'"'):'';
 }).join(''):'';
 const shown=global&&shelf.type?result.filter(c=>c.type===shelf.type):result;
 return `<div class="lib-layout ${showGroups?'grouped':''}">${picker}<div class="lib-entries">
 <div class="lib-intro"><div class="row"><h3>${title}</h3>${mobile}<small role="status">${shown.length} 条</small></div>${intro}
 ${summary?'<div class="lib-chips">'+summary+'</div>':''}</div>
 ${!shown.length?'<div class="empty">没有符合条件的条目。'+action('libClear','重置筛选','textbtn')+'</div>':''}
 ${joinRows(shown.slice(0,shelf.limit),c=>renderEntry(c,global,focus))}
 ${shown.length>shelf.limit?'<div class="end">'+action('libMore','继续查看 · 还有 '+(shown.length-shelf.limit)+' 条','outline')+'</div>':''}
 </div></div>`;
}
function renderEntry(c,global,open){
 const i=cardNum.get(c.key), saved=isSaved(c);
 const label=(global?libraryModes[c.type]+' · ':'')+(c.type==='phrases'&&c.kind==='题干与延伸'?'词组与延伸':c.kind);
 const grammar=c.type==='grammar';
 const title=shelf.hide?(grammar?c.zh:c.type==='writing'?c.examples[0].before:c.title):c.title;
 const meaning=grammar?c.zh:c.type==='writing'?c.examples[0].before:c.zh;
 const status=levelOf(c);
 return `<div class="knowledge-item" data-card="${i}"><details ${open?'open':''}><summary>
 ${icon('chevron',15)}<span><small>${label}　${origin(shelf.sort==='unit'?c.ids[0]:c.primary)}${c.ids.length>1?' 等 '+c.ids.length+' 题':''} <em>${status?statuses[status]:''}</em></small>
 <b lang="${grammar&&!shelf.hide?'zh':'en'}">${title}</b>
 <span class="${grammar||c.type==='writing'?'stem':''}">${shelf.hide?'展开回忆':meaning}</span></span></summary>
 <div class="knowledge-item-body">${open?entryBody(c):''}</div></details>
 ${action('libStar',icon('star',18),'lib-star','aria-label="收藏知识点" aria-pressed="'+saved+'"')}</div>`;
}
function entryTools(c){
 return '<div class="lib-chips status">'+joinRows(statuses,(v,i)=>action('libStatus',v,'','data-level="'+i+'" aria-pressed="'+(levelOf(c)===i)+'"'))+'</div>';
}
function linkCard(c,label=c.title){
 return action('libOpen',label+icon('chevron',12),'','data-card-id="'+cardNum.get(c.key)+'"');
}
function relatedCards(c){
 const id=c.primary,w=byId(id).word;
 const related=[];
 const add=x=>{if(x&&x!==c&&!related.includes(x))related.push(x)};
 const word=c.type==='lex'?c.title:c.examples.find(e=>e.w)?.w||w;
 const contrasts=cards.filter(t=>t.type==='compare'&&t.title.split(' · ').some(s=>s===word||s===c.title));
 contrasts.forEach(add);
 if(c.type==='compare')for(const s of c.title.split(' · ')){
  add(indexCards.get(cardKey('lex',s)));add(indexCards.get(cardKey('phrases',s)));
 }
 if(c.type==='lex')cards.filter(x=>x.type==='phrases'&&x.examples.some(e=>e.w===word)).slice(0,3).forEach(add);
 add(indexCards.get(cardKey('lex',word)));
 add(indexCards.get(cardKey('phrases',lessons[id][4])));
 add(indexCards.get('grammar/'+id));
 cards.filter(t=>t.type==='writing'&&t.ids.includes(id)).slice(0,1).forEach(add);
 if(c.type==='grammar')cards.filter(x=>x.type==='grammar'&&x.groups.some(g=>c.groups.includes(g))&&unitOf(x.primary)!==unitOf(c.primary)).slice(0,3).forEach(add);
 if(c.type==='lex')cards.filter(x=>x.type==='lex'&&x.groups[0]===c.groups[0]&&x.kind==='教材核心').slice(0,5).forEach(add);
 return '<h4>关联阅读</h4><div class="lib-chips">'+joinRows(related.slice(0,9),x=>linkCard(x,x.type==='writing'?'学术改写':x.title))+'</div>';
}
function readContext(id){
 const q=byId(id);
 return '<p class="sentence" lang="en">'+answerText(q)+'</p><p>'+q.zh+'</p>';
}
function entryBody(c){
 const {title,examples,ids}=c,id=c.primary,q=byId(id),ex=examples[0];
 const seen=new Set();
 const once=key=>{if(seen.has(key))return false;seen.add(key);return true};
 let body='';
 if(c.type==='lex'){
  for(const e of examples){
   if(e.row){
    const [word,,,,,,qid]=e.row;
    body+='<h4>'+origin(qid)+' · '+(byId(qid).word===word?'教材用词':'关联词卡')+'</h4>'+wordCard(word,new Map([[word,e.row]]));
   }
   if(e.note&&once(e.note))body+='<h4>'+e.zh+'</h4><p>'+e.note.replace(/。$/,'')+'。</p>';
  }
  const forms=examples.filter(e=>e.form);
  if(forms.length)body+='<h4>选项中的用法</h4>'+joinRows(forms,e=>'<p><b lang="en">'+e.form+'</b>　'+e.reason+reference(e.id)+'</p>');
 }else if(c.type==='phrases'){
  body=joinRows(examples.filter(e=>once(e.note+e.zh)),e=>'<h4>'+origin(e.id)+' · '+e.source+(e.w?' · '+e.w:'')+'</h4><p><b lang="en">'+e.en+'</b>　'+e.zh+'</p><p>'+e.note+(/[。？！]$/.test(e.note)?'':'。')+'</p>');
 }else if(c.type==='grammar'){
  body='<h4>'+title+'</h4>'+structure(id)+'<h4>原句与顺读</h4>'+readContext(id)+'<div class="breakdown">'+joinRows(q.parts,([en,zh])=>'<div><b lang="en">'+en+'</b><p>'+zh+'</p></div>')+'</div>';
  for(const name of c.groups)body+='<h4>'+name+'</h4><p>'+syntaxTopics.find(t=>t[0]===name)[1]+'</p>';
 }else if(c.type==='compare'){
  body='<p>'+ex.note+'</p><p class="sample" lang="en">'+ex.sample+'</p>';
  if(title.startsWith('comprise'))body+='<h4>同一场景对比 · 自拟</h4><p class="sample">The model comprises three components.</p>模型由三个部分组成，描述现有结构。<p class="sample">We incorporated a heat-transfer term into the model.</p>加入传热项，关注新增的要素。<p class="sample">We integrated the models into a unified framework.</p>把模型整合到同一框架，强调协调运作。';
  if(title.startsWith('result in'))body+='<h4>顺着词序读 · 自拟</h4><p class="sample">Heat loss results in lower efficiency.</p>热量损失，导致效率下降。<p class="sample">Lower efficiency results from heat loss.</p>效率下降，原因是热量损失。<p class="sample">The authors attribute the decline to heat loss.</p>作者认为，效率下降是因为热量损失。这句话保留了判断者的立场。';
 }else body=writing(ex.before,ex.after,ex.note);
 if(c.type!=='grammar'){
  const direct=ids.filter(n=>(' '+norm(byId(n).en.replace('___',byId(n).key)).replace(/[.,;:!?]/g,' ')+' ').includes(' '+canonical(title)+' ')||byId(n).word===title);
  const id0=direct.includes(id)?id:direct[0]||id;
  body+='<h4>'+origin(id0)+' · '+(direct.length?'原句对照':'关联原题 · 延伸表达可能未在原句出现')+'</h4>'+readContext(id0);
 }
 return entryTools(c)+body+'<h4>原题解析</h4><div class="lib-chips">'+ids.map(reference).join('')+'</div>'+relatedCards(c);
}
function updateShelf(){
 const field=$('#libSearch');
 if(field)field.value=shelf.query;
 const menu=$('.topic-list'),current=$('.topic-list [aria-pressed=true]');
 if(menu&&current&&current.offsetTop+current.offsetHeight>menu.clientHeight)menu.scrollTop=current.offsetTop-menu.clientHeight/2;
}
function visitCard(i){
 if(inShelf()){close();trail.push({tab,shelf:{...shelf},y:window.scrollY,open:[...document.querySelectorAll('.knowledge-item details[open]')].map(d=>d.parentNode.dataset.card)});}
 else {
  fromPractice={unit:state.unit,tab,y:window.scrollY,dialog:dlg.open?{id:readingId,active:readingActive,scroll:dlg.querySelector('.scroll').scrollTop}:null};
  close();selectUnit(3);
 }
 tab=cards[i].type;shelf={...freshShelf(),focus:i};
 render();scrollBoard();
}
function returnShelf(){
 if(trail.length){
  const last=trail.pop();tab=last.tab;shelf=last.shelf;render();
  for(const i of last.open){
   const detail=$('.knowledge-item[data-card="'+i+'"] details');
   if(detail){detail.open=true;fillCard(detail)}
  }
  window.scrollTo(0,last.y);
 }else if(fromPractice){
  const last=fromPractice;fromPractice=null;selectUnit(last.unit);tab=last.tab;save();render();window.scrollTo(0,last.y);
  if(last.dialog){analysis(byId(last.dialog.id),last.dialog.active);dlg.querySelector('.scroll').scrollTop=last.dialog.scroll}
 }
}
function fillCard(detail){
 const body=detail.querySelector('.knowledge-item-body');
 if(detail.open&&!body.innerHTML)body.innerHTML=entryBody(cards[+detail.parentNode.dataset.card]);
}
document.addEventListener('toggle',e=>{if(e.target.matches?.('.knowledge-item > details'))fillCard(e.target)},true);
function resetShelf(){trail=[];fromPractice=null;shelf=freshShelf()}
function redrawShelf(){render();scrollBoard()}
function editShelf(field,value){
 shelf.focus=null;shelf.limit=40;shelf.type=null;shelf.global=false;
 if(field!=='query')shelf.query='';
 else {shelf.filter='all';shelf.source='all';shelf.sort='topic';
  for(const el of document.querySelectorAll('.lib-controls select'))el.value=shelf[el.dataset.shelf];
 }
 shelf[field]=value;
 if(field==='source'){
  shelf.group=value==='extra'?wordTopics.findIndex(t=>t[0]==='易混词补充'):0;
  if(tab==='phrases'&&value!=='all')shelf.group=cardGroups[tab].findIndex(([n])=>cards.some(c=>c.type===tab&&matchesSource(c)&&c.groups.includes(n)));
  if(value!=='all')shelf.sort='abc';
 }
 if(field==='query'){$('#libResults').innerHTML=shelfResults();}
 else redrawShelf();
}
document.addEventListener('input',e=>{if(e.target.id==='libSearch')editShelf('query',e.target.value)});
document.addEventListener('change',e=>{
 const k=e.target.dataset.shelf;
 if(k)editShelf(k,k==='group'?Number(e.target.value):e.target.value);
});
function shelfEvent(b){
 const d=b.dataset;
 switch(d.do){
 case 'libOpen': visitCard(+d.cardId);break;
 case 'libBack': returnShelf();break;
 case 'libClear': shelf=freshShelf();redrawShelf();break;
 case 'libGroup':editShelf('group',+d.group);break;
 case 'libType':shelf.type=shelf.type===d.type?null:d.type;$('#libResults').innerHTML=shelfResults();break;
 case 'libSaved':shelf={...freshShelf(),global:true,filter:'saved'};redrawShelf();break;
 case 'libHide':shelf.hide=!shelf.hide;render();break;
 case 'libMore':{
  const first=$('.lib-entries');
  const opened=[...first.querySelectorAll('details[open]')].map(el=>el.parentNode.dataset.card);
  const y=window.scrollY;shelf.limit+=40;
  $('#libResults').innerHTML=shelfResults();
  for(const i of opened){const detail=$('.knowledge-item[data-card="'+i+'"] details');if(detail){detail.open=true;fillCard(detail)}}
  window.scrollTo(0,y);break;
 }
 case 'libStar':
 case 'libStatus':{
  const el=b.closest('.knowledge-item'),c=cards[+el.dataset.card];
  const v=d.do==='libStar'?valueOf(c)^4:(valueOf(c)&4)|Number(d.level);
  if(!state.study)state.study={};
  if(v)state.study[c.key]=v;else delete state.study[c.key];
  save();
  if(shelf.filter!=='all'&&((d.do==='libStar'&&shelf.filter==='saved')||(d.do==='libStatus'&&shelf.filter!=='saved'))){$('#libResults').innerHTML=shelfResults();break}
  el.querySelector('.lib-star').setAttribute('aria-pressed',isSaved(c));
  el.querySelector('em').textContent=levelOf(c)?statuses[levelOf(c)]:'';
  el.querySelectorAll('[data-level]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.level===levelOf(c)));
  $('#ann').textContent=(isSaved(c)?'已收藏 · ':'')+statuses[levelOf(c)];break;
 }
 }
}
