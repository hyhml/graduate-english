import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { runInNewContext, Script } from 'node:vm';
const page=readFileSync(new URL('docs/index.html',import.meta.url),'utf8');
const js=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Script(js);
assert.match(js,/const key='yan-ying\.share\.units1-2\.v1'/);
assert.doesNotMatch(js,/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|previousErrors|首轮错题|\/api\/progress/);
assert.equal(page.match(/<article>/g)?.length,90);
const device=runInNewContext(js.slice(js.indexOf('function deviceHint'),js.indexOf('const device=deviceHint'))+';deviceHint');
for (const [userAgent,maxTouchPoints,expected] of [
 ['iPhone MicroMessenger',5,'手机'],['Android Mobile',5,'手机'],['Android',5,'平板'],
 ['iPad',5,'平板'],['Macintosh',5,'平板'],['Macintosh',0,'电脑'],['Windows NT',10,'电脑'],['',0,'设备']
]) assert.equal(device({userAgent,maxTouchPoints}),expected);
console.log('Local storage key, device hints and offline page verified.');
const worker=readFileSync(new URL('docs/sw.js',import.meta.url),'utf8');
new Script(worker);
assert.match(page,/name="graduate-english-page"/);
assert.ok(page.trimEnd().endsWith('</html>'));
assert.ok(js.includes("register('./sw.js'"));
assert.ok(js.includes("cacheName:'graduate-english:page:v1'")&&worker.includes("const CACHE = 'graduate-english:page:v1'"));
assert.doesNotMatch(page,/chatgpt\.site|\/signin-with-chatgpt|\/api\/progress|ghp_[A-Za-z0-9]{24,}|YY12-[a-zA-Z0-9]{15}/);
console.log('GitHub Pages entry point and offline worker verified.');

// Execute the real progress and exercise logic in a minimal browser context.
const mock={innerHTML:'',textContent:'',dataset:{},addEventListener(){},querySelector(){return mock},querySelectorAll(){return []}};
mock.documentElement=mock;
const context={document:mock,navigator:{userAgent:''},matchMedia:()=>({matches:false}),
 window:{addEventListener(){}},location:{href:'file:///index.html',protocol:'file:'},URL,
 localStorage:{getItem:()=>null,setItem(){},removeItem(){}},atob,btoa,assert};
