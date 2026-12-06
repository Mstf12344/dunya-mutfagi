(function(){
const en=()=>LANG==="en";
/* [eşleşme, hariç, [[en,tr],...]] — ilk eşleşen kural geçerli */
const R=[
 [/peanut butter|nut butter|almond butter|cocoa butter|butternut|butter bean|fıstık ezmesi|findik ezmesi/,null,null],
 [/buttermilk|ayran/,null,[["1 cup milk + 1 tbsp lemon juice or vinegar (rest 5 min)","1 su bardağı süt + 1 yemek kaşığı limon suyu veya sirke (5 dk beklet)"],["Plain yoghurt thinned with a little milk","Biraz süt ile sulandırılmış yoğurt"],["Kefir, same amount","Kefir, aynı miktarda"]]],
 [/butter|tereyağ|tereyag/,null,[["Olive oil, ¾ of the amount","Zeytinyağı, miktarın ¾’ü kadar"],["Margarine or ghee, same amount","Margarin veya sade yağ, aynı miktarda"],["Coconut oil, same amount (baking)","Hindistancevizi yağı, aynı miktarda (hamur işi)"]]],
 [/sour cream|ekşi krema/,null,[["Thick plain yoghurt, same amount","Süzme/koyu yoğurt, aynı miktarda"],["Crème fraîche, same amount","Crème fraîche, aynı miktarda"]]],
 [/cream cheese|krem peynir|labne/,null,[["Strained yoghurt (labneh/süzme yoğurt), same amount","Süzme yoğurt veya labne, aynı miktarda"],["Mascarpone, same amount","Mascarpone, aynı miktarda"]]],
 [/mascarpone/,null,[["Cream cheese + a splash of cream","Krem peynir + biraz krema"],["Strained yoghurt + a little butter","Süzme yoğurt + az tereyağı"]]],
 [/ricotta|\blor\b/,null,[["Cottage cheese (drained, blended smooth)","Süzülmüş süzme peynir (pürüzsüz çırpılmış)"],["Lor peyniri, same amount","Lor peyniri, aynı miktarda"]]],
 [/yoghurt|yogurt|yoğurt/,null,[["Sour cream, same amount","Ekşi krema, aynı miktarda"],["Kefir or ayran (thinner result)","Kefir veya ayran (daha akışkan olur)"],["1 cup milk + 1 tbsp lemon juice (rest 10 min)","1 su bardağı süt + 1 yemek kaşığı limon suyu (10 dk beklet)"]]],
 [/coconut milk|coconut cream|hindistan ?cevizi s/,null,[["Whole milk or cream (less rich, no coconut flavour)","Tam yağlı süt veya krema (daha az yoğun, hindistancevizi tadı olmaz)"],["Cashew cream (blended soaked cashews + water)","Kaju kreması (ıslatılmış kaju + su)"]]],
 [/cream|krema|kaymak/,/ice cream|cream of tartar|cream cheese|sour cream|coconut/,[["¾ cup milk + ⅓ cup melted butter per 1 cup cream","1 su bardağı krema yerine ¾ bardak süt + ⅓ bardak eritilmiş tereyağı"],["Full-fat plain yoghurt, same amount (don’t boil hard)","Tam yağlı yoğurt, aynı miktarda (sert kaynatma)"]]],
 [/\bmilk\b|\bsüt\b/,/coconut|condensed|buttermilk|milk chocolate/,[["Oat, soy or almond milk, same amount","Yulaf, soya veya badem sütü, aynı miktarda"],["Water + a little butter or oil (savoury dishes)","Su + az tereyağı veya yağ (tuzlu yemeklerde)"]]],
 [/\begg|yumurta/,/eggplant|egg noodle|egg white wash/,[["Per egg (baking): 1 tbsp ground flax + 3 tbsp water","Her yumurta için (hamur işi): 1 yemek kaşığı öğütülmüş keten tohumu + 3 yemek kaşığı su"],["Per egg: ¼ cup yoghurt or unsweetened apple purée","Her yumurta için: ¼ bardak yoğurt veya şekersiz elma püresi"],["As a binder: 2 tbsp flour/starch + 2 tbsp water","Bağlayıcı olarak: 2 yemek kaşığı un/nişasta + 2 yemek kaşığı su"]]],
 [/lemon juice|limon suyu|juice of .*lemon/,null,[["Vinegar, half the amount","Sirke, yarı miktarında"],["Lime juice, same amount","Misket limonu suyu, aynı miktarda"],["A pinch of citric acid (limon tuzu) in a little water","Az suda bir tutam limon tuzu"]]],
 [/rice vinegar|pirinç sirkesi/,null,[["Apple cider or white vinegar + a pinch of sugar","Elma sirkesi veya beyaz sirke + bir tutam şeker"]]],
 [/vinegar|sirke/,null,[["Lemon juice, same amount","Limon suyu, aynı miktarda"],["Another mild vinegar (apple, white wine)","Başka bir hafif sirke (elma, beyaz şarap)"]]],
 [/red wine|kırmızı şarap/,null,[["Beef/veg stock + 1 tbsp vinegar or pomegranate molasses","Et/sebze suyu + 1 yemek kaşığı sirke veya nar ekşisi"],["Unsweetened grape or pomegranate juice","Şekersiz üzüm veya nar suyu"]]],
 [/wine|şarap|sherry|marsala/,/vinegar/,[["Stock + a splash of lemon juice or vinegar","Et/tavuk suyu + biraz limon suyu veya sirke"]]],
 [/tomato paste|salça/,null,[["3 tbsp tomato sauce simmered down per 1 tbsp paste","1 yemek kaşığı salça yerine 3 yemek kaşığı domates sosu (kısılana kadar kaynat)"],["Ketchup, 2× the amount (it’s sweeter)","Ketçap, 2 katı miktarında (daha tatlıdır)"]]],
 [/tomato sauce|passata|domates sos/,null,[["1 tbsp tomato paste + 3 tbsp water per 4 tbsp sauce","4 yemek kaşığı sos yerine 1 yemek kaşığı salça + 3 yemek kaşığı su"]]],
 [/canned tomato|tinned tomato|chopped tomato|konserve domates|crushed tomato/,null,[["Fresh tomatoes, peeled/grated and cooked down 10 min","Taze domates, rendelenmiş ve 10 dk kısık ateşte pişirilmiş"]]],
 [/brown sugar|esmer şeker/,null,[["White sugar + 1 tbsp molasses (pekmez) per cup","1 bardak beyaz şeker + 1 yemek kaşığı pekmez"]]],
 [/\bsugar\b|şeker|caster|icing/,/sugar snap|snap pea|şeker pancar/,[["Honey, ¾ of the amount (reduce other liquid a little)","Bal, miktarın ¾’ü kadar (diğer sıvıyı biraz azalt)"],["Brown sugar, same amount","Esmer şeker, aynı miktarda"],["Grape molasses (pekmez), ¾ of the amount","Pekmez, miktarın ¾’ü kadar"]]],
 [/honey|\bbal\b/,/honeydew/,[["Maple or agave syrup, same amount","Akçaağaç veya agav şurubu, aynı miktarda"],["Sugar dissolved in warm water (1:1)","Ilık suda çözülmüş şeker (1:1)"]]],
 [/cornflour|corn flour|cornstarch|corn starch|mısır nişasta/,null,[["Potato starch, same amount","Patates nişastası, aynı miktarda"],["Plain flour, double the amount","Un, 2 katı miktarında"]]],
 [/baking powder|kabartma tozu/,null,[["Per 1 tsp: ¼ tsp baking soda + ½ tsp lemon juice or vinegar","1 çay kaşığı yerine ¼ çay kaşığı karbonat + ½ çay kaşığı limon suyu veya sirke"]]],
 [/baking soda|bicarb|karbonat/,null,[["Baking powder, 3× the amount (and cut salt slightly)","Kabartma tozu, 3 katı miktarında (tuzu biraz azalt)"]]],
 [/yeast|maya/,null,[["Fresh yeast = 3× the weight of dry yeast","Yaş maya = kuru mayanın 3 katı ağırlığında"],["Instant and active dry yeast: swap 1:1 (activate active dry in warm water first)","Instant ve aktif kuru maya 1:1 değişir (aktif kuru mayayı önce ılık suda aç)"]]],
 [/flour|\bun\b/,/cornflour|corn flour|almond flour|coconut flour|rice flour/,[["Wholemeal flour, same amount (denser result)","Tam buğday unu, aynı miktarda (daha yoğun olur)"],["As a thickener: ½ the amount of cornstarch","Kıvam için: yarı miktarında mısır nişastası"]]],
 [/breadcrumb|galeta/,null,[["Crushed crackers or cornflakes","Ezilmiş kraker veya mısır gevreği"],["Rolled oats, blitzed","Öğütülmüş yulaf ezmesi"],["Stale bread, toasted and grated","Bayat ekmek, kızartılıp rendelenmiş"]]],
 [/garlic|sarımsak/,/garlic powder/,[["Per clove: ¼–½ tsp garlic powder","Her diş için: ¼–½ çay kaşığı sarımsak tozu"],["Shallot or chives for a milder note","Daha hafif tat için arpacık soğan veya frenk soğanı"]]],
 [/onion|soğan/,/spring onion|green onion|taze soğan|onion powder/,[["Shallot, same amount (milder)","Arpacık soğan, aynı miktarda (daha hafif)"],["Leek, white part","Pırasa, beyaz kısmı"],["Per medium onion: 1 tbsp onion powder","Her orta boy soğan için: 1 yemek kaşığı soğan tozu"]]],
 [/parsley|maydanoz/,null,[["Fresh coriander or celery leaves","Taze kişniş veya kereviz yaprağı"],["Dried parsley: ⅓ of the amount","Kuru maydanoz: ⅓ miktarında"]]],
 [/coriander|cilantro|kişniş/,/seed|ground|tohum/,[["Flat-leaf parsley + a squeeze of lime","Maydanoz + biraz limon"]]],
 [/basil|fesleğen/,null,[["Fresh oregano or spinach with a pinch of dried oregano","Taze kekik/oregano veya ıspanak + bir tutam kuru oregano"],["Dried basil: ⅓ of the amount","Kuru fesleğen: ⅓ miktarında"]]],
 [/\bmint\b|\bnane\b/,null,[["Fresh parsley + a pinch of dried mint","Maydanoz + bir tutam kuru nane"],["Dried mint: ⅓ of the amount","Kuru nane: ⅓ miktarında"]]],
 [/\bdill\b|dereotu/,null,[["Fennel fronds or tarragon","Rezene yaprağı veya tarhun"],["Dried dill: ⅓ of the amount","Kuru dereotu: ⅓ miktarında"]]],
 [/thyme|kekik|oregano/,null,[["Any of thyme / oregano / marjoram, same amount","Kekik / oregano / mercanköşk, aynı miktarda"]]],
 [/bay leaf|bay leaves|defne/,null,[["A sprig of thyme or a pinch of oregano","Bir dal kekik veya bir tutam oregano"]]],
 [/chilli flake|chili flake|red pepper flake|pul biber|crushed red/,null,[["Cayenne, ¼–½ of the amount (it’s hotter)","Acı toz biber, ¼–½ miktarında (daha acıdır)"],["Fresh chilli, finely chopped","İnce doğranmış taze acı biber"]]],
 [/paprika|toz biber|isot/,null,[["Mild chilli powder, same amount","Hafif acı toz biber, aynı miktarda"],["Pul biber (chilli flakes), same amount","Pul biber, aynı miktarda"]]],
 [/cumin|kimyon/,null,[["Ground coriander + a pinch of caraway","Toz kişniş + bir tutam kimyon otu"],["Chilli powder (it contains cumin), half the amount","Acı toz biber (kimyon içerir), yarı miktarında"]]],
 [/cardamom|kakule|kardamom/,null,[["Cinnamon + a pinch of nutmeg","Tarçın + bir tutam muskat"],["Allspice (yenibahar), same amount","Yenibahar, aynı miktarda"]]],
 [/cinnamon|tarçın/,null,[["Allspice, ½ of the amount","Yenibahar, yarı miktarında"],["Nutmeg, ¼ of the amount","Muskat, ¼ miktarında"]]],
 [/nutmeg|muskat/,null,[["Mace, same amount","Mace (muskat çiçeği), aynı miktarda"],["Allspice or cinnamon, half the amount","Yenibahar veya tarçın, yarı miktarında"]]],
 [/vanilla|vanilya/,null,[["1 sachet vanillin = 1 tsp vanilla extract","1 paket vanilin = 1 çay kaşığı vanilya özütü"]]],
 [/sumac|sumak/,null,[["Lemon zest + a squeeze of lemon juice","Limon kabuğu rendesi + biraz limon suyu"]]],
 [/pomegranate molasses|nar ekşisi/,null,[["1 tbsp lemon juice + ½ tsp honey or sugar","1 yemek kaşığı limon suyu + ½ çay kaşığı bal veya şeker"]]],
 [/soy sauce|soya sos|tamari/,null,[["Tamari (gluten-free), same amount","Tamari (glutensiz), aynı miktarda"],["Worcestershire sauce, same amount","Worcestershire sos, aynı miktarda"],["Salt + a dash of water and a pinch of sugar","Tuz + biraz su ve bir tutam şeker"]]],
 [/fish sauce|balık sos/,null,[["Soy sauce + a squeeze of lime","Soya sosu + biraz limon"]]],
 [/stock|broth|bouillon|et suyu|tavuk suyu|sebze suyu|bulyon/,null,[["Water + 1 stock cube per 2 cups","2 su bardağı su + 1 bulyon küpü"],["Water + a splash of soy sauce and a bay leaf","Su + biraz soya sosu ve defne yaprağı"],["Water + a spoon of tomato paste (tomato-based dishes)","Su + bir kaşık salça (domatesli yemeklerde)"]]],
 [/mayonnaise|mayonez/,null,[["Thick plain yoghurt, same amount","Koyu yoğurt, aynı miktarda"],["Half sour cream, half mustard","Yarı ekşi krema, yarı hardal"]]],
 [/mustard|hardal/,/seed/,[["1 tsp mustard powder + 1 tsp water + a drop of vinegar","1 çay kaşığı hardal tozu + 1 çay kaşığı su + bir damla sirke"],["Horseradish or wasabi, a little","Az miktarda yaban turpu veya wasabi"]]],
 [/tahini|tahin/,null,[["Smooth peanut or almond butter, same amount","Pürüzsüz fıstık veya badem ezmesi, aynı miktarda"],["Ground sesame + a little oil","Öğütülmüş susam + biraz yağ"]]],
 [/pine nut|çam fıstığı/,null,[["Slivered almonds or sunflower seeds","Çiğ badem dilimleri veya ay çekirdeği"],["Walnuts, chopped small","Küçük doğranmış ceviz"]]],
 [/walnut|ceviz/,null,[["Pecans or hazelnuts, same amount","Pekan cevizi veya fındık, aynı miktarda"],["Almonds, same amount","Badem, aynı miktarda"]]],
 [/almond|badem/,/almond (butter|milk|flour)/,[["Hazelnuts or cashews, same amount","Fındık veya kaju, aynı miktarda"]]],
 [/parmesan|parmigiano|grana/,null,[["Pecorino (saltier, use a bit less)","Pecorino (daha tuzlu, biraz az kullan)"],["Aged kaşar, finely grated","İnce rendelenmiş eski kaşar"]]],
 [/feta|beyaz peynir/,null,[["Halloumi or goat’s cheese","Hellim veya keçi peyniri"],["Ricotta salata or salted cottage cheese","Tuzlu lor peyniri"]]],
 [/mozzarella/,null,[["Fresh kaşar or provolone, same amount","Taze kaşar veya provolone, aynı miktarda"]]],
 [/cheddar|kaşar|gruy|emmental/,null,[["Any similar semi-hard melting cheese","Benzer yarı sert, eriyen herhangi bir peynir"]]],
 [/bulgur/,null,[["Couscous, same amount (shorter soak)","Kuskus, aynı miktarda (daha kısa bekler)"],["Rice, same amount (adjust cooking time)","Pirinç, aynı miktarda (pişirme süresini ayarla)"]]],
 [/\brice\b|pirinç|pilav/,/rice vinegar|rice noodle|rice flour|rice wine/,[["Bulgur or couscous (adjust cooking time)","Bulgur veya kuskus (pişirme süresini ayarla)"],["Quinoa, same amount","Kinoa, aynı miktarda"]]],
 [/lentil|mercimek/,null,[["Split peas or other lentils (check cooking time)","Kuru bezelye veya başka bir mercimek (pişirme süresini kontrol et)"]]],
 [/chickpea|nohut/,null,[["White beans (cannellini), same amount","Beyaz fasulye, aynı miktarda"]]],
 [/minced beef|ground beef|beef mince|kıyma|mince/,null,[["Minced lamb or turkey, same amount","Kuzu veya hindi kıyma, aynı miktarda"],["Cooked brown/green lentils (vegetarian)","Haşlanmış kahverengi/yeşil mercimek (vejetaryen)"]]],
 [/chicken breast|tavuk göğs/,null,[["Boneless chicken thighs (juicier, cook a little longer)","Kemiksiz tavuk but (daha sulu, biraz uzun pişer)"],["Turkey breast, same amount","Hindi göğsü, aynı miktarda"]]],
 [/aubergine|eggplant|patlıcan/,null,[["Courgette (zucchini), same amount","Kabak, aynı miktarda"],["Big flat mushrooms","Büyük mantar"]]],
 [/courgette|zucchini|kabak/,/pumpkin|bal kabağı/,[["Aubergine or yellow squash","Patlıcan veya sarı kabak"]]],
 [/spinach|ıspanak/,null,[["Swiss chard (pazı) or kale, same amount","Pazı veya kara lahana, aynı miktarda"]]],
 [/potato|patates/,/sweet potato|tatlı patates/,[["Sweet potato, same amount","Tatlı patates, aynı miktarda"],["Celeriac or parsnip","Kereviz kökü veya yaban havucu"]]],
 [/olive oil|zeytinyağ/,null,[["Sunflower or vegetable oil, same amount (milder flavour)","Ayçiçek veya sıvı yağ, aynı miktarda (tadı daha hafif olur)"]]],
 [/vegetable oil|sunflower oil|sıvı yağ|ayçiçek|canola|corn oil/,null,[["Olive oil, same amount","Zeytinyağı, aynı miktarda"]]],
 [/ginger|zencefil/,/ground|powder|toz/,[["Ground ginger, ¼ of the amount","Zencefil tozu, ¼ miktarında"]]],
 [/\blime\b|misket limon/,null,[["Lemon, same amount","Limon, aynı miktarda"]]]
];
function rule(t){t=String(t||"").toLowerCase();for(const [m,ex,alts] of R){if(m.test(t)){if(ex&&ex.test(t))continue;return alts}}return null}
let open=null;
function bind(){
  const body=$("sheetBody");if(!body||state.tab!=="ing")return;const r=RECIPES.find(x=>x.key===state.open);if(!r)return;
  const ING=L(r,"ing"),lis=body.querySelectorAll("ul.ing > li");
  lis.forEach((li,i)=>{if(li.querySelector(".sub-b"))return;const alts=rule(ING[i]);if(!alts)return;
    const b=document.createElement("button");b.type="button";b.className="sub-b";b.textContent="↔";b.setAttribute("aria-expanded","false");
    b.title=b.ariaLabel=en()?"What can I use instead?":"Yerine ne koyarım?";li.appendChild(b);
    b.onclick=e=>{e.stopPropagation();const ex=li.nextElementSibling;
      if(ex&&ex.classList.contains("sub-p")){ex.remove();b.setAttribute("aria-expanded","false");return}
      body.querySelectorAll(".sub-p").forEach(x=>x.remove());body.querySelectorAll(".sub-b").forEach(x=>x.setAttribute("aria-expanded","false"));
      const p=document.createElement("li");p.className="sub-p";
      p.innerHTML=`<b>${en()?"What can I use instead?":"Yerine ne koyarım?"}</b><ul>${alts.map(a=>`<li>${esc(en()?a[0]:a[1])}</li>`).join("")}</ul><small>${en()?"Taste and texture may change slightly.":"Tat ve doku biraz değişebilir."}</small>`;
      li.insertAdjacentElement("afterend",p);b.setAttribute("aria-expanded","true")}});
}
const _rs3=renderSheet;
renderSheet=function(){_rs3.apply(this,arguments);try{bind()}catch(e){console.error(e)}};
window.__subRule=rule;
})();
