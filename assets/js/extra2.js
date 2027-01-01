(function(){
const en=()=>LANG==="en";
const TX=k=>({
 title:en()?"Shopping list":"Alışveriş listesi",
 servings:en()?"Servings":"Porsiyon",reset:en()?"Reset":"Sıfırla",
 addMissing:en()?"🛒 Add missing to list":"🛒 Eksikleri listeye ekle",open:en()?"Open list":"Listeyi aç",
 added:n=>en()?`${n} item(s) added to your list`:`${n} malzeme listeye eklendi`,none:en()?"Everything is already on your list":"Hepsi zaten listede",
 empty:en()?"Your list is empty. Open a recipe → Ingredients → “Add missing to list”.":"Listen boş. Bir tarif aç → Malzemeler → “Eksikleri listeye ekle”.",
 copy:en()?"Copy":"Kopyala",share:en()?"Share":"Paylaş",clearDone:en()?"Remove ticked":"İşaretlileri sil",clearAll:en()?"Clear all":"Hepsini sil",
 copied:en()?"List copied":"Liste kopyalandı",fail:en()?"Couldn't copy":"Kopyalanamadı",menu:en()?"Shopping list":"Alışveriş listesi"})[k];

/* ---------- porsiyon ölçekleme ---------- */
const FR={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3,"⅛":.125};
const NUM="(\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:[.,]\\d+)?\\s*[½¼¾⅓⅔⅛]|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔⅛])";
const LEAD=new RegExp("^(\\s*)"+NUM+"(?:(\\s*(?:–|-|to)\\s*)"+NUM+")?");
const PAR=new RegExp("\\(\\s*"+NUM+"(\\s*(?:g|kg|ml|l|oz|lb|fl oz|cl)\\b)","gi");
function val(t){t=t.trim().replace(",",".");
  let m=t.match(/^(\d+)\s+(\d+)\/(\d+)$/);if(m)return +m[1]+m[2]/m[3];
  m=t.match(/^(\d+)\/(\d+)$/);if(m)return m[1]/m[2];
  m=t.match(/^(\d+(?:\.\d+)?)\s*([½¼¾⅓⅔⅛])$/);if(m)return +m[1]+FR[m[2]];
  if(FR[t]!=null)return FR[t];return parseFloat(t)}
function fmt(v){
  if(v>=20)return String(Math.round(v/ (v>=100?5:1))*(v>=100?5:1));
  if(v>=10)return String(Math.round(v));
  const w=Math.floor(v),fr=v-w,G=[[0,""],[.25,"¼"],[1/3,"⅓"],[.5,"½"],[2/3,"⅔"],[.75,"¾"],[1,""]];
  let b=G[0],bd=9;G.forEach(g=>{const d=Math.abs(fr-g[0]);if(d<bd){bd=d;b=g}});
  let ww=w+(b[0]===1?1:0),gl=b[0]===1?"":b[1];
  if(ww===0&&!gl)return String(+v.toFixed(2));
  return (ww?ww:"")+gl}
function scaleLine(str,f){
  if(f===1)return str;
  str=str.replace(/^\s*yarım\s+/i,"½ ").replace(/^\s*half\s+(?:an?\s+)?/i,"½ ");
  const on=(str.match(/^\s*(?:yaklaşık|about|~)\s*/i)||[""])[0];str=str.slice(on.length);
  let out=on+str.replace(LEAD,(m,sp,a,mid,b)=>{const x=val(a);if(!isFinite(x))return m;
    /* kg ve litre ondalık yazılır: 2,7 kg */
    const F=/^\s*(?:kg|L|lt|litre|liter)\b/i.test(str.slice(m.length))?v=>String(+(v>=10?v.toFixed(0):v.toFixed(v<1?2:1))).replace(".",LANG==="en"?".":","):fmt;
    return sp+F(x*f)+(b?mid+F(val(b)*f):"")});
  return out.replace(PAR,(m,a,u)=>{const x=val(a);return isFinite(x)?"("+fmt(x*f)+u:m})}
const SRV={};
function baseServ(r){const m=String(r.serves||"").match(/(\d+)/);return m?+m[1]:0}

/* ---------- alışveriş listesi ---------- */
const key=()=>K("bm-shop");
const load=()=>{const v=store.get(key(),[]);return Array.isArray(v)?v:[]};
const save=l=>{store.set(key(),l);badge()};
function badge(){const l0=load(),n=window.AkilliListe?AkilliListe.birlestir(l0).filter(o=>!o.al&&o.reyon!=="ev").length:l0.filter(x=>!x.d).length;const b=$("shopBtn");if(b){let sb=b.querySelector(".sb");if(!sb){sb=document.createElement("i");sb.className="sb";b.appendChild(sb)}sb.textContent=n;sb.hidden=!n}
  const r=$("msShop");if(r){r.querySelector("b").textContent=TX("menu");r.querySelector("em").textContent=n?String(n):"›"}}
function curR(){return RECIPES.find(x=>x.key===state.open)}
window.shopAddRecipes=function(keys){let list=load(),n=0;keys.forEach(k=>{const r=RECIPES.find(x=>x.key===k);if(!r)return;L(r,"ing").forEach((x,i)=>{if(list.some(y=>y.k===k&&y.t===x))return;list.push({id:Date.now()+"-"+k+"-"+i,t:x,r:L(r,"title"),k,d:false});n++})});save(list);return n};
window.openShop=function(){openShop()};
/* ana sayfa girişi (js/tezgah.js) bunu kullanır: aynı tarifin işaretlenmemiş eski satırlarını yeni ölçüyle değiştirir */
window.DMListe={scale:scaleLine,kat:r=>currentFactor(r),serv(k,n){SRV[k]=n},open:()=>openShop(),
  add(k,n,f,extra){const r=RECIPES.find(x=>x.key===k);if(!r)return 0;SRV[k]=n;const lines=L(r,"ing").map(x=>scaleLine(x,f)).concat(extra||[]);
    save(load().filter(y=>y.k!==k||y.d).concat(lines.map((t,i)=>({id:Date.now()+"-"+k+"-"+i,t,r:L(r,"title"),k,d:false}))));return lines.length}};
function currentFactor(r){const b=baseServ(r),n=SRV[r.key];return b&&n?n/b:(SRV[r.key+"|x"]||1)}
function addMissing(){
  const r=curR();if(!r)return;const ING=L(r,"ing"),ck=new Set((checks[r.key]||[]));
  const f=currentFactor(r);let list=load(),n=0;
  ING.forEach((x,i)=>{if(ck.has(i))return;const t=scaleLine(x,f);if(list.some(y=>y.k===r.key&&y.t===t))return;list.push({id:Date.now()+"-"+i,t,r:L(r,"title"),k:r.key,d:false});n++});
  save(list);toast(n?TX("added")(n):TX("none"));paint()}
let LGOR="reyon";
function renderList(){
  const list=load(),body=$("shopBody"),A=window.AkilliListe;$("shopTitle").textContent="🛒 "+TX("title");
  if(!list.length){body.innerHTML=`<p class="ls-bos">${esc(TX("empty"))}</p>`;return}
  const g={};list.forEach(x=>(g[x.r]=g[x.r]||[]).push(x));
  const S=A?A.birlestir(list):[];const reyon=A&&LGOR==="reyon";
  const satir=(id,b,s,mk,d)=>`<div class="ls-i${d?" d":""}"><input type="checkbox" id="ls-${id}" data-i="${id}" ${d?"checked":""}><label for="ls-${id}"><b>${esc(b)}</b>${s?`<small>${esc(s)}</small>`:""}</label><span class="mk">${esc(mk||"")}</span><button class="x" type="button" data-x="${id}" aria-label="${en()?"Remove":"Sil"}">✕</button></div>`;
  const NR=Object.keys(g).length;
  body.innerHTML=(A?`<div class="ls-gec" role="group"><button type="button" data-g="reyon" aria-pressed="${reyon}">${en()?"By aisle":"Reyona göre"}</button><button type="button" data-g="tarif" aria-pressed="${!reyon}">${en()?"By recipe":"Tarife göre"}</button></div>`:"")+
   (reyon?A.SIRA.map(k=>{const l=S.map((o,i)=>[o,i]).filter(z=>z[0].reyon===k).sort((p,q)=>p[0].al-q[0].al);return l.length?`<section class="ls-g"><h3>${esc(A.reyonAd(k))}</h3>${l.map(([o,i])=>satir(i,A.ad(o),(o.alt?o.ham.find(h=>/veya|\bor\b/i.test(h))+(NR>1?" · ":""):"")+(NR>1?o.rs.join(", "):""),o.mk,o.al)).join("")}</section>`:""}).join("")
    :Object.entries(g).map(([r,it])=>`<section class="ls-g"><h3>${esc(r)}</h3>${it.map(x=>satir(list.indexOf(x),x.t,"","",x.d)).join("")}</section>`).join(""))+
   `<div class="sl-bar"><button class="p" id="slShare">${esc(navigator.share?TX("share"):TX("copy"))}</button>${navigator.share?`<button id="slCopy">${esc(TX("copy"))}</button>`:""}<button id="slDone">${esc(TX("clearDone"))}</button><button id="slAll">${esc(TX("clearAll"))}</button></div>`;
  body.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{LGOR=b.dataset.g;renderList()});
  body.querySelectorAll("input[data-i]").forEach(i=>i.onchange=()=>{let l=load();const n=+i.dataset.i;if(reyon)l=A.tikle(l,S[n],i.checked);else{const x=l.find(y=>y.id===list[n].id);if(x){x.d=i.checked;delete x.dk}}save(l);renderList();const f=$("ls-"+n);if(f)f.focus({preventScroll:true})});
  body.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{const n=+b.dataset.x;save(reyon?A.sil(load(),S[n]):load().filter(y=>y.id!==list[n].id));renderList()});
  const text=()=>TX("title")+"\n"+(reyon?A.SIRA.map(k=>{const l=S.filter(o=>o.reyon===k&&!o.al);return l.length&&k!=="ev"?"\n"+A.reyonAd(k)+"\n"+l.map(o=>"• "+A.ad(o)+(o.mk?" – "+o.mk:"")).join("\n")+"\n":""}).join(""):Object.entries(g).map(([r,it])=>"\n"+r+"\n"+it.filter(x=>!x.d).map(x=>"• "+x.t).join("\n")).join(""));
  const cp=async()=>{try{await navigator.clipboard.writeText(text());toast(TX("copied"))}catch(e){toast(TX("fail"))}};
  $("slShare").onclick=async()=>{if(navigator.share){try{await navigator.share({title:TX("title"),text:text()})}catch(e){}}else cp()};
  const c=$("slCopy");if(c)c.onclick=cp;
  $("slDone").onclick=()=>{save(load().filter(x=>!x.d));renderList()};
  $("slAll").onclick=()=>{save([]);renderList()}}
