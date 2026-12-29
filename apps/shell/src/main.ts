import './tokens.css';
import {Store} from './core/state.ts';
import {installGlobalErrorHandler} from './core/errors.ts';
const store=new Store(); const app=document.querySelector<HTMLDivElement>('#app')!;
const t={ar:{title:'Perfect English Global',tag:'تعلّم · تدرّب · تحسّن · حقّق',home:'الرئيسية',learn:'التعلم',assess:'التقييم',progress:'تقدمي',welcome:'مرحبًا بك في منصة Perfect English العالمية',sub:'نسخة Sprint 1: هيكل تطبيق يعمل محليًا، بلا فقدان لأي محتوى من التطبيق الحالي.',start:'ابدأ التعلم',xp:'نقاط الخبرة',streak:'أيام متتالية',lang:'English',note:'كل نتيجة آلية تقدير تدريبي حتى المعايرة البشرية.'},
en:{title:'Perfect English Global',tag:'Learn · Practice · Improve · Achieve',home:'Home',learn:'Learn',assess:'Assess',progress:'Progress',welcome:'Welcome to Perfect English Global',sub:'Sprint 1 shell running locally; no content from the current app is lost.',start:'Start learning',xp:'XP',streak:'Day streak',lang:'العربية',note:'Every automated result is a training estimate until human calibration.'}};
let errorMsg='';
installGlobalErrorHandler(m=>{errorMsg=m;render();});
function render(){
 const s=store.state, L=t[s.lang];
 document.documentElement.lang=s.lang; document.documentElement.dir=s.lang==='ar'?'rtl':'ltr';
 const routes=['home','learn','assess','progress'] as const;
 app.innerHTML=`<header><div class="logo" aria-hidden="true">PE</div><div><h1>${L.title}</h1><p>${L.tag}</p></div><span style="flex:1"></span><button class="btn gold" id="langBtn">${L.lang}</button></header>
 <nav aria-label="Main">${routes.map(r=>`<button data-route="${r}" aria-current="${s.route===r?'page':'false'}">${L[r]}</button>`).join('')}</nav>
 <main>${errorMsg?`<div class="error" role="alert">${errorMsg}</div>`:''}
 <section class="card"><span class="pill">Sprint 1 · Web/PWA · Mobile-first</span><h2>${L.welcome}</h2><p>${L.sub}</p><button class="btn" id="startBtn">${L.start}</button></section>
 <section class="grid"><div class="card"><h3>${L.xp}</h3><strong>${s.xp}</strong></div><div class="card"><h3>${L.streak}</h3><strong>${s.streak}</strong></div><div class="card"><h3>CEFR A1–C2</h3><p>${L.note}</p></div></section>
 </main><footer>Prepared by Mr. Amr Azzam · AI in Education Academy</footer>`;
 app.querySelector('#langBtn')!.addEventListener('click',()=>store.set({lang:s.lang==='ar'?'en':'ar'}));
 app.querySelector('#startBtn')!.addEventListener('click',()=>store.set({route:'learn',xp:s.xp+10}));
 app.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>store.set({route:(b as HTMLElement).dataset.route as typeof s.route})));
}
store.subscribe(render); render();
