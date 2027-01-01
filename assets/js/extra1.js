(function(){
  const tr=()=>{try{return LANG==="tr"}catch(e){return document.documentElement.lang==="tr"}};
  const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  if("serviceWorker" in navigator&&location.protocol!=="file:"){
    addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(reg=>{
      document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")reg.update().catch(()=>{})});
    }).catch(()=>{}));
    /* yeni sürüm yüklenince sayfayı bir kez yenile (form doldururken değil) */
    if(navigator.serviceWorker.controller){let yenilendi=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{
      if(yenilendi)return;const a=document.activeElement,yaziyor=a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||document.querySelector("#tpModal:not([hidden])");
      if(yaziyor){try{toast(LANG==="en"?"A new version is ready, it will load next time":"Yeni sürüm hazır, bir sonraki açılışta yüklenecek")}catch(e){}return}
      yenilendi=true;location.reload()})}
  }
  /* çevrimdışı şeridi */
  let off=null;
  function net(){
    const o=!navigator.onLine;
    if(o&&!off){off=document.createElement("div");off.className="pwa-off";off.textContent=tr()?"Çevrimdışısın – kayıtlı tarifler açılır":"You're offline – saved recipes still open";document.body.appendChild(off)}
    if(!o&&off){off.remove();off=null}
  }
  addEventListener("online",net);addEventListener("offline",net);net();
  /* kurulum önerisi */
  let dp=null,pill=null;
  const dismissed=()=>{try{return Date.now()-(+localStorage.getItem("pwa-dismiss")||0)<7*864e5}catch(e){return false}};
  function show(msg,btn,fn){
    if(pill||standalone||dismissed())return;
    pill=document.createElement("div");pill.className="pwa-pill";
    pill.innerHTML=`<span>📲 ${msg}</span>${btn?`<button type="button">${btn}</button>`:""}<button type="button" class="x" aria-label="×">✕</button>`;
    const bs=pill.querySelectorAll("button");
    if(btn)bs[0].onclick=()=>{fn&&fn();hide()};
    bs[bs.length-1].onclick=()=>{try{localStorage.setItem("pwa-dismiss",Date.now())}catch(e){}hide()};
    document.body.appendChild(pill);
  }
  function hide(){if(pill){pill.remove();pill=null}}
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;
    setTimeout(()=>show(tr()?"Uygulama olarak yükle, internetsiz de kullan":"Install the app – works offline",tr()?"Yükle":"Install",()=>{dp.prompt();dp=null}),6000)});
  addEventListener("appinstalled",()=>{hide();dp=null});
  /* iOS Safari: elle ekleme ipucu */
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
  if(ios&&!standalone)setTimeout(()=>show(tr()?"Paylaş ⎙ → “Ana Ekrana Ekle” ile uygulama gibi kur":"Tap Share ⎙ → “Add to Home Screen” to install",null),8000);
  /* manifest kısayolu */
  try{if(new URLSearchParams(location.search).get("open")==="pantry")addEventListener("load",()=>setTimeout(()=>{const b=document.getElementById("pantryBtn");b&&b.click()},1200))}catch(e){}
})();
