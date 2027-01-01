(function(){
const en=()=>LANG==="en",KEY="bm-timers";
const L2=(a,b)=>en()?b:a;
let T=[];try{const v=JSON.parse(localStorage.getItem(KEY)||"[]");if(Array.isArray(v))T=v.filter(x=>x&&x.id&&x.dur>0)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(T))}catch(e){}};
const now=()=>Date.now();
const left=t=>t.paused?t.left:Math.max(0,Math.ceil((t.end-now())/1000));
const fmt=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60,p=n=>String(n).padStart(2,"0");return (h?h+":":"")+p(m)+":"+p(x)};
let uid=Date.now();
function addTimer(mins,label){unlock();askNotify();mins=Math.round(mins*60)/60;if(!(mins>0))return;const d=Math.round(mins*60);T.push({id:++uid,label:label||"",dur:d,end:now()+d*1000,paused:false,left:d,done:false});save();tick();paint();chip()}
window.addTimer=addTimer;
/* pişirme modu ve tarif sayfası aynı sayaç listesini kullanır */
window.Sayac={liste:()=>T,kalan:t=>left(t),bul:l=>T.find(x=>x.label===l&&!x.ack)||T.find(x=>x.label===l),
  sil:l=>{T=T.filter(x=>x.label!==l);save();paintAlarm();chip()},
  degistir:(l,m)=>{const x=window.Sayac.bul(l);if(!x)addTimer(m,l);else if(x.done){x.done=false;x.ack=false;x.paused=false;x.end=now()+x.dur*1000;x.left=x.dur}else if(x.paused){x.end=now()+x.left*1000;x.paused=false}else{x.left=left(x);x.paused=true}save();paintAlarm();chip()}};
function ring(t){t.done=true;t.ack=false;t.rang=now();save();startAlarm();
  try{toast("⏱ "+(t.label||fmt(t.dur))+" – "+L2("süre doldu!","time's up!"))}catch(e){}notify(t)}
/* ---- alarm sistemi ---- */
let AC=null,alarmH=null,vibH=null,titleH=null,baseTitle=document.title;
function unlock(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}}
["pointerdown","keydown","touchstart"].forEach(ev=>addEventListener(ev,unlock,{passive:true}));
function ringing(){return T.filter(t=>t.done&&!t.ack)}
function sound(){unlock();if(!AC)return;try{const t0=AC.currentTime;[0,.22,.44,.66].forEach((d,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type="square";o.frequency.value=i%2?1175:880;o.connect(g);g.connect(AC.destination);
  g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(.22,t0+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.19);o.start(t0+d);o.stop(t0+d+.2)})}catch(e){}}
function startAlarm(){paintAlarm();if(alarmH)return;sound();alarmH=setInterval(sound,1600);
  try{navigator.vibrate&&navigator.vibrate([400,200,400,200,400])}catch(e){}vibH=setInterval(()=>{try{navigator.vibrate&&navigator.vibrate([400,200,400,200,400])}catch(e){}},3000);
  let f=0;titleH=setInterval(()=>{document.title=(f++%2?"⏰ ":"🔔 ")+L2("Süre doldu!","Time's up!")},800)}
function stopAlarm(){clearInterval(alarmH);clearInterval(vibH);clearInterval(titleH);alarmH=vibH=titleH=null;document.title=baseTitle;try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}}
function paintAlarm(){const d=$("tmAlarm"),r=ringing();if(!r.length){d.hidden=true;stopAlarm();return}
  d.hidden=false;d.innerHTML=`<div class="bell">⏰</div><h2>${L2("Süre doldu!","Time's up!")}</h2><div class="lst">${r.map(t=>esc(t.label||fmt(t.dur))).join("<br>")}</div>
  <div class="row"><button class="p" id="alStop">${L2("Alarmı durdur","Stop alarm")}</button><button id="al1">+1 ${L2("dk","min")}</button><button id="al5">+5 ${L2("dk","min")}</button></div>`;
  $("alStop").onclick=()=>{r.forEach(t=>t.ack=true);save();paintAlarm();chip();if(!$("tmSheet").hidden)paint()};
  const more=m=>()=>{r.forEach(t=>{t.done=false;t.ack=false;t.paused=false;t.dur=m*60;t.end=now()+m*60000;t.left=m*60});save();paintAlarm();chip();if(!$("tmSheet").hidden)paint();loop()};
  $("al1").onclick=more(1);$("al5").onclick=more(5)}
