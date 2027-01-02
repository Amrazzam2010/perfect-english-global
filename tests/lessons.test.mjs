import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
import {lessons} from '../src/data/lessons.ts';
import {evaluateStep,lessonEvidence,validateLesson,normalizeAnswer,emptyLessonRecord,startLessonAttempt,retryLesson,recordAnswer,recordHint,finishLesson,recordMasteryCheck,lessonStatusLabel,masteryLabel} from '../src/modules/lessonEngine.ts';
import {LocalStorageAdapter,MemoryKV} from '../src/core/storage.ts';
import {LocalLessonProgressRepository,migrateLegacyLessonProgress} from '../src/services/lessonProgressRepository.ts';
import {Store} from '../src/core/state.ts';
import {messages} from '../src/i18n/messages.ts';

test('B1 pilot: 5-10 lessons one level, exact schema, full pedagogical cycle',()=>{
 assert.ok(lessons.length>=5&&lessons.length<=10); assert.ok(lessons.every(l=>l.level==='B1')); const l=lessons[0];
 for(const k of ['id','moduleId','level','title','outcome','estimatedMinutes','steps','reviewStatus','version']) assert.ok(k in l,k);
 assert.deepEqual(validateLesson(l),[]);
 assert.deepEqual([...new Set(l.stepPhases)],['diagnostic','explanation','examples','guided','independent','feedback','exit','review']);
 const types=new Set(l.steps.map(s=>s.type));
 for(const t of ['explanation','multipleChoice','fillBlank','listening','speakingPrompt']) assert.ok(types.has(t),t);
 assert.ok(l.prerequisites.length>=2&&l.evidenceOfLearning&&l.commonErrors.length===3&&l.arabicHelp);
 assert.equal(l.reviewStatus,'draft'); // honest: pilot with real learners before reviewed
 for(const lesson of lessons){assert.deepEqual(validateLesson(lesson),[],lesson.id);
  assert.equal(lesson.reviewStatus,'draft'); assert.equal(lesson.review.reviewer,null);
  assert.ok(lesson.masteryCheck.options.length>=3);}
});
test('engine scoring: feedback per option, fill-blank normalization, unscored evidence steps',()=>{
 const l=lessons[0];
 const diag=l.steps[0]; assert.equal(evaluateStep(diag,String(diag.answer)).correct,true); const wrongIdx=diag.options.findIndex((o,i)=>i!==diag.answer&&/stays/.test(o)); assert.match(evaluateStep(diag,String(wrongIdx)).feedback,/base verb/);
 const fill=l.steps.find(s=>s.type==='fillBlank');
 assert.equal(evaluateStep(fill,'  Will Go. ').correct,true); assert.equal(evaluateStep(fill,'go').correct,false);
 assert.equal(evaluateStep(l.steps.find(s=>s.type==='listening'),'x'),null);
 assert.equal(normalizeAnswer('Will   stay.'),'will stay');
});
test('completion requires evidence incl exit; mistakes listed for review',()=>{
 const l=lessons[0]; const answers={};
 l.steps.forEach((s,i)=>{ if(s.type==='multipleChoice')answers[i]=String(s.answer); if(s.type==='fillBlank')answers[i]=s.answer; });
 const ev=lessonEvidence(l,answers); assert.equal(ev.complete,true); assert.equal(ev.exitCorrect,true); assert.equal(ev.correct,ev.total);
 const wrong={...answers}; const exit=l.stepPhases.lastIndexOf('exit'); wrong[exit]=String((l.steps[exit].answer+1)%l.steps[exit].options.length);
 const ev2=lessonEvidence(l,wrong); assert.equal(ev2.complete,false); assert.ok(ev2.mistakes.includes(exit));
 assert.equal(lessonEvidence(l,{}).complete,false);
});
test('UI: card opens lesson engine, Arabic help optional/off, XP gated on evidence',()=>{
 const app=fs.readFileSync(new URL('../src/app/App.ts',import.meta.url),'utf8');
 assert.match(app,/lessonForModule/); assert.match(app,/lessonView/); assert.match(app,/showArabicHelp=false/);
 assert.match(app,/evidence\.complete&&!record\.xpAwarded/); assert.ok(!app.includes('علّم كمنجز'));
});

