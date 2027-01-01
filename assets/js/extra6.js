(function(){
const en=()=>LANG==="en";
const T=k=>({
 conv:en()?"Measure converter":"Ölçü dönüştürücü",convS:en()?"cups, spoons, grams, °C…":"bardak, kaşık, gram, °C…",
 quiz:en()?"Cuisine quiz":"Mutfak testi",quizS:en()?"Which country is this dish from?":"Bu yemek hangi ülkenin?",
 vol:en()?"Volume / weight":"Hacim / ağırlık",temp:en()?"Temperature":"Sıcaklık",
 amount:en()?"Amount":"Miktar",from:en()?"From":"Birim",to:en()?"To":"Çevir",ing:en()?"Ingredient (for volume ↔ weight)":"Malzeme (hacim ↔ ağırlık için)",
 which:en()?"Which country is this dish from?":"Bu yemek hangi ülkenin?",score:en()?"Score":"Skor",q:en()?"Question":"Soru",
 again:en()?"Play again":"Tekrar oyna",share:en()?"Share":"Paylaş",done:en()?"Quiz finished!":"Test bitti!",
 copied:en()?"Result copied":"Sonuç kopyalandı",card:en()?"📤 Share card":"📤 Paylaşım kartı",cardMk:en()?"Making card…":"Kart hazırlanıyor…",cardFail:en()?"Couldn't make the card":"Kart oluşturulamadı",
 gas:en()?"Gas mark":"Gaz ayarı",near:en()?"≈ nearest":"≈ en yakın"})[k];

/* ---------- ölçü dönüştürücü ---------- */
const VOL={tsp:[4.92892,"tsp","çay kaşığı (US)"],tbsp:[14.7868,"tbsp","yemek kaşığı (US)"],cup:[236.588,"cup (US)","bardak (US, 240 ml)"],sb:[200,"Turkish tea glass → su bardağı (200 ml)","su bardağı (200 ml)"],cb:[100,"çay bardağı (100 ml)","çay bardağı (100 ml)"],yk:[15,"tbsp (15 ml)","yemek kaşığı (15 ml)"],ck:[5,"tsp (5 ml)","çay kaşığı (5 ml)"],ml:[1,"ml","ml"],l:[1000,"l","litre"],floz:[29.5735,"fl oz","fl oz"]};
const WT={g:[1,"g","gram"],kg:[1000,"kg","kg"],oz:[28.3495,"oz","ons (oz)"],lb:[453.592,"lb","pound (lb)"]};
const DENS={water:[1,"Water / milk","Su / süt"],flour:[.528,"Plain flour","Un"],sugar:[.845,"Granulated sugar","Toz şeker"],brown:[.9,"Brown sugar (packed)","Esmer şeker"],icing:[.5,"Icing sugar","Pudra şekeri"],butter:[.959,"Butter","Tereyağı"],oil:[.913,"Oil","Sıvı yağ"],honey:[1.42,"Honey / molasses","Bal / pekmez"],rice:[.78,"Rice (raw)","Pirinç (çiğ)"],oats:[.38,"Rolled oats","Yulaf ezmesi"],cocoa:[.36,"Cocoa powder","Kakao"],salt:[1.22,"Table salt","Sofra tuzu"],yog:[1.03,"Yoghurt","Yoğurt"],bulgur:[.72,"Bulgur","Bulgur"]};
const U=()=>({...Object.fromEntries(Object.entries(VOL).map(([k,v])=>[k,{f:v[0],t:"v",n:en()?(k==="sb"?"su bardağı (200 ml)":v[1]):v[2]}])),...Object.fromEntries(Object.entries(WT).map(([k,v])=>[k,{f:v[0],t:"w",n:en()?v[1]:v[2]}]))});
const fmtN=v=>{if(!isFinite(v))return"—";const a=Math.abs(v);return String(a>=100?Math.round(v):a>=10?+v.toFixed(1):+v.toFixed(2))};
const GAS=[[135,1],[150,2],[165,3],[180,4],[190,5],[200,6],[220,7],[230,8],[245,9]];
let cvTab="vol",cvSt={a:1,f:"cup",t:"g",i:"flour",c:180,cu:"C"};
function paintConv(){
  const u=U(),b=$("convBody");$("convTitle").textContent="⚖️ "+T("conv");
  const opts=(sel)=>Object.entries(u).map(([k,v])=>`<option value="${k}"${k===sel?" selected":""}>${esc(v.n)}</option>`).join("");
  const tabs=`<div class="cv-tabs"><button data-t="vol" aria-pressed="${cvTab==="vol"}">${esc(T("vol"))}</button><button data-t="temp" aria-pressed="${cvTab==="temp"}">${esc(T("temp"))}</button></div>`;
  if(cvTab==="vol"){
    b.innerHTML=tabs+`<div class="cv-row"><label>${esc(T("amount"))}<input id="cvA" type="number" inputmode="decimal" step="any" value="${cvSt.a}"></label><label>${esc(T("from"))}<select id="cvF">${opts(cvSt.f)}</select></label></div>
    <div class="cv-row"><label>${esc(T("to"))}<select id="cvT">${opts(cvSt.t)}</select></label><label>${esc(T("ing"))}<select id="cvIng">${Object.entries(DENS).map(([k,v])=>`<option value="${k}"${k===cvSt.i?" selected":""}>${esc(en()?v[1]:v[2])}</option>`).join("")}</select></label></div>
    <div class="cv-out" id="cvO"></div><div class="cv-quick" id="cvQ"></div>`;
    const calc=()=>{cvSt.a=parseFloat($("cvA").value);cvSt.f=$("cvF").value;cvSt.t=$("cvT").value;cvSt.i=$("cvIng").value;
      const a=cvSt.a,F=u[cvSt.f],To=u[cvSt.t],d=DENS[cvSt.i][0];let base=a*F.f;if(F.t!==To.t){base=F.t==="v"?base*d:base/d}
      $("cvO").innerHTML=isFinite(a)?`${fmtN(base/To.f)} <span style="font-size:16px">${esc(To.n)}</span>${F.t!==To.t?`<small>${esc(en()?DENS[cvSt.i][1]:DENS[cvSt.i][2])}</small>`:""}`:"—";
      const q=[["cup","g"],["tbsp","g"],["sb","g"],["tsp","ml"]].filter(x=>x[0]!==cvSt.f);
      $("cvQ").innerHTML=q.slice(0,3).map(([f,t])=>{const F2=u[f],T2=u[t],base2=F2.t==="v"&&T2.t==="w"?F2.f*d:F2.f;return `<span>1 ${esc(F2.n)} ≈ ${fmtN(base2/T2.f)} ${esc(T2.n)}</span>`}).join("")};
    ["cvA","cvF","cvT","cvIng"].forEach(id=>$(id).oninput=calc);calc();
  }else{
    b.innerHTML=tabs+`<div class="cv-row"><label>${esc(T("amount"))}<input id="cvC" type="number" inputmode="decimal" step="any" value="${cvSt.c}"></label><label>${esc(T("from"))}<select id="cvU"><option value="C"${cvSt.cu==="C"?" selected":""}>°C</option><option value="F"${cvSt.cu==="F"?" selected":""}>°F</option></select></label></div><div class="cv-out" id="cvO"></div>`;
    const calc=()=>{cvSt.c=parseFloat($("cvC").value);cvSt.cu=$("cvU").value;const c=cvSt.cu==="C"?cvSt.c:(cvSt.c-32)*5/9,f=cvSt.cu==="C"?cvSt.c*9/5+32:cvSt.c;
      const g=GAS.reduce((p,x)=>Math.abs(x[0]-c)<Math.abs(p[0]-c)?x:p,GAS[0]);
      $("cvO").innerHTML=isFinite(c)?`${cvSt.cu==="C"?fmtN(f)+" °F":fmtN(c)+" °C"}<small>${esc(T("gas"))} ${g[1]} (${esc(T("near"))} ${g[0]} °C)</small>`:"—"};
    ["cvC","cvU"].forEach(id=>$(id).oninput=calc);calc()}
  b.querySelectorAll("[data-t]").forEach(x=>x.onclick=()=>{cvTab=x.dataset.t;paintConv()})}
function openConv(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();paintConv();$("convSheet").hidden=false;$("convScrim").hidden=false}
function closeConv(){$("convSheet").hidden=true;$("convScrim").hidden=true}
$("convClose").onclick=closeConv;$("convScrim").onclick=closeConv;

/* ---------- mutfak testi ---------- */
let QZ=null;
function qpool(){return RECIPES.filter(r=>r.src!=="wb"&&thumbUrl(r)&&r.country&&!r.country.mdb)}
function newQuiz(){
  const pool=qpool().sort(()=>Math.random()-.5),seen=new Set(),qs=[];
  const countries=[...new Set(RECIPES.filter(r=>r.src!=="wb"&&r.country).map(r=>r.country))];
  for(const r of pool){if(seen.has(r.country.id))continue;seen.add(r.country.id);
    const wrong=countries.filter(c=>c!==r.country).sort(()=>Math.random()-.5).slice(0,3);
    qs.push({r,opts:[r.country,...wrong].sort(()=>Math.random()-.5)});if(qs.length>=10)break}
  QZ={qs,i:0,sc:0,ans:null}}
function paintQuiz(){
  const b=$("quizBody");$("quizTitle").textContent="🧠 "+T("quiz");if(!QZ)newQuiz();
  if(QZ.i>=QZ.qs.length){const n=QZ.qs.length,p=QZ.sc/n;const msg=p>=.9?"🏆":p>=.6?"🎉":p>=.3?"👍":"🍳";
    b.innerHTML=`<div class="qz-end"><div>${msg}</div><div class="big">${QZ.sc} / ${n}</div><p>${esc(T("done"))}</p><button class="p" id="qzShare">${esc(T("share"))}</button><button id="qzAgain">${esc(T("again"))}</button></div>`;
    $("qzAgain").onclick=()=>{QZ=null;paintQuiz()};
    $("qzShare").onclick=async()=>{const text=(en()?`I scored ${QZ.sc}/${n} on the World Kitchen cuisine quiz! 🍽️`:`Dünya Mutfağı mutfak testinde ${QZ.sc}/${n} yaptım! 🍽️`)+" "+location.origin;
      try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast(T("copied"))}}catch(e){}};return}
  const q=QZ.qs[QZ.i];
  b.innerHTML=`<div class="qz-meta"><span>${esc(T("q"))} ${QZ.i+1}/${QZ.qs.length}</span><span>${esc(T("score"))}: ${QZ.sc}</span></div><div class="qz-q"><h3>${esc(T("which"))}</h3><div class="ph"><img src="${thumbUrl(q.r)}" alt="" decoding="async"></div><b>${esc(L(q.r,"title"))}</b></div><div class="qz-opts">${q.opts.map(c=>`<button type="button" data-c="${esc(c.id)}">${FL(c)} ${esc(CN(c))}</button>`).join("")}</div>`;
  b.querySelectorAll("[data-c]").forEach(x=>x.onclick=()=>{if(QZ.ans)return;QZ.ans=x.dataset.c;const ok=x.dataset.c===q.r.country.id;if(ok)QZ.sc++;
    b.querySelectorAll("[data-c]").forEach(y=>{if(y.dataset.c===q.r.country.id)y.classList.add("ok");else if(y===x)y.classList.add("no")});
    setTimeout(()=>{QZ.i++;QZ.ans=null;paintQuiz()},ok?700:1400)})}
