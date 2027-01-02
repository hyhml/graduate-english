// Build a local, cross-unit index. Keep distinct explanations for repeated items.
const libraryModes={lex:'词汇精讲',phrases:'词组搭配',grammar:'句法精讲',compare:'易混辨析',writing:'学术表达'};
const libraryTopics={lex:wordTopics,phrases:phraseTopics,grammar:syntaxTopics,compare:contrastTopics,writing:writingTopics};
const norm=s=>s.toLowerCase().trim().replace(/\s+/g,' ');
const canonical=s=>norm(s).replace(/ …$/,'').replace(/\bsb\./g,'someone');
const origin=id=>'U'+unitOf(id)+' · '+num(no(id));
const formGloss={interpret:'解读',analyse:'分析',intrinsically:'内在地',functionally:'在功能上',periodic:'周期性的',predominant:'占主导的',intervene:'介入',transitional:'过渡性的',adequate:'足够的'};
const formBase={intervenes:'intervene',analysed:'analyse'};
const themeOf=id=>phraseTopics.find(t=>t[2].includes(id))[0];
const wordGroup=w=>wordTopics.filter(t=>t[2].split(' ').includes(w)).map(t=>t[0]);
function makeIndex(){
 const index=new Map(), dictionary=[...allEntries,...supplemental];
 function put(type,title,zh,kind,groups,id,data,uid=canonical(title)){
  const key=type+'/'+uid;
  if(!index.has(key))index.set(key,{key,type,title,zh,kind,groups:[],ids:[],examples:[]});
  const card=index.get(key);
  for(const g of groups)if(!card.groups.includes(g))card.groups.push(g);
  if(!card.ids.includes(id))card.ids.push(id);
  card.examples.push({id,...data});
  return card;
 }
 for(const row of dictionary){
  const [w,,zh,,,,id]=row;
  put('lex',w,zh,supplemental.includes(row)?'易混补充':'教材核心',wordGroup(w),id,{row});
 }
 function addPhrase(en,zh,id,note,source,base,w){
  const groups=[phraseTopics[expressionTags[en]]?.[0]||base];
  put('phrases',en,zh,source,groups,id,{source,note,w,en,zh});
 }
 for(const q of all){
  const [title,stem,detail,,phrase,zh,usage]=lessons[q.id];
  addPhrase(phrase,zh,q.id,usage,'重点搭配',themeOf(q.id));
  put('grammar',title,stem,'原题拆句',syntaxTopics.filter(t=>t[2].includes(q.id)).map(t=>t[0]),q.id,{detail},String(q.id));
 }
 for(const [en,zh,g,id,w,note] of patternGuide)addPhrase(en,zh,id,note,'拓展句型',phraseTopics[g][0],w);
 for(const q of all){
  const id=q.id;
  for(const [en,zh] of pairs(q.terms)){
   const note=termNotes[en].join('。');
   if(en.includes(' ')&&!en.includes(' / '))addPhrase(en,zh,id,note,'题干与延伸',themeOf(id));
   else put('lex',en,zh,'题干与延伸',index.get('lex/'+canonical(en))?.groups||[wordTags[en]],id,{note,zh});
  }
  q.choices.forEach((form,i)=>{
   const v=norm(form);
   const w=formBase[v]||dictionary.find(([w])=>[w,w+'s',w.slice(0,-1)+'ies',w+'d',w+'ed',w.slice(0,-1)+'ing'].includes(v))?.[0]||v;
   put('lex',w,formGloss[w],'选项补充',index.get('lex/'+w)?.groups||[wordTags[w]],id,{form,reason:q.why[i]});
  });
 }
 for(const [group,items] of Object.entries(contextLexicon)){
  for(const [id,en,zh,note] of items)put('lex',en,zh,'题干与延伸',[group],id,{note,zh});
 }
 for(const [id,en,zh,g,note] of contextPhrases)addPhrase(en,zh,id,note,'题干与延伸',phraseTopics[g][0]);
 for(const [w,,meaning,note,collocations,,id] of dictionary){
  for(const [en,zh] of pairs(collocations)){
   if(!en.trim()||!zh)continue;
   addPhrase(en,zh,id,note,'词卡搭配',themeOf(id),w);
  }
 }
 function addPair([name,note,sample,i],id,group){
  put('compare',name,group,'用法对照',[group],id,{note,sample});
 }
 for(const n of lessonUnits){
  for(const row of profiles[n].contrasts){
   const id=units[n].ids[row[3]-1];
   addPair(row,id,contrastTopics.find(t=>t[2].includes(id))[0]);
  }
  for(const [i,before,after,note] of profiles[n].writing){
   const id=units[n].ids[i-1], group=writingTopics.find(t=>t[2].includes(id))[0];
   put('writing',after,group,'自拟改写',[group],id,{before,after,note},String(id));
  }
 }
 for(const [g,title,note,ex,id] of extraContrasts)addPair([title,note,ex],id,contrastTopics[g][0]);
 for(const [group,title,before,after,note,id] of extraWriting)put('writing',title,group,'自拟改写',[group],id,{before,after,note});
 for(const c of index.values()){
  const {type,title,zh,groups,examples,ids}=c;
  c.ids.sort((a,b)=>a-b);
  c.primary=examples.find(e=>byId(e.id).word===title)?.id||examples[0].id;
  c.forms=examples.filter(e=>e.form).map(e=>norm(e.form));
  c.text=norm([title,zh,groups.join(' '),senses[title]?.join(' ')||'',...examples.map(e=>[e.form,e.note,e.sample,e.after,e.before,e.en,e.detail,e.row?.slice(2,6)].join(' ')),...ids.map(origin)].join(' '));
  if(type==='grammar'){
   const q=byId(ids[0]);
   c.text+=' '+norm(q.en.replace('___',q.key)+' '+q.zh+' '+q.parts.flat().join(' '));
  }
 }
 return index;
}
const indexCards=makeIndex();
const cards=[...indexCards.values()];
const cardNum=new Map(cards.map((c,i)=>[c.key,i]));
const cardGroups=Object.fromEntries(Object.keys(libraryTopics).map(type=>[type,libraryTopics[type].map(([name,tip])=>[name,tip])]));
const cardKey=(type,en)=>type+'/'+canonical(en);
