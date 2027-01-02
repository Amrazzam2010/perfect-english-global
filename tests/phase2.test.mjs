import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
import {placementQuestions,scorePlacement,missingPlacement,productiveTasks} from '../src/data/placement.ts';
import {cefrPath} from '../src/data/cefr.ts';
import {learningModules,countDefinitions,coverageGaps} from '../src/data/modules.ts';
test('placement 18 items, 3 per level incl listening, unique options, will stay key',()=>{
 assert.equal(placementQuestions.length,18);
 for(const lv of ['A1','A2','B1','B2','C1','C2']) assert.equal(placementQuestions.filter(q=>q.level===lv).length,3);
 for(const q of placementQuestions){assert.equal(new Set(q.options).size,q.options.length,q.id);assert.ok(q.answer>=0&&q.answer<q.options.length);}
 const rain=placementQuestions.find(q=>q.prompt.includes('If it rains')); assert.equal(rain.options[rain.answer],'will stay'); assert.match(rain.explanation,/will \+ base verb/);
 assert.equal(placementQuestions.filter(q=>q.skill==='Listening').length,6);
 assert.deepEqual(productiveTasks.map(x=>x.skill),['Speaking','Writing']);
});
test('complete all correct capped B2+ (no C1/C2 from MCQs); all wrong Pre-A1; incomplete no estimate',()=>{
 const all=Object.fromEntries(placementQuestions.map(q=>[q.id,q.answer]));
 assert.equal(scorePlacement(all).estimate,'B2+'); assert.equal(scorePlacement(all).score,18); assert.equal(scorePlacement(all).complete,true);
 assert.match(scorePlacement(all).productiveNote,/capped at B2\+.*C1\/C2 are unconfirmed without assessed writing and speaking/);
 const dist=[0,0,0,0]; for(const q of placementQuestions)dist[q.answer]++;
 assert.ok(Math.max(...dist)/placementQuestions.length<=0.4,'answer positions must not cluster: '+dist);
 const none=Object.fromEntries(placementQuestions.map(q=>[q.id,(q.answer+1)%q.options.length]));
 assert.equal(scorePlacement(none).score,0); assert.equal(scorePlacement(none).estimate,'Pre-A1');
 assert.equal(missingPlacement({}).length,18); assert.equal(scorePlacement({}).complete,false);
});
test('no averaging: C2-only correct does not inflate',()=>{
 const a={}; for(const q of placementQuestions) a[q.id]=q.level==='C2'?q.answer:(q.answer+1)%q.options.length;
 assert.equal(scorePlacement(a).estimate,'Pre-A1');
});
test('modules are real lessons with can-do vocab structure mastery human review',()=>{
 assert.equal(learningModules.length,8);
 for(const m of learningModules){assert.ok(m.canDo&&m.targetVocab.length&&m.targetStructure&&m.explanation&&m.example&&m.practice.options.length===4&&m.masteryTask&&m.review&&m.humanReview&&m.unit);assert.match(m.unit,/قيد الترحيل \/ migrating/,m.id+' count must be labelled migrating');}
 assert.ok(countDefinitions.some(([k])=>k==='Shadowing line')); assert.match(coverageGaps,/C2/);
});
test('XP only after activity; claims planned vs available; privacy controls',()=>{
 const app=fs.readFileSync(new URL('../src/app/App.ts',import.meta.url),'utf8');
 assert.ok(!app.includes('data-module')); assert.match(app,/completeLesson/); assert.match(app,/practiceChecked&&practiceChoice===m\.practice\.answer&&reviewDone/);
 assert.match(app,/missingPlacement/); assert.match(app,/downloadData/); assert.match(app,/deleteData/); assert.match(app,/availableNow/); assert.match(app,/planned/);
 const msg=fs.readFileSync(new URL('../src/i18n/messages.ts',import.meta.url),'utf8');
 assert.match(msg,/غير مفعّلة|not activated/); assert.ok(!/<button[^>]*>\s*<\/button>/.test(app));
});
test('cefr path complete',()=>{assert.equal(cefrPath.length,6);assert.ok(cefrPath.every(c=>c.canDo&&c.outcomes.length===3));});
