import {Store,type Route} from '../core/state.ts';
import {installGlobalErrorHandler} from '../core/errors.ts';
import {messages} from '../i18n/messages.ts';
import {cefrPath} from '../data/cefr.ts';
import {learningModules,countDefinitions,coverageGaps} from '../data/modules.ts';
import {placementQuestions,scorePlacement,missingPlacement,productiveTasks} from '../data/placement.ts';

const esc=(s:string)=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]!));
export function mountApp(app:HTMLDivElement){
 const store=new Store(); let errorMsg='';
 let answers:Record<string,number>={}; let openModule:string|null=null; let practiceChoice:number|null=null; let practiceChecked=false; let reviewDone=false; let missingMsg=''; let consent=false;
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
 function modulesGrid(){
  const s=store.state,L=messages[s.lang];
  if(openModule){const m=learningModules.find(x=>x.id===openModule)!;const done=s.completed.includes(m.id);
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
  app.querySelectorAll('[data-open-module]').forEach(b=>b.addEventListener('click',()=>{openModule=(b as HTMLElement).dataset.openModule!;practiceChoice=null;practiceChecked=false;reviewDone=false;render();window.scrollTo({top:0});}));
  app.querySelector('#backModules')?.addEventListener('click',()=>{openModule=null;render();});
  app.querySelectorAll('input[name="practice"]').forEach(r=>r.addEventListener('change',()=>{practiceChoice=Number((r as HTMLInputElement).value);practiceChecked=false;render();}));
  app.querySelector('#checkPractice')?.addEventListener('click',()=>{practiceChecked=true;render();});
  app.querySelector('#reviewDone')?.addEventListener('change',e=>{reviewDone=(e.target as HTMLInputElement).checked;render();});
  app.querySelector('#completeLesson')?.addEventListener('click',()=>{const m=learningModules.find(x=>x.id===openModule)!;if(!store.state.completed.includes(m.id)){store.set({completed:[...store.state.completed,m.id]});store.addXp(m.title+' lesson',10);}});
  app.querySelectorAll('[data-listen]').forEach(b=>b.addEventListener('click',()=>{const u=new SpeechSynthesisUtterance((b as HTMLElement).dataset.listen!);u.lang='en-GB';speechSynthesis.cancel();speechSynthesis.speak(u);}));
  app.querySelector('#consentBox')?.addEventListener('change',e=>{consent=(e.target as HTMLInputElement).checked;});
  app.querySelector('#downloadData')?.addEventListener('click',()=>{const blob=new Blob([JSON.stringify(store.state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='perfect-english-my-data.json';a.click();URL.revokeObjectURL(a.href);});
  app.querySelector('#deleteData')?.addEventListener('click',()=>{Object.keys(localStorage).filter(k=>k.startsWith('pe-global:')).forEach(k=>localStorage.removeItem(k));store.set({...store.state,xp:0,completed:[],activity:[],placement:null,level:null,assignments:[]});});
  const form=app.querySelector<HTMLFormElement>('#placementForm');
  form?.addEventListener('change',()=>{const fd=new FormData(form); answers={}; fd.forEach((v,k)=>{if(k.startsWith('q'))answers[k]=Number(v)});});
  form?.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);answers={};fd.forEach((v,k)=>{if(k.startsWith('q'))answers[k]=Number(v)});
    const miss=missingPlacement(answers); if(miss.length){missingMsg=`${messages[store.state.lang].completeAll} ${messages[store.state.lang].missing}: ${miss.map((id,i)=>placementQuestions.findIndex(q=>q.id===id)+1).join(', ')}`; render(); return;} missingMsg=''; const result=scorePlacement(answers); store.set({placement:result,level:result.estimate}); store.addXp('Placement Mini-Test',20); window.scrollTo({top:0});});
  app.querySelector('#assignBtn')?.addEventListener('click',()=>store.set({assignments:[...s.assignments,`Demo task ${s.assignments.length+1} — Speaking practice`]}));
 }
 store.subscribe(render); render();
}
