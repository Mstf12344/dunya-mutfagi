(function(){
const en=()=>LANG==="en",V="2026-12-06",KEYC="bm-consent";
const L=(tr,e)=>en()?e:tr;
const lang=en()?"?lang=en":"";
const getC=()=>{try{return store.get(KEYC)||{}}catch(e){return{}}};
const setC=p=>{try{store.set(KEYC,Object.assign({},getC(),p))}catch(e){}};
const a=(h,t)=>`<a href="${h}${lang}" target="_blank" rel="noopener">${t}</a>`;
function textA(){return L(`${a("kvkk.php","KVKK Aydınlatma Metni")}’ni okudum; ${a("kosullar.php","Kullanım Koşulları")} ve ${a("gizlilik.php","Gizlilik Politikası")}’nı kabul ediyorum.`,
  `I have read the ${a("kvkk.php","KVKK Notice")} and accept the ${a("kosullar.php","Terms of Use")} and ${a("gizlilik.php","Privacy Policy")}.`)}
function textB(){return L(`Verilerimin (e-posta, ad, favori/not/ayarlar) yurt dışındaki sunucularda (Supabase – Frankfurt; Google ile girişte Google) işlenmesine ${a("acik-riza.php","açık rıza")} veriyorum.`,
  `I give ${a("acik-riza.php","explicit consent")} to my data (e-mail, name, favourites/notes/settings) being processed on servers abroad (Supabase – Frankfurt; Google for Google sign-in).`)}
function block(id,withB){const d=document.createElement("div");d.className="cs";d.id=id;d.hidden=true;d.dataset.b=withB?"1":"";return d}
function fill(d){const c=getC(),b=d.dataset.b==="1";
  const wasA=d.querySelector(".csA")&&d.querySelector(".csA").checked,wasB=d.querySelector(".csB")&&d.querySelector(".csB").checked;
  d.innerHTML=`<label><input type="checkbox" class="csA"><span>${textA()}</span></label>${b?`<label><input type="checkbox" class="csB"><span>${textB()}</span></label>`:""}`;
  if(wasA||c.local)d.querySelector(".csA").checked=true;const B=d.querySelector(".csB");if(B&&(wasB||c.cloud))B.checked=true}
const rb=block("csReg",false),mb=block("csMail",true),gb=block("csG",true);
const reg=$("auReg"),em=$("auEmail"),g=$("auGoogle");
reg.querySelector(".au-fmsg").insertAdjacentElement("beforebegin",rb);
em.querySelector(".au-fmsg").insertAdjacentElement("beforebegin",mb);
g.insertAdjacentElement("beforebegin",gb);
function ok(d,need){const c=getC();const A=d.querySelector(".csA"),B=d.querySelector(".csB");
  const okA=c.local||(A&&A.checked),okB=!need||c.cloud||(B&&B.checked);return okA&&okB}
function refresh(){
  const c=getC();
  [rb,mb,gb].forEach(fill);
  rb.hidden=!!c.local;
  mb.hidden=!(typeof eMode!=="undefined"&&eMode==="register")||!!c.cloud&&!!c.local;
  if(gb.dataset.show!=="1")gb.hidden=true;
  paintLegal()}
function guard(d,need,e){if(ok(d,need)){const A=d.querySelector(".csA"),B=d.querySelector(".csB");
    const p={local:true,v:V,t:new Date().toISOString()};if(need)p.cloud=true;setC(p);return true}
  d.hidden=false;d.classList.add("bad");setTimeout(()=>d.classList.remove("bad"),1800);
  try{auErr(L("Devam etmek için gerekli onayları işaretle.","Please tick the required consents to continue."))}catch(x){}
  d.scrollIntoView({block:"center",behavior:"smooth"});return false}
const _r=reg.onsubmit;reg.onsubmit=function(e){if(!guard(rb,false,e)){e.preventDefault();return}return _r.call(this,e)};
const _e=em.onsubmit;em.onsubmit=function(e){if(typeof eMode!=="undefined"&&eMode==="register"&&!guard(mb,true,e)){e.preventDefault();return}return _e.call(this,e)};
const _g=g.onclick;g.onclick=function(ev){const c=getC();if(!(c.local&&c.cloud)){gb.dataset.show="1";gb.hidden=false;if(!ok(gb,true)){guard(gb,true,ev);return}else{setC({local:true,cloud:true,v:V,t:new Date().toISOString()})}}return _g.call(this,ev)};
/* yasal bağlantılar */
function paintLegal(){const t=document.getElementById("auLegal"),links=`${a("kvkk.php",L("KVKK Aydınlatma","KVKK Notice"))}·${a("acik-riza.php",L("Açık Rıza","Explicit Consent"))}·${a("gizlilik.php",L("Gizlilik","Privacy"))}·${a("kosullar.php",L("Koşullar","Terms"))}`;
  if(t)t.innerHTML=links;
  const w=document.querySelector("footer .wrap");if(w){let f=document.getElementById("legalRow");if(!f||!w.contains(f)){f=document.createElement("div");f.id="legalRow";f.className="legal-row";w.appendChild(f)}f.innerHTML=a("tarif.php",L("Tüm tarifler listesi","All recipes list"))+"·"+links}}
const foot=$("auFoot");if(foot){const p=document.createElement("p");p.id="auLegal";p.className="au-legal";foot.insertAdjacentElement("afterend",p)}
["auStatic","sbStatic","auSetView"].forEach(n=>{try{const f=window[n];if(typeof f==="function"){window[n]=function(){const r=f.apply(this,arguments);try{refresh()}catch(e){}return r}}}catch(e){}});
const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments);try{refresh()}catch(e){}return r};
refresh();
})();
