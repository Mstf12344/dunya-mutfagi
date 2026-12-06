(function(){
const en=()=>LANG==="en";
const T=k=>({
 moodH:en()?"What are you in the mood for?":"Bugün canın ne istiyor?",moodP:en()?"Pick a mood, we’ll pick dishes.":"Bir ruh hali seç, yemekleri biz seçelim.",
 more:en()?"Show other picks":"Başka öner",pass:en()?"Kitchen passport":"Mutfak pasaportu",
 passIntro:(n,t)=>en()?`You’ve cooked dishes from <b>${n}</b> of ${t} cuisines.`:`${t} mutfaktan <b>${n}</b> tanesinde yemek pişirdin.`,
 next:(n)=>en()?`${n} more cuisine(s) to the next stamp milestone.`:`Sıradaki hedefe ${n} mutfak kaldı.`,
 login:en()?"Sign in and tap “I cooked this” on recipes to collect stamps.":"Giriş yap ve tariflerde “Pişirdim” butonuna basarak damga topla.",
 none:en()?"No dishes match, try another mood.":"Uygun yemek bulunamadı, başka bir ruh hali dene.",
 times:n=>en()?`${n}×`:`${n}×`})[k];
/* ---------- ruh hali ---------- */
const MOODS=[
 ["tired","😴",en=>en?"Tired":"Yorgunum"],["guests","🎉",en=>en?"Guests coming":"Misafir geliyor"],["quick","⚡",en=>en?"Quick":"Hızlı olsun"],
 ["sick","🤒",en=>en?"Under the weather":"Hastayım"],["sweet","🍰",en=>en?"Sweet tooth":"Tatlı canı"],["light","🥗",en=>en?"Light & veg":"Hafif"],["adv","🧭",en=>en?"Surprise me":"Şaşırt beni"]];
const SOUP=/corba|çorba|soup|broth|tom yum|gazpacho|dal\b|stew|pho\b|ramen/i,SWEET=/dessert|tatl|cake|pudding|cookie|pie\b|brownie|tiramisu|baklava|ice cream|sweet|biscuit|candy|cheesecake|muffin|waffle|pancake/i;
const pool=()=>RECIPES.filter(r=>{const u=thumbUrl(r);return u&&!(r.wb&&r.wb.drawn)&&!isDrink(r)});
const txt=r=>(r.title+" "+((r.en&&r.en.title)||"")+" "+(r.wbCourse||"")+" "+(r.desc||""));
const DRINK=/\btea\b|coffee|kahve|\bçay\b|\bcay\b|lemonade|ayran|juice|smoothie|salep|sahlep|cocktail|\bdrink/i,NOSW=/rice cake|tteok|cakes? soup/i;
const isDrink=r=>r.wbCourse==="Beverage"||DRINK.test(r.title+" "+((r.en&&r.en.title)||""));
const isSweet=r=>!isDrink(r)&&!NOSW.test(txt(r))&&(r.wbCourse==="Dessert"||SWEET.test(txt(r)));
const FILT={
 tired:r=>r.mins&&r.mins<=30&&r.level==="Kolay"&&!isSweet(r),
 guests:r=>(r.legend||(r.mins>=40&&r.mins<=150))&&!isSweet(r),
 quick:r=>r.mins&&r.mins<=20&&!isSweet(r),
 sick:r=>SOUP.test(txt(r))&&!isSweet(r),
 sweet:r=>isSweet(r),
 light:r=>r.diet&&r.diet.d&&r.diet.d.includes("veg")&&!isSweet(r)&&!/fritter|fried|pizza|cheese|cream/i.test(txt(r))&&(r.mins||99)<=45,
 adv:r=>r.country&&r.country.id!=="tr"&&!isSweet(r)&&!r.wb}
;let mood=null,seed=0;
function shuffle(a,sd){const x=a.slice();let h=sd*2654435761>>>0;const rnd=()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296};for(let i=x.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function picks(){let c=pool().filter(FILT[mood]);const loc=c.filter(r=>r.src!=="wb");if(loc.length>=3)c=loc.concat(c.filter(r=>r.src==="wb").slice(0,3));
  const d=new Date();return shuffle(c,seed+d.getDate()*7+mood.length).slice(0,3)}
function paintMood(){
  const el=document.getElementById("moodBox");if(!el)return;el.hidden=false;
  el.innerHTML=`<h3>${esc(T("moodH"))}</h3><p>${esc(T("moodP"))}</p><div class="mood-chips">${MOODS.map(([id,em,l])=>`<button type="button" data-m="${id}" aria-pressed="${mood===id}">${em} ${esc(l(en()))}</button>`).join("")}</div><div class="mood-res" id="moodRes"></div>`;
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mood=mood===b.dataset.m?null:b.dataset.m;seed=0;paintMood()});
  const res=$("moodRes");if(!mood){res.remove();return}
  const p=picks();
  if(!p.length){res.outerHTML=`<p style="color:var(--muted)">${esc(T("none"))}</p>`;return}
  res.innerHTML=p.map(r=>`<button type="button" class="m" data-k="${esc(r.key)}"><span class="im"><img src="${thumbUrl(r)}" alt="" loading="lazy" decoding="async"></span><span class="tx">${esc(L(r,"title"))}<small>${esc(CN(r.country))} · ${esc(L(r,"time"))}</small></span></button>`).join("");
  res.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>openSheet(b.dataset.k));
  const m=document.createElement("button");m.type="button";m.className="mood-more";m.textContent=T("more");m.onclick=()=>{seed++;paintMood()};el.appendChild(m)}