function openShop(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();renderList();$("shopSheet").hidden=false;$("shopScrim").hidden=false}
function closeShop(){$("shopSheet").hidden=true;$("shopScrim").hidden=true}
$("shopClose").onclick=closeShop;$("shopScrim").onclick=closeShop;

/* ---------- tarif sayfasına ekle ---------- */
function paint(){
  const r=curR();if(!r||state.tab!=="ing")return;const body=$("sheetBody");if(!body)return;
  const ul=body.querySelector("ul.ing");if(!ul)return;
  const b=baseServ(r),f=currentFactor(r),ING=L(r,"ing");
  ul.querySelectorAll("li span").forEach((sp,i)=>{if(ING[i]!=null)sp.innerHTML=Tarif.mal(scaleLine(ING[i],f))});
  let bar=body.querySelector(".srv");
  if(!bar){bar=document.createElement("div");bar.className="srv";ul.parentNode.insertBefore(bar,ul);
    const a=document.createElement("div");a.className="shop-add";ul.parentNode.insertBefore(a,ul.nextSibling)}
  const n=SRV[r.key]||b;
  bar.innerHTML=b?`<b>${esc(TX("servings"))}</b><span class="st"><button type="button" data-d="-1" aria-label="−">−</button><output>${n}</output><button type="button" data-d="1" aria-label="+">+</button></span>${n!==b?`<button type="button" class="rs">${esc(TX("reset"))}</button>`:""}`
   :`<b>${esc(TX("servings"))}</b><span class="st"><button type="button" data-x="-1">−</button><output>×${+(SRV[r.key+"|x"]||1).toFixed(2)}</output><button type="button" data-x="1">+</button></span>`;
  bar.querySelectorAll("[data-d]").forEach(x=>x.onclick=()=>{SRV[r.key]=Math.min(40,Math.max(1,(SRV[r.key]||b)+ +x.dataset.d));paint()});
  bar.querySelectorAll("[data-x]").forEach(x=>x.onclick=()=>{const c=SRV[r.key+"|x"]||1,st=[.5,1,1.5,2,3,4];let i=st.indexOf(c);if(i<0)i=1;i=Math.min(st.length-1,Math.max(0,i+ +x.dataset.x));SRV[r.key+"|x"]=st[i];paint()});
  const rs=bar.querySelector(".rs");if(rs)rs.onclick=()=>{delete SRV[r.key];paint()};
  const a=body.querySelector(".shop-add"),cnt=load().filter(x=>!x.d).length;
  a.innerHTML=`<button class="p" type="button" id="shAdd">${esc(TX("addMissing"))}</button>${cnt?`<button type="button" id="shOpen">${esc(TX("open"))} (${cnt})</button>`:""}`;
  $("shAdd").onclick=addMissing;const o=$("shOpen");if(o)o.onclick=openShop}
const _rs=renderSheet;
renderSheet=function(){_rs.apply(this,arguments);try{paint()}catch(e){console.error(e)}};

/* ---------- giriş noktaları ---------- */
const ml=document.querySelector("#msSheet .ms-list");
if(ml){const b=document.createElement("button");b.className="ms-row";b.id="msShop";b.innerHTML='<span>🛒</span><b></b><em>›</em>';b.onclick=openShop;ml.insertBefore(b,ml.firstChild)}
const bar=document.querySelector(".bar .wrap"),lb=$("langBtn");
if(bar&&lb){const b=document.createElement("button");b.className="icon-btn";b.id="shopBtn";b.style.position="relative";b.innerHTML='<span style="font-size:18px">🛒</span>';b.onclick=openShop;lb.parentNode.insertBefore(b,lb)}
const _sl=setLang;setLang=function(){_sl.apply(this,arguments);badge();if(!$("shopSheet").hidden)renderList()};
const _la=typeof loadProfileData==="function"?loadProfileData:null;
if(_la)loadProfileData=function(){const r=_la.apply(this,arguments);badge();return r};
badge();
window.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("shopSheet").hidden)closeShop()});
})();