function notify(t){try{if(!("Notification" in window)||Notification.permission!=="granted")return;
  const o={body:(t.label||fmt(t.dur)),icon:"icons/icon-192.png",tag:"tm"+t.id,requireInteraction:true,vibrate:[300,150,300,150,300]},ti="⏰ "+L2("Süre doldu!","Time's up!");
  if(navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(r=>r.showNotification(ti,o)).catch(()=>{try{new Notification(ti,o)}catch(e){}});else new Notification(ti,o)}catch(e){}}
function askNotify(){try{if("Notification" in window&&Notification.permission==="default")Notification.requestPermission()}catch(e){}}
let wl=null;async function wake(){try{if(!("wakeLock" in navigator))return;const run=T.some(t=>!t.done&&!t.paused)||$("cook").classList.contains("open");if(run&&!wl){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}else if(!run&&wl){await wl.release();wl=null}}catch(e){}}
function tick(){let ch=false;T.forEach(t=>{if(!t.done&&!t.paused&&left(t)<=0){ring(t);ch=true}});return ch}
let h=null;
function loop(){if(h)return;h=setInterval(()=>{const ch=tick();chip();if(!$("tmSheet").hidden){if(ch)paint();else paintLive()}if(!T.length){clearInterval(h);h=null}},1000)}
function chip(){const c=$("tmChip");if(!T.length){c.hidden=true;c.classList.remove("ring");return}
  c.hidden=false;const dn=ringing().length,run=T.filter(t=>!t.done);
  c.classList.toggle("ring",dn>0);
  if(dn)c.textContent="⏱ "+L2("Süre doldu!","Time's up!")+(dn>1?" ×"+dn:"");
  else if(run.length){const m=run.reduce((a,b)=>left(a)<=left(b)?a:b);c.textContent="⏱ "+fmt(left(m))+(run.length>1?" +"+(run.length-1):"")}else c.textContent="⏱ "+L2("Zamanlayıcılar","Timers");
  loop();wake()}
$("tmChip").onclick=openTm;
function paintLive(){T.forEach(t=>{const c=document.querySelector(`[data-clock="${t.id}"]`);if(c)c.textContent=t.done?L2("Bitti!","Done!"):fmt(left(t));
  const b=document.querySelector(`[data-bar="${t.id}"]`);if(b)b.style.width=(t.done?100:(100-left(t)/t.dur*100))+"%"})}
function paint(){
  $("tmTitle").textContent="⏱ "+L2("Zamanlayıcılar","Timers");
  const q=[1,5,10,15,20,30,45,60];
  $("tmBody").innerHTML=`<div class="tm-add">${q.map(m=>`<button type="button" data-m="${m}">+ ${m} ${L2("dk","min")}</button>`).join("")}</div>
  <div class="tm-cus"><input id="tmMin" type="number" inputmode="decimal" min="0.1" step="any" placeholder="${L2("dk","min")}"><input id="tmLbl" maxlength="40" placeholder="${L2("Ne için? (ör. makarna)","What for? (e.g. pasta)")}"><button type="button" id="tmGo">${L2("Ekle","Add")}</button></div>
  <div id="tmList">${T.length?T.map(t=>`<div class="tm-i${t.done?" done":""}"><div class="tm-top"><span class="tm-lbl">${esc(t.label||L2("Zamanlayıcı","Timer"))}</span><span class="tm-clock" data-clock="${t.id}"></span></div><div class="tm-bar"><i data-bar="${t.id}"></i></div>
   <div class="tm-act">${t.done?`<button data-a="again" data-id="${t.id}">${L2("Tekrar","Restart")}</button>`:`<button data-a="pp" data-id="${t.id}">${t.paused?L2("Devam","Resume"):L2("Durakla","Pause")}</button><button data-a="plus" data-id="${t.id}">+1 ${L2("dk","min")}</button>`}<button data-a="del" data-id="${t.id}">${t.done?L2("Kapat","Dismiss"):L2("Sil","Delete")}</button></div></div>`).join(""):`<p class="tm-empty">${L2("Çalışan zamanlayıcı yok. Yukarıdan bir süre seç.","No timers yet. Pick a time above.")}</p>`}</div>`;
  $("tmBody").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>addTimer(+b.dataset.m));
  $("tmGo").onclick=()=>{const m=parseFloat($("tmMin").value.replace(",","."));if(!(m>0)){$("tmMin").focus();return}addTimer(m,$("tmLbl").value.trim())};
  $("tmBody").querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const t=T.find(x=>x.id==b.dataset.id);if(!t)return;const a=b.dataset.a;
    if(a==="del")T=T.filter(x=>x!==t);
    else if(a==="pp"){if(t.paused){t.end=now()+t.left*1000;t.paused=false}else{t.left=left(t);t.paused=true}}
    else if(a==="plus"){if(t.paused){t.left+=60}else t.end+=60000;t.dur+=60}
    else if(a==="again"){t.done=false;t.ack=false;t.paused=false;t.end=now()+t.dur*1000;t.left=t.dur}
    save();paintAlarm();paint();chip()});
  paintLive()}