function openQuiz(){const ms=$("msSheet");if(ms&&!ms.hidden&&typeof closeMs==="function")closeMs();if(!QZ||QZ.i>=QZ.qs.length)newQuiz();paintQuiz();$("quizSheet").hidden=false;$("quizScrim").hidden=false}
function closeQuiz(){$("quizSheet").hidden=true;$("quizScrim").hidden=true}
$("quizClose").onclick=closeQuiz;$("quizScrim").onclick=closeQuiz;

/* ---------- paylaşım kartı ---------- */
function loadImg(src){return new Promise(res=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src})}
function wrap(ctx,text,x,y,w,lh,max){const words=text.split(" ");let line="",n=0;for(const wd of words){const t=line?line+" "+wd:wd;if(ctx.measureText(t).width>w&&line){ctx.fillText(line,x,y);y+=lh;line=wd;if(++n>=max-1)break}else line=t}ctx.fillText(line,x,y);return y+lh}
async function shareCard(r){
  toast(T("cardMk"));
  try{
    const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
    x.fillStyle="#F6EFE3";x.fillRect(0,0,W,H);
    const u=thumbUrl(r),img=u?await loadImg(u):null;
    if(img){const rr=Math.max(W/img.width,760/img.height),w=img.width*rr,h=img.height*rr;x.save();x.beginPath();x.rect(0,0,W,760);x.clip();x.drawImage(img,(W-w)/2,(760-h)/2,w,h);x.restore()}
    else{x.fillStyle=(r.country&&r.country.color)||"#3B070B";x.fillRect(0,0,W,760);x.font="260px serif";x.textAlign="center";x.fillText(r.emoji||"🍽️",W/2,470)}
    x.fillStyle="#3B070B";x.fillRect(0,760,W,10);
    x.textAlign="left";x.fillStyle="#B7351C";x.font="700 30px monospace";x.fillText((CN(r.country)||"").toUpperCase(),70,840);
    x.fillStyle="#1a1410";x.font="500 76px Georgia, serif";let y=wrap(x,L(r,"title"),70,930,940,88,2);
    x.fillStyle="#5c5148";x.font="600 36px sans-serif";x.fillText([L(r,"time"),L(r,"serves"),LV(r.level)].filter(v=>v&&v!=="—").join("  ·  "),70,y+20);
    x.fillStyle="#3B070B";x.fillRect(0,H-150,W,150);x.fillStyle="#FFF3F1";x.font="700 44px Georgia, serif";x.fillText("WORLD KITCHEN · DÜNYA MUTFAĞI",70,H-82);x.font="500 30px monospace";x.fillText(location.host,70,H-36);
    const blob=await new Promise(res=>c.toBlob(res,"image/png"));if(!blob)throw 0;
    const name=(L(r,"title")||"tarif").replace(/[^\wÀ-ɏ]+/g,"-").slice(0,40)+".png",file=new File([blob],name,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:L(r,"title"),text:L(r,"title")+" – "+location.origin});return}catch(e){if(e&&e.name==="AbortError")return}}
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
  }catch(e){toast(T("cardFail"))}}
