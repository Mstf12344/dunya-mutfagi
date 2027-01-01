(function(){
const en=()=>LANG==="en";
const KEY="bm-diet";
const OPTS=[
 {id:"veg",g:0,e:"🌱",tr:"Vejetaryen",en:"Vegetarian",ok:r=>r.diet.d.includes("veg")},
 {id:"vegan",g:0,e:"🌿",tr:"Vegan",en:"Vegan",ok:r=>r.diet.d.includes("vegan")},
 {id:"gf",g:0,e:"🌾",tr:"Glütensiz",en:"Gluten-free",ok:r=>r.diet.d.includes("gf")},
 {id:"df",g:0,e:"🥛",tr:"Süt ürünsüz / laktozsuz",en:"Dairy-free",ok:r=>r.diet.d.includes("df")},
 {id:"halal",g:0,e:"☪️",tr:"Domuzsuz & alkolsüz (helal)",en:"No pork or alcohol (halal)",ok:r=>!HARAM(r)},
 {id:"peanut",g:1,e:"🥜",tr:"Fıstıksız (yer fıstığı)",en:"Peanut-free",ok:r=>!r.diet.a.includes("yerfistigi")},
 {id:"nut",g:1,e:"🌰",tr:"Kuruyemişsiz (ceviz, fındık, badem, antep fıstığı)",en:"Tree-nut-free",ok:r=>!r.diet.a.includes("kuruyemis")},
 {id:"egg",g:1,e:"🥚",tr:"Yumurtasız",en:"Egg-free",ok:r=>!r.diet.a.includes("yumurta")},
 {id:"soy",g:1,e:"🫘",tr:"Soyasız",en:"Soy-free",ok:r=>!r.diet.a.includes("soya")},
 {id:"fish",g:1,e:"🐟",tr:"Balıksız",en:"Fish-free",ok:r=>!r.diet.a.includes("balik")},
 {id:"shell",g:1,e:"🦐",tr:"Kabuklu deniz ürünü yok",en:"Shellfish-free",ok:r=>!r.diet.a.includes("kabuklu")},
 {id:"sesame",g:1,e:"⚪",tr:"Susamsız",en:"Sesame-free",ok:r=>!r.diet.a.includes("susam")}];
const BY=Object.fromEntries(OPTS.map(o=>[o.id,o]));
const PORK=/\b(pork|bacon|ham|prosciutto|pancetta|chorizo|lard|guanciale|salami|pepperoni|gammon|spam|domuz|jambon|pastirma)\b/i;
const ALC=/\b(wine(?! ?vinegar)|beer|ale|lager|stout|rum|vodka|whisk(?:e)?y|brandy|cognac|sake|sherry|liqueur|bourbon|gin|tequila|vermouth|marsala|mirin|shaoxing|champagne|prosecco|port|şarap|sarap|bira|rakı|raki|votka|likör)\b/i;
const hc=new Map();
function HARAM(r){let v=hc.get(r.key);if(v!==undefined)return v;
  const t=[...[r.title,...(r.ing||[])].map(x=>x.replace(/\bham\b/gi,"")),(r.en&&r.en.title)||"",...((r.en&&r.en.ing)||[])].join(" | ");
  v=PORK.test(t)||ALC.test(t.replace(/\b(port(ion)?s?|ale?s?\w*)\b(?=[^|]*)/gi,m=>/^(port|ale)$/i.test(m)?m:"x"));hc.set(r.key,v);return v}
let sel=new Set((()=>{try{const v=store.get(KEY);return Array.isArray(v)?v.filter(x=>BY[x]):[]}catch(e){return[]}})());
const save=()=>{try{store.set(KEY,[...sel])}catch(e){}};
const cache=new Map();let ck="";
window.dietOk=function(r){if(!sel.size)return true;const k=[...sel].sort().join();if(k!==ck){cache.clear();ck=k}
  let v=cache.get(r.key);if(v!==undefined)return v;
  v=!r.diet||[...sel].every(id=>{try{return BY[id].ok(r)}catch(e){return true}});cache.set(r.key,v);return v};
window.dietCount=()=>sel.size;
const nm=o=>en()?o.en:o.tr;
const T=k=>({title:en()?"Diet & allergy filter":"Diyet & alerji filtresi",
 diet:en()?"Diet":"Beslenme",alg:en()?"Must not contain":"İçermesin",
 res:n=>en()?`${n} recipes match`:`${n} tarif uygun`,
 foot:en()?"Based on the recipes' ingredients and is an estimate. If you have a serious allergy, always check the ingredients and labels yourself.":"Tarif malzemelerine göre yapılan tahmindir. Ciddi alerjin varsa malzemeleri ve ürün etiketlerini mutlaka kendin kontrol et.",
 clear:en()?"Clear":"Temizle",done:en()?"Show recipes":"Tarifleri göster",
 off:en()?"Diet / allergy filter":"Diyet / alerji filtresi",
 hidden:n=>en()?`${n} recipes hidden`:`${n} tarif gizlendi`})[k];
function matchCount(){return RECIPES.filter(window.dietOk).length}
function refresh(){try{renderGrid()}catch(e){}try{renderPantryResults();window.Bolum&&Bolum.tepsi()}catch(e){}paintBar()}
function paintBar(){const d=$("dietBar");if(!d)return;
  if(!sel.size){d.innerHTML=`<button type="button" id="dbBtn">${esc(T("off"))}</button>`}
  else{const names=[...sel].map(id=>BY[id].e+" "+nm(BY[id]));d.innerHTML=`<button type="button" class="on" id="dbBtn">🥗 ${esc(names.slice(0,2).join(" · "))}${names.length>2?" +"+(names.length-2):""}</button><small>${esc(T("hidden")(RECIPES.length-matchCount()))}</small>`}
  $("dbBtn").onclick=openDiet}
function paintDiet(){
  $("dietTitle").textContent="🥗 "+T("title");
  const chip=o=>`<button type="button" data-id="${o.id}" aria-pressed="${sel.has(o.id)}">${o.e} ${esc(nm(o))}</button>`;
  $("dietBody").innerHTML=`<div class="df-h">${esc(T("diet"))}</div><div class="df-chips">${OPTS.filter(o=>!o.g).map(chip).join("")}</div>
  <div class="df-h">${esc(T("alg"))}</div><div class="df-chips">${OPTS.filter(o=>o.g).map(chip).join("")}</div>
  <div class="df-res" id="dfRes"></div><div class="df-act"><button type="button" id="dfClear">${esc(T("clear"))}</button><button type="button" class="p" id="dfDone">${esc(T("done"))}</button></div><p class="df-foot">${esc(T("foot"))}</p>`;
  const upd=()=>{$("dfRes").textContent=T("res")(matchCount());$("dfClear").hidden=!sel.size};
  $("dietBody").querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{const id=b.dataset.id;
    if(sel.has(id))sel.delete(id);else{sel.add(id);if(id==="vegan")sel.add("veg")}
    if(id==="veg"&&!sel.has("veg"))sel.delete("vegan");
    save();paintDiet();refresh()});
  $("dfClear").onclick=()=>{sel.clear();save();paintDiet();refresh()};
  $("dfDone").onclick=closeDiet;upd()}
function openDiet(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();paintDiet();$("dietSheet").hidden=false;$("dietScrim").hidden=false}
function closeDiet(){$("dietSheet").hidden=true;$("dietScrim").hidden=true}
$("dietClose").onclick=closeDiet;$("dietScrim").onclick=closeDiet;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("dietSheet").hidden)closeDiet()});
/* liste filtresi */
const _f=filtered;filtered=function(){return _f.apply(this,arguments).filter(window.dietOk)};
/* giriş noktaları */
const cnt=$("count");if(cnt){const d=document.createElement("div");d.id="dietBar";cnt.insertAdjacentElement("beforebegin",d)}
const ml=document.querySelector("#msSheet .ms-list");
if(ml){const b=document.createElement("button");b.className="ms-row";b.id="msDiet";b.innerHTML='<span>🥗</span><b></b><em>›</em>';b.onclick=openDiet;ml.insertBefore(b,ml.firstChild)}
const lab=()=>{const b=$("msDiet");if(b)b.querySelector("b").textContent=T("title")};
const _sl=setLang;setLang=function(){_sl.apply(this,arguments);lab();paintBar();if(!$("dietSheet").hidden)paintDiet()};
lab();paintBar();if(sel.size)refresh();
})();
