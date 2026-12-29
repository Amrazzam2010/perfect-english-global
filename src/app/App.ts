import {Store} from '../core/state.ts';
import {installGlobalErrorHandler} from '../core/errors.ts';
import {messages} from '../i18n/messages.ts';
export function mountApp(app:HTMLDivElement){
 const store=new Store(); let errorMsg='';
 installGlobalErrorHandler(m=>{errorMsg=m;render();});
 function render(){
  const s=store.state, L=messages[s.lang];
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
}