const correctAnswers=l=>{const a={};l.steps.forEach((st,i)=>{if(st.type==='multipleChoice')a[i]=String(st.answer);if(st.type==='fillBlank')a[i]=st.answer.split('|')[0];});return a;};
test('every answer key actually scores correct; blank prompts without error',()=>{
 for(const l of lessons){l.steps.forEach((st,i)=>{if(st.type==='multipleChoice')assert.equal(evaluateStep(st,String(st.answer)).correct,true,`${l.id} step ${i}`);
  if(st.type==='fillBlank')assert.equal(evaluateStep(st,st.answer.split('|')[0]).correct,true,`${l.id} step ${i}`);});
  assert.equal(evaluateStep(l.masteryCheck,String(l.masteryCheck.answer)).correct,true,l.id);}
 const l=lessons[0]; let rec=startLessonAttempt(l,'2026-12-29T10:00:00Z');
 const blank=recordAnswer(l,rec,0,'','2026-12-29T10:01:00Z');
 assert.match(blank.result.feedback,/Answer this question first/);
 assert.equal(blank.record.currentAttempt.errors.length,0);
 assert.equal(blank.record.currentAttempt.tries[0],undefined);
});
test('feedback differs correct vs wrong and is recorded with tries/hints/errors',()=>{
 const l=lessons[0]; let rec=startLessonAttempt(l,'2026-12-29T10:00:00Z');
 rec=recordHint(rec,0,'2026-12-29T10:00:30Z');
 const wrong=recordAnswer(l,rec,0,String((l.steps[0].answer+1)%4),'2026-12-29T10:01:00Z'); rec=wrong.record;
 const right=recordAnswer(l,rec,0,String(l.steps[0].answer),'2026-12-29T10:02:00Z'); rec=right.record;
 assert.notEqual(wrong.result.feedback,right.result.feedback);
 assert.equal(rec.currentAttempt.tries[0],2); assert.equal(rec.currentAttempt.hintsUsed[0],1);
 assert.equal(rec.currentAttempt.errors.length,1); assert.ok(rec.currentAttempt.reviewQueue.length>=1);
 assert.match(rec.currentAttempt.feedbackShown[0],/Correct/);
});
test('states: not-started/in-progress/completed; mastery separate delayed evidence',()=>{
 const l=lessons[0];
 assert.equal(emptyLessonRecord(l).status,'not-started');
 let rec=startLessonAttempt(l,'2026-12-29T10:00:00Z'); assert.equal(rec.status,'in-progress');
 for(const [i,a] of Object.entries(correctAnswers(l))) rec=recordAnswer(l,rec,Number(i),a,'2026-12-29T10:05:00Z').record;
 const fin=finishLesson(l,rec,'2026-12-29T10:10:00Z'); rec=fin.record;
 assert.equal(rec.status,'completed'); assert.equal(rec.masteryStatus,'due');
 assert.equal(rec.currentAttempt.exitResult.exitCorrect,true);
 assert.ok(rec.currentAttempt.completedAt&&rec.reviewDueAt>rec.currentAttempt.completedAt);
 // same-day correct mastery check is practice only, not evidenced
 const early=recordMasteryCheck(l,rec,String(l.masteryCheck.answer),'2026-12-29T12:00:00Z');
 assert.equal(early.delayed,false); assert.equal(early.record.masteryStatus,'due');
 const late=recordMasteryCheck(l,rec,String(l.masteryCheck.answer),'2026-12-31T10:00:00Z');
 assert.equal(late.record.masteryStatus,'evidenced');
 const lateWrong=recordMasteryCheck(l,rec,String((l.masteryCheck.answer+1)%4),'2026-12-31T10:00:00Z');
 assert.equal(lateWrong.record.masteryStatus,'needs-review');
 assert.equal(lessonStatusLabel('in-progress','ar'),'بدأ ولم يكتمل');
 assert.match(masteryLabel('evidenced','en'),/delayed review/);
});
test('retry archives attempt, keeps xpAwarded/mastery, new attempt clean',()=>{
 const l=lessons[0]; let rec={...startLessonAttempt(l,'2026-12-29T10:00:00Z'),xpAwarded:true,masteryStatus:'due'};
 rec=recordAnswer(l,rec,0,String((l.steps[0].answer+1)%4),'2026-12-29T10:01:00Z').record;
 const again=retryLesson(l,rec,'2026-12-29T11:00:00Z');
 assert.equal(again.status,'in-progress'); assert.equal(again.attempts.length,1);
 assert.equal(again.attempts[0].errors.length,1); assert.deepEqual(again.currentAttempt.answers,{});
 assert.equal(again.xpAwarded,true); assert.equal(again.masteryStatus,'due');
 assert.equal(again.currentAttempt.lessonVersion,l.version);
});
test('storage interface: resume after reload + legacy migration',()=>{
 const kv=new MemoryKV(); const repo=new LocalLessonProgressRepository(new LocalStorageAdapter(kv));
 const l=lessons[1]; let rec=startLessonAttempt(l,'2026-12-29T10:00:00Z');
 rec=recordAnswer(l,rec,0,String(l.steps[0].answer),'2026-12-29T10:01:00Z').record;
 rec={...rec,currentAttempt:{...rec.currentAttempt,currentStep:3}};
 assert.equal(repo.save(rec),true);
 const repo2=new LocalLessonProgressRepository(new LocalStorageAdapter(kv)); // simulated reload
 const loaded=repo2.load(l);
 assert.equal(loaded.status,'in-progress'); assert.equal(loaded.currentAttempt.currentStep,3);
 assert.equal(loaded.currentAttempt.answers[0],String(l.steps[0].answer));
 const legacy=migrateLegacyLessonProgress({[l.id]:{answers:{0:'0'},step:2,completed:false}},lessons);
 assert.equal(legacy[l.id].currentAttempt.currentStep,2);
 // Store persists lesson progress through repository across instances
 const store=new Store(new LocalStorageAdapter(kv));
 store.set({lessonProgress:{[l.id]:rec}});
 const store2=new Store(new LocalStorageAdapter(kv));
 assert.equal(store2.state.lessonProgress[l.id].currentAttempt.currentStep,3);
});
test('UI: lesson list states, retry/hint/mastery buttons labelled, bilingual, a11y hooks',()=>{
 const app=fs.readFileSync(new URL('../src/app/App.ts',import.meta.url),'utf8');
 for(const re of [/lessonList/,/data-open-lesson/,/data-retry-lesson/,/lessonRetry/,/lessonHint/,/masteryCheckBtn/,
   /aria-live="polite"/,/role="progressbar"/,/tabindex="-1"/,/lessonStatusLabel/,/masteryLabel/,/recordMasteryCheck/])
  assert.match(app,re);
 assert.ok(!/<button[^>]*>\s*<\/button>/.test(app));
 for(const lang of ['ar','en']) for(const k of ['lessonList','resumeLesson','retryLesson','hint','masteryCheck','xpNote'])
  assert.ok(messages[lang][k],`${lang}.${k}`);
 const css=fs.readFileSync(new URL('../src/styles/tokens.css',import.meta.url),'utf8');
 assert.match(css,/:focus-visible/); assert.match(css,/--tap:48px/); assert.match(css,/overflow-x:hidden/);
});

test('correct answers are distributed, not all first (anti "choose option 1")',()=>{
 const mcqs=[];
 for(const l of lessons){for(const st of l.steps)if(st.type==='multipleChoice')mcqs.push(st);mcqs.push(l.masteryCheck);}
 assert.equal(mcqs.length,24);
 const dist=[0,0,0,0]; for(const q of mcqs){dist[q.answer]++;assert.equal(q.feedback.length,q.options.length);assert.equal(new Set(q.options).size,q.options.length);}
 assert.ok(Math.max(...dist)/mcqs.length<=0.4,'answer positions must not cluster: '+dist);
 assert.ok(dist.every(n=>n>=3),'every position used: '+dist);
});