function addCardBtn(){
  const body=$("sheetBody");if(!body)return;const r=RECIPES.find(x=>x.key===state.open);if(!r)return;
  let b=$("cardBtn");if(!b){b=document.createElement("button");b.type="button";b.className="icon-btn";b.id="cardBtn";$("shareBtn").before(b);
    b.onclick=()=>{const x=RECIPES.find(y=>y.key===state.open);if(x)shareCard(x)}}
  b.innerHTML=window.IK?IK("share"):"↗";b.title=T("card").replace(/^[^\p{L}]+/u,"");b.setAttribute("aria-label",b.title)}
const _rs4=renderSheet;renderSheet=function(){_rs4.apply(this,arguments);try{addCardBtn()}catch(e){console.error(e)}};

/* ---------- giriş noktaları ---------- */
const mb=document.getElementById("moodBox");
function paintTools(){const d=$("toolsRow");if(!d)return;d.innerHTML=`<button type="button" id="tlConv">⚖️ ${esc(T("conv"))}<small>${esc(T("convS"))}</small></button><button type="button" id="tlQuiz">🧠 ${esc(T("quiz"))}<small>${esc(T("quizS"))}</small></button>`;$("tlConv").onclick=openConv;$("tlQuiz").onclick=openQuiz}
const ml=document.querySelector("#msSheet .ms-list");
if(ml){[["msConv","⚖️",openConv],["msQuiz","🧠",openQuiz]].forEach(([id,ic,fn])=>{const b=document.createElement("button");b.className="ms-row";b.id=id;b.innerHTML=`<span>${ic}</span><b></b><em>›</em>`;b.onclick=fn;ml.insertBefore(b,ml.firstChild)})}
const lab=()=>{const a=$("msConv"),b=$("msQuiz");if(a)a.querySelector("b").textContent=T("conv");if(b)b.querySelector("b").textContent=T("quiz")};
const _sl4=setLang;setLang=function(){_sl4.apply(this,arguments);lab();paintTools();if(!$("convSheet").hidden)paintConv();if(!$("quizSheet").hidden)paintQuiz()};
lab();paintTools();
addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("convSheet").hidden)closeConv();if(!$("quizSheet").hidden)closeQuiz()}});
})();
