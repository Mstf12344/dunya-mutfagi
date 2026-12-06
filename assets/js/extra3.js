(function(){
const en=()=>LANG==="en";
const TX=k=>({
 today:en()?"Recipe of the day":"Günün tarifi",open:en()?"Open recipe":"Tarifi aç",plan:en()?"Weekly menu":"Haftalık menü",
 addPlan:en()?"📅 Add to weekly menu":"📅 Haftalık menüye ekle",pickDay:en()?"Pick a day:":"Gün seç:",
 added:d=>en()?`Added to ${d}`:`${d} gününe eklendi`,add:en()?"+ Add dish":"+ Yemek ekle",search:en()?"Search a recipe…":"Tarif ara…",
 random:en()?"🎲 Fill empty days":"🎲 Boş günleri doldur",toList:en()?"🛒 Add whole week to shopping list":"🛒 Tüm haftayı alışveriş listesine ekle",
 clear:en()?"Clear week":"Haftayı temizle",listed:n=>en()?`${n} item(s) added to your list`:`${n} malzeme listeye eklendi`,
 empty:en()?"Nothing planned yet":"Henüz planlanmadı",suggest:en()?"Suggested":"Önerilenler"})[k];
const DAYS=()=>[...Array(7)].map((_,i)=>new Intl.DateTimeFormat(en()?"en":"tr",{weekday:"long"}).format(new Date(2024,0,1+i)));
const todayIdx=()=>(new Date().getDay()+6)%7;
const pkey=()=>K("bm-plan");
const loadP=()=>{const v=store.get(pkey(),null);return Array.isArray(v)&&v.length===7?v:[[],[],[],[],[],[],[]]};
const saveP=p=>store.set(pkey(),p);
const cand=()=>RECIPES.filter(r=>thumbUrl(r)&&!(r.wb&&r.wb.drawn));
const th=r=>{const u=thumbUrl(r);return u?`<img src="${u}" alt="" loading="lazy" decoding="async">`:(r.emoji||"🍽️")};

/* günün tarifi */
function dayPick(){let c=cand().filter(r=>r.src!=="wb");if(c.length<7)c=cand();if(!c.length)return null;const d=new Date();let h=d.getFullYear()*372+d.getMonth()*31+d.getDate();h=(h*2654435761)>>>0;return c[h%c.length]}
function paintDay(){
  const el=document.getElementById("dayRecipe"),r=dayPick();if(!el||!r)return;el.hidden=false;
  el.innerHTML=`<div class="di">${th(r)}</div><div><small>${esc(TX("today"))}</small><h3>${esc(L(r,"title"))}</h3><p>${FL(r.country)} ${esc(CN(r.country))} · ${esc(L(r,"time"))}</p><div class="ac"><button class="p" type="button" id="drOpen">${esc(TX("open"))}</button><button type="button" id="drPlan">${esc(TX("plan"))}</button></div></div>`;
  $("drOpen").onclick=()=>openSheet(r.key);$("drPlan").onclick=openPlan}

/* planlayıcı */
let pickDay=-1;
function renderPlan(){
  const P=loadP(),D=DAYS(),body=$("planBody");$("planTitle").textContent="📅 "+TX("plan");
  body.innerHTML=D.map((d,i)=>`<div class="pl-day${i===todayIdx()?" today":""}"><b>${esc(d)}</b>`+
   P[i].map(k=>{const r=RECIPES.find(x=>x.key===k);return r?`<div class="pl-it"><span class="th">${th(r)}</span><button class="o" data-o="${esc(k)}" type="button">${esc(L(r,"title"))}</button><button class="x" data-rm="${i}|${esc(k)}" aria-label="×">✕</button></div>`:""}).join("")+
   `<button class="pl-add" data-add="${i}" type="button">${esc(TX("add"))}</button>`+
   (pickDay===i?`<div class="pl-pick"><input type="search" id="plQ" placeholder="${esc(TX("search"))}" autocomplete="off"><div class="pl-res" id="plRes"></div></div>`:"")+`</div>`).join("")+
   `<div class="pl-bar"><button class="p" id="plList" type="button">${esc(TX("toList"))}</button><button id="plRand" type="button">${esc(TX("random"))}</button><button id="plClr" type="button">${esc(TX("clear"))}</button></div>`;
  body.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{closePlan();openSheet(b.dataset.o)});
  body.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{const [i,k]=b.dataset.rm.split("|");const P2=loadP();P2[+i]=P2[+i].filter(x=>x!==k);saveP(P2);renderPlan()});
  body.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{pickDay=pickDay===+b.dataset.add?-1:+b.dataset.add;renderPlan();const q=$("plQ");if(q){q.focus();results("")}});
  const q=$("plQ");if(q){q.oninput=()=>results(q.value);results(q.value)}
  $("plList").onclick=()=>{const keys=[...new Set(loadP().flat())];if(!keys.length){toast(TX("empty"));return}const n=window.shopAddRecipes(keys);toast(TX("listed")(n));closePlan();window.openShop()};
  $("plRand").onclick=()=>{const P2=loadP();let c=cand().filter(r=>r.src!=="wb");if(c.length<7)c=cand();const used=new Set(P2.flat());P2.forEach((d,i)=>{if(d.length)return;let r,t=0;do{r=c[Math.floor(Math.random()*c.length)]}while(used.has(r.key)&&++t<30);used.add(r.key);d.push(r.key)});saveP(P2);renderPlan()};
  $("plClr").onclick=()=>{saveP([[],[],[],[],[],[],[]]);renderPlan()}}