function openTm(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();T.filter(t=>t.done).length;paint();$("tmSheet").hidden=false;$("tmScrim").hidden=false}
function closeTm(){$("tmSheet").hidden=true;$("tmScrim").hidden=true}
$("tmClose").onclick=closeTm;$("tmScrim").onclick=closeTm;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("tmSheet").hidden)closeTm()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){wake();const ch=tick();chip();if(!$("tmSheet").hidden){if(ch)paint();else paintLive()}}});
/* pişirme modundan ekle */
const _rc=renderCook;renderCook=function(){_rc.apply(this,arguments);try{
  const tr=document.querySelector("#cookMain .timer");if(!tr)return;const r=RECIPES.find(x=>x.key===state.open);const mins=stepMinutes(L(r,"steps")[state.step]);if(!mins)return;
  const b=document.createElement("button");b.type="button";b.className="link-btn";b.id="tmAdd";b.textContent="⏱ "+L2("Ayrı zamanlayıcı ekle","Add as separate timer");
  {const ad=L(r,"title")+" · "+L2("Adım","Step")+" "+(state.step+1),ana=$("tBtn"),rs=$("tReset"),ck=$("clock"),bul=()=>T.find(x=>x.label===ad&&!x.ack);
    /* tek sayaç sistemi: başka adıma geçince de, pişirme modu kapanınca da çalışmaya devam eder */
    const ciz=()=>{const x=bul();if(!document.contains(ck))return;ck.textContent=fmt(x?(x.done?0:left(x)):mins*60);ana.lastChild.textContent=!x?t("timerStart"):x.done?t("restart"):x.paused?t("resume"):t("pause");rs.hidden=!x;requestAnimationFrame(()=>setTimeout(ciz,250))};
    ana.onclick=()=>{const x=bul();if(!x){addTimer(mins,ad,true)}else if(x.done){x.done=false;x.ack=false;x.paused=false;x.end=now()+x.dur*1000;save();chip()}else if(x.paused){x.end=now()+x.left*1000;x.paused=false;save();chip()}else{x.left=left(x);x.paused=true;save();chip()}ciz()};
    rs.onclick=()=>{const x=bul();if(x){T=T.filter(y=>y!==x);save();chip()}ciz()};ciz();return}
  b.onclick=()=>{addTimer(mins,L(r,"title")+" · "+L2("Adım","Step")+" "+(state.step+1));try{toast("⏱ "+L2("Eklendi – başka adıma geçsen de çalışır","Added – keeps running if you change step"))}catch(e){}};tr.appendChild(b)}catch(e){console.error(e)}};
/* menü */
const ml=document.querySelector("#msSheet .ms-list");
if(ml){const b=document.createElement("button");b.className="ms-row";b.id="msTm";b.innerHTML='<span>⏱</span><b></b><em>›</em>';b.onclick=openTm;ml.insertBefore(b,ml.firstChild)}
const lab=()=>{const b=$("msTm");if(b)b.querySelector("b").textContent=L2("Zamanlayıcılar","Timers")};
const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments);lab();chip();if(!$("tmSheet").hidden)paint();return r};
lab();tick();chip();if(ringing().length)paintAlarm();
})();
