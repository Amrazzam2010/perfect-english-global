import {Store,type Route} from '../core/state.ts';
import {installGlobalErrorHandler} from '../core/errors.ts';
import {messages} from '../i18n/messages.ts';
import {cefrPath} from '../data/cefr.ts';
import {learningModules} from '../data/modules.ts';
import {placementQuestions,scorePlacement} from '../data/placement.ts';

const esc=(s:string)=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]!));
export function mountApp(app:HTMLDivElement){
 const store=new Store(); let errorMsg='';
 let answers:Record<string,number>={};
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
  return `<section class="card"><h2>🧭 ${L.modules}</h2><div class="grid">${learningModules.map(m=>`<article class="module"><div class="mod-icon" aria-hidden="true">${m.icon}</div><h3>${m.title}</h3><p>${m.outcome}</p><p><span class="pill">${m.levels}</span> <span class="pill gold-pill">${m.lessons} ${L.lessons}</span></p><button class="btn ${s.completed.includes(m.id)?'done-btn':''}" data-module="${m.id}" aria-pressed="${s.completed.includes(m.id)}">${s.completed.includes(m.id)?'✅ '+L.done:L.markDone}</button></article>`).join('')}</div></section>`;
 }
 function learn(){
  const s=store.state,L=messages[s.lang];
  return `<section class="card"><h2>🪜 ${L.cefr}</h2><div class="path">${cefrPath.map(c=>`<article class="level ${s.level===c.level?'current':''}"><strong>${c.level}</strong><h3>${c.name}</h3><p>${c.canDo}</p><ul>${c.outcomes.map(o=>`<li>${o}</li>`).join('')}</ul>${s.level===c.level?`<span class="pill">${L.level}</span>`:''}</article>`).join('')}</div></section>${modulesGrid()}`;
 }
 function assess(){
  const s=store.state,L=messages[s.lang];
  const report=s.placement?`<section class="card report"><h2>📊 ${L.report}</h2><p class="big">${s.placement.estimate} <small>· ${L.score} ${s.placement.score}/${s.placement.total}</small></p>${bars(s.placement.bySkill)}<p class="note">⚠️ ${L.placementSub}</p><button class="btn" data-go="learn">${L.goLearn}</button></section>`:'';
  return `${report}<section class="card"><h2>🎯 ${L.placement}</h2><p>${L.placementSub}</p>
  <form id="placementForm">${placementQuestions.map((q,i)=>`<fieldset><legend><span class="pill">${q.level}</span> ${i+1}. ${esc(q.prompt)}</legend>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="${q.id}" value="${j}" ${answers[q.id]===j?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}
  <button class="btn gold" type="submit">${L.submit}</button></form>
  ${s.placement?`<details class="card inner"><summary>${L.review}</summary>${placementQuestions.map(q=>`<p><b>${q.level}</b> ${esc(q.prompt)}<br>✅ ${L.correct}: ${esc(q.options[q.answer])} · ${esc(q.explanation)}</p>`).join('')}</details>`:''}
  </section>`;
 }
 function progress(){
  const s=store.state,L=messages[s.lang];
  return `<section class="card"><h2>📈 ${L.progressTitle}</h2><p class="note">🔒 ${L.localNote}</p>
  <div class="grid stats"><div><h3>${L.level}</h3><strong class="big">${s.level??'—'}</strong></div><div><h3>${L.xp}</h3><strong class="big">${s.xp}</strong></div><div><h3>${L.completedModules}</h3><strong class="big">${s.completed.length}/${learningModules.length}</strong></div></div>
  ${s.placement?bars(s.placement.bySkill):`<p>${L.unmeasured}</p><button class="btn" data-go="assess">${L.goPlacement}</button>`}</section>
  <section class="card"><h2>🕘 ${L.activity}</h2>${s.activity.length?`<ul class="activity">${s.activity.map(a=>`<li><span>${esc(a.label)}</span><b>+${a.xp} XP</b><time>${new Date(a.date).toLocaleDateString(s.lang==='ar'?'ar-EG':'en-GB')}</time></li>`).join('')}</ul>`:`<p>${L.noActivity}</p>`}</section>`;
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
  app.querySelectorAll('[data-module]').forEach(b=>b.addEventListener('click',()=>{
    const id=(b as HTMLElement).dataset.module!;
    if(s.completed.includes(id)) store.set({completed:s.completed.filter(x=>x!==id)});
    else {store.set({completed:[...s.completed,id]}); store.addXp(learningModules.find(m=>m.id===id)!.title,10);}
  }));
  const form=app.querySelector<HTMLFormElement>('#placementForm');
  form?.addEventListener('change',()=>{const fd=new FormData(form); answers={}; fd.forEach((v,k)=>answers[k]=Number(v));});
  form?.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);answers={};fd.forEach((v,k)=>answers[k]=Number(v));
    const result=scorePlacement(answers); store.set({placement:result,level:result.estimate}); store.addXp('Placement Mini-Test',20); window.scrollTo({top:0});});
  app.querySelector('#assignBtn')?.addEventListener('click',()=>store.set({assignments:[...s.assignments,`Demo task ${s.assignments.length+1} — Speaking practice`]}));
 }
 store.subscribe(render); render();
}