function results(qv){
  const box=$("plRes");if(!box)return;const n=norm(qv||"");
  let list=n?RECIPES.filter(r=>norm(r.title+" "+((r.en&&r.en.title)||"")).includes(n)):cand().filter(r=>!r.src||r.src!=="wb").concat(cand().filter(r=>r.src==="wb").slice(0,10));
  list=list.slice(0,25);
  box.innerHTML=list.map(r=>`<button type="button" data-k="${esc(r.key)}"><span class="th">${th(r)}</span><span>${esc(L(r,"title"))}<br><small style="color:var(--muted);font-weight:500">${esc(CN(r.country))}</small></span></button>`).join("")||`<p style="color:var(--muted);padding:6px">—</p>`;
  box.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const P=loadP();if(!P[pickDay].includes(b.dataset.k))P[pickDay].push(b.dataset.k);saveP(P);pickDay=-1;renderPlan()})}
function openPlan(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();pickDay=-1;renderPlan();$("planSheet").hidden=false;$("planScrim").hidden=false}
function closePlan(){$("planSheet").hidden=true;$("planScrim").hidden=true}
$("planClose").onclick=closePlan;$("planScrim").onclick=closePlan;
window.openPlan=openPlan;

/* tarif sayfasına "menüye ekle" */
function addToSheet(){
  const body=$("sheetBody");if(!body||state.tab!=="ing")return;const r=RECIPES.find(x=>x.key===state.open);if(!r)return;
  let a=body.querySelector(".shop-add");if(!a)return;if(a.querySelector("#plAddBtn"))return;
  const b=document.createElement("button");b.type="button";b.id="plAddBtn";b.textContent=TX("addPlan");a.appendChild(b);
  b.onclick=()=>{let row=body.querySelector(".plan-days");if(row){row.remove();return}
    row=document.createElement("div");row.className="plan-days";row.innerHTML=`<b style="align-self:center;font:700 12px var(--mono,monospace)">${esc(TX("pickDay"))}</b>`+DAYS().map((d,i)=>`<button type="button" data-d="${i}">${esc(d.slice(0,3))}</button>`).join("");
    a.insertAdjacentElement("afterend",row);
    row.querySelectorAll("[data-d]").forEach(x=>x.onclick=()=>{const P=loadP(),i=+x.dataset.d;if(!P[i].includes(r.key))P[i].push(r.key);saveP(P);toast(TX("added")(DAYS()[i]));row.remove()})}}
const _rs2=renderSheet;
renderSheet=function(){_rs2.apply(this,arguments);try{addToSheet()}catch(e){console.error(e)}};

/* giriş noktaları */
const ml=document.querySelector("#msSheet .ms-list");
if(ml){const b=document.createElement("button");b.className="ms-row";b.id="msPlan";b.innerHTML='<span>📅</span><b></b><em>›</em>';b.onclick=openPlan;ml.insertBefore(b,ml.firstChild)}
const lb=$("langBtn");
if(lb){const b=document.createElement("button");b.className="icon-btn";b.id="planBtn";b.innerHTML='<span style="font-size:18px">📅</span>';b.onclick=openPlan;lb.parentNode.insertBefore(b,lb)}
const mlab=()=>{const e=$("msPlan");if(e)e.querySelector("b").textContent=TX("plan");const pb=$("planBtn");if(pb){pb.title=TX("plan");pb.setAttribute("aria-label",TX("plan"))}};
const _sl2=setLang;setLang=function(){_sl2.apply(this,arguments);mlab();paintDay();if(!$("planSheet").hidden)renderPlan()};
const _rh=renderHero;renderHero=function(){_rh.apply(this,arguments);try{paintDay()}catch(e){}};
mlab();paintDay();
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("planSheet").hidden)closePlan()});
})();
