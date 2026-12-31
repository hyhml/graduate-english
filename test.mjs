import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { runInNewContext, Script } from 'node:vm';
const page=readFileSync(new URL('docs/index.html',import.meta.url),'utf8');
const js=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
new Script(js);
assert.match(js,/const key='yan-ying\.share\.units1-2\.v1'/);
assert.doesNotMatch(js,/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|previousErrors|首轮错题|\/api\/progress/);
assert.equal(page.match(/<article>/g)?.length,30);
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