/* ---------- pasaport ---------- */
const STEPS=[1,5,10,25,50,100];
function cookedMap(){const d=getDone(),m={};Object.keys(d).forEach(k=>{const r=RECIPES.find(x=>x.key===k);if(r&&d[k].length){const id=r.country.id;m[id]=(m[id]||0)+d[k].length}});return m}
function paintPass(){
  const body=$("passBody");$("passTitle").textContent="🛂 "+T("pass");
  const cs=DATA.filter(c=>RECIPES.some(r=>r.country===c)),m=cookedMap(),n=cs.filter(c=>m[c.id]).length,tot=cs.length;
  const nx=STEPS.find(x=>x>n),pct=Math.round(n/tot*100);
  body.innerHTML=`<div class="pass-top"><div class="pass-ring" style="background:conic-gradient(var(--accent,#B7351C) ${pct*3.6}deg,var(--line) 0)"><span style="display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--surface)">${n}</span></div><p>${T("passIntro")(n,tot)}<br>${nx?esc(T("next")(nx-n)):""}${PROFILE?"":`<br><b>${esc(T("login"))}</b>`}</p></div>`+
   `<div class="pass-grid">${cs.slice().sort((a,b)=>(m[b.id]||0)-(m[a.id]||0)||CN(a).localeCompare(CN(b),en()?"en":"tr")).map(c=>`<button type="button" class="pass-st${m[c.id]?" on":""}" data-c="${esc(c.id)}"><span class="f">${FL(c)}</span>${esc(CN(c))}${m[c.id]?`<i>${esc(T("times")(m[c.id]))}</i>`:""}</button>`).join("")}</div>`;
  body.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{closePass();state.country=b.dataset.c;renderChips();renderGrid();const g=$("count")||$("grid");g&&g.scrollIntoView({behavior:"smooth",block:"start"})})}
function openPass(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();paintPass();$("passSheet").hidden=false;$("passScrim").hidden=false}
function closePass(){$("passSheet").hidden=true;$("passScrim").hidden=true}
$("passClose").onclick=closePass;$("passScrim").onclick=closePass;window.openPass=openPass;

/* giriş noktaları */
const ml=document.querySelector("#msSheet .ms-list");
if(ml){const b=document.createElement("button");b.className="ms-row";b.id="msPass";b.innerHTML='<span>🛂</span><b></b><em>›</em>';b.onclick=openPass;ml.insertBefore(b,ml.firstChild)}
const lb=$("langBtn");
if(lb){const b=document.createElement("button");b.className="icon-btn";b.id="passBtn";b.innerHTML='<span style="font-size:18px">🛂</span>';b.onclick=openPass;lb.parentNode.insertBefore(b,lb);const st=document.createElement("style");st.textContent="@media (max-width:640px){.bar #passBtn{display:none!important}}";document.head.appendChild(st)}
function addDayBtn(){const ac=document.querySelector("#dayRecipe .ac");if(ac&&!ac.querySelector("#drPass")){const b=document.createElement("button");b.type="button";b.id="drPass";b.textContent="🛂 "+T("pass");b.onclick=openPass;ac.appendChild(b)}}
const lab=()=>{const e=$("msPass");if(e)e.querySelector("b").textContent=T("pass");const pb=$("passBtn");if(pb){pb.title=T("pass");pb.setAttribute("aria-label",T("pass"))}};
const _sl3=setLang;setLang=function(){_sl3.apply(this,arguments);lab();paintMood();addDayBtn();if(!$("passSheet").hidden)paintPass()};
const _rh2=renderHero;renderHero=function(){_rh2.apply(this,arguments);try{paintMood();addDayBtn()}catch(e){}};
const _lp=typeof loadProfileData==="function"?loadProfileData:null;if(_lp)loadProfileData=function(){const r=_lp.apply(this,arguments);if(!$("passSheet").hidden)paintPass();return r};
lab();paintMood();addDayBtn();
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("passSheet").hidden)closePass()});
})();
