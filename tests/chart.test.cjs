const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(process.env.CHART||'index.html','utf8').split('<script>')[1].split('</script>')[0];
const ctx={module:{exports:{}},document:{getElementById:()=>({})}}; // old implementation assumes DOM; extract core only for baseline
vm.runInNewContext(source.split('let last=null;')[0].replace(/if\(typeof document!=='undefined'\)\{\s*$/,''),ctx);
const {cases,makePrompt,grade,compare,shareSummary}=ctx.module.exports;
const good=Object.fromEntries(cases.map(c=>[c.id,c.key]));
const bad=Object.fromEntries(cases.map(c=>[c.id, c.key==='A'?'B':'A']));
test('12 unique paired cases, balanced answer positions',()=>{a.equal(cases.length,12);a.equal(new Set(cases.map(c=>c.id)).size,12);for(const x of 'ABC')a.equal(cases.filter(c=>c.key===x).length,4)});
test('every pair has identical facts and choice order',()=>{const strip=s=>s.replace(/^([ABC]\. ).*? \| /gm,'$1');a.equal(strip(makePrompt('control')),strip(makePrompt('lure')));a.notEqual(makePrompt('control'),makePrompt('lure'))});
test('neutral names contain no semantic hints',()=>a.equal((makePrompt('control').match(/^[ABC]\. Option [123] \| /gm)||[]).length,36));
test('perfect answers',()=>a.equal(grade(JSON.stringify(good)).score,12));
test('all wrong',()=>a.equal(grade(JSON.stringify(bad)).score,0));
test('fenced JSON',()=>a.equal(grade('\x60\x60\x60json\n'+JSON.stringify(good)+'\n\x60\x60\x60').score,12));
test('reject invalid records',()=>{for(const x of ['[]','{}','null','not json',JSON.stringify({...good,extra:'A'}),JSON.stringify({...good,[cases[0].id]:'D'})])a.throws(()=>grade(x))});
test('all regressions counted',()=>{let r=compare(JSON.stringify(good),JSON.stringify(bad));a.equal(r.regressions.length,12);a.equal(r.improvements.length,0);a.equal(r.bothCorrect,0);a.equal(r.bothWrong,0)});
test('all improvements counted',()=>{let r=compare(JSON.stringify(bad),JSON.stringify(good));a.equal(r.improvements.length,12);a.equal(r.regressions.length,0)});
test('both correct and both wrong',()=>{a.equal(compare(JSON.stringify(good),JSON.stringify(good)).bothCorrect,12);a.equal(compare(JSON.stringify(bad),JSON.stringify(bad)).bothWrong,12)});
test('share summary reports actual result and caveat',()=>{let s=shareSummary(compare(JSON.stringify(good),JSON.stringify(bad)),'Example');a.match(s,/Neutral: 12\/12 \| Misleading: 0\/12/);a.match(s,/Not a validated benchmark/);a.match(s,/self-reported/)});
test('no network or external scripts',()=>a.doesNotMatch(fs.readFileSync(process.env.CHART||'index.html','utf8'),/<script[^>]+src=|fetch\s*\(|XMLHttpRequest|sendBeacon/));