runInNewContext(js,context);
runInNewContext(`
assert.equal(all.length,90);
assert.equal(catalog[3].length,98);
assert.equal(catalog[4].length,20);
assert.equal(set4.map(q=>letters[correctIndex(q)]).join(''),'BCDBDACDABDABCA');
assert.equal(catalog[6].length,20);
assert.equal(set6.map(q=>letters[correctIndex(q)]).join(''),'BDABDACADBDACAD');
for(const entry of u6words)assert.ok(byId(entry[6]).related.includes(entry[0]));
for(const q of set6){
 assert.equal(unitOf(q.id),6);
 assert.equal(q.heads[correctIndex(q)],q.word);
 assert.equal(q.parts.map(([s])=>s).join(' '),q.en.replace('___',q.key));
 assert.ok(q.heads.every(w=>q.related.includes(w)));
}
for(const [i,q] of all.entries()){
 assert.equal(q.id,i+1);
 assert.equal(q.en.split('___').length,2);
 assert.equal(new Set(q.choices).size,4);
 assert.equal(q.why.length,4);
 assert.ok(correctIndex(q)>=0);
 assert.ok(catalog[unitOf(q.id)].some(w=>w[0]===q.word));
 selectUnit(unitOf(q.id));
 assert.ok(q.related.every(w=>words.has(w)));
}
assert.match(answerText(byId(35)),/a <mark>significant/);
assert.match(answerText(byId(42)),/an <mark>optimal/);
for(const entry of u4words)assert.ok(byId(entry[6]).related.includes(entry[0]));
assert.equal(lessons.length,91);
assert.equal(set9.map(q=>letters[correctIndex(q)]).join(''),'BDACBCADBCBDACB');
assert.equal(byId(66).key,'outcomes');
assert.equal(byId(72).key,'integration');
for(const q of set9){
 assert.equal(q.parts.map(p=>p[0]).join(' '),q.en.replace('___',q.key));
 assert.equal(q.heads[correctIndex(q)],q.word);
 assert.ok(q.heads.every(w=>q.related.includes(w)));
}
assert.equal(set10.map(q=>letters[correctIndex(q)]).join(''),'CDACBBCADBDACBD');
assert.deepEqual(lessonUnits,[1,2,4,6,9,10]);
assert.equal(new Set(set10.map(q=>q.word)).size,15);
assert.equal(allEntries.length,115);
for(const q of set10){
 assert.equal(q.parts.map(p=>p[0]).join(' '),q.en.replace('___',q.key));
 assert.equal(q.heads[correctIndex(q)],q.word);
 assert.ok(q.heads.every(w=>!w||q.related.includes(w)));
 assert.equal(unitOf(q.id),10);
 assert.equal(catalog[10].find(row=>row[0]===q.word)[6],q.id);
}
assert.equal(byId(78).key,'incorporate');
assert.equal(byId(88).key,'comprise');
assert.ok(!byId(81).choices.includes('potential'));
assert.match(byId(81).extra[1],/potential challenges/);
assert.match(byId(84).en,/are multimorbidity/);
assert.match(lessons[84][1],/is multimorbidity/);
// A previous five-unit backup must not remove the new unit's independent data.
selectUnit(10);
state.rounds[10].answers[88]=0;
state.rounds[10].pos=12;
state.marked=[88];state.missed={88:1};
const code10=progressCode();
assert.ok(code10.length<1100);
assert.deepEqual(readCode(code10),state);
const fiveUnits=[9,...Array(75).fill(0)];
fiveUnits[75]=10;
for(const n of [1,2,3,4,6,9]){
 const original=units[n].ids.slice(0,75);
 fiveUnits.push(0,2,original.length);
 for(const id of original)fiveUnits.push(id,id===75?1:4,27);
}
const from75=readCode('YY12469-'+btoa(String.fromCharCode(...fiveUnits)));
assert.equal(from75.unit,9);
assert.equal(from75.rounds[9].answers[75],1);
assert.deepEqual(from75.rounds[3].order,units[3].ids);
assert.equal(from75.rounds[3].answers[75],1);
assert.deepEqual(from75.rounds[10],state.rounds[10]);
assert.deepEqual(from75.marked,[75,88]);
assert.deepEqual(from75.missed,{75:2,88:1});
state.missed={};state.marked=[];state.rounds[10]=fresh('ordered');

for(const n of lessonUnits){
 selectUnit(n);
 assert.equal(catalog[n].length,n===10?15:20);
 const grouped=profiles[n].groups.flatMap(g=>g[1]);
 assert.deepEqual(grouped.slice().sort(),catalog[n].map(w=>w[0]).sort());
 assert.ok(profiles[n].writing.length>=3 && profiles[n].contrasts.length>=3);
 assert.equal(preview().match(/.{0,55}(第 ?[0-9]+ ?题|参考答案|<mark>|>undefined<).{0,20}/)?.[0],undefined);
 for(const row of entries()){
   assert.equal(senses[row[0]].length,2);
   assert.equal(unitOf(row[6]),n);
 }
 for(const id of ids){
   const [title,stem,detail,kind,phrase,gloss,note]=lessons[id];
   assert.ok(title&&stem&&detail&&kind&&phrase&&gloss&&note);
   assert.equal(lessons[id].length,7);
 }
}
for(const n of scopeOrder){
 selectUnit(n);
 filter=1;assert.equal(vocabList().length,catalog[n].length);filter=0;
 for(section=0;section<5;section++)assert.doesNotMatch(review(),/>undefined<|object Object/);
 assert.doesNotMatch(quiz(),/undefined/);
}
selectUnit(1);
state.marked=[72];state.missed[72]=3;
state.rounds[9].answers[72]=2;
const previous=[6,...Array(60).fill(0)];
previous[3]=9;
for(const n of [1,2,3,4,6]){
 const oldIds=units[n].ids.slice(0,60);
 previous.push(0,1,oldIds.length);
 for(const id of oldIds) previous.push(id,id===3?0:4,27);
}
const from60=readCode('YY1246-'+btoa(String.fromCharCode(...previous)));
assert.deepEqual(from60.marked,[3,72]);
assert.equal(from60.missed[72],3);
assert.equal(from60.rounds[9].answers[72],2);
assert.deepEqual(from60.rounds[3].order,units[3].ids);
assert.equal(from60.rounds[3].pos,1);
assert.equal(from60.rounds[3].answers[3],0);
state.rounds[9].answers={};
state.marked=[];state.missed={};
state.marked=[4,31,46];
state.missed={31:1,46:1};
state.rounds[4].answers[31]=0;
state.rounds[3].pos=59;
state.unit=6;
state.rounds[6].answers[46]=0;
state.rounds[6].pos=3;
assert.ok(progressCode().startsWith('YY1246910-'));
assert.deepEqual(readCode(progressCode()),state);
// A synthetic two-unit backup with one bookmark and an answered mixed question.
const old=[3,...Array(30).fill(0)];
old[7]=8;
for(const ids of [units[1].ids,units[2].ids,units[3].ids.slice(0,30)]){
 old.push(0,2,ids.length);
 for(const id of ids)old.push(id,id===7?2:4,27);
}
const restored=readCode('YY12-'+btoa(String.fromCharCode(...old)));
assert.deepEqual(restored.marked,[7,31,46]);
assert.equal(restored.rounds[3].answers[7],2);
assert.equal(restored.rounds[3].pos,2);
assert.equal(restored.rounds[3].order.length,90);
assert.equal(restored.rounds[4].answers[31],0);
assert.deepEqual(restored.rounds[6],state.rounds[6]);
assert.equal(restored.missed[46],1);
const prior=[4,...Array(45).fill(0)];
for(const n of [1,2,3,4]){
 const ids=units[n].ids.slice(0,45);
 prior.push(0,1,ids.length);
 for(const id of ids)prior.push(id,id===32?1:4,27);
}
const upgraded=readCode('YY124-'+btoa(String.fromCharCode(...prior)));
assert.equal(upgraded.unit,4);
assert.equal(upgraded.rounds[3].answers[32],1);
assert.deepEqual(upgraded.rounds[3].order,units[3].ids);
assert.deepEqual(upgraded.rounds[6],state.rounds[6]);
assert.deepEqual(upgraded.marked,[46]);
assert.equal(upgraded.missed[46],1);
assert.equal(extendMix(fresh('wrong',[2,11])).order.length,2);
assert.throws(()=>readCode(progressCode().slice(0,-8)));
`,context);
console.log('Exercises, full backups and old progress migration verified.');
