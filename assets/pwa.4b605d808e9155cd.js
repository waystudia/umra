// Loaded only in the HTTPS edition. The single-file build has no service worker.
(()=>{
 const slot=document.getElementById('pwaSlot');
 const base=new URL('./',location.href),worker=new URL('sw.js',base).href;
 let button,meter,installer,registration,connecting,waitTimer;
 const standalone=matchMedia('(display-mode: standalone)');
 const installed=()=>standalone.matches||navigator.standalone===true;
 const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const android=/Android/.test(navigator.userAgent);
 const api=window.umraPwa={state:{phase:'starting',done:0,total:0,modelReady:false},retry:connect};
 function state(value){
  api.state={...api.state,...value};
  const {phase,loadedBytes,totalBytes}=api.state;
  if(slot){
   const fraction=totalBytes?Math.min(99,Math.floor(100*loadedBytes/totalBytes)):0;
   const labels={starting:'Подготовка…',loading:'Загрузка '+fraction+'%',ready:'✓ Загружено',error:'↻ Повторить',unsupported:'Только онлайн'};
   const tips={starting:'Подготовка к загрузке',loading:'Загрузка модели и звука в фоне',ready:'Модель и звук сохранены для работы без сети',error:'Не всё удалось сохранить. Проверьте интернет и свободное место, затем повторите.',unsupported:'В этом браузере фоновое сохранение недоступно'};
   slot.dataset.phase=phase;
   meter.disabled=phase!=='error';meter.textContent=labels[phase];meter.title=tips[phase];
   meter.setAttribute('aria-label',tips[phase]+' · '+labels[phase]);
   meter.style.setProperty('--pwa-percent',(phase==='ready'?100:fraction)+'%')
  }
  window.dispatchEvent(new CustomEvent('umra:pwa',{detail:api.state}))
 }
 // Register before the simulator's keyboard shortcuts so dismissing the
 // install sheet does not also open the itinerary or move the character.
 window.addEventListener('keydown',event=>{
  if(document.getElementById('pwaHelp')?.open)event.stopImmediatePropagation()
 },true);
 function instructions(){
  const panel=document.createElement('dialog');
  panel.id='pwaHelp';panel.setAttribute('aria-labelledby','pwaHeading');
  panel.innerHTML='<h2 id="pwaHeading">На главный экран</h2><p></p><button type="button">Понятно</button>';
  const steps=iOS?'Откройте эту страницу в Safari. Нажмите «Поделиться» и выберите «На экран „Домой“». Если есть переключатель «Открывать как веб-приложение», включите его и нажмите «Добавить».':
   android?'Откройте эту страницу в Chrome. В меню ⋮ выберите «Добавить на главный экран», затем «Установить» или «Создать ярлык».':
   'Откройте меню браузера и выберите установку приложения, если она доступна. На iPhone откройте эту ссылку в Safari и выберите «Поделиться» → «На экран „Домой“».';
  panel.querySelector('p').textContent=steps;
  panel.querySelector('button').onclick=()=>panel.close();
  panel.onclose=()=>{panel.remove();button.focus()};
  panel.onclick=e=>{if(e.target===panel)panel.close()};
  document.body.appendChild(panel);panel.showModal()
 }
 function syncInstall(){
  if(button)button.hidden=installed()
 }
 async function install(){
  if(!installer)return instructions();
  const prompt=installer;installer=null;
  try{await prompt.prompt();await prompt.userChoice}catch{instructions()}
 }
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;syncInstall()});
 window.addEventListener('appinstalled',()=>{installer=null;if(button)button.hidden=true});
 standalone.addEventListener('change',syncInstall);
 if(slot){
  slot.innerHTML='<button id="pwaInstall" type="button" aria-label="Добавить на главный экран"><svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7v10m-5-5h10"/></svg>На экран</button><button type="button" id="pwaProgress" disabled></button>';
  button=slot.querySelector('#pwaInstall');meter=slot.querySelector('#pwaProgress');
  button.onclick=install;meter.onclick=connect;syncInstall();state({phase:'starting'})
 }
 const sw=navigator.serviceWorker;
 function control(){
  const active=sw?.controller;
  return active?.scriptURL===worker?active:null
 }
 function requestCache(){
  if(!control())return;
  state({phase:'loading'});
  control().postMessage({type:'UMRA_CACHE'})
 }
 async function connect(){
  if(connecting)return connecting;
  if(!sw||!isSecureContext){
   state({phase:'unsupported'});return
  }
  state({phase:'starting'});
  connecting=(async()=>{
   // A previous offline visit may already have a working controller.
   if(control()){requestCache();return}
   registration=await sw.register(worker,{scope:base.href,updateViaCache:'none'});
   if(registration.scope!==base.href)throw Error('Wrong app scope');
   if(control()){requestCache();return}
   await new Promise((resolve,reject)=>{
    const pending=registration.installing;
    function release(){
     clearTimeout(waitTimer);
     sw.removeEventListener('controllerchange',ready);
     pending?.removeEventListener('statechange',failed)
    }
    function ready(){if(control()){release();resolve()}}
    function failed(){if(pending.state==='redundant'){release();reject(Error('Install failed'))}}
    sw.addEventListener('controllerchange',ready);
    pending?.addEventListener('statechange',failed);
    waitTimer=setTimeout(()=>{release();reject(Error('Install timed out'))},45000);
    ready()
   });
   requestCache()
  })().catch(()=>state({phase:'error'})).finally(()=>{connecting=null});
  return connecting
 }
 if(sw){
  // A direct link can already be displaying the new bundle while the
  // previous service worker is serving the old home page in this scope.
  async function checkUpdate(){
   const reg=await sw.getRegistration(base.href);
   if(reg?.scope!==base.href)return;
   if(!reg.waiting&&!reg.installing)await reg.update();
   const pending=reg.waiting||reg.installing;
   if(!pending)return;
   let queued=false;
   function offer(){
    if(queued||pending.state!=='installed')return;
    queued=true;
    // Let navigation and the former controller's cache messages drain.
    // Asking for activation in the install event can stall the next visit.
    const apply=()=>setTimeout(()=>{
     const bundle=document.querySelector('script[src*="assets/journey."]')?.src;
     if(bundle&&reg.waiting===pending)pending.postMessage({type:'UMRA_APPLY',bundle})
    },1000);
    if(document.readyState==='complete')apply();
    else window.addEventListener('load',apply,{once:true})
   }
   pending.addEventListener('statechange',offer);offer()
  }
  sw.addEventListener('controllerchange',()=>{if(control())requestCache()});
  sw.addEventListener('message',e=>{
   if(e.source?.scriptURL===worker&&e.data?.type==='UMRA_STATUS')state(e.data.state)
  });
  window.addEventListener('online',()=>{if(api.state.phase==='error')connect()});
  window.addEventListener('pageshow',e=>{if(e.persisted)connect()});
  if(control()&&navigator.onLine)checkUpdate().catch(()=>{})
 }
 api.ready=connect()
})();
