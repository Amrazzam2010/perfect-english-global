import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
import {placementQuestions,scorePlacement} from '../src/data/placement.ts';
import {cefrPath} from '../src/data/cefr.ts';
import {learningModules} from '../src/data/modules.ts';
test('placement 12 items, 2 per level, unique options, one key',()=>{
 assert.equal(placementQuestions.length,12);
 for(const lv of ['A1','A2','B1','B2','C1','C2']) assert.equal(placementQuestions.filter(q=>q.level===lv).length,2);
 for(const q of placementQuestions){assert.equal(new Set(q.options).size,q.options.length,q.id);assert.ok(q.answer>=0&&q.answer<q.options.length);}
});
test('all correct estimates C2, all wrong stays A1 floor',()=>{
 const all=Object.fromEntries(placementQuestions.map(q=>[q.id,q.answer]));
 assert.equal(scorePlacement(all).estimate,'C2'); assert.equal(scorePlacement(all).score,12);
 const none=Object.fromEntries(placementQuestions.map(q=>[q.id,(q.answer+1)%q.options.length]));
 assert.equal(scorePlacement(none).score,0); assert.equal(scorePlacement(none).estimate,'A1');
});
test('no averaging: C2-only correct does not inflate estimate',()=>{
 const a={}; for(const q of placementQuestions) a[q.id]=q.level==='C2'?q.answer:(q.answer+1)%q.options.length;
 assert.equal(scorePlacement(a).estimate,'A1');
});
test('cefr path and modules complete',()=>{
 assert.equal(cefrPath.length,6); assert.ok(cefrPath.every(c=>c.canDo&&c.outcomes.length===3));
 assert.equal(learningModules.length,8); assert.equal(new Set(learningModules.map(m=>m.id)).size,8);
});
test('teacher demo honest + local-first labels in source',()=>{
 const app=fs.readFileSync(new URL('../src/app/App.ts',import.meta.url),'utf8');
 assert.match(app,/demoNote/); assert.match(app,/localNote/);
 const msg=fs.readFileSync(new URL('../src/i18n/messages.ts',import.meta.url),'utf8');
 assert.match(msg,/ليست طلابًا حقيقيين/); assert.match(msg,/not real students/);
 assert.match(msg,/لم تُفعّل بعد/); assert.match(msg,/not activated yet/);
 assert.ok(!/<button[^>]*>\s*<\/button>/.test(app));
});
