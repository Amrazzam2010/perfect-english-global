import {Store,type Route} from '../core/state.ts';
import {installGlobalErrorHandler} from '../core/errors.ts';
import {messages} from '../i18n/messages.ts';
import {cefrPath} from '../data/cefr.ts';
import {learningModules,countDefinitions,coverageGaps} from '../data/modules.ts';
import {placementQuestions,scorePlacement,missingPlacement,productiveTasks} from '../data/placement.ts';
import {lessons,lessonForModule,lessonsForModule,type Lesson} from '../data/lessons.ts';
import {evaluateStep,lessonEvidence,emptyLessonRecord,startLessonAttempt,retryLesson,recordAnswer,recordHint,finishLesson,recordMasteryCheck,lessonStatusLabel,masteryLabel,type LessonProgressRecord} from '../modules/lessonEngine.ts';

const esc=(s:string)=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]!));
export function mountApp(app:HTMLDivElement){
 const store=new Store(); let errorMsg='';
 let answers:Record<string,number>={}; let openModule:string|null=null; let practiceChoice:number|null=null; let practiceChecked=false; let reviewDone=false; let missingMsg=''; let consent=false; let showArabicHelp=false; let lessonFeedback=''; let openLessonId:string|null=null; let hintShown=false; let masteryFeedback='';
 installGlobalErrorHandler(m=>{errorMsg=m;render();});

 function nextAction(){
  const s=store.state,L=messages[s.lang];
  if(!s.placement) return {label:L.goPlacement,route:'assess' as Route,why:L.placementSub};
  const weak=Object.entries(s.placement.bySkill).sort((a,b)=>(a[1].correct/a[1].total)-(b[1].correct/b[1].total))[0];
  return {label:`${L.focus}: ${weak[0]}`,route:'learn' as Route,why:`${weak[1].correct}/${weak[1].total} · ${L.note}`};
 }
 function bars(bySkill:Record<string,{correct:number;total:number}>){
  return Object.entries(bySkill).map(([k,v])=>{const p=Math.round(v.correct/v.total*100);return `<div class="bar-row"><span>${k}</span><div class="bar" role="img" aria-label="${k} ${p}%"><i style="width:${p}%"></i></div><b>${v.correct}/${v.total}</b></div>`}).join('');
 }
 function home(){
  const s=store.state,L=messages[s.lang],n=nextAction();
  const pct=Math.min(100,Math.round(s.completed.length/learningModules.length*100));
  return `<section class="hero card"><span class="pill">Phase 2 · Learner Hub · Local-first</span><h2>${L.welcome}</h2><p>${L.sub}</p>
  <div class="grid stats"><div><h3>${L.level}</h3><strong class="big">${s.level??'—'}</strong><p>${s.level?'':L.unmeasured}</p></div>
  <div><h3>${L.xp}</h3><strong class="big">${s.xp}</strong></div><div><h3>${L.streak}</h3><strong class="big">${s.streak}</strong></div>
  <div><h3>${L.completedModules}</h3><strong class="big">${s.completed.length}/${learningModules.length}</strong><div class="bar"><i style="width:${pct}%"></i></div></div></div></section>
  <section class="card next"><h2>➡️ ${L.next}</h2><p><b>${esc(n.label)}</b></p><p>${esc(n.why)}</p><button class="btn" data-go="${n.route}">${esc(n.label)}</button></section>
  <section class="card"><h2>🗓️ ${L.today}</h2><ol class="plan"><li>${L.placement} / ${L.report}</li><li>${learningModules[0].title} — ${learningModules[0].outcome}</li><li>${learningModules[4].title} — ${learningModules[4].outcome}</li></ol></section>
  ${modulesGrid()}`;
 }

 function lessonRecord(lesson:Lesson):LessonProgressRecord{return store.state.lessonProgress[lesson.id]??emptyLessonRecord(lesson);}
 function lessonList(moduleId:string){
  const s=store.state,L=messages[s.lang]; const list=lessonsForModule(moduleId);
  return `<section class="card"><button type="button" class="btn" id="backModules">← ${L.back}</button>
  <h2 tabindex="-1" id="lessonHeading">🧩 ${L.lessonList} (${list.length})</h2>
  <p class="note">${L.xpNote}</p><div class="grid">
  ${list.map(lesson=>{const rec=lessonRecord(lesson);return `<article class="module"><h3>${esc(lesson.title)}</h3>
   <p><span class="pill">${lesson.level}</span> <span class="pill">${esc(lesson.skill)}</span> <span class="pill gold-pill">⏱ ${lesson.estimatedMinutes} min</span></p>
   <p>${esc(lesson.outcome)}</p>
   <p><span class="pill">${lessonStatusLabel(rec.status,s.lang)}</span> <span class="pill">${masteryLabel(rec.masteryStatus,s.lang)}</span></p>
   <button type="button" class="btn" data-open-lesson="${lesson.id}" aria-label="${rec.status==='in-progress'?L.resumeLesson:L.openLesson}: ${esc(lesson.title)}">${rec.status==='in-progress'?L.resumeLesson:L.openLesson}</button>
   ${rec.status!=='not-started'?`<button type="button" class="btn" data-retry-lesson="${lesson.id}" aria-label="${L.retryLesson}: ${esc(lesson.title)}">↻ ${L.retryLesson}</button>`:''}
  </article>`}).join('')}</div></section>`;
 }
 function lessonView(lesson:Lesson){
  const s=store.state,L=messages[s.lang];
  const rec=lessonRecord(lesson);
  const attempt=rec.currentAttempt;
  const answers=attempt?.answers??{};
  const i=Math.min(attempt?.currentStep??0,lesson.steps.length-1), step=lesson.steps[i], phase=lesson.stepPhases[i];
  const ev=lessonEvidence(lesson,answers);
  const tries=Object.values(attempt?.tries??{}).reduce((a,b)=>a+b,0);
  const hints=Object.values(attempt?.hintsUsed??{}).reduce((a,b)=>a+b,0);
  const hintText=(step.type==='multipleChoice'||step.type==='fillBlank')?step.hint:undefined;
  let body='';
  if(step.type==='explanation') body=`<p>${esc(step.text)}</p>${step.example?`<p class="note">${esc(step.example)}</p>`:''}`;
  else if(step.type==='multipleChoice') body=`<fieldset><legend>${esc(step.prompt)}</legend>${step.options.map((o,j)=>`<label class="option"><input type="radio" name="lessonAns" value="${j}" ${answers[i]===String(j)?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`;
  else if(step.type==='fillBlank') body=`<p><label for="lessonText">${esc(step.prompt)}</label></p><input id="lessonText" value="${esc(answers[i]??'')}" style="width:100%;min-height:48px" autocomplete="off">`;
  else if(step.type==='listening') body=`<p>${esc(step.question)}</p><button type="button" class="btn" data-listen="${esc(step.audioUrl.replace('device-speech:',''))}">🔊 ${L.listen}</button><details><summary>Transcript (after you try)</summary><p class="note">${esc(step.transcript??'')}</p></details><label for="lessonText">Listening answer</label><textarea id="lessonText" rows="3" style="width:100%">${esc(answers[i]??'')}</textarea>`;
  else body=`<p>${esc(step.prompt)}</p>${step.supportText?`<p class="note">${esc(step.supportText)}</p>`:''}<label for="lessonText">Speaking notes</label><textarea id="lessonText" rows="3" style="width:100%" placeholder="Say it aloud, then note your sentence here">${esc(answers[i]??'')}</textarea>`;
  const mastery=rec.status==='completed'?`<section class="card inner" aria-labelledby="masteryHeading"><h3 id="masteryHeading">🔁 ${L.masteryCheck}</h3>
   <p>${masteryLabel(rec.masteryStatus,s.lang)}${rec.reviewDueAt?` · ${esc(rec.reviewDueAt.slice(0,10))}`:''}</p>
   <fieldset><legend>${esc(lesson.masteryCheck.prompt)}</legend>${lesson.masteryCheck.options.map((o,j)=>`<label class="option"><input type="radio" name="masteryAns" value="${j}"> <span>${esc(o)}</span></label>`).join('')}</fieldset>
   <button type="button" class="btn" id="masteryCheckBtn">${L.checkMastery}</button>
   ${masteryFeedback?`<p class="note" role="status" aria-live="polite">${esc(masteryFeedback)}</p>`:''}</section>`:'';
  return `<section class="card lesson"><button type="button" class="btn" id="backModules">← ${L.back}</button>
  <h2 tabindex="-1" id="lessonHeading">🧩 ${esc(lesson.title)}</h2>
  <p><span class="pill">${lesson.level}</span> <span class="pill">${esc(lesson.skill)}</span> <span class="pill gold-pill">⏱ ${lesson.estimatedMinutes} min</span> <span class="pill">${lesson.reviewStatus} · v${lesson.version}</span>
  <span class="pill">${lessonStatusLabel(rec.status,s.lang)}</span> <span class="pill">${masteryLabel(rec.masteryStatus,s.lang)}</span></p>
  <h3>🎯 Outcome</h3><p>${esc(lesson.outcome)}</p>
  <p><b>Before this lesson:</b> ${lesson.prerequisites.map(esc).join(' · ')}</p>
  <p><b>Evidence of learning:</b> ${esc(lesson.evidenceOfLearning)}</p>
  <label class="option"><input type="checkbox" id="arabicHelp" ${showArabicHelp?'checked':''}> <span>مساعدة عربية اختيارية (Optional Arabic help)</span></label>
  ${showArabicHelp&&lesson.arabicHelp?`<p class="note" dir="rtl">${esc(lesson.arabicHelp)}</p>`:''}
  <div class="bar" role="progressbar" aria-label="Step ${i+1} of ${lesson.steps.length}" aria-valuenow="${i+1}" aria-valuemin="1" aria-valuemax="${lesson.steps.length}"><i style="width:${Math.round((i+1)/lesson.steps.length*100)}%"></i></div>
  <p><span class="pill">${phase}</span> Step ${i+1}/${lesson.steps.length} · Scored evidence: ${ev.correct}/${ev.total} · ${L.attempts}: ${rec.attempts.length+(attempt?1:0)} · ${L.tries}: ${tries} · ${L.hintsUsed}: ${hints}</p>
  ${body}
  ${hintText?`<p><button type="button" class="btn" id="lessonHint" aria-expanded="${hintShown}">${L.hint}</button></p>${hintShown?`<p class="note">💡 ${esc(hintText)}</p>`:''}`:''}
  ${lessonFeedback?`<p class="note" role="status" aria-live="polite">${esc(lessonFeedback)}</p>`:''}
  <p><button type="button" class="btn" id="lessonPrev" ${i===0?'disabled':''}>← ${L.prevStep}</button>
  ${(step.type==='multipleChoice'||step.type==='fillBlank')?`<button type="button" class="btn" id="lessonCheck">${L.check}</button>`:''}
  <button type="button" class="btn gold" id="lessonNext">${i===lesson.steps.length-1?L.finishLesson:L.nextStep+' →'}</button>
  ${rec.status!=='not-started'?`<button type="button" class="btn" id="lessonRetry">↻ ${L.retryLesson}</button>`:''}</p>
  ${rec.status==='completed'?`<p class="note" role="status">✅ ${lessonStatusLabel(rec.status,s.lang)} — evidence recorded (${ev.correct}/${ev.total}). ${esc(lesson.nextStepSuggestion)}</p>`:''}
  ${attempt?.reviewQueue.length?`<p class="note">🔁 ${L.reviewQueue}: ${attempt.reviewQueue.map(esc).join(' · ')}</p>`:''}
  ${mastery}
  <details class="card inner"><summary>Common errors</summary>${lesson.commonErrors.map(e=>`<p>❌ ${esc(e.error)}<br>${esc(e.why)}<br>✅ ${esc(e.correction)}</p>`).join('')}</details>
  <p><small>${L.xpNote} Draft pilot lesson pending human review.</small></p></section>`;
 }

 function modulesGrid(){
  const s=store.state,L=messages[s.lang];
  if(openModule){const eng=openLessonId?lessons.find(l=>l.id===openLessonId):undefined; if(eng) return lessonView(eng); if(lessonsForModule(openModule).length) return lessonList(openModule); const m=learningModules.find(x=>x.id===openModule)!;const done=s.completed.includes(m.id);
   return `<section class="card lesson"><button class="btn" id="backModules">← ${L.back}</button><h2>${m.icon} ${m.title}</h2>
   <p><span class="pill">${m.skill}</span> <span class="pill">${m.levels}</span> <span class="pill gold-pill">${m.items} ${m.unit}</span></p>
   <h3>🎯 ${L.objective}</h3><p>${esc(m.canDo)}</p><p><b>Vocabulary:</b> ${m.targetVocab.join(' · ')}<br><b>Structure:</b> ${esc(m.targetStructure)}</p>
   <h3>💡 ${L.example}</h3><p>${esc(m.explanation)}</p><p class="note">${esc(m.example)}</p>
   <h3>✏️ ${L.practice}</h3><fieldset><legend>${esc(m.practice.prompt)}</legend>${m.practice.options.map((o,j)=>`<label class="option"><input type="radio" name="practice" value="${j}" ${practiceChoice===j?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>
   <button class="btn" id="checkPractice" ${practiceChoice===null?'disabled':''}>${L.check}</button>
   ${practiceChecked?`<p class="note" role="status">${practiceChoice===m.practice.answer?'✅':'❌'} ${L.feedback}: ${esc(m.practice.feedback)}</p>`:''}
   <h3>🏁 ${L.mastery}</h3><p>${esc(m.masteryTask)}</p>
   <h3>🔁 ${L.reviewStep}</h3><p>${esc(m.review)}</p><label class="option"><input type="checkbox" id="reviewDone" ${reviewDone?'checked':''}> <span>${L.reviewStep} ✓</span></label>
   <p class="note">👩‍🏫 ${esc(m.humanReview)}<br>${esc(m.levelJustification)}</p>
   <button class="btn gold" id="completeLesson" ${practiceChecked&&practiceChoice===m.practice.answer&&reviewDone&&!done?'':'disabled'}>${done?'✅ '+L.done:L.completeLesson+' (+10 XP)'}</button>
   <p><small>XP is awarded only after correct practice + review — never for tapping a card.</small></p></section>`;}
  return `<section class="card"><h2>🧭 ${L.modules}</h2><div class="grid">${learningModules.map(m=>`<article class="module"><div class="mod-icon" aria-hidden="true">${m.icon}</div><h3>${m.title}</h3><p>${m.outcome}</p><p><span class="pill">${m.levels}</span> <span class="pill gold-pill">${m.items} ${m.unit}</span></p><button class="btn ${s.completed.includes(m.id)?'done-btn':''}" data-open-module="${m.id}">${s.completed.includes(m.id)?'✅ '+L.done+' · ':''}${L.openLesson}</button></article>`).join('')}</div>
  <details class="card inner"><summary>Count definitions · تعريفات الأعداد</summary>${countDefinitions.map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}<p class="note">⚠️ ${coverageGaps}</p></details></section>`;
 }
 function learn(){
  const s=store.state,L=messages[s.lang];
  return `<section class="card"><h2>🪜 ${L.cefr}</h2><div class="path">${cefrPath.map(c=>`<article class="level ${s.level===c.level?'current':''}"><strong>${c.level}</strong><h3>${c.name}</h3><p>${c.canDo}</p><ul>${c.outcomes.map(o=>`<li>${o}</li>`).join('')}</ul>${s.level===c.level?`<span class="pill">${L.level}</span>`:''}</article>`).join('')}</div></section>${modulesGrid()}`;
 }
 function assess(){
  const s=store.state,L=messages[s.lang];
  const report=s.placement?`<section class="card report"><h2>📊 ${L.report}</h2><p class="big">${s.placement.estimate} <small>· ${L.score} ${s.placement.score}/${s.placement.total}</small></p>${bars(s.placement.bySkill)}<p class="note">⚠️ ${L.placementSub}<br>${esc(s.placement.productiveNote??'')}</p><button class="btn" data-go="learn">${L.goLearn}</button></section>`:'';
  return `${report}<section class="card"><h2>🎯 ${L.placement}</h2><p>${L.placementSub}</p>
  <form id="placementForm">${placementQuestions.map((q,i)=>`<fieldset><legend><span class="pill">${q.level}</span> ${i+1}. ${esc(q.prompt)}</legend>${q.audio?`<button type="button" class="btn" data-listen="${esc(q.audio)}">🔊 ${L.listen}</button>`:''}${q.options.map((o,j)=>`<label class="option"><input type="radio" name="${q.id}" value="${j}" ${answers[q.id]===j?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}
  ${productiveTasks.map(x=>`<fieldset><legend><span class="pill">${x.skill}</span> ${esc(x.prompt)}</legend><textarea name="${x.id}" rows="4" style="width:100%" aria-label="${x.skill}"></textarea><p class="note">${esc(x.note)}</p></fieldset>`).join('')}
  ${missingMsg?`<p class="error" role="alert">${esc(missingMsg)}</p>`:''}<button class="btn gold" type="submit">${L.submit}</button></form>
  ${s.placement?`<details class="card inner"><summary>${L.review}</summary>${placementQuestions.map(q=>`<p><b>${q.level}</b> ${esc(q.prompt)}<br>✅ ${L.correct}: ${esc(q.options[q.answer])} · ${esc(q.explanation)}</p>`).join('')}</details>`:''}
  </section>`;
 }
 function progress(){
  const s=store.state,L=messages[s.lang];
  return `<section class="card"><h2>📈 ${L.progressTitle}</h2><p class="note">🔒 ${L.localNote}</p>
  <div class="grid stats"><div><h3>${L.level}</h3><strong class="big">${s.level??'—'}</strong></div><div><h3>${L.xp}</h3><strong class="big">${s.xp}</strong></div><div><h3>${L.completedModules}</h3><strong class="big">${s.completed.length}/${learningModules.length}</strong></div></div>
  ${s.placement?bars(s.placement.bySkill):`<p>${L.unmeasured}</p><button class="btn" data-go="assess">${L.goPlacement}</button>`}</section>
  ${claimsPrivacy()}<section class="card"><h2>🕘 ${L.activity}</h2>${s.activity.length?`<ul class="activity">${s.activity.map(a=>`<li><span>${esc(a.label)}</span><b>+${a.xp} XP</b><time>${new Date(a.date).toLocaleDateString(s.lang==='ar'?'ar-EG':'en-GB')}</time></li>`).join('')}</ul>`:`<p>${L.noActivity}</p>`}</section>`;
 }
 function claimsPrivacy(){
  const s=store.state,L=messages[s.lang];
  return `<section class="card"><h2>✅ ${L.availableNow} / 🟡 ${L.planned}</h2>
  <p><b>${L.availableNow}:</b> ${s.lang==='ar'?'دروس حقيقية بممارسة وتغذية راجعة، اختبار مصغر استرشادي، تقدم محلي على الجهاز، واجهة عربي/إنجليزي.':'Real lessons with practice and feedback, indicative mini-test, on-device progress, Arabic/English UI.'}</p>
  <p><b>${L.planned}:</b> ${s.lang==='ar'?'الحسابات، المزامنة السحابية، المعلم الذكي السحابي، ولوحة المعلم الحية — غير مفعّلة بعد ولا تُقدَّم كمتاحة.':'Accounts, cloud sync, cloud AI teacher and live teacher dashboard — not activated yet and not presented as available.'}</p></section>
  <section class="card"><h2>🔒 ${L.privacy}</h2><p>${s.lang==='ar'?'التقدم يُحفظ على هذا الجهاز فقط. لا حساب ولا مزامنة سحابية حاليًا. الاستماع يستخدم صوت الجهاز؛ لا يُرسل صوتك أو نصك لخدمة خارجية من هذه النسخة. يمكنك تنزيل بياناتك أو حذفها.':'Progress is stored on this device only. No account or cloud sync currently. Listening uses device speech; your voice/text is not sent to an external service by this version. You can download or delete your data.'}</p>
  <label class="option"><input type="checkbox" id="consentBox" ${consent?'checked':''}> <span>${L.consent}</span></label>
  <p><button class="btn" id="downloadData">${L.downloadData}</button> <button class="btn" id="deleteData">${L.deleteData}</button></p></section>`;
 }
 function teacher(){
  const s=store.state,L=messages[s.lang];
  const demo=[['Demo Class A',24,68],['Demo Class B',18,54],['Demo Class C',30,77]] as const;
  return `<section class="card"><span class="pill gold-pill">🟡 ${L.demo}</span><h2>👩‍🏫 ${L.teacherTitle}</h2><p class="note">${L.demoNote}</p>
  <div class="grid">${demo.map(([n,count,p])=>`<article class="module"><h3>${n}</h3><p>${count} learners (demo)</p><div class="bar"><i style="width:${p}%"></i></div><p><b>${p}%</b> completion (demo)</p></article>`).join('')}</div>
  <p><button class="btn" id="assignBtn">${L.assign}</button></p>
  <h3>${L.assigned}: ${s.assignments.length}</h3>${s.assignments.length?`<ul>${s.assignments.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>`:''}</section>`;
 }
 function render(){
  const s=store.state,L=messages[s.lang];
  document.documentElement.lang=s.lang; document.documentElement.dir=s.lang==='ar'?'rtl':'ltr';
  const routes:Route[]=['home','learn','assess','progress','teacher'];
  const view=s.route==='learn'?learn():s.route==='assess'?assess():s.route==='progress'?progress():s.route==='teacher'?teacher():home();
  app.innerHTML=`<header><div class="logo" aria-hidden="true">PE</div><div><h1>${L.title}</h1><p>${L.tag}</p></div><span style="flex:1"></span><button class="btn gold" id="langBtn">${L.lang}</button></header>
  <nav aria-label="Main">${routes.map(r=>`<button data-route="${r}" aria-current="${s.route===r?'page':'false'}">${L[r]}</button>`).join('')}</nav>
  <main>${errorMsg?`<div class="error" role="alert">${esc(errorMsg)}</div>`:''}${view}</main>
  <footer>Prepared by Mr. Amr Azzam · AI in Education Academy<br><small>${L.note}</small></footer>`;
  app.querySelector('#langBtn')!.addEventListener('click',()=>store.set({lang:s.lang==='ar'?'en':'ar'}));
  app.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>store.set({route:(b as HTMLElement).dataset.route as Route})));
  app.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>store.set({route:(b as HTMLElement).dataset.go as Route})));
  app.querySelectorAll('[data-open-module]').forEach(b=>b.addEventListener('click',()=>{openModule=(b as HTMLElement).dataset.openModule!;openLessonId=null;practiceChoice=null;practiceChecked=false;reviewDone=false;render();window.scrollTo({top:0});}));
  app.querySelector('#backModules')?.addEventListener('click',()=>{if(openLessonId){openLessonId=null;}else{openModule=null;}lessonFeedback='';masteryFeedback='';hintShown=false;render();});
  app.querySelectorAll('[data-open-lesson]').forEach(b=>b.addEventListener('click',()=>{const lesson=lessons.find(l=>l.id===(b as HTMLElement).dataset.openLesson)!;openLessonId=lesson.id;lessonFeedback='';masteryFeedback='';hintShown=false;const rec=lessonRecord(lesson);if(rec.status==='not-started')store.set({lessonProgress:{...store.state.lessonProgress,[lesson.id]:startLessonAttempt(lesson)}});else render();app.querySelector<HTMLElement>('#lessonHeading')?.focus();}));
  app.querySelectorAll('[data-retry-lesson]').forEach(b=>b.addEventListener('click',()=>{const lesson=lessons.find(l=>l.id===(b as HTMLElement).dataset.retryLesson)!;openLessonId=lesson.id;lessonFeedback='';masteryFeedback='';hintShown=false;store.set({lessonProgress:{...store.state.lessonProgress,[lesson.id]:retryLesson(lesson,lessonRecord(lesson))}});}));
  app.querySelectorAll('input[name="practice"]').forEach(r=>r.addEventListener('change',()=>{practiceChoice=Number((r as HTMLInputElement).value);practiceChecked=false;render();}));
  app.querySelector('#checkPractice')?.addEventListener('click',()=>{practiceChecked=true;render();});
  app.querySelector('#reviewDone')?.addEventListener('change',e=>{reviewDone=(e.target as HTMLInputElement).checked;render();});
  app.querySelector('#completeLesson')?.addEventListener('click',()=>{const m=learningModules.find(x=>x.id===openModule)!;if(!store.state.completed.includes(m.id)){store.set({completed:[...store.state.completed,m.id]});store.addXp(m.title+' lesson',10);}});
  app.querySelectorAll('[data-listen]').forEach(b=>b.addEventListener('click',()=>{const u=new SpeechSynthesisUtterance((b as HTMLElement).dataset.listen!);u.lang='en-GB';speechSynthesis.cancel();speechSynthesis.speak(u);}));
  app.querySelector('#consentBox')?.addEventListener('change',e=>{consent=(e.target as HTMLInputElement).checked;});
  app.querySelector('#downloadData')?.addEventListener('click',()=>{const blob=new Blob([JSON.stringify(store.state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='perfect-english-my-data.json';a.click();URL.revokeObjectURL(a.href);});
  app.querySelector('#deleteData')?.addEventListener('click',()=>{Object.keys(localStorage).filter(k=>k.startsWith('pe-global:')).forEach(k=>localStorage.removeItem(k));store.lessonRepo.clear();store.set({...store.state,xp:0,completed:[],activity:[],placement:null,level:null,assignments:[],lessonProgress:{}});});
  const form=app.querySelector<HTMLFormElement>('#placementForm');
  form?.addEventListener('change',()=>{const fd=new FormData(form); answers={}; fd.forEach((v,k)=>{if(k.startsWith('q'))answers[k]=Number(v)});});
  form?.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);answers={};fd.forEach((v,k)=>{if(k.startsWith('q'))answers[k]=Number(v)});
    const miss=missingPlacement(answers); if(miss.length){missingMsg=`${messages[store.state.lang].completeAll} ${messages[store.state.lang].missing}: ${miss.map((id,i)=>placementQuestions.findIndex(q=>q.id===id)+1).join(', ')}`; render(); return;} missingMsg=''; const result=scorePlacement(answers); store.set({placement:result,level:result.estimate}); store.addXp('Placement Mini-Test',20); window.scrollTo({top:0});});

  const curLesson=openLessonId?lessons.find(l=>l.id===openLessonId):undefined;
  const saveRecord=(rec:LessonProgressRecord)=>{if(curLesson)store.set({lessonProgress:{...store.state.lessonProgress,[curLesson.id]:rec}});};
  const readLessonAnswer=()=>{if(!curLesson)return '';const rec=lessonRecord(curLesson);const i=rec.currentAttempt?.currentStep??0;const radio=app.querySelector<HTMLInputElement>('input[name="lessonAns"]:checked');const text=app.querySelector<HTMLInputElement|HTMLTextAreaElement>('#lessonText');return radio?radio.value:(text?text.value:(rec.currentAttempt?.answers[i]??''));};
  app.querySelector('#arabicHelp')?.addEventListener('change',e=>{showArabicHelp=(e.target as HTMLInputElement).checked;render();});
  app.querySelector('#lessonHint')?.addEventListener('click',()=>{if(!curLesson)return;const rec=lessonRecord(curLesson);hintShown=!hintShown;if(hintShown)saveRecord(recordHint(rec,rec.currentAttempt?.currentStep??0));else render();});
  app.querySelector('#lessonCheck')?.addEventListener('click',()=>{if(!curLesson)return;const rec=lessonRecord(curLesson);const step=rec.currentAttempt?.currentStep??0;const {record,result}=recordAnswer(curLesson,rec,step,readLessonAnswer());lessonFeedback=result?(result.correct?'✅ ':'❌ ')+result.feedback:'';saveRecord(record);});
  app.querySelector('#lessonPrev')?.addEventListener('click',()=>{if(!curLesson)return;const rec=lessonRecord(curLesson);const a=rec.currentAttempt;if(!a)return;lessonFeedback='';hintShown=false;saveRecord({...rec,currentAttempt:{...a,currentStep:Math.max(0,a.currentStep-1),answers:{...a.answers,[a.currentStep]:readLessonAnswer()}}});});
  app.querySelector('#lessonRetry')?.addEventListener('click',()=>{if(!curLesson)return;lessonFeedback='';masteryFeedback='';hintShown=false;saveRecord(retryLesson(curLesson,lessonRecord(curLesson)));});
  app.querySelector('#masteryCheckBtn')?.addEventListener('click',()=>{if(!curLesson)return;const radio=app.querySelector<HTMLInputElement>('input[name="masteryAns"]:checked');if(!radio){masteryFeedback='Answer this question first — choose an option, then check.';render();return;}const {record,result,delayed}=recordMasteryCheck(curLesson,lessonRecord(curLesson),radio.value);masteryFeedback=(result.correct?'✅ ':'❌ ')+result.feedback+(delayed?'':' (Practice only today — mastery needs the delayed review.)');saveRecord(record);});
  app.querySelector('#lessonNext')?.addEventListener('click',()=>{if(!curLesson)return;let rec=lessonRecord(curLesson);const step=rec.currentAttempt?.currentStep??0;const ans=readLessonAnswer();
    const recorded=recordAnswer(curLesson,rec,step,ans);rec=recorded.record;lessonFeedback='';hintShown=false;
    if(step>=curLesson.steps.length-1){const {record,evidence}=finishLesson(curLesson,rec);const award=evidence.complete&&!record.xpAwarded;
      saveRecord(award?{...record,xpAwarded:true}:record);
      if(evidence.complete){if(!store.state.completed.includes(curLesson.moduleId))store.set({completed:[...store.state.completed,curLesson.moduleId]});if(award)store.addXp(curLesson.title,10);}
      else{lessonFeedback=`Not complete yet: ${evidence.correct}/${evidence.total} scored steps correct. Review steps ${evidence.mistakes.map(x=>x+1).join(', ')} and try again.`;render();}}
    else{const a=rec.currentAttempt!;saveRecord({...rec,currentAttempt:{...a,currentStep:step+1}});}});
  app.querySelector('#assignBtn')?.addEventListener('click',()=>store.set({assignments:[...s.assignments,`Demo task ${s.assignments.length+1} — Speaking practice`]}));
 }
 store.subscribe(render); render();
}
