const DATA = [
  {
    id:"tr", name:"Türkiye", flag:"🇹🇷", color:"#A61B29", dark:"#FF9AA5",
    intro:"Anadolu mutfağı bakliyat, sebze ve zeytinyağı etrafında döner. Sofranın başı çorbadır.",
    recipes:[
      {
        title:"Mercimek Çorbası", emoji:"🥣", mins:35, time:"35 dk", serves:"4 kişilik", level:"Kolay",
        desc:"Kırmızı mercimekle yapılan, tereyağlı ve pul biberli klasik lokanta çorbası.",
        yt:"mercimek çorbası tarifi",
        ing:["1 su bardağı kırmızı mercimek","1 adet kuru soğan","1 adet havuç","1 adet patates","1 yemek kaşığı un","1 yemek kaşığı salça","6 su bardağı sıcak su veya et suyu","2 yemek kaşığı tereyağı","1 çay kaşığı pul biber","Tuz, karabiber, kimyon","Servis için limon"],
        steps:["Mercimeği birkaç kez yıkayıp süzün.","Tencerede 1 kaşık tereyağında doğranmış soğanı 3–4 dakika kavurun, unu ekleyip kokusu çıkana kadar karıştırın.","Salçayı ekleyin, ardından küp doğranmış havuç ve patatesi ilave edin.","Mercimek ve sıcak suyu ekleyip kapağı aralık, kısık ateşte 25 dakika pişirin.","Blenderdan geçirin; kıvamı koyuysa biraz sıcak su ekleyin. Tuz, karabiber ve kimyonla tatlandırın.","Kalan tereyağını eritip pul biberi çok kısa kızdırın ve çorbanın üzerine gezdirin. Limonla servis edin."],
        tip:"Pul biberi yağda 10 saniyeden fazla tutmayın; yanarsa acılaşır."
      },
      {
        title:"Karnıyarık", emoji:"🍆", mins:70, time:"70 dk", serves:"4 kişilik", level:"Orta",
        desc:"Kızartılmış patlıcanların içi kıymalı harçla doldurulup fırında pişirilir.",
        yt:"karnıyarık tarifi",
        ing:["6 adet kemer patlıcan","300 g dana kıyma","1 adet kuru soğan","2 diş sarımsak","2 adet sivri biber","2 adet domates","1 yemek kaşığı salça","Kızartma için sıvı yağ","Yarım demet maydanoz","Tuz, karabiber, pul biber","1 su bardağı sıcak su"],
        steps:["Patlıcanları alacalı soyun, tuzlu suda 20 dakika bekletip kurulayın.","Patlıcanları kızgın yağda her yanı yumuşayana kadar kızartın, kağıt havluya alın.","Tavada soğanı kavurun, kıymayı ekleyip suyunu çekene kadar pişirin.","Sarımsak, biber, bir domates ve salçayı ekleyin; baharatlayıp 5 dakika pişirin, maydanozu karıştırın.","Patlıcanları fırın kabına dizin, ortalarını bıçakla yarıp kaşıkla açın ve harcı doldurun.","Üzerlerine domates ve biber dilimleri koyun. Salçalı sıcak suyu kabın dibine dökün.","180°C fırında 25–30 dakika pişirin. Pilav ve yoğurtla servis edin."],
        tip:"Yağ çekmesini azaltmak için patlıcanları fırında yağ sürerek de kızartabilirsiniz."
      }
    ]
  },
  {
    id:"it", name:"İtalya", flag:"🇮🇹", color:"#2E7D4F", dark:"#5CC08A",
    intro:"İtalyan mutfağı az malzemeyi iyi malzemeyle yapar. Tarifler kısa, zamanlama önemlidir.",
    recipes:[
      {
        title:"Spaghetti Carbonara", emoji:"🍝", mins:20, time:"20 dk", serves:"2 kişilik", level:"Orta",
        desc:"Krema yok: sos yumurta sarısı, peynir ve makarna suyuyla kremsi olur.",
        yt:"spaghetti carbonara tarifi",
        ing:["200 g spagetti","100 g guanciale veya dana pastırma/füme et","3 adet yumurta sarısı + 1 bütün yumurta","60 g rendelenmiş pecorino veya parmesan","Bol taze çekilmiş karabiber","Tuz (makarna suyu için)"],
        steps:["Bol tuzlu suda spagettiyi paketteki süreden 1 dakika az haşlayın.","Guancialeyi şeritler halinde kesip yağsız tavada kıtırlaşana kadar kızartın, ocağı kapatın.","Kasede yumurta sarıları, bütün yumurta, peynir ve karabiberi çırpın.","Makarnayı süzüp tavaya alın; yarım kepçe makarna suyu ekleyip karıştırın.","Tava ocaktan alınmışken yumurtalı karışımı dökün ve hızla karıştırın. Gerekirse makarna suyuyla kıvamı açın.","Üzerine peynir ve karabiber serpip hemen servis edin."],
        tip:"Yumurtayı ocağın üzerinde eklemeyin; ısı fazla olursa omlete döner."
      },
      {
        title:"Tiramisu", emoji:"🍰", mins:30, time:"30 dk + 6 saat dinlenme", serves:"6 kişilik", level:"Kolay",
        desc:"Kahveye batırılmış kedi dili ve mascarpone kreması katları.",
        yt:"tiramisu tarifi",
        ing:["250 g mascarpone","3 adet yumurta (taze)","80 g toz şeker","200 g kedi dili bisküvi","300 ml soğumuş sert espresso veya filtre kahve","Üzeri için kakao"],
        steps:["Yumurtaların sarısını ve beyazını ayırın.","Sarıları şekerle açık renk alana kadar çırpın, mascarponeyi ekleyip pürüzsüz olana kadar karıştırın.","Beyazları ayrı kapta sert köpük olana kadar çırpın ve krema karışımına nazikçe katlayın.","Bisküvileri kahveye bir saniye batırıp servis kabına dizin.","Üzerine kremanın yarısını yayın, bir kat daha bisküvi ve kalan kremayı ekleyin.","Buzdolabında en az 6 saat bekletin. Servisten önce kakao eleyin."],
        tip:"Bisküvileri kahvede uzun tutmayın; yumuşayıp dağılır."
      }
    ]
  },
  {
    id:"jp", name:"Japonya", flag:"🇯🇵", color:"#1F4E8C", dark:"#7FA8E6",
    intro:"Japon ev yemekleri dashi, soya sosu ve pirinç üzerine kuruludur; sade ama derin tatlıdır.",
    recipes:[
      {
        title:"Oyakodon", emoji:"🍚", mins:25, time:"25 dk", serves:"2 kişilik", level:"Kolay",
        desc:"Tavuk ve yumuşak yumurtanın tatlı-tuzlu sosla pirinç üzerine döküldüğü kase yemeği.",
        yt:"oyakodon recipe",
        ing:["2 adet tavuk but (kemiksiz)","1 adet kuru soğan","3 adet yumurta","150 ml dashi (veya tavuk suyu)","2 yemek kaşığı soya sosu","2 yemek kaşığı mirin","1 yemek kaşığı şeker","2 porsiyon pişmiş Japon pirinci","Yeşil soğan"],
        steps:["Tavuğu lokma büyüklüğünde, soğanı ince yarım ay doğrayın.","Küçük tavada dashi, soya sosu, mirin ve şekeri kaynatın.","Soğanı ekleyip 3 dakika, ardından tavuğu ekleyip 6–7 dakika pişirin.","Yumurtaları hafifçe çırpın (tam karıştırmayın) ve tavaya iki seferde gezdirin.","Kapağı kapatıp 1 dakika pişirin; yumurta hafif akışkan kalmalı.","Sıcak pirincin üzerine kaydırın, yeşil soğan serpin."],
        tip:"Yumurtayı tamamen pişirmeyin; kasede sıcak pirinçle pişmeye devam eder."
      },
      {
        title:"Miso Çorbası", emoji:"🍜", mins:15, time:"15 dk", serves:"4 kişilik", level:"Kolay",
        desc:"Her Japon öğününe eşlik eden, tofu ve wakame yosunlu hafif çorba.",
        yt:"miso soup recipe",
        ing:["800 ml dashi","3 yemek kaşığı miso ezmesi","150 g tofu","1 yemek kaşığı kuru wakame yosunu","2 dal yeşil soğan"],
        steps:["Wakameyi 5 dakika suda bekletip süzün.","Dashiyi tencerede ısıtın, kaynamaya yakın ocağı kısın.","Tofuyu küp doğrayıp ekleyin, 2 dakika ısıtın.","Misoyu bir kepçe sıcak dashide ezerek eritin ve tencereye geri ekleyin.","Wakameyi ekleyin; çorbayı kaynatmadan ocaktan alın ve yeşil soğanla servis edin."],
        tip:"Miso eklendikten sonra kaynatılırsa aroması kaybolur."
      }
    ]
  },
  {
    id:"mx", name:"Meksika", flag:"🇲🇽", color:"#C2185B", dark:"#F06A9D",
    intro:"Meksika mutfağı mısır, fasulye, acı biber ve limonla canlı ve renkli tatlar üretir.",
    recipes:[
      {
        title:"Guacamole", emoji:"🥑", mins:10, time:"10 dk", serves:"4 kişilik", level:"Kolay",
        desc:"Olgun avokado, lime ve kişnişle hazırlanan taze sos.",
        yt:"guacamole tarifi",
        ing:["3 adet olgun avokado","1 adet lime (veya yarım limon)","Yarım kırmızı soğan","1 adet domates","1 adet jalapeño veya acı sivri biber","Bir avuç taze kişniş","Tuz","Yanına mısır cipsi"],
        steps:["Soğan, domates, biber ve kişnişi çok ince doğrayın.","Avokadoları ikiye kesip çekirdeğini çıkarın, içini kaseye alın.","Çatalla iri parçalar kalacak şekilde ezin.","Lime suyu ve tuzu ekleyin.","Doğranmış malzemeleri karıştırın, tadını kontrol edin ve hemen servis edin."],
        tip:"Bekleyecekse üstünü streçle temas edecek şekilde kapatın; kararmayı geciktirir."
      },
      {
        title:"Tavuklu Quesadilla", emoji:"🌮", mins:25, time:"25 dk", serves:"2 kişilik", level:"Kolay",
        desc:"Tortilla arasında eriyen peynir, baharatlı tavuk ve biber.",
        yt:"chicken quesadilla recipe",
        ing:["4 adet un tortilla (lavaş da olur)","250 g tavuk göğsü","1 adet kırmızı biber","Yarım soğan","150 g kaşar veya cheddar","1 çay kaşığı kimyon","1 çay kaşığı toz kırmızı biber","Tuz, sıvı yağ","Servis için ekşi krema ve salsa"],
        steps:["Tavuğu ince şeritler halinde kesip kimyon, kırmızı biber ve tuzla harmanlayın.","Tavada az yağla tavuğu pişirin, biber ve soğanı ekleyip 4 dakika daha soteleyin.","Tortillanın yarısına peynir, harç ve biraz daha peynir koyup ikiye katlayın.","Yağsız tavada her yüzünü 2–3 dakika, altın rengi olup peynir eriyene kadar pişirin.","Üçgen dilimleyip ekşi krema ve salsa ile servis edin."],
        tip:"Tavayı orta ateşte tutun; yüksek ateşte tortilla yanar, peynir erimez."
      }
    ]
  },
  {
    id:"in", name:"Hindistan", flag:"🇮🇳", color:"#B8860B", dark:"#F2B84B",
    intro:"Hint mutfağında baharatlar yağda uyandırılır; her yemeğin temeli soğan, zencefil ve sarımsaktır.",
    recipes:[
      {
        title:"Butter Chicken", emoji:"🍛", mins:50, time:"50 dk + marine", serves:"4 kişilik", level:"Orta",
        desc:"Marine edilip pişirilen tavuk, tereyağlı ve kremalı domates sosunda.",
        yt:"butter chicken tarifi",
        ing:["600 g tavuk but","1 su bardağı yoğurt","2 yemek kaşığı garam masala","1 yemek kaşığı zencefil-sarımsak ezmesi","1 çay kaşığı zerdeçal","1 çay kaşığı toz kırmızı biber","3 yemek kaşığı tereyağı","1 adet soğan","400 g domates püresi","100 ml krema","1 çay kaşığı şeker","Tuz, taze kişniş"],
        steps:["Tavuğu yoğurt, 1 kaşık garam masala, zencefil-sarımsak, zerdeçal, kırmızı biber ve tuzla en az 1 saat marine edin.","Tavuğu kızgın tavada veya fırın ızgarasında kenarları kızarana kadar pişirin.","Başka tencerede tereyağında soğanı yumuşatın, kalan garam masalayı ekleyin.","Domates püresini ekleyip 15 dakika koyulaşana kadar pişirin; isterseniz blenderdan geçirin.","Krema, şeker ve tavuğu ekleyip 10 dakika kısık ateşte pişirin.","Kişnişle süsleyip pilav veya naan ile servis edin."],
        tip:"Marine süresi uzadıkça tavuk yumuşar; bir gece bekletmek idealdir."
      },
      {
        title:"Dal Tadka", emoji:"🫘", mins:40, time:"40 dk", serves:"4 kişilik", level:"Kolay",
        desc:"Sarı mercimeğin üzerine baharatlı kızgın yağ (tadka) dökülen günlük Hint yemeği.",
        yt:"dal tadka recipe",
        ing:["1 su bardağı sarı mercimek (toor veya mung dal)","4 su bardağı su","Yarım çay kaşığı zerdeçal","1 adet soğan","1 adet domates","2 diş sarımsak","1 parça zencefil","1 çay kaşığı kimyon tohumu","2 adet kuru kırmızı biber","2 yemek kaşığı ghee veya tereyağı","Tuz, taze kişniş"],
        steps:["Mercimeği yıkayın; su, zerdeçal ve tuzla yumuşayıp dağılana kadar 25 dakika haşlayın.","Tavada 1 kaşık ghee ile soğanı pembeleştirin, sarımsak, zencefil ve domatesi ekleyip pişirin.","Bu karışımı mercimeğe ekleyin ve 5 dakika kaynatın.","Tadka için kalan ghee'yi kızdırın, kimyon ve kuru biberi atıp çıtırdamaya başlayınca ocaktan alın.","Kızgın tadkayı mercimeğin üzerine dökün, kişnişle servis edin."],
        tip:"Tadkayı servisten hemen önce yapın; o cızırtı kokunun sırrıdır."
      }
    ]
  }
];

/* ---- Yeni tarifler (mevcut ülkelere) ---- */
DATA[0].recipes.push({
  title:"Aşure", emoji:"🥣", mins:120, time:"2 saat + 1 gece ıslatma", serves:"10 kişilik", level:"Orta",
  desc:"Buğday, bakliyat ve kuru meyvelerle yapılan, komşularla paylaşılan tatlı.",
  yt:"aşure tarifi",
  ing:["1 su bardağı aşurelik buğday","Yarım su bardağı nohut","Yarım su bardağı kuru fasulye","2 su bardağı toz şeker","10 adet kuru kayısı","6 adet kuru incir","Yarım su bardağı kuru üzüm","1 adet portakalın rendelenmiş kabuğu","Süslemek için ceviz, fındık, nar taneleri, tarçın"],
  steps:["Buğday, nohut ve fasulyeyi ayrı kaplarda bir gece suda bekletin.","Buğdayı bol suyla, kapağı kapalı şekilde yumuşayana kadar yaklaşık 1 saat haşlayın.","Nohut ve fasulyeyi ayrı ayrı haşlayıp süzün.","Doğranmış kayısı, incir ve üzümü buğdaya ekleyin, 15 dakika pişirin.","Nohut, fasulye ve şekeri ekleyin; karıştırarak 20 dakika daha kaynatın.","Portakal kabuğunu ekleyip ocaktan alın, kaselere paylaştırın.","Soğuyunca ceviz, fındık, nar ve tarçınla süsleyip komşularınıza da götürün."],
  tip:"Kıvamı sıcakken sulu görünür; soğudukça koyulaşır, fazla pişirmeyin."
});
DATA[1].recipes.push({
  title:"Pizza Margherita", emoji:"🍕", mins:40, time:"40 dk + 2 saat mayalanma", serves:"3 pizza", level:"Orta",
  desc:"Domates, mozzarella ve fesleğen: Napoli'nin en ünlü pizzası.",
  yt:"pizza margherita tarifi",
  ing:["500 g un (tercihen tip 00)","325 ml ılık su","10 g tuz","5 g kuru maya","400 g konserve soyulmuş domates","250 g mozzarella","Birkaç yaprak taze fesleğen","Zeytinyağı"],
  steps:["Mayayı suda eritin, unu ve tuzu ekleyip 10 dakika yoğurun.","Hamuru örtüp oda sıcaklığında 2 saat, iki katına çıkana kadar mayalandırın.","Domatesleri elle ezin, biraz tuz ve zeytinyağıyla tatlandırın. Pişirmeyin.","Fırını tepsisiyle birlikte en yüksek derecede (250–275°C) 30 dakika ısıtın.","Hamuru üçe bölün, elle ortadan kenara doğru açın; kenarlarda kalın bir çerçeve bırakın.","Üzerine ince bir kat domates sosu ve parçalanmış mozzarella koyun.","Kızgın tepsiye aktarıp 7–9 dakika pişirin. Fırından çıkınca fesleğen ve zeytinyağı ekleyin."],
  tip:"Hamuru merdaneyle açmayın; kenardaki hava kabarcıkları pizzanın kabarık kenarını verir."
});

/* ---- Yeni ülkeler ---- */
DATA.push(
{
  id:"fr", name:"Fransa", flag:"🇫🇷", color:"#6D28D9", dark:"#B69CF7",
  intro:"Fransız mutfağı teknik ve sabır demektir: tereyağı, iyi et suyu ve acele etmeden pişirmek.",
  recipes:[
    { title:"Krep", emoji:"🥞", mins:40, time:"40 dk (30 dk dinlenme dahil)", serves:"12 adet", level:"Kolay",
      desc:"İncecik Fransız krepi; tatlı ya da tuzlu doldurulabilir.",
      yt:"krep tarifi",
      ing:["250 g un","3 adet yumurta","500 ml süt","2 yemek kaşığı eritilmiş tereyağı","1 yemek kaşığı şeker","1 tutam tuz","Servis için reçel, çikolata veya limon ve şeker"],
      steps:["Un, şeker ve tuzu kaseye alıp ortasını havuz gibi açın.","Yumurtaları ortaya kırın, sütü yavaş yavaş ekleyerek topaksız çırpın.","Eritilmiş tereyağını ekleyin ve hamuru 30 dakika dinlendirin.","Tavayı orta ateşte ısıtıp kağıt havluyla çok az yağlayın.","Bir kepçe hamur dökün, tavayı döndürerek ince yayın; kenarları kalkınca çevirin.","Diğer yüzünü 30 saniye pişirip istediğiniz dolguyla servis edin."],
      tip:"İlk krep genellikle kötü çıkar; tava ısısı ancak onunla oturur, bu normaldir." },
    { title:"Fransız Soğan Çorbası", emoji:"🧅", mins:75, time:"75 dk", serves:"4 kişilik", level:"Orta",
      desc:"Uzun uzun karamelize edilmiş soğan, et suyu ve üzerinde eritilmiş peynirli ekmek.",
      yt:"fransız soğan çorbası tarifi",
      ing:["1 kg kuru soğan","50 g tereyağı","1 yemek kaşığı un","150 ml beyaz şarap (yerine et suyu ve 1 yemek kaşığı limon suyu)","1,5 l et suyu","1 defne yaprağı, birkaç dal kekik","4 dilim baget ekmek","150 g rendelenmiş gruyère veya kaşar","Tuz, karabiber"],
      steps:["Soğanları ince yarım ay doğrayın.","Tereyağında kısık ateşte, ara ara karıştırarak koyu kahverengi olana kadar 40 dakika karamelize edin.","Unu serpip 1 dakika kavurun, şarabı ekleyip dibindeki kahverengi tabakayı kazıyın.","Et suyu, defne ve kekiği ekleyip 20 dakika kaynatın; tuz ve karabiberle tatlandırın.","Çorbayı fırına dayanıklı kaselere paylaştırın, üzerine kızarmış ekmek ve bolca peynir koyun.","Fırının ızgara ayarında peynir eriyip kızarana kadar 3–4 dakika tutun."],
      tip:"Soğanı hızlandırmak için ateşi açmayın; yanan soğan çorbayı acı yapar." }
  ]
},
{
  id:"cn", name:"Çin", flag:"🇨🇳", color:"#C81E1E", dark:"#F47272",
  intro:"Çin mutfağı bölgeden bölgeye değişir: Sichuan'ın uyuşturan acısından kuzeyin hamur işlerine kadar.",
  recipes:[
    { title:"Kung Pao Tavuk", emoji:"🥜", mins:30, time:"30 dk", serves:"3 kişilik", level:"Orta",
      desc:"Yer fıstığı, kuru biber ve Sichuan biberiyle yüksek ateşte sotelenmiş tavuk.",
      yt:"kung pao chicken recipe",
      ing:["400 g tavuk göğsü veya but","1 yemek kaşığı nişasta (marine için)","Yarım su bardağı kavrulmuş yer fıstığı","8–10 adet kuru kırmızı biber","1 çay kaşığı Sichuan biberi (bulamazsanız karabiber)","3 diş sarımsak, 1 parça zencefil","3 dal yeşil soğan","Sos: 2 yk soya sosu, 1 yk siyah pirinç sirkesi (veya elma sirkesi), 1 yk şeker, 1 çk nişasta, 3 yk su","2 yemek kaşığı sıvı yağ"],
      steps:["Tavuğu küp doğrayıp 1 kaşık soya ve nişastayla 10 dakika marine edin.","Sos malzemelerini bir kasede karıştırın.","Wok'u yüksek ateşte ısıtın, yağda kuru biber ve Sichuan biberini koyulaşana kadar 20 saniye kavurun.","Tavuğu ekleyip beyazlayana kadar 4–5 dakika çevirin.","Sarımsak, zencefil ve yeşil soğanın beyazını ekleyin.","Sosu dökün, parlaklaşıp koyulaşınca fıstık ve yeşil soğanı ekleyip pirinçle servis edin."],
      tip:"Biberler yanarsa yemek acılaşır; koyu kırmızıya dönünce hemen tavuğu ekleyin." },
    { title:"Jiaozi (Çin Mantısı)", emoji:"🥟", mins:90, time:"90 dk", serves:"40 adet", level:"Orta",
      desc:"Kıymalı ve lahanalı iç harçla doldurulan, haşlanan ya da tavada kızartılan mantı.",
      yt:"jiaozi dumplings recipe",
      ing:["300 g un","150 ml ılık su","300 g kıyma (dana veya tavuk)","200 g Çin lahanası veya beyaz lahana","3 dal yeşil soğan","1 parça zencefil","2 yemek kaşığı soya sosu","1 yemek kaşığı susam yağı","Tuz, karabiber","Batırma sosu: siyah sirke, soya sosu, pul biber"],
      steps:["Un ve suyu yoğurup pürüzsüz bir hamur yapın, üzerini örtüp 30 dakika dinlendirin.","Lahanayı ince kıyıp tuzlayın, 10 dakika sonra suyunu sıkın.","Kıyma, lahana, yeşil soğan, rendelenmiş zencefil, soya, susam yağı ve baharatları yoğurun.","Hamuru ceviz büyüklüğünde parçalara bölüp avuç içi kadar ince yuvarlaklar açın.","Ortaya bir kaşık harç koyun, ikiye katlayıp kenarlarını büzerek kapatın.","Kaynayan suya atın; su yeniden kaynayınca yarım bardak soğuk su ekleyin. Bunu iki kez tekrarlayın.","Mantılar yüzeye çıkıp şişince süzün ve sosla servis edin."],
      tip:"Tavada kızartmak için: yağlı tavada altını kızartın, yarım bardak su ekleyip kapağını kapatın ve suyunu çekene kadar pişirin." }
  ]
},
{
  id:"es", name:"İspanya", flag:"🇪🇸", color:"#B45309", dark:"#F5B35C",
  intro:"İspanyol mutfağında zeytinyağı, safran ve paylaşarak yemek öndedir; sofra uzun ve kalabalıktır.",
  recipes:[
    { title:"Paella Valenciana", emoji:"🥘", mins:60, time:"60 dk", serves:"4 kişilik", level:"Orta",
      desc:"Geniş tavada safranla pişen, tavuklu ve fasulyeli Valensiya usulü pilav.",
      yt:"paella valenciana tarifi",
      ing:["600 g tavuk but (parçalı)","200 g taze fasulye","1 su bardağı haşlanmış iri beyaz fasulye","1 adet rendelenmiş domates","1 çay kaşığı tatlı toz kırmızı biber","Bir tutam safran (yoksa yarım çay kaşığı zerdeçal)","300 g kısa taneli pirinç (bomba veya baldo)","1,2 l sıcak tavuk suyu","6 yemek kaşığı zeytinyağı","1 dal biberiye, tuz, limon"],
      steps:["Geniş tavada zeytinyağını ısıtın, tuzlanmış tavukları her tarafı kızarana kadar 10 dakika pişirin.","Taze fasulyeyi ekleyip 5 dakika çevirin.","Tavayı ortalayıp domates ve toz biberi ekleyin, 2 dakika kavurun.","Sıcak suyu, safranı ve beyaz fasulyeyi ekleyip 10 dakika kaynatın; tuzunu ayarlayın.","Pirinci tavaya eşit dağıtın ve bundan sonra hiç karıştırmayın.","Yüksek ateşte 10 dakika, sonra orta-kısık ateşte 8 dakika pişirin; son dakikada biberiyeyi üzerine koyun.","Dipte hafif çıtırtı sesi gelince ocaktan alın, üzerini örtüp 5 dakika dinlendirin ve limonla servis edin."],
      tip:"Dipte oluşan çıtır kabuğa 'socarrat' denir ve paellanın en çok kavga edilen kısmıdır." },
    { title:"Gazpacho", emoji:"🍅", mins:15, time:"15 dk + 2 saat soğutma", serves:"4 kişilik", level:"Kolay",
      desc:"Yaz sıcağında içilen, pişirilmeyen soğuk domates çorbası.",
      yt:"gazpacho tarifi",
      ing:["1 kg olgun domates","1 adet salatalık","1 adet yeşil biber","1 diş sarımsak","50 g bayat ekmek içi","80 ml sızma zeytinyağı","2 yemek kaşığı sirke (tercihen şeri sirkesi)","Tuz","Servis için küp doğranmış salatalık ve biber"],
      steps:["Ekmeği biraz suda ıslatıp sıkın.","Domates, salatalık, biber ve sarımsağı iri doğrayın.","Sebzeleri, ekmeği, sirkeyi ve tuzu blenderdan geçirin.","Motor çalışırken zeytinyağını ince ince ekleyin; çorba kremsi bir renk alır.","İsterseniz süzgeçten geçirin ve buzdolabında en az 2 saat soğutun.","Küp doğranmış sebzeler ve bir damla zeytinyağıyla soğuk servis edin."],
      tip:"Lezzet tamamen domatese bağlıdır; mevsiminde, çok olgun domates kullanın." }
  ]
},
{
  id:"th", name:"Tayland", flag:"🇹🇭", color:"#0F766E", dark:"#4FD1C0",
  intro:"Tay mutfağı her lokmada dört tadı dengeler: ekşi, tatlı, tuzlu ve acı.",
  recipes:[
    { title:"Pad Thai", emoji:"🍤", mins:30, time:"30 dk", serves:"2 kişilik", level:"Orta",
      desc:"Demirhindi soslu, karidesli, yumurtalı ve yer fıstıklı sotelenmiş pirinç eriştesi.",
      yt:"pad thai tarifi",
      ing:["200 g yassı pirinç eriştesi","200 g karides veya tavuk","100 g sert tofu","2 adet yumurta","1 avuç fasulye filizi","3 dal yeşil soğan (veya Çin frenk soğanı)","3 yemek kaşığı ezilmiş yer fıstığı","Sos: 3 yk demirhindi ezmesi, 2 yk balık sosu, 2 yk esmer şeker","2 diş sarımsak, 2 yemek kaşığı sıvı yağ","Servis için lime ve pul biber"],
      steps:["Erişteyi ılık suda 20 dakika bekletip süzün (haşlamayın).","Sos malzemelerini şeker eriyene kadar karıştırın.","Wok'ta yağı ısıtın, sarımsak ve küp tofuyu kızartın, ardından karidesleri 2 dakika pişirin.","Erişteyi ve sosu ekleyip 2–3 dakika çevirin; kuru gelirse bir kaşık su ekleyin.","Malzemeleri kenara itin, boş kısma yumurtaları kırıp karıştırın ve pişince erişteye katın.","Fasulye filizi ve yeşil soğanı ekleyip 30 saniye çevirin. Fıstık, lime ve pul biberle servis edin."],
      tip:"Demirhindi bulamazsanız 2 yk limon suyu ve 1 yk nar ekşisi yakın bir tat verir." },
    { title:"Tom Yum Kung", emoji:"🍲", mins:25, time:"25 dk", serves:"4 kişilik", level:"Kolay",
      desc:"Limon otu, galangal ve acı biberle yapılan ekşi-acı karides çorbası.",
      yt:"tom yum kung recipe",
      ing:["300 g iri karides","1 l su veya tavuk suyu","2 sap limon otu","4 dilim galangal (yoksa zencefil)","5 adet kaffir lime yaprağı","150 g mantar","3 yemek kaşığı balık sosu","3 yemek kaşığı lime suyu","2–4 adet taze acı biber","1 yemek kaşığı nam prik pao (Tay biber salçası, isteğe bağlı)","Bir avuç taze kişniş"],
      steps:["Limon otunu bıçağın sırtıyla ezip parçalara kesin.","Suyu kaynatın; limon otu, galangal ve ezilmiş lime yapraklarını ekleyip 5 dakika kaynatın.","Mantarları ekleyip 2 dakika pişirin.","Karidesleri ekleyin, pembeleşince (2 dakika) ocağı kapatın.","Balık sosu, ezilmiş biber ve varsa nam prik paoyu ekleyin.","Lime suyunu en son, ocak kapalıyken ekleyin; tadını dengeleyip kişnişle servis edin."],
      tip:"Limon otu ve galangal parçaları tat için oradadır, yenmez; kasede kenara ayırın." }
  ]
},
{
  id:"kr", name:"Kore", flag:"🇰🇷", color:"#3730A3", dark:"#9EA2F8",
  intro:"Kore mutfağı fermantasyon üzerine kuruludur: kimchi, gochujang ve soya ezmesi sofradan eksik olmaz.",
  recipes:[
    { title:"Bibimbap", emoji:"🍱", mins:45, time:"45 dk", serves:"2 kişilik", level:"Orta",
      desc:"Pilavın üzerine dizilen sebzeler, et, yumurta ve gochujang; yemeden önce karıştırılır.",
      yt:"bibimbap tarifi",
      ing:["2 porsiyon pişmiş pirinç","150 g ince dilim dana eti veya kıyma","1 demet ıspanak","1 adet havuç","1 adet kabak","1 avuç fasulye filizi","4 adet mantar (tercihen shiitake)","2 adet yumurta","2 yemek kaşığı gochujang","2 yemek kaşığı susam yağı, 2 yemek kaşığı soya sosu","2 diş sarımsak, kavrulmuş susam"],
      steps:["Eti 1 kaşık soya, sarımsak ve susam yağıyla marine edin.","Ispanak ve fasulye filizini ayrı ayrı 1 dakika haşlayıp sıkın; biraz tuz ve susam yağıyla harmanlayın.","Havuç, kabak ve mantarı jülyen doğrayıp her birini ayrı ayrı az yağda 2 dakika soteleyin.","Eti yüksek ateşte suyunu çekene kadar pişirin.","Yumurtaları sarısı akışkan kalacak şekilde göz pişirin.","Kaselere pirinci koyun, üstüne malzemeleri renk renk dizin, ortaya yumurtayı ve gochujangı koyun.","Susam serpin, masada hepsini iyice karıştırarak yiyin."],
      tip:"Taş kasede (dolsot) yaparsanız kaseyi önceden ısıtıp susam yağı sürün; dipteki pirinç çıtırlaşır." },
    { title:"Tteokguk", emoji:"🍥", mins:40, time:"40 dk", serves:"4 kişilik", level:"Kolay",
      desc:"Dilimlenmiş pirinç keki, et suyu ve yumurtayla yapılan Kore yeni yıl çorbası.",
      yt:"tteokguk recipe",
      ing:["400 g dilimlenmiş pirinç keki (tteok)","200 g dana eti (döş veya kontrfile)","1,5 l su","2 adet yumurta","2 dal yeşil soğan","2 diş sarımsak","1 yemek kaşığı soya sosu","1 yaprak kurutulmuş yosun (gim), ufalanmış","Tuz, karabiber, susam yağı"],
      steps:["Pirinç keklerini 20 dakika soğuk suda bekletin.","Eti suyla birlikte kaynatıp köpüğünü alın, 20 dakika pişirin; eti çıkarıp ince didin.","Et suyuna sarımsak ve soya ekleyin, tuzla tatlandırın.","Pirinç keklerini ekleyip yüzeye çıkana ve yumuşayana kadar 5 dakika pişirin.","Çırpılmış yumurtayı ince bir iplik gibi gezdirin ve karıştırmadan 1 dakika bekleyin.","Kaselere alın; didilmiş et, yeşil soğan, yosun ve bir damla susam yağıyla servis edin."],
      tip:"Kurumuş pirinç keki kullanıyorsanız ıslatma süresini bir saate çıkarın." }
  ]
}
);

/* ---- Hikâyeler ---- */
const STORIES={
  "Mercimek Çorbası":{legend:false,story:"Mercimek, Bereketli Hilal'de, yani bugünkü Güneydoğu Anadolu ve Mezopotamya'da insanlığın ilk evcilleştirdiği bitkilerden biridir. Tevrat'taki anlatıda Esav, ilk oğul olma hakkını kardeşi Yakup'a bir kase kırmızı mercimek yemeği karşılığında satar. Ucuz, besleyici ve herkesin sofrasına uygun olduğu için Osmanlı'dan bugüne esnaf lokantalarının ve hastane sofralarının vazgeçilmezidir."},
  "Karnıyarık":{legend:false,story:"Osmanlı saray mutfağında patlıcan o kadar sevilirdi ki onu 'sebzelerin sultanı' diye anarlardı; saray kayıtlarında onlarca patlıcan yemeği geçer. Karnıyarık'ın etsiz, zeytinyağlı kardeşi İmam Bayıldı'dır. Adının, yemeği tadan bir imamın lezzetten bayılmasından ya da karısının çeyizindeki zeytinyağının hepsinin bu yemeğe gittiğini öğrenince bayılmasından geldiği anlatılır."},
  "Aşure":{legend:true,story:"Halk anlatısına göre Nuh Tufanı sona erip gemi Ağrı Dağı'na oturduğunda, geride kalan erzak bir kazanda karıştırılıp pişirildi ve ilk aşure böyle doğdu. Aşure, Hicri takvimin ilk ayı olan Muharrem'de pişirilir; Alevi ve Bektaşi geleneğinde Kerbela yasının ardından yapılır. En önemli kuralı paylaşmaktır: kazan kaynayınca kaseler komşulara, akrabalara ve yoksullara dağıtılır. Bu yüzden bolluk, birlik ve komşuluğun simgesi sayılır."},
  "Spaghetti Carbonara":{legend:true,story:"Carbonara sanıldığı kadar eski değildir; yazılı kaynaklarda ilk kez 1950'lerde görünür. En yaygın açıklamaya göre II. Dünya Savaşı sonunda Roma'daki Amerikan askerlerinin tayınındaki yumurta tozu ve pastırma, İtalyan aşçıların elinde makarnayla buluştu. Adının Apenin dağlarındaki kömür işçilerinden (carbonari) ya da tabağa serpilen bol karabiberin kömür tozuna benzemesinden geldiği de söylenir."},
  "Tiramisu":{legend:true,story:"Adı İtalyanca 'beni canlandır, beni yukarı kaldır' anlamına gelir. Bugünkü haliyle 1960'ların sonu ile 1970'lerde Treviso'daki Le Beccherie restoranında ortaya çıktığı kabul edilir. Komşu Friuli bölgesi de kökeni sahiplenir; iki bölge arasındaki 'tiramisu kimin?' tartışması İtalya'da hâlâ şakayla karışık sürer."},
  "Pizza Margherita":{legend:true,story:"Ünlü hikâyeye göre 1889'da Napoli'yi ziyaret eden Kraliçe Margherita için pizzacı Raffaele Esposito, yeni birleşmiş İtalya'nın bayrak renklerini taşıyan bir pizza hazırladı: kırmızı domates, beyaz mozzarella ve yeşil fesleğen. Pizzaya kraliçenin adı verildi. Tarihçiler benzer pizzaların bundan önce de yapıldığını gösterse de hikâye pizzayı ulusal bir simgeye dönüştürdü. Napoli pizzacılarının sanatı 2017'de UNESCO Somut Olmayan Kültürel Miras listesine girdi."},
  "Oyakodon":{legend:true,story:"Adı 'ebeveyn ve çocuk kasesi' demektir, çünkü tavuk ve yumurtası aynı kasede buluşur. Tokyo'da 1760'tan beri açık olan Tamahide restoranı, kendi anlatımına göre yemeğin 1891'de orada, müşterilerin tavuk güveci artıklarını yumurtayla pilavın üzerine dökmesinden doğduğunu söyler. Bugün hâlâ önünde uzun kuyruklar oluşur."},
  "Miso Çorbası":{legend:false,story:"Miso çorbası, Japon öğününün temeli olan 'ichijū sansai' (bir çorba, üç yan yemek) düzeninin çorbasıdır ve yüzyıllardır neredeyse her sofraya gelir. Miso dayanıklı ve besleyici olduğu için samurayların seferlere kurutulmuş miso taşıdığı anlatılır. Japon geleneksel mutfak kültürü washoku, 2013'te UNESCO listesine girdi."},
  "Guacamole":{legend:true,story:"Adı Aztek dili Nahuatl'daki ahuacamolli, yani 'avokado sosu' kelimesinden gelir. Aztekler avokadoyu bereket ve güçle ilişkilendirirdi. 16. yüzyılda Meksika'ya gelen İspanyollar bu yeşil sosu şaşkınlıkla kayda geçirdi. Geleneksel Meksika mutfağı, 2010'da UNESCO listesine giren ilk ulusal mutfaklardan biri oldu."},
  "Tavuklu Quesadilla":{legend:false,story:"Mısır tortillası Mezoamerika'da binlerce yıllıktır, ama peynir Meksika'ya 16. yüzyılda İspanyolların getirdiği inek ve keçilerle geldi. Quesadilla bu iki dünyanın buluşmasıdır; adı İspanyolca 'queso' (peynir) kelimesinden türer. Mexico City'de peynirsiz quesadilla istemenin mümkün olması, Meksikalıların kendi aralarında sevdiği bir şakadır."},
  "Butter Chicken":{legend:true,story:"1950'lerde Delhi'deki Moti Mahal restoranında doğduğu kabul edilir. Fikir basitti: tandırda pişip kuruyan tavuk parçalarını tereyağlı, kremalı bir domates sosunda yeniden canlandırmak. Ancak yemeğin gerçek mucidinin kim olduğu o kadar önemli hale geldi ki, 2024'te Moti Mahal'in sahipleri ile rakip bir restoran zinciri arasındaki anlaşmazlık Delhi Yüksek Mahkemesi'ne taşındı."},
  "Dal Tadka":{legend:false,story:"Dal, yani mercimek ve bakliyat, Hint mutfağının ve özellikle vejetaryen nüfusun temel protein kaynağıdır; Hindistan dünyanın en büyük bakliyat üreticisidir. Mercimekli pilav anlamına gelen 'dal chawal', milyonlarca Hintli için tek kelimeyle ev yemeği demektir. 'Tadka' ise baharatları kızgın yağda uyandırıp yemeğin üstüne dökme tekniğidir."},
  "Krep":{legend:true,story:"Krep Fransa'da 2 Şubat'taki Chandeleur (Mum Bayramı) ile özdeşleşmiştir. Gelenek şudur: sol elinizde bir madeni para tutarken sağ elinizle tavadaki krepi havaya atıp çevirebilirseniz, yıl boyunca bolluk içinde olacağınıza inanılır. Yuvarlak, altın rengi krepin kış sonunda güneşi ve baharın dönüşünü simgelediği söylenir. Kökeni Bretanya'nın karabuğday galetlerine dayanır."},
  "Fransız Soğan Çorbası":{legend:true,story:"Soğan çorbası yüzyıllarca yoksulların yemeğiydi; soğan ucuzdu ve her yerde yetişirdi. Bir efsaneye göre Kral XV. Louis, av köşkünde gece acıkınca elde kalan soğan, tereyağı ve şampanyayla bu çorbayı kendi yaptı. Modern hali ise Paris'in ünlü toptancı hali Les Halles'da doğdu: gece boyunca çalışan hamallar ve sabaha karşı eğlenceden dönenler, sıcak soğan çorbası için aynı masalarda buluşurdu."},
  "Kung Pao Tavuk":{legend:true,story:"Yemek, adını 19. yüzyılda Qing Hanedanı döneminde Sichuan valisi olan Ding Baozhen'den alır. Ding'e 'Gongbao' (saray muhafızı) unvanı verilmişti ve bu yemeği çok sevdiği anlatılır. Kültür Devrimi sırasında imparatorluk unvanını hatırlattığı için yemeğin adı değiştirildi, yıllar sonra eski adına kavuştu. Batı'da en çok bilinen Çin yemeklerinden biri olmasına karşın asıl hali Sichuan biberiyle dili uyuşturan bir acılıktadır."},
  "Jiaozi (Çin Mantısı)":{legend:true,story:"Kuzey Çin'de Yeni Yıl gecesi ailece jiaozi yapılır. Mantıların şekli eski Çin'de para olarak kullanılan gümüş külçelere benzediği için bereket getirdiğine inanılır; bazı aileler içlerinden birine madeni para saklar ve onu bulan yıl boyu şanslı sayılır. Bir halk anlatısına göre mantıyı, kışın soğuktan kulakları donan köylüler için kulak şeklinde yapan kişi Han döneminin ünlü hekimi Zhang Zhongjing'tir."},
  "Paella Valenciana":{legend:true,story:"Paella, Valensiya yakınındaki Albufera gölünün pirinç tarlalarında, 19. yüzyılda tarım işçilerinin öğle yemeğiydi: tarlada, portakal ağacı dallarıyla yakılan ateşte, ellerinin altındaki tavuk, tavşan, fasulye ve pirinçle pişirilirdi. Adı, Latince 'patella'dan gelen ve tava anlamına gelen kelimeden türer. Bölgeye pirinci getirenler Endülüs Müslümanlarıdır. Valensiyalılar için gerçek paellada deniz ürünü olmaz."},
  "Gazpacho":{legend:false,story:"Gazpacho, Endülüs'ün kavurucu yazında tarlada çalışanların serinletici yemeğiydi. Kökeni Roma ve Endülüs dönemlerine uzanan, ekmek, zeytinyağı, sarımsak ve sirkeyle yapılan soğuk çorbalara dayanır. Bugün ona rengini veren domates ve biber ise İspanya'ya ancak Kolomb'un seferlerinden sonra, Amerika'dan geldi."},
  "Pad Thai":{legend:true,story:"Pad Thai'nin ünü devlet politikasından gelir. Ülkenin adı 1939'da Siam'dan Tayland'a çevrildiğinde, Başbakan Plaek Phibunsongkhram ulusal kimliği güçlendirmek için pirinç eriştesiyle yapılan bu yemeği yaygınlaştırdı. Hükümet tarifleri dağıttı ve seyyar satıcıları destekledi. Amaç hem Tay kimliğini simgeleyen bir yemek yaratmak hem de pirinç ihracatını korumaktı."},
  "Tom Yum Kung":{legend:true,story:"Tayland'ın belki de en tanınan çorbası olan Tom Yum Kung, Aralık 2024'te UNESCO Somut Olmayan Kültürel Miras listesine alındı. Adı 'kaynatılmış, karıştırılmış karides' anlamına gelir. Nehir kenarındaki toplulukların, bahçede yetişen limon otu, galangal ve kaffir lime ile tatlı su karideslerini buluşturduğu bu çorba, Tay mutfağının dört tadını tek kasede toplar."},
  "Bibimbap":{legend:false,story:"Bibimbap 'karıştırılmış pilav' demektir. Bir geleneğe göre Kore yeni yılı öncesinde, eski yıldan kalan yiyecekleri bitirmek için artık sebzeler pilavla karıştırılırdı. Jeonju kenti bibimbabıyla ünlüdür. Tabağa dizilen beş renk, Doğu Asya'daki beş element anlayışını ve dengeyi temsil eder."},
  "Tteokguk":{legend:true,story:"Tteokguk, Kore yeni yılı Seollal'in sabahında yenir. Beyaz pirinç kekleri temizliği ve yeni bir başlangıcı simgeler; eski paralara benzeyen yuvarlak dilimlerin bereket getirdiğine inanılır. En sevilen inanışa göre bir kase tteokguk yiyen bir yaş büyür. Bu yüzden Korelilerin yaş sormanın şakacı bir yolu vardır: 'Kaç kase tteokguk yedin?'"}
};
DATA.forEach(c=>c.recipes.forEach(r=>Object.assign(r,STORIES[r.title]||{legend:false,story:""})));
DATA.forEach(c=>{
  // refresh palette so colours stay distinct across ten countries
  const pal={jp:["#0369A1","#6CC3F2"],in:["#C2410C","#FB9A5B"]};
  if(pal[c.id]){c.color=pal[c.id][0];c.dark=pal[c.id][1];}
});
const ICON_CLOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const ICON_USER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
const ICON_BAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20v-5M12 20V9M19 20V4"/></svg>';
const ICON_HEART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 4 4 7.6 4c2 0 3.4 1.1 4.4 2.5C13 5.1 14.4 4 16.4 4 20 4 22.4 7.6 21.2 11.1 19.5 15.9 12 20.5 12 20.5Z"/></svg>';
const ICON_YT='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9L15.3 12l-5.6 3.1Z"/></svg>';
const ICON_PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Aynı kısa metinler (başlık, malzeme) her tuşta yeniden normalleştiriliyordu; sonuçlar saklanır */
const _nc=new Map();
const norm=s=>{let v=_nc.get(s);if(v!==undefined)return v;
  v=s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
  if(s.length<=160){if(_nc.size>60000)_nc.clear();_nc.set(s,v)}return v};
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}
    try{if(PROFILE&&String(k).endsWith("@"+PROFILE)&&typeof sbSchedule==="function")sbSchedule()}catch(e){}}
};

/* ---- English content ---- */
const EN_COUNTRY={
  tr:{name:"Türkiye",intro:"Anatolian cooking revolves around pulses, vegetables and olive oil. Every proper meal starts with soup."},
  it:{name:"Italy",intro:"Italian cooking makes a few ingredients go a long way. Recipes are short; timing is everything."},
  jp:{name:"Japan",intro:"Japanese home cooking is built on dashi, soy sauce and rice: simple, but deep in flavour."},
  mx:{name:"Mexico",intro:"Mexican cooking turns corn, beans, chillies and lime into bright, lively flavours."},
  in:{name:"India",intro:"In Indian cooking, spices are woken up in hot fat; onion, ginger and garlic are the base of almost everything."},
  fr:{name:"France",intro:"French cooking means technique and patience: butter, good stock and never rushing."},
  cn:{name:"China",intro:"Chinese food changes from region to region, from Sichuan's numbing heat to the dumplings of the north."},
  es:{name:"Spain",intro:"Spanish cooking puts olive oil, saffron and shared plates first; the table is long and crowded."},
  th:{name:"Thailand",intro:"Thai cooking balances four tastes in every bite: sour, sweet, salty and hot."},
  kr:{name:"Korea",intro:"Korean cooking is built on fermentation: kimchi, gochujang and soybean paste are always on the table."}
};
const EN_LEVEL={"Kolay":"Easy","Orta":"Medium","Zor":"Hard"};
const EN_RECIPES={
"Mercimek Çorbası":{title:"Red Lentil Soup",time:"35 min",serves:"4 people",yt:"turkish red lentil soup recipe",
 desc:"The classic Turkish restaurant soup of red lentils, finished with butter and chilli flakes.",
 ing:["1 cup red lentils","1 onion","1 carrot","1 potato","1 tbsp flour","1 tbsp tomato paste","6 cups hot water or stock","2 tbsp butter","1 tsp chilli flakes (pul biber)","Salt, black pepper, cumin","Lemon, to serve"],
 steps:["Rinse the lentils a few times and drain.","Soften the chopped onion in 1 tbsp butter for 3–4 minutes, then stir in the flour until it smells toasty.","Add the tomato paste, then the diced carrot and potato.","Add the lentils and hot water and simmer, lid ajar, for 25 minutes.","Blend until smooth, adding hot water if too thick. Season with salt, pepper and cumin.","Melt the remaining butter, sizzle the chilli flakes very briefly and drizzle over the soup. Serve with lemon."],
 tip:"Keep the chilli flakes in the butter for no more than 10 seconds; if they burn they turn bitter.",
 story:"Lentils were among the first crops ever domesticated, in the Fertile Crescent that spans today's south-eastern Türkiye and Mesopotamia. In the Book of Genesis, Esau sells his birthright to his brother Jacob for a bowl of red lentil stew. Cheap, nourishing and fit for any table, it has been a staple of Turkish tradesmen's canteens and hospital trays from Ottoman times to today."},
"Karnıyarık":{title:"Karnıyarık (Stuffed Aubergine)",time:"70 min",serves:"4 people",yt:"karniyarik recipe",
 desc:"Fried aubergines split open, filled with spiced minced meat and baked.",
 ing:["6 slender aubergines","300 g minced beef","1 onion","2 garlic cloves","2 long green peppers","2 tomatoes","1 tbsp tomato paste","Oil, for frying","Half a bunch of parsley","Salt, black pepper, chilli flakes","1 cup hot water"],
 steps:["Peel the aubergines in stripes, soak in salted water for 20 minutes and pat dry.","Fry the aubergines in hot oil until soft on all sides and drain on paper towels.","Fry the onion, add the mince and cook until the liquid has evaporated.","Add the garlic, pepper, one tomato and the tomato paste; season and cook for 5 minutes, then stir in the parsley.","Lay the aubergines in a baking dish, slit them lengthwise, open them with a spoon and fill with the mince.","Top with slices of tomato and pepper. Pour the paste-tinted hot water into the bottom of the dish.","Bake at 180°C for 25–30 minutes. Serve with rice and yoghurt."],
 tip:"To use less oil, brush the aubergines with oil and roast them in the oven instead of frying.",
 story:"The Ottoman palace kitchen loved aubergine so much that it was called the 'sultan of vegetables', and palace records list dozens of aubergine dishes. Karnıyarık's meatless, olive-oil sibling is İmam Bayıldı, 'the imam fainted'. The story goes that an imam fainted either from the sheer taste or on learning that all of his wife's dowry of olive oil had gone into the dish."},
"Aşure":{title:"Aşure (Noah's Pudding)",time:"2 hours + overnight soaking",serves:"10 people",yt:"asure noah's pudding recipe",
 desc:"A sweet pudding of wheat, pulses and dried fruit, made to be shared with the neighbours.",
 ing:["1 cup hulled wheat","Half a cup chickpeas","Half a cup white beans","2 cups sugar","10 dried apricots","6 dried figs","Half a cup raisins","Grated zest of 1 orange","Walnuts, hazelnuts, pomegranate seeds and cinnamon, to garnish"],
 steps:["Soak the wheat, chickpeas and beans overnight in separate bowls.","Boil the wheat in plenty of water, lid on, until soft, about 1 hour.","Boil the chickpeas and beans separately and drain.","Add the chopped apricots, figs and raisins to the wheat and cook for 15 minutes.","Add the chickpeas, beans and sugar and simmer for 20 more minutes, stirring.","Stir in the orange zest, take off the heat and ladle into bowls.","Once cool, garnish with walnuts, hazelnuts, pomegranate and cinnamon, and take some to your neighbours."],
 tip:"It looks runny while hot but thickens as it cools, so don't overcook it.",
 story:"Folk tradition says that when the Flood ended and Noah's Ark came to rest on Mount Ararat, the last of the provisions were mixed together in one pot, and that was the first aşure. It is cooked in Muharram, the first month of the Islamic calendar; in Alevi and Bektashi tradition it is made after the period of mourning for Karbala. Its most important rule is sharing: once the pot is done, bowls go out to neighbours, relatives and the poor. That is why it stands for abundance, unity and neighbourliness."},
"Spaghetti Carbonara":{title:"Spaghetti Carbonara",time:"20 min",serves:"2 people",yt:"spaghetti carbonara recipe",
 desc:"No cream: the sauce turns silky from egg yolks, cheese and pasta water.",
 ing:["200 g spaghetti","100 g guanciale (or pancetta or smoked beef)","3 egg yolks + 1 whole egg","60 g grated pecorino or parmesan","Plenty of freshly ground black pepper","Salt (for the pasta water)"],
 steps:["Cook the spaghetti in well-salted water for 1 minute less than the packet says.","Cut the guanciale into strips and fry in a dry pan until crisp, then turn off the heat.","Whisk the yolks, whole egg, cheese and pepper in a bowl.","Drain the pasta into the pan and toss with half a ladle of pasta water.","With the pan off the heat, pour in the egg mixture and toss quickly. Loosen with pasta water if needed.","Finish with more cheese and pepper and serve straight away."],
 tip:"Never add the egg over direct heat; if it gets too hot it turns into an omelette.",
 story:"Carbonara is younger than people think: it first appears in print in the 1950s. The most common explanation is that at the end of World War II, the powdered egg and bacon in American soldiers' rations met pasta in the hands of Italian cooks in Rome. Others say the name comes from the charcoal workers (carbonari) of the Apennines, or from the black pepper that looks like coal dust on the plate."},
"Tiramisu":{title:"Tiramisu",time:"30 min + 6 hours chilling",serves:"6 people",yt:"tiramisu recipe",
 desc:"Layers of coffee-dipped ladyfingers and mascarpone cream.",
 ing:["250 g mascarpone","3 very fresh eggs","80 g caster sugar","200 g ladyfingers (savoiardi)","300 ml cooled strong espresso or coffee","Cocoa powder, to finish"],
 steps:["Separate the eggs.","Whisk the yolks with the sugar until pale, then beat in the mascarpone until smooth.","Whisk the whites to stiff peaks in a separate bowl and gently fold into the cream.","Dip each ladyfinger in the coffee for one second and lay them in the dish.","Spread over half the cream, add another layer of biscuits and the rest of the cream.","Chill for at least 6 hours. Dust with cocoa just before serving."],
 tip:"Don't leave the biscuits in the coffee too long; they go soggy and fall apart.",
 story:"The name means 'pick me up' or 'cheer me up' in Italian. Its modern form is generally credited to the Le Beccherie restaurant in Treviso in the late 1960s to 1970s. The neighbouring Friuli region also claims it, and the 'whose tiramisu is it?' debate between the two regions still goes on in Italy, half in jest."},
"Pizza Margherita":{title:"Pizza Margherita",time:"40 min + 2 hours rising",serves:"Makes 3 pizzas",yt:"pizza margherita recipe",
 desc:"Tomato, mozzarella and basil: Naples' most famous pizza.",
 ing:["500 g flour (ideally type 00)","325 ml lukewarm water","10 g salt","5 g dried yeast","400 g tinned peeled tomatoes","250 g mozzarella","A few fresh basil leaves","Olive oil"],
 steps:["Dissolve the yeast in the water, add the flour and salt and knead for 10 minutes.","Cover and leave at room temperature for 2 hours, until doubled.","Crush the tomatoes by hand and season with a little salt and olive oil. Don't cook them.","Heat the oven with its tray to the highest setting (250–275°C) for 30 minutes.","Divide the dough into three and stretch each by hand from the centre outwards, leaving a thick rim.","Spread a thin layer of tomato and tear over the mozzarella.","Slide onto the hot tray and bake for 7–9 minutes. Add basil and olive oil as it comes out."],
 tip:"Don't use a rolling pin; the air bubbles in the rim are what make the puffy crust.",
 story:"The famous story goes that in 1889, for Queen Margherita's visit to Naples, pizzaiolo Raffaele Esposito made a pizza in the colours of newly unified Italy's flag: red tomato, white mozzarella and green basil, and named it after the queen. Historians have shown that similar pizzas existed before, but the story turned pizza into a national symbol. The art of the Neapolitan pizzaiuolo was added to UNESCO's Intangible Cultural Heritage list in 2017."},
"Oyakodon":{title:"Oyakodon",time:"25 min",serves:"2 people",yt:"oyakodon recipe",
 desc:"Chicken and soft egg simmered in a sweet-savoury sauce and poured over rice.",
 ing:["2 boneless chicken thighs","1 onion","3 eggs","150 ml dashi (or chicken stock)","2 tbsp soy sauce","2 tbsp mirin","1 tbsp sugar","2 portions cooked Japanese rice","Spring onion"],
 steps:["Cut the chicken into bite-size pieces and slice the onion into thin half-moons.","Bring the dashi, soy sauce, mirin and sugar to the boil in a small pan.","Add the onion and cook for 3 minutes, then the chicken for 6–7 minutes.","Lightly beat the eggs (don't fully mix them) and pour into the pan in two goes.","Cover and cook for 1 minute; the egg should stay slightly runny.","Slide onto the hot rice and scatter with spring onion."],
 tip:"Don't cook the egg all the way; it keeps cooking on the hot rice.",
 story:"The name means 'parent-and-child bowl', because the chicken and its egg meet in the same bowl. Tamahide, a Tokyo restaurant open since 1760, says the dish was born there in 1891, when customers poured the leftovers of their chicken hotpot, bound with egg, over rice. There is still a long queue outside today."},
"Miso Çorbası":{title:"Miso Soup",time:"15 min",serves:"4 people",yt:"miso soup recipe",
 desc:"The light soup of tofu and wakame that comes with almost every Japanese meal.",
 ing:["800 ml dashi","3 tbsp miso paste","150 g tofu","1 tbsp dried wakame seaweed","2 spring onions"],
 steps:["Soak the wakame in water for 5 minutes and drain.","Heat the dashi and turn the heat down just before it boils.","Add the cubed tofu and warm through for 2 minutes.","Dissolve the miso in a ladle of hot dashi and stir it back into the pot.","Add the wakame; take off the heat without boiling and serve with spring onion."],
 tip:"If the soup boils after the miso goes in, it loses its aroma.",
 story:"Miso soup is the soup in 'ichijū sansai' (one soup, three sides), the basic pattern of a Japanese meal, and has come to almost every table for centuries. Because miso keeps well and is nourishing, samurai are said to have carried dried miso on campaign. Washoku, traditional Japanese food culture, was added to the UNESCO list in 2013."},
"Guacamole":{title:"Guacamole",time:"10 min",serves:"4 people",yt:"guacamole recipe",
 desc:"A fresh dip of ripe avocado, lime and coriander.",
 ing:["3 ripe avocados","1 lime (or half a lemon)","Half a red onion","1 tomato","1 jalapeño or hot green chilli","A handful of fresh coriander","Salt","Tortilla chips, to serve"],
 steps:["Chop the onion, tomato, chilli and coriander very finely.","Halve the avocados, remove the stones and scoop the flesh into a bowl.","Mash with a fork, leaving some chunks.","Add the lime juice and salt.","Stir in the chopped ingredients, taste and serve straight away."],
 tip:"If it has to wait, press cling film right onto the surface; it slows the browning.",
 story:"The name comes from ahuacamolli, 'avocado sauce', in Nahuatl, the language of the Aztecs, who linked the avocado with fertility and strength. The Spanish who arrived in Mexico in the 16th century recorded this green sauce with some astonishment. Traditional Mexican cuisine became one of the first national cuisines on the UNESCO list, in 2010."},
"Tavuklu Quesadilla":{title:"Chicken Quesadilla",time:"25 min",serves:"2 people",yt:"chicken quesadilla recipe",
 desc:"Melted cheese, spiced chicken and peppers between tortillas.",
 ing:["4 flour tortillas (or lavash)","250 g chicken breast","1 red pepper","Half an onion","150 g cheddar or other melting cheese","1 tsp ground cumin","1 tsp chilli powder","Salt, oil","Sour cream and salsa, to serve"],
 steps:["Cut the chicken into thin strips and toss with cumin, chilli powder and salt.","Cook the chicken in a little oil, then add the pepper and onion and sauté for 4 more minutes.","Put cheese, filling and a little more cheese on one half of a tortilla and fold it over.","Cook in a dry pan for 2–3 minutes a side, until golden and the cheese has melted.","Cut into wedges and serve with sour cream and salsa."],
 tip:"Keep the pan on medium heat; on high the tortilla burns before the cheese melts.",
 story:"Corn tortillas are thousands of years old in Mesoamerica, but cheese came to Mexico in the 16th century with the cows and goats brought by the Spanish. The quesadilla is where those two worlds meet; the name comes from the Spanish 'queso', cheese. That you can order a quesadilla without cheese in Mexico City is a joke Mexicans love to tell about themselves."},
"Butter Chicken":{title:"Butter Chicken",time:"50 min + marinating",serves:"4 people",yt:"butter chicken recipe",
 desc:"Marinated, charred chicken in a buttery, creamy tomato sauce.",
 ing:["600 g chicken thighs","1 cup yoghurt","2 tbsp garam masala","1 tbsp ginger-garlic paste","1 tsp turmeric","1 tsp chilli powder","3 tbsp butter","1 onion","400 g tomato passata","100 ml cream","1 tsp sugar","Salt, fresh coriander"],
 steps:["Marinate the chicken in the yoghurt, 1 tbsp garam masala, ginger-garlic paste, turmeric, chilli and salt for at least 1 hour.","Cook the chicken in a hot pan or under the grill until charred at the edges.","In another pot, soften the onion in butter and add the rest of the garam masala.","Add the passata and cook for 15 minutes until thick; blend if you like.","Add the cream, sugar and chicken and simmer gently for 10 minutes.","Garnish with coriander and serve with rice or naan."],
 tip:"The longer it marinates, the more tender the chicken; overnight is ideal.",
 story:"It is generally agreed to have been born in the 1950s at the Moti Mahal restaurant in Delhi. The idea was simple: bring dried-out pieces of tandoori chicken back to life in a buttery, creamy tomato sauce. But who actually invented it became important enough that in 2024 a dispute between Moti Mahal's owners and a rival restaurant chain went to the Delhi High Court."},
"Dal Tadka":{title:"Dal Tadka",time:"40 min",serves:"4 people",yt:"dal tadka recipe",
 desc:"An everyday Indian dish of yellow lentils topped with spiced hot fat (tadka).",
 ing:["1 cup yellow lentils (toor or moong dal)","4 cups water","Half a tsp turmeric","1 onion","1 tomato","2 garlic cloves","1 piece of ginger","1 tsp cumin seeds","2 dried red chillies","2 tbsp ghee or butter","Salt, fresh coriander"],
 steps:["Rinse the lentils and boil with the water, turmeric and salt until soft and falling apart, about 25 minutes.","Fry the onion in 1 tbsp ghee until golden, then add the garlic, ginger and tomato and cook down.","Stir this into the lentils and simmer for 5 minutes.","For the tadka, heat the rest of the ghee, add the cumin and dried chillies and take off the heat as soon as they crackle.","Pour the sizzling tadka over the dal and serve with coriander."],
 tip:"Make the tadka right before serving; that sizzle is the secret of the aroma.",
 story:"Dal, meaning lentils and pulses, is the main source of protein in Indian cooking, especially for its large vegetarian population, and India is the world's largest producer of pulses. For millions of Indians, 'dal chawal' (dal and rice) simply means home food. 'Tadka' is the technique of waking spices up in hot fat and pouring them over a dish."},
"Krep":{title:"Crêpes",time:"40 min (incl. 30 min resting)",serves:"Makes 12",yt:"french crepes recipe",
 desc:"Thin French crêpes to fill sweet or savoury.",
 ing:["250 g flour","3 eggs","500 ml milk","2 tbsp melted butter","1 tbsp sugar","A pinch of salt","Jam, chocolate spread or lemon and sugar, to serve"],
 steps:["Put the flour, sugar and salt in a bowl and make a well in the middle.","Crack the eggs into the well and whisk in the milk gradually until there are no lumps.","Add the melted butter and rest the batter for 30 minutes.","Heat a pan over medium heat and wipe it with a tiny bit of oil on kitchen paper.","Pour in a ladle of batter and swirl it thin; flip when the edges lift.","Cook the other side for 30 seconds and serve with your filling."],
 tip:"The first crêpe usually comes out badly; that's how the pan settles its heat, and it's normal.",
 story:"In France the crêpe belongs to La Chandeleur (Candlemas) on 2 February. The custom: if you can flip a crêpe in the pan with your right hand while holding a coin in your left, you'll be prosperous all year. The round, golden crêpe is said to stand for the sun and the return of spring at winter's end. Its roots are in the buckwheat galettes of Brittany."},
"Fransız Soğan Çorbası":{title:"French Onion Soup",time:"75 min",serves:"4 people",yt:"french onion soup recipe",
 desc:"Slowly caramelised onions and stock, topped with bread and melted cheese.",
 ing:["1 kg onions","50 g butter","1 tbsp flour","150 ml white wine (or stock plus 1 tbsp lemon juice)","1.5 l beef stock","1 bay leaf, a few sprigs of thyme","4 slices of baguette","150 g grated Gruyère or other melting cheese","Salt, black pepper"],
 steps:["Slice the onions into thin half-moons.","Caramelise them in butter on low heat, stirring now and then, until deep brown, about 40 minutes.","Sprinkle over the flour and cook for 1 minute, then add the wine and scrape up the brown bits.","Add the stock, bay and thyme and simmer for 20 minutes; season with salt and pepper.","Ladle into ovenproof bowls and top with toasted bread and plenty of cheese.","Put under the grill for 3–4 minutes until the cheese melts and browns."],
 tip:"Don't turn the heat up to speed the onions along; burnt onion makes the soup bitter.",
 story:"For centuries onion soup was food for the poor: onions were cheap and grew everywhere. One legend says King Louis XV, hungry late at night at his hunting lodge, made it himself from the onions, butter and champagne he found there. Its modern form was born in Les Halles, Paris' famous wholesale market, where night-shift porters and revellers heading home at dawn met at the same tables over hot onion soup."},
"Kung Pao Tavuk":{title:"Kung Pao Chicken",time:"30 min",serves:"3 people",yt:"kung pao chicken recipe",
 desc:"Chicken stir-fried over high heat with peanuts, dried chillies and Sichuan pepper.",
 ing:["400 g chicken breast or thigh","1 tbsp cornflour (for the marinade)","Half a cup roasted peanuts","8–10 dried red chillies","1 tsp Sichuan peppercorns (or black pepper)","3 garlic cloves, 1 piece of ginger","3 spring onions","Sauce: 2 tbsp soy sauce, 1 tbsp Chinese black vinegar (or cider vinegar), 1 tbsp sugar, 1 tsp cornflour, 3 tbsp water","2 tbsp oil"],
 steps:["Dice the chicken and marinate with 1 tbsp soy sauce and the cornflour for 10 minutes.","Mix the sauce ingredients in a bowl.","Heat a wok until very hot and fry the dried chillies and Sichuan pepper in the oil for 20 seconds, until darkened.","Add the chicken and stir-fry for 4–5 minutes until white.","Add the garlic, ginger and the white parts of the spring onion.","Pour in the sauce; once glossy and thick, add the peanuts and spring onion greens and serve with rice."],
 tip:"Burnt chillies make the dish bitter; add the chicken as soon as they turn dark red.",
 story:"The dish is named after Ding Baozhen, governor of Sichuan in the 19th century under the Qing dynasty. Ding held the title 'Gongbao' (palace guardian) and is said to have loved this dish. During the Cultural Revolution it was renamed because the title recalled the imperial era, and years later it got its old name back. It is one of the best-known Chinese dishes in the West, but the real thing has a heat that numbs your tongue with Sichuan pepper."},
"Jiaozi (Çin Mantısı)":{title:"Jiaozi (Chinese Dumplings)",time:"90 min",serves:"Makes 40",yt:"jiaozi dumplings recipe",
 desc:"Dumplings filled with pork or beef and cabbage, boiled or pan-fried.",
 ing:["300 g flour","150 ml lukewarm water","300 g minced meat (beef or chicken)","200 g Chinese leaf or white cabbage","3 spring onions","1 piece of ginger","2 tbsp soy sauce","1 tbsp sesame oil","Salt, black pepper","Dipping sauce: black vinegar, soy sauce, chilli flakes"],
 steps:["Knead the flour and water into a smooth dough, cover and rest for 30 minutes.","Finely chop the cabbage, salt it and squeeze out the water after 10 minutes.","Mix the mince, cabbage, spring onion, grated ginger, soy sauce, sesame oil and seasoning.","Divide the dough into walnut-size pieces and roll each into a thin palm-size circle.","Put a spoonful of filling in the middle, fold in half and pleat the edges to seal.","Drop into boiling water; when it returns to the boil add half a cup of cold water. Repeat twice.","When the dumplings float and puff up, drain and serve with the sauce."],
 tip:"To pan-fry: brown the bottoms in an oiled pan, add half a cup of water, cover and cook until the water is gone.",
 story:"In northern China, families make jiaozi together on New Year's Eve. Their shape resembles the silver ingots once used as money, so they are believed to bring wealth; some families hide a coin in one, and whoever finds it is lucky all year. A folk tale credits Zhang Zhongjing, the famous physician of the Han dynasty, with making ear-shaped dumplings for villagers whose ears were frostbitten in winter."},
"Paella Valenciana":{title:"Paella Valenciana",time:"60 min",serves:"4 people",yt:"paella valenciana recipe",
 desc:"Valencian-style rice with chicken and beans, cooked with saffron in a wide pan.",
 ing:["600 g chicken thighs, in pieces","200 g green beans","1 cup cooked large white beans","1 grated tomato","1 tsp sweet paprika","A pinch of saffron (or half a tsp turmeric)","300 g short-grain rice (bomba or similar)","1.2 l hot chicken stock","6 tbsp olive oil","1 sprig rosemary, salt, lemon"],
 steps:["Heat the olive oil in a wide pan and brown the salted chicken on all sides, about 10 minutes.","Add the green beans and fry for 5 minutes.","Push everything to the edges, add the tomato and paprika to the middle and fry for 2 minutes.","Add the hot stock, saffron and white beans and boil for 10 minutes; adjust the salt.","Scatter the rice evenly over the pan and from now on don't stir at all.","Cook on high heat for 10 minutes, then on medium-low for 8 minutes; lay the rosemary on top in the last minute.","When you hear a faint crackle from the bottom, take it off the heat, cover and rest for 5 minutes. Serve with lemon."],
 tip:"The crisp crust that forms on the bottom is called 'socarrat', and it's the most fought-over part of a paella.",
 story:"Paella was the lunch of farm workers in the rice fields of the Albufera lagoon near Valencia in the 19th century, cooked in the field over a fire of orange-tree branches with whatever was at hand: chicken, rabbit, beans and rice. The name comes from the Valencian word for pan, from the Latin 'patella'. Rice was brought to the region by the Moors. For Valencians, a real paella has no seafood."},
"Gazpacho":{title:"Gazpacho",time:"15 min + 2 hours chilling",serves:"4 people",yt:"gazpacho recipe",
 desc:"Cold, uncooked tomato soup for the height of summer.",
 ing:["1 kg ripe tomatoes","1 cucumber","1 green pepper","1 garlic clove","50 g stale bread","80 ml extra virgin olive oil","2 tbsp vinegar (ideally sherry vinegar)","Salt","Diced cucumber and pepper, to serve"],
 steps:["Soak the bread in a little water and squeeze it out.","Roughly chop the tomatoes, cucumber, pepper and garlic.","Blend the vegetables, bread, vinegar and salt.","With the motor running, add the olive oil in a thin stream; the soup turns creamy.","Strain if you like and chill in the fridge for at least 2 hours.","Serve cold with diced vegetables and a drop of olive oil."],
 tip:"The flavour depends entirely on the tomatoes, so use very ripe ones in season.",
 story:"Gazpacho was the cooling meal of labourers in the fields during Andalusia's scorching summers. It descends from cold soups of bread, olive oil, garlic and vinegar going back to Roman and Moorish times. The tomatoes and peppers that give it its colour today only reached Spain from the Americas after Columbus's voyages."},
"Pad Thai":{title:"Pad Thai",time:"30 min",serves:"2 people",yt:"pad thai recipe",
 desc:"Stir-fried rice noodles with tamarind sauce, prawns, egg and peanuts.",
 ing:["200 g flat rice noodles","200 g prawns or chicken","100 g firm tofu","2 eggs","A handful of bean sprouts","3 spring onions (or garlic chives)","3 tbsp crushed peanuts","Sauce: 3 tbsp tamarind paste, 2 tbsp fish sauce, 2 tbsp brown sugar","2 garlic cloves, 2 tbsp oil","Lime and chilli flakes, to serve"],
 steps:["Soak the noodles in warm water for 20 minutes and drain (don't boil them).","Stir the sauce ingredients until the sugar dissolves.","Heat the oil in a wok, fry the garlic and cubed tofu, then cook the prawns for 2 minutes.","Add the noodles and sauce and toss for 2–3 minutes; add a spoonful of water if dry.","Push everything aside, crack the eggs into the space, scramble and fold into the noodles.","Add the bean sprouts and spring onion and toss for 30 seconds. Serve with peanuts, lime and chilli flakes."],
 tip:"No tamarind? 2 tbsp lime juice and 1 tbsp pomegranate molasses give a similar taste.",
 story:"Pad Thai owes its fame to government policy. When the country's name changed from Siam to Thailand in 1939, Prime Minister Plaek Phibunsongkhram promoted this rice-noodle dish to strengthen national identity. The government handed out recipes and supported street vendors. The aim was both to create a dish that symbolised being Thai and to protect rice exports."},
"Tom Yum Kung":{title:"Tom Yum Kung",time:"25 min",serves:"4 people",yt:"tom yum kung recipe",
 desc:"A hot and sour prawn soup with lemongrass, galangal and chilli.",
 ing:["300 g large prawns","1 l water or chicken stock","2 stalks lemongrass","4 slices galangal (or ginger)","5 kaffir lime leaves","150 g mushrooms","3 tbsp fish sauce","3 tbsp lime juice","2–4 fresh chillies","1 tbsp nam prik pao (Thai chilli paste, optional)","A handful of fresh coriander"],
 steps:["Bruise the lemongrass with the back of a knife and cut into pieces.","Bring the water to the boil; add the lemongrass, galangal and torn lime leaves and boil for 5 minutes.","Add the mushrooms and cook for 2 minutes.","Add the prawns and turn off the heat as soon as they turn pink (2 minutes).","Add the fish sauce, crushed chillies and the nam prik pao if using.","Add the lime juice last, with the heat off; balance the taste and serve with coriander."],
 tip:"The lemongrass and galangal are there for flavour, not for eating; set them aside in the bowl.",
 story:"Tom Yum Kung, perhaps Thailand's best-known soup, was added to UNESCO's Intangible Cultural Heritage list in December 2024. The name means 'boiled and mixed prawns'. Created by riverside communities who combined lemongrass, galangal and kaffir lime from their gardens with freshwater prawns, it gathers the four tastes of Thai cooking in one bowl."},
"Bibimbap":{title:"Bibimbap",time:"45 min",serves:"2 people",yt:"bibimbap recipe",
 desc:"Vegetables, meat, egg and gochujang arranged on rice, mixed together before eating.",
 ing:["2 portions cooked rice","150 g thinly sliced beef or mince","1 bunch spinach","1 carrot","1 courgette","1 handful bean sprouts","4 mushrooms (ideally shiitake)","2 eggs","2 tbsp gochujang","2 tbsp sesame oil, 2 tbsp soy sauce","2 garlic cloves, toasted sesame seeds"],
 steps:["Marinate the beef with 1 tbsp soy sauce, garlic and sesame oil.","Blanch the spinach and bean sprouts separately for 1 minute and squeeze dry; season with a little salt and sesame oil.","Cut the carrot, courgette and mushrooms into matchsticks and sauté each separately in a little oil for 2 minutes.","Cook the beef over high heat until the liquid is gone.","Fry the eggs sunny side up, keeping the yolks runny.","Put rice in bowls, arrange the toppings in colourful sections, and put the egg and gochujang in the middle.","Sprinkle with sesame and mix everything well at the table before eating."],
 tip:"In a stone bowl (dolsot), heat the bowl first and brush it with sesame oil; the rice at the bottom goes crisp.",
 story:"Bibimbap means 'mixed rice'. One tradition holds that before the Korean New Year, the leftover vegetables of the old year were mixed with rice to use them up. The city of Jeonju is famous for its bibimbap. The five colours on the plate represent the East Asian idea of the five elements and balance."},
"Tteokguk":{title:"Tteokguk (Rice Cake Soup)",time:"40 min",serves:"4 people",yt:"tteokguk recipe",
 desc:"The Korean New Year soup of sliced rice cakes, beef broth and egg.",
 ing:["400 g sliced rice cakes (tteok)","200 g beef (brisket or sirloin)","1.5 l water","2 eggs","2 spring onions","2 garlic cloves","1 tbsp soy sauce (ideally guk-ganjang)","1 sheet dried seaweed (gim), crumbled","Salt, black pepper, sesame oil"],
 steps:["Soak the rice cakes in cold water for 20 minutes.","Bring the beef and water to the boil, skim, and cook for 20 minutes; lift out the beef and shred it.","Add the garlic and soy sauce to the broth and season with salt.","Add the rice cakes and cook for 5 minutes until they float and soften.","Drizzle in the beaten egg in a thin stream and leave for 1 minute without stirring.","Serve in bowls topped with the shredded beef, spring onion, seaweed and a drop of sesame oil."],
 tip:"If your rice cakes are dried, soak them for an hour instead.",
 story:"Tteokguk is eaten on the morning of Seollal, the Korean New Year. The white rice cakes stand for purity and a fresh start, and the round slices, which look like old coins, are believed to bring prosperity. The favourite belief is that eating a bowl makes you one year older, which is why Koreans have a playful way of asking your age: 'How many bowls of tteokguk have you eaten?'"}
};

/* ---- Nerede yenir / Where to eat ---- */
const WHERE={
 "tr-12":[{n:"Tarihi Sarıyer Muhallebicisi",c:"İstanbul, Sarıyer",tr:"1928'den beri açık; sütlü tatlıları ve börekleriyle Sarıyer'in klasik mahalle muhallebicisi.",en:"Open since 1928; Sarıyer's classic neighbourhood pudding shop, known for its milk puddings and börek."},{n:"Murat Muhallebicisi",c:"İstanbul, Kadıköy",tr:"Kadıköy rıhtımında, fırın sütlaçtan kazandibine ondan fazla sütlü tatlı çeşidi sunan muhallebici.",en:"A pudding shop on the Kadıköy waterfront with more than ten milk puddings, from baked rice pudding to kazandibi."}],
 "tr-11":[{n:"Kanaat Lokantası",c:"İstanbul, Üsküdar",tr:"1933'ten beri açık esnaf lokantası; vitrindeki zeytinyağlılar ve etli-etsiz dolma çeşitleri menünün klasikleri.",en:"A tradesmen's canteen open since 1933; the olive-oil dishes and stuffed vegetables in its display cases are house classics.",ptr:"Orta fiyat ($$)",pen:"Mid-range ($$)"},{n:"Pandeli",c:"İstanbul, Eminönü (Mısır Çarşısı)",tr:"1901'den beri İstanbul mutfağının simgelerinden; dolma çeşitleri öne çıkan yemekleri arasında. Yalnızca 19.00'a kadar açık, pazar kapalı.",en:"A symbol of Istanbul cooking since 1901; its dolma are among its standout dishes. Open only until 7 pm, closed Sundays.",ptr:"Kişi başı ≈ 700 TL",pen:"≈ 700 TL per person"}],
 "tr-10":[{n:"Meşhur Menemenci Dayı",c:"Samsun, Çakallı",tr:"Samsun'un lezzet simgelerinden sayılan Çakallı menemenini yapan yerlerden biri.",en:"One of the places making Çakallı menemen, considered one of Samsun's signature tastes."}],
 "tr-9":[{n:"Şişman Börekçi",c:"Samsun",tr:"Samsun'da Çarşamba keşkeği ve katık böreği için önerilen yerel bir adres.",en:"A local spot in Samsun recommended for Çarşamba-style keşkek and katık böreği."}],
 "tr-7":[{n:"Karaköy Güllüoğlu",c:"İstanbul, Karaköy",tr:"Güllü ailesi 1800'lerden beri Gaziantep'te baklava yapıyor; Karaköy'deki dükkânı 1949'da açıldı. İstanbul baklavasının referans adreslerinden.",en:"The Güllü family has made baklava in Gaziantep since the 1800s; the Karaköy shop opened in 1949 and is one of Istanbul's reference baklava addresses.",ptr:"Kişi başı ≈ 300 TL",pen:"≈ 300 TL per person"},{n:"İmam Çağdaş",c:"Gaziantep",tr:"Hem kebapçı hem baklavacı; Gaziantep'in en bilinen baklava adreslerinden. Kuru baklava, şöbiyet ve havuç dilimi öne çıkıyor.",en:"Both a kebab house and a baklava maker, one of Gaziantep's best-known baklava addresses; known for kuru baklava, şöbiyet and havuç dilimi."},{n:"Tarihi Elmacı Pazarı Güllüoğlu",c:"Gaziantep, Şahinbey",tr:"Tarihi çarşı atmosferinde, klasik tariflere sadık baklavalarıyla bilinen bir baklavacı.",en:"A baklava shop in the historic bazaar, known for sticking to classic recipes."}],
 "tr-6":[{n:"Metanet Lokantası",c:"Gaziantep, Şahinbey (Kozluca)",tr:"Antep ev yemekleriyle ünlü, hep kalabalık bir esnaf lokantası; en ünlüsü sabahları biten beyran çorbası. Ezogelin gibi Antep çorbaları için iyi bir durak, ama günün menüsü değişebilir.",en:"A busy tradesmen's canteen famous for Antep home cooking; its best-known dish is beyran soup, which sells out by late morning. A good stop for Antep soups like ezogelin, though the daily menu varies."}],
 "tr-5":[{n:"Pandeli",c:"İstanbul, Eminönü (Mısır Çarşısı)",tr:"1901'de kuruldu, 1957'den beri Mısır Çarşısı'nın üst katında, turkuaz çinili salonlarda. Michelin Bib Gourmand listesinde; hünkâr beğendisi en ünlü yemeklerinden. Yalnızca 19.00'a kadar açık, pazar kapalı, alkol yok.",en:"Founded in 1901 and above the Spice Bazaar since 1957, in turquoise-tiled rooms. Michelin Bib Gourmand; its hünkâr beğendi is one of its most famous dishes. Open only until 7 pm, closed Sundays, no alcohol.",ptr:"Kişi başı ≈ 700 TL",pen:"≈ 700 TL per person"}],
 "tr-4":[{n:"Kaşıkla",c:"Kayseri",tr:"Kayseri mantısı için şehir rehberlerinde önerilen bir mantıcı. Kayseri mantısı 2009'da coğrafi işaret aldı.",en:"A mantı house recommended in Kayseri city guides. Kayseri mantı received a geographical indication in 2009."},{n:"Gubate",c:"Kayseri",tr:"Kayseri mantısı için önerilen yerel bir restoran.",en:"A local restaurant recommended for Kayseri mantı."},{n:"Aşkana Mantı",c:"İstanbul",tr:"1987'den beri mantı yapan bir İstanbul adresi.",en:"An Istanbul address making mantı since 1987."}],
 "kr-1":[{n:"Gohyang Kalguksu",c:"Seul, Gwangjang Pazarı",tr:"Netflix'in 'Street Food Asia' belgeselinde yer alan bıçakla kesilmiş erişte tezgâhı; menüde sade ve mantılı tteokguk da var.",en:"The knife-cut noodle stall featured in Netflix's 'Street Food Asia'; plain and dumpling tteokguk are on the menu too.",ptr:"Tteokguk ≈ ₩5.000",pen:"Tteokguk ≈ ₩5,000"},{n:"Saebom Tteokguk",c:"Seul, Seodaemun",tr:"Seul'de tteokguk konusunda uzmanlaşmış az sayıdaki restorandan biri; en sevilen çeşidi deniz yosunlu istiridyeli tteokguk.",en:"One of the few Seoul restaurants specialising in tteokguk; the favourite is the seaweed and oyster version.",ptr:"≈ ₩10.000–23.000",pen:"≈ ₩10,000–23,000"}],
 "cn-0":[{n:"Chen Mapo Tofu",c:"Chengdu",tr:"Mapo tofunun doğduğu yer olarak bilinen Chengdu restoranı; Sichuan klasiklerini sunuyor ve Kung Pao tavuğu da övülüyor.",en:"The Chengdu restaurant known as the birthplace of mapo tofu; it serves Sichuan classics and its kung pao chicken is praised too."}],
 "mx-0":[{n:"Restaurante Nicos",c:"Mexico City",tr:"60 yılı aşkın geçmişi olan, masada hazırlanan guacamolesiyle ünlü bir Mexico City kurumu; 2016'da Latin Amerika'nın En İyi 50 Restoranı listesinde 37. oldu.",en:"A Mexico City institution of more than 60 years famous for its tableside guacamole; it ranked 37th on Latin America's 50 Best Restaurants in 2016."}],
 "jp-1":[{n:"MISOJYU",c:"Tokyo, Asakusa",tr:"Miso çorbasını yan yemek değil ana yemek yapan bir dükkân. Organik sebzelerle yapılan beş çeşit miso çorbası ve onigiri sunuyor; Tokyo Skytree'deki Solamachi'de ikinci şubesi var.",en:"A shop that makes miso soup the main dish rather than a side. It serves five kinds of miso soup and onigiri made with organic vegetables, with a second branch at Tokyo Skytree's Solamachi.",ptr:"Kişi başı ≈ ¥1.000–1.999",pen:"≈ ¥1,000–1,999 per person"}],
 "es-1":[{n:"El Pintón",ptr:"Orta–üst fiyat ($$–$$$)",pen:"Mid to upscale ($$–$$$)",c:"Sevilla",tr:"Katedralin birkaç adım ötesinde, Endülüs avlulu şık bir restoran; gazpachoyu kendine özgü bir yorumla sunuyor. Sevilla'da gazpachonun 21 Temmuz'da kutlanan bir günü bile var.",en:"A stylish restaurant with an Andalusian patio steps from the cathedral, serving its own take on gazpacho. Seville even celebrates gazpacho on 21 July."}],
 "mx-1":[{n:"Doña Lucha (Mercado de Coyoacán)",ptr:"Kişi başı ≈ 100 peso veya daha az",pen:"≈ 100 pesos or less per person",c:"Mexico City, Coyoacán",tr:"Frida Kahlo'nun semti Coyoacán'ın pazarında, kızarmış ya da közlenmiş quesadillalarıyla bilinen gösterişsiz bir tezgâh.",en:"A no-frills stall in the market of Coyoacán, Frida Kahlo's neighbourhood, known for fried or griddled quesadillas."},{n:"Quekas (Mercado San Cosme)",ptr:"Uygun fiyat ($)",pen:"Budget ($)",c:"Mexico City, San Rafael",tr:"Şehrin en iyi quesadillalarından bazılarını yapan pazar lokantası. Alt kattaki tezgâhta ayakta, üst katta masada yenebiliyor.",en:"A market eatery making some of the city's best quesadillas. Eat standing at the ground-floor stand or sit upstairs."}],
 "fr-0":[{n:"Breizh Café",ptr:"Kişi başı ≈ 20–40 € · galette ≈ 6,50–16,50 €",pen:"≈ €20–40 per person · galettes ≈ €6.50–16.50",c:"Paris, Le Marais",tr:"Tokyo'da Japonya'nın ilk krepçisini açan Bretonyalı Bertrand Larcher'ın Paris'teki ilk adresi (2006). Organik karabuğday, Bordier tereyağı ve 20'yi aşkın elma şarabı.",en:"The first Paris address (2006) of Breton chef Bertrand Larcher, who opened Japan's first crêperie in Tokyo. Organic buckwheat, Bordier butter and over twenty ciders."}],
 "in-1":[{n:"Bukhara (ITC Maurya)",ptr:"Pahalı (5 yıldızlı otel fiyatları) · rezervasyon alınmıyor",pen:"Expensive (five-star hotel prices) · no reservations",c:"Yeni Delhi",tr:"1978'den beri açık, menüsü neredeyse hiç değişmeyen efsane restoran. Ünlü \"Dal Bukhara\"sı dünyanın en çok taklit edilen restoran dalı sayılıyor. Dal tadka değil, siyah mercimekle yapılan kremalı bir dal, ama Hindistan'ın en ünlü dalı.",en:"Open since 1978 with an almost unchanged menu. Its famous 'Dal Bukhara' is called the most copied restaurant dal in the world. It's a creamy black-lentil dal rather than dal tadka, but it's India's most famous dal."}],
 "tr-2":[{n:"Kanaat Lokantası",ptr:"Orta fiyat ($$)",pen:"Mid-range ($$)",c:"İstanbul, Üsküdar",tr:"1933'ten beri açık. Girişteki Osmanlı tatlıları tezgâhında sütlaçtan aşureye kadar geleneksel tatlılar var; ev yapımı keçi sütlü dondurması da ünlü.",en:"Open since 1933. The Ottoman pudding counter by the entrance runs from rice pudding to aşure; its homemade goat-milk ice cream is famous too."}],
 "tr-0":[{n:"Kanaat Lokantası",ptr:"Orta fiyat ($$)",pen:"Mid-range ($$)",c:"İstanbul, Üsküdar",tr:"1933'ten beri Üsküdar'da, hâlâ kurucu aile tarafından işletilen ünlü bir esnaf lokantası. Mercimek çorbası menünün klasiklerinden.",en:"A famous tradesmen's canteen in Üsküdar since 1933, still run by the founding family. Lentil soup is one of its classics."}],
 "tr-1":[{n:"Hacı Abdullah Lokantası",ptr:"Kişi başı ≈ 30 $ (2026)",pen:"≈ $30 per person (2026)",c:"İstanbul, Beyoğlu",tr:"1888'de Karaköy'de açıldı; ruhsatını Sultan II. Abdülhamid verdi. Türkiye'nin resmi olarak kayıtlı ilk lokantası, Osmanlı saray mutfağının yaşayan adreslerinden.",en:"Opened in Karaköy in 1888 with a licence from Sultan Abdülhamid II; Türkiye's first officially registered restaurant and a living address of Ottoman palace cooking."}],
 "it-0":[{n:"Roscioli",ptr:"Carbonara ≈ 15 € ve üzeri · şarapla kişi başı ≈ 70 €",pen:"Carbonara ≈ €15 and up · ≈ €70 per person with wine",c:"Roma",tr:"Roma'nın en çok konuşulan carbonarası; şarküteri, restoran ve şarap barı bir arada. Önceden rezervasyon şart.",en:"Rome's most talked-about carbonara, in a deli, restaurant and wine bar in one. Book ahead."},
         {n:"Trattoria da Danilo",ptr:"Carbonara ≈ 10–14 €",pen:"Carbonara ≈ €10–14",c:"Roma, Esquilino",tr:"Gösterişsiz, geleneksel bir Roma trattoriası; carbonarası ve enginarıyla bilinir. Pazar günleri kapalı.",en:"An unpretentious, traditional Roman trattoria known for its carbonara and artichokes. Closed on Sundays."},{n:"Armando al Pantheon",ptr:"Kişi başı ≈ 50 € (şarap hariç)",pen:"≈ €50 per person (wine extra)",c:"Roma, Centro Storico",tr:"1961'den beri Gargioli ailesinin işlettiği küçük bir Roma trattoriası; Michelin Rehberi'nde. Rezervasyonlar tam iki ay önceden açılıyor.",en:"A tiny Roman trattoria run by the Gargioli family since 1961 and listed in the Michelin Guide. Bookings open exactly two months ahead."}],
 "it-1":[{n:"Le Beccherie",ptr:"Pahalı kategori (€€€) · tiramisu ≈ 6 €'dan başlar",pen:"Upscale (€€€) · tiramisu from ≈ €6",c:"Treviso",tr:"Tiramisunun doğduğu yer olarak bilinir. 2014'te kapandı, modern bir restoran olarak yeniden açıldı; menüde hâlâ tiramisu var.",en:"Known as the birthplace of tiramisu. It closed in 2014 and reopened as a modern restaurant; tiramisu is still on the menu."}],
 "it-2":[{n:"Pizzeria Brandi",ptr:"Margherita ≈ 7,50 €'dan başlar (Napoli ortalamasının üstünde)",pen:"Margherita from ≈ €7.50 (above the Naples average)",c:"Napoli",tr:"1780'den beri aynı yerde. 1889'da Kraliçe Margherita için ilk margheritanın yapıldığı pizzacı; kraliçenin teşekkür belgesi duvarda asılı.",en:"On the same spot since 1780: the pizzeria where the first margherita was made for Queen Margherita in 1889. The queen's letter of thanks hangs on the wall."},{n:"L'Antica Pizzeria da Michele",ptr:"Margherita ≈ 5,50 € · nakit tercih ediliyor",pen:"Margherita ≈ €5.50 · cash preferred",c:"Napoli, Forcella",tr:"1870'ten beri yalnızca iki çeşit pizza yapıyor: margherita ve marinara. \"Ye, Dua Et, Sev\" filminde Julia Roberts'ın pizza yediği yer. Kapıdan numara alıp sıra bekleniyor.",en:"Making only two pizzas since 1870: margherita and marinara. It's where Julia Roberts eats pizza in 'Eat Pray Love'. Take a numbered ticket at the door and wait."}],
 "jp-0":[{n:"Tamahide",ptr:"Öğlen oyakodon ≈ ¥1.500–2.200 · akşam menüsü ≈ ¥7.000'den başlar",pen:"Lunch oyakodon ≈ ¥1,500–2,200 · dinner courses from ≈ ¥7,000",c:"Tokyo, Ningyocho",tr:"1760'tan beri açık; oyakodon burada 1891'de doğdu. Oyakodon yalnızca öğlen servis ediliyor ve sıra uzun olabiliyor.",en:"Open since 1760; oyakodon was born here in 1891. It's served at lunch only, and the queue can be long."}],
 "in-0":[{n:"Moti Mahal",ptr:"Butter chicken ≈ 8 $ · iki kişi ≈ ₹1.300",pen:"Butter chicken ≈ $8 · ≈ ₹1,300 for two",c:"Delhi, Daryaganj",tr:"Butter chicken'ın 1950'lerde doğduğu restoran. Bugün Moti Mahal Delux adıyla yüzlerce şubesi var.",en:"The restaurant where butter chicken was born in the 1950s. Today it has hundreds of branches as Moti Mahal Delux."},
         {n:"Daryaganj",ptr:"Butter chicken ≈ 7,5 $",pen:"Butter chicken ≈ $7.50",c:"Delhi",tr:"Ortaklardan birinin torununun 2019'da kurduğu zincir; o da yemeğin mucidi olduğunu söylüyor. İki restoran arasındaki anlaşmazlık mahkemeye taşındı.",en:"A chain founded in 2019 by the grandson of one of the partners, which also claims to have invented the dish. The dispute between the two went to court."}],
 "fr-1":[{n:"Au Pied de Cochon",ptr:"Kişi başı ≈ 20–26 € (içecek hariç)",pen:"≈ €20–26 per person (drinks extra)",c:"Paris, Les Halles",tr:"1947'den beri açık ve Paris'te günün her saati açık kalan son restoranlardan biri. Eski Les Halles pazarının gece çorbası geleneği burada yaşıyor.",en:"Open since 1947 and one of the last restaurants in Paris open around the clock, keeping the old Les Halles market's late-night soup tradition alive."}],
 "cn-1":[{n:"De Fa Chang",ptr:"Kişi başı ≈ ¥20–120 · mantı ziyafeti ≈ 20 $",pen:"≈ ¥20–120 per person · dumpling banquet ≈ $20",c:"Xi'an",tr:"1936'da tek çeşit jiaozi satan küçük bir lokanta olarak açıldı. Bugün yüzlerce çeşitle tamamı mantıdan oluşan ziyafet menüsüyle ünlü.",en:"Opened in 1936 as a small eatery selling one kind of jiaozi; now famous for its all-dumpling banquets with hundreds of varieties."}],
 "es-0":[{n:"Casa Carmela",ptr:"Kişi başı ≈ 45 € (en az ≈ 49 € harcama istenebilir)",pen:"≈ €45 per person (a minimum spend of ≈ €49 may apply)",c:"Valensiya, Malvarrosa",tr:"1922'den beri paellayı odun ateşinde pişiriyor. Yalnızca öğlen açık; hafta sonu için haftalar önceden yer ayırtın.",en:"Cooking paella over a wood fire since 1922. Lunch only; book weeks ahead for weekends."},
         {n:"La Pepica",ptr:"Kişi başı ≈ 30–50 €",pen:"≈ €30–50 per person",c:"Valensiya, Malvarrosa",tr:"1898'den beri sahilde paella yapıyor; Hemingway de burada yemiş.",en:"Serving paella on the beachfront since 1898; Hemingway ate here too."}],
 "th-0":[{n:"Thipsamai",ptr:"Pad thai ≈ 75 ฿'den başlar",pen:"Pad thai from ≈ ฿75",c:"Bangkok, Maha Chai Caddesi",tr:"1950'lerde sokak tezgâhı olarak başladı, 1966'da dükkâna taşındı. Michelin Bib Gourmand listesinde; imza yemeği yumurtaya sarılı pad thai. Nakit ödeme.",en:"Started as a street stall in the 1950s and moved into a shop in 1966. Michelin Bib Gourmand; the signature is pad thai wrapped in egg. Cash only."}],
 "th-1":[{n:"Raan Jay Fai",ptr:"Yemek başı ≈ 800–1.200 ฿",pen:"≈ ฿800–1,200 per dish",c:"Bangkok, Maha Chai Caddesi",tr:"Kayak gözlüğüyle yemek pişiren şefiyle ünlü, Michelin yıldızlı sokak restoranı; tom yum da menüde. Sıra numarası sabah dağıtılıyor.",en:"The Michelin-starred street stall famous for its chef in ski goggles; tom yum is on the menu. Queue numbers are handed out in the morning."},{n:"P'Aor (Pee Aor)",ptr:"Istakozlu kâse ≈ 999–1.200 ฿ · daha ucuz seçenekler de var",pen:"Lobster bowl ≈ ฿999–1,200 · cheaper options too",c:"Bangkok, Phetchaburi Soi 5",tr:"Kremalı tom yum eriştesiyle ünlü, hep kalabalık bir lokanta. Istakozlu dev kâsesi iki üç kişiyi doyuruyor. Pazartesi kapalı.",en:"An always-packed eatery famous for creamy tom yum noodles; the giant lobster bowl feeds two or three. Closed on Mondays."}],
 "kr-0":[{n:"Gajok Hoegwan",ptr:"Bibimbap ≈ ₩15.000",pen:"Bibimbap ≈ ₩15,000",c:"Jeonju",tr:"1973'ten beri açık; kurucusu geleneksel Kore mutfağı ustası unvanı aldı. Bibimbap onlarca yan yemekle birlikte geliyor.",en:"Open since 1973; its founder was named a master of traditional Korean food. The bibimbap comes with a spread of side dishes."},
         {n:"Hangukjip",c:"Jeonju",tr:"1952'den beri bibimbap yapıyor ve üçüncü kuşak tarafından işletiliyor; bibimbabı pirinç kasede servis ediliyor.",en:"Making bibimbap since 1952, now run by the third generation; it's served in a heavy brass bowl."}]
};
const CITY_EN={"Seul, Gwangjang Pazarı":"Seoul, Gwangjang Market","Seul, Seodaemun":"Seoul, Seodaemun","İstanbul, Eminönü (Mısır Çarşısı)":"Istanbul, Eminönü (Spice Bazaar)","İstanbul, Üsküdar":"Istanbul, Üsküdar","Roma, Centro Storico":"Rome, Centro Storico","Napoli, Forcella":"Naples, Forcella","Yeni Delhi":"New Delhi","Sevilla":"Seville","İstanbul, Beyoğlu":"Istanbul, Beyoğlu","Roma":"Rome","Roma, Esquilino":"Rome, Esquilino","Napoli":"Naples","Valensiya, Malvarrosa":"Valencia, Malvarrosa","Bangkok, Maha Chai Caddesi":"Bangkok, Maha Chai Road"};
const WHERE_TR={
 "it-2":[{n:"Filo D'Olio",c:"İstanbul, Sarıyer",tr:"İtalyan şef Danilo Zanna'nın pizzacısı; 2026'da Avrupa'nın en iyi pizzacıları listesi 50 Top Pizza Europa'da 36. sıraya girdi.",en:"Italian chef Danilo Zanna's pizzeria; ranked 36th on the 2026 50 Top Pizza Europa list."},{n:"Mozz",c:"Ankara, Beytepe (Çankaya)",tr:"Şef Güneş Öztürk'ün pizzacısı; 50 Top Pizza Europa 2026 listesine 53. sıradan giren iki Türk pizzacıdan biri.",en:"Chef Güneş Öztürk's pizzeria; one of two Turkish pizzerias on the 2026 50 Top Pizza Europa list, at number 53."},{n:"Pizzeria Il Pellicano",c:"İstanbul, Kadıköy",tr:"Sahibi ve şefi Napolili; dört kuşaktır pizzacılık yapan bir aileden geliyor. Menüde margherita da var.",en:"Run by a Neapolitan owner-chef from a family of pizza makers going back four generations. Margherita is on the menu."}],
 "jp-0":[{n:"Sankai by Nagaya",c:"İstanbul",tr:"Şef Nagaya ve Şef Shibata'nın Michelin yıldızlı Japon restoranı. Üst düzey bir tadım restoranı olduğu için bu ev yemeği menüde olmayabilir.",en:"The Michelin-starred Japanese restaurant of chefs Nagaya and Shibata. As a high-end tasting restaurant, this home-style dish may not be on the menu.",ptr:"Pahalı (Michelin yıldızlı)",pen:"Expensive (Michelin-starred)"}],
 "jp-1":[{n:"Sankai by Nagaya",c:"İstanbul",tr:"Şef Nagaya ve Şef Shibata'nın Michelin yıldızlı Japon restoranı. Üst düzey bir tadım restoranı olduğu için bu ev yemeği menüde olmayabilir.",en:"The Michelin-starred Japanese restaurant of chefs Nagaya and Shibata. As a high-end tasting restaurant, this home-style dish may not be on the menu.",ptr:"Pahalı (Michelin yıldızlı)",pen:"Expensive (Michelin-starred)"}],
 "mx-0":[{n:"Los Altos",c:"İstanbul, Beyoğlu",tr:"Boğaz manzaralı çatı katında, Meksikalı şef Felipe Mendez'in dokunduğu menü. Quesadilla ve guacamole menüde.",en:"A rooftop with Bosphorus views and a menu shaped by Mexican chef Felipe Mendez. Quesadillas and guacamole are on the menu."},{n:"Ranchero",ptr:"Kişi başı ≈ 50 $ (2025, ziyaretçi yorumuna göre)",pen:"≈ $50 per person (2025, per a diner review)",c:"İstanbul (Suadiye, Nişantaşı, Ataşehir) ve Ankara (Maidan, Armada, One Tower, Atakule)",tr:"Zonguldaklı Rıza Tanyeri ile Meksikalı eşi Patricia Gonzalez'in kurduğu, aile tarafından işletilen Meksika restoranı. Mutfağın başında aile üyeleri var.",en:"A Mexican restaurant founded and run by the family of Rıza Tanyeri from Zonguldak and his Mexican wife Patricia Gonzalez."}],
 "mx-1":[{n:"Los Altos",c:"İstanbul, Beyoğlu",tr:"Boğaz manzaralı çatı katında, Meksikalı şef Felipe Mendez'in dokunduğu menü. Quesadilla ve guacamole menüde.",en:"A rooftop with Bosphorus views and a menu shaped by Mexican chef Felipe Mendez. Quesadillas and guacamole are on the menu."},{n:"Ranchero",ptr:"Kişi başı ≈ 50 $ (2025, ziyaretçi yorumuna göre)",pen:"≈ $50 per person (2025, per a diner review)",c:"İstanbul (Suadiye, Nişantaşı, Ataşehir) ve Ankara (Maidan, Armada, One Tower, Atakule)",tr:"Zonguldaklı Rıza Tanyeri ile Meksikalı eşi Patricia Gonzalez'in kurduğu, aile tarafından işletilen Meksika restoranı. Mutfağın başında aile üyeleri var.",en:"A Mexican restaurant founded and run by the family of Rıza Tanyeri from Zonguldak and his Mexican wife Patricia Gonzalez."},{n:"Taco Hut",c:"Ankara, Çankaya",tr:"Meksika yemeklerini Türk damak tadına uyarlayan bir restoran; taco, fajita ve burrito öne çıkıyor.",en:"A restaurant adapting Mexican food to Turkish tastes; tacos, fajitas and burritos lead the menu."}],
 "in-0":[{n:"Dubb Indian",c:"İstanbul, Sultanahmet",tr:"Sultanahmet'te, Türkiye'ye gelen Hintlilerin de uğradığı bir Hint restoranı. Misafirler en çok butter chicken'ını öneriyor.",en:"An Indian restaurant in Sultanahmet popular with visiting Indians; guests most often recommend its butter chicken.",ptr:"Üst fiyat segmenti",pen:"Upper price range"},{n:"Tandoori",c:"İstanbul, Maçka",tr:"Bir zamanlar İstanbul'un ilk ve tek Hint restoranıydı; şehrin en köklü Hint adresi.",en:"Once Istanbul's first and only Indian restaurant; the city's longest-standing Indian address."},{n:"Madhu's",c:"İstanbul, Swissôtel The Bosphorus",tr:"İngiliz Kraliyet Sarayı davetlerine yemek hazırlayan Londra'daki ünlü Hint zincirinin yurt dışındaki ilk şubesi.",en:"The first overseas branch of the famous London Indian chain that caters royal palace receptions.",ptr:"Pahalı",pen:"Expensive"}],
 "in-1":[{n:"Tandoori",c:"İstanbul, Maçka",tr:"Bir zamanlar İstanbul'un ilk ve tek Hint restoranıydı; şehrin en köklü Hint adresi.",en:"Once Istanbul's first and only Indian restaurant; the city's longest-standing Indian address."},{n:"Dubb Indian",c:"İstanbul, Sultanahmet",tr:"Sultanahmet'te, Türkiye'ye gelen Hintlilerin de uğradığı bir Hint restoranı. Misafirler en çok butter chicken'ını öneriyor.",en:"An Indian restaurant in Sultanahmet popular with visiting Indians; guests most often recommend its butter chicken.",ptr:"Üst fiyat segmenti",pen:"Upper price range"},{n:"Madhu's",c:"İstanbul, Swissôtel The Bosphorus",tr:"İngiliz Kraliyet Sarayı davetlerine yemek hazırlayan Londra'daki ünlü Hint zincirinin yurt dışındaki ilk şubesi.",en:"The first overseas branch of the famous London Indian chain that caters royal palace receptions.",ptr:"Pahalı",pen:"Expensive"}],
 "th-0":[{n:"Çok Çok Thai",c:"İstanbul, Asmalı Mescit",tr:"2006'dan beri açık; Michelin Rehberi'nde yer alıyor. Tom yum kung menünün öne çıkan yemeklerinden.",en:"Open since 2006 and listed in the Michelin Guide. Tom yum kung is one of its standout dishes.",ptr:"Orta fiyat (₺₺)",pen:"Mid-range (₺₺)"},{n:"Pera Thai",c:"İstanbul, Şişhane",tr:"İstanbul'un en eski Tayland restoranı; Tayland Ticaret Bakanlığı'nın 'Thai Select' ödülünü almış. Acı seviyesi isteğe göre ayarlanıyor.",en:"Istanbul's oldest Thai restaurant, awarded 'Thai Select' by Thailand's Ministry of Commerce. Spice levels can be adjusted."}],
 "th-1":[{n:"Çok Çok Thai",c:"İstanbul, Asmalı Mescit",tr:"2006'dan beri açık; Michelin Rehberi'nde yer alıyor. Tom yum kung menünün öne çıkan yemeklerinden.",en:"Open since 2006 and listed in the Michelin Guide. Tom yum kung is one of its standout dishes.",ptr:"Orta fiyat (₺₺)",pen:"Mid-range (₺₺)"},{n:"Pera Thai",c:"İstanbul, Şişhane",tr:"İstanbul'un en eski Tayland restoranı; Tayland Ticaret Bakanlığı'nın 'Thai Select' ödülünü almış. Acı seviyesi isteğe göre ayarlanıyor.",en:"Istanbul's oldest Thai restaurant, awarded 'Thai Select' by Thailand's Ministry of Commerce. Spice levels can be adjusted."}],
 "kr-0":[{n:"Seorabeol Korean Restaurant",c:"İstanbul, Şişli (Esentepe)",tr:"İstanbul'da yaşayan Korelilerin akşamları gittiği bir restoran. Bulgogi bibimbap menünün gözdelerinden; fiyatları da uygun.",en:"A restaurant where Istanbul's Korean community goes in the evenings. Bulgogi bibimbap is a favourite, and prices are friendly.",ptr:"Uygun fiyat",pen:"Affordable"},{n:"Sopung",c:"İstanbul, Bakırköy",tr:"Bakırköy'de renkli Kore yemekleri sunan bir restoran; gimbap özellikle öneriliyor.",en:"A Bakırköy restaurant serving colourful Korean food; the gimbap is especially recommended."}],
 "kr-1":[{n:"Seorabeol Korean Restaurant",c:"İstanbul, Şişli (Esentepe)",tr:"İstanbul'da yaşayan Korelilerin akşamları gittiği bir restoran. Bulgogi bibimbap menünün gözdelerinden; fiyatları da uygun.",en:"A restaurant where Istanbul's Korean community goes in the evenings. Bulgogi bibimbap is a favourite, and prices are friendly.",ptr:"Uygun fiyat",pen:"Affordable"},{n:"Sopung",c:"İstanbul, Bakırköy",tr:"Bakırköy'de renkli Kore yemekleri sunan bir restoran; gimbap özellikle öneriliyor.",en:"A Bakırköy restaurant serving colourful Korean food; the gimbap is especially recommended."}],
 "es-0":[{n:"Que Tal Tapas Bar",c:"İstanbul",tr:"İspanyol müziği eşliğinde tapas bar; gazpacho ve paella özellikle öneriliyor, fiyatları uygun.",en:"A tapas bar with Spanish music in the background; gazpacho and paella are especially recommended, at friendly prices.",ptr:"Uygun fiyat",pen:"Affordable"}],
 "es-1":[{n:"Que Tal Tapas Bar",c:"İstanbul",tr:"İspanyol müziği eşliğinde tapas bar; gazpacho ve paella özellikle öneriliyor, fiyatları uygun.",en:"A tapas bar with Spanish music in the background; gazpacho and paella are especially recommended, at friendly prices.",ptr:"Uygun fiyat",pen:"Affordable"}],
};
const WHERE_NONE={
 tr:"Bu yemeğin tek bir ünlü restoranı yok; en iyisi evlerde, esnaf lokantalarında ya da sokak tezgâhlarında yapılır. Ülkesine giderseniz yerel halkın gittiği sıradan bir lokantada denemenizi öneririz.",
 en:"This dish has no single famous restaurant; it's at its best in homes, local canteens or street stalls. If you travel there, try it wherever the locals eat."
};

/* ---- Elimde ne var? / What's in my kitchen ---- */
const PANTRY_CATS=[
 {id:"veg",tr:"Sebze, meyve ve yeşillik",en:"Vegetables, fruit & herbs"},
 {id:"meat",tr:"Et, tavuk ve deniz ürünü",en:"Meat, poultry & seafood"},
 {id:"dairy",tr:"Süt ürünleri ve yumurta",en:"Dairy & eggs"},
 {id:"grain",tr:"Tahıl, bakliyat ve hamur",en:"Grains, pulses & doughs"},
 {id:"sweet",tr:"Kuruyemiş, tatlı ve içecek",en:"Nuts, sweet things & drinks"},
 {id:"sauce",tr:"Sos, baharat ve yağ",en:"Sauces, spices & oils"}
];
const PANTRY=[
 ["sogan","veg","🧅","Soğan","Onion"],["sarimsak","veg","🧄","Sarımsak","Garlic"],["domates","veg","🍅","Domates","Tomato"],
 ["patates","veg","🥔","Patates","Potato"],["havuc","veg","🥕","Havuç","Carrot"],["patlican","veg","🍆","Patlıcan","Aubergine"],
 ["biber","veg","🫑","Dolmalık / sivri biber","Sweet / green pepper"],["aci_biber","veg","🌶️","Acı biber (taze veya kuru)","Chilli (fresh or dried)"],
 ["salatalik","veg","🥒","Salatalık","Cucumber"],["ispanak","veg","🥬","Ispanak","Spinach"],["lahana","veg","🥬","Lahana","Cabbage"],
 ["kabak","veg","🥒","Kabak","Courgette"],["mantar","veg","🍄","Mantar","Mushrooms"],["avokado","veg","🥑","Avokado","Avocado"],
 ["fasulye_filizi","veg","🌱","Fasulye filizi","Bean sprouts"],["taze_fasulye","veg","🫛","Taze fasulye","Green beans"],
 ["yesil_sogan","veg","🌿","Yeşil soğan","Spring onion"],["maydanoz","veg","🌿","Maydanoz","Parsley"],["kisnis","veg","🌿","Kişniş","Coriander"],
 ["feslegen","veg","🌿","Fesleğen","Basil"],["otlar","veg","🌿","Kekik, defne veya biberiye","Thyme, bay or rosemary"],
 ["limon","veg","🍋","Limon veya lime","Lemon or lime"],["portakal","veg","🍊","Portakal","Orange"],["nar","veg","🔴","Nar","Pomegranate"],
 ["zencefil","veg","🫚","Zencefil (veya galangal)","Ginger (or galangal)"],["limon_otu","veg","🌾","Limon otu","Lemongrass"],
 ["tavuk","meat","🍗","Tavuk","Chicken"],["kiyma","meat","🥩","Kıyma","Minced meat"],["dana_eti","meat","🥩","Dana eti","Beef"],
 ["pastirma","meat","🥓","Pastırma, guanciale veya füme et","Guanciale, pancetta or smoked meat"],["karides","meat","🦐","Karides","Prawns"],
 ["yumurta","dairy","🥚","Yumurta","Eggs"],["sut","dairy","🥛","Süt","Milk"],["tereyagi","dairy","🧈","Tereyağı veya ghee","Butter or ghee"],
 ["yogurt","dairy","🥣","Yoğurt","Yoghurt"],["krema","dairy","🥛","Krema","Cream"],
 ["peynir_sert","dairy","🧀","Parmesan veya pecorino","Parmesan or pecorino"],["kasar","dairy","🧀","Kaşar, cheddar veya gruyère","Cheddar, Gruyère or melting cheese"],
 ["mozzarella","dairy","🧀","Mozzarella","Mozzarella"],["mascarpone","dairy","🧀","Mascarpone","Mascarpone"],
 ["un","grain","🌾","Un","Flour"],["maya","grain","🫧","Maya","Yeast"],["pirinc","grain","🍚","Pirinç","Rice"],["makarna","grain","🍝","Spagetti / makarna","Spaghetti / pasta"],
 ["ekmek","grain","🥖","Ekmek","Bread"],["tortilla","grain","🫓","Tortilla veya lavaş","Tortillas or lavash"],
 ["kirmizi_mercimek","grain","🟠","Kırmızı mercimek","Red lentils"],["sari_mercimek","grain","🟡","Sarı mercimek","Yellow lentils"],
 ["nohut","grain","🫘","Nohut","Chickpeas"],["kuru_fasulye","grain","🫘","Kuru beyaz fasulye","Dried white beans"],["bugday","grain","🌾","Aşurelik buğday","Hulled wheat"],
 ["pirinc_eristesi","grain","🍜","Pirinç eriştesi","Rice noodles"],["pirinc_keki","grain","⚪","Pirinç keki (tteok)","Rice cakes (tteok)"],
 ["kedi_dili","grain","🍪","Kedi dili bisküvi","Ladyfingers"],["tofu","grain","⬜","Tofu","Tofu"],
 ["yer_fistigi","sweet","🥜","Yer fıstığı","Peanuts"],["ceviz","sweet","🌰","Ceviz veya fındık","Walnuts or hazelnuts"],
 ["kuru_meyve","sweet","🍇","Kuru kayısı, incir veya üzüm","Dried apricots, figs or raisins"],["seker","sweet","🍬","Şeker","Sugar"],
 ["kakao","sweet","🍫","Kakao","Cocoa"],["kahve","sweet","☕","Kahve / espresso","Coffee / espresso"],
 ["salca","sauce","🥫","Domates salçası","Tomato paste"],["pul_biber","sauce","🌶️","Pul biber","Chilli flakes"],["toz_biber","sauce","🌶️","Toz kırmızı biber","Paprika / chilli powder"],
 ["kimyon","sauce","🟤","Kimyon","Cumin"],["zerdecal","sauce","🟡","Zerdeçal","Turmeric"],["garam_masala","sauce","🟤","Garam masala","Garam masala"],
 ["safran","sauce","🟠","Safran","Saffron"],["soya","sauce","🫙","Soya sosu","Soy sauce"],["mirin","sauce","🍶","Mirin","Mirin"],
 ["dashi","sauce","🍲","Dashi","Dashi"],["miso","sauce","🟫","Miso","Miso"],["yosun","sauce","🟩","Kuru yosun (wakame, gim)","Dried seaweed (wakame, gim)"],
 ["balik_sosu","sauce","🐟","Balık sosu","Fish sauce"],["demirhindi","sauce","🟤","Demirhindi","Tamarind"],["gochujang","sauce","🌶️","Gochujang","Gochujang"],
 ["susam_yagi","sauce","🟤","Susam yağı","Sesame oil"],["zeytinyagi","sauce","🫒","Zeytinyağı","Olive oil"],["sirke","sauce","🍶","Sirke","Vinegar"],
 ["nisasta","sauce","⚪","Nişasta","Cornflour"],["et_suyu","sauce","🍲","Et veya tavuk suyu","Stock (beef or chicken)"]
].map(([id,cat,e,tr,en])=>({id,cat,e,tr,en}));
const PANTRY_BY=Object.fromEntries(PANTRY.map(p=>[p.id,p]));
/* Her tarifin ana malzemeleri; dizi = "bunlardan biri yeter" */
const NEEDS={
 "tr-0":["kirmizi_mercimek","sogan","havuc","patates","un","salca","tereyagi","pul_biber","kimyon","limon"],
 "tr-1":["patlican",["kiyma","dana_eti"],"sogan","sarimsak","biber","domates","salca","maydanoz"],
 "tr-2":["bugday","nohut","kuru_fasulye","seker","kuru_meyve","portakal","ceviz","nar"],
 "it-0":["makarna","pastirma","yumurta","peynir_sert"],
 "it-1":["mascarpone","yumurta","seker","kedi_dili","kahve","kakao"],
 "it-2":["un","maya","domates",["mozzarella","kasar"],"feslegen","zeytinyagi"],
 "jp-0":["tavuk","sogan","yumurta","soya","mirin","seker","pirinc",["dashi","et_suyu"],"yesil_sogan"],
 "jp-1":["dashi","miso","tofu","yosun","yesil_sogan"],
 "mx-0":["avokado","limon","sogan","domates","aci_biber","kisnis"],
 "mx-1":["tortilla","tavuk","biber","sogan","kasar","kimyon","toz_biber"],
 "in-0":["tavuk","yogurt","garam_masala","zencefil","sarimsak","zerdecal","toz_biber","tereyagi","sogan","domates","krema"],
 "in-1":["sari_mercimek","zerdecal","sogan","domates","sarimsak","zencefil","kimyon","aci_biber","tereyagi"],
 "fr-0":["un","yumurta","sut","tereyagi","seker"],
 "fr-1":["sogan","tereyagi","un","et_suyu","otlar","ekmek","kasar"],
 "cn-0":["tavuk","nisasta","yer_fistigi","aci_biber","sarimsak","zencefil","yesil_sogan","soya","sirke","seker"],
 "cn-1":["un",["kiyma","dana_eti"],"lahana","yesil_sogan","zencefil","soya","susam_yagi"],
 "es-0":["tavuk","taze_fasulye","kuru_fasulye","domates","toz_biber","safran","pirinc","et_suyu","zeytinyagi","limon"],
 "es-1":["domates","salatalik","biber","sarimsak","ekmek","zeytinyagi","sirke"],
 "th-0":["pirinc_eristesi",["karides","tavuk"],"tofu","yumurta","fasulye_filizi","yesil_sogan","yer_fistigi","demirhindi","balik_sosu","sarimsak","limon"],
 "th-1":["karides","limon_otu","zencefil","mantar","balik_sosu","limon","aci_biber","kisnis"],
 "kr-0":["pirinc",["dana_eti","kiyma"],"ispanak","havuc","kabak","fasulye_filizi","mantar","yumurta","gochujang","susam_yagi","soya","sarimsak"],
 "kr-1":["pirinc_keki","dana_eti","yumurta","yesil_sogan","sarimsak","soya","yosun","susam_yagi"]
};

/* ---- i18n ---- */
const EN_ADJ={tr:"Turkish",it:"Italian",jp:"Japanese",mx:"Mexican",in:"Indian",fr:"French",cn:"Chinese",es:"Spanish",th:"Thai",kr:"Korean"};
let LANG="en";try{const _l=JSON.parse(localStorage.getItem("bm-lang")||"null");if(_l==="tr")LANG="tr"}catch(e){}
/* tarif sayfalarından gelen ?dil=tr|en bağlantısı (kayıtlı dil tercihini değiştirmez) */
try{const _d=new URLSearchParams(location.search).get("dil");if(_d==="tr"||_d==="en")LANG=_d}catch(e){}
const T={
 tr:{docTitle:"Dünya Mutfağı — Tarifler ve Hikâyeleri",logo:"Dünya Mutfağı",searchLabel:"Tarif veya malzeme ara",searchPh:"Tarif veya malzeme ara",
  favTitle:"Favorilerim",favAria:"Sadece favorileri göster",sizeTitle:"Yazı ve görsel boyutu",themeTitle:"Tema seç",langTitle:"Switch to English",langLbl:"EN",
  heroH1:"Dünyanın mutfağı, senin tezgâhında",heroText:(n,m)=>`${n} ülkeden ${m} tarif ve arkalarındaki hikâyeler. Malzemeleri işaretle, pişirme modunda adım adım ilerle, zamanlayıcıyı kur ve takıldığın yerde videosunu izle.`,
  legH2:"Tarihe geçmiş yemekler",legP:"Bir kraliçenin adını taşıyan pizzadan mahkemelik olan tavuk yemeğine kadar, tabağın arkasındaki hikâyeler.",
  legendToggle:"📜 Hikâyesi ünlü olanlar",allLevels:"Tüm zorluklar",lvEasy:"Kolay",lvMed:"Orta",lvHard:"Zor",sortDefault:"Önerilen sıra",sortFast:"En hızlı önce",sortAz:"A'dan Z'ye",sortKcal:"Düşük kalori önce",kcal:"Kalori",kcalNote:"Kalori değerleri yaklaşıktır; malzemelere ve porsiyona göre değişebilir.",
  chipsAria:"Ülke filtresi",levelAria:"Zorluk",sortAria:"Sırala",
  footer:"Video düğmeleri YouTube'da o tarifin aramasını açar. Favorilerin ve işaretlediğin malzemeler bu tarayıcıda saklanır. Hikâyelerde efsane ile belgelenmiş bilgi ayrı tutulmuştur; efsaneler \"anlatılır\" diye geçer.",
  close:"Kapat",copyList:"Alışveriş listesini kopyala",addFav:"Favorilere ekle",cookMode:"Pişirme modu",exitCook:"Pişirme modundan çık",prev:"Önceki adım",next:"Sonraki adım",finish:"Bitir",
  all:"Tümü",count:(n,f)=>`${n} tarif gösteriliyor${f?" (favoriler)":""}`,noFavT:"Henüz favorin yok",noFavD:"Bir tarifin kalbine dokunarak favorilere ekle.",noResT:"Bu aramaya uyan tarif yok",noResD:"Filtreleri temizleyip tüm tariflere dön.",clearFilters:"Filtreleri temizle",
  openRecipe:x=>`${x} tarifini aç`,histBadge:"📜 Tarihi hikâye",readStory:"Hikâyesini oku",favRemoved:x=>`${x} favorilerden çıkarıldı`,favAdded:x=>`${x} favorilere eklendi`,
  changePhoto:"Fotoğrafı değiştir",addPhoto:"Fotoğraf ekle",revertPhoto:"Eski fotoğrafa dön",removePhoto:"Fotoğrafı kaldır",cuisine:c=>`${c.name} mutfağı`,
  time:"Süre",serves:"Porsiyon",level:"Zorluk",startCook:"Pişirme modunu başlat",watchYT:"YouTube'da izle",tabIng:n=>`Malzemeler (${n})`,tabSteps:"Yapılışı",tabStory:"Hikâyesi",tabWhere:"Nerede yenir?",whereWorld:"🌍 Doğduğu ülkede",noPrice:"Güvenilir fiyat bilgisi bulunamadı; menü ve fiyat için mekânı arayın",whereTR:"🇹🇷 Türkiye'de nerede yenir?",whereTRNote:"Bu mekânlar o ülkenin mutfağını sunuyor; tarifteki yemek her zaman menüde olmayabilir, gitmeden kontrol edin.",pTitle:"🧺 Elimde ne var?",pDesc:"Evdeki malzemeleri seç; hangi yemekleri yapabileceğini ve neyin eksik olduğunu gösterelim.",pSearch:"Malzeme ara: domates, tavuk…",pSearchLbl:"Malzeme ara",pSel:n=>`${n} malzeme seçildi`,pClear:"Seçimi temizle",pNote:"Tuz, karabiber, su ve sıvı yağ her mutfakta var sayılır.",pEmpty:"Yukarıdan elindeki malzemeleri seç; yapabileceğin yemekler burada listelenecek.",pNone:"Seçtiğin malzemelerle eşleşen tarif yok. Birkaç malzeme daha eklemeyi dene.",pHave:(a,b)=>`${b} malzemeden ${a} tanesi var`,pAll:"Hepsi var, hemen yapabilirsin! 🎉",pMissing:"Eksik:",pOr:"veya",pBtn:"Elimde ne var?",pNoMatch:"Aramana uyan malzeme yok.",pResTitle:n=>`Malzemelerinle eşleşen ${n} yemek (en uygundan başlayarak)`,openMap:"Haritada aç",whereNote:"Fiyatlar yaklaşıktır ve farklı yıllara ait kaynaklardan derlenmiştir; bugünkü fiyatlar daha yüksek olabilir. Çalışma saatleri ve durumlar da değişebilir; gitmeden önce güncel bilgilere bakın.",
  ready:(d,n)=>`${d}/${n} hazır`,clearChecks:"İşaretleri temizle",tip:"İpucu:",allReady:"Tüm malzemeler hazır, pişirmeye başlayabilirsin",
  shopTitle:x=>`${x} alışveriş listesi:`,copiedMissing:"Eksik malzemeler kopyalandı",copiedList:"Alışveriş listesi kopyalandı",copyFail:"Kopyalanamadı; listeyi elle seçebilirsin",
  stepOf:(a,b)=>`Adım ${a} / ${b}`,step:a=>`Adım ${a}`,timerStart:"Zamanlayıcıyı başlat",reset:"Sıfırla",resume:"Devam et",pause:"Duraklat",restart:"Yeniden başlat",timeUp:"Süre doldu",voiceOnL:"Sesli okuma açık",voiceAuto:"Otomatik (varsa kadın sesi)",femaleBtn:"♀ Kadın sesine yaklaştır",pitchLbl:"Ses tonu",pNormal:"Normal",pHigh:"İnce",pVeryHigh:"Çok ince",pLow:"Kalın",femaleOn:"Ses inceltildi; kadın sesine daha yakın duyulacak",femaleOff:"Ses tonu normale döndü",groupLang:"Türkçe sesler",groupAsia:"🌏 Asya dillerindeki sesler",groupOther:"Diğer sesler",voicePick:"Ses seç",asiaWarn:"Bu Asyalı ses Türkçe metni kendi dilinin aksanıyla okur; bazı kelimeler anlaşılmayabilir.",voiceSet:x=>`Ses: ${x}`,voiceOffL:"Sesli okuma kapalı",readAgain:"Tekrar oku",timeUpVoice:"Süre doldu! Bir sonraki adıma geçebilirsin.",noVoice:"Tarayıcın sesli okumayı desteklemiyor",voiceHint:"Adımlar artık sesli okunacak",enjoyVoice:"Tarif tamamlandı. Afiyet olsun!",
  up_too_large:"Dosya çok büyük; 20 MB'tan küçük bir fotoğraf seç",up_unsupported_type:"Bu dosya türü desteklenmiyor; JPG, PNG veya WebP seç",up_not_granted:"Fotoğraf eklemek için bu sayfayı düzenleme iznin olmalı",up_quota_or_state:"Fotoğraf alanı doldu; önce bir fotoğrafı kaldır",up_rate_limited:"Çok hızlı yükleme yapıldı; biraz bekleyip tekrar dene",
  pickImage:"Lütfen bir fotoğraf dosyası seç",uploading:"Fotoğraf yükleniyor…",photoAdded:"Fotoğraf eklendi",uploadFail:"Fotoğraf yüklenemedi; tekrar dene",photoRemoved:"Fotoğraf kaldırıldı",removeFail:"Fotoğraf kaldırılamadı; tekrar dene",
  sizes:["Küçük","Normal","Büyük","Çok büyük"],sizeToast:x=>`Sayfa boyutu: ${x}`,enjoy:"Afiyet olsun! 🎉",langSet:"Dil: Türkçe"},
 en:{docTitle:"World Kitchen — Recipes and Their Stories",logo:"World Kitchen",searchLabel:"Search recipes or ingredients",searchPh:"Search recipes or ingredients",
  favTitle:"My favourites",favAria:"Show favourites only",sizeTitle:"Text and image size",themeTitle:"Choose theme",langTitle:"Language",langLbl:"EN",
  heroH1:"The world's kitchen, on your counter",heroText:(n,m)=>`${m} recipes from ${n} cuisines, and the stories behind them. Tick off ingredients, follow cooking mode step by step, set timers, and watch the video when you get stuck.`,
  legH2:"Dishes that made history",legP:"From a pizza named after a queen to a chicken dish that ended up in court: the stories behind the plate.",
  legendToggle:"📜 Famous stories",allLevels:"All levels",lvEasy:"Easy",lvMed:"Medium",lvHard:"Hard",sortDefault:"Recommended",sortFast:"Quickest first",sortAz:"A to Z",sortKcal:"Lowest calories first",kcal:"Calories",kcalNote:"Calorie values are approximate and vary with ingredients and portion size.",
  chipsAria:"Country filter",levelAria:"Difficulty",sortAria:"Sort",
  footer:"Video buttons open a YouTube search for that recipe. Your favourites and ticked ingredients are saved in this browser. The stories keep legend apart from documented fact; legends are introduced with \"the story goes\" or \"it is said\".",
  close:"Close",copyList:"Copy shopping list",addFav:"Add to favourites",cookMode:"Cooking mode",exitCook:"Exit cooking mode",prev:"Previous step",next:"Next step",finish:"Finish",
  all:"All",count:(n,f)=>`Showing ${n} recipe${n===1?"":"s"}${f?" (favourites)":""}`,noFavT:"No favourites yet",noFavD:"Tap the heart on a recipe to add it to your favourites.",noResT:"No recipes match this search",noResD:"Clear the filters to see every recipe.",clearFilters:"Clear filters",
  openRecipe:x=>`Open the ${x} recipe`,histBadge:"📜 Historic story",readStory:"Read the story",favRemoved:x=>`${x} removed from favourites`,favAdded:x=>`${x} added to favourites`,
  changePhoto:"Change photo",addPhoto:"Add photo",revertPhoto:"Restore original photo",removePhoto:"Remove photo",cuisine:c=>`${EN_ADJ[c.id]||(EN_COUNTRY[c.id]&&EN_COUNTRY[c.id].adj)||CN(c)} cuisine`,
  time:"Time",serves:"Portions",level:"Difficulty",startCook:"Start cooking mode",watchYT:"Watch on YouTube",tabIng:n=>`Ingredients (${n})`,tabSteps:"Method",tabStory:"Story",tabWhere:"Where to eat",whereWorld:"🌍 In its home country",noPrice:"No reliable price found; contact the restaurant for menu and prices",whereTR:"🇹🇷 Where to eat it in Türkiye",whereTRNote:"These places serve that country's cuisine; this exact dish may not always be on the menu, so check before you go.",pTitle:"🧺 What's in my kitchen?",pDesc:"Pick what you have at home and we'll show which dishes you can make and what's missing.",pSearch:"Search ingredients: tomato, chicken…",pSearchLbl:"Search ingredients",pSel:n=>`${n} ingredient${n===1?"":"s"} selected`,pClear:"Clear selection",pNote:"Salt, pepper, water and cooking oil are assumed to be in every kitchen.",pEmpty:"Pick the ingredients you have above; the dishes you can make will be listed here.",pNone:"No recipes match your ingredients. Try adding a few more.",pHave:(a,b)=>`You have ${a} of ${b} ingredients`,pAll:"You have everything, start cooking! 🎉",pMissing:"Missing:",pOr:"or",pBtn:"What's in my kitchen?",pNoMatch:"No ingredients match your search.",pResTitle:n=>`${n} matching dish${n===1?"":"es"} (best match first)`,openMap:"Open in Maps",whereNote:"Prices are approximate and gathered from sources of different years; today's prices may be higher. Opening hours and status can change too; check before you go.",
  ready:(d,n)=>`${d}/${n} ready`,clearChecks:"Clear ticks",tip:"Tip:",allReady:"All ingredients ready, time to start cooking",
  shopTitle:x=>`${x} shopping list:`,copiedMissing:"Missing ingredients copied",copiedList:"Shopping list copied",copyFail:"Couldn't copy; you can select the list by hand",
  stepOf:(a,b)=>`Step ${a} of ${b}`,step:a=>`Step ${a}`,timerStart:"Start timer",reset:"Reset",resume:"Resume",pause:"Pause",restart:"Restart",timeUp:"Time's up",voiceOnL:"Read aloud on",voiceAuto:"Automatic (female if available)",femaleBtn:"♀ Make it sound female",pitchLbl:"Pitch",pNormal:"Normal",pHigh:"Higher",pVeryHigh:"Very high",pLow:"Lower",femaleOn:"Pitch raised; the voice will sound closer to a female voice",femaleOff:"Pitch back to normal",groupLang:"English voices",groupAsia:"🌏 Voices in Asian languages",groupOther:"Other voices",voicePick:"Choose voice",asiaWarn:"This Asian voice reads English with its own language's accent; some words may be hard to follow.",voiceSet:x=>`Voice: ${x}`,voiceOffL:"Read aloud off",readAgain:"Read again",timeUpVoice:"Time's up! You can move on to the next step.",noVoice:"Your browser doesn't support reading aloud",voiceHint:"Steps will now be read aloud",enjoyVoice:"Recipe finished. Enjoy your meal!",
  up_too_large:"File too large; choose a photo under 20 MB",up_unsupported_type:"File type not supported; choose a JPG, PNG or WebP",up_not_granted:"You need edit access to this page to add photos",up_quota_or_state:"Photo storage is full; remove a photo first",up_rate_limited:"Too many uploads at once; wait a moment and try again",
  pickImage:"Please choose an image file",uploading:"Uploading photo…",photoAdded:"Photo added",uploadFail:"Photo couldn't be uploaded; try again",photoRemoved:"Photo removed",removeFail:"Photo couldn't be removed; try again",
  sizes:["Small","Normal","Large","Extra large"],sizeToast:x=>`Page size: ${x}`,enjoy:"Enjoy your meal! 🎉",langSet:"Language: English"}
};
const t=(k,...a)=>{const v=(T[LANG][k]!==undefined?T[LANG][k]:T.tr[k]);return typeof v==="function"?v(...a):v};
const L=(r,f)=>LANG==="en"&&r.en&&r.en[f]!=null?r.en[f]:r[f];
const CN=c=>LANG==="en"&&EN_COUNTRY[c.id]?EN_COUNTRY[c.id].name:c.name;
const LV=l=>LANG==="en"?(EN_LEVEL[l]||l):l;
function applyStatic(){
  document.documentElement.lang=LANG;document.title=t("docTitle");
  const q=s=>document.querySelector(s);
  const txt=(s,k)=>{const e=q(s);if(e)e.textContent=t(k)};
  const att=(s,a,k)=>{const e=q(s);if(e)e.setAttribute(a,t(k))};
  $("logoName").textContent=t("logo");$("logoTag").textContent=LANG==="en"?"Recipe Atlas":"Tarif Atlası";
  txt(".search .sr","searchLabel");att("#q","placeholder","searchPh");
  att("#favToggle","title","favTitle");att("#favToggle","aria-label","favAria");
  att("#sizeBtn","title","sizeTitle");att("#sizeBtn","aria-label","sizeTitle");
  att("#themeBtn","title","themeTitle");att("#themeBtn","aria-label","themeTitle");
  att("#langBtn","title","langTitle");att("#pantryBtn","title","pBtn");att("#pantryBtn","aria-label","pBtn");att("#langBtn","aria-label","langTitle");langPill();
  {const h=q("#tz h1");if(h){const v=t("heroH1"),i=v.indexOf(",");h.innerHTML=`<span class="tz-ad">${esc(t("logo"))}</span> `+(i>0?`<span class="h-l1">${esc(v.slice(0,i+1))}</span> <span class="h-l2">${esc(v.slice(i+1).trim())}<i class="h-dot">.</i></span>`:esc(v));
   const s=document.querySelectorAll("#tzSec button span");if(s[1]){s[0].textContent=LANG==="en"?"World globe":"Dünya küresi";s[1].textContent=LANG==="en"?"Dishes":"Yemekler";$("kuBas").textContent=LANG==="en"?"Spin the world, pick a kitchen":"Dünyayı çevir, mutfağını seç";$("kuAcik").textContent=LANG==="en"?"Tap a country to see its dishes.":"Bir ülkeye dokun, yemekleri açılsın.";$("kuRast").firstChild.textContent=LANG==="en"?"Surprise me":"Şansıma bırak";q("#tzSec").setAttribute("aria-label",LANG==="en"?"Show dishes or the globe":"Yemekleri veya küreyi göster")}}
   const rt=q("#hbRingTxt");if(rt)rt.textContent=LANG==="en"?`WORLD KITCHEN • RECIPE ATLAS • ${DATA.length} CUISINES • ${RECIPES.length} RECIPES •`:`DÜNYA MUTFAĞI • TARİF ATLASI • ${DATA.length} ÜLKE • ${RECIPES.length} TARİF •`;
   const ey=q("#heroEye");if(ey)ey.innerHTML=`<span>${LANG==="en"?"Recipe atlas":"Tarif atlası"}</span><b></b><span>${DATA.length} ${LANG==="en"?"cuisines":"ülke"} / ${RECIPES.length} ${LANG==="en"?"recipes":"tarif"}</span>`}txt("#legends h2","legH2");txt("#legends > p","legP");txt("#legendToggle","legendToggle");
  const lo=document.querySelectorAll("#level option");["allLevels","lvEasy","lvMed","lvHard"].forEach((k,i)=>lo[i]&&(lo[i].textContent=t(k)));
  const so=document.querySelectorAll("#sort option");["sortDefault","sortFast","sortAz","sortKcal"].forEach((k,i)=>so[i]&&(so[i].textContent=t(k)));
  att("#chips","aria-label","chipsAria");att("#level","aria-label","levelAria");att("#sort","aria-label","sortAria");
  txt("footer .wrap","footer");
  att("#closeSheet","aria-label","close");att("#shareBtn","aria-label","copyList");att("#shareBtn","title","copyList");att("#sheetFav","aria-label","addFav");
  att("#cook","aria-label","cookMode");att("#closeCook","aria-label","exitCook");txt("#prevStep","prev");
}
function langPill(){const b=$("langBtn");if(!b)return;b.innerHTML=`<span class="lp"><b class="${LANG==="tr"?"on":""}">TR</b><b class="${LANG==="en"?"on":""}">EN</b></span>`;b.title=LANG==="tr"?"Switch to English":"Türkçeye geç";b.setAttribute("aria-label",b.title)}
function setLang(l){l=l==="tr"?"tr":"en";LANG=l;store.set("bm-lang",l);applyStatic();if(typeof bsTexts==="function"&&document.getElementById("bsQ"))bsTexts();if(typeof mdbStatic==="function")mdbStatic();if(typeof whStatic==="function"){whStatic();if(!$("whModal").hidden&&!WH.spinning){whFilters();WH.stage==="dish"&&WH.country?whDishStage(WH.country):whCountryStage()}}if(typeof voiceStatic==="function")voiceStatic();if(typeof mnavUpdate==="function")mnavUpdate();if(typeof aiStatic==="function"){aiStatic();if(!$("aiPanel").hidden){aiRender();aiRenderSugs()}}renderHero();renderChips();refresh();if(typeof updateUserBtn==="function")updateUserBtn();toast(t("langSet"))}

/* ---- Türkiye: 10 yeni tarif ---- */
PANTRY.push(
 {id:"asma_yapragi",cat:"veg",e:"🍃",tr:"Asma yaprağı",en:"Vine leaves"},
 {id:"nane",cat:"sauce",e:"🌿",tr:"Kuru nane",en:"Dried mint"},
 {id:"bulgur",cat:"grain",e:"🌾",tr:"Bulgur",en:"Bulgur"},
 {id:"yufka",cat:"grain",e:"🫓",tr:"Baklava yufkası",en:"Filo pastry"},
 {id:"antep_fistigi",cat:"sweet",e:"🟢",tr:"Antep fıstığı",en:"Pistachios"}
);
PANTRY.forEach(p=>PANTRY_BY[p.id]=p);
DATA[0].recipes.push(
{title:"İskender Kebap",emoji:"🥙",mins:45,time:"45 dk",serves:"4 kişilik",level:"Orta",legend:true,
 desc:"Pide üzerinde ince kesilmiş et, domates sosu, kızgın tereyağı ve yoğurt.",yt:"iskender kebap tarifi evde",
 ing:["500 g dana antrikot veya bonfile (çok ince dilimlenmiş)","4 adet pide veya tırnaklı ekmek","2 yemek kaşığı domates salçası","2 adet rendelenmiş domates","100 g tereyağı","2 su bardağı yoğurt","4 adet sivri biber","1 adet soğan (marine için rendelenmiş)","Tuz, karabiber"],
 steps:["Eti rendelenmiş soğanın suyu, tuz ve karabiberle 30 dakika marine edin.","Pideleri küp kesip tabakların dibine yayın, fırında hafifçe ısıtın.","Tavada 1 kaşık tereyağında salça ve rendelenmiş domatesi 5 dakika pişirip su ekleyerek sulu bir sos yapın.","Eti çok kızgın tavada birkaç parti halinde 1–2 dakika hızlıca soteleyin.","Sosun yarısını pidelerin üzerine gezdirin, eti dizin, kalan sosu dökün.","Biberleri közleyip yanına koyun, yoğurdu kenara ekleyin.","Kalan tereyağını köpürene kadar kızdırıp masada etin üzerine gezdirin."],
 tip:"Eti yarı dondurulmuş haldeyken keserseniz kâğıt inceliğinde dilimler elde edersiniz.",
 story:"İskender kebabın hikâyesi 1867'de Bursa'da başlar. İskender Efendi'nin, kuzuyu yatay şişte değil dikey şişte, közün karşısında pişirme fikriyle bugünkü dönerin atası sayılan yöntemi geliştirdiği anlatılır. Ailesinin işlettiği Kebapçı İskender hâlâ Bursa'da açık ve 'İskender' adı ailenin tescilli markası. Bu yüzden başka yerlerde aynı yemek çoğu zaman 'Bursa kebabı' gibi isimlerle satılır."},
{title:"Mantı",emoji:"🥟",mins:90,time:"90 dk",serves:"4 kişilik",level:"Orta",legend:true,
 desc:"Minik kıymalı hamur bohçaları, sarımsaklı yoğurt ve biberli tereyağıyla.",yt:"kayseri mantısı tarifi",
 ing:["3 su bardağı un","1 adet yumurta","1 su bardağı ılık su","250 g kıyma","1 adet küçük soğan (rendelenmiş)","2 su bardağı yoğurt","2 diş sarımsak","3 yemek kaşığı tereyağı","1 yemek kaşığı salça (isteğe bağlı)","Pul biber, kuru nane, tuz, karabiber"],
 steps:["Un, yumurta, tuz ve suyu sert bir hamur olana kadar yoğurun; üzerini örtüp 30 dakika dinlendirin.","Kıymayı rendelenmiş soğan, tuz ve karabiberle yoğurun.","Hamuru ince açıp 2–3 cm'lik kareler kesin.","Her karenin ortasına nohut büyüklüğünde iç koyup dört köşesini birleştirerek kapatın.","Mantıları kaynayan tuzlu suda yüzeye çıkıp yumuşayana kadar 10–12 dakika haşlayın.","Süzüp tabaklara alın, sarımsaklı yoğurdu üzerine dökün.","Tereyağını pul biber ve istenirse salçayla kızdırıp üzerine gezdirin, nane serpin."],
 tip:"Bol yapıp tepside kurutursanız aylarca saklayabilirsiniz; kuru mantıyı haşlarken süreyi biraz uzatın.",
 story:"Mantının Orta Asya'dan Türklerle birlikte Anadolu'ya geldiği kabul edilir. En ünlüsü Kayseri mantısıdır ve Kayseri geleneğine göre iyi mantı öylesine küçük olmalıdır ki bir kaşığa 40 tane sığsın. Eskiden kız isteme ya da gelin görmeye giden kaynanaların, müstakbel gelinin hünerini mantısının inceliğine bakarak ölçtüğü anlatılır."},
{title:"Hünkâr Beğendi",emoji:"🍖",mins:100,time:"100 dk",serves:"4 kişilik",level:"Orta",legend:true,
 desc:"Közlenmiş patlıcanlı, peynirli beğendi üzerinde yumuşacık et yahnisi.",yt:"hünkar beğendi tarifi",
 ing:["500 g kuşbaşı kuzu veya dana eti","1 adet soğan","2 adet domates","1 yemek kaşığı salça","4 adet büyük patlıcan","2 yemek kaşığı tereyağı","2 yemek kaşığı un","2 su bardağı süt","1 avuç rendelenmiş kaşar","Tuz, karabiber, sıcak su"],
 steps:["Eti tencerede kendi suyunu salıp çekene kadar kavurun, doğranmış soğanı ekleyip pembeleştirin.","Salça ve rendelenmiş domatesi ekleyin, üzerini geçecek kadar sıcak su koyup kısık ateşte et yumuşayana kadar 60–70 dakika pişirin.","Patlıcanları ocak ateşinde ya da fırında her yanı yumuşayana kadar közleyin, kabuklarını soyup limonlu suda bekletin ve ince kıyın.","Tereyağında unu kokusu çıkana kadar kavurun, sütü azar azar ekleyip koyu bir beşamel yapın.","Patlıcanları beşamele katıp 5 dakika karıştırarak pişirin; kaşarı ve tuzu ekleyin.","Beğendiyi tabağa yayın, ortasına eti sosuyla birlikte koyun."],
 tip:"Patlıcanın dumanlı tadı beğendinin ruhudur; mümkünse ocak ateşinde közleyin.",
 story:"Adı 'sultanın beğendiği' anlamına gelir. En bilinen anlatıya göre 1869'da Fransa İmparatoriçesi Eugénie, Sultan Abdülaziz'in konuğu olarak İstanbul'a geldiğinde ziyafette sunulan bu patlıcanlı beğendiyi çok beğenmiş ve yemeğin adı böyle konmuş. Tarifi soran imparatoriçeye aşçıbaşının tarif değil 'imparatoriçenin aşçısının bir sultan mutfağında yetişmesi gerektiğini' söylediği de anlatılır. Bunlar belgeden çok hikâyedir, ama yemek bugün Osmanlı mutfağının simgelerinden biri."},
{title:"Ezogelin Çorbası",emoji:"🥣",mins:40,time:"40 dk",serves:"6 kişilik",level:"Kolay",legend:true,
 desc:"Kırmızı mercimek, bulgur ve pirinçle yapılan naneli, pul biberli çorba.",yt:"ezogelin çorbası tarifi",
 ing:["1 su bardağı kırmızı mercimek","2 yemek kaşığı pirinç","2 yemek kaşığı ince bulgur","1 adet soğan","1 yemek kaşığı domates salçası","1 yemek kaşığı biber salçası","2 yemek kaşığı tereyağı","7 su bardağı sıcak su veya et suyu","1 yemek kaşığı kuru nane","1 çay kaşığı pul biber, tuz"],
 steps:["Mercimek, pirinç ve bulguru yıkayıp süzün.","Tereyağında ince doğranmış soğanı pembeleştirin, salçaları ekleyip 2 dakika kavurun.","Mercimek, pirinç, bulgur ve sıcak suyu ekleyip kısık ateşte 30 dakika pişirin.","Tuzunu ayarlayın; çorba koyulaşırsa biraz sıcak su ekleyin. Ezogelin blenderdan geçirilmez, taneli kalır.","Bir kaşık tereyağında naneyi ve pul biberi birkaç saniye kızdırıp çorbanın üzerine gezdirin."],
 tip:"Limon sıkıp yanında turp veya taze soğanla servis etmek Antep usulüdür.",
 story:"Çorba adını, Gaziantep'in Dokuzyol köyünde yaşamış olan Zöhre'den, yani 'Ezo Gelin'den alır. Güzelliğiyle bölgede ün salan Ezo Gelin'in hayatı talihsiz evliliklerle geçti; hikâyesi türkülere ve filmlere konu oldu. Gurbete gelin gittiğinde kaynanasının gönlünü kazanmak için bu çorbayı pişirdiği anlatılır. Bugün Türkiye'nin her lokantasında bulunan bu çorba, onun adını yaşatıyor."},
{title:"Baklava",emoji:"🍯",mins:90,time:"90 dk + dinlenme",serves:"1 tepsi (≈ 30 dilim)",level:"Orta",legend:true,
 desc:"İncecik yufka katları, bol Antep fıstığı, tereyağı ve şerbet.",yt:"hazır yufkadan baklava tarifi",
 ing:["500 g hazır baklava yufkası","250 g tereyağı (eritilmiş)","250 g Antep fıstığı (iri çekilmiş)","3 su bardağı toz şeker","2,5 su bardağı su","Birkaç damla limon suyu"],
 steps:["Şerbet için şeker ve suyu kaynatın, 10 dakika pişirip limon damlatın ve tamamen soğumaya bırakın.","Tepsiyi yağlayın; yufkaları tek tek, her birinin arasına fırçayla tereyağı sürerek yarısı bitene kadar dizin.","Fıstığı eşit şekilde serpin, kalan yufkaları aynı şekilde yağlayarak dizin.","Keskin bir bıçakla baklava dilimi şeklinde kesin, kalan tereyağını üzerine gezdirin.","170°C fırında üzeri altın rengi olana kadar 45–50 dakika pişirin.","Sıcak baklavanın üzerine soğuk şerbeti dökün ve en az 3 saat dinlendirin."],
 tip:"Kural basit: sıcak baklavaya soğuk şerbet. İkisi de sıcak olursa baklava hamurlaşır.",
 story:"Osmanlı sarayında Ramazan'ın 15. günü 'Baklava Alayı' düzenlenirdi: Topkapı Sarayı mutfağında pişen baklavalar tepsilere konup yeniçerilere dağıtılır, tepsiler törenle kışlalara taşınırdı. Bugün baklavanın başkenti sayılan Gaziantep'in Antep baklavası, 2013'te Avrupa Birliği'nde coğrafi işaret alan ilk Türk ürünü oldu."},
{title:"Türk Kahvesi",emoji:"☕",mins:10,time:"10 dk",serves:"2 fincan",level:"Kolay",legend:true,
 desc:"Cezvede, köpüğüyle pişen koyu ve telvesiyle içilen kahve.",yt:"türk kahvesi nasıl yapılır köpüklü",
 ing:["2 tatlı kaşığı (tepeleme) Türk kahvesi","2 kahve fincanı soğuk su","Tercihe göre şeker (az, orta veya şekerli)","Yanına su ve lokum"],
 steps:["Suyu kahve fincanıyla ölçüp cezveye koyun.","Kahveyi ve istenirse şekeri ekleyip iyice karıştırın.","Cezveyi kısık ateşe koyun ve bir daha karıştırmayın.","Kahve kabarıp köpürmeye başlayınca köpüğü kaşıkla fincanlara paylaştırın.","Cezveyi tekrar ateşe koyup ikinci kez kabarınca kahveyi fincanlara yavaşça dökün.","Telvenin dibe çökmesi için bir dakika bekleyin; yanında bir bardak su ve lokumla servis edin."],
 tip:"Kahveyi yüksek ateşte pişirirseniz köpüğü kaçar; sabırla, kısık ateşte pişirin.",
 story:"Kahve İstanbul'a 16. yüzyılda geldi. Şehrin ilk kahvehanesinin 1555'te Tahtakale'de, Şam ve Halep'ten gelen iki tüccar tarafından açıldığı anlatılır. Cezvede pişirilen, telvesiyle içilen bu kahve 'Bir fincan kahvenin kırk yıl hatırı vardır' sözüyle dostluğun simgesi oldu. Kız isteme geleneğinde gelin adayının damada tuzlu kahve yapması hâlâ sürüyor. Türk kahvesi kültürü ve geleneği 2013'te UNESCO Somut Olmayan Kültürel Miras listesine alındı."},
{title:"Keşkek",emoji:"🌾",mins:180,time:"3 saat + 1 gece ıslatma",serves:"8 kişilik",level:"Orta",legend:true,
 desc:"Buğday ve etin saatlerce pişip tokmakla dövüldüğü düğün ve bayram yemeği.",yt:"keşkek tarifi",
 ing:["2 su bardağı aşurelik (kabuksuz) buğday","500 g kemikli kuzu veya tavuk eti","8 su bardağı su","100 g tereyağı","1 tatlı kaşığı pul biber","Tuz"],
 steps:["Buğdayı bir gece önceden bol suda ıslatın.","Eti suyla birlikte haşlayıp köpüğünü alın; yumuşayınca çıkarıp kemiklerinden ayırın ve didin.","Buğdayı et suyunda kısık ateşte, ara ara karıştırarak iyice yumuşayıp dağılana kadar yaklaşık 2 saat pişirin.","Didilmiş eti ve tuzu ekleyin.","Tahta kaşık ya da tokmakla, buğday ve et birbirine karışıp lapa kıvamına gelene kadar dövün.","Servis tabağına alın, pul biberle kızdırılmış tereyağını üzerine gezdirin."],
 tip:"Düdüklü tencerede buğdayı pişirme süresini yarıya indirebilirsiniz.",
 story:"Keşkek Anadolu'da düğünlerde, bayramlarda, hayır yemeklerinde ve yağmur dualarında pişirilen bir imece yemeğidir. Buğday bir gün önceden köyün kadınları tarafından hazırlanır, kazanlar gece boyunca kaynar ve ertesi gün köyün gençleri tokmaklarla keşkeği döver; bu sırada davul zurna çalınır. Bu tören ve yemek, 2011'de 'Keşkek geleneği' adıyla UNESCO Somut Olmayan Kültürel Miras listesine alındı."},
{title:"Menemen",emoji:"🍳",mins:20,time:"20 dk",serves:"2 kişilik",level:"Kolay",legend:false,
 desc:"Domates, biber ve yumurtanın tavada buluştuğu klasik kahvaltı yemeği.",yt:"menemen tarifi",
 ing:["3 adet olgun domates","3 adet sivri veya çarliston biber","3 adet yumurta","1 adet küçük soğan (isteğe bağlı)","2 yemek kaşığı tereyağı veya zeytinyağı","Tuz, karabiber, pul biber"],
 steps:["Biberleri ince doğrayın, domatesleri rendeleyin ya da küp doğrayın.","Tavada yağı ısıtıp (kullanıyorsanız soğanı ve) biberleri 3–4 dakika soteleyin.","Domatesleri ekleyip suyunu biraz çekene kadar 5 dakika pişirin; tuz ve baharatları ekleyin.","Yumurtaları kırın ve çok karıştırmadan, yarı akışkan kalacak şekilde 2 dakika pişirin.","Tavada, yanında taze ekmekle servis edin."],
 tip:"Yumurtayı sona bırakın ve ateşten erken alın; tavanın sıcaklığı pişirmeye devam eder.",
 story:"Adının İzmir'in Menemen ilçesinden geldiği yaygın bir görüştür. Ama menemen asıl ünlü tartışmasıyla bilinir: soğanlı mı olur, soğansız mı? Bu soru Türkiye'de sosyal medyada anketlere, televizyon programlarına ve aile sofralarında bitmeyen tartışmalara konu olur. Tarifte soğanı isteğe bağlı bıraktık; karar sizin."},
{title:"Zeytinyağlı Yaprak Sarma",emoji:"🍃",mins:100,time:"100 dk + soğuma",serves:"6 kişilik",level:"Orta",legend:false,
 desc:"Pirinç, soğan ve baharatlı iç harcın asma yaprağına sarıldığı zeytinyağlı.",yt:"zeytinyağlı yaprak sarma tarifi",
 ing:["250 g salamura asma yaprağı","1,5 su bardağı pirinç","3 adet soğan","1 çay bardağı zeytinyağı","2 yemek kaşığı dolmalık fıstık","2 yemek kaşığı kuş üzümü","1 tatlı kaşığı kuru nane, yarım tatlı kaşığı tarçın, yenibahar","1 tatlı kaşığı şeker","1 adet limon","Tuz, sıcak su"],
 steps:["Yaprakları sıcak suda 10 dakika bekletip tuzunu alın, saplarını kesin.","Zeytinyağında ince doğranmış soğanı ve fıstığı kavurun; yıkanmış pirinci ekleyip 3 dakika çevirin.","Kuş üzümü, baharatlar, şeker, tuz ve yarım bardak sıcak su ekleyip pirinç suyunu çekene kadar pişirin; soğumaya bırakın.","Yaprağın mat yüzüne bir çay kaşığı iç koyup kenarlarını içe katlayarak sıkıca sarın.","Tencerenin dibine birkaç yaprak serip sarmaları dizin, üzerine limon dilimleri ve bir tabak kapatın.","Sarmaların üstünü geçecek kadar sıcak su ekleyip kısık ateşte 45–50 dakika pişirin; tencerede soğumaya bırakın."],
 tip:"Zeytinyağlı sarma tencerede soğuyunca demlenir; ertesi gün daha lezzetli olur.",
 story:"Dolma 'doldurmak' fiilinden, sarma 'sarmak' fiilinden gelir; Osmanlı saray mutfağında onlarca çeşidi yapılırdı. Etsiz, zeytinyağlı olanlara bu yüzden halk arasında 'yalancı dolma' denir: görünüşü etli dolma gibi, ama içinde et yoktur. Zeytinyağlılar Türk sofrasında soğuk yenen ayrı bir yemek grubu olarak bugün de ayrıcalıklı yerini korur."},
{title:"Fırın Sütlaç",emoji:"🍮",mins:60,time:"60 dk + soğuma",serves:"6 kase",level:"Kolay",legend:false,
 desc:"Pirinçli sütlü tatlının üzeri fırında kızartılmış hali.",yt:"fırın sütlaç tarifi",
 ing:["1 litre süt","Yarım su bardağı pirinç","1 su bardağı su","1 su bardağı toz şeker","2 yemek kaşığı pirinç unu veya nişasta","1 paket vanilin (isteğe bağlı)","Üzeri için tarçın"],
 steps:["Pirinci suyla, suyunu çekip yumuşayana kadar 15 dakika haşlayın.","Sütü ekleyip kaynamaya bırakın, şekeri ilave edin.","Pirinç ununu yarım bardak soğuk sütle açıp karıştırarak tencereye ekleyin; kıvam alana kadar 10 dakika pişirin.","Vanilini ekleyip fırına dayanıklı kaselere paylaştırın.","Kaseleri su dolu bir tepsiye dizin; fırının üst ızgarasında üzeri kızarana kadar 15–20 dakika pişirin.","Oda sıcaklığında soğuyunca buzdolabına kaldırın, tarçınla servis edin."],
 tip:"Tepsiye su koymak sütlacın alttan pişip kesilmesini önler, sadece üstü kızarır.",
 story:"Sütlaç Osmanlı saray mutfağının sütlü tatlılarındandır ve 'sütlü aş' sözünden türediği düşünülür. İstanbul'da sütlü tatlılar uzun süre muhallebicilerin işiydi; 20. yüzyılın başında şehrin muhallebicilik ve dondurma geleneğinde Balkanlardan, özellikle Arnavutluk ve Makedonya'dan gelen ustaların büyük payı vardı. Üzerini fırında kızartma alışkanlığı sonradan yayıldı ve bugün 'fırın sütlaç' ayrı bir klasik sayılıyor."}
);
Object.assign(EN_RECIPES,{
"İskender Kebap":{title:"İskender Kebab",time:"45 min",serves:"4 people",yt:"iskender kebab recipe",desc:"Thinly sliced meat over pide with tomato sauce, sizzling butter and yoghurt.",
 ing:["500 g beef sirloin or tenderloin, sliced very thin","4 pide or flatbreads","2 tbsp tomato paste","2 grated tomatoes","100 g butter","2 cups yoghurt","4 long green peppers","1 onion (grated, for the marinade)","Salt, black pepper"],
 steps:["Marinate the meat for 30 minutes with the juice of the grated onion, salt and pepper.","Cube the bread, spread it over the plates and warm it briefly in the oven.","Cook the tomato paste and grated tomato in 1 tbsp butter for 5 minutes, then add water to make a loose sauce.","Sear the meat in batches in a very hot pan for 1–2 minutes.","Pour half the sauce over the bread, lay the meat on top and pour over the rest of the sauce.","Char the peppers and add them to the plate with the yoghurt on the side.","Heat the remaining butter until foaming and pour it over the meat at the table."],
 tip:"Slice the meat while it's half-frozen and you'll get paper-thin slices.",
 story:"The story of İskender kebab begins in Bursa in 1867. İskender Efendi is said to have developed the method now seen as the ancestor of döner: roasting lamb on a vertical rather than horizontal spit, facing the embers. His family's restaurant, Kebapçı İskender, is still open in Bursa, and 'İskender' is the family's registered trademark, which is why elsewhere the dish is often sold under names like 'Bursa kebab'."},
"Mantı":{title:"Mantı (Turkish Dumplings)",time:"90 min",serves:"4 people",yt:"turkish manti recipe",desc:"Tiny dumplings filled with minced meat, served with garlic yoghurt and chilli butter.",
 ing:["3 cups flour","1 egg","1 cup lukewarm water","250 g minced meat","1 small onion, grated","2 cups yoghurt","2 garlic cloves","3 tbsp butter","1 tbsp tomato paste (optional)","Chilli flakes, dried mint, salt, black pepper"],
 steps:["Knead the flour, egg, salt and water into a firm dough; cover and rest for 30 minutes.","Mix the mince with the grated onion, salt and pepper.","Roll the dough out thinly and cut it into 2–3 cm squares.","Put a chickpea-sized piece of filling in the middle of each square and pinch the four corners together.","Boil the dumplings in salted water until they float and are tender, 10–12 minutes.","Drain onto plates and pour over the garlic yoghurt.","Sizzle the butter with chilli flakes (and tomato paste, if using), drizzle over and sprinkle with mint."],
 tip:"Make a big batch and dry them on trays to keep for months; cook dried mantı a little longer.",
 story:"Mantı is believed to have come to Anatolia from Central Asia with the Turks. The most famous is Kayseri mantı, and Kayseri tradition says good mantı should be so small that 40 fit on one spoon. It is said that mothers-in-law once judged a prospective bride's skill by how tiny her mantı were."},
"Hünkâr Beğendi":{title:"Hünkâr Beğendi (Sultan's Delight)",time:"100 min",serves:"4 people",yt:"hunkar begendi recipe",desc:"Tender meat stew on a smoky aubergine and cheese purée.",
 ing:["500 g diced lamb or beef","1 onion","2 tomatoes","1 tbsp tomato paste","4 large aubergines","2 tbsp butter","2 tbsp flour","2 cups milk","A handful of grated kaşar or other melting cheese","Salt, black pepper, hot water"],
 steps:["Cook the meat in a pot until it releases and reabsorbs its juices, then add the chopped onion and soften.","Add the tomato paste and grated tomato, cover with hot water and simmer until tender, 60–70 minutes.","Char the aubergines over a flame or in the oven until soft all over, peel, soak in lemony water and chop finely.","Cook the flour in the butter until toasty, then whisk in the milk gradually to make a thick béchamel.","Stir the aubergine into the béchamel and cook for 5 minutes; add the cheese and salt.","Spread the purée on a plate and spoon the meat and its sauce into the middle."],
 tip:"The smoky taste of the aubergine is the soul of the dish; char it over an open flame if you can.",
 story:"The name means 'the sultan liked it'. The best-known story says that when Empress Eugénie of France visited Istanbul as Sultan Abdülaziz's guest in 1869, she loved this aubergine purée served at a banquet, and the dish got its name. When she asked for the recipe, the head cook supposedly replied that her cook would have to train in a sultan's kitchen instead. These are stories more than documented facts, but the dish is now a symbol of Ottoman cuisine."},
"Ezogelin Çorbası":{title:"Ezogelin Soup",time:"40 min",serves:"6 people",yt:"ezogelin soup recipe",desc:"A red lentil, bulgur and rice soup with mint and chilli flakes.",
 ing:["1 cup red lentils","2 tbsp rice","2 tbsp fine bulgur","1 onion","1 tbsp tomato paste","1 tbsp red pepper paste","2 tbsp butter","7 cups hot water or stock","1 tbsp dried mint","1 tsp chilli flakes, salt"],
 steps:["Rinse and drain the lentils, rice and bulgur.","Soften the finely chopped onion in butter, add both pastes and fry for 2 minutes.","Add the lentils, rice, bulgur and hot water and simmer gently for 30 minutes.","Season with salt; add a little hot water if it gets too thick. Ezogelin isn't blended; it stays textured.","Sizzle the mint and chilli flakes in a spoonful of butter for a few seconds and drizzle over the soup."],
 tip:"Serving it with a squeeze of lemon and radish or spring onion is the Antep way.",
 story:"The soup is named after Zöhre, known as 'Ezo the Bride', who lived in the village of Dokuzyol near Gaziantep. Famed for her beauty, she had a life of unhappy marriages, and her story became the subject of folk songs and films. It is said she cooked this soup to win over her mother-in-law after marrying far from home. Today the soup, served in almost every Turkish restaurant, keeps her name alive."},
"Baklava":{title:"Baklava",time:"90 min + resting",serves:"1 tray (≈ 30 pieces)",yt:"easy baklava recipe filo",desc:"Paper-thin pastry layers, plenty of pistachios, butter and syrup.",
 ing:["500 g filo pastry","250 g butter, melted","250 g pistachios, coarsely ground","3 cups sugar","2.5 cups water","A few drops of lemon juice"],
 steps:["For the syrup, boil the sugar and water for 10 minutes, add the lemon and leave to cool completely.","Butter a tray; lay the filo sheets one by one, brushing butter between each, until half are used.","Scatter the pistachios evenly and lay the remaining sheets the same way.","Cut into diamonds with a sharp knife and pour the remaining butter over the top.","Bake at 170°C until golden, 45–50 minutes.","Pour the cold syrup over the hot baklava and rest for at least 3 hours."],
 tip:"The rule is simple: cold syrup on hot baklava. If both are hot, it turns soggy.",
 story:"The Ottoman palace held a 'Baklava Procession' on the 15th day of Ramadan: baklava baked in the Topkapı Palace kitchens was set on trays and handed out to the Janissaries, with the trays carried ceremonially to the barracks. Antep baklava from Gaziantep, today's baklava capital, became the first Turkish product to receive European Union geographical protection, in 2013."},
"Türk Kahvesi":{title:"Turkish Coffee",time:"10 min",serves:"2 cups",yt:"how to make turkish coffee",desc:"Strong coffee brewed in a cezve with its foam and drunk with the grounds settled.",
 ing:["2 heaped teaspoons Turkish coffee","2 coffee cups of cold water","Sugar to taste (none, medium or sweet)","Water and Turkish delight, to serve"],
 steps:["Measure the water with the coffee cups and pour it into the cezve.","Add the coffee and sugar, if using, and stir well.","Put the cezve on low heat and don't stir again.","When it starts to rise and foam, spoon the foam into the cups.","Return the cezve to the heat and, when it rises a second time, pour the coffee slowly into the cups.","Wait a minute for the grounds to settle; serve with a glass of water and Turkish delight."],
 tip:"On high heat the foam boils away; brew it patiently on low heat.",
 story:"Coffee reached Istanbul in the 16th century; the city's first coffeehouse is said to have opened in Tahtakale in 1555, run by two merchants from Damascus and Aleppo. Brewed in a cezve and drunk with its grounds, it became a symbol of friendship, as in the saying 'a cup of coffee is remembered for forty years'. In the tradition of asking for a bride's hand, the bride-to-be still serves the groom a salted coffee. Turkish coffee culture and tradition joined UNESCO's Intangible Cultural Heritage list in 2013."},
"Keşkek":{title:"Keşkek",time:"3 hours + overnight soaking",serves:"8 people",yt:"keskek recipe",desc:"A wedding and festival dish of wheat and meat cooked for hours and pounded smooth.",
 ing:["2 cups hulled wheat","500 g bone-in lamb or chicken","8 cups water","100 g butter","1 tsp chilli flakes","Salt"],
 steps:["Soak the wheat overnight in plenty of water.","Boil the meat in the water, skimming the foam; when tender, lift it out, take it off the bone and shred it.","Cook the wheat in the stock on low heat, stirring now and then, until very soft and falling apart, about 2 hours.","Add the shredded meat and salt.","Pound with a wooden spoon or pestle until the wheat and meat come together into a thick porridge.","Transfer to a plate and pour over butter sizzled with chilli flakes."],
 tip:"A pressure cooker halves the time it takes to cook the wheat.",
 story:"Keşkek is a communal dish cooked across Anatolia for weddings, religious festivals, charity meals and rain prayers. The village women prepare the wheat the day before, the cauldrons simmer through the night, and the next day the young men pound it with wooden mallets to the sound of drums and pipes. The ceremony and dish were added to UNESCO's Intangible Cultural Heritage list in 2011 as the 'Ceremonial Keşkek tradition'."},
"Menemen":{title:"Menemen",time:"20 min",serves:"2 people",yt:"menemen recipe",desc:"The classic Turkish breakfast of tomatoes, peppers and eggs in one pan.",
 ing:["3 ripe tomatoes","3 long green peppers","3 eggs","1 small onion (optional)","2 tbsp butter or olive oil","Salt, black pepper, chilli flakes"],
 steps:["Finely chop the peppers and grate or dice the tomatoes.","Heat the fat and sauté the peppers (with the onion, if using) for 3–4 minutes.","Add the tomatoes and cook for 5 minutes until slightly reduced; season.","Crack in the eggs and cook for 2 minutes, stirring very little so they stay soft.","Serve in the pan with fresh bread."],
 tip:"Add the eggs last and take the pan off early; the heat keeps cooking them.",
 story:"The name is widely thought to come from the town of Menemen near İzmir. But menemen is best known for its great debate: with onion or without? The question fuels polls on social media, TV segments and endless family arguments in Türkiye. We've left the onion optional; the choice is yours."},
"Zeytinyağlı Yaprak Sarma":{title:"Stuffed Vine Leaves in Olive Oil",time:"100 min + cooling",serves:"6 people",yt:"turkish stuffed vine leaves recipe",desc:"Vine leaves rolled around a spiced rice and onion filling, cooked in olive oil.",
 ing:["250 g brined vine leaves","1.5 cups rice","3 onions","1 small glass olive oil","2 tbsp pine nuts","2 tbsp currants","1 tsp dried mint, half a tsp each cinnamon and allspice","1 tsp sugar","1 lemon","Salt, hot water"],
 steps:["Soak the leaves in hot water for 10 minutes to remove the salt, then trim the stems.","Fry the finely chopped onion and pine nuts in olive oil; add the rinsed rice and stir for 3 minutes.","Add the currants, spices, sugar, salt and half a cup of hot water and cook until absorbed; leave to cool.","Put a teaspoon of filling on the matte side of a leaf, fold in the sides and roll up tightly.","Line a pot with a few leaves, pack in the rolls, top with lemon slices and weigh down with a plate.","Add hot water to cover and simmer gently for 45–50 minutes; cool in the pot."],
 tip:"Olive-oil dishes improve as they cool in the pot; they taste even better the next day.",
 story:"Dolma comes from the verb 'to stuff' and sarma from 'to wrap'; the Ottoman palace kitchen made dozens of kinds. The meatless olive-oil versions are popularly called 'yalancı dolma', 'liar's dolma', because they look like meat dolma but contain none. Olive-oil dishes remain a class of their own on the Turkish table, served cold."},
"Fırın Sütlaç":{title:"Baked Rice Pudding",time:"60 min + cooling",serves:"6 bowls",yt:"turkish baked rice pudding sutlac recipe",desc:"Turkish rice pudding with its top browned in the oven.",
 ing:["1 litre milk","Half a cup rice","1 cup water","1 cup sugar","2 tbsp rice flour or cornflour","1 sachet vanilla (optional)","Cinnamon, to serve"],
 steps:["Cook the rice in the water until absorbed and soft, 15 minutes.","Add the milk and bring to the boil; add the sugar.","Mix the rice flour with half a cup of cold milk and stir it into the pot; cook for 10 minutes until thickened.","Add the vanilla and pour into ovenproof bowls.","Stand the bowls in a tray of water and bake on the top shelf until browned, 15–20 minutes.","Cool to room temperature, chill, and serve with cinnamon."],
 tip:"The water in the tray stops the bottom from overheating and curdling; only the top browns.",
 story:"Sütlaç is one of the milk puddings of the Ottoman palace kitchen, and its name is thought to come from 'sütlü aş', milky dish. In Istanbul, milk puddings were long the trade of the muhallebici, the pudding shops, and in the early 20th century masters from the Balkans, especially from Albania and Macedonia, played a large part in the city's pudding and ice-cream tradition. Browning the top in the oven spread later, and 'fırın sütlaç' is now a classic of its own."}
});
Object.assign(NEEDS,{
 "tr-3":["dana_eti","ekmek","salca","domates","tereyagi","yogurt","biber","sogan"],
 "tr-4":["un","yumurta","kiyma","sogan","yogurt","sarimsak","tereyagi","pul_biber","nane"],
 "tr-5":["dana_eti","sogan","domates","salca","patlican","tereyagi","un","sut","kasar"],
 "tr-6":["kirmizi_mercimek","pirinc","bulgur","sogan","salca","tereyagi","nane","pul_biber"],
 "tr-7":["yufka","tereyagi","antep_fistigi","seker","limon"],
 "tr-8":["kahve","seker"],
 "tr-9":["bugday",["dana_eti","tavuk"],"tereyagi","pul_biber"],
 "tr-10":["domates","biber","yumurta",["tereyagi","zeytinyagi"],"pul_biber"],
 "tr-11":["asma_yapragi","pirinc","sogan","zeytinyagi","kuru_meyve","nane","seker","limon"],
 "tr-12":["sut","pirinc","seker",["nisasta","un"]]
});
WHERE["tr-3"]=[{n:"Kebapçı İskender",c:"Bursa",tr:"İskender kebabın doğduğu yer; 1867'den beri İskender Efendi'nin ailesi tarafından işletiliyor.",en:"The birthplace of İskender kebab, run by İskender Efendi's family since 1867."}];
WHERE["tr-8"]=[{n:"Kurukahveci Mehmet Efendi",c:"İstanbul, Eminönü (Tahtakale)",tr:"Türk kahvesinin en tanınmış kavurucusu; Mısır Çarşısı'nın hemen yanındaki tarihi dükkânında önünde her zaman kuyruk olur.",en:"Turkish coffee's best-known roaster; there's always a queue at its historic shop right by the Spice Bazaar."}];

/* ---- Kalori bilgileri (yaklaşık, porsiyon başına) ---- */
const KCAL={
 "tr-0":[180,"1 kase","1 bowl"],"tr-1":[420,"1 porsiyon","1 serving"],"tr-2":[320,"1 kase","1 bowl"],"tr-3":[850,"1 porsiyon","1 serving"],
 "tr-4":[600,"1 porsiyon","1 serving"],"tr-5":[650,"1 porsiyon","1 serving"],"tr-6":[200,"1 kase","1 bowl"],"tr-7":[230,"1 dilim","1 piece"],
 "tr-8":[25,"1 fincan (orta şekerli)","1 cup (medium sweet)"],"tr-9":[450,"1 porsiyon","1 serving"],"tr-10":[260,"1 porsiyon","1 serving"],
 "tr-11":[300,"6 adet","6 rolls"],"tr-12":[290,"1 kase","1 bowl"],
 "it-0":[650,"1 porsiyon","1 serving"],"it-1":[450,"1 dilim","1 slice"],"it-2":[850,"1 pizza","1 pizza"],
 "jp-0":[650,"1 kase","1 bowl"],"jp-1":[80,"1 kase","1 bowl"],
 "mx-0":[230,"1 porsiyon (cips hariç)","1 serving (without chips)"],"mx-1":[600,"1 porsiyon","1 serving"],
 "in-0":[550,"1 porsiyon (pilav hariç)","1 serving (without rice)"],"in-1":[280,"1 porsiyon","1 serving"],
 "fr-0":[110,"1 adet (sade)","1 crêpe (plain)"],"fr-1":[450,"1 kase","1 bowl"],
 "cn-0":[450,"1 porsiyon (pilav hariç)","1 serving (without rice)"],"cn-1":[450,"10 adet","10 dumplings"],
 "es-0":[600,"1 porsiyon","1 serving"],"es-1":[160,"1 kase","1 bowl"],
 "th-0":[650,"1 porsiyon","1 serving"],"th-1":[150,"1 kase","1 bowl"],
 "kr-0":[600,"1 kase","1 bowl"],"kr-1":[450,"1 kase","1 bowl"]
};
/* ek Türk tarifleri (veri/turk-tarifleri.js) – mevcut anahtarlar (tr-0…tr-12) değişmez, yenileri sona eklenir */
const TR_EXTRA_KEYS={},TR_EXTRA_IMG={};
if(window.TR_EXTRA){const trc=DATA.find(c=>c.id==="tr");
  window.TR_EXTRA.forEach(r=>{if(trc.recipes.some(x=>x.title===r.title))return;trc.recipes.push(r);const key="tr-"+(trc.recipes.length-1);TR_EXTRA_KEYS[r.title]=key;
    const en=(window.TR_EXTRA_EN||{})[r.title];if(en)EN_RECIPES[r.title]=en;
    const m=(window.TR_EXTRA_META||{})[r.title];if(m&&m.n)NEEDS[key]=m.n;
    const kc=(window.TR_EXTRA_KCAL||{})[r.title];if(kc)KCAL[key]=kc;
    const ph=(window.TR_EXTRA_PHOTOS||{})[r.title];if(ph&&ph.u){r.img=ph.u;r.photo=ph;TR_EXTRA_IMG[key]=ph.u}})}
const RECIPES=[];
DATA.forEach(c=>c.recipes.forEach((r,i)=>RECIPES.push({...r,key:c.id+"-"+i,country:c,order:RECIPES.length,en:EN_RECIPES[r.title]})));
RECIPES.forEach(r=>{const k=KCAL[r.key];if(k){r.kcal=k[0];r.kcalUnit=k[1];r.kcalUnitEn=k[2]}});
const KU=r=>LANG==="en"?r.kcalUnitEn:r.kcalUnit;
const FLAGS={"tr": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%2220%22%20fill%3D%22%23E30A17%22/%3E%3Ccircle%20cx%3D%2211.25%22%20cy%3D%2210%22%20r%3D%225%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2212.5%22%20cy%3D%2210%22%20r%3D%224%22%20fill%3D%22%23E30A17%22/%3E%3Cpath%20d%3D%22M14.100%2C10.000%20L15.827%2C9.439%20L15.827%2C7.622%20L16.895%2C9.092%20L18.623%2C8.531%20L17.555%2C10.000%20L18.623%2C11.469%20L16.895%2C10.908%20L15.827%2C12.378%20L15.827%2C10.561Z%22%20fill%3D%22%23fff%22/%3E%3C/svg%3E", "it": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23009246%22/%3E%3Crect%20x%3D%2210%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23fff%22/%3E%3Crect%20x%3D%2220%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23CE2B37%22/%3E%3C/svg%3E", "jp": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%2220%22%20fill%3D%22%23fff%22/%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2210%22%20r%3D%226%22%20fill%3D%22%23BC002D%22/%3E%3C/svg%3E", "mx": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23006847%22/%3E%3Crect%20x%3D%2210%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23fff%22/%3E%3Crect%20x%3D%2220%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23CE1126%22/%3E%3Cellipse%20cx%3D%2215%22%20cy%3D%2210.6%22%20rx%3D%222.6%22%20ry%3D%222.2%22%20fill%3D%22%238C5A2B%22/%3E%3Cpath%20d%3D%22M12.6%2012.4q2.4%201.8%204.8%200%22%20stroke%3D%22%233F8F3F%22%20stroke-width%3D%22.7%22%20fill%3D%22none%22/%3E%3Ccircle%20cx%3D%2215.9%22%20cy%3D%229%22%20r%3D%22.8%22%20fill%3D%22%235a3a1a%22/%3E%3C/svg%3E", "in": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%226.67%22%20fill%3D%22%23FF9933%22/%3E%3Crect%20y%3D%226.67%22%20width%3D%2230%22%20height%3D%226.67%22%20fill%3D%22%23fff%22/%3E%3Crect%20y%3D%2213.33%22%20width%3D%2230%22%20height%3D%226.67%22%20fill%3D%22%23138808%22/%3E%3Cg%20stroke%3D%22%23000080%22%20stroke-width%3D%22.35%22%20fill%3D%22none%22%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2210%22%20r%3D%222.8%22%20stroke-width%3D%22.55%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2217.60%22%20y2%3D%2210.00%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2217.51%22%20y2%3D%2210.67%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2217.25%22%20y2%3D%2211.30%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2216.84%22%20y2%3D%2211.84%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2216.30%22%20y2%3D%2212.25%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2215.67%22%20y2%3D%2212.51%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2215.00%22%20y2%3D%2212.60%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2214.33%22%20y2%3D%2212.51%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2213.70%22%20y2%3D%2212.25%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2213.16%22%20y2%3D%2211.84%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2212.75%22%20y2%3D%2211.30%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2212.49%22%20y2%3D%2210.67%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2212.40%22%20y2%3D%2210.00%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2212.49%22%20y2%3D%229.33%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2212.75%22%20y2%3D%228.70%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2213.16%22%20y2%3D%228.16%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2213.70%22%20y2%3D%227.75%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2214.33%22%20y2%3D%227.49%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2215.00%22%20y2%3D%227.40%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2215.67%22%20y2%3D%227.49%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2216.30%22%20y2%3D%227.75%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2216.84%22%20y2%3D%228.16%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2217.25%22%20y2%3D%228.70%22/%3E%3Cline%20x1%3D%2215%22%20y1%3D%2210%22%20x2%3D%2217.51%22%20y2%3D%229.33%22/%3E%3C/g%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2210%22%20r%3D%22.6%22%20fill%3D%22%23000080%22/%3E%3C/svg%3E", "fr": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%230055A4%22/%3E%3Crect%20x%3D%2210%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23fff%22/%3E%3Crect%20x%3D%2220%22%20width%3D%2210%22%20height%3D%2220%22%20fill%3D%22%23EF4135%22/%3E%3C/svg%3E", "cn": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%2220%22%20fill%3D%22%23EE1C25%22/%3E%3Cpath%20d%3D%22M5.000%2C2.000%20L5.674%2C4.073%20L7.853%2C4.073%20L6.090%2C5.354%20L6.763%2C7.427%20L5.000%2C6.146%20L3.237%2C7.427%20L3.910%2C5.354%20L2.147%2C4.073%20L4.326%2C4.073Z%22%20fill%3D%22%23FFDE00%22/%3E%3Cpath%20d%3D%22M9.143%2C2.514%20L9.619%2C1.966%20L9.246%2C1.343%20L9.914%2C1.628%20L10.391%2C1.080%20L10.328%2C1.803%20L10.996%2C2.088%20L10.288%2C2.251%20L10.224%2C2.975%20L9.851%2C2.352Z%22%20fill%3D%22%23FFDE00%22/%3E%3Cpath%20d%3D%22M11.010%2C4.141%20L11.662%2C3.821%20L11.560%2C3.102%20L12.065%2C3.624%20L12.718%2C3.304%20L12.378%2C3.946%20L12.884%2C4.467%20L12.168%2C4.343%20L11.829%2C4.985%20L11.726%2C4.266Z%22%20fill%3D%22%23FFDE00%22/%3E%3Cpath%20d%3D%22M11.038%2C6.725%20L11.765%2C6.699%20L11.964%2C6.001%20L12.213%2C6.683%20L12.939%2C6.657%20L12.367%2C7.105%20L12.616%2C7.787%20L12.014%2C7.382%20L11.442%2C7.830%20L11.641%2C7.131Z%22%20fill%3D%22%23FFDE00%22/%3E%3Cpath%20d%3D%22M9.219%2C8.375%20L9.899%2C8.632%20L10.353%2C8.064%20L10.319%2C8.790%20L10.999%2C9.046%20L10.298%2C9.239%20L10.265%2C9.964%20L9.865%2C9.357%20L9.165%2C9.550%20L9.618%2C8.982Z%22%20fill%3D%22%23FFDE00%22/%3E%3C/svg%3E", "es": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%2220%22%20fill%3D%22%23AA151B%22/%3E%3Crect%20y%3D%225%22%20width%3D%2230%22%20height%3D%2210%22%20fill%3D%22%23F1BF00%22/%3E%3Crect%20x%3D%227%22%20y%3D%227.6%22%20width%3D%222.8%22%20height%3D%224.6%22%20rx%3D%22.5%22%20fill%3D%22%23AA151B%22%20opacity%3D%22.85%22/%3E%3C/svg%3E", "th": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%2220%22%20fill%3D%22%23A51931%22/%3E%3Crect%20y%3D%223.33%22%20width%3D%2230%22%20height%3D%2213.33%22%20fill%3D%22%23F4F5F8%22/%3E%3Crect%20y%3D%226.67%22%20width%3D%2230%22%20height%3D%226.67%22%20fill%3D%22%232D2A4A%22/%3E%3C/svg%3E", "kr": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2030%2020%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%2230%22%20height%3D%2220%22%20fill%3D%22%23fff%22/%3E%3Cg%20transform%3D%22rotate%2833.69%2015%2010%29%22%3E%3Cpath%20d%3D%22M10%2010a5%205%200%200%201%2010%200a2.5%202.5%200%200%200-5%200a2.5%202.5%200%200%201-5%200z%22%20fill%3D%22%23CD2E3A%22/%3E%3Cpath%20d%3D%22M10%2010a5%205%200%200%200%2010%200a2.5%202.5%200%200%200-5%200a2.5%202.5%200%200%201-5%200z%22%20fill%3D%22%230047A0%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%287.2%204.8%29%20rotate%2833.690067525979785%29%22%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-1.67%22%20width%3D%225%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-0.42%22%20width%3D%225%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%220.83%22%20width%3D%225%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%2822.8%2015.2%29%20rotate%2833.690067525979785%29%22%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-1.67%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22.3%22%20y%3D%22-1.67%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-0.42%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22.3%22%20y%3D%22-0.42%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%220.83%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22.3%22%20y%3D%220.83%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%2822.8%204.8%29%20rotate%28-33.690067525979785%29%22%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-1.67%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22.3%22%20y%3D%22-1.67%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-0.42%22%20width%3D%225%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%220.83%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22.3%22%20y%3D%220.83%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%287.2%2015.2%29%20rotate%28-33.690067525979785%29%22%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-1.67%22%20width%3D%225%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%22-0.42%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22.3%22%20y%3D%22-0.42%22%20width%3D%222.2%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3Crect%20x%3D%22-2.5%22%20y%3D%220.83%22%20width%3D%225%22%20height%3D%22.84%22%20fill%3D%22%23000%22/%3E%3C/g%3E%3C/svg%3E"};
const FL=(c,cls)=>FLAGS[c.id]?`<img class="flg${cls?" "+cls:""}" src="${FLAGS[c.id]}" alt="" aria-hidden="true" loading="lazy" decoding="async">`:c.flagUrl?`<img class="flg fe${cls?" "+cls:""}" src="${c.flagUrl}" alt="" aria-hidden="true" loading="lazy" decoding="async">`:(c.flag||"");
/* ---------- Wikibooks tarifleri: sitenin kendi tarifleri gibi listeye eklenir ----------
   Kaynak: Wikibooks Cookbook (https://en.wikibooks.org/wiki/Cookbook) – metinler CC BY-SA 4.0 lisanslıdır.
   Veri tools/wikibooks/cek.js ile çekilir, tools/wikibooks/donustur.js ile aşağıya gömülür; site internetten tarif çekmez. */
const MDB_AREAS={Turkish:"tr",Italian:"it",Japanese:"jp",Mexican:"mx",Indian:"in",India:"in",French:"fr",Chinese:"cn",Spanish:"es",Thai:"th","South Korean":"kr",Korean:"kr"};
/* mutfak adı (İngilizce sıfat) → [Türkçe ad, ISO ülke kodu] */
const MDB_AREA_TR={"Afghan": ["Afganistan", "af"], "Albanian": ["Arnavutluk", "al"], "Algerian": ["Cezayir", "dz"], "Andorran": ["Andorra", "ad"], "Angolan": ["Angola", "ao"], "Antiguan, Barbudan": ["Antigua ve Barbuda", "ag"], "Argentine": ["Arjantin", "ar"], "Argentinian": ["Arjantin", "ar"], "Armenian": ["Ermenistan", "am"], "Aruban": ["Aruba", "aw"], "Australian": ["Avustralya", "au"], "Austrian": ["Avusturya", "at"], "Azerbaijani": ["Azerbaycan", "az"], "Bahamian": ["Bahamalar", "bs"], "Bahraini": ["Bahreyn", "bh"], "Bangladeshi": ["Bangladeş", "bd"], "Barbadian": ["Barbados", "bb"], "Belarusian": ["Belarus", "by"], "Belgian": ["Belçika", "be"], "Belizean": ["Belize", "bz"], "Beninese": ["Benin", "bj"], "Bermudian": ["Bermuda", "bm"], "Bhutanese": ["Butan", "bt"], "Bolivian": ["Bolivya", "bo"], "Bosnian, Herzegovinian": ["Bosna-Hersek", "ba"], "Motswana": ["Botsvana", "bw"], "Brazilian": ["Brezilya", "br"], "Bruneian": ["Brunei", "bn"], "Bulgarian": ["Bulgaristan", "bg"], "Burkinabe": ["Burkina Faso", "bf"], "Burundian": ["Burundi", "bi"], "Cambodian": ["Kamboçya", "kh"], "Cameroonian": ["Kamerun", "cm"], "Canadian": ["Kanada", "ca"], "Cape Verdian": ["Yeşil Burun", "cv"], "Caymanian": ["Cayman Adaları", "ky"], "Central African": ["Orta Afrika", "cf"], "Chadian": ["Çad", "td"], "Chilean": ["Şili", "cl"], "Chinese": ["Çin", "cn"], "Colombian": ["Kolombiya", "co"], "Costa Rican": ["Kosta Rika", "cr"], "Croatian": ["Hırvatistan", "hr"], "Cuban": ["Küba", "cu"], "Cypriot": ["Kıbrıs", "cy"], "Czech": ["Çekya", "cz"], "Danish": ["Danimarka", "dk"], "Djibouti": ["Cibuti", "dj"], "Dominican": ["Dominik", "do"], "Congolese": ["Kongo", "cd"], "Ecuadorean": ["Ekvador", "ec"], "Egyptian": ["Mısır", "eg"], "Salvadoran": ["El Salvador", "sv"], "Equatorial Guinean": ["Ekvator Ginesi", "gq"], "Eritrean": ["Eritre", "er"], "Estonian": ["Estonya", "ee"], "Ethiopian": ["Etiyopya", "et"], "Faroese": ["Faroe Adaları", "fo"], "Fijian": ["Fiji", "fj"], "Finnish": ["Finlandiya", "fi"], "French": ["Fransa", "fr"], "Gabonese": ["Gabon", "ga"], "Gambian": ["Gambiya", "gm"], "Georgian": ["Gürcistan", "ge"], "German": ["Almanya", "de"], "Ghanaian": ["Gana", "gh"], "Gibraltar": ["Cebelitarık", "gi"], "Greek": ["Yunanistan", "gr"], "Greenlandic": ["Grönland", "gl"], "Grenadian": ["Grenada", "gd"], "Guadeloupian": ["Guadeloupe", "gp"], "Guamanian": ["Guam", "gu"], "Guatemalan": ["Guatemala", "gt"], "Channel Islander": ["Manş Adaları", "je"], "Guinean": ["Gine", "gn"], "Guinea-Bissauan": ["Gine-Bissau", "gw"], "Guyanese": ["Guyana", "gy"], "Haitian": ["Haiti", "ht"], "Honduran": ["Honduras", "hn"], "Hong Konger": ["Hong Kong", "hk"], "Hungarian": ["Macaristan", "hu"], "Icelander": ["İzlanda", "is"], "Indian": ["Hindistan", "in"], "Indonesian": ["Endonezya", "id"], "Iranian": ["İran", "ir"], "Iraqi": ["Irak", "iq"], "Irish": ["İrlanda", "ie"], "Israeli": ["İsrail", "il"], "Italian": ["İtalya", "it"], "Ivorian": ["Fildişi Sahili", "ci"], "Jamaican": ["Jamaika", "jm"], "Japanese": ["Japonya", "jp"], "Jordanian": ["Ürdün", "jo"], "Kazakhstani": ["Kazakistan", "kz"], "Kenyan": ["Kenya", "ke"], "Kosovar": ["Kosova", "xk"], "Kuwaiti": ["Kuveyt", "kw"], "Kirghiz": ["Kırgızistan", "kg"], "Laotian": ["Laos", "la"], "Latvian": ["Letonya", "lv"], "Lebanese": ["Lübnan", "lb"], "Mosotho": ["Lesotho", "ls"], "Liberian": ["Liberya", "lr"], "Libyan": ["Libya", "ly"], "Liechtensteiner": ["Lihtenştayn", "li"], "Lithuanian": ["Litvanya", "lt"], "Luxembourger": ["Lüksemburg", "lu"], "Malagasy": ["Madagaskar", "mg"], "Malawian": ["Malavi", "mw"], "Malaysian": ["Malezya", "my"], "Maldivan": ["Maldivler", "mv"], "Malian": ["Mali", "ml"], "Maltese": ["Malta", "mt"], "Mauritian": ["Mauritius", "mu"], "Mexican": ["Meksika", "mx"], "Moldovan": ["Moldova", "md"], "Mongolian": ["Moğolistan", "mn"], "Montenegrin": ["Karadağ", "me"], "Moroccan": ["Fas", "ma"], "Mozambican": ["Mozambik", "mz"], "Burmese": ["Myanmar", "mm"], "Namibian": ["Namibya", "na"], "Nepalese": ["Nepal", "np"], "Dutch": ["Hollanda", "nl"], "New Zealander": ["Yeni Zelanda", "nz"], "Nicaraguan": ["Nikaragua", "ni"], "Nigerien": ["Nijer", "ne"], "Nigerian": ["Nijerya", "ng"], "North Korean": ["Kuzey Kore", "kp"], "Macedonian": ["K. Makedonya", "mk"], "Norwegian": ["Norveç", "no"], "Omani": ["Umman", "om"], "Pakistani": ["Pakistan", "pk"], "Palestinian": ["Filistin", "ps"], "Panamanian": ["Panama", "pa"], "Papua New Guinean": ["Papua Yeni Gine", "pg"], "Paraguayan": ["Paraguay", "py"], "Peruvian": ["Peru", "pe"], "Filipino": ["Filipinler", "ph"], "Polish": ["Polonya", "pl"], "Portuguese": ["Portekiz", "pt"], "Puerto Rican": ["Porto Riko", "pr"], "Qatari": ["Katar", "qa"], "Romanian": ["Romanya", "ro"], "Russian": ["Rusya", "ru"], "Rwandan": ["Ruanda", "rw"], "Saint Lucian": ["Saint Lucia", "lc"], "Samoan": ["Samoa", "ws"], "Sammarinese": ["San Marino", "sm"], "Saudi Arabian": ["Suudi Arabistan", "sa"], "Senegalese": ["Senegal", "sn"], "Serbian": ["Sırbistan", "rs"], "Seychellois": ["Seyşeller", "sc"], "Sierra Leonean": ["Sierra Leone", "sl"], "Singaporean": ["Singapur", "sg"], "Slovak": ["Slovakya", "sk"], "Slovene": ["Slovenya", "si"], "Solomon Islander": ["Solomon Adaları", "sb"], "Somali": ["Somali", "so"], "South African": ["Güney Afrika", "za"], "South Korean": ["Kore", "kr"], "South Sudanese": ["Güney Sudan", "ss"], "Spanish": ["İspanya", "es"], "Sri Lankan": ["Sri Lanka", "lk"], "Sudanese": ["Sudan", "sd"], "Surinamer": ["Surinam", "sr"], "Swedish": ["İsveç", "se"], "Swiss": ["İsviçre", "ch"], "Syrian": ["Suriye", "sy"], "Taiwanese": ["Tayvan", "tw"], "Tadzhik": ["Tacikistan", "tj"], "Tanzanian": ["Tanzanya", "tz"], "Thai": ["Tayland", "th"], "Togolese": ["Togo", "tg"], "Tongan": ["Tonga", "to"], "Trinidadian": ["Trinidad ve Tobago", "tt"], "Tunisian": ["Tunus", "tn"], "Turkish": ["Türkiye", "tr"], "Turkmen": ["Türkmenistan", "tm"], "Tuvaluan": ["Tuvalu", "tv"], "Ugandan": ["Uganda", "ug"], "Ukrainian": ["Ukrayna", "ua"], "Emirati": ["BAE", "ae"], "British": ["Birleşik Krallık", "gb"], "American": ["ABD", "us"], "Uruguayan": ["Uruguay", "uy"], "Uzbekistani": ["Özbekistan", "uz"], "Ni-Vanuatu": ["Vanuatu", "vu"], "Venezuelan": ["Venezuela", "ve"], "Vietnamese": ["Vietnam", "vn"], "Yemeni": ["Yemen", "ye"], "Zambian": ["Zambiya", "zm"], "Zimbabwean": ["Zimbabve", "zw"], "Korean": ["Kore", "kr"], "India": ["Hindistan", "in"], "Bosnian": ["Bosna-Hersek", "ba"], "Unknown": ["Diğer", ""]};
/* Wikibooks'taki bölgesel mutfaklar (bayraksız) – donustur.js doldurur */
const WB_REGIONS={"African":["Afrika",""],"Asian":["Asya",""],"European":["Avrupa",""],"Middle Eastern":["Orta Doğu",""],"Mediterranean":["Akdeniz",""],"South Asian":["Güney Asya",""],"Southeast Asian":["Güneydoğu Asya",""],"East Asian":["Doğu Asya",""],"Caribbean":["Karayipler",""],"North African":["Kuzey Afrika",""],"South American":["Güney Amerika",""],"Central American":["Orta Amerika",""],"North American":["Kuzey Amerika",""],"West Asian":["Batı Asya",""],"Pacific":["Pasifik",""],"Jewish":["Yahudi mutfağı",""]};
Object.assign(MDB_AREA_TR,WB_REGIONS);
/* ülke bayrakları (gömülü, internetsiz görünür) */
/* ---- Elimde ne var? – Wikibooks tarifleri için ek malzemeler ve İngilizce → malzeme eşleştirmesi ---- */
PANTRY.push(
 {id:"kereviz",cat:"veg",e:"🥬",tr:"Kereviz (sap veya kök)",en:"Celery or celeriac"},
 {id:"pirasa",cat:"veg",e:"🥬",tr:"Pırasa",en:"Leek"},
 {id:"marul",cat:"veg",e:"🥗",tr:"Marul veya roka",en:"Lettuce or rocket"},
 {id:"brokoli",cat:"veg",e:"🥦",tr:"Brokoli veya karnabahar",en:"Broccoli or cauliflower"},
 {id:"bezelye",cat:"veg",e:"🫛",tr:"Bezelye",en:"Peas"},
 {id:"misir",cat:"veg",e:"🌽",tr:"Mısır",en:"Sweetcorn"},
 {id:"balkabagi",cat:"veg",e:"🎃",tr:"Balkabağı",en:"Pumpkin or squash"},
 {id:"pancar",cat:"veg",e:"🟣",tr:"Pancar",en:"Beetroot"},
 {id:"tatli_patates",cat:"veg",e:"🍠",tr:"Tatlı patates",en:"Sweet potato"},
 {id:"zeytin",cat:"veg",e:"🫒",tr:"Zeytin",en:"Olives"},
 {id:"dereotu",cat:"veg",e:"🌿",tr:"Dereotu",en:"Dill"},
 {id:"elma",cat:"veg",e:"🍎",tr:"Elma veya armut",en:"Apple or pear"},
 {id:"muz",cat:"veg",e:"🍌",tr:"Muz",en:"Banana"},
 {id:"cilek",cat:"veg",e:"🍓",tr:"Çilek, ahududu veya böğürtlen",en:"Berries"},
 {id:"tropik",cat:"veg",e:"🥭",tr:"Mango veya ananas",en:"Mango or pineapple"},
 {id:"kuzu",cat:"meat",e:"🍖",tr:"Kuzu eti",en:"Lamb"},
 {id:"domuz",cat:"meat",e:"🥓",tr:"Domuz eti veya jambon",en:"Pork or ham"},
 {id:"sucuk",cat:"meat",e:"🌭",tr:"Sosis, sucuk veya chorizo",en:"Sausages or chorizo"},
 {id:"hindi",cat:"meat",e:"🦃",tr:"Hindi veya ördek",en:"Turkey or duck"},
 {id:"balik",cat:"meat",e:"🐟",tr:"Balık (somon, morina, ton vb.)",en:"Fish (salmon, cod, tuna…)"},
 {id:"deniz_urunu",cat:"meat",e:"🦑",tr:"Kalamar, midye veya istiridye",en:"Squid, mussels or clams"},
 {id:"beyaz_peynir",cat:"dairy",e:"🧀",tr:"Beyaz peynir veya feta",en:"Feta or white cheese"},
 {id:"krem_peynir",cat:"dairy",e:"🧀",tr:"Krem peynir, lor veya ricotta",en:"Cream cheese or ricotta"},
 {id:"kabartma",cat:"grain",e:"🧁",tr:"Kabartma tozu veya karbonat",en:"Baking powder or soda"},
 {id:"hazir_hamur",cat:"grain",e:"🥐",tr:"Milföy veya hazır tart hamuru",en:"Puff or shortcrust pastry"},
 {id:"yesil_mercimek",cat:"grain",e:"🟤",tr:"Yeşil veya kahverengi mercimek",en:"Green or brown lentils"},
 {id:"fasulye_diger",cat:"grain",e:"🫘",tr:"Barbunya, siyah veya konserve fasulye",en:"Kidney, black or tinned beans"},
 {id:"kuskus",cat:"grain",e:"🌾",tr:"Kuskus veya irmik",en:"Couscous or semolina"},
 {id:"yulaf",cat:"grain",e:"🌾",tr:"Yulaf",en:"Oats"},
 {id:"badem",cat:"sweet",e:"🌰",tr:"Badem, kaju, pekan veya çam fıstığı",en:"Almonds, cashews, pecans or pine nuts"},
 {id:"hindistan_cevizi",cat:"sweet",e:"🥥",tr:"Hindistan cevizi (sütü veya rendesi)",en:"Coconut (milk or desiccated)"},
 {id:"bal",cat:"sweet",e:"🍯",tr:"Bal, pekmez veya şurup",en:"Honey, syrup or molasses"},
 {id:"cikolata",cat:"sweet",e:"🍫",tr:"Çikolata",en:"Chocolate"},
 {id:"vanilya",cat:"sweet",e:"🍦",tr:"Vanilya",en:"Vanilla"},
 {id:"tarcin",cat:"sauce",e:"🟤",tr:"Tarçın",en:"Cinnamon"},
 {id:"tatli_baharat",cat:"sauce",e:"🟤",tr:"Muskat, yenibahar, karanfil veya kakule",en:"Nutmeg, allspice, cloves or cardamom"},
 {id:"kori",cat:"sauce",e:"🟡",tr:"Köri tozu veya köri ezmesi",en:"Curry powder or paste"},
 {id:"hardal",cat:"sauce",e:"🟡",tr:"Hardal",en:"Mustard"},
 {id:"mayonez",cat:"sauce",e:"🥚",tr:"Mayonez",en:"Mayonnaise"},
 {id:"ketcap",cat:"sauce",e:"🍅",tr:"Ketçap veya acı sos",en:"Ketchup or hot sauce"},
 {id:"istiridye_sosu",cat:"sauce",e:"🫙",tr:"İstiridye veya hoisin sosu",en:"Oyster or hoisin sauce"},
 {id:"sebze_suyu",cat:"sauce",e:"🥣",tr:"Sebze suyu",en:"Vegetable stock"},
 {id:"sarap",cat:"sauce",e:"🍷",tr:"Şarap veya mutfak şarabı",en:"Wine or cooking wine"}
);
PANTRY.forEach(p=>PANTRY_BY[p.id]=p);
/* sıra önemli: ilk eşleşen kural kazanır; tuz, karabiber, su ve sıvı yağ her mutfakta var sayılır */
const MDB_PANTRY_RULES=[
 [/^(salt|.*\bsea salt|kosher salt|.*water|ice|black pepper|white pepper|pepper|ground pepper|.*vegetable oil|.*sunflower oil|.*canola oil|.*rapeseed oil|oil|.*groundnut oil|.*ground nut oil|.*peanut oil|cooking spray|all-purpose seasoning|.*peppercorns?)$/,null],
 [/vinegar/,"sirke"],
 [/rolled oats|porridge oats|^oats$|oatmeal/,"yulaf"],
 [/buttermilk/,"sut"],
 [/butter ?beans?/,"kuru_fasulye"],
 [/sausage|chorizo|salami|pepperoni|kielbasa|frankfurter/,"sucuk"],
 [/spring onion|scallion|green onion|chive/,"yesil_sogan"],
 [/onion|shallot|challot/,"sogan"],
 [/garlic/,"sarimsak"],
 [/sweet potato/,"tatli_patates"],
 [/potato/,"patates"],
 [/carrot/,"havuc"],
 [/aubergine|eggplant|egg plant/,"patlican"],
 [/tomato pur[eé]e|tomato paste|concentrated tomato/,"salca"],
 [/ketchup|hot ?sauce|tabasco|sriracha|sweet chilli sauce|bbq sauce|barbecue sauce/,"ketcap"],
 [/tomato|passata/,"domates"],
 [/pul biber|chilli flake|chili flake|red pepper flake|pepper flake/,"pul_biber"],
 [/paprika|chilli powder|chili powder|cayenne/,"toz_biber"],
 [/chil+i|jalape|scotch bonnet|habanero|birds?-?eye/,"aci_biber"],
 [/pepper/,"biber"],
 [/cucumber|gherkin/,"salatalik"],
 [/spinach/,"ispanak"],
 [/cabbage|kale|sauerkraut|bok choy|pak choi/,"lahana"],
 [/courgette|zucchini/,"kabak"],
 [/mushroom/,"mantar"],
 [/avocado/,"avokado"],
 [/bean sprout/,"fasulye_filizi"],
 [/green bean|runner bean|french bean/,"taze_fasulye"],
 [/parsley/,"maydanoz"],
 [/coriander leaves|cilantro|^coriander$|fresh coriander/,"kisnis"],
 [/basil/,"feslegen"],
 [/thyme|bay lea|rosemary|oregano|\bsage\b|marjoram|tarragon|mixed herbs|herbes/,"otlar"],
 [/lemongrass|lemon grass/,"limon_otu"],
 [/lemon|lime/,"limon"],
 [/orange/,"portakal"],
 [/pomegranate/,"nar"],
 [/ginger|galangal/,"zencefil"],
 [/celery|celeriac/,"kereviz"],
 [/leek/,"pirasa"],
 [/lettuce|rocket|arugula|watercress/,"marul"],
 [/broccoli|cauliflower/,"brokoli"],
 [/^peas$|frozen peas|garden peas|petits? pois|green peas|split peas/,"bezelye"],
 [/sweetcorn|corn on the cob|^corn$|sweet corn|baby corn/,"misir"],
 [/pumpkin|squash/,"balkabagi"],
 [/beetroot|beet/,"pancar"],
 [/olive oil/,null],
 [/olive/,"zeytin"],
 [/dill/,"dereotu"],
 [/mint/,"nane"],
 [/apple|pear/,"elma"],
 [/banana/,"muz"],
 [/strawberr|raspberr|blackberr|blueberr|cranberr|cherr/,"cilek"],
 [/mango|pineapple/,"tropik"],
 [/vine leaves|grape leaves/,"asma_yapragi"],
 [/fish sauce/,"balik_sosu"],
 [/oyster sauce|hoisin/,"istiridye_sosu"],
 [/vegetable (stock|broth)|veg stock|vegetable bouillon/,"sebze_suyu"],
 [/stock|broth|bouillon/,"et_suyu"],
 [/minced beef|ground beef|beef mince|lamb mince|minced lamb|ground lamb|minced pork|ground pork|pork mince|mince/,"kiyma"],
 [/chicken/,"tavuk"],
 [/turkey|duck/,"hindi"],
 [/bacon|pancetta|guanciale|prosciutto|parma ham|pastrami/,"pastirma"],
 [/sausage|chorizo|salami|pepperoni|kielbasa|frankfurter/,"sucuk"],
 [/lamb|mutton|goat/,"kuzu"],
 [/pork|ham\b|gammon/,"domuz"],
 [/beef|steak|brisket|veal|oxtail|sirloin|rump|chuck/,"dana_eti"],
 [/prawn|shrimp|lobster|crab/,"karides"],
 [/squid|calamari|mussel|clam|oyster|scallop|octopus/,"deniz_urunu"],
 [/salmon|cod|haddock|tuna|mackerel|sardine|anchov|trout|white fish|hake|monkfish|sea bass|bass|tilapia|herring|plaice|halibut|fish/,"balik"],
 [/condensed milk|evaporated milk|milk powder/,"sut"],
 [/coconut/,"hindistan_cevizi"],
 [/egg/,"yumurta"],
 [/peanut/,"yer_fistigi"],
 [/butter|ghee/,"tereyagi"],
 [/yog(h)?urt/,"yogurt"],
 [/cream cheese|ricotta|cottage cheese|quark|paneer/,"krem_peynir"],
 [/mascarpone/,"mascarpone"],
 [/cream|cr[eè]me fra[iî]che|creme fraiche|custard/,"krema"],
 [/milk/,"sut"],
 [/parmesan|pecorino|parmigiano|grana padano/,"peynir_sert"],
 [/mozzarella/,"mozzarella"],
 [/feta|halloumi|goat'?s cheese/,"beyaz_peynir"],
 [/cheese|cheddar|gruy[eè]re|emmental|monterey|gouda|brie|camembert/,"kasar"],
 [/baking powder|bicarbonate|baking soda|cream of tartar/,"kabartma"],
 [/yeast/,"maya"],
 [/corn ?flour|corn ?starch|starch|arrowroot/,"nisasta"],
 [/rice noodle|vermicelli rice|rice stick/,"pirinc_eristesi"],
 [/rice cake/,"pirinc_keki"],
 [/rice vinegar/,"sirke"],
 [/rice/,"pirinc"],
 [/flour/,"un"],
 [/spaghetti|pasta|macaroni|penne|linguin|fettuc|tagliatel|lasagn|rigatoni|fusilli|farfalle|orzo|noodle|ramen|udon|soba|tortellini|ravioli|gnocchi/,"makarna"],
 [/tortilla|wrap/,"tortilla"],
 [/filo|phyllo/,"yufka"],
 [/puff pastry|shortcrust|pastry|pie crust/,"hazir_hamur"],
 [/bread|breadcrumb|baguette|pitta|pita|brioche|bun|roll|ciabatta|naan|croissant|crouton|panko/,"ekmek"],
 [/red lentil/,"kirmizi_mercimek"],
 [/yellow lentil|split pea|toor dal|chana dal|moong/,"sari_mercimek"],
 [/lentil/,"yesil_mercimek"],
 [/chickpea|garbanzo|gram flour/,"nohut"],
 [/cannellini|haricot|white bean|butter bean|navy bean|great northern/,"kuru_fasulye"],
 [/kidney bean|black bean|pinto|borlotti|baked beans|beans/,"fasulye_diger"],
 [/bulgur|bulghur|cracked wheat/,"bulgur"],
 [/couscous|semolina/,"kuskus"],
 [/oat/,"yulaf"],
 [/ladyfinger|lady finger|sponge finger|savoiardi|digestive|biscuit|graham cracker|cookie/,"kedi_dili"],
 [/tofu/,"tofu"],
 [/pistachio/,"antep_fistigi"],
 [/walnut|hazelnut/,"ceviz"],
 [/almond|cashew|pecan|pine nut|macadamia|brazil nut|mixed nuts/,"badem"],
 [/raisin|sultana|currant|apricot|prune|date|fig|dried fruit|mixed peel|candied/,"kuru_meyve"],
 [/honey|syrup|molasses|treacle/,"bal"],
 [/cocoa/,"kakao"],
 [/chocolate/,"cikolata"],
 [/vanilla/,"vanilya"],
 [/sugar|caster|icing/,"seker"],
 [/coffee|espresso/,"kahve"],
 [/cumin|caraway/,"kimyon"],
 [/turmeric/,"zerdecal"],
 [/garam masala/,"garam_masala"],
 [/curry/,"kori"],
 [/saffron/,"safran"],
 [/cinnamon/,"tarcin"],
 [/nutmeg|allspice|clove|cardamom|cardomom|star anise|mace/,"tatli_baharat"],
 [/soy sauce|soya sauce|\btamari\b/,"soya"],
 [/mirin/,"mirin"],
 [/dashi/,"dashi"],
 [/miso/,"miso"],
 [/nori|seaweed|wakame|kombu/,"yosun"],
 [/tamarind/,"demirhindi"],
 [/gochujang/,"gochujang"],
 [/sesame/,"susam_yagi"],
 [/vinegar/,"sirke"],
 [/mustard/,"hardal"],
 [/mayonnaise|mayo/,"mayonez"],
 [/wine|sherry|brandy|marsala|port|sake|rum|cognac/,"sarap"]
];
const MDB_RULE_MEMO=new Map();
function mdbNeeds(o){
  const out=[];
  (o.g||[]).forEach(([name])=>{
    const n=String(name||"").toLowerCase().trim();if(!n)return;
    let rule=MDB_RULE_MEMO.get(n);if(rule===undefined){rule=MDB_PANTRY_RULES.find(([re])=>re.test(n))||null;MDB_RULE_MEMO.set(n,rule)}
    if(rule&&rule[1]&&PANTRY_BY[rule[1]]&&!out.includes(rule[1]))out.push(rule[1]);
  });
  return out;
}
const MDB_INFO={count:0};
function mdbHex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return "#"+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,"0")).join("")}
/* Wikibooks bölgeleri için İngilizce ülke adı: sıfat yerine ülke adı (British → United Kingdom) */
const WB_REGION_EN={"African":"Africa","Asian":"Asia","Caribbean":"Caribbean","Central American":"Central America","East Asian":"East Asia","European":"Europe","Jewish":"Jewish","Mediterranean":"Mediterranean","Middle Eastern":"Middle East","North African":"North Africa","North American":"North America","South Asian":"South Asia","Southeast Asian":"Southeast Asia","Unknown":"Other"};
const WB_NAME_FIX={"Myanmar (Burma)":"Myanmar","Palestinian Territories":"Palestine","Trinidad & Tobago":"Trinidad and Tobago"};
let _dn=null;
function wbEnName(area,cc){
  if(WB_REGION_EN[area])return WB_REGION_EN[area];
  if(cc){try{const n=(_dn||(_dn=new Intl.DisplayNames(["en"],{type:"region"}))).of(cc.toUpperCase());if(n&&n.toUpperCase()!==cc.toUpperCase())return WB_NAME_FIX[n]||n}catch(e){}}
  return area}
const _mc=new Map();
function mdbCountry(area){
  area=(area||"Unknown").trim();
  {const hit=_mc.get(area);if(hit)return hit}
  const c0=mdbCountry0(area);_mc.set(area,c0);return c0}
function mdbCountry0(area){
  const own=MDB_AREAS[area];if(own){const c=DATA.find(x=>x.id===own);if(c)return c}
  const id="x-"+area.toLowerCase().replace(/[^a-z]+/g,"-");
  let c=DATA.find(x=>x.id===id);if(c)return c;
  const info=MDB_AREA_TR[area]||MDB_AREA_TR[area.split(",")[0]]||[area,""];
  let hsh=0;for(const ch of area)hsh=(hsh*31+ch.charCodeAt(0))%360;
  const cc=info[1];
  c={id,name:info[0],flag:"🌍",flagUrl:cc?"bayrak/"+cc.toLowerCase()+".png":"",color:mdbHex(hsh,55,38),dark:mdbHex(hsh,70,72),intro:"",recipes:[],mdb:true};
  DATA.push(c);EN_COUNTRY[id]={name:wbEnName(area,cc),adj:area==="Unknown"?"World":area,intro:""};c.wb=true;
  return c;
}
/* Wikibooks tarifleri için alerji, diyet, süre ve zorluk bilgisini malzeme listesinden ve yapılıştan otomatik çıkarır */
const MDB_KW={
 gluten:{yes:["flour","bread","breadcrumb","pasta","spaghetti","penne","linguine","fettuccine","tagliatelle","macaroni","lasagne","lasagna","noodle","couscous","bulgur","barley","rye","semolina","pastry","filo","phyllo","tortilla","pitta","pita","naan","baguette","biscuit","digestive","wheat","soy sauce","beer","croissant","brioche","cracker","sponge","vermicelli","orzo","gnocchi","dumpling","wrap"," bun"," roll","stout"," ale "],
   no:["rice flour","corn flour","cornflour","gluten-free","gluten free","rice noodle","corn tortilla","almond flour","coconut flour","buckwheat","rice vermicelli","tamari ","spring roll","rolled oats"]},
 sut:{yes:["milk","butter","cheese","cream","yogurt","yoghurt","ghee","parmesan","parmigiano","mozzarella","cheddar","feta","ricotta","mascarpone","fraiche","fraîche","buttermilk","paneer","halloumi","gruyere","gruyère","brie","custard","whey","pecorino","gouda","emmental","stilton","camembert","quark","kefir","labneh"],
   no:["coconut milk","coconut cream","creamed coconut","almond milk","soy milk","oat milk","peanut butter","cocoa butter","cream of tartar","nut butter","almond butter","cashew butter","shea butter","butternut","butter beans","butterbeans"]},
 yumurta:{yes:[" egg","yolk","mayonnaise","meringue","aioli"],no:["eggplant"]},
 kuruyemis:{yes:["almond","walnut","cashew","pistachio","hazelnut","pecan","pine nut","macadamia","brazil nut","mixed nuts","praline","marzipan","frangipane","nutella"],no:[]},
 yerfistigi:{yes:["peanut","groundnut","satay"],no:[]},
 soya:{yes:["soy sauce","soya","tofu","miso","edamame","tempeh","soybean","soy bean","tamari ","hoisin"],no:[]},
 balik:{yes:["fish","salmon","tuna","cod","haddock","anchov","sardine","mackerel","trout","tilapia","sea bass","seabass","halibut","monkfish","pollock","herring","kipper","worcestershire","bonito","dashi","snapper","swordfish","hake","plaice","sole fillet","mahi"],no:["fish-free"]},
 kabuklu:{yes:["prawn","shrimp","crab","lobster","mussel","clam","scallop","oyster","squid","octopus","crayfish","langoustine","calamari","shellfish","cockle"],no:[]},
 susam:{yes:["sesame","tahini","tahina"],no:[]},
 sulfit:{yes:["wine","sherry","vermouth","port ","madeira","marsala","dried apricot","prosecco","champagne"],no:["wine vinegar"]}
};
const MDB_MEAT=["chicken","beef","pork","lamb","mutton","bacon"," ham","sausage","chorizo","mince","steak","turkey","duck","veal","goat","prosciutto","pancetta","salami","pepperoni","gelatin","gelatine","lard","suet","brisket","oxtail","liver","kidney","venison","rabbit","goose","pheasant","guanciale","merguez","meatball","black pudding","bone marrow"];
const MDB_MEAT_CAT=["Beef","Chicken","Lamb","Pork","Seafood","Goat"];
function mdbJoin(names){let j=names._j;if(j===undefined){j=names.join("\u0001");try{Object.defineProperty(names,"_j",{value:j})}catch(e){}}return j}
function mdbHas(names,yes,no){
  const j=mdbJoin(names),hit=yes.filter(k=>j.includes(k));if(!hit.length)return false;
  return names.some(n=>hit.some(k=>n.includes(k))&&!no.some(k=>n.includes(k)))}
function mdbEnrich(o,steps){
  const names=o.g.map(x=>" "+String(x[0]).toLowerCase()+" "),instr=String(o.s||"").toLowerCase();
  const a=[];Object.entries(MDB_KW).forEach(([k,v])=>{if(mdbHas(names,v.yes,v.no))a.push(k)});
  const m=[];if(names.some(n=>n.includes("worcestershire"))&&!a.includes("balik"))m.push("balik");
  if(names.some(n=>n.includes("stock cube")||n.includes("bouillon"))&&!a.includes("gluten"))m.push("gluten");
  const meat=mdbHas(names,MDB_MEAT,["vegetable stock","veg stock","kidney bean","goat cheese","goats cheese","goat's cheese","beef tomato","beefsteak tomato"])||MDB_MEAT_CAT.includes(o.c)||a.includes("balik")||a.includes("kabuklu")||names.some(n=>/chicken stock|beef stock|lamb stock|fish stock/.test(n));
  const veg=!meat,vegan=veg&&!a.includes("sut")&&!a.includes("yumurta")&&!names.some(n=>n.includes("honey"));
  const d=[];if(veg)d.push("veg");if(vegan)d.push("vegan");if(!a.includes("gluten")&&!m.includes("gluten"))d.push("gf");if(!a.includes("sut"))d.push("df");
  const jn=mdbJoin(names),has=list=>list.some(k=>jn.includes(k))&&names.some(n=>list.some(k=>n.includes(k)));
  const dessert=o.c==="Dessert"||has(["sugar","caster","icing","syrup","chocolate","honey","condensed"])&&o.c!=="Beef";
  const fried=/deep[- ]?fr|\bfry\b|\bfried\b|shallow fry/.test(instr);
  const fatty=["butter","cream","cheese","ghee","lard","bacon","suet","mascarpone","double cream"].filter(k=>names.some(n=>n.includes(k))).length;
  const salty=has(["soy sauce","bacon","stock cube","bouillon","anchov","olives","capers","parmesan","salami","chorizo","fish sauce","miso"]);
  const alcohol=has(["wine","beer","rum","brandy","vodka","whisky","whiskey","sherry","cognac","liqueur","stout","ale","marsala","kirsch","port "]);
  const prot=[["chicken","tavuk"],["beef","sığır eti"],["lamb","kuzu eti"],["pork","domuz eti"],["turkey","hindi"],["salmon","somon"],["fish","balık"],["prawn","karides"],[" egg","yumurta"],["lentil","mercimek"],["chickpea","nohut"],["bean","fasulye"],["tofu","tofu"]].filter(([k])=>names.some(n=>n.includes(k))).slice(0,2);
  const vegCount=["onion","garlic","tomato","pepper","carrot","spinach","courgette","zucchini","aubergine","eggplant","broccoli","cabbage","mushroom","potato","pea","leek","celery","kale","lettuce","cucumber","squash","pumpkin","corn","sweet potato","cauliflower"].filter(k=>names.some(n=>n.includes(k))).length;
  const P=[],PE=[],W=[],WE=[],S=[],SE=[];
  if(prot.length){P.push(prot.map(x=>x[1]).join(" ve ")+" sayesinde protein sağlar");PE.push("good source of protein ("+prot.map(x=>x[0]).join(", ")+")")}
  if(vegCount>=4){P.push("sebze açısından zengin, lif ve vitamin sağlar");PE.push("rich in vegetables, fibre and vitamins")}
  if(names.some(n=>/salmon|mackerel|sardine|trout|tuna/.test(n))){P.push("yağlı balıktan omega-3 içerir");PE.push("omega-3 from oily fish")}
  if(names.some(n=>n.includes("olive oil"))&&!fried){P.push("zeytinyağı kalp dostu yağ sağlar");PE.push("olive oil adds heart-friendly fats")}
  if(!P.length){P.push("sade ve dengeli bir tarif");PE.push("simple, balanced recipe")}
  if(dessert){W.push("şekeri yüksek, porsiyona dikkat et");WE.push("high in sugar, watch the portion")}
  if(fried||fatty>=2){W.push("yağ ve kalorisi yüksek olabilir");WE.push("may be high in fat and calories")}
  if(salty){W.push("tuz oranı yüksek olabilir");WE.push("may be high in salt")}
  if(alcohol){W.push("alkol içerir; pişince tamamı uçmayabilir");WE.push("contains alcohol, which may not fully cook off")}
  if(names.some(n=>/chilli|chili|cayenne|jalape|scotch bonnet/.test(n))){W.push("acı olabilir");WE.push("may be spicy")}
  if(!W.length){W.push("belirgin bir risk yok; alerji listesini kontrol et");WE.push("no particular concerns; check the allergy list")}
  if(fried){S.push("kızartmak yerine fırında pişirerek hafifletebilirsin");SE.push("bake instead of frying to make it lighter")}
  if(a.includes("sut")){S.push("süt ürünleri yerine bitkisel alternatif kullanılabilir");SE.push("swap dairy for plant-based alternatives")}
  if(a.includes("gluten")){S.push("glutensiz un veya makarna ile uyarlanabilir");SE.push("use gluten-free flour or pasta")}
  if(dessert){S.push("şekeri biraz azaltabilirsin");SE.push("you can reduce the sugar a little")}
  if(meat&&!a.includes("balik")&&!a.includes("kabuklu")&&S.length<2){S.push("eti azaltıp sebzeyi artırarak hafifletebilirsin");SE.push("use less meat and more vegetables")}
  if(!S.length){S.push("tuzu azaltıp taze otlarla tatlandırabilirsin");SE.push("use less salt and more fresh herbs")}
  const cap=x=>x.charAt(0).toLocaleUpperCase("tr")+x.slice(1);
  const diet={a,m:m.filter(x=>!a.includes(x)),d,auto:true,
    p:[cap(P.slice(0,2).join("; "))+".",cap(PE.slice(0,2).join("; "))+"."],
    w:[cap(W.slice(0,2).join("; "))+".",cap(WE.slice(0,2).join("; "))+"."],
    s:[cap(S.slice(0,2).join("; "))+".",cap(SE.slice(0,2).join("; "))+"."]};
  /* süre: talimatlardaki dakika/saat ifadeleri + 15 dk hazırlık */
  let mins=0;const re=/(\d+(?:[.,]\d+)?)(?:\s*(?:-|to|–|or)\s*(\d+(?:[.,]\d+)?))?\s*(hours?|hrs?|minutes?|mins?)\b/gi;let x;
  while((x=re.exec(o.s||""))){let v=parseFloat(String(x[2]||x[1]).replace(",","."));if(/^h/i.test(x[3]))v*=60;if(v>0&&v<=720)mins+=v}
  mins=Math.min(480,Math.max(15,Math.round((mins+15)/5)*5));
  const fmt=(m,en)=>m<60?`≈ ${m} ${en?"min":"dk"}`:`≈ ${Math.floor(m/60)} ${en?"h":"sa"}${m%60?` ${m%60} ${en?"min":"dk"}`:""}`;
  const level=(o.g.length>12||steps.length>8||mins>90)?"Orta":"Kolay";
  return {diet,mins,time:fmt(mins,false),timeEn:fmt(mins,true),level};
}
const WB_COURSE={"Main course":["Ana yemek","Main course"],Dessert:["Tatlı","Dessert"],Soup:["Çorba / güveç","Soup / stew"],Salad:["Salata","Salad"],
  "Side dish":["Yan yemek","Side dish"],Appetizer:["Meze / başlangıç","Starter"],Snack:["Atıştırmalık","Snack"],Bread:["Ekmek / hamur işi","Bread & baking"],
  Breakfast:["Kahvaltı","Breakfast"],Beverage:["İçecek","Drink"],Sauce:["Sos","Sauce"]};
/* Wikibooks'taki "1 hour 30 minutes", "20–25 minutes" gibi süreleri dakikaya çevirir */
function wbMins(t){
  t=String(t||"").toLowerCase().replace(/½/g,".5").replace(/¼/g,".25").replace(/¾/g,".75");if(!t)return 0;
  let m=0,x;const re=/(\d+(?:\.\d+)?)(?:\s*(?:-|–|to)\s*(\d+(?:\.\d+)?))?\s*(days?|hours?|hrs?|h\b|minutes?|mins?|m\b)/g;
  while((x=re.exec(t))){let v=parseFloat(x[2]||x[1]);if(/^d/.test(x[3]))v*=1440;else if(/^h/.test(x[3]))v*=60;m+=v}
  if(!m&&/overnight/.test(t))m=720;
  return m>0&&m<=4320?Math.round(m):0;
}
const wbFmt=(m,en)=>m<60?`${m} ${en?"min":"dk"}`:m>=1440?`${Math.round(m/1440*10)/10} ${en?"days":"gün"}`:`${Math.floor(m/60)} ${en?"h":"sa"}${m%60?` ${m%60} ${en?"min":"dk"}`:""}`;
/* ---------- Fotoğrafı olmayan Wikibooks tarifleri için sitenin kendi çizimi ----------
   Yemeğin türüne (çorba, tatlı, ekmek…) ve ülkesinin rengine göre SVG çizer; dosyaya eklenmez, tarayıcıda üretilir. */
const WB_ART_TYPES=[
 ["drink",/\b(drink|tea|coffee|chai|juice|punch|smoothie|lemonade|cocktail|lassi|milkshake|shake|cider|wine|beer|liqueur|cordial|soda|eggnog|horchata|beverage)\b/],
 ["sauce",/\b(sauce|dressing|chutney|salsa|dip|relish|paste|spice|seasoning|marinade|jam|jelly|pickle|pickled|ketchup|mayonnaise|gravy|syrup|butter|masala|rub|pesto|hummus|preserve|marmalade|condiment)\b/],
 ["dessert",/\b(cake|cookies?|biscuits?|pie|pudding|dessert|sweet|candy|tart|ice cream|brownies?|fudge|custard|toffee|halwa|halva|baklava|doughnuts?|donuts?|cheesecake|mousse|trifle|truffles?|crumble|cobbler|meringue|pastry|pastries|kheer|flan|sorbet|chocolate|caramel|cupcakes?|muffins?|scones?|shortbread|strudel|torte|fritters?)\b/],
 ["bread",/\b(bread|buns?|rolls?|loaf|bagels?|pancakes?|crepes?|waffles?|flatbread|tortillas?|naan|chapati|roti|paratha|pita|focaccia|pretzels?|cornbread|injera|biscuit|dumplings?|pizza|sandwich|toast)\b/],
 ["soup",/\b(soup|stew|chowder|curry|dal|dhal|broth|bisque|gumbo|chili|chilli|goulash|pottage|porridge|congee|ragout|tagine|borscht|ramen|pho|egusi)\b/],
 ["salad",/\b(salad|slaw|coleslaw|ceviche|tabbouleh|raita)\b/],
 ["pasta",/\b(pasta|noodles?|spaghetti|macaroni|lasagn[ae]|ravioli|fettuccine|linguine|penne|gnocchi|vermicelli|udon|soba|lo mein|chow mein)\b/],
 ["rice",/\b(rice|jollof|pilaf|pilau|pulao|biryani|risotto|paella|jambalaya|couscous|grits|polenta|fufu|ugali|nshima|sadza|quinoa)\b/],
 ["fish",/\b(fish|salmon|tuna|cod|shrimp|prawns?|crab|lobster|mussels?|clams?|oysters?|squid|seafood|sardines?|mackerel|trout|tilapia|catfish|anchov\w*|herring|scallops?)\b/],
 ["egg",/\b(eggs?|omelet+e?|frittata|quiche|shakshuka)\b/],
 ["meat",/\b(chicken|beef|pork|lamb|mutton|goat|meat|kebabs?|steak|sausages?|ribs?|ham|bacon|turkey|duck|meatballs?|burgers?|brisket|roast|chops?|wings|suya|jerky|veal|liver)\b/],
 ["veg",/\b(vegetables?|potato(es)?|beans?|lentils?|chickpeas?|spinach|cabbage|eggplant|aubergine|okra|plantains?|yams?|cassava|mushrooms?|tofu|pumpkin|squash|carrots?|peas|corn|greens|cauliflower|broccoli|zucchini|peppers?|tomato(es)?)\b/]
];
function wbArtType(r){
  const t=(r.title+" "+(r.wbCourse||"")).toLowerCase();
  const c=r.wbCourse||"";
  if(/b[oö]rek|samosa|empanada|pasty|pasties|filled pastr|spring roll/.test(t))return"bread";
  if(c==="Beverage")return"drink";if(c==="Sauce")return"sauce";if(c==="Dessert")return"dessert";if(c==="Bread")return"bread";if(c==="Soup")return"soup";if(c==="Salad")return"salad";
  const hit=WB_ART_TYPES.find(([,re])=>re.test(t));return hit?hit[0]:"plate";
}
function wbArt(r){
  let h=0;for(const ch of r.title)h=(h*131+ch.charCodeAt(0))>>>0;
  const rnd=n=>{h=(h*1103515245+12345)>>>0;return (h>>>8)%n};
  const base="#E3DBC6";
  const type=wbArtType(r);
  const C={cream:"#FFF4E2",ink:"#2B1A14",plate:"#FBF7F1",rim:"#E9DFD2"};
  const pal={soup:["#E8892B","#C9561A","#F6C66B"],dessert:["#F2A7B8","#8A4B2D","#FFE3A3"],bread:["#D9A05B","#B87532","#F3D29A"],salad:["#6DB65B","#3E8E3A","#E94B3C"],
    pasta:["#F2C14E","#D9441F","#6DB65B"],rice:["#FFFFFF","#F2C14E","#6DB65B"],fish:["#F08A5D","#7FB3D5","#FFD27F"],egg:["#FFFFFF","#F7B32B","#6DB65B"],
    meat:["#9C4A2F","#6B2E1C","#6DB65B"],veg:["#6DB65B","#F08A2C","#C23B3B"],drink:["#F2A65A","#7FC8A9","#FFFFFF"],sauce:["#C8382B","#7A3B2E","#F2C14E"],plate:["#E07A3F","#6DB65B","#F2C14E"]}[type];
  const dots=Array.from({length:9},()=>`<circle cx="${rnd(400)}" cy="${rnd(400)}" r="${6+rnd(26)}" fill="#14262B" opacity=".05"/>`).join("");
  const sprinkle=(cx,cy,R,n,cols)=>Array.from({length:n},()=>{const a=rnd(360)*Math.PI/180,d=rnd(R);return `<circle cx="${(cx+Math.cos(a)*d).toFixed(1)}" cy="${(cy+Math.sin(a)*d).toFixed(1)}" r="${3+rnd(5)}" fill="${cols[rnd(cols.length)]}"/>`}).join("");
  const shadow=`<ellipse cx="200" cy="300" rx="130" ry="22" fill="#000" opacity=".18"/>`;
  const plate=`${shadow}<ellipse cx="200" cy="250" rx="138" ry="62" fill="${C.rim}"/><ellipse cx="200" cy="244" rx="138" ry="60" fill="${C.plate}"/><ellipse cx="200" cy="244" rx="100" ry="42" fill="#F1E8DC"/>`;
  const bowl=(fill,top)=>`${shadow}<path d="M80 205 Q86 300 200 306 Q314 300 320 205 Z" fill="${C.plate}"/><path d="M80 205 Q86 300 200 306 Q314 300 320 205" fill="none" stroke="${C.rim}" stroke-width="6"/><ellipse cx="200" cy="205" rx="120" ry="30" fill="${C.rim}"/><ellipse cx="200" cy="205" rx="110" ry="24" fill="${fill}"/>${top||""}`;
  const art={
    soup:()=>bowl(pal[0],sprinkle(200,203,80,10,[pal[2],"#6DB65B","#fff"])+`<path d="M170 160 q-12 -22 0 -42 q12 -20 0 -40 M205 160 q-12 -22 0 -42 q12 -20 0 -40 M240 160 q-12 -22 0 -42" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>`),
    rice:()=>bowl("#FFFDF7",`<path d="M95 205 Q200 120 305 205 Z" fill="#FFFDF7"/>`+sprinkle(200,185,70,14,[pal[1],pal[2],"#E8892B"])),
    salad:()=>bowl("#3E8E3A",Array.from({length:7},(_,i)=>`<ellipse cx="${120+i*27}" cy="${195-rnd(30)}" rx="34" ry="18" transform="rotate(${rnd(80)-40} ${120+i*27} ${195})" fill="${["#6DB65B","#8BC34A","#4CAF50"][i%3]}"/>`).join("")+sprinkle(200,185,75,8,[pal[2],"#F2C14E","#fff"])),
    pasta:()=>plate+Array.from({length:9},(_,i)=>`<path d="M${130+rnd(40)} ${225+rnd(30)} q${30+rnd(30)} -${20+rnd(25)} ${60+rnd(40)} 0 t${50+rnd(30)} 0" fill="none" stroke="${pal[0]}" stroke-width="9" stroke-linecap="round"/>`).join("")+`<ellipse cx="200" cy="238" rx="48" ry="20" fill="${pal[1]}" opacity=".9"/>`+sprinkle(200,236,40,6,[pal[2],"#fff"]),
    meat:()=>plate+`<path d="M135 255 Q130 200 200 196 Q280 194 268 245 Q262 275 200 274 Q140 276 135 255 Z" fill="${pal[0]}"/><path d="M150 240 Q200 215 250 236" fill="none" stroke="${pal[1]}" stroke-width="7" stroke-linecap="round"/><path d="M160 256 Q205 238 245 252" fill="none" stroke="${pal[1]}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`+sprinkle(270,262,22,5,[pal[2],"#8BC34A"]),
    fish:()=>plate+`<path d="M120 245 Q190 190 265 240 L305 212 L298 245 L305 278 L265 250 Q190 300 120 245 Z" fill="${pal[0]}"/><circle cx="148" cy="238" r="6" fill="${C.ink}"/><path d="M190 222 q8 23 0 46 M215 222 q8 23 0 46" fill="none" stroke="#fff" stroke-width="4" opacity=".5"/>`+`<circle cx="292" cy="285" r="14" fill="${pal[2]}"/>`,
    egg:()=>plate+`<path d="M145 250 Q140 205 195 210 Q260 200 255 248 Q250 280 200 276 Q150 282 145 250 Z" fill="#fff"/><circle cx="200" cy="240" r="24" fill="${pal[1]}"/><circle cx="192" cy="232" r="7" fill="#fff" opacity=".5"/>`+sprinkle(200,244,70,5,[pal[2]]),
    veg:()=>plate+Array.from({length:6},()=>`<circle cx="${140+rnd(120)}" cy="${222+rnd(40)}" r="${14+rnd(14)}" fill="${pal[rnd(3)]}"/>`).join("")+sprinkle(200,244,80,6,["#fff","#3E8E3A"]),
    plate:()=>plate+`<path d="M140 252 Q150 200 200 205 Q258 205 262 250 Z" fill="${pal[0]}"/>`+sprinkle(200,232,45,9,[pal[1],pal[2],"#fff"]),
    bread:()=>`${shadow}<path d="M90 280 Q80 175 200 165 Q320 175 310 280 Z" fill="${pal[0]}"/><path d="M90 280 Q80 175 200 165 Q320 175 310 280" fill="none" stroke="${pal[1]}" stroke-width="8"/>${[150,200,250].map(x=>`<path d="M${x-22} 205 Q${x} 185 ${x+22} 205" fill="none" stroke="${pal[2]}" stroke-width="9" stroke-linecap="round"/>`).join("")}`,
    dessert:()=>`${shadow}<ellipse cx="200" cy="292" rx="140" ry="20" fill="${C.plate}"/><path d="M95 285 L95 205 L305 175 L305 255 Z" fill="${pal[2]}"/><path d="M95 205 L305 175 L305 192 L95 222 Z" fill="${pal[0]}"/><path d="M95 245 L305 215 L305 228 L95 258 Z" fill="${pal[1]}"/><path d="M95 205 Q140 160 200 150 Q270 145 305 175 Z" fill="${pal[0]}"/><circle cx="215" cy="140" r="16" fill="#D7263D"/><path d="M215 125 q6 -18 20 -22" fill="none" stroke="#3E8E3A" stroke-width="5" stroke-linecap="round"/>`,
    drink:()=>`${shadow}<path d="M135 110 L265 110 L245 300 Q200 312 155 300 Z" fill="#fff" opacity=".9"/><path d="M142 150 L258 150 L245 296 Q200 306 155 296 Z" fill="${pal[0]}"/><rect x="236" y="70" width="10" height="120" rx="5" transform="rotate(18 241 130)" fill="${pal[1]}"/><circle cx="170" cy="140" r="20" fill="${pal[1]}" opacity=".9"/>`+sprinkle(200,230,40,6,["#fff"]),
    sauce:()=>`${shadow}<rect x="130" y="130" width="140" height="170" rx="26" fill="${pal[0]}"/><rect x="138" y="138" width="20" height="150" rx="10" fill="#fff" opacity=".25"/><rect x="122" y="110" width="156" height="34" rx="10" fill="${pal[1]}"/><rect x="150" y="190" width="100" height="60" rx="10" fill="${C.cream}"/><circle cx="200" cy="220" r="14" fill="${pal[2]}"/>`
  };
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${base}"/><stop offset="1" stop-color="${base}" stop-opacity=".72"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/>${dots}<g>${(art[type]||art.plate)()}</g></svg>`;
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
/* Açılışı hızlandırmak için: veri/wb-ozet.js'teki önceden hesaplanmış özet varsa ağır metin taramasını atla.
   Yalnız diyet sekmesindeki açıklama cümleleri (p/w/s) gerektiğinde, ilk açılışta hesaplanır. */
const mdbFmt=(m,en)=>m<60?`≈ ${m} ${en?"min":"dk"}`:`≈ ${Math.floor(m/60)} ${en?"h":"sa"}${m%60?` ${m%60} ${en?"min":"dk"}`:""}`;
function mdbQuick(o,ad,steps){
  const z=!window.__WB_OZET_OFF&&window.WB_OZET&&window.WB_OZET[o.i];
  if(!z)return mdbEnrich(ad,steps);
  const sp=x=>x?x.split(" "):[];let full=null;const F=()=>full||(full=mdbEnrich(ad,steps));
  const diet={a:sp(z[0]),m:sp(z[1]),d:sp(z[2]),auto:true};
  ["p","w","s"].forEach(k=>Object.defineProperty(diet,k,{enumerable:true,configurable:true,get(){const v=F().diet[k];Object.defineProperty(diet,k,{value:v,writable:true,enumerable:true,configurable:true});return v},set(v){Object.defineProperty(diet,k,{value:v,writable:true,enumerable:true,configurable:true})}}));
  return {diet,mins:z[3],time:mdbFmt(z[3],false),timeEn:mdbFmt(z[3],true),level:z[4]?"Orta":"Kolay"};
}
/* yapılış dosyaları: 24 parça; tarif açılınca o parça, sayfa boşta kalınca hepsi (çevrimdışı kullanım için) iner */
const WB_ADIM={n:24,v:{},p:{},al(i){const k=i%this.n;return this.p[k]||(this.p[k]=fetch("veri/adim/"+k+".json").then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{Object.assign(this.v,d);return true}).catch(()=>{delete this.p[k];return false}))},
  async hepsi(){for(let k=0;k<this.n;k++){if(!this.p[k])await this.al(k);await new Promise(r=>setTimeout(r,120))}}};
const adimHazir=r=>!r||r.src!=="wb"||r.wbId>9e6||!!WB_ADIM.v[r.wbId];
function adimYukle(r){return adimHazir(r)?Promise.resolve(true):WB_ADIM.al(r.wbId)}
function mdbToRecipe(o){
  const c=mdbCountry(o.a),key="wb-"+o.i;
  const ing=o.L.filter(x=>!x.startsWith("§ "));
  /* yapılış, not ve tanıtım ayrı dosyada (veri/adim): tarif açılınca iner */
  const D=()=>o.z?WB_ADIM.v[o.i]||{}:o,duzA=a=>(a||[]).filter(x=>!x.startsWith("§ ")).map(x=>x.replace(/^\s*\d+\s*[.)]\s*(?=\D)/,"")),stepsOf=()=>duzA(D().s);
  /* Türkçesi: ad (t) ve malzeme (T) dizinde, yapılış (S), ipucu (N), tanıtım (A) adım dosyasında; çevrilmemiş yapılış İngilizce kalır (trAdim=false) */
  const ingTr=o.T?o.T.filter(x=>!x.startsWith("§ ")):ing,stepsTr=()=>{const S=D().S;return S&&S.length?duzA(S):stepsOf()};
  const bolum=L=>{const b={};let n=0;(L||[]).forEach(x=>{if(x.startsWith("§ "))b[n]=x.slice(2);else n++});return b};
  const steps={join:x=>stepsOf().join(x)};
  const ad={g:[...ing,...(o.k||[])].map(x=>[x]),get s(){return stepsOf().join("\n")},c:o.c||""};
  const E=mdbQuick(o,ad,o.z?[]:stepsOf());
  if(o.v>=1&&!E.diet.d.includes("veg"))E.diet.d.unshift("veg");
  if(o.v===2&&!E.diet.d.includes("vegan"))E.diet.d.splice(E.diet.d.indexOf("veg")+1,0,"vegan");
  const wm=wbMins(o.tm),mins=wm||E.mins;
  const level=o.df?(o.df<=2?"Kolay":o.df===3?"Orta":"Zor"):E.level;
  {const src=((o.k&&o.k.length)?o.k:ing);
   Object.defineProperty(NEEDS,key,{configurable:true,enumerable:true,get(){const v=mdbNeeds({g:src.map(x=>[x])});Object.defineProperty(NEEDS,key,{value:v,writable:true,configurable:true,enumerable:true});return v},set(v){Object.defineProperty(NEEDS,key,{value:v,writable:true,configurable:true,enumerable:true})}})}
  const course=WB_COURSE[o.c]||["Tarif","Recipe"];
  const url="https://en.wikibooks.org/wiki/Cookbook:"+encodeURIComponent(o.n.replace(/ /g,"_"));
  const credit=`Bu tarif Wikibooks Cookbook’tan alındı, Türkçeye çevrildi ve ölçüleri metrik sisteme uyarlandı; CC BY-SA 4.0 lisansıyla paylaşılır.${o.S||!o.z?"":" Yapılış bölümü henüz çevrilmedi, özgün hâliyle İngilizcedir."}`;
  const creditEn=`This recipe comes from the Wikibooks Cookbook and is shared under CC BY-SA 4.0.`;
  return {title:o.t||o.n,emoji:"🍽️",mins,time:wm?wbFmt(wm,false):E.time,serves:o.vt||(o.sv?o.sv+" kişilik":"—"),level,diet:E.diet,
    desc:o.own?`${c.name} · ${course[0]}`:`${c.name} · ${course[0]} · Wikibooks`,yt:o.n+" recipe",ing:ingTr,bolum:bolum(o.T||o.L),trAdim:!!(o.S||!o.z),get steps(){return stepsTr()},
    get tip(){return D().N||""},get story(){const d=D();return (d.A?d.A+" ":"")+(o.own?"Bu tarif Dünya Mutfağı’na özgüdür.":credit)},
    own:!!o.own,legend:false,img:o.p||wbArt({title:o.n,wbCourse:o.c,country:c}),src:"wb",wbId:o.i,wbCourse:o.c||"",ytUrl:"",key,country:c,order:RECIPES.length,
    wb:{url,drawn:!o.p,img:o.p?{a:o.pa||"",l:o.pl||"",u:o.pu||"",r:!!o.pr}:null},
    en:{time:wm?wbFmt(wm,true):E.timeEn,serves:o.ve||(o.sv?"Serves "+o.sv:"—"),title:o.n,ing,bolum:bolum(o.L),get steps(){return stepsOf()},desc:`${o.a==="Unknown"?"World":o.a} · ${course[1]}${o.own?"":" · Wikibooks"}`,
      get story(){const d=D();return (o.own?"This recipe is original to Dünya Mutfağı.":creditEn)+(d.in?" "+d.in:"")},get tip(){const d=D();return (d.nt&&d.nt[0])||"Recipe from the Wikibooks Cookbook."}}};
}
function mdbMerge(list){
  if(!list||!list.length)return 0;
  const have=new Set(RECIPES.map(r=>r.key));let n=0;
  const HIDE=/^Abacha Mmiri/i;list.forEach(o=>{if(!o||!o.i||have.has("wb-"+o.i)||HIDE.test(o.n||""))return;const r=mdbToRecipe(o);if(!r.ing.length&&!o.z&&!r.steps.length)return;RECIPES.push(r);have.add(r.key);n++});
  MDB_INFO.count=RECIPES.filter(r=>r.src==="wb").length;
  try{MIX=null}catch(e){}
  return n;
}
/* Elle eklenen tarifler */
const WB_EXTRA=[{"i": 9000001, "n": "Lahmacun (Turkish Thin Meat Flatbread)", "a": "Turkish", "c": "Main course", "L": ["§ Dough", "500 g (4 cups) plain flour", "1 tsp salt", "1 tsp sugar", "1 tsp instant dry yeast", "about 250 ml (1 cup) lukewarm water", "2 tbsp olive oil", "§ Topping", "300 g minced lamb or beef", "2 medium tomatoes, grated and drained", "1 medium onion, grated and squeezed dry", "1 green pepper, finely chopped", "3 garlic cloves, crushed", "1 small bunch of parsley, finely chopped", "1 tbsp tomato paste", "1 tbsp red pepper paste (biber salçası)", "1 tsp paprika", "1 tsp pul biber (chilli flakes)", "1 tsp salt", "½ tsp black pepper", "§ To serve", "Lemon wedges", "Fresh parsley", "Sliced red onion (optional)", "Sumac (optional)"], "s": ["Mix the flour, salt, sugar and yeast. Add the water and olive oil and knead for 8–10 minutes until smooth and elastic. Cover and let rise for 1 hour.", "Mix all the topping ingredients in a bowl until it becomes a thick, spreadable paste. If it is wet, drain off the excess liquid, otherwise the dough will turn soggy.", "Heat the oven to its highest setting, 250 °C (480 °F), with a baking tray or pizza stone inside.", "Divide the dough into 8 balls. On a floured surface roll each one out as thin as you can, almost see-through, to about 20–25 cm (8–10 in) across.", "Spread a thin, even layer of topping over each round, right to the edges. Use about 2 heaped tablespoons each.", "Bake one or two at a time for 5–7 minutes, until the edges are lightly golden and the base is crisp but still bendable. Do not overbake.", "Serve hot, scattered with parsley and onion, with lemon squeezed over. Roll it up around the herbs and eat it with your hands."], "k": ["flour", "salt", "sugar", "yeast", "water", "olive oil", "lamb", "beef", "tomatoes", "onion", "green pepper", "garlic", "parsley", "tomato paste", "pepper paste", "paprika", "chilli flakes", "lemon", "sumac"], "nt": ["Roll the dough very thin and keep the topping thin too; that is what makes lahmacun crisp.", "Squeeze the grated onion and tomato well so the mixture is not watery.", "A very hot oven is the key; a home oven works best with a preheated pizza stone or inverted baking tray."], "in": "Lahmacun is a thin, crisp flatbread topped with spiced minced meat, tomato and herbs, a staple of Turkish street food and the southeast of the country. It is usually rolled up around fresh parsley with a squeeze of lemon.", "tm": "1 hour 30 minutes", "df": 3, "sv": 4, "v": 0, "own": 1, "p": "https://commons.wikimedia.org/wiki/Special:FilePath/Lahmacun_in_Istanbul.jpg?width=640", "pa": "LWYang", "pl": "CC BY 2.0", "pu": "https://commons.wikimedia.org/wiki/File:Lahmacun_in_Istanbul.jpg"}];
/* siteden kaldırılan Wikibooks tarifleri (kimlik numarasıyla) */
const WB_HIDE=new Set([236968,30754]); /* Yuvarlak (Greek Meatballs), Grilled Dog */
mdbMerge(WB_EXTRA);
let WB_KURULDU=false;
/* veri/dizin.js inince çağrılır: Wikibooks tarifleri listeye katılır, ekran yenilenir */
function wbKur(){
  if(WB_KURULDU||!WB_DATA.length||!window.DM_HAZIR)return;WB_KURULDU=true;
  mdbMerge(WB_DATA.filter(o=>!WB_HIDE.has(o.i)));WB_DATA=[];
  try{kcalEkle&&kcalEkle()}catch(e){}
  document.documentElement.classList.remove("dm-bekle");
  try{applyStatic();$("heroText").textContent=t("heroText",DATA.length,RECIPES.length);renderChips();renderGrid(true);renderPantry();updateFavBadge()}catch(e){console.error(e)}
  dispatchEvent(new Event("dm-tarifler"));
  const bos=window.requestIdleCallback||(f=>setTimeout(f,4000)),cn=navigator.connection||{};
  if(!cn.saveData&&!/2g/.test(cn.effectiveType||""))setTimeout(()=>bos(()=>WB_ADIM.hepsi()),6000);
}
/* Wikibooks kaynak ve lisans notu (CC BY-SA 4.0 gereği her tarifte gösterilir) */
function wbCredit(r){
  if(r.src==="uye")return window.Topluluk?Topluluk.kredi(r):"";
  if(!r.wb){const ph=r.photo;if(!ph||!ph.p)return"";const en=LANG==="en";
    return `<div class="wb-credit"><b>📷 ${en?"Photo":"Fotoğraf"}:</b> ${esc(ph.a||"")} · <a href="${esc(ph.p)}" target="_blank" rel="noopener">${/flickr/.test(ph.p||"")?"Flickr":"Wikimedia Commons"}</a> · ${esc(ph.l||"")}${en?" · Illustrative photo of the dish, not of this exact recipe.":" · Yemeği temsil eden fotoğraftır, bu tarifle birebir yapılmamıştır."}</div>`}const en=LANG==="en",im=r.wb.img;
  if(r.own)return im&&im.l?`<div class="wb-credit"><b>📷 ${en?"Photo":"Fotoğraf"}:</b> ${esc(im.a)} · <a href="${esc(im.u)}" target="_blank" rel="noopener">Wikimedia Commons</a> · ${esc(im.l)}</div>`:"";
  return `<div class="wb-credit"><b>📖 ${en?"Source":"Kaynak"}:</b> <a href="${r.wb.url}" target="_blank" rel="noopener">Wikibooks Cookbook – ${esc(r.en.title)}</a>
    · ${en?"Licence":"Lisans"}: <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.${en?"en":"tr"}" target="_blank" rel="noopener">CC BY-SA 4.0</a>
    · ${en?"Adapted for this site’s layout.":"Türkçeye çevrildi, sitenin düzenine uyarlandı."}
    ${r.wb.drawn?`<br><b>🎨 ${en?"Image":"Görsel"}:</b> ${en?"Illustration drawn by Dünya Mutfağı (Wikibooks has no photo of this dish); not a photo of the actual recipe.":"Wikibooks’ta bu yemeğin fotoğrafı olmadığı için Dünya Mutfağı’nın kendi çizimidir; tarifin gerçek fotoğrafı değildir."}`:""}${im?`<br><b>📷 ${im.r?(en?"Representative photo (a similar dish, not this exact recipe)":"Temsilî fotoğraf (benzer bir yemek, bu tarifin kendisi değil)"):(en?"Photo":"Fotoğraf")}:</b> ${esc(im.a||"Wikimedia Commons")}${im.l?` · ${esc(im.l)}`:""}${im.u?` · <a href="${im.u}" target="_blank" rel="noopener">${/flickr/.test(im.u)?"Flickr":"Wikimedia Commons"}</a>`:""}`:""}</div>`;
}

/* ---------- Diyet etkileri ve alerjenler ----------
   a: içerdiği alerjenler · m: çeşide/servise göre olabilecekler · d: uygun olduğu beslenme tipleri
   p: olumlu yanlar · w: dikkat · s: uyarlama önerisi (tr/en)                                    */
const ALG={
  gluten:["🌾","Gluten","Gluten"],sut:["🥛","Süt","Milk"],yumurta:["🥚","Yumurta","Egg"],
  kuruyemis:["🌰","Kuruyemiş","Tree nuts"],yerfistigi:["🥜","Yer fıstığı","Peanuts"],soya:["🫘","Soya","Soy"],
  balik:["🐟","Balık","Fish"],kabuklu:["🦐","Kabuklu deniz ürünü","Shellfish"],susam:["⚪","Susam","Sesame"],
  sulfit:["🍷","Sülfit","Sulphites"]
};
const DIETS={veg:["🌱","Vejetaryen","Vegetarian"],vegan:["🌿","Vegan","Vegan"],gf:["🌾","Glutensiz","Gluten-free"],df:["🥛","Sütsüz","Dairy-free"]};
const DIET={
 "tr-0":{a:["gluten","sut"],d:["veg"],
   p:["Kırmızı mercimek bitkisel protein ve lif açısından zengin; tok tutar.","Plant protein and fibre from red lentils; very filling."],
   w:["Un gluten, tereyağı süt içerir. Et suyu kullanılırsa vejetaryen olmaz.","Flour adds gluten, butter adds dairy. Not vegetarian if made with meat stock."],
   s:["Unu atla, tereyağı yerine zeytinyağı ve su kullan: vegan ve glutensiz olur.","Skip the flour and use olive oil and water: vegan and gluten-free."]},
 "tr-1":{a:[],d:["gf","df"],
   p:["Patlıcan lif, kıyma protein ve demir sağlar.","Aubergine gives fibre; the mince adds protein and iron."],
   w:["Kızartma yüzünden yağ ve kalori yüksek. Yanında verilen yoğurt süt içerir.","Frying makes it high in fat and calories. The yoghurt served alongside contains dairy."],
   s:["Patlıcanları yağ sürüp fırında pişirerek yağı büyük ölçüde azaltabilirsin.","Brush the aubergines with oil and bake them instead of frying to cut the fat."]},
 "tr-2":{a:["gluten","kuruyemis"],d:["veg","vegan","df"],
   p:["Buğday ve bakliyattan lif ile protein, kuru meyvelerden potasyum ve demir.","Fibre and protein from wheat and pulses; potassium and iron from dried fruit."],
   w:["Şekeri yüksek; kan şekerini hızla yükseltebilir. Ceviz ve fındık süslemede kullanılır.","High in sugar and can raise blood sugar quickly. Walnuts and hazelnuts are used as topping."],
   s:["Şekeri yarıya indir; kuruyemiş alerjisi varsa süslemeyi nar ve tarçınla yap.","Halve the sugar; for nut allergies, top with pomegranate and cinnamon only."]},
 "tr-3":{a:["gluten","sut"],d:[],
   p:["Et ve yoğurt sayesinde protein çok yüksek.","Very high in protein from the meat and yoghurt."],
   w:["Kızgın tereyağı ve pide nedeniyle yağ, kalori ve tuz yüksek.","Sizzling butter and bread make it high in fat, calories and salt."],
   s:["Tereyağını azalt, yoğurdu artır; pideyi küçük tut.","Use less butter and more yoghurt; keep the bread portion small."]},
 "tr-4":{a:["gluten","yumurta","sut"],d:[],
   p:["Yoğurt protein, kalsiyum ve probiyotik sağlar.","Yoghurt adds protein, calcium and probiotics."],
   w:["Hamur ve tereyağlı sos nedeniyle karbonhidrat ve yağ yüksek.","Dough and butter sauce make it high in carbs and fat."],
   s:["Sosta tereyağını azalt; laktoz hassasiyetinde laktozsuz yoğurt kullan.","Use less butter in the sauce; choose lactose-free yoghurt if needed."]},
 "tr-5":{a:["gluten","sut"],d:[],
   p:["Et protein, patlıcan lif sağlar; sütten kalsiyum gelir.","Protein from meat, fibre from aubergine and calcium from milk."],
   w:["Beşamel (tereyağı, un, süt, kaşar) doymuş yağı artırır.","The béchamel (butter, flour, milk, cheese) is high in saturated fat."],
   s:["Un yerine pirinç unu kullanırsan glutensiz olur.","Use rice flour instead of wheat flour to make it gluten-free."]},
 "tr-6":{a:["gluten","sut"],d:["veg"],
   p:["Mercimek ve bulgurdan lif ile bitkisel protein; kalorisi düşük.","Fibre and plant protein from lentils and bulgur; low in calories."],
   w:["Bulgur gluten, tereyağı süt içerir.","Bulgur contains gluten; butter contains dairy."],
   s:["Tereyağı yerine zeytinyağı kullan: vegan olur. Bulguru atlarsan glutensiz.","Use olive oil instead of butter for a vegan version; skip bulgur to make it gluten-free."]},
 "tr-7":{a:["gluten","sut","kuruyemis"],d:["veg"],
   p:["Antep fıstığı sağlıklı yağ ve biraz protein sağlar.","Pistachios add healthy fats and some protein."],
   w:["Şeker ve tereyağı çok yüksek; bir dilim bile kalorili. Fıstık alerjisi ciddi olabilir.","Very high in sugar and butter, so even one piece is rich. Pistachio allergy can be serious."],
   s:["Küçük porsiyon tercih et; şerbeti biraz daha az şekerle yapabilirsin.","Keep portions small; you can make the syrup with a little less sugar."]},
 "tr-8":{a:[],m:["kuruyemis"],d:["veg","vegan","gf","df"],
   p:["Şekersiz içilirse neredeyse hiç kalori yok.","Almost no calories when taken without sugar."],
   w:["Kafein içerir; hamilelikte, çarpıntı veya uyku sorununda sınırlı tüket. Yanındaki lokum fındık/fıstık içerebilir.","Contains caffeine; limit it during pregnancy or if you have palpitations or trouble sleeping. Turkish delight served alongside may contain nuts."],
   s:["Şekersiz ya da az şekerli tercih et.","Order it plain or with little sugar."]},
 "tr-9":{a:["gluten","sut"],d:[],
   p:["Tam buğday lifi ve etten protein.","Whole-wheat fibre and protein from the meat."],
   w:["Üzerine dökülen tereyağı yağı artırır.","The butter poured over it adds a lot of fat."],
   s:["Tavukla yapıp tereyağını azaltarak hafifletebilirsin.","Make it with chicken and less butter for a lighter dish."]},
 "tr-10":{a:["yumurta","sut"],d:["veg","gf"],
   p:["Yumurtadan protein, domates ve biberden C vitamini; karbonhidratı düşük.","Protein from eggs, vitamin C from tomatoes and peppers; low in carbs."],
   w:["Tereyağıyla yapılırsa süt içerir.","Contains dairy when made with butter."],
   s:["Zeytinyağıyla pişirirsen sütsüz olur.","Cook it in olive oil to make it dairy-free."]},
 "tr-11":{a:["kuruyemis"],d:["veg","vegan","gf","df"],
   p:["Zeytinyağı kalp dostu yağ sağlar; et içermez.","Olive oil provides heart-friendly fats; no meat."],
   w:["Salamura yaprak nedeniyle tuzu yüksek olabilir. Dolmalık fıstık (çam fıstığı) içerir.","Brined vine leaves can make it salty. Contains pine nuts."],
   s:["Yaprakları iyice haşlayıp tuzunu al; fıstık alerjisi varsa fıstığı çıkar.","Blanch the leaves well to remove salt; leave out the pine nuts for allergies."]},
 "tr-12":{a:["sut"],m:["gluten"],d:["veg","gf"],
   p:["Sütten kalsiyum ve protein.","Calcium and protein from milk."],
   w:["Şekeri yüksek. Pirinç unu yerine buğday nişastası kullanılırsa gluten içerebilir.","High in sugar. May contain gluten if wheat starch is used instead of rice flour."],
   s:["Laktozsuz süt kullanabilir, şekeri azaltabilirsin.","Use lactose-free milk and less sugar."]},
 "it-0":{a:["gluten","yumurta","sut"],d:[],
   p:["Yumurta ve peynirden protein.","Protein from eggs and cheese."],
   w:["Yumurta sosu tam pişmez; hamileler, küçük çocuklar ve bağışıklığı zayıf olanlar dikkat etmeli. Geleneksel guanciale domuz etidir.","The egg sauce is not fully cooked, so pregnant women, young children and people with weak immunity should be careful. Traditional guanciale is pork."],
   s:["Domuz eti yemiyorsan dana pastırma kullan; glutensiz makarna ile yapılabilir.","Use beef bacon if you don't eat pork; works with gluten-free pasta."]},
 "it-1":{a:["gluten","yumurta","sut"],d:["veg"],
   p:["Mascarpone ve yumurtadan biraz protein.","Some protein from mascarpone and eggs."],
   w:["Çiğ yumurta içerir; hamileler, çocuklar ve yaşlılar için riskli. Kahveden kafein, şeker ve yağ yüksek.","Contains raw egg, which is risky for pregnant women, children and older people. Caffeine from coffee; high in sugar and fat."],
   s:["Pastörize yumurta kullan; çocuklar için kafeinsiz kahve tercih et.","Use pasteurised eggs; choose decaf coffee for children."]},
 "it-2":{a:["gluten","sut"],d:["veg"],
   p:["Pişmiş domates likopen sağlar; sade içerikli.","Cooked tomato provides lycopene; simple ingredients."],
   w:["Beyaz un ve peynir nedeniyle tuz ve kalori yüksek.","White flour and cheese make it high in salt and calories."],
   s:["Glutensiz un karışımıyla ya da kısmen tam buğday unuyla yapılabilir.","Can be made with a gluten-free flour blend or part wholemeal flour."]},
 "jp-0":{a:["yumurta","soya","gluten","balik"],d:["df"],
   p:["Tavuk ve yumurtadan dengeli protein.","Balanced protein from chicken and egg."],
   w:["Soya sosu buğday içerir ve tuzu yüksektir; dashi balıktan (bonito) yapılır.","Soy sauce contains wheat and is high in salt; dashi is made from fish (bonito)."],
   s:["Glutensiz tamari kullan; balık alerjisinde dashi yerine tavuk suyu koy.","Use gluten-free tamari; swap dashi for chicken stock for fish allergies."]},
 "jp-1":{a:["soya","balik"],m:["gluten"],d:["df"],
   p:["Fermente miso bağırsak dostudur; kalorisi çok düşük, tofudan protein.","Fermented miso is gut-friendly; very low in calories with protein from tofu."],
   w:["Sodyumu yüksek; tansiyon hastaları dikkat etmeli. Bazı misolar arpa içerir.","High in sodium, so take care with high blood pressure. Some miso contains barley."],
   s:["Kombu dashi ile vegan olur; pirinç veya soya misosu glutensizdir.","Use kombu dashi for a vegan soup; rice or soy miso is gluten-free."]},
 "mx-0":{a:[],m:["gluten"],d:["veg","vegan","gf","df"],
   p:["Avokado kalp dostu yağ, lif ve potasyum sağlar.","Avocado provides heart-healthy fats, fibre and potassium."],
   w:["Kalorisi yağdan gelir; cipsle birlikte hızla artar. Bazı cipsler gluten içerebilir.","The calories come from fat and add up fast with chips. Some chips may contain gluten."],
   s:["Cips yerine havuç ve salatalık çubuklarıyla servis et.","Serve with carrot and cucumber sticks instead of chips."]},
 "mx-1":{a:["gluten","sut"],d:[],
   p:["Tavuk göğsünden yağsız protein.","Lean protein from chicken breast."],
   w:["Peynir ve ekşi krema doymuş yağı artırır.","Cheese and sour cream add saturated fat."],
   s:["Mısır tortilla ile glutensiz olur; peyniri azalt.","Use corn tortillas to make it gluten-free; use less cheese."]},
 "in-0":{a:["sut"],d:["gf"],
   p:["Tavuk ve yoğurttan bol protein; baharatlar lezzeti tuzsuz artırır.","Plenty of protein from chicken and yoghurt; spices add flavour without salt."],
   w:["Tereyağı ve krema doymuş yağ ve kaloriyi yükseltir.","Butter and cream raise the saturated fat and calories."],
   s:["Krema yerine yoğurt ya da hindistan cevizi sütü kullan.","Use yoghurt or coconut milk instead of cream."]},
 "in-1":{a:["sut"],d:["veg","gf"],
   p:["Mercimekten lif ve bitkisel protein; yağı düşük.","Fibre and plant protein from lentils; low in fat."],
   w:["Ghee süt ürünüdür.","Ghee is a dairy product."],
   s:["Ghee yerine sıvı yağ kullanırsan vegan olur.","Use vegetable oil instead of ghee for a vegan dal."]},
 "fr-0":{a:["gluten","yumurta","sut"],m:["kuruyemis"],d:["veg"],
   p:["Sade krep hafiftir; yumurta ve sütten protein.","A plain crêpe is light, with protein from egg and milk."],
   w:["Çikolata ve reçel şekeri artırır; fındık kremaları kuruyemiş içerir.","Chocolate and jam add sugar; hazelnut spreads contain nuts."],
   s:["Meyve ve yoğurtla servis et; glutensiz un ile de yapılabilir.","Serve with fruit and yoghurt; can be made with gluten-free flour."]},
 "fr-1":{a:["gluten","sut","sulfit"],d:[],
   p:["Soğan lif ve antioksidan sağlar.","Onions provide fibre and antioxidants."],
   w:["Şarap içerir; alkolün tamamı pişerken uçmaz. Peynir ve et suyundan tuz yüksek.","Contains wine, and not all the alcohol cooks off. Salty from the cheese and stock."],
   s:["Şarap yerine et suyu ve limon suyu kullan; ekmeği glutensiz seç.","Swap the wine for stock and lemon juice; use gluten-free bread."]},
 "cn-0":{a:["yerfistigi","soya","gluten"],d:["df"],
   p:["Tavuktan protein, yer fıstığından sağlıklı yağ.","Protein from chicken, healthy fats from peanuts."],
   w:["Yer fıstığı ciddi alerji yapabilir. Soya sosu buğday içerir ve tuzludur.","Peanuts can cause severe allergic reactions. Soy sauce contains wheat and is salty."],
   s:["Fıstık alerjisinde fıstığı kaju ya da kabak çekirdeğiyle değiştir; glutensiz tamari kullan.","For peanut allergies swap in cashews or pumpkin seeds; use gluten-free tamari."]},
 "cn-1":{a:["gluten","soya","susam"],d:["df"],
   p:["Et ve sebzeli dengeli iç; haşlanınca yağı düşük.","A balanced filling of meat and veg; low in fat when boiled."],
   w:["Batırma sosu nedeniyle tuz yüksek. Susam yağı içerir.","The dipping sauce is salty. Contains sesame oil."],
   s:["Kızartmak yerine haşla ya da buharda pişir; sosu az kullan.","Boil or steam rather than pan-fry; go easy on the sauce."]},
 "es-0":{a:[],d:["gf","df"],
   p:["Tavuk, fasulye ve zeytinyağıyla dengeli bir tabak.","A balanced plate with chicken, beans and olive oil."],
   w:["Pirinç nedeniyle porsiyon büyüdükçe karbonhidrat artar.","Rice makes it carb-heavy in large portions."],
   s:["Sebzeyi artır, pirinci biraz azalt.","Add more vegetables and a little less rice."]},
 "es-1":{a:["gluten","sulfit"],d:["veg","vegan","df"],
   p:["Çiğ sebzelerden C vitamini ve su; kalorisi düşük.","Vitamin C and water from raw vegetables; low in calories."],
   w:["Ekmek gluten, şeri sirkesi sülfit içerir.","The bread contains gluten; sherry vinegar contains sulphites."],
   s:["Ekmeği atlarsan glutensiz olur.","Leave out the bread to make it gluten-free."]},
 "th-0":{a:["yerfistigi","yumurta","soya","balik","kabuklu"],d:["df","gf"],
   p:["Karides/tavuk, tofu ve yumurtadan bol protein; pirinç eriştesi glutensizdir.","Lots of protein from prawns or chicken, tofu and egg; rice noodles are gluten-free."],
   w:["Birçok alerjen içerir: yer fıstığı, yumurta, soya, balık sosu ve karides. Şeker ve tuz yüksek.","Contains many allergens: peanuts, egg, soy, fish sauce and prawns. High in sugar and salt."],
   s:["Kabuklu alerjisinde tavuk kullan; fıstığı servis sırasında ayrı koy.","Use chicken for shellfish allergies; serve the peanuts on the side."]},
 "th-1":{a:["kabuklu","balik"],m:["soya"],d:["gf","df"],
   p:["Kalorisi düşük, karidesten protein; limon otu ve galangal aromatik.","Low in calories with protein from prawns; lemongrass and galangal add aroma."],
   w:["Balık sosu nedeniyle sodyum yüksek; çok acı olabilir. Biber salçası karides ve soya içerebilir.","High in sodium from fish sauce and can be very spicy. Chilli paste may contain shrimp and soy."],
   s:["Kabuklu alerjisinde tavuk ya da mantarla yap; acıyı azalt.","Make it with chicken or mushrooms for shellfish allergies; use less chilli."]},
 "kr-0":{a:["yumurta","soya","gluten","susam"],d:["df"],
   p:["Bol sebze, et, yumurta ve pirinçle çok dengeli bir kase.","A very balanced bowl with plenty of veg, meat, egg and rice."],
   w:["Gochujang ve soya sosu buğday içerebilir; tuz ve şeker ekler.","Gochujang and soy sauce may contain wheat and add salt and sugar."],
   s:["Eti tofu ile değiştirirsen vejetaryen olur; glutensiz gochujang ve tamari kullan.","Swap the meat for tofu to make it vegetarian; use gluten-free gochujang and tamari."]},
 "kr-1":{a:["yumurta","soya","gluten","susam"],d:["df"],
   p:["Et suyu ve yumurtadan protein; sindirimi kolay.","Protein from broth and egg; easy to digest."],
   w:["Pirinç keki yüksek karbonhidratlıdır. Soya sosu buğday içerir.","Rice cakes are high in carbs. Soy sauce contains wheat."],
   s:["Glutensiz tamari kullan; pirinç kekini azaltıp sebze ekle.","Use gluten-free tamari; use fewer rice cakes and add vegetables."]}
};
for(const t in TR_EXTRA_KEYS){const m=(window.TR_EXTRA_META||{})[t];if(m){const d={a:m.a||[],d:m.d||[],p:m.p,w:m.w,s:m.s};if(m.m)d.m=m.m;DIET[TR_EXTRA_KEYS[t]]=d}}
RECIPES.forEach(r=>{const d=DIET[r.key];if(d)r.diet=d});
/* Wikibooks'ta fotoğrafı olmayan tariflere temsilî fotoğraf (veri/turk-tarifleri.js → WB_PHOTO_FIX) */
if(window.WB_PHOTO_FIX||window.WB_PHOTO_FIX_ID)RECIPES.forEach(r=>{const f=r.src==="wb"&&((window.WB_PHOTO_FIX||{})[r.en.title]||(window.WB_PHOTO_FIX_ID||{})[r.wbId]);if(f&&r.wb){r.img=f.u;r.wb.img={a:f.a,l:f.l,u:f.p,r:true};r.wb.drawn=false;r._art=null;r.wbFixed=true}});
const DT=(o)=>LANG==="en"?o[2]:o[1];
const dietI=(arr)=>arr[LANG==="en"?1:0];
function dietBadges(r){
  const d=r.diet;if(!d)return"";
  const tags=d.d.includes("vegan")?["vegan"]:d.d.includes("veg")?["veg"]:[];if(d.d.includes("gf"))tags.push("gf");
  return tags.length?`<div class="diet-badges">${tags.map(k=>`<span class="db db-${k}">${esc(DT(DIETS[k]))}</span>`).join("")}</div>`:"";
}
function dietHTML(r){
  const d=r.diet,en=LANG==="en";
  if(!d)return `<div class="story"><p>${en?"No diet information for this recipe yet.":"Bu tarif için henüz diyet bilgisi yok."}</p></div>`;
  const chip=k=>`<span class="alg">${ALG[k][0]} ${esc(DT(ALG[k]))}</span>`;
  const yes=Object.keys(DIETS).filter(k=>d.d.includes(k)),no=Object.keys(DIETS).filter(k=>!d.d.includes(k));
  return `<div class="diet">
    <h4>${en?"⚠️ Allergens":"⚠️ Alerjenler"}</h4>
    ${d.a.length?`<div class="alg-row">${d.a.map(chip).join("")}</div>`:`<p class="alg-none">${en?"None of the common allergens in the recipe.":"Tarifte yaygın alerjenlerden hiçbiri yok."}</p>`}
    ${d.m&&d.m.length?`<p class="alg-may">${en?"May contain, depending on brand or serving:":"Ürüne veya servise göre içerebilir:"} ${d.m.map(k=>esc(DT(ALG[k]))).join(", ")}</p>`:""}
    <h4>${en?"🥗 Suitable for":"🥗 Kimlere uygun?"}</h4>
    <div class="diet-row">${yes.map(k=>`<span class="dt ok">✓ ${esc(DT(DIETS[k]))}</span>`).join("")}${no.map(k=>`<span class="dt no">✗ ${esc(DT(DIETS[k]))}</span>`).join("")}</div>
    <h4>${en?"📊 Diet effects":"📊 Diyet etkileri"}</h4>
    ${r.kcal?`<p class="diet-kcal">🔥 ≈ ${r.kcal} kcal · ${esc(KU(r))}</p>`:""}
    <ul class="diet-list">
      <li><b>✅</b><span>${esc(dietI(d.p))}</span></li>
      <li><b>⚠️</b><span>${esc(dietI(d.w))}</span></li>
      <li><b>🔄</b><span>${esc(dietI(d.s))}</span></li>
    </ul>
    ${d.auto?`<p class="diet-note" style="margin-top:12px">🤖 ${en?"For Wikibooks recipes, allergies, diet suitability and (where Wikibooks gives none) time and difficulty are estimated automatically from the ingredient list and method; they may not be exact.":"Wikibooks tariflerinde alerjiler, diyet uygunluğu, süre ve zorluk malzeme listesinden ve yapılıştan otomatik tahmin edilir (süre ve zorluk Wikibooks’ta yazıyorsa oradan alınır); kesin olmayabilir."}</p>`:""}
    <p class="diet-note">${en?"General information, not medical advice. Always check product labels; if you have a serious allergy, watch for cross-contamination too.":"Bilgiler genel amaçlıdır, tıbbi tavsiye değildir. Kullandığın ürünlerin etiketlerini kontrol et; ciddi alerjin varsa çapraz bulaşmaya da dikkat et."}</p>
  </div>`;
}

let state={country:"all",q:"",level:"",sort:"default",onlyFav:false,legendOnly:false,open:null,tab:"ing",step:0};
let PHOTOS={}, assetsApi=null, dbApi=null;
const EMBED={"tr-2": "foto/tr-2.jpg", "tr-1": "foto/tr-1.jpg", "tr-0": "foto/tr-0.jpg", "in-0": "foto/in-0.jpg", "in-1": "foto/in-1.jpg", "it-2": "foto/it-2.jpg", "it-0": "foto/it-0.jpg", "it-1": "foto/it-1.jpg", "jp-0": "foto/jp-0.jpg", "jp-1": "foto/jp-1.jpg", "mx-0": "foto/mx-0.jpg", "mx-1": "foto/mx-1.jpg", "fr-1": "foto/fr-1.jpg", "fr-0": "foto/fr-0.jpg", "kr-0": "foto/kr-0.jpg", "kr-1": "foto/kr-1.jpg", "es-0": "foto/es-0.jpg", "es-1": "foto/es-1.jpg", "cn-1": "foto/cn-1.jpg", "cn-0": "foto/cn-0.jpg", "th-1": "foto/th-1.jpg", "th-0": "foto/th-0.jpg", "tr-4": "foto/tr-4.jpg", "tr-6": "foto/tr-6.jpg", "tr-10": "foto/tr-10.jpg", "tr-12": "foto/tr-12.jpg", "tr-9": "foto/tr-9.jpg", "tr-7": "foto/tr-7.jpg", "tr-3": "foto/tr-3.jpg", "tr-5": "foto/tr-5.jpg", "tr-11": "foto/tr-11.jpg", "tr-8": "foto/tr-8.jpg"};
const photoUrl=key=>PHOTOS[key]?"/_blob/"+PHOTOS[key]:(EMBED[key]||TR_EXTRA_IMG[key]||null);
const ICON_CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
document.addEventListener("error",e=>{const im=e.target;if(!im||im.tagName!=="IMG"||im.dataset.fb)return;im.dataset.fb="1";
  try{const host=im.closest("[data-key]"),k=host&&host.dataset.key;let r=k&&RECIPES.find(x=>x.key===k);
    if(!r&&im.alt)r=RECIPES.find(x=>L(x,"title")===im.alt);
    if(r&&r.src==="wb"){im.src=wbArt({title:r.en.title,wbCourse:r.wbCourse,country:r.country});return}}catch(_){}
  im.alt="";im.style.visibility="hidden"},true);
const WB_BAD_IMG=new Set([129664, 129762]); /* görseli çizim/şema olan tarifler: yerine sitenin kendi çizimi */
function thumbUrl(r){
  if(r.src==="wb"&&r.wb&&!r.wb.drawn&&WB_BAD_IMG.has(r.wbId)&&!r.wbFixed)return r._art||(r._art=wbArt({title:r.en.title,wbCourse:r.wbCourse,country:r.country}));
  return r.img||photoUrl(r.key)||(r.course&&r.src!=="wb"?(r._art||(r._art=wbArt({title:r.title,wbCourse:r.course,country:r.country}))):null)}
/* Kartlarda küçük boyutlu fotoğraf: telefonda 960 px'lik görseli 108 px'lik kutuya sığdırmak kaydırmayı yavaşlatıyordu */
const CARD_W=(()=>{try{return matchMedia("(max-width:640px)").matches?330:500}catch(e){return 500}})();
function cardImg(u){if(!u||u.startsWith("data:"))return u;
  if(/\/thumb\/.+\/960px-/.test(u))return u.replace("/960px-","/"+CARD_W+"px-");
  if(/staticflickr\.com\/.+_b\.jpg$/.test(u))return u.replace(/_b\.jpg$/,CARD_W<400?"_n.jpg":"_z.jpg");
  return u}
const IMG_FB=` onerror="if(this.dataset.b){this.src=this.dataset.b;this.dataset.b=''}"`;
function smallImgHTML(u,alt){const s=cardImg(u);return `<img src="${s}" alt="${alt}" loading="lazy" decoding="async"${s!==u?` data-b="${u}"${IMG_FB}`:""}>`}
function artHTML(r,big){const u=thumbUrl(r);return u?(big?`<img src="${u}" alt="${esc(L(r,"title"))}" loading="lazy" decoding="async">`:smallImgHTML(u,esc(L(r,"title")))):r.emoji}
let PROFILE=(()=>{
  const ok=n=>{try{const u=JSON.parse(localStorage.getItem("bm-auth-users")||"{}");return !!(n&&u[String(n).trim().replace(/\s+/g," ").toLocaleLowerCase("tr")]&&store.get("bm-profiles",{})[n])}catch(e){return false}};
  try{const s=sessionStorage.getItem("bm-session");if(s){const n=JSON.parse(s);if(ok(n))return n}}catch(e){}
  const r=store.get("bm-session",null);return ok(r)?r:null})();
const K=k=>PROFILE?k+"@"+PROFILE:k;
let favs=new Set(store.get(K("bm-favs"),[]));
let checks=store.get(K("bm-checks"),{});

function isDark(){const t=document.documentElement.getAttribute("data-theme");if(t)return t==="dark";return matchMedia("(prefers-color-scheme: dark)").matches}
const col=c=>isDark()?c.dark:c.color;

function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),1900)}

/* ---------- list ---------- */
window.DM_HAZIR=false;
/* "Tümü" görünümünde yemekler karışık sıralanır: her ülke listeye eşit aralıklarla dağılır,
   yan yana aynı ülke gelmez. Sıra sayfa her açıldığında yeniden karılır. */
let MIX=null;
function mixRank(r){
  if(!MIX){
    const by={};RECIPES.forEach(x=>(by[x.country.id]=by[x.country.id]||[]).push(x));
    const keyed=[];
    Object.values(by).forEach(arr=>{for(let i=arr.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[arr[i],arr[j]]=[arr[j],arr[i]]}
      const off=Math.random();arr.forEach((x,i)=>keyed.push([x,(i+off)/arr.length+Math.random()*.02]))});
    keyed.sort((p,q)=>p[1]-q[1]);const out=keyed.map(k=>k[0]);
    for(let i=1;i<out.length;i++)if(out[i].country.id===out[i-1].country.id){
      const j=out.findIndex((x,k)=>k>i&&x.country.id!==out[i-1].country.id&&(!out[k+1]||out[k+1].country.id!==out[i].country.id||true));
      if(j>0){const t=out[j];out.splice(j,1);out.splice(i,0,t)}}
    MIX=new Map(out.map((x,i)=>[x.key,i]));
  }
  return MIX.get(r.key)??999;
}
/* Türkçe yazınca İngilizce tarifler de bulunsun: "tavuk" → chicken, "mercimek çorbası" → lentil + soup */
const ARA_TR={corba:"soup stew",tatli:"dessert sweet cake pudding",kek:"cake cupcake muffin",pasta:"cake gateau",kurabiye:"cookie biscuit",ekmek:"bread loaf",borek:"pastry pie turnover",corek:"bun roll",salata:"salad",pilav:"rice pilaf",kofte:"meatball kofta patty",makarna:"pasta spaghetti macaroni noodle",eriste:"noodle",sos:"sauce gravy dip",turta:"pie tart",guvec:"casserole stew",kizartma:"fried fritter",izgara:"grilled barbecue",firin:"baked roast",kahvalti:"breakfast pancake omelette",icecek:"drink beverage juice",dondurma:"ice cream sorbet",recel:"jam",tursu:"pickle",kebap:"kebab",kebab:"kebab",sarma:"roll stuffed",dolma:"stuffed",haslama:"boiled",omlet:"omelette omelet",krep:"crepe pancake",hamburger:"burger",tavuk:"chicken",et:"beef meat lamb",dana:"beef veal",sigir:"beef",kuzu:"lamb mutton",kiyma:"ground beef minced",hindi:"turkey",balik:"fish salmon cod tuna",somon:"salmon",karides:"shrimp prawn",ton:"tuna",patates:"potato",sogan:"onion",sarimsak:"garlic",domates:"tomato",salca:"tomato paste",biber:"pepper chili",patlican:"eggplant aubergine",kabak:"zucchini courgette squash",balkabagi:"pumpkin",havuc:"carrot",ispanak:"spinach",lahana:"cabbage",karnabahar:"cauliflower",brokoli:"broccoli",pirasa:"leek",kereviz:"celery",mantar:"mushroom",misir:"corn",bezelye:"pea",fasulye:"bean",nohut:"chickpea garbanzo",mercimek:"lentil dal",bulgur:"bulgur",pirinc:"rice",yulaf:"oat",un:"flour",yumurta:"egg",sut:"milk",yogurt:"yogurt yoghurt",peynir:"cheese",krema:"cream",tereyagi:"butter",zeytinyagi:"olive oil",zeytin:"olive",avokado:"avocado",elma:"apple",armut:"pear",muz:"banana",cilek:"strawberry",limon:"lemon",portakal:"orange",ananas:"pineapple",uzum:"grape raisin",kiraz:"cherry",visne:"cherry",seftali:"peach",kayisi:"apricot",incir:"fig",hurma:"date",nar:"pomegranate",cikolata:"chocolate cocoa",kakao:"cocoa",kahve:"coffee",cay:"tea",bal:"honey",seker:"sugar",findik:"hazelnut",fistik:"peanut pistachio",ceviz:"walnut",badem:"almond",susam:"sesame tahini",hindistancevizi:"coconut",zencefil:"ginger",tarcin:"cinnamon",kimyon:"cumin",nane:"mint",maydanoz:"parsley",dereotu:"dill",feslegen:"basil",kori:"curry",kori:"curry",aci:"spicy hot chili",vegan:"vegan",vejetaryen:"vegetarian",sandvic:"sandwich",pizza:"pizza",lazanya:"lasagna",gozleme:"flatbread",manti:"dumpling ravioli",sushi:"sushi",sucuk:"sausage",sosis:"sausage",pastirma:"bacon",jambon:"ham",ordek:"duck",midye:"mussel clam",ahtapot:"octopus",kalamar:"squid",yengec:"crab"};
const _aq=new Map();
function araTerim(q){let v=_aq.get(q);if(v)return v;
  v=q.split(/\s+/).filter(Boolean).map(w=>{const o=[w],ek=k=>{if(ARA_TR[k])ARA_TR[k].split(" ").forEach(x=>o.push(x));return !!ARA_TR[k]};
    if(!ek(w)&&w.length>3){const kok=[w.replace(/(lari|leri|lar|ler|li|lu|si|su|i|u|a|e|nin|nun|in|un)$/,""),w.replace(/(gi|bi|ci|di)$/,m=>({gi:"k",bi:"p",ci:"c",di:"t"})[m]),w.replace(/(sulu|suz|siz|li|lu|si|su)$/,"")];for(const k of kok)if(k.length>1&&ek(k)){o.push(k);break}}
    return o});
  if(_aq.size>300)_aq.clear();_aq.set(q,v);return v}
const araIc=(m,w)=>{let i=m.indexOf(w);while(i>=0){if(i===0||!/[a-z0-9]/.test(m[i-1]))return true;if(w.length>4)return true;i=m.indexOf(w,i+1)}return false};
function araUygun(r,q){const m=sblob(r);return m.includes(q)&&(q.length>3||araIc(m,q))||araTerim(q).every(a=>a.some(w=>araIc(m,w)))}
function araPuan(r,q){const b=norm(L(r,"title")+" "+r.title+" "+((r.en&&r.en.title)||"")),t=araTerim(q);let p=0;
  if(b.startsWith(q))p+=60;if(b.includes(q))p+=40;t.forEach(a=>{if(a.some(w=>araIc(b,w)))p+=20});if(r.src!=="wb")p+=12;if(r.wb&&!r.wb.drawn)p+=3;return p}
/* Tarifin aranabilir metni (başlık, açıklama, ülke, hikâye, malzemeler) dil başına bir kez hazırlanır */
const _sbW=new WeakMap();
function sblob(r){let o=_sbW.get(r);if(!o){o={};_sbW.set(r,o)}
  return o[LANG]||(o[LANG]=norm([L(r,"title"),L(r,"desc"),CN(r.country),r.src==="wb"?"":L(r,"story"),...L(r,"ing"),r.title,(r.en&&r.en.title)||""].join(" ")))}
function filtered(){
  const q=norm(state.q.trim());
  let list=RECIPES.filter(r=>
    (state.country==="all"||r.country.id===state.country)&&
    (!state.level||r.level===state.level)&&
    (!state.onlyFav||favs.has(r.key))&&
    (!state.legendOnly||r.legend)&&
    (!state.srcOnly||r.src==="wb")&&
    (!q||araUygun(r,q)));
  if(q&&state.sort==="default"){const pu=new Map(list.map(r=>[r,araPuan(r,q)]));return list.sort((a,b)=>pu.get(b)-pu.get(a)||a.order-b.order)}
  if(state.sort==="fast")list.sort((a,b)=>a.mins-b.mins);
  else if(state.sort==="az")list.sort((a,b)=>L(a,"title").localeCompare(L(b,"title"),LANG));
  else if(state.sort==="kcal")list.sort((a,b)=>(a.kcal||9999)-(b.kcal||9999));
  else{const ph=r=>r.src!=="wb"?((r.img||photoUrl(r.key))?0:2):(r.wb&&!r.wb.drawn?1:2); /* fotoğrafı olan yemekler önce, kendi içinde karışık dağılım */
    list.sort((a,b)=>ph(a)-ph(b)||(state.country==="all"?mixRank(a)-mixRank(b):0))}
  return list;
}

function renderChips(){window.Bolum&&Bolum.serit()} /* ülke şeridi: js/bolumler.js */

let gridShow=48;
function renderGrid(keep){
  const list=filtered();if(!keep)gridShow=48;
  $("count").textContent=list.length?t("count",list.length,state.onlyFav):"";
  const plain=state.country==="all"&&!state.q&&!state.level&&!state.onlyFav&&!state.legendOnly;
  $("legends").hidden=true;
  if(!list.length){
    $("grid").innerHTML=`<div class="empty"><b>${state.onlyFav&&!favs.size?t("noFavT"):t("noResT")}</b>${state.onlyFav&&!favs.size?t("noFavD"):t("noResD")}<br><button class="btn" id="reset">${t("clearFilters")}</button></div>`;
    $("reset").onclick=resetFilters;return;
  }
  const shown=list.slice(0,gridShow),rest=list.length-shown.length;
  $("grid").innerHTML=shown.map(r=>`
    <article class="card" style="--c:${col(r.country)}" data-key="${r.key}" tabindex="0" role="button" aria-label="${esc(t("openRecipe",L(r,"title")))}">
      <div class="art"><span class="fl">${FL(r.country)} ${CN(r.country)}</span>${artHTML(r)}</div>
      <button class="fav" data-fav="${r.key}" aria-pressed="${favs.has(r.key)}" aria-label="${t("addFav")}">${ICON_HEART}</button>
      <div class="body">
        ${r.legend?`<span class="legend-badge">${t("histBadge")}</span>`:""}${r.src==="wb"?`<span class="mdb-tag">📖 Wikibooks${LANG!=="en"&&!r.trAdim?" · yapılışı İngilizce":""}</span>`:""}${window.Topluluk?Topluluk.uyeEtiket(r):""}
        <h3>${esc(L(r,"title"))}</h3>
        <p>${esc(L(r,"desc"))}</p>
        ${dietBadges(r)}
        <div class="meta"><span>${ICON_CLOCK}${esc(L(r,"time"))}</span><span>${ICON_BAR}${esc(LV(r.level))}</span>${r.kcal?`<span title="${esc(KU(r))}">🔥 ${r.kcal} kcal</span>`:""}${window.Topluluk?Topluluk.yildiz(r.key):""}</div>
      </div>
    </article>`).join("")+(rest>0?`<div style="grid-column:1/-1;text-align:center;margin-top:6px"><button class="btn" id="gridMore">${LANG==="en"?`Show more (${rest} more recipes)`:`Daha fazla göster (${rest} tarif daha)`}</button></div>`:"");
  {const gm=$("gridMore");if(gm)gm.onclick=()=>{gridShow+=48;renderGrid(true)}}
  $("grid").querySelectorAll(".card").forEach(c=>{
    c.onclick=e=>{if(e.target.closest(".fav"))return;openSheet(c.dataset.key)};
    c.onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&e.target===c){e.preventDefault();openSheet(c.dataset.key)}};
  });
  $("grid").querySelectorAll(".fav").forEach(b=>b.onclick=e=>{e.stopPropagation();toggleFav(b.dataset.fav)});
}

function renderLegends(){
  const list=RECIPES.filter(r=>r.legend);
  $("lgTrack").innerHTML=list.map(r=>`
    <button class="lg-card" data-key="${r.key}" style="--c:${col(r.country)}">
      <div class="lg-art">${artHTML(r)}</div>
      <div class="lg-body"><small>${FL(r.country)} ${CN(r.country)}</small><h3>${esc(L(r,"title"))}</h3><p>${esc(L(r,"story"))}</p><span class="more">${t("readStory")}</span></div>
    </button>`).join("");
  $("lgTrack").querySelectorAll(".lg-card").forEach(b=>b.onclick=()=>openSheet(b.dataset.key,"story"));
}
function renderHero(){
  $("heroText").textContent=t("heroText",DATA.length,RECIPES.length);
  tezgahInit();
}
function tezgahInit(){try{if(!window.Tezgah)return;const by={};RECIPES.forEach(r=>{by[r.key]=r});
  Tezgah.render(Tezgah.keys.map(k=>by[k]).filter(Boolean).map(r=>({key:r.key,title:L(r,"title"),country:CN(r.country),flag:FL(r.country),time:L(r,"time"),level:typeof LV==="function"?LV(r.level):L(r,"level"),desc:L(r,"desc"),serves:L(r,"serves"),ing:L(r,"ing")})),LANG)}catch(e){console.error(e)}}
window.addEventListener("DOMContentLoaded",tezgahInit);
function resetFilters(){state={...state,country:"all",q:"",level:"",sort:"default",onlyFav:false,legendOnly:false,srcOnly:false};if(typeof mdbStatic==="function")mdbStatic();$("legendToggle").setAttribute("aria-pressed","false");$("q").value="";$("level").value="";$("sort").value="default";$("favToggle").setAttribute("aria-pressed","false");renderChips();renderGrid()}

function toggleFav(key){
  const r=RECIPES.find(x=>x.key===key);
  if(favs.has(key)){favs.delete(key);toast(t("favRemoved",L(r,"title")))}else{favs.add(key);toast(t("favAdded",L(r,"title")));if(typeof logEvent==="function")logEvent("f",key)}
  store.set(K("bm-favs"),[...favs]);updateFavBadge();renderGrid();
  if(state.open===key)$("sheetFav").setAttribute("aria-pressed",favs.has(key));
}
function updateFavBadge(){setTimeout(()=>{if(typeof mnavUpdate==="function")mnavUpdate()},0);const b=$("favCount");b.textContent=favs.size;b.hidden=!favs.size}

/* ---------- detail ---------- */
let lastFocus=null;
function openSheet(key,tab){
  {const w=RECIPES.find(x=>x.key===key);if(!w)return;if(!adimHazir(w))adimYukle(w).then(ok=>{if(state.open===key){if(ok)renderSheet();else toast(LANG==="en"?"Couldn't load the steps, check your connection":"Yapılış yüklenemedi, bağlantını kontrol et")}})}
  if(!$("sheet").classList.contains("open"))lastFocus=document.activeElement;
  state.open=key;state.tab=tab||"ing";if(typeof trackView==="function")trackView(key);if(state.tab==="story"&&typeof trackStory==="function")trackStory();
  renderSheet();
  $("sheet").classList.add("open");$("scrim").classList.add("open");$("sheet").setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  setTimeout(()=>{const s=$("sheet");s.tabIndex=-1;s.style.outline="none";if(!s.contains(document.activeElement))s.focus({preventScroll:true})},50);
}
function closeSheet(){setTimeout(()=>{if(typeof aiRenderSugs==="function"&&!$("aiPanel").hidden)aiRenderSugs()},0);
  $("sheet").classList.remove("open");$("scrim").classList.remove("open");$("sheet").setAttribute("aria-hidden","true");
  document.body.style.overflow="";state.open=null;lastFocus&&lastFocus.focus();
}
function wItem(x){
  const city=LANG==="en"?(CITY_EN[x.c]||x.c.replace(/İstanbul/g,"Istanbul")):x.c;
  return `<li>
      <div class="w-head"><b>${esc(x.n)}</b><span>📍 ${esc(city)}</span></div>
      <p>${esc(x[LANG]||x.tr)}</p>
      ${x.ptr?`<div class="w-price">💰 ${esc(LANG==="en"?x.pen:x.ptr)}</div>`:`<div class="w-price none">💰 ${t("noPrice")}</div>`}
      <a class="link-btn w-map" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.n+" "+x.c)}" target="_blank" rel="noopener">🗺️ ${t("openMap")}</a>
    </li>`;
}
/* Wikibooks tarifleri için "Nerede yenir?": doğrulanmış restoran verisi olmadığından harita aramaları sunulur */
function trLoc(w){const s=String(w).trim(),low=s.toLocaleLowerCase("tr"),v=[...low].reverse().find(c=>"aeıioöuü".includes(c))||"a",back="aıou".includes(v),hard="çfhkpsşt".includes(low.slice(-1));return s+"’"+(hard?"t":"d")+(back?"a":"e")}
function mdbWhereHTML(r){
  const en=LANG==="en",dish=r.title,cn=CN(r.country),area=(r.desc||"").split(" · ")[0];
  const map=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
  const card=(title,place,text,q,btn)=>`<li><div class="w-head"><b>${esc(title)}</b><span>📍 ${esc(place)}</span></div><p>${esc(text)}</p><a class="link-btn w-map" href="${map(q)}" target="_blank" rel="noopener">🗺️ ${esc(btn)}</a></li>`;
  const home=r.country.id==="x-unknown";
  let out=`<h3 class="w-title">${t("whereWorld")}</h3><ul class="where">`;
  if(!home)out+=card(en?`${dish} in ${cn}`:`${trLoc(cn)} ${dish}`,cn,
    en?`This dish belongs to ${area||cn} cuisine. See restaurants in ${cn} that serve it, with their ratings and prices, on the map.`:`Bu yemek ${cn} mutfağına ait. ${trLoc(cn)} bu yemeği sunan restoranları puanları ve fiyatlarıyla haritada görebilirsin.`,
    `${dish} restaurant ${EN_COUNTRY[r.country.id]?EN_COUNTRY[r.country.id].name:cn}`,en?"Find on the map":"Haritada bul");
  out+=card(en?"Near you":"Yakınında",en?"Your location":"Konumun",
    en?`Restaurants near you that serve ${dish} or ${area} food.`:`Yakınında ${dish} ya da ${cn} mutfağı sunan restoranlar.`,
    `${dish} near me`,en?"Search near me":"Yakınımda ara");
  out+=`</ul><h3 class="w-title">${t("whereTR")}</h3><ul class="where">`;
  [["İstanbul","Istanbul"],["Ankara","Ankara"],["İzmir","Izmir"]].forEach(([c,ce])=>{
    out+=card(en?`${area} restaurants in ${ce}`:`${trLoc(c)} ${cn} mutfağı`,en?ce:c,
      en?`Restaurants in ${ce} serving ${area} cuisine; check the menu for ${dish}.`:`${trLoc(c)} ${cn} mutfağı sunan restoranlar. Menüde ${dish} olup olmadığına bakabilirsin.`,
      `${area} restaurant ${ce}`,en?"Find on the map":"Haritada bul")});
  return out+`</ul><p class="w-note">${en?"There is no verified restaurant data for this recipe, so these buttons search Google Maps; results and prices come from there.":"Bu tarif için doğrulanmış restoran bilgisi yok; bu düğmeler Google Haritalar’da arama yapar, sonuçlar ve fiyatlar oradan gelir."}</p>`;
}
function whereHTML(r){
  if(r.src==="wb")return mdbWhereHTML(r);
  const list=WHERE[r.key],tr=WHERE_TR[r.key];
  let out="";
  if(tr)out+=`<h3 class="w-title">${t("whereWorld")}</h3>`;
  out+=list?`<ul class="where">${list.map(wItem).join("")}</ul>`:`<div class="story"><p>${esc(WHERE_NONE[LANG])}</p></div>`;
  if(tr)out+=`<h3 class="w-title">${t("whereTR")}</h3><p class="w-note" style="margin:0 2px 10px">${t("whereTRNote")}</p><ul class="where">${tr.map(wItem).join("")}</ul>`;
  return out+`<p class="w-note">${t("whereNote")}</p>`;
}
/* sayfanın kendisi js/tarif.js içinde çizilir */
function renderSheet(){
  const r=RECIPES.find(x=>x.key===state.open);if(!r)return;
  if(window.Tarif)Tarif.ciz(r);else addEventListener("DOMContentLoaded",()=>renderSheet(),{once:true});
}

async function copyList(){
  const r=RECIPES.find(x=>x.key===state.open);if(!r)return;
  const ck=new Set(checks[r.key]||[]);
  const ING=L(r,"ing");const missing=ING.filter((_,i)=>!ck.has(i));
  const text=t("shopTitle",L(r,"title"))+"\n"+(missing.length?missing:ING).map(x=>"• "+x).join("\n");
  try{await navigator.clipboard.writeText(text);toast(ck.size?t("copiedMissing"):t("copiedList"))}
  catch(e){toast(t("copyFail"))}
}

/* ---------- voice ---------- */
const canSpeak="speechSynthesis" in window&&typeof SpeechSynthesisUtterance!=="undefined";
let voiceOn=canSpeak&&store.get("bm-voice",false)===true;
const FEMALE=/(female|kadın|woman|yelda|emel|seda|filiz|samantha|zira|karen|victoria|susan|allison|ava|serena|moira|tessa|fiona|aria|jenny|libby|sonia|kyoko|o-ren|yuna|sora|mei-?jia|ting-?ting|sin-?ji|haruka|ayumi|nanami|sayaka|heami|sunhi|jimin|huihui|yaoyao|xiaoxiao|xiaoyi|hsiaochen|hanhan|kanya|premwadee|achara|linh|hoaimy|damayanti|gadis|amira|lekha|swara|neerja|kalpana|heera)/i;
const ASIA=/^(ja|ko|zh|th|vi|id|ms|hi|ta|te|bn|fil|km|lo|my|ne|si|mn)/i;
let voiceName=store.get("bm-voice-name","");
let voiceRate=(()=>{const v=+store.get("bm-voice-rate",.95);return v>=.6&&v<=1.6?v:.95})();
function effPitch(){return 1}
function rateWord(v){const tr=LANG!=="en";return v<.8?(tr?"Yavaş":"Slow"):v<1.1?"Normal":v<1.4?(tr?"Hızlı":"Fast"):(tr?"Çok hızlı":"Very fast")}
function updatePitchUI(){
  const row=$("pitchRow");if(!row)return;row.hidden=!canSpeak||!voiceOn;
  $("rate").value=voiceRate;$("rateVal").textContent=rateWord(voiceRate)+" · "+(+voiceRate).toFixed(2).replace(/0$/,"")+"×";$("rateLbl").textContent=LANG==="en"?"Speed":"Hız";
}
function allVoices(){try{return speechSynthesis.getVoices()||[]}catch(e){return[]}}
function pickVoice(lang){
  const vs=allVoices();const pre=lang.slice(0,2).toLowerCase();
  if(voiceName){const c=vs.find(v=>v.name===voiceName);if(c)return c}
  const same=vs.filter(v=>v.lang&&v.lang.toLowerCase().startsWith(pre));
  return same.find(v=>FEMALE.test(v.name))||same.find(v=>v.lang===lang)||same[0]||null;
}
function fillVoiceSel(){
  const sel=$("voiceSel");if(!sel||!canSpeak)return;
  const vs=allVoices();sel.hidden=!vs.length;if(!vs.length)return;
  const pre=LANG==="en"?"en":"tr";
  const isF=v=>FEMALE.test(v.name);
  const lab=v=>`${isF(v)?"♀ ":""}${v.name} (${v.lang})`;
  const opt=v=>`<option value="${esc(v.name)}"${v.name===voiceName?" selected":""}>${esc(lab(v))}</option>`;
  const mine=vs.filter(v=>v.lang&&v.lang.toLowerCase().startsWith(pre));
  const asia=vs.filter(v=>v.lang&&ASIA.test(v.lang)).sort((a,b)=>isF(b)-isF(a));
  const rest=vs.filter(v=>!mine.includes(v)&&!asia.includes(v));
  sel.innerHTML=`<option value=""${!voiceName?" selected":""}>${esc(t("voiceAuto"))}</option>`+
    (mine.length?`<optgroup label="${esc(t("groupLang"))}">${mine.map(opt).join("")}</optgroup>`:"")+
    (asia.length?`<optgroup label="${esc(t("groupAsia"))}">${asia.map(opt).join("")}</optgroup>`:"")+
    (rest.length?`<optgroup label="${esc(t("groupOther"))}">${rest.map(opt).join("")}</optgroup>`:"");
  sel.setAttribute("aria-label",t("voicePick"));sel.title=t("voicePick");
}
function speak(text){
  if(!canSpeak||!voiceOn||!text)return;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    const lang=LANG==="en"?"en-US":"tr-TR";u.lang=lang;const v=pickVoice(lang);if(v){u.voice=v;u.lang=v.lang}
    u.rate=voiceRate;u.pitch=1;speechSynthesis.speak(u);
  }catch(e){}
}
function stopSpeak(){if(canSpeak){try{speechSynthesis.cancel()}catch(e){}}}
if(canSpeak){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>fillVoiceSel()}catch(e){}}
function updateVoiceBtn(){
  const b=$("voiceBtn");if(!b)return;
  b.hidden=!canSpeak;b.setAttribute("aria-pressed",voiceOn);fillVoiceSel();updatePitchUI();
  b.querySelector(".vi").textContent=voiceOn?"🔊":"🔇";
  $("voiceLbl").textContent=voiceOn?t("voiceOnL"):t("voiceOffL");
}
function currentStepText(){const r=RECIPES.find(x=>x.key===state.open);if(!r)return"";return t("step",state.step+1)+". "+L(r,"steps")[state.step]}

/* ---------- cooking mode ---------- */
let timer={left:0,total:0,h:null,running:false};
function stepMinutes(s){const m=s.match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(dakika|saniye|minutes?|seconds?)(?!\s*(az|less))/i);if(!m)return 0;const n=+(m[2]||m[1]);return /^(saniye|second)/i.test(m[3])?n/60:n}
function openCook(){{const w=RECIPES.find(x=>x.key===state.open);if(!adimHazir(w)){adimYukle(w).then(ok=>ok&&openCook());return}}if(typeof trackCook==="function")trackCook(state.open);state.step=0;$("cook").classList.add("open");renderCook();setTimeout(()=>$("nextStep").focus(),50)}
function closeCook(){stopTimer();stopSpeak();$("cook").classList.remove("open");$("startCook")&&$("startCook").focus()}
function renderCook(){if(window.Tarif)Tarif.pisir()}
const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
function toggleTimer(){
  if(timer.running){stopTimer();$("tBtn").lastChild.textContent=t("resume");return}
  if(timer.left<=0)timer.left=timer.total;
  timer.running=true;$("tBtn").lastChild.textContent=t("pause");
  timer.h=setInterval(()=>{timer.left--;const c=$("clock");if(c)c.textContent=fmt(Math.max(0,timer.left));
    if(timer.left<=0){stopTimer();beep();toast(t("timeUp"));setTimeout(()=>speak(t("timeUpVoice")),1100);const b=$("tBtn");if(b)b.lastChild.textContent=t("restart")}},1000);
}
function stopTimer(){clearInterval(timer.h);timer.running=false}
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.2,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.3);o.start(a.currentTime+t);o.stop(a.currentTime+t+.3)})}catch(e){}}

/* ---------- pantry ---------- */
let pantrySel=new Set(store.get(K("bm-pantry"),[]).filter(x=>PANTRY_BY[x]));
let pantryQ="";
const PN=p=>LANG==="en"?p.en:p.tr;
function renderPantry(){window.Bolum&&Bolum.tencere()} /* tencere: js/bolumler.js */
function pantryMatch(){
  if(!pantrySel.size)return[];
  return RECIPES.filter(r=>!window.dietOk||dietOk(r)).map(r=>{
    const need=NEEDS[r.key]||[];
    const ok=need.filter(req=>Array.isArray(req)?req.some(x=>pantrySel.has(x)):pantrySel.has(req));
    const miss=need.filter(req=>!ok.includes(req));
    return {r,have:ok.length,total:need.length,miss};
  }).filter(x=>x.have>0).sort((a,b)=>(b.have/(b.total+2))-(a.have/(a.total+2))||a.miss.length-b.miss.length||b.have-a.have);  // +2: tek malzemeli kısa tarifler en üste çıkmasın
}
function reqLabel(req){return Array.isArray(req)?req.map(x=>PN(PANTRY_BY[x])).join(" "+t("pOr")+" "):PN(PANTRY_BY[req])}
let pantryShow=30;
function renderPantryResults(keep){
  const box=$("pResults");if(!keep){pantryShow=30;window.Bolum&&Bolum.tabaklar()}
  if(box.hidden)return;
  if(!pantrySel.size){box.innerHTML="";return}
  let res=pantryMatch();
  if(!res.length){box.innerHTML=`<p class="p-empty">${t("pNone")}</p>`;return}
  const allRes=res;res=res.slice(0,pantryShow);
  box.innerHTML=`<h3 class="p-rtitle">${t("pResTitle",allRes.length)}</h3><div class="p-grid">${res.map(x=>{
    const r=x.r,pct=Math.round(x.have/x.total*100),u=thumbUrl(r),full=!x.miss.length;
    const shown=x.miss.slice(0,6),more=x.miss.length-shown.length;
    return `<button class="p-card${full?" full":""}" data-key="${r.key}" style="--c:${col(r.country)}">
      <div class="p-thumb">${u?`<img src="${u}" alt="" loading="lazy">`:r.emoji}</div>
      <div class="p-info">
        <small>${FL(r.country)} ${esc(CN(r.country))}</small>
        <b>${esc(L(r,"title"))}</b>
        <div class="p-bar"><i style="width:${pct}%"></i></div>
        <span class="p-have">${full?t("pAll"):t("pHave",x.have,x.total)}</span>
        ${full?"":`<span class="p-miss"><em>${t("pMissing")}</em> ${shown.map(m=>esc(reqLabel(m))).join(", ")}${more>0?` +${more}`:""}</span>`}
      </div></button>`}).join("")}</div>${allRes.length>res.length?`<div style="text-align:center;margin-top:16px"><button class="btn" id="pMore">${LANG==="en"?`Show more (${allRes.length-res.length} left)`:`Daha fazla göster (${allRes.length-res.length} tarif daha)`}</button></div>`:""}`;
  box.querySelectorAll(".p-card").forEach(c=>c.onclick=()=>openSheet(c.dataset.key,"ing"));
  const more=$("pMore");if(more)more.onclick=()=>{pantryShow+=30;renderPantryResults(true)};
}
$("pq").oninput=e=>{pantryQ=e.target.value;window.Bolum&&Bolum.secenek()};
$("pClear").onclick=()=>{pantrySel.clear();store.set(K("bm-pantry"),[]);renderPantry()};
$("pantryBtn").onclick=()=>{$("pantry").scrollIntoView({behavior:"smooth",block:"start"})};

/* ---------- photos ---------- */
function shrink(file){
  return new Promise((res)=>{
    const img=new Image(),url=URL.createObjectURL(file);
    img.onload=()=>{const max=1600,s=Math.min(1,max/Math.max(img.width,img.height));
      const c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
      c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
      c.toBlob(b=>res(b||file),"image/jpeg",.86)};
    img.onerror=()=>{URL.revokeObjectURL(url);res(file)};
    img.src=url;
  });
}
const UPLOAD_MSG={too_large:"Dosya çok büyük; 20 MB'tan küçük bir fotoğraf seç",unsupported_type:"Bu dosya türü desteklenmiyor; JPG, PNG veya WebP seç",not_granted:"Fotoğraf eklemek için bu sayfayı düzenleme iznin olmalı",quota_or_state:"Fotoğraf alanı doldu; önce bir fotoğrafı kaldır",rate_limited:"Çok hızlı yükleme yapıldı; biraz bekleyip tekrar dene"};
async function uploadPhoto(file){
  const key=state.open;if(!file||!key||!assetsApi||!dbApi)return;
  if(!file.type.startsWith("image/")){toast(t("pickImage"));return}
  toast(t("uploading"));
  try{
    const blob=await shrink(file);
    const t=["image/jpeg","image/png","image/webp","image/gif"].includes(blob.type)?blob.type:"image/jpeg";
    const up=await assetsApi.upload(blob,{type:t});
    await dbApi.doc("photos/"+key).set({asset:up.id,updated:Date.now()});
    PHOTOS[key]=up.id;refresh();toast(t("photoAdded"));
  }catch(e){toast((e&&e.code&&T[LANG]["up_"+e.code])||t("uploadFail"))}
}
async function removePhoto(){
  const key=state.open;if(!dbApi||!key)return;
  try{await dbApi.doc("photos/"+key).delete();delete PHOTOS[key];refresh();toast(t("photoRemoved"))}
  catch(e){toast(t("removeFail"))}
}
$("photoInput").onchange=e=>{const f=e.target.files[0];e.target.value="";uploadPhoto(f)};
(async()=>{
  if(!window.claude||typeof window.claude.use!=="function")return;
  try{
    const [db,assets]=await Promise.all([window.claude.use("db"),window.claude.use("assets")]);
    dbApi=db;assetsApi=assets;
    if(db){db.collection("photos").onSnapshot(s=>{
      const next={};s.docs.forEach(d=>{const v=d.data();if(v&&typeof v.asset==="string")next[d.id]=v.asset});
      PHOTOS=next;refresh();
    },()=>{})}
    if(state.open)renderSheet();
  }catch(e){}
})();

/* ---------- page size ---------- */
const SIZES=[{z:.85,n:"Küçük"},{z:1,n:"Normal"},{z:1.15,n:"Büyük"},{z:1.3,n:"Çok büyük"}];
let sizeIdx=store.get("bm-size",null);
if(sizeIdx===null||!SIZES[sizeIdx])sizeIdx=window.innerWidth>=1700?2:1;
function applySize(){document.body.style.zoom=SIZES[sizeIdx].z}
$("sizeBtn").onclick=()=>{sizeIdx=(sizeIdx+1)%SIZES.length;store.set("bm-size",sizeIdx);applySize();toast(t("sizeToast",t("sizes")[sizeIdx]))};
applySize();
/* ---------- Giriş sistemi ---------- */
const GT={
 tr:{kicker:"Dünya Mutfağı",title:"Mutfağa hoş geldin",sub:"Profilinle giriş yap; favorilerin, işaretlerin ve malzemelerin sana özel saklansın.",tabIn:"Giriş yap",tabNew:"Yeni profil",name:"Adın",pin:"4 haneli PIN (isteğe bağlı)",pinNeed:"PIN",remember:"Beni hatırla",submitIn:"Giriş yap",submitNew:"Profili oluştur",guest:"Misafir olarak göz at",needAcc:{fav:"Favorilere eklemek için giriş yap ya da kayıt ol.",favList:"Favorilerini görmek için giriş yap ya da kayıt ol.",chef:"Şef'le sohbet etmek için giriş yap ya da kayıt ol.",cook:"Pişirme modunu kullanmak için giriş yap ya da kayıt ol.",list:"Alışveriş listesini kopyalamak için giriş yap ya da kayıt ol.",check:"Malzeme işaretlerini kaydetmek için giriş yap ya da kayıt ol.",pantry:"Malzemelerini kaydedip eşleştirmek için giriş yap ya da kayıt ol.",learn:"Şef'e öğrettiklerinin kaydedilmesi için giriş yap ya da kayıt ol."},guestNote:"Hesap açmadan da her şeyi kullanabilirsin; veriler bu cihazda kalır.",
  note:"Profiller yalnızca bu tarayıcıda saklanır. PIN, aynı cihazı kullananlar için basit bir kilittir; gerçek bir şifre güvenliği sağlamaz.",
  errName:"Lütfen adını yaz.",errNo:"Bu isimde bir profil yok. 'Yeni profil' sekmesinden oluşturabilirsin.",errPin:"PIN yanlış, tekrar dene.",errPinFmt:"PIN 4 rakamdan oluşmalı.",errTaken:"Bu isimde bir profil zaten var.",
  hello:n=>`Hoş geldin, ${n}! 👋`,gateBtn:"Giriş ekranı",back:"Siteye dön",bye:"Çıkış yapıldı",logoutQ:n=>`${n} olarak çıkış yapılsın mı?`,userTitle:n=>`${n} · Çıkış yap`,guestName:"Misafir"},
 en:{kicker:"World Kitchen",title:"Welcome to the kitchen",sub:"Sign in with your profile so your favourites, ticks and ingredients are kept just for you.",tabIn:"Sign in",tabNew:"New profile",name:"Your name",pin:"4-digit PIN (optional)",pinNeed:"PIN",remember:"Remember me",submitIn:"Sign in",submitNew:"Create profile",guest:"Browse as guest",needAcc:{fav:"Sign in or sign up to add favourites.",favList:"Sign in or sign up to see your favourites.",chef:"Sign in or sign up to chat with the Chef.",cook:"Sign in or sign up to use cooking mode.",list:"Sign in or sign up to copy the shopping list.",check:"Sign in or sign up to save your ticks.",pantry:"Sign in or sign up to save and match your ingredients.",learn:"Sign in or sign up so the Chef can remember what you teach."},guestNote:"You can use everything without an account; your data stays on this device.",
  note:"Profiles are stored only in this browser. The PIN is a simple lock for people sharing a device; it isn't real password security.",
  errName:"Please enter your name.",errNo:"No profile with this name. Create one in the 'New profile' tab.",errPin:"Wrong PIN, try again.",errPinFmt:"The PIN must be 4 digits.",errTaken:"A profile with this name already exists.",
  hello:n=>`Welcome, ${n}! 👋`,gateBtn:"Sign-in screen",back:"Back to site",bye:"Signed out",logoutQ:n=>`Sign out as ${n}?`,userTitle:n=>`${n} · Sign out`,guestName:"Guest"}
};
const gt=(k,...a)=>{const v=GT[LANG][k];return typeof v==="function"?v(...a):v};
let gateMode="in",gatePicked=null;
function getProfiles(){return store.get("bm-profiles",{})}
async function hashPin(pin,name){
  const txt="bm|"+name.toLowerCase()+"|"+pin;
  try{if(window.crypto&&crypto.subtle){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(txt));return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("")}}catch(e){}
  let h1=5381;for(let i=0;i<txt.length;i++)h1=((h1<<5)+h1+txt.charCodeAt(i))|0;return "d"+(h1>>>0).toString(16);
}
function buildGateBg(){
  const imgs=Object.values(EMBED);if(!imgs.length)return;
  const small=matchMedia("(max-width:700px)").matches,cols=small?3:6,per=small?5:Math.ceil(imgs.length/cols)+2;let html="";
  for(let c=0;c<cols;c++){
    const list=[];for(let i=0;i<per;i++)list.push(imgs[(c*5+i*3)%imgs.length]);
    const tiles=list.map(u=>`<img src="${u}" alt="" loading="lazy">`).join("");
    html+=`<div class="gate-col">${tiles}${tiles}</div>`;
  }
  $("gateCols").innerHTML=html;
}
function renderGate(){
  $("gKicker").textContent=gt("kicker");$("gTitle").textContent=gt("title");$("gSub").textContent=gt("sub");
  $("gTabIn").textContent=gt("tabIn");$("gTabNew").textContent=gt("tabNew");
  $("gTabIn").setAttribute("aria-selected",gateMode==="in");$("gTabNew").setAttribute("aria-selected",gateMode==="new");
  $("gNameLbl").textContent=gt("name");$("gPinLbl").textContent=gt("pin");$("gRememberLbl").textContent=gt("remember");
  $("gSubmit").textContent=gateMode==="in"?gt("submitIn"):gt("submitNew");$("gGuest").textContent=gt("guest");$("gNote").textContent=gt("guestNote")+" "+gt("note");
  $("gateLang").textContent=LANG==="en"?"TR":"EN";$("gateBackLbl").textContent=gt("back");
  const profs=getProfiles(),names=Object.keys(profs);
  $("gProfiles").innerHTML=gateMode==="in"?names.map(n=>`<button type="button" class="g-prof" data-n="${esc(n)}" aria-pressed="${gatePicked===n}"><span class="g-av">${esc(n[0].toLocaleUpperCase("tr"))}</span>${esc(n)}</button>`).join(""):"";
  $("gProfiles").querySelectorAll(".g-prof").forEach(b=>b.onclick=()=>{gatePicked=b.dataset.n;$("gName").value=gatePicked;renderGate();$("gPin").focus()});
}
function gateErr(msg){$("gErr").classList.remove("info");$("gErr").textContent=msg;const c=document.querySelector(".gate-card");c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake")}
function openGate(canBack){openAuth({back:!!canBack})}
function closeGate(){$("gate").classList.remove("open");$("gate").setAttribute("aria-hidden","true");document.body.style.overflow="";$("gateCols").innerHTML=""}
/* Misafirken cihazda biriken favori, liste, menü ve notlar ilk girişte hesaba eklenir */
function misafirTasi(){try{let n=0;BK_KEYS.forEach(k=>{const raw=localStorage.getItem(k);if(raw==null)return;let g=JSON.parse(raw);const h=store.get(k+"@"+PROFILE,null);let y=h;
    if(Array.isArray(g)){if(!g.length){localStorage.removeItem(k);return}const say=x=>x&&typeof x==="object"?JSON.stringify(x.id||x):x;const v=new Set((Array.isArray(h)?h:[]).map(say));
      y=k==="bm-plan"?(Array.isArray(h)&&h.some(d=>d&&d.length)?h:g):[...(Array.isArray(h)?h:[]),...g.filter(x=>!v.has(say(x)))]}
    else if(g&&typeof g==="object")y=k==="bm-stats"?(h||g):Object.assign({},g,h||{});else y=h==null?g:h;
    store.set(k+"@"+PROFILE,y);localStorage.removeItem(k);n++});return n}catch(e){return 0}}
function loadProfileData(){
  if(PROFILE)misafirTasi();
  favs=new Set(store.get(K("bm-favs"),[]));checks=store.get(K("bm-checks"),{});setTimeout(()=>cleanUserData(true),0);
  pantrySel=new Set(store.get(K("bm-pantry"),[]).filter(x=>PANTRY_BY[x]));
  updateFavBadge();refresh();updateUserBtn();
}
function signIn(name,remember){
  PROFILE=name;
  try{if(remember){store.set("bm-session",name);sessionStorage.removeItem("bm-session")}else{store.set("bm-session",null);sessionStorage.setItem("bm-session",JSON.stringify(name))}}catch(e){}
  loadProfileData();closeGate();toast(gt("hello",name));
}
function updateUserBtn(){document.body.classList.toggle("is-guest",!PROFILE);setTimeout(()=>{if(typeof mnavUpdate==="function")mnavUpdate()},0);
  if($("tarifEkleLbl")){$("tarifEkleLbl").textContent=LANG==="en"?"Add recipe":"Tarif ekle";$("tarifEkleBtn").title=LANG==="en"?"Share your recipe":"Tarifini paylaş"}
  if($("gateBtnLbl")){$("gateBtnLbl").textContent=gt("gateBtn");$("gateBtn").title=gt("gateBtn");$("gateBtn").setAttribute("aria-label",gt("gateBtn"))}
  const b=$("userBtn");if(!b)return;const n=PROFILE||gt("guestName");
  b.innerHTML=`<span class="g-av">${esc((PROFILE&&typeof avatarOf==="function"&&avatarOf(PROFILE))||n[0].toLocaleUpperCase("tr"))}</span>`;b.title=n;b.setAttribute("aria-label",n);
}
function gateInfo(msg){const e=$("gErr");e.textContent=msg;e.classList.add("info")}
$("gForm").onsubmit=async e=>{
  e.preventDefault();$("gErr").textContent="";$("gErr").classList.remove("info");
  try{await gateSubmit()}catch(err){console.error(err);gateErr((LANG==="en"?"Something went wrong: ":"Bir sorun oluştu: ")+(err&&err.message||err))}
};
async function gateSubmit(){
  const name=$("gName").value.trim().replace(/\s+/g," "),pin=$("gPin").value.trim();
  if(!name){gateErr(gt("errName"));return}
  if(pin&&!/^\d{4}$/.test(pin)){gateErr(gt("errPinFmt"));return}
  const profs=getProfiles(),found=Object.keys(profs).find(n=>n.toLocaleLowerCase("tr")===name.toLocaleLowerCase("tr"));
  // Giriş sekmesinde olmayan bir ad yazıldıysa: hata verme, profili oluştur
  if(gateMode==="in"&&!found){gateMode="new"}
  // Yeni profil sekmesinde var olan bir ad yazıldıysa: hata verme, o profile giriş yap
  if(gateMode==="new"&&found){
    const p=profs[found];
    if(!p.pin||(pin&&p.pin===await hashPin(pin,found))){signIn(found,$("gRemember").checked);return}
    gateMode="in";gatePicked=found;renderGate();$("gName").value=found;$("gPin").value="";
    gateInfo(LANG==="en"?`"${found}" already exists. Enter its 4-digit PIN to sign in, or pick another name in "New profile".`:`"${found}" adında bir profil zaten var. Giriş için PIN'ini yaz ya da "Yeni profil" sekmesinden başka bir ad seç.`);
    $("gPin").focus();return;
  }
  if(gateMode==="in"){
    const p=profs[found];if(p.pin&&p.pin!==await hashPin(pin,found)){gateErr(gt("errPin"));$("gPin").value="";return}
    signIn(found,$("gRemember").checked);
  }else{
    if(found){gateErr(gt("errTaken"));return}
    const first=!Object.keys(profs).length;
    // E-postayla açılmış eski bir hesap aynı ada sahipse verilerini bu profile taşı
    const accs=store.get("bm-accounts",{}),low=s=>String(s||"").toLocaleLowerCase("tr");
    const oldEmail=Object.keys(accs).find(em=>low(accs[em].name)===low(name)||low(accs[em].name).split(" ")[0]===low(name));
    if(oldEmail)["bm-favs","bm-checks","bm-pantry","bm-chef","bm-chef-prefs","bm-chef-learn"].forEach(k=>{const v=store.get(k+"@"+oldEmail,null);if(v!==null)store.set(k+"@"+name,v)});
    profs[name]={pin:pin?await hashPin(pin,name):null,created:Date.now()};store.set("bm-profiles",profs);
    if(first){["bm-favs","bm-checks","bm-pantry"].forEach(k=>{const v=store.get(k,null);if(v!==null&&store.get(k+"@"+name,null)===null)store.set(k+"@"+name,v)})}
    signIn(name,$("gRemember").checked);
  }
}
/* Misafir bir şey kaydetmeye çalışınca giriş/profil oluşturma ister */
/* =====================================================================
   YENİ GİRİŞ SİSTEMİ (kullanıcı adı + şifre)
   - Şifreler PBKDF2-SHA256 (100.000 tur, rastgele tuz) ile özetlenir; düz şifre hiçbir yerde saklanmaz.
   - 5 hatalı denemede hesap 30 saniye kilitlenir.
   - Güvenlik sorusu ve şifre kuralı yok; şifre boş olmasın yeter.
   - Hesaplar bu cihazda saklanır (bm-auth-users).
   ===================================================================== */
const AU_T={
 tr:{loginT:"Tekrar hoş geldin",loginS:"Hesabına giriş yap, tariflerin ve favorilerin seni beklesin.",regT:"Hesap oluştur",regS:"Birkaç saniyede kaydol; favorilerin, notların ve Şef'in sana özel olsun.",
  forgotT:"Şifreni sıfırla",forgotS:"Kullanıcı adını yaz, güvenlik sorunu cevapla ve yeni şifreni belirle.",tabLogin:"Giriş yap",tabReg:"Kayıt ol",
  user:"Kullanıcı adı",pass:"Şifre",pass2:"Şifre (tekrar)",remember:"Beni hatırla",forgot:"Şifremi unuttum",loginBtn:"Giriş yap",regBtn:"Hesabımı oluştur",
  q:"Güvenlik sorusu",a:"Cevabın",av:"Bir simge seç",userHint:"3–20 karakter: harf, rakam, boşluk, _ veya .",
  fNext:"Devam et",fReset:"Şifremi değiştir",fBack:"← Girişe dön",newPass:"Yeni şifre",or:"veya",guest:"Misafir olarak göz at",back:"Siteye dön",
  foot:"Kullanıcı adıyla açılan hesap bu cihazda saklanır; e-postayla açılan hesap her cihazda çalışır. Hesap açmadan da her şeyi kullanabilirsin; hesap, verilerini saklamak ve tarif paylaşmak içindir.",
  pitchH:"Bugün <em>ne pişiriyoruz?</em>",card:"MUTFAK KARTI",pitch:[["❤️","Favorilerini ve notlarını kaydet"],["👨‍🍳","Şef ile sohbet et, tarif önerisi al"],["🏅","Pişirdikçe rozet ve seviye kazan"]],
  qs:["İlk evcil hayvanının adı?","En sevdiğin yemek?","Doğduğun şehir?","İlkokul öğretmeninin adı?","En sevdiğin renk?"],
  str:["Çok zayıf","Zayıf","Orta","Güçlü","Çok güçlü"],
  e:{user:"Kullanıcı adı 3–20 karakter olmalı (harf, rakam, boşluk, _ .).",pass:"Bir şifre yaz.",pass2:"Şifreler aynı değil.",a:"Güvenlik sorusunun cevabını yaz.",
   taken:"Bu kullanıcı adı alınmış. Başka bir ad dene ya da giriş yap.",nouser:"Bu kullanıcı adıyla bir hesap yok. 'Kayıt ol' sekmesinden oluşturabilirsin.",
   wrong:n=>`Şifre yanlış. ${n} deneme hakkın kaldı.`,locked:s=>`Çok fazla hatalı deneme. ${s} saniye sonra tekrar dene.`,badA:"Cevap yanlış.",empty:"Kullanıcı adı ve şifreni yaz.",other:"Bir sorun oluştu: "},
  ok:{reg:n=>`Hesabın oluşturuldu. Hoş geldin, ${n}! 🎉`,login:n=>`Hoş geldin, ${n}! 👋`,reset:"Şifren değiştirildi. Şimdi yeni şifrenle giriş yapabilirsin."},
  tg:"Şifreyi göster"},
 en:{loginT:"Welcome back",loginS:"Sign in to pick up your recipes and favourites.",regT:"Create an account",regS:"Sign up in seconds — your favourites, notes and Chef, just for you.",
  forgotT:"Reset your password",forgotS:"Enter your username, answer your security question and choose a new password.",tabLogin:"Sign in",tabReg:"Sign up",
  user:"Username",pass:"Password",pass2:"Password (again)",remember:"Remember me",forgot:"Forgot password",loginBtn:"Sign in",regBtn:"Create my account",
  q:"Security question",a:"Your answer",av:"Pick an icon",userHint:"3–20 characters: letters, digits, space, _ or .",
  fNext:"Continue",fReset:"Change my password",fBack:"← Back to sign in",newPass:"New password",or:"or",guest:"Browse as a guest",back:"Back to site",
  foot:"A username account stays on this device; an e-mail account works on every device. You can use everything without an account; an account keeps your data and lets you share recipes.",
  pitchH:"What are we <em>cooking today?</em>",card:"KITCHEN CARD",pitch:[["❤️","Save your favourites and notes"],["👨‍🍳","Chat with the Chef for ideas"],["🏅","Earn badges as you cook"]],
  qs:["Your first pet's name?","Your favourite dish?","The city you were born in?","Your first teacher's name?","Your favourite colour?"],
  str:["Very weak","Weak","Fair","Strong","Very strong"],
  e:{user:"Username must be 3–20 characters (letters, digits, space, _ .).",pass:"Enter a password.",pass2:"Passwords don't match.",a:"Answer the security question.",
   taken:"That username is taken. Try another or sign in.",nouser:"No account with this username. Create one in 'Sign up'.",
   wrong:n=>`Wrong password. ${n} attempts left.`,locked:s=>`Too many wrong attempts. Try again in ${s} seconds.`,badA:"Wrong answer.",empty:"Enter your username and password.",other:"Something went wrong: "},
  ok:{reg:n=>`Account created. Welcome, ${n}! 🎉`,login:n=>`Welcome, ${n}! 👋`,reset:"Password changed. You can now sign in with it."},
  tg:"Show password"}};
const aut=()=>AU_T[LANG]||AU_T.tr;
const AU_AV=["🍲","🍕","🍣","🌮","🥘","🍜","🧁","🥗","🍝","🥟","🍛","☕"];
let auView="login",auBack=false,auAv=AU_AV[0],auSlideT=null,auForgotUser=null;
const auKey=n=>String(n||"").trim().replace(/\s+/g," ").toLocaleLowerCase("tr");
function auUsers(){return store.get("bm-auth-users",{})}
function auSave(u){store.set("bm-auth-users",u)}
function auFind(name){const u=auUsers();return u[auKey(name)]||null}
function auHex(buf){return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
function auSalt(){const a=new Uint8Array(16);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<16;i++)a[i]=Math.random()*256|0}return auHex(a)}
async function auHash(secret,salt){
  try{if(crypto&&crypto.subtle){
    const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),"PBKDF2",false,["deriveBits"]);
    const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:new TextEncoder().encode(salt),iterations:100000,hash:"SHA-256"},k,256);
    return "p2$"+auHex(bits);
  }}catch(e){}
  // yedek (crypto.subtle olmayan ortamlar): tuzlu, çok turlu basit özet
  let h1=0x811c9dc5,h2=5381,s=salt+"|"+secret;
  for(let r=0;r<20000;r++){for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=((h2<<5)+h2+c)|0}s=(h1>>>0).toString(16)+(h2>>>0).toString(16)}
  return "fb$"+s;
}
const auNameOk=n=>/^[\p{L}\p{N}_. ]{3,20}$/u.test(n);
function auStrength(p){let s=0;if(p.length>=6)s++;if(p.length>=10)s++;if(/[a-zğüşöçı]/.test(p)&&/[A-ZĞÜŞÖÇİ]/.test(p))s++;if(/\d/.test(p))s++;if(/[^\p{L}\p{N}]/u.test(p))s++;return Math.min(4,Math.max(0,s-(p.length<6?1:0)))}
function auMsg(t,kind){const m=$("auMsg");
  document.querySelectorAll(".au-fmsg").forEach(x=>{x.textContent="";x.className="au-fmsg"});
  /* bilgi mesajı üstte, hata mesajı düğmenin yanında: aynı yazı iki kez görünmesin */
  const f=document.querySelector(".au-form:not([hidden]) .au-fmsg");
  if(f&&t&&!kind){f.textContent=t;f.className="au-fmsg";m.textContent="";m.className="au-msg";return}
  m.textContent=t||"";m.className="au-msg"+(kind?" "+kind:"")}
function auShake(){const b=document.querySelector(".au-body");b.classList.remove("au-shake");void b.offsetWidth;b.classList.add("au-shake")}
function auErr(t,inp){auMsg(t);auShake();if(inp){inp.classList.add("bad");inp.focus({preventScroll:true});inp.scrollIntoView({block:"center",behavior:"smooth"})}else{const f=document.querySelector(".au-form:not([hidden]) .au-fmsg");if(f)f.scrollIntoView({block:"center",behavior:"smooth"})}}

function auStatic(){
  const T=aut();
  {const b=$("auBrandT");b.textContent=LANG==="en"?"World Kitchen":"Dünya Mutfağı";b.parentNode.lang=LANG}$("auPitchH").innerHTML=T.pitchH;$("auCardNo").textContent=T.card;$("auPitchL").innerHTML=T.pitch.map(([i,t])=>`<li><b>${i}</b>${esc(t)}</li>`).join("");
  $("auTabLogin").textContent=T.tabLogin;$("auTabReg").textContent=T.tabReg;
  $("lUserL").textContent=T.user;$("lPassL").textContent=T.pass;$("lRememberL").textContent=T.remember;$("auForgotBtn").textContent=T.forgot;$("lSubmit").textContent=T.loginBtn;
  $("rUserL").textContent=T.user;$("rUserH").textContent=T.userHint;$("rPassL").textContent=T.pass;$("rPass2L").textContent=T.pass2;$("rAvL").textContent=T.av;$("rSubmit").textContent=T.regBtn;

  $("fUserL").textContent=T.user;$("fAL").textContent=T.a;$("fPassL").textContent=T.newPass;$("fBack").textContent=T.fBack;
  $("fSubmit").textContent=auForgotUser?T.fReset:T.fNext;
  $("auOr").textContent=T.or;$("auGuest").textContent=T.guest;$("auGoogleL").textContent=LANG==="en"?"Continue with Google":"Google ile giriş yap";$("auMailL").textContent=LANG==="en"?"Continue with e-mail":"E-postayla giriş yap";if(typeof sbStatic==="function")sbStatic();$("auFoot").textContent=T.foot;$("auBackLbl").textContent=T.back;
  $("auLang").textContent=LANG==="en"?"TR":"EN";
  document.querySelectorAll(".au-eye").forEach(b=>{b.setAttribute("aria-label",T.tg);b.title=T.tg});
  $("rAvs").innerHTML=AU_AV.map(a=>`<button type="button" data-av="${a}" aria-pressed="${a===auAv}">${a}</button>`).join("");
  $("rAvs").querySelectorAll("button").forEach(b=>b.onclick=()=>{auAv=b.dataset.av;$("rAvs").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  auSetView(auView,true);
}
function auSetView(v,keepMsg){
  auView=v;const T=aut();
  $("auTitle").textContent=v==="register"?T.regT:v==="forgot"?T.forgotT:T.loginT;
  $("auSub").textContent=v==="register"?T.regS:v==="forgot"?T.forgotS:T.loginS;
  $("auLogin").hidden=v!=="login";$("auReg").hidden=v!=="register";$("auForgot").hidden=v!=="forgot";$("auEmail").hidden=v!=="email";
  $("auSeg").classList.toggle("reg",v==="register");$("auSeg").classList.toggle("hide",v==="forgot"||v==="email");
  $("auMailBtn").hidden=v==="email";if(v==="email"&&typeof sbStatic==="function")sbStatic();
  $("auTabLogin").setAttribute("aria-selected",v==="login");$("auTabReg").setAttribute("aria-selected",v==="register");auPill();
  if(!keepMsg)auMsg("");
  document.querySelectorAll(".au-f input").forEach(i=>i.classList.remove("bad","good"));
  if(v==="login")auRenderUsers();
  if(v==="forgot"&&!keepMsg){auForgotUser=null;$("fQ").hidden=true;$("fAW").hidden=true;$("fPW").hidden=true;$("fUser").disabled=false;$("fA").value="";$("fPass").value="";$("fSubmit").textContent=T.fNext}
  setTimeout(()=>{const f=v==="email"?(eMode==="newpass"?$("ePass"):$("eMail").value?$("ePass"):$("eMail")):v==="register"?$("rUser"):v==="forgot"?(auForgotUser?$("fA"):$("fUser")):($("lUser").value?$("lPass"):$("lUser"));if(f&&!$("auth").hidden)f.focus({preventScroll:true})},40);
}
function auPill(){const t=auView==="register"?$("auTabReg"):$("auTabLogin"),pl=document.querySelector(".au-seg-pill");if(!pl||!t)return;requestAnimationFrame(()=>{pl.style.left=t.offsetLeft+"px";pl.style.width=t.offsetWidth+"px"})}
function auRenderUsers(){
  const u=Object.values(auUsers()).sort((a,b)=>(b.last||0)-(a.last||0)).slice(0,4);
  $("auUsers").innerHTML=u.map(x=>`<button type="button" data-n="${esc(x.name)}" aria-pressed="${auKey($("lUser").value)===auKey(x.name)}"><span>${esc(x.av||x.name[0].toLocaleUpperCase("tr"))}</span>${esc(x.name)}</button>`).join("");
  $("auUsers").querySelectorAll("button").forEach(b=>b.onclick=()=>{
    const r=auFind(b.dataset.n);
    if(r&&r.cloud){if(r.prov==="google"){$("auGoogle").click();return}eMode="login";$("eMail").value=r.email||"";auSetView("email");return}
    $("lUser").value=b.dataset.n;auRenderUsers();$("lPass").focus()});
}
function auSlides(){
  const imgs=Object.values(EMBED);if(!imgs.length)return;
  const pick=[];for(let i=0;i<Math.min(14,imgs.length);i++)pick.push(imgs[(i*7)%imgs.length]);
  const row=pick.map(s=>`<img src="${s}" alt="" loading="lazy">`).join("");
  // yana kayan şerit kaldırıldı; sadece arka plandaki sütunlar akıyor
  // arka planda yukarı/aşağı akan yemek sütunları
  const small=matchMedia("(max-width:700px)").matches,cols=small?3:7,per=small?5:Math.ceil(imgs.length/cols)+3;let html="";
  for(let c=0;c<cols;c++){const list=[];for(let i=0;i<per;i++)list.push(imgs[(c*5+i*3)%imgs.length]);
    const tiles=list.map(u=>`<img src="${u}" alt="" loading="lazy">`).join("");html+=`<div class="au-bgcol">${tiles}${tiles}</div>`}
  $("auBgCols").innerHTML=html;
  /* kenarda eriyen kayan fotoğraf arka planı (WebGL); olmazsa yukarıdaki sütunlar kalır */
  try{if(window.KayanArka&&KayanArka.start(document.querySelector("#auth .au-bg"),imgs))$("auth").classList.add("au-gl")}catch(e){}
}
function openAuth(opts={}){
  auBack=!!opts.back;$("auBack").hidden=!auBack;
  $("lPass").value="";$("rPass").value="";$("rPass2").value="";$("rUser").value="";
  if(!$("lUser").value){const last=Object.values(auUsers()).filter(x=>!x.cloud).sort((a,b)=>(b.last||0)-(a.last||0))[0];if(last)$("lUser").value=last.name}
  auView=opts.view||(Object.keys(auUsers()).length?"login":"register");
  auStatic();auMsg(opts.msg||"",opts.msg?"info":"");auSlides();
  $("auth").hidden=false;document.body.style.overflow="hidden";auPill();document.querySelector(".au-shell").scrollTop=0;
}
function closeAuth(){$("auth").hidden=true;document.body.style.overflow="";$("auSlides").innerHTML="";$("auBgCols").innerHTML="";if(window.KayanArka)KayanArka.stop();$("auth").classList.remove("au-gl")}
function auSignIn(name,remember,toastMsg){
  const users=auUsers(),k=auKey(name);if(users[k]){users[k].last=Date.now();users[k].fails=0;users[k].lock=0;auSave(users)}
  const profs=getProfiles();if(!profs[name]){profs[name]={pin:null,created:Date.now(),av:(users[k]&&users[k].av)||null};store.set("bm-profiles",profs)}
  PROFILE=name;
  try{sessionStorage.removeItem("bm-guest");if(remember){store.set("bm-session",name);sessionStorage.removeItem("bm-session")}else{store.set("bm-session",null);sessionStorage.setItem("bm-session",JSON.stringify(name))}}catch(e){}
  loadProfileData();closeAuth();toast(toastMsg);
}
/* ---------- E-posta (ve Google) ile giriş: Supabase Auth ----------
   Hesaplar Supabase'de tutulur. Favoriler, notlar, işaretli malzemeler ve ayarlar "profil_verisi" tablosunda
   saklanır; aynı e-postayla hangi cihazdan girilirse girilsin aynı veriler gelir. */
const SUPA_URL=APP_CONFIG.supaUrl;
const SUPA_KEY=APP_CONFIG.supaKey; // herkese açık "anon" anahtarı; tabloya erişimi RLS kuralları sınırlar

/* ---- Hata kaydı: sitede oluşan JavaScript hatalarını anonim olarak Supabase'e yazar (oturum başına en çok 5, kişisel veri yok) ---- */
(function(){
  if(location.protocol!=="https:"||/^(localhost|127\.)/.test(location.hostname))return;
  const SURUM="dm-v77";let n=0;const seen=new Set();
  const cut=(s,k)=>String(s==null?"":s).slice(0,k);
  function send(msg,src,line){
    msg=cut(msg,500);if(!msg||/^Script error\.?$/i.test(msg)||/extension:\/\//.test(src||""))return;
    const key=msg+"|"+src+"|"+line;if(n>=5||seen.has(key))return;seen.add(key);n++;
    try{fetch(SUPA_URL+"/rest/v1/hata_kayitlari",{method:"POST",keepalive:true,
      headers:{apikey:SUPA_KEY,Authorization:"Bearer "+SUPA_KEY,"Content-Type":"application/json",Prefer:"return=minimal"},
      body:JSON.stringify({mesaj:msg,kaynak:cut((src||"").replace(location.origin,""),300),satir:Number(line)||null,sayfa:cut(location.pathname,300),tarayici:cut(navigator.userAgent,300),surum:SURUM})}).catch(()=>{})}catch(e){}
  }
  window.dmHata=(m,src)=>send(m,src||"",0);
  addEventListener("error",e=>{if(e&&e.target&&e.target!==window)return;send(e.message,e.filename,e.lineno)});
  addEventListener("unhandledrejection",e=>{const r=e&&e.reason;send("Promise: "+(r&&(r.message||r)),r&&r.stack&&String(r.stack).split("\n")[1],0)});
})();const SUPA_GOOGLE=APP_CONFIG.supaGoogle;    // giriş ekranında "Google ile giriş yap" düğmesi
const SUPA_LS="sb-zaaqcndfftcoavqponua-auth-token";
var sb=null,sbUser=null,sbPushT=null,eMode="login";
async function sbInit(){
  if(sb)return sb;
  const m=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm");
  sb=m.createClient(SUPA_URL,SUPA_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==="PASSWORD_RECOVERY"){sbUser=session&&session.user||sbUser;eMode="newpass";openAuth({view:"email"});return}
    if(ev==="SIGNED_IN"&&session)setTimeout(()=>{if(!sbBusy&&(!sbUser||sbUser.id!==session.user.id))sbFinish(session.user)},0);
    if(ev==="SIGNED_OUT")sbUser=null;
  });
  return sb;
}
var sbBusy=false;
const sbEn=()=>LANG==="en";
const sbRedirect=()=>location.origin+location.pathname;
function sbLinked(name){const u=auFind(name||PROFILE);return !!(u&&u.cloud)}
const sbTsKey=n=>"bm-cloudts:"+n;
function sbCollect(name){const out={},suf="@"+name;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.endsWith(suf))out[k.slice(0,-suf.length)]=localStorage.getItem(k)}}catch(e){}return out}
function sbApply(name,veri){
  const suf="@"+name;
  try{Object.keys(localStorage).filter(k=>k.endsWith(suf)).forEach(k=>localStorage.removeItem(k));
    Object.entries(veri||{}).forEach(([k,v])=>{if(typeof v==="string"&&/^bm-[\w-]+$/.test(k))localStorage.setItem(k+suf,v)})}catch(e){}
}
async function sbPush(name){
  name=name||PROFILE;if(!sb||!sbUser||!name||!sbLinked(name))return;
  const ts=new Date().toISOString();
  const {error}=await sb.from("profil_verisi").upsert({kullanici_id:sbUser.id,profil_adi:name,veri:sbCollect(name),guncelleme:ts});
  if(error)console.warn("Supabase kayıt:",error.message);else try{localStorage.setItem(sbTsKey(name),ts)}catch(e){}
}
function sbSchedule(){if(!sbUser||!sbLinked())return;clearTimeout(sbPushT);sbPushT=setTimeout(()=>sbPush(),1500)}
async function sbPull(){
  if(!sb||!sbUser||!PROFILE)return;
  const {data,error}=await sb.from("profil_verisi").select("veri,guncelleme").eq("kullanici_id",sbUser.id).maybeSingle();
  if(error){console.warn("Supabase okuma:",error.message);return}
  const local=Date.parse(localStorage.getItem(sbTsKey(PROFILE))||"")||0,remote=data?Date.parse(data.guncelleme)||0:0;
  if(data&&remote>local){sbApply(PROFILE,data.veri);try{localStorage.setItem(sbTsKey(PROFILE),data.guncelleme)}catch(e){}loadProfileData()}
  else await sbPush();
}
/* Supabase oturumunu sitedeki profile bağlar: aynı hesap her zaman aynı profile girer */
async function sbFinish(user){
  if(!user)return;sbBusy=true;
  try{
    sbUser=user;const T=aut(),email=String(user.email||"").toLowerCase(),md=user.user_metadata||{};
    const users=auUsers();let rec=Object.values(users).find(x=>x.cloud&&x.uid===user.id);
    if(!rec){
      let base=String(md.ad||md.full_name||md.name||email.split("@")[0]).normalize("NFC").replace(/[^\p{L}\p{N}_. ]+/gu," ").replace(/\s+/g," ").trim().slice(0,20).trim();
      if(base.length<3)base=("Chef "+base).trim();
      let name=base,i=2;while(users[auKey(name)]){name=base.slice(0,17).trim()+" "+i;i++}
      rec={name,cloud:true,prov:(user.app_metadata&&user.app_metadata.provider)||"email",email,uid:user.id,av:auAv,created:Date.now(),fails:0,lock:0};users[auKey(name)]=rec;auSave(users);
    }
    if(PROFILE!==rec.name)auSignIn(rec.name,true,T.ok.login(rec.name));
    if(typeof closeGate==="function")try{closeGate()}catch(e){}
    await sbPull();
    if(/access_token=|type=signup|type=recovery|error_description=/.test(location.hash))history.replaceState(null,"",location.pathname+location.search);
  }catch(e){console.warn(e)}finally{sbBusy=false}
}
function sbSignOut(name){
  if(!sb&&!localStorage.getItem(SUPA_LS))return;
  clearTimeout(sbPushT);
  sbInit().then(async c=>{try{if(name&&sbUser)await sbPush(name)}catch(e){}sbUser=null;return c.auth.signOut()}).catch(()=>{});
}
function sbErrText(err){
  const en=sbEn(),m=String(err&&(err.message||err.error_description)||err||"");
  if(/Invalid login credentials/i.test(m))return en?"Wrong e-mail or password. If you signed up with Google, use “Continue with Google”.":"E-posta ya da şifre yanlış. Google ile kaydolduysan “Google ile giriş yap” düğmesini kullan.";
  if(/Email not confirmed/i.test(m))return en?"You haven’t confirmed your e-mail yet: check your inbox.":"E-postanı henüz doğrulamadın: gelen kutunu kontrol et.";
  if(/already registered|already been registered/i.test(m))return en?"An account with this e-mail already exists: sign in instead.":"Bu e-postayla zaten bir hesap var: giriş yap.";
  if(/rate limit|too many/i.test(m))return en?"Too many attempts. Try again a little later.":"Çok fazla deneme yapıldı. Biraz sonra tekrar dene.";
  if(/not authorized|sending .*email|Error sending/i.test(m))return en?"The e-mail couldn’t be sent (the site’s mail service isn’t set up for this address yet).":"E-posta gönderilemedi (sitenin e-posta servisi bu adres için henüz ayarlanmadı).";
  if(/Password should be|weak/i.test(m))return en?"Password must be at least 6 characters.":"Şifre en az 6 karakter olmalı.";
  if(/provider is not enabled|Unsupported provider/i.test(m))return en?"Google sign-in isn’t switched on yet. Please use e-mail for now.":"Google ile giriş henüz açılmadı. Şimdilik e-postayla giriş yapabilirsin.";
  if(/fetch|network|import|Load failed/i.test(m))return en?"Couldn’t connect. Check your internet connection.":"Bağlanılamadı. İnternet bağlantını kontrol et.";
  return (en?"Something went wrong: ":"Bir sorun oldu: ")+m;
}
function sbStatic(){
  const en=sbEn(),reg=eMode==="register",np=eMode==="newpass";
  $("eNameL").textContent=en?"Your name (shown on the site)":"Adın (sitede görünür)";$("eNameH").textContent=en?"Optional · 3–20 characters":"İsteğe bağlı · 3–20 karakter";
  $("eMailL").textContent=en?"E-mail":"E-posta";$("ePassL").textContent=np?(en?"New password":"Yeni şifre"):(en?"Password":"Şifre");
  $("eNameW").hidden=!reg;$("eMailW").hidden=np;
  $("ePass").autocomplete=reg||np?"new-password":"current-password";
  $("eSubmit").textContent=np?(en?"Save new password":"Yeni şifreyi kaydet"):reg?(en?"Create account":"Hesap oluştur"):(en?"Sign in":"Giriş yap");
  $("eMode").textContent=reg?(en?"Have an account? Sign in":"Hesabın var mı? Giriş yap"):(en?"No account? Sign up":"Hesabın yok mu? Kayıt ol");
  $("eMode").hidden=np;$("eForgot").hidden=reg||np;$("eForgot").textContent=en?"Forgot password":"Şifremi unuttum";
  $("eBack").textContent=en?"← Sign in with a username":"← Kullanıcı adıyla giriş";
  if(auView==="email"){$("auTitle").textContent=np?(en?"Set a new password":"Yeni şifre belirle"):reg?(en?"Sign up with e-mail":"E-postayla kayıt ol"):(en?"Sign in with e-mail":"E-postayla giriş");
    $("auSub").textContent=en?"Your favourites, notes and settings follow you to every device.":"Favorilerin, notların ve ayarların her cihazda seninle gelir."}
}
$("auEmail").onsubmit=async e=>{
  e.preventDefault();const en=sbEn(),T=aut();auMsg("");
  const email=$("eMail").value.trim(),pass=$("ePass").value,name=$("eName").value.trim().replace(/\s+/g," ");
  if(eMode!=="newpass"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){auErr(en?"Enter a valid e-mail address.":"Geçerli bir e-posta adresi yaz.",$("eMail"));return}
  if(pass.length<6){auErr(en?"Password must be at least 6 characters.":"Şifre en az 6 karakter olmalı.",$("ePass"));return}
  if(eMode==="register"&&name&&!auNameOk(name)){auErr(T.e.user,$("eName"));return}
  const btn=$("eSubmit");btn.disabled=true;
  try{
    const c=await sbInit();
    if(eMode==="newpass"){const {error}=await c.auth.updateUser({password:pass});if(error)throw error;eMode="login";$("ePass").value="";auMsg(en?"Password updated.":"Şifren güncellendi.","ok");const {data}=await c.auth.getUser();if(data&&data.user)await sbFinish(data.user);return}
    if(eMode==="register"){
      // kayıt "kayit" Edge Function'ı ile: hesap doğrulama e-postası beklemeden açılır, ardından normal girişle oturum açılır
      const r=await fetch(SUPA_URL+"/functions/v1/kayit",{method:"POST",headers:{"Content-Type":"application/json",apikey:SUPA_KEY,Authorization:"Bearer "+SUPA_KEY},body:JSON.stringify({email,password:pass,ad:name})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok){if(j.error==="google"){auErr(en?"This e-mail is registered with Google: use “Continue with Google” below.":"Bu e-posta Google ile kayıtlı: aşağıdaki “Google ile giriş yap” düğmesini kullan.",$("eMail"));return}if(j.error==="exists"){auErr(sbErrText("already registered"),$("eMail"));return}
        if(j.error==="name"){auErr(T.e.user,$("eName"));return}throw new Error(j.error||("HTTP "+r.status))}
      const {data,error}=await c.auth.signInWithPassword({email,password:pass});if(error)throw error;
      await sbFinish(data.user);return;
    }
    const {data,error}=await c.auth.signInWithPassword({email,password:pass});if(error)throw error;
    await sbFinish(data.user);
  }catch(err){console.warn(err);auErr(sbErrText(err))}
  finally{btn.disabled=false}
};
$("auMailBtn").onclick=()=>{if(eMode==="newpass")eMode="login";auSetView("email")};
$("eMode").onclick=()=>{eMode=eMode==="register"?"login":"register";auMsg("");sbStatic()};
$("eBack").onclick=()=>{eMode="login";auSetView("login")};
$("eForgot").onclick=async()=>{
  const en=sbEn(),email=$("eMail").value.trim();auMsg("");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){auErr(en?"Type your e-mail first.":"Önce e-posta adresini yaz.",$("eMail"));return}
  try{const c=await sbInit();const {error}=await c.auth.resetPasswordForEmail(email,{redirectTo:sbRedirect()});if(error)throw error;
    auMsg(en?"We sent a password reset link to "+email+".":email+" adresine şifre sıfırlama bağlantısı gönderdik.","ok")}catch(err){auErr(sbErrText(err))}
};
$("auGoogle").hidden=!SUPA_GOOGLE;
$("auGoogle").onclick=async()=>{
  try{const c=await sbInit();const {error}=await c.auth.signInWithOAuth({provider:"google",options:{redirectTo:sbRedirect()}});if(error)throw error}
  catch(err){auErr(sbErrText(err))}
};
/* Açılışta: kayıtlı Supabase oturumu varsa ya da e-posta bağlantısından dönüldüyse oturumu bağla ve verileri eşitle */
if(location.protocol!=="file:"&&(localStorage.getItem(SUPA_LS)||/access_token=|type=recovery|error_description=/.test(location.hash)||/[?&]code=/.test(location.search))){
  sbInit().then(c=>c.auth.getSession()).then(({data})=>{
    const ses=data&&data.session;if(!ses)return;
    const rec=Object.values(auUsers()).find(x=>x.cloud&&x.uid===ses.user.id);
    if(rec&&PROFILE===rec.name){sbUser=ses.user;sbPull()}
    else if(!PROFILE||!rec)sbFinish(ses.user);
  }).catch(e=>console.warn(e));
}
// Giriş
$("auLogin").onsubmit=async e=>{
  e.preventDefault();const T=aut();auMsg("");
  try{
    const name=$("lUser").value.trim().replace(/\s+/g," "),pass=$("lPass").value;
    if(!name||!pass){auErr(T.e.empty,!name?$("lUser"):$("lPass"));return}
    const users=auUsers(),k=auKey(name),u=users[k];
    if(!u){auErr(T.e.nouser,$("lUser"));return}
    if(u.cloud&&!u.hash){auErr(LANG==="en"?"This account uses e-mail sign-in: use “Continue with e-mail”.":"Bu hesap e-postayla açıldı: “E-postayla giriş yap” düğmesini kullan.");return}
    if(u.lock&&u.lock>Date.now()){auErr(T.e.locked(Math.ceil((u.lock-Date.now())/1000)));return}
    $("lSubmit").disabled=true;
    const h=await auHash(pass,u.salt);$("lSubmit").disabled=false;
    if(h!==u.hash){
      u.fails=(u.fails||0)+1;
      if(u.fails>=5){u.lock=Date.now()+30000;u.fails=0;auSave(users);auErr(T.e.locked(30),$("lPass"))}
      else{auSave(users);auErr(T.e.wrong(5-u.fails),$("lPass"))}
      $("lPass").value="";return;
    }
    auSignIn(u.name,$("lRemember").checked,T.ok.login(u.name));
  }catch(err){$("lSubmit").disabled=false;console.error(err);auErr(T.e.other+(err&&err.message||err))}
};
// Kayıt
$("auReg").onsubmit=async e=>{
  e.preventDefault();const T=aut();auMsg("");
  try{
    const name=$("rUser").value.trim().replace(/\s+/g," "),p1=$("rPass").value,p2=$("rPass2").value;
    if(!auNameOk(name)){auErr(T.e.user,$("rUser"));return}
    const ex=auFind(name);
    if(ex){if(p1&&(await auHash(p1,ex.salt))===ex.hash){auSignIn(ex.name,true,T.ok.login(ex.name));return}auErr(T.e.taken,$("rUser"));return}
    if(!p1){auErr(T.e.pass,$("rPass"));return}
    if(p1!==p2){auErr(T.e.pass2,$("rPass2"));return}
    $("rSubmit").disabled=true;
    const salt=auSalt();
    const rec={name,salt,hash:await auHash(p1,salt),av:auAv,created:Date.now(),fails:0,lock:0};
    $("rSubmit").disabled=false;
    // aynı adla eski (şifresiz) bir profil varsa verileri ona bağlanır
    const old=Object.keys(getProfiles()).find(n=>auKey(n)===auKey(name));const finalName=old||name;rec.name=finalName;
    const users=auUsers();users[auKey(finalName)]=rec;auSave(users);
    const profs=getProfiles();if(profs[finalName]&&!profs[finalName].av){profs[finalName].av=auAv;store.set("bm-profiles",profs)}
    auSignIn(finalName,true,T.ok.reg(finalName));
  }catch(err){$("rSubmit").disabled=false;console.error(err);auErr(T.e.other+(err&&err.message||err))}
};
// Şifremi unuttum
$("auForgot").onsubmit=async e=>{
  e.preventDefault();const T=aut();auMsg("");
  try{
    if(!auForgotUser){
      const u=auFind($("fUser").value);if(!u){auErr(T.e.nouser,$("fUser"));return}
      auForgotUser=u.name;$("fUser").disabled=true;$("fQ").textContent="🔒 "+T.qs[u.q||0];$("fQ").hidden=false;$("fAW").hidden=false;$("fPW").hidden=false;$("fSubmit").textContent=T.fReset;$("fA").focus();return;
    }
    const users=auUsers(),k=auKey(auForgotUser),u=users[k];if(!u)return;
    if(u.lock&&u.lock>Date.now()){auErr(T.e.locked(Math.ceil((u.lock-Date.now())/1000)));return}
    if(await auHash(auKey($("fA").value),u.aSalt)!==u.aHash){u.fails=(u.fails||0)+1;if(u.fails>=5){u.lock=Date.now()+30000;u.fails=0}auSave(users);auErr(T.e.badA,$("fA"));return}
    const np=$("fPass").value;if(!np){auErr(T.e.pass,$("fPass"));return}
    u.salt=auSalt();u.hash=await auHash(np,u.salt);u.fails=0;u.lock=0;auSave(users);
    const nm=u.name;$("lUser").value=nm;auSetView("login");auMsg(T.ok.reset,"ok");
  }catch(err){console.error(err);auErr(T.e.other+(err&&err.message||err))}
};
// Etkileşimler
$("auTabLogin").onclick=()=>auSetView("login");
$("auTabReg").onclick=()=>auSetView("register");
$("auForgotBtn").onclick=()=>{$("fUser").value=$("lUser").value;auSetView("forgot")};
$("fBack").onclick=()=>auSetView("login");
$("auGuest").onclick=()=>{PROFILE=null;try{sessionStorage.setItem("bm-guest","1");store.set("bm-session",null);sessionStorage.removeItem("bm-session")}catch(e){}loadProfileData();closeAuth()};
$("auBack").onclick=()=>closeAuth();
$("auLang").onclick=()=>{setLang(LANG==="en"?"tr":"en");auStatic()};
document.querySelectorAll(".au-eye").forEach(b=>b.onclick=()=>{const i=$(b.dataset.eye);const show=i.type==="password";i.type=show?"text":"password";b.classList.toggle("on",show);b.textContent=show?"🙈":"👁"});
document.querySelectorAll(".au-pw input").forEach(i=>{const c=i.parentElement.querySelector(".au-caps");if(!c)return;const f=e=>{c.hidden=!(e.getModifierState&&e.getModifierState("CapsLock"))};i.addEventListener("keyup",f);i.addEventListener("keydown",f);i.addEventListener("blur",()=>c.hidden=true)});
document.querySelectorAll(".au-f input").forEach(i=>i.addEventListener("input",()=>i.classList.remove("bad")));
$("lUser").addEventListener("input",auRenderUsers);
$("rUser").addEventListener("input",()=>{const T=aut(),n=$("rUser").value.trim(),h=$("rUserH");
  if(!n){h.textContent=T.userHint;h.className="au-hint";return}
  if(!auNameOk(n)){h.textContent=T.e.user;h.className="au-hint bad";return}
  if(auFind(n)){h.textContent=T.e.taken;h.className="au-hint bad";return}
  h.textContent="✓ "+n;h.className="au-hint good"});
$("rPass").addEventListener("input",()=>{const p=$("rPass").value;
  if($("rPass2").value)$("rPass2").classList.toggle("good",$("rPass2").value===p)});
$("rPass2").addEventListener("input",()=>{$("rPass2").classList.toggle("good",$("rPass2").value&&$("rPass2").value===$("rPass").value)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("auth").hidden&&auBack)closeAuth()});
// Profil adını değiştirince hesabı da taşı
function authRename(oldN,newN){const u=auUsers(),r=u[auKey(oldN)];if(!r)return;delete u[auKey(oldN)];r.name=newN;u[auKey(newN)]=r;auSave(u)}
// Hesabı sil: şifre ile doğrula
async function authVerify(name,pass){const u=auFind(name);if(!u)return true;return (await auHash(pass,u.salt))===u.hash}
function authDelete(name){const u=auUsers();delete u[auKey(name)];auSave(u)}
// Şifre değiştir (profil > ayarlar)
function openPassView(){
  const T=aut();
  $("pinTitle").textContent=LANG==="en"?"🔑 Change password":"🔑 Şifre değiştir";
  $("pinCurLbl").textContent=LANG==="en"?"Current password":"Mevcut şifre";$("pinNewLbl").textContent=LANG==="en"?"New password":"Yeni şifre";
  ["pinCur","pinNew"].forEach(id=>{const i=$(id);i.value="";i.removeAttribute("maxlength");i.removeAttribute("inputmode");i.oninput=null;i.autocomplete=id==="pinCur"?"current-password":"new-password"});
  $("pinCurWrap").hidden=false;$("pinErr").textContent="";$("pinSave").textContent=LANG==="en"?"Save":"Kaydet";$("pinCancel").textContent=gt("pmCancel");
  $("pinSave").onclick=async()=>{
    const users=auUsers(),u=users[auKey(PROFILE)];if(!u)return;
    if((await auHash($("pinCur").value,u.salt))!==u.hash){$("pinErr").textContent=LANG==="en"?"Current password is wrong.":"Mevcut şifre yanlış.";return}
    const np=$("pinNew").value;if(!np){$("pinErr").textContent=T.e.pass;return}
    u.salt=auSalt();u.hash=await auHash(np,u.salt);auSave(users);
    toast(LANG==="en"?"🔑 Password changed":"🔑 Şifren değiştirildi");$("pmPinView").hidden=true;$("pmMain").hidden=false;
  };
  $("pmMain").hidden=true;$("pmPinView").hidden=false;setTimeout(()=>$("pinCur").focus(),30);
}

/* Misafir bir şey kaydetmeye çalışınca hesap ister */
function askAccount(kind){const msg=(GT[LANG].needAcc||{})[kind]||"";openAuth({back:true,msg,view:/^(tarif|yorum)$/.test(kind)?"email":undefined})}
$("gateBtn").onclick=()=>openGate(true);
$("tarifEkleBtn").onclick=()=>{if(window.Topluluk)Topluluk.tarifFormu();else{const b=$("tpBolum");if(b)b.scrollIntoView({behavior:"smooth"})}};
$("gateBack").onclick=()=>closeGate();
$("gTabIn").onclick=()=>{gateMode="in";$("gErr").textContent="";renderGate()};
$("gTabNew").onclick=()=>{gateMode="new";gatePicked=null;$("gErr").textContent="";renderGate();$("gName").focus()};
$("gGuest").onclick=()=>{PROFILE=null;try{sessionStorage.setItem("bm-guest","1")}catch(e){}loadProfileData();closeGate()};
$("gateLang").onclick=()=>{setLang(LANG==="en"?"tr":"en");renderGate()};
$("gPin").oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,4)};


/* Kayıtlı verileri temizle: silinmiş/geçersiz tarif, tekrar eden ya da sınır dışı işaretler ve boş kayıtlar sayılmasın */
function cleanUserData(save){
  const clean={};
  for(const [key,arr] of Object.entries(checks||{})){
    const r=RECIPES.find(x=>x.key===key);if(!r||!Array.isArray(arr))continue;
    const n=(r.ing||[]).length,u=[...new Set(arr.map(Number))].filter(i=>Number.isInteger(i)&&i>=0&&i<n);
    if(u.length)clean[key]=u;
  }
  const changed=JSON.stringify(clean)!==JSON.stringify(checks||{});
  checks=clean;
  pantrySel=new Set([...pantrySel].filter(x=>PANTRY_BY[x]));
  favs=new Set([...favs].filter(k=>RECIPES.some(r=>r.key===k)));
  if(save&&PROFILE&&changed)store.set(K("bm-checks"),checks);
}
/* ---------- Profil paneli ve silme ---------- */
Object.assign(GT.tr,{pmSince:d=>`Profil oluşturma: ${d}`,pmGuest:"Misafir olarak geziyorsun",stFav:"Favori",stCheck:"Tariflerde işaretli malzeme",stPantry:"\"Elimde ne var?\" seçimi",
 pmSwitch:"🔑 Profil değiştir",pmLogout:"Çıkış yap",pmDelete:"🗑️ Profili sil",pmWarnTitle:n=>`${n} profili silinsin mi?`,
 pmWarn:"Bu işlem geri alınamaz. Profille birlikte favorilerin, işaretlediğin malzemeler ve \"Elimde ne var?\" seçimlerin de bu tarayıcıdan silinecek.",
 pmPin:"Onaylamak için PIN'ini gir",pmCancel:"Vazgeç",pmYes:"Evet, profili sil",pmDeleted:n=>`${n} profili silindi`,pmBadPin:"PIN yanlış.",pmClose:"Kapat"});
Object.assign(GT.en,{pmSince:d=>`Profile created: ${d}`,pmGuest:"You're browsing as a guest",stFav:"Favourites",stCheck:"Ticked recipe ingredients",stPantry:"\"What's in my kitchen?\" picks",
 pmSwitch:"🔑 Switch profile",pmLogout:"Sign out",pmDelete:"🗑️ Delete profile",pmWarnTitle:n=>`Delete the ${n} profile?`,
 pmWarn:"This can't be undone. Your favourites, ticked ingredients and \"What's in my kitchen?\" picks will also be removed from this browser.",
 pmPin:"Enter your PIN to confirm",pmCancel:"Cancel",pmYes:"Yes, delete profile",pmDeleted:n=>`${n} profile deleted`,pmBadPin:"Wrong PIN.",pmClose:"Close"});
function closeProfile(){$("pm").hidden=true;$("pmScrim").hidden=true;if(typeof mnavUpdate==="function")mnavUpdate()}
function doLogout(){
  sbSignOut(PROFILE);PROFILE=null;try{store.set("bm-session",null);sessionStorage.removeItem("bm-session");sessionStorage.removeItem("bm-guest")}catch(e){}
  closeProfile();toast(gt("bye"));try{sessionStorage.setItem("bm-guest","1")}catch(e){}loadProfileData();
}
$("userBtn").onclick=openProfile;
$("pmClose").onclick=closeProfile;$("pmScrim").onclick=closeProfile;
$("pmSwitch").onclick=()=>{closeProfile();openGate(true)};
$("pmLogout").onclick=doLogout;
$("pmDelete").onclick=()=>{
  const p=getProfiles()[PROFILE];if(!p)return;
  $("pmWarnTitle").textContent=gt("pmWarnTitle",PROFILE);$("pmWarn").textContent=gt("pmWarn");
  const acc=auFind(PROFILE),hasAcc=!!acc&&!(acc.cloud&&!acc.hash);
  $("pmPinLbl").textContent=hasAcc?(LANG==="en"?"Enter your password to confirm":"Onaylamak için şifreni gir"):gt("pmPin");$("pmPinWrap").hidden=!(p.pin||hasAcc);$("pmPin").value="";$("pmErr").textContent="";
  if(hasAcc){const i=$("pmPin");i.removeAttribute("maxlength");i.removeAttribute("inputmode");i.oninput=null}
  $("pmCancel").textContent=gt("pmCancel");$("pmYes").textContent=gt("pmYes");
  $("pmMain").hidden=true;$("pmConfirm").hidden=false;setTimeout(()=>(p.pin?$("pmPin"):$("pmCancel")).focus(),30);
};
/* ================= Gelişmiş profil: istatistik, seviye, rozetler, geçmiş, tercihler ================= */
Object.assign(GT.tr,{ppLevelPts:(p,n,next)=>next?`${p} puan · ${next} seviyesine ${n} puan kaldı`:`${p} puan · en yüksek seviye!`,
 stViewed:"Bakılan tarif",stCooked:"Pişirme modu",stCountries:"Keşfedilen ülke",ppBadges:"Rozetler",ppFavs:"Favorilerim",ppRecent:"Son baktıkların",ppPrefs:"Tercihler",ppData:"Veriler ve güvenlik",
 ppNoFav:"Henüz favorin yok. Tarif kartlarındaki ❤️ ile ekleyebilirsin.",ppNoRecent:"Henüz bir tarife bakmadın.",ppAvatar:"Avatarını seç",
 prefVeg:"🌱 Vejetaryenim (Şef yalnızca etsiz önersin)",prefSpicy:"🌶️ Acı severim",prefRead:"🔊 Şef'in cevaplarını sesli oku",
 dClearChecks:"✓ Tarif işaretlerini temizle",dClearPantry:"🧺 \"Elimde ne var?\" seçimlerini temizle",dClearRecent:"🕘 Geçmişi temizle",dPin:"🔐 PIN ekle / değiştir",
 dConfirm:"Emin misin? Bu işlem geri alınamaz.",dDone:"Temizlendi",
 pinTitle:"PIN ekle / değiştir",pinCur:"Mevcut PIN",pinNew:"Yeni PIN (4 rakam; boş bırakırsan PIN kaldırılır)",pinSave:"Kaydet",pinSaved:"PIN güncellendi",pinRemoved:"PIN kaldırıldı",pinBadFmt:"PIN 4 rakam olmalı.",
 guestCta:"Favorilerin ve listen bu cihazda duruyor. Hesap açarsan kaybolmaz, tarif paylaşabilir ve rozet kazanabilirsin.",guestBtn:"🔑 Giriş yap / Profil oluştur",
 levels:["Çırak 🥄","Kalfa 🍳","Usta 👨‍🍳","Şef 🏅","Dünya Şefi 🌍"],
 badges:{ilk:["👀","İlk Tarif","Bir tarife bak"],kasif:["🔎","Kâşif","20 farklı tarife bak"],fav5:["❤️","Koleksiyoncu","5 favori ekle"],gezgin:["🧭","Gezgin","5 ülkenin tarifine bak"],
  dunya:["🌍","Dünya Turu","10 ülkenin hepsini keşfet"],ocak:["🔥","Ocak Başında","Pişirme modunu 3 kez kullan"],hikaye:["📜","Hikâye Avcısı","5 yemeğin hikâyesini oku"],tatli:["🍯","Tatlı Sever","3 tatlı tarifine bak"]}});
Object.assign(GT.en,{ppLevelPts:(p,n,next)=>next?`${p} points · ${n} to ${next}`:`${p} points · top level!`,
 stViewed:"Recipes viewed",stCooked:"Cooking mode",stCountries:"Cuisines explored",ppBadges:"Badges",ppFavs:"My favourites",ppRecent:"Recently viewed",ppPrefs:"Preferences",ppData:"Data & security",
 ppNoFav:"No favourites yet. Add some with the ❤️ on recipe cards.",ppNoRecent:"You haven't viewed a recipe yet.",ppAvatar:"Choose your avatar",
 prefVeg:"🌱 I'm vegetarian (Chef suggests meat-free only)",prefSpicy:"🌶️ I love spicy food",prefRead:"🔊 Read the Chef's replies aloud",
 dClearChecks:"✓ Clear recipe ticks",dClearPantry:"🧺 Clear \"What's in my kitchen?\" picks",dClearRecent:"🕘 Clear history",dPin:"🔐 Add / change PIN",
 dConfirm:"Are you sure? This can't be undone.",dDone:"Cleared",
 pinTitle:"Add / change PIN",pinCur:"Current PIN",pinNew:"New PIN (4 digits; leave empty to remove)",pinSave:"Save",pinSaved:"PIN updated",pinRemoved:"PIN removed",pinBadFmt:"The PIN must be 4 digits.",
 guestCta:"Your favourites and list live on this device. With an account they stay safe, and you can share recipes and earn badges.",guestBtn:"🔑 Sign in / Create profile",
 levels:["Apprentice 🥄","Cook 🍳","Master 👨‍🍳","Chef 🏅","World Chef 🌍"],
 badges:{ilk:["👀","First Recipe","View a recipe"],kasif:["🔎","Explorer","View 20 different recipes"],fav5:["❤️","Collector","Add 5 favourites"],gezgin:["🧭","Traveller","View recipes from 5 countries"],
  dunya:["🌍","World Tour","Explore all 10 countries"],ocak:["🔥","At the Stove","Use cooking mode 3 times"],hikaye:["📜","Story Hunter","Read 5 dish stories"],tatli:["🍯","Sweet Tooth","View 3 dessert recipes"]}});
const AVATARS=["👨‍🍳","👩‍🍳","🍲","🍕","🍣","🌮","🥘","🍜","🧁","🥗","🍔","🥐","🍩","🌶️","🧄","🍋"];
const DESSERT_KEYS=["tr-2","tr-7","tr-12","it-1","fr-0",...RECIPES.filter(r=>r.course==="Dessert").map(r=>r.key)];
const getStats=()=>PROFILE?store.get(K("bm-stats"),{v:{},c:{},s:0,last:[]}):{v:{},c:{},s:0,last:[]};
const putStats=s=>{if(PROFILE)store.set(K("bm-stats"),s)};
function trackView(key){if(!PROFILE)return;const s=getStats();s.ev=[...(s.ev||[]),{t:Date.now(),a:"v",k:key}].slice(-300);s.v[key]=(s.v[key]||0)+1;s.last=[key,...(s.last||[]).filter(k=>k!==key)].slice(0,8);putStats(s)}
function trackCook(key){if(!PROFILE||!key)return;const s=getStats();s.ev=[...(s.ev||[]),{t:Date.now(),a:"c",k:key}].slice(-300);s.c[key]=(s.c[key]||0)+1;putStats(s)}
function trackStory(){if(!PROFILE)return;const s=getStats();s.s=(s.s||0)+1;putStats(s)}
function avatarOf(name){const p=name&&getProfiles()[name];return p&&p.av?p.av:null}
function profileSummary(){
  const s=getStats(),viewed=Object.keys(s.v||{}).filter(k=>RECIPES.some(r=>r.key===k));
  const countries=new Set(viewed.map(k=>k.split("-")[0]));
  const cooked=Object.values(s.c||{}).reduce((a,b)=>a+b,0),stories=s.s||0,sweets=viewed.filter(k=>DESSERT_KEYS.includes(k)).length;
  const X=profileExtra();const pts=viewed.length*2+cooked*5+favs.size*3+stories*2+countries.size*4+X.doneN*8+X.notesN*2+X.days*2;
  const th=[0,25,70,140,250];let lv=0;th.forEach((t,i)=>{if(pts>=t)lv=i});
  const badges=[["ilk",viewed.length,1],["kasif",viewed.length,20],["fav5",favs.size,5],["gezgin",countries.size,5],["dunya",countries.size,10],["ocak",cooked,3],["hikaye",stories,5],["tatli",sweets,3],["evsefi",X.doneN,5],["notdefteri",X.notesN,3],["sadik",X.days,7]];
  return {s,viewed,countries,cooked,stories,pts,lv,th,badges};
}
const thumb=k=>{const r=RECIPES.find(x=>x.key===k);if(!r)return"";const u=photoUrl(k);
  return `<button class="pp-thumb" data-key="${k}" type="button">${u?`<img src="${u}" alt="" loading="lazy">`:`<span>${r.emoji}</span>`}<em>${esc(L(r,"title"))}</em></button>`};
/* ================= Profil 2.0: sekmeler, aktivite, pişirdiklerim, notlar, düzenleme, yedekleme ================= */
Object.assign(GT.tr,{tabGen:"Genel bakış",tabCol:"Koleksiyonum",tabBadge:"Rozetler",tabSet:"Ayarlar",
 ppAct:"Son 7 günlük aktivite",ppFlags:"Keşfettiğin mutfaklar",ppRec:"Sana özel öneriler",ppRecEmpty:"Birkaç tarife bakınca ya da favori ekleyince sana özel öneriler burada görünecek.",
 ppDone:"Pişirdiklerim",ppNoDone:"Henüz \"✅ Pişirdim\" demedin. Bir tarifi yaptıktan sonra tarif sayfasındaki düğmeye bas.",ppNotes:"Notlarım",ppNoNotes:"Henüz not almadın. Tarif sayfasındaki \"📝 Notum\" alanını kullanabilirsin.",
 stDone:"Pişirilen yemek",ppEdit:"Profili düzenle",edName:"Ad",edBio:"Hakkımda (en fazla 120 karakter)",edCuisine:"En sevdiğim mutfak",edNone:"Seçilmedi",edPin:"Mevcut PIN (ad değişikliği için)",edSave:"Değişiklikleri kaydet",
 edSaved:"Profil güncellendi",edTaken:"Bu ad başka bir profilde kullanılıyor.",edBadPin:"PIN yanlış.",edNameReq:"Ad boş olamaz.",loves:c=>`${c} mutfağını sever`,
 ppBackup:"Yedekleme",bkMake:"💾 Yedek kodu oluştur",bkLoad:"📥 Yedeği geri yükle",bkMakeInfo:"Bu kodu kopyalayıp sakla. Başka bir cihazda ya da indirilen sürümde \"Yedeği geri yükle\" ile verilerini taşıyabilirsin.",
 bkCopy:"Kopyala",bkCopied:"Yedek kodu kopyalandı",bkLoadInfo:"Daha önce oluşturduğun yedek kodunu buraya yapıştır. Bu profildeki veriler yedektekilerle değiştirilir.",bkApply:"Geri yükle",bkBad:"Yedek kodu okunamadı. Kodun tamamını yapıştırdığından emin ol.",bkDone:"Yedek geri yüklendi",
 done:"✅ Pişirdim",doneAgain:n=>`✅ Pişirdim (${n})`,doneToast:r=>`Afiyet olsun! ${r} pişirdiklerine eklendi 🎉`,note:"📝 Notum",notePh:"Bu tarif için notun… (ör. tuzu azalttım, 10 dk fazla pişirdim)",noteSaved:"Not kaydedildi",
 days:["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"],actLegend:"bakılan tarif · pişirilen · favori",timesAgo:(n,d)=>`${n} kez · son: ${d}`});
Object.assign(GT.en,{tabGen:"Overview",tabCol:"My collection",tabBadge:"Badges",tabSet:"Settings",
 ppAct:"Activity in the last 7 days",ppFlags:"Cuisines you've explored",ppRec:"Picked for you",ppRecEmpty:"View a few recipes or add favourites and personal picks will appear here.",
 ppDone:"Dishes I've cooked",ppNoDone:"You haven't marked anything as cooked yet. Tap \"✅ I cooked this\" on a recipe after making it.",ppNotes:"My notes",ppNoNotes:"No notes yet. Use the \"📝 My note\" box on a recipe.",
 stDone:"Dishes cooked",ppEdit:"Edit profile",edName:"Name",edBio:"About me (max 120 characters)",edCuisine:"Favourite cuisine",edNone:"Not selected",edPin:"Current PIN (needed to rename)",edSave:"Save changes",
 edSaved:"Profile updated",edTaken:"That name is used by another profile.",edBadPin:"Wrong PIN.",edNameReq:"Name can't be empty.",loves:c=>`Loves ${c} food`,
 ppBackup:"Backup",bkMake:"💾 Create backup code",bkLoad:"📥 Restore backup",bkMakeInfo:"Copy and keep this code. Use \"Restore backup\" on another device or in the downloaded version to move your data.",
 bkCopy:"Copy",bkCopied:"Backup code copied",bkLoadInfo:"Paste a backup code you created earlier. This profile's data will be replaced by the backup.",bkApply:"Restore",bkBad:"Couldn't read the backup code. Make sure you pasted all of it.",bkDone:"Backup restored",
 done:"✅ I cooked this",doneAgain:n=>`✅ I cooked this (${n})`,doneToast:r=>`Enjoy! ${r} was added to your cooked dishes 🎉`,note:"📝 My note",notePh:"Your note for this recipe… (e.g. used less salt, cooked 10 min longer)",noteSaved:"Note saved",
 days:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],actLegend:"recipes viewed · cooked · favourites",timesAgo:(n,d)=>`${n} times · last: ${d}`});
Object.assign(GT.tr.badges,{evsefi:["🍽️","Ev Şefi","5 kez \"Pişirdim\" de"],notdefteri:["📝","Not Defteri","3 tarife not al"],sadik:["📅","Sadık Aşçı","7 farklı gün siteye uğra"]});
Object.assign(GT.en.badges,{evsefi:["🍽️","Home Chef","Mark 5 dishes as cooked"],notdefteri:["📝","Note Keeper","Write notes on 3 recipes"],sadik:["📅","Regular Cook","Visit on 7 different days"]});

let ppTab="gen";
const fmtDate=t=>new Date(t).toLocaleDateString(LANG==="en"?"en-GB":"tr-TR",{day:"numeric",month:"short"});
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
function logEvent(a,k){if(!PROFILE)return;const s=getStats();s.ev=[...(s.ev||[]),{t:Date.now(),a,k}].slice(-300);putStats(s)}
const getNotes=()=>store.get(K("bm-notes"),{})||{};
const getDone=()=>store.get(K("bm-done"),{})||{};
function markDone(key){
  const d=getDone();d[key]=[...(d[key]||[]),Date.now()].slice(-50);store.set(K("bm-done"),d);logEvent("d",key);
  const r=RECIPES.find(x=>x.key===key);toast(gt("doneToast",L(r,"title")));renderSheet();
}
function profileExtra(){
  const s=getStats(),done=getDone(),notes=getNotes();
  const doneN=Object.values(done).reduce((a,v)=>a+v.length,0),notesN=Object.values(notes).filter(v=>String(v).trim()).length;
  const days=new Set((s.ev||[]).map(e=>dayKey(e.t))).size;
  return {s,done,notes,doneN,notesN,days};
}
function setPpTab(tab){
  ppTab=tab;
  document.querySelectorAll("#pm .pp-tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.ptab===tab));
  document.querySelectorAll("#pm .pp-pane").forEach(p=>p.hidden=p.dataset.pane!==tab||!PROFILE);
}
function renderProfileExtra(){
  if(!PROFILE)return;
  const X=profileExtra(),prof=getProfiles()[PROFILE]||{};
  // sekme adları
  [["gen","tabGen"],["col","tabCol"],["badge","tabBadge"],["set","tabSet"]].forEach(([k,l])=>{const b=document.querySelector(`#pm [data-ptab="${k}"]`);if(b)b.textContent=gt(l)});
  // kimlik: biyografi ve sevdiği mutfak
  const cz=prof.cuisine&&DATA.find(c=>c.id===prof.cuisine);
  $("pmBio").textContent=prof.bio||"";$("pmBio").hidden=!prof.bio;
  $("pmLoves").textContent=cz?cz.flag+" "+gt("loves",CN(cz)):"";$("pmLoves").hidden=!cz;
  // istatistiklere "pişirilen yemek" ekle
  // 7 günlük aktivite
  const now=new Date();now.setHours(0,0,0,0);const cols=[];
  for(let i=6;i>=0;i--){const d=new Date(now.getTime()-i*864e5),k=dayKey(d),ev=(X.s.ev||[]).filter(e=>dayKey(e.t)===k);
    cols.push({lbl:gt("days")[d.getDay()],v:ev.filter(e=>e.a==="v").length,d:ev.filter(e=>e.a==="d"||e.a==="c").length,f:ev.filter(e=>e.a==="f").length,today:i===0})}
  const max=Math.max(1,...cols.map(c=>c.v+c.d+c.f));
  $("pmActH").textContent=gt("ppAct");
  $("pmAct").innerHTML=`<div class="pp-bars">${cols.map(c=>`<div class="pp-bar${c.today?" today":""}" title="${c.v} · ${c.d} · ${c.f}"><div class="pp-stack" style="height:${Math.round((c.v+c.d+c.f)/max*100)}%"><i class="v" style="flex:${c.v}"></i><i class="d" style="flex:${c.d}"></i><i class="f" style="flex:${c.f}"></i></div><small>${c.lbl}</small></div>`).join("")}</div><p class="pp-legend"><i class="v"></i><i class="d"></i><i class="f"></i>${esc(gt("actLegend"))}</p>`;
  // keşfedilen mutfaklar
  const seen=new Set(Object.keys(X.s.v||{}).map(k=>k.split("-")[0]));
  $("pmFlagsH").textContent=gt("ppFlags")+` · ${seen.size}/${DATA.length}`;
  $("pmFlags").innerHTML=DATA.map(c=>`<button type="button" class="pp-flag${seen.has(c.id)?" on":""}" data-c="${c.id}" title="${esc(CN(c))}">${FL(c,"big")}<small>${esc(CN(c))}</small></button>`).join("");
  $("pmFlags").querySelectorAll(".pp-flag").forEach(b=>b.onclick=()=>{closeProfile();const chip=document.querySelector(`.chip[data-id="${b.dataset.c}"]`);if(chip){chip.click();$("count").scrollIntoView({behavior:"smooth"})}});
  // kişisel öneriler
  const base=[...favs,...(X.s.last||[])].filter((k,i,a)=>a.indexOf(k)===i).slice(0,6);
  const rec=base.length?ChefAI.similarTo(base,new Set([...favs,...base]),4):[];
  $("pmRecH").textContent=gt("ppRec");
  $("pmRec").innerHTML=rec.length?rec.map(r=>thumb(r.key)).join(""):`<p class="pp-empty">${esc(gt("ppRecEmpty"))}</p>`;
  // pişirdiklerim
  const doneList=Object.entries(X.done).filter(([k,v])=>v.length&&RECIPES.some(r=>r.key===k)).sort((a,b)=>b[1][b[1].length-1]-a[1][a[1].length-1]);
  $("pmDoneH").textContent=gt("ppDone")+(doneList.length?` (${X.doneN})`:"");
  $("pmDone").innerHTML=doneList.length?doneList.map(([k,v])=>{const r=RECIPES.find(x=>x.key===k),u=photoUrl(k);
    return `<button type="button" class="pp-item" data-key="${k}">${u?`<img src="${u}" alt="">`:`<span>${r.emoji}</span>`}<div><b>${esc(L(r,"title"))}</b><small>${esc(gt("timesAgo",v.length,fmtDate(v[v.length-1])))}</small></div></button>`}).join(""):`<p class="pp-empty">${esc(gt("ppNoDone"))}</p>`;
  // notlarım
  const notes=Object.entries(X.notes).filter(([k,v])=>String(v).trim()&&RECIPES.some(r=>r.key===k));
  $("pmNotesH").textContent=gt("ppNotes")+(notes.length?` (${notes.length})`:"");
  $("pmNotes").innerHTML=notes.length?notes.map(([k,v])=>{const r=RECIPES.find(x=>x.key===k);
    return `<button type="button" class="pp-item note" data-key="${k}"><span>📝</span><div><b>${esc(L(r,"title"))}</b><small>${esc(String(v).slice(0,90))}${String(v).length>90?"…":""}</small></div></button>`}).join(""):`<p class="pp-empty">${esc(gt("ppNoNotes"))}</p>`;
  document.querySelectorAll("#pm .pp-item").forEach(b=>b.onclick=()=>{closeProfile();openSheet(b.dataset.key,"ing")});
  document.querySelectorAll("#pm .pp-thumb").forEach(b=>b.onclick=()=>{closeProfile();openSheet(b.dataset.key,"ing")});
  // profili düzenle
  $("pmEditH").textContent=gt("ppEdit");
  $("pmEdit").innerHTML=`<label class="pm-field"><span>${esc(gt("edName"))}</span><input id="edName" maxlength="24" value="${esc(PROFILE)}"></label>
    <label class="pm-field"><span>${esc(gt("edBio"))}</span><textarea id="edBio" maxlength="120" rows="2">${esc(prof.bio||"")}</textarea></label>
    <label class="pm-field"><span>${esc(gt("edCuisine"))}</span><select id="edCuisine"><option value="">${esc(gt("edNone"))}</option>${DATA.map(c=>`<option value="${c.id}"${prof.cuisine===c.id?" selected":""}>${c.flag} ${esc(CN(c))}</option>`).join("")}</select></label>
    ${prof.pin?`<label class="pm-field" id="edPinWrap" hidden><span>${esc(gt("edPin"))}</span><input id="edPin" type="password" inputmode="numeric" maxlength="4"></label>`:""}
    <p class="pm-err" id="edErr"></p><button class="btn primary pp-save" id="edSave" type="button">${esc(gt("edSave"))}</button>`;
  $("edName").oninput=()=>{const w=$("edPinWrap");if(w)w.hidden=$("edName").value.trim()===PROFILE};
  $("edSave").onclick=saveProfileEdit;
  // yedekleme
  $("pmBackupH").textContent=gt("ppBackup");
  $("pmBackup").innerHTML=`<div class="pp-bkbtns"><button class="btn pp-dbtn" id="bkMake" type="button">${esc(gt("bkMake"))}</button><button class="btn pp-dbtn" id="bkLoad" type="button">${esc(gt("bkLoad"))}</button></div><div id="bkBox" hidden></div>`;
  $("bkMake").onclick=()=>{const code=makeBackup();$("bkBox").hidden=false;
    $("bkBox").innerHTML=`<p class="pp-note">${esc(gt("bkMakeInfo"))}</p><textarea class="pp-code" id="bkCode" readonly rows="4">${esc(code)}</textarea><button class="btn" id="bkCopy" type="button">${esc(gt("bkCopy"))}</button>`;
    $("bkCode").onclick=e=>e.target.select();
    $("bkCopy").onclick=async()=>{const ta=$("bkCode");ta.select();let ok=false;try{await navigator.clipboard.writeText(ta.value);ok=true}catch(e){try{ok=document.execCommand("copy")}catch(e2){}}toast(ok?gt("bkCopied"):"Ctrl + C")}};
  $("bkLoad").onclick=()=>{$("bkBox").hidden=false;
    $("bkBox").innerHTML=`<p class="pp-note">${esc(gt("bkLoadInfo"))}</p><textarea class="pp-code" id="bkIn" rows="4"></textarea><p class="pm-err" id="bkErr"></p><button class="btn primary" id="bkApply" type="button">${esc(gt("bkApply"))}</button>`;
    $("bkApply").onclick=()=>{if(restoreBackup($("bkIn").value)){toast(gt("bkDone"));loadProfileData();renderProfile()}else $("bkErr").textContent=gt("bkBad")}};
  setPpTab(ppTab);
}
const BK_KEYS=["bm-favs","bm-checks","bm-pantry","bm-stats","bm-notes","bm-done","bm-chef","bm-chef-prefs","bm-chef-learn","bm-chef-voice","bm-shop","bm-plan","bm-puanim"];
function makeBackup(){
  const p=getProfiles()[PROFILE]||{},data={v:1,name:PROFILE,meta:{av:p.av||null,bio:p.bio||"",cuisine:p.cuisine||""},d:{}};
  BK_KEYS.forEach(k=>{const v=store.get(k+"@"+PROFILE,null);if(v!==null)data.d[k]=v});
  return "DM1."+btoa(unescape(encodeURIComponent(JSON.stringify(data))));
}
function restoreBackup(code){
  try{
    const raw=String(code||"").trim().replace(/^DM1\./,"");const data=JSON.parse(decodeURIComponent(escape(atob(raw))));
    if(!data||data.v!==1||typeof data.d!=="object")return false;
    BK_KEYS.forEach(k=>{if(k in data.d)store.set(k+"@"+PROFILE,data.d[k])});
    const pr=getProfiles();if(pr[PROFILE]&&data.meta){Object.assign(pr[PROFILE],{av:data.meta.av||pr[PROFILE].av||null,bio:data.meta.bio||"",cuisine:data.meta.cuisine||""});store.set("bm-profiles",pr)}
    return true;
  }catch(e){return false}
}
async function saveProfileEdit(){
  const pr=getProfiles(),p=pr[PROFILE];if(!p)return;
  const nn=$("edName").value.trim().replace(/\s+/g," "),bio=$("edBio").value.trim().slice(0,120),cz=$("edCuisine").value;
  if(!nn){$("edErr").textContent=gt("edNameReq");return}
  if(nn!==PROFILE){
    if(Object.keys(pr).some(n=>n!==PROFILE&&n.toLocaleLowerCase("tr")===nn.toLocaleLowerCase("tr"))){$("edErr").textContent=gt("edTaken");return}
    let newPin=null;
    if(p.pin){const pin=($("edPin")||{}).value||"";if(p.pin!==await hashPin(pin,PROFILE)){$("edErr").textContent=gt("edBadPin");return}newPin=await hashPin(pin,nn)}
    // tüm kişisel verileri yeni ada taşı
    const old=PROFILE;
    try{Object.keys(localStorage).filter(k=>k.endsWith("@"+old)).forEach(k=>{const base=k.slice(0,-(old.length+1));localStorage.setItem(base+"@"+nn,localStorage.getItem(k));localStorage.removeItem(k)})}catch(e){}
    pr[nn]={...p,pin:p.pin?newPin:null};delete pr[old];
    PROFILE=nn;if(typeof authRename==="function")authRename(old,nn);
    try{if(store.get("bm-session",null)===old)store.set("bm-session",nn);if(sessionStorage.getItem("bm-session"))sessionStorage.setItem("bm-session",JSON.stringify(nn))}catch(e){}
  }
  pr[PROFILE].bio=bio;pr[PROFILE].cuisine=cz;store.set("bm-profiles",pr);
  updateUserBtn();renderProfile();toast(gt("edSaved"));
}
// tarif sayfasındaki not alanı
function bindRecipeNote(r){
  const ta=$("recipeNote");if(!ta)return;let tmr=null;
  ta.oninput=()=>{clearTimeout(tmr);tmr=setTimeout(()=>{const n=getNotes();const v=ta.value.trim();if(v)n[r.key]=ta.value;else delete n[r.key];store.set(K("bm-notes"),n);
    const s=$("noteSaved");if(s){s.textContent="✓ "+gt("noteSaved");setTimeout(()=>{if(s)s.textContent=""},1500)}},500)};
}

function renderProfile(){
  setTimeout(()=>{if(window.Topluluk)Topluluk.profil()},0);
  const guest=!PROFILE,p=guest?null:getProfiles()[PROFILE],n=PROFILE||gt("guestName");
  $("pmAv").textContent=(!guest&&avatarOf(PROFILE))||n[0].toLocaleUpperCase("tr");$("pmAv").disabled=guest;$("pmAv").title=guest?"":gt("ppAvatar");
  $("pmName").textContent=n;
  $("pmSince").textContent=p&&p.created?gt("pmSince",new Date(p.created).toLocaleDateString(LANG==="en"?"en-GB":"tr-TR",{day:"numeric",month:"long",year:"numeric"})):gt("pmGuest");
  document.querySelectorAll("#pmMain .pp-member").forEach(e=>e.hidden=guest);document.querySelectorAll("#pm .pp-pane").forEach(p=>{if(guest)p.hidden=true});$("pmGuestBox").hidden=!guest;
  $("pmGuestTxt").textContent=gt("guestCta");$("pmGuestBtn").textContent=gt("guestBtn");
  $("pmSwitch").textContent=gt("pmSwitch");$("pmLogout").textContent=gt("pmLogout");$("pmDelete").textContent=gt("pmDelete");$("pmClose").setAttribute("aria-label",gt("pmClose"));
  if(guest)return;
  cleanUserData(true);
  const S=profileSummary(),L2=gt("levels"),next=S.lv<4?S.th[S.lv+1]:null;
  $("pmLevel").textContent=L2[S.lv];
  $("pmXpFill").style.width=(next?Math.round((S.pts-S.th[S.lv])/(next-S.th[S.lv])*100):100)+"%";
  $("pmXpTxt").textContent=gt("ppLevelPts",S.pts,next?next-S.pts:0,next?L2[S.lv+1]:"");
  const nChecks=Object.values(checks).reduce((a,v)=>a+v.length,0);
  $("pmStats").innerHTML=[[favs.size,"stFav","fav"],[S.viewed.length,"stViewed"],[profileExtra().doneN,"stDone","done"],[S.countries.size+" / "+DATA.length,"stCountries"],[nChecks,"stCheck"],[pantrySel.size,"stPantry","pantry"]]
    .map(([v,k,go])=>`<${go?"button":"div"} class="pm-stat${go?" go":""}"${go?` data-go="${go}" type="button"`:""}><b>${v}</b><small>${gt(k)}</small></${go?"button":"div"}>`).join("");
  $("pmStats").querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{closeProfile();
    if(b.dataset.go==="done"){openProfile();setPpTab("col");return}
    if(b.dataset.go==="fav"){if(!state.onlyFav)$("favToggle").click();$("count").scrollIntoView({behavior:"smooth"})}else $("pantry").scrollIntoView({behavior:"smooth"})});
  $("pmBadgesH").textContent=gt("ppBadges")+` · ${S.badges.filter(b=>b[1]>=b[2]).length}/${S.badges.length}`;
  const B=gt("badges");
  $("pmBadges").innerHTML=S.badges.map(([id,val,need])=>{const [ico,name,desc]=B[id],ok=val>=need;
    return `<div class="pp-badge${ok?" ok":""}" title="${esc(desc)}"><span>${ico}</span><b>${esc(name)}</b><small>${ok?"✓":Math.min(val,need)+"/"+need}</small></div>`}).join("");
  $("pmFavH").textContent=gt("ppFavs")+(favs.size?` (${favs.size})`:"");
  $("pmFavs").innerHTML=favs.size?[...favs].map(thumb).join(""):`<p class="pp-empty">${esc(gt("ppNoFav"))}</p>`;
  $("pmRecentH").textContent=gt("ppRecent");
  const last=(S.s.last||[]).filter(k=>RECIPES.some(r=>r.key===k));
  $("pmRecent").innerHTML=last.length?last.map(thumb).join(""):`<p class="pp-empty">${esc(gt("ppNoRecent"))}</p>`;
  document.querySelectorAll("#pm .pp-thumb").forEach(b=>b.onclick=()=>{closeProfile();openSheet(b.dataset.key,"ing")});
  $("pmPrefH").textContent=gt("ppPrefs");
  const pr=ChefAI.getPrefs();
  $("pmPrefs").innerHTML=[["veg",gt("prefVeg"),!!pr.veg],["spicy",gt("prefSpicy"),pr.spicy===1],["read",gt("prefRead"),!!aiAutoRead]]
    .map(([k,l,on])=>`<label class="pp-switch"><input type="checkbox" data-pref="${k}" ${on?"checked":""}><span class="pp-track"><i></i></span><em>${esc(l)}</em></label>`).join("");
  $("pmPrefs").querySelectorAll("input").forEach(i=>i.onchange=()=>{const k=i.dataset.pref;
    if(k==="veg")ChefAI.setPref("veg",i.checked||undefined);else if(k==="spicy")ChefAI.setPref("spicy",i.checked?1:undefined);
    else{aiAutoRead=i.checked;store.set("bm-ai-autoread",aiAutoRead);if(typeof readStatic==="function")readStatic()}});
  $("pmDataH").textContent=gt("ppData");
  $("pmData").innerHTML=[["checks",gt("dClearChecks")],["pantry",gt("dClearPantry")],["recent",gt("dClearRecent")],["pass",LANG==="en"?"🔑 Change password":"🔑 Şifre değiştir"]]
    .map(([k,l])=>`<button class="btn pp-dbtn" data-act="${k}" type="button">${esc(l)}</button>`).join("");
  $("pmData").querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{const a=b.dataset.act;
    if(a==="pin"){openPinView();return}
    if(a==="pass"){openPassView();return}
    if(!confirm(gt("dConfirm")))return;
    if(a==="checks"){checks={};store.set(K("bm-checks"),checks)}
    else if(a==="pantry"){pantrySel=new Set();store.set(K("bm-pantry"),[]);if(typeof renderPantry==="function")renderPantry()}
    else{const s=getStats();s.last=[];putStats(s)}
    refresh();renderProfile();toast(gt("dDone"))});
  renderProfileExtra();
}
function openProfile(){
  $("pmMain").hidden=false;$("pmConfirm").hidden=true;$("pmPinView").hidden=true;$("pmAvPick").hidden=true;
  renderProfile();$("pm").hidden=false;$("pmScrim").hidden=false;$("pm").scrollTop=0;
}
// Avatar seçimi
$("pmAv").onclick=()=>{if(!PROFILE)return;const box=$("pmAvPick");
  if(!box.hidden){box.hidden=true;return}
  box.innerHTML=`<small>${esc(gt("ppAvatar"))}</small><div>`+AVATARS.map(a=>`<button type="button" data-av="${a}">${a}</button>`).join("")+`<button type="button" data-av="" class="pp-avreset">Aa</button></div>`;
  box.hidden=false;
  box.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{const pr=getProfiles();if(!pr[PROFILE])return;pr[PROFILE].av=b.dataset.av||null;store.set("bm-profiles",pr);box.hidden=true;renderProfile();updateUserBtn()});
};
$("pmGuestBtn").onclick=()=>{closeProfile();openGate(true)};
document.querySelectorAll("#pm .pp-tabs button").forEach(b=>b.onclick=()=>{setPpTab(b.dataset.ptab);$("pm").scrollTop=0});
// PIN ekle / değiştir
function openPinView(){
  const p=getProfiles()[PROFILE];
  $("pinTitle").textContent=gt("pinTitle");$("pinCurLbl").textContent=gt("pinCur");$("pinNewLbl").textContent=gt("pinNew");
  $("pinCurWrap").hidden=!p.pin;$("pinCur").value="";$("pinNew").value="";$("pinErr").textContent="";
  $("pinSave").textContent=gt("pinSave");$("pinCancel").textContent=gt("pmCancel");
  $("pmMain").hidden=true;$("pmPinView").hidden=false;setTimeout(()=>(p.pin?$("pinCur"):$("pinNew")).focus(),30);
}
["pinCur","pinNew"].forEach(id=>$(id).oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,4)});
$("pinCancel").onclick=()=>{$("pmPinView").hidden=true;$("pmMain").hidden=false};
$("pinSave").onclick=async()=>{
  const pr=getProfiles(),p=pr[PROFILE];if(!p)return;
  if(p.pin&&p.pin!==await hashPin($("pinCur").value,PROFILE)){$("pinErr").textContent=gt("pmBadPin");return}
  const nv=$("pinNew").value;if(nv&&!/^\d{4}$/.test(nv)){$("pinErr").textContent=gt("pinBadFmt");return}
  p.pin=nv?await hashPin(nv,PROFILE):null;store.set("bm-profiles",pr);
  toast(nv?gt("pinSaved"):gt("pinRemoved"));$("pmPinView").hidden=true;$("pmMain").hidden=false;
};

$("pmCancel").onclick=()=>{$("pmMain").hidden=false;$("pmConfirm").hidden=true};
$("pmPin").oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,4)};
$("pmYes").onclick=async()=>{
  const name=PROFILE,profs=getProfiles(),p=profs[name];if(!p)return;
  const ac=auFind(name);
  if(ac&&ac.cloud&&!ac.hash){authDelete(name);if(sbUser){try{await sb.from("profil_verisi").delete().eq("kullanici_id",sbUser.id)}catch(e){}}sbSignOut()}
  else if(ac){if(!(await authVerify(name,$("pmPin").value))){$("pmErr").textContent=LANG==="en"?"Wrong password.":"Şifre yanlış.";$("pmPin").value="";return}authDelete(name)}
  else if(p.pin&&p.pin!==await hashPin($("pmPin").value.trim(),name)){$("pmErr").textContent=gt("pmBadPin");$("pmPin").value="";return}
  delete profs[name];store.set("bm-profiles",profs);
  try{Object.keys(localStorage).filter(k=>k.endsWith("@"+name)).forEach(k=>localStorage.removeItem(k))}catch(e){}
  PROFILE=null;try{store.set("bm-session",null);sessionStorage.removeItem("bm-session");sessionStorage.removeItem("bm-guest")}catch(e){}
  favs=new Set();checks={};pantrySel=new Set();updateFavBadge();refresh();updateUserBtn();
  closeProfile();toast(gt("pmDeleted",name));try{sessionStorage.setItem("bm-guest","1")}catch(e){}loadProfileData();
};
/* ---------- Yapay zekâ mutfak asistanı (Claude) ---------- */
const AIT={
 tr:{fab:"Şef",title:"Şef",sub:"Kendi yapay zekâmız · çevrimdışı",ph:"Şef'e bir şey sor…",send:"Gönder",stop:"Durdur",clear:"Sohbeti temizle",close:"Kapat",
  foot:"Kendi yapay zekâ motorumuzla çalışır · internetsiz",thinking:"Şef düşünüyor",ctx:t=>`📖 Şu an açık tarif: ${t}`,ask:"👨‍🍳 Şef'e sor",
  hello:"Merhaba! Ben <b>Şef</b>, sitenin kendi yapay zekâsıyım. 👨‍🍳<br>Sana <b>yemek önerebilir</b>, tarifleri <b>okuyup sorularını yanıtlayabilir</b>, yemeğine <b>ekstra ne ekleyebileceğini</b> düşünüp önerebilir, <b>kişi sayısına göre ayarlayabilir</b> ve eksik malzemeye <b>alternatif</b> bulabilirim.<br>🎙️ <b>Sesli sohbet</b> düğmesiyle benimle konuşarak da sohbet edebilirsin; ellerin hamurdayken çok işe yarar!",
  sugGeneral:["Tavuk ve pirinçle ne yapabilirim?","30 dakikada hazır bir yemek öner","Pilava ne gider?","Yemeğin tadı düz geliyor, ne yapayım?","Neler yapabilirsin?"],
  sugRecipe:["Buna ekstra ne ekleyebilirim?","Bu tarifi 2 kişilik yap","Vejetaryen mi?","Eksik malzemeye alternatif öner","Buna benzer tarifler"],
  err:{rate_limited:"Şu an çok fazla istek var. Biraz bekleyip tekrar dene.",session_expired:"Oturumun sona ermiş; Claude'a yeniden giriş yap.",refused:"Bu soruya yanıt veremiyorum. Farklı bir şekilde sormayı dene.",empty_completion:"Bir yanıt oluşturulamadı. Soruyu biraz sadeleştirip tekrar dene.",prompt_too_large:"Sohbet çok uzadı. Sohbeti temizleyip yeniden dene.",upstream_error:"Bağlantıda bir sorun oldu. Tekrar dene.",not_granted:"Yapay zekâ özelliği için izin verilmedi.",other:"Bir sorun oluştu. Tekrar dene."}},
 en:{fab:"Chef",title:"Chef",sub:"Our own AI · works offline",ph:"Ask the Chef anything…",send:"Send",stop:"Stop",clear:"Clear chat",close:"Close",
  foot:"Runs on our own AI engine · works offline",thinking:"The Chef is thinking",ctx:t=>`📖 Open recipe: ${t}`,ask:"👨‍🍳 Ask the Chef",
  hello:"Hi! I'm the <b>Chef</b>, the site's own AI. 👨‍🍳<br>I can <b>suggest dishes</b>, <b>read a recipe and answer questions about it</b>, think through <b>what extras to add</b> to your dish, <b>scale recipes</b> and find <b>substitutes</b>.<br>🎙️ Tap <b>Voice chat</b> to talk to me hands-free, perfect when your hands are covered in dough!",
  sugGeneral:["What can I make with chicken and rice?","Suggest a dish ready in 30 minutes","What goes well with rice?","My dish tastes flat, what can I do?","What can you do?"],
  sugRecipe:["What extras could I add to this?","Scale this recipe for 2 people","Is it vegetarian?","Suggest substitutes for missing items","Similar recipes"],
  err:{rate_limited:"Too many requests right now. Wait a bit and try again.",session_expired:"Your session expired; sign in to Claude again.",refused:"I can't answer that one. Try asking differently.",empty_completion:"No answer was produced. Try a simpler question.",prompt_too_large:"The chat got too long. Clear it and try again.",upstream_error:"There was a connection problem. Try again.",not_granted:"Permission for the AI feature wasn't granted.",other:"Something went wrong. Try again."}}
};
const at=k=>AIT[LANG][k];
let aiSample=null,aiHistory=[],aiBusy=false,aiCtl=null,aiCtxKey=null;
const AI_HIDE=["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"];

function aiCatalog(){
  return RECIPES.filter(r=>r.src!=="wb").map(r=>{
    const needs=(NEEDS[r.key]||[]).map(reqLabel).join(", ");
    return `${r.key} | ${L(r,"title")} | ${CN(r.country)} | ${L(r,"time")} | ${LV(r.level)} | ${needs}`;
  }).join("\n");
}
function aiContext(){
  const en=LANG==="en";
  let s=en?"You are the friendly chef assistant of the recipe website \"World Kitchen\". Answer in English.":"Sen \"Dünya Mutfağı\" adlı tarif sitesinin samimi şef asistanısın. Türkçe yanıt ver.";
  s+=en
   ?"\nRules: keep answers short and practical (about 60–160 words), use short lists where helpful. When you mention a recipe that exists on the site, write its id in double brackets like [[tr-0]] right after its name so the user can open it. Only use ids from the catalogue. For scaling, give exact adjusted quantities. For allergies or health conditions, give general tips and suggest checking with a professional. If asked something unrelated to cooking or food, briefly steer back to the kitchen.\n"
   :"\nKurallar: yanıtların kısa ve pratik olsun (yaklaşık 60–160 kelime), gerektiğinde kısa listeler kullan. Sitede olan bir tariften bahsedersen, kullanıcı açabilsin diye adının hemen yanına kimliğini çift köşeli parantezle yaz, örneğin [[tr-0]]. Yalnızca katalogdaki kimlikleri kullan. Porsiyon ayarlarken yeni miktarları tek tek ve net ver. Alerji veya sağlık durumlarında genel öneri ver ve bir uzmana danışmayı hatırlat. Yemek ve mutfakla ilgisiz sorularda kısaca mutfağa geri dön.\n";
  s+=(en?"\nSite catalogue (id | name | country | time | difficulty | main ingredients):\n":"\nSitedeki tarifler (kimlik | ad | ülke | süre | zorluk | ana malzemeler):\n")+aiCatalog();
  if(pantrySel.size)s+=(en?"\n\nIngredients the user has at home: ":"\n\nKullanıcının evde olan malzemeleri: ")+[...pantrySel].map(id=>PN(PANTRY_BY[id])).join(", ");
  if(favs.size)s+=(en?"\nUser's favourite recipes: ":"\nKullanıcının favori tarifleri: ")+[...favs].join(", ");
  const r=state.open&&RECIPES.find(x=>x.key===state.open);
  if(r){
    const ck=new Set(checks[r.key]||[]);
    s+=(en?`\n\nThe user currently has this recipe open: ${L(r,"title")} [[${r.key}]] (${L(r,"serves")}, ${L(r,"time")}).\nIngredients (✓ = the user has it ready):\n`:`\n\nKullanıcının şu an açık olan tarifi: ${L(r,"title")} [[${r.key}]] (${L(r,"serves")}, ${L(r,"time")}).\nMalzemeler (✓ = kullanıcı hazırlamış):\n`)
      +L(r,"ing").map((x,i)=>`${ck.has(i)?"✓":"-"} ${x}`).join("\n")
      +(en?"\nSteps:\n":"\nAdımlar:\n")+L(r,"steps").map((x,i)=>`${i+1}. ${x}`).join("\n");
  }
  return s;
}
function aiFormat(text){
  let h=esc(text).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  h=h.replace(/\[\[([a-z]{2}-\d{1,8})\]\]/g,(m,id)=>{
    const r=RECIPES.find(x=>x.key===id);if(!r)return"";
    const u=photoUrl(id);
    return `<button class="ai-rlink" data-key="${id}">${u?`<img src="${u}" alt="">`:r.emoji} ${esc(L(r,"title"))}</button>`;
  });
  const lines=h.split(/\n/);let out="",list=null;
  const close=()=>{if(list){out+=`</${list}>`;list=null}};
  for(const ln of lines){
    const ul=ln.match(/^\s*[-•*]\s+(.*)/),ol=ln.match(/^\s*\d+[.)]\s+(.*)/);
    if(ul){if(list!=="ul"){close();out+="<ul>";list="ul"}out+=`<li>${ul[1]}</li>`}
    else if(ol){if(list!=="ol"){close();out+="<ol>";list="ol"}out+=`<li>${ol[1]}</li>`}
    else{close();if(ln.trim())out+=`<p>${ln.replace(/^#+\s*/,"")}</p>`}
  }
  close();return out;
}
function aiBind(el){el.querySelectorAll(".ai-rlink").forEach(b=>b.onclick=()=>{if(matchMedia("(max-width:640px)").matches)closeAi();openSheet(b.dataset.key,"ing")})}
const AIW={tr:{hi:"Merhaba{n}! Ben Şef 👋",sub:"Yemek, tarif ya da sadece sohbet… Ne istersen sor.",cards:[["🍳","Bugün ne pişirsem?"],["🥘","Tavuk ve pirinçle ne yapabilirim?"],["🧂","Yemeğime ekstra ne ekleyebilirim?"],["🎲","Sayı tahmin oyunu oynayalım"]]},
            en:{hi:"Hi{n}! I'm the Chef 👋",sub:"Food, recipes or just a chat… ask me anything.",cards:[["🍳","What should I cook today?"],["🥘","What can I make with chicken and rice?"],["🧂","What extras could I add to my dish?"],["🎲","Let's play a number guessing game"]]}};
function aiTime(t){return t?new Date(t).toLocaleTimeString(LANG==="en"?"en-GB":"tr-TR",{hour:"2-digit",minute:"2-digit"}):""}
function aiRender(){
  const log=$("aiLog"),W=AIW[LANG];
  if(!aiHistory.length){
    const nm=(typeof PROFILE!=="undefined"&&PROFILE)?(LANG==="en"?", ":" ")+PROFILE.split(" ")[0]:"";
    log.innerHTML=`<div class="ai-welcome"><div class="ai-wav">👨‍🍳</div><h3>${esc(W.hi.replace("{n}",nm))}</h3><p>${esc(W.sub)}</p>
      <div class="ai-cards">${W.cards.map(([e,q])=>`<button class="ai-card" type="button"><span>${e}</span>${esc(q)}</button>`).join("")}</div></div>`;
    log.querySelectorAll(".ai-card").forEach(b=>b.onclick=()=>aiAsk(b.textContent.slice(b.firstChild.textContent.length)));
    return;
  }
  log.innerHTML=aiHistory.map((m,i)=>m.role==="user"
    ?`<div class="ai-row user"><div class="ai-msg user">${esc(m.content)}</div><time>${aiTime(m.t)}</time></div>`
    :`<div class="ai-row bot"><span class="ai-mini" aria-hidden="true">👨‍🍳</span><div class="ai-col"><div class="ai-msg bot${m.err?" err":""}">${m.pending&&!m.content?`<span class="ai-typing" aria-label="${esc(at("thinking"))}"><i></i><i></i><i></i></span>`:aiFormat(m.content)}</div>${m.pending?"":`<div class="ai-meta"><time>${aiTime(m.t)}</time>${m.content&&!m.err?`<button class="ai-speak${speakingIdx===i?" on":""}" data-i="${i}" type="button" aria-label="${esc(rt("listen"))}" title="${esc(rt("listen"))}">${speakingIdx===i?"⏹ "+esc(rt("stop")):"🔊 "+esc(rt("listen"))}</button>`:""}</div>`}</div></div>`).join("");
  aiBind(log);bindSpeak(log);log.scrollTop=log.scrollHeight;
}

function aiRenderSugs(){
  const list=(typeof aiDynSugs!=="undefined"&&aiDynSugs.length)?aiDynSugs:(state.open?at("sugRecipe"):at("sugGeneral"));
  $("aiSugs").innerHTML=list.map(s=>`<button type="button">${esc(s)}</button>`).join("");
  $("aiSugs").querySelectorAll("button").forEach(b=>b.onclick=()=>aiAsk(b.textContent));
  $("aiSugs").hidden=aiBusy||!aiHistory.length;
  const r=state.open&&RECIPES.find(x=>x.key===state.open);
  $("aiCtx").hidden=!r;if(r)$("aiCtx").textContent=at("ctx")(L(r,"title"));
}
function aiStatic(){
  $("aiFabLbl").textContent=at("fab");$("aiFab").setAttribute("aria-label",at("fab"));
  $("aiTitle").textContent=at("title");$("aiSub").textContent=at("sub");$("aiInput").placeholder=at("ph");
  $("aiSend").setAttribute("aria-label",at("send"));$("aiStop").setAttribute("aria-label",at("stop"));
  $("aiClear").title=at("clear");$("aiClear").setAttribute("aria-label",at("clear"));$("aiClose").setAttribute("aria-label",at("close"));
  $("aiFoot").textContent=at("foot");
}
function openAi(prefill){
  if(!aiSample)return;
  aiStatic();aiRenderSugs();aiRender();
  $("aiPanel").hidden=false;$("aiFab").hidden=true;
  if(prefill)aiAsk(prefill);else setTimeout(()=>$("aiInput").focus(),40);
}
function closeAi(){if(typeof stopListen==="function"){voiceChat=false;stopListen();try{speechSynthesis.cancel()}catch(e){}}$("aiPanel").hidden=true;$("aiFab").hidden=!aiSample}
function aiSetBusy(b){aiBusy=b;$("aiSend").hidden=b;$("aiStop").hidden=!b;$("aiSugs").hidden=b}
async function aiAsk(q){
  q=(q||"").trim();if(!q||aiBusy||!aiSample)return;
  $("aiInput").value="";aiGrow();
  const past=aiHistory.filter(m=>!m.err&&!m.pending&&m.content).slice(-8);
  aiHistory.push({role:"user",content:q,t:Date.now()});aiLastQ=q;
  const bot={role:"assistant",content:"",pending:true,t:Date.now()};aiHistory.push(bot);
  aiSetBusy(true);aiRender();
  const turns=[...past.map(m=>({role:m.role,content:m.content})),{role:"user",content:aiContext()+(LANG==="en"?"\n\nUser's question: ":"\n\nKullanıcının sorusu: ")+q}];
  while(turns.length&&turns[0].role!=="user")turns.shift();
  aiCtl=new AbortController();
  try{
    const res=await aiSample(turns,{signal:aiCtl.signal,modelTier:"quick",cache:false,onText:({text})=>{bot.content=text;if(bot.pending){bot.pending=false;aiRender()}else aiStreamPaint(text)}});
    bot.content=res.text;bot.pending=false;
  }catch(e){
    bot.pending=false;
    if(e&&e.code==="cancelled"){bot.content=e.text||bot.content||"…"}
    else{
      if(AI_HIDE.includes(e&&e.code)){aiSample=null;bot.content=at("err").not_granted;bot.err=true;aiSetBusy(false);aiRender();setTimeout(closeAi,2500);return}
      bot.content=(e&&e.text?e.text+"\n\n":"")+(at("err")[e&&e.code]||at("err").other);bot.err=!e||!e.text;
    }
  }finally{aiCtl=null;aiSetBusy(false);aiRender();aiRenderSugs();if(typeof chefAfterAnswer==="function")chefAfterAnswer(bot)}
}
function aiStreamPaint(text){
  const log=$("aiLog"),els=log.querySelectorAll(".ai-msg.bot"),el=els[els.length-1];
  if(!el){aiRender();return}
  const near=log.scrollHeight-log.scrollTop-log.clientHeight<80;
  el.innerHTML=aiFormat(text);if(near)log.scrollTop=log.scrollHeight;
}
function aiGrow(){const ta=$("aiInput");ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight,120)+"px"}
$("aiFab").onclick=()=>openAi();
$("aiClose").onclick=closeAi;
$("aiClear").onclick=()=>{if(typeof stopReading==="function"){speakingIdx=-1;try{speechSynthesis.cancel()}catch(e){}}if(aiCtl)aiCtl.abort();aiHistory=[];aiDynSugs=[];aiRender();aiRenderSugs()};
$("aiStop").onclick=()=>{if(aiCtl)aiCtl.abort()};
$("aiForm").onsubmit=e=>{e.preventDefault();aiAsk($("aiInput").value)};
$("aiInput").oninput=aiGrow;
$("aiInput").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();aiAsk($("aiInput").value)}};
/* =====================================================================
   ŞEF – sitenin kendi yapay zekâ motoru
   Dış bir yapay zekâ servisi KULLANMAZ; tamamen tarayıcıda, internetsiz çalışır.
   Bileşenler:
   1) Niyet sınıflandırma: Naive Bayes (örnek cümlelerle eğitilir) + anahtar kelime kuralları
   2) Varlık çıkarma: tarif adı, malzeme, ülke, kişi sayısı, süre
   3) Öneri motoru: TF-IDF + kosinüs benzerliği (içerik tabanlı öneri) ve puanlama
   4) Yanıt üretimi: şablon tabanlı, tarif verilerinden
   ===================================================================== */
let aiDynSugs=[];
const ChefAI=(()=>{
  const N=s=>norm(String(s||""));
  const tok=s=>N(s).split(/[^a-z0-9]+/).filter(w=>w.length>1);
  const stem=w=>w.length>5?w.slice(0,5):w;               // Türkçe ekleri kabaca atmak için kök
  const feats=s=>{const t=tok(s);return [...t,...t.map(stem).map(x=>"#"+x)]};

  /* ---------- 1) Naive Bayes niyet sınıflandırıcı ---------- */
  const TRAIN={
    greet:["merhaba","selam","selamlar","günaydın","iyi akşamlar","hey","hello","hi","hi there","good morning"],
    thanks:["teşekkürler","teşekkür ederim","sağ ol","eyvallah","çok iyi","süper","thanks","thank you","great thanks","awesome"],
    help:["ne yapabilirsin","neler yapabilirsin","yardım","nasıl kullanılır","sen kimsin","help","what can you do","who are you","how does this work"],
    recommend:["ne pişirsem","bugün ne yesem","bir yemek öner","akşam yemeği öner","bir şey öner","hızlı bir yemek öner","kolay bir tarif öner","vejetaryen yemek öner","tatlı öner","çorba öner","italyan yemeği öner","elimde domates ve yumurta var ne yapabilirim","tavuk ile ne pişirebilirim","patlıcan ile ne yapılır","30 dakikada ne yapabilirim","misafire ne yapayım","what should i cook","suggest a dinner","recommend a dish","something quick","an easy recipe","vegetarian dish","a dessert","what can i cook with chicken","i have eggs and tomatoes","japanese food"],
    scale:["4 kişilik yap","bu tarifi 2 kişilik yap","6 kişi için","porsiyonu artır","kaç kişilik","miktarları 8 kişiye göre","yarım porsiyon","for 2 people","scale for 6","make it for 4","double the recipe","serves 8"],
    substitute:["yerine ne kullanabilirim","tereyağı yerine ne koyarım","yumurta yok ne yapayım","krema yerine","alternatif malzeme","eksik malzeme","bulamadım yerine","substitute for butter","instead of cream","i don't have eggs","replacement for","alternative ingredient"],
    story:["hikayesi ne","tarihi nedir","nereden geliyor","nasıl ortaya çıktı","adı nereden geliyor","efsanesi","history of","story behind","where does it come from","origin of"],
    where:["nerede yenir","hangi restoranda","en iyi nerede","restoran öner","nereye gideyim","where to eat","best restaurant for","where can i try"],
    howlong:["ne kadar sürer","kaç dakika","süresi ne kadar","zor mu","kolay mı","how long does it take","how many minutes","is it hard","is it easy"],
    ingredients:["malzemeleri neler","ne lazım","hangi malzemeler","içinde ne var","ingredients for","what do i need","what's in it"],
    similar:["buna benzer","benzer tarif","bunu sevdim başka","buna benzer ne var","similar recipes","something like this","i liked this what else"]
  };
  const model={classes:{},vocab:new Set(),total:0};
  for(const [c,list] of Object.entries(TRAIN)){
    const m={docs:list.length,counts:{},n:0};
    for(const s of list)for(const f of feats(s)){m.counts[f]=(m.counts[f]||0)+1;m.n++;model.vocab.add(f)}
    model.classes[c]=m;model.total+=list.length;
  }
  function classify(text){
    const fs=feats(text),V=model.vocab.size;let best=null,bestP=-Infinity,scores={};
    for(const [c,m] of Object.entries(model.classes)){
      let p=Math.log(m.docs/model.total);
      for(const f of fs)p+=Math.log(((m.counts[f]||0)+1)/(m.n+V));
      scores[c]=p;if(p>bestP){bestP=p;best=c}
    }
    const known=fs.filter(f=>model.vocab.has(f)).length;
    return {intent:known?best:"unknown",scores,known};
  }

  /* ---------- 2) Varlık çıkarma ---------- */
  const EXTRA_ALIAS={kiyma:["kiyma","kofte"],dana_eti:["dana","biftek","et","beef","steak"],tavuk:["tavuk","pilic","chicken"],yumurta:["yumurta","egg"],
    domates:["domates","tomato"],sogan:["sogan","onion"],sarimsak:["sarimsak","garlic"],patates:["patates","potato"],pirinc:["pirinc","pilav","rice"],
    makarna:["makarna","spagetti","pasta","spaghetti"],un:["un","flour"],sut:["sut","milk"],peynir_sert:["parmesan","pecorino"],kasar:["kasar","cheddar","peynir","cheese"],
    tereyagi:["tereyag","butter","ghee"],limon:["limon","lime","lemon"],karides:["karides","prawn","shrimp"],patlican:["patlican","aubergine","eggplant"],mantar:["mantar","mushroom"],
    avokado:["avokado","avocado"],ispanak:["ispanak","spinach"],biber:["biber","pepper"],yogurt:["yogurt","yoghurt"],krema:["krema","cream"],seker:["seker","sugar"]};
  const ING=PANTRY.map(p=>{
    const words=new Set(EXTRA_ALIAS[p.id]||[]);
    for(const nm of [p.tr,p.en])for(const part of N(nm).split(/,| veya | or |\/|\(|\)/))if(part.trim().length>2)words.add(part.trim());
    return {id:p.id,words:[...words]};
  });
  function findIngredients(text){
    const t=" "+tok(text).join(" ")+" ",out=new Set();
    for(const g of ING)for(const w of g.words){
      const re=new RegExp("(^| )"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(w.replace(/ /g,"").length<=3?"(?:i|u|e|a|in|un|da|de|ta|te|dan|den|tan|ten|li|lu|la|le|im|um|ler|lar|ya|ye|yi|yu|si|su|s)?":"[a-z]{0,5}")+"( |$)");
      if(re.test(t)&&!(w==="bal"&&/(^| )(balik|baligi|baliklar)/.test(t)&&!/(^| )(bal|bali|balli|bala)( |$)/.test(t))){out.add(g.id);break}
    }
    return [...out];
  }
  const COUNTRY_WORDS={tr:["turk","turkiye","turkish","osmanli"],it:["ital","italy"],jp:["japon","japan"],mx:["meksika","mexic"],in:["hint","hindistan","india"],
    fr:["fransa","fransiz","france","french"],cn:["cin","china","chinese"],es:["ispanya","ispanyol","spain","spanish"],th:["tayland","tay ","thai"],kr:["kore","korea"]};
  function findCountry(text){const tk=tok(text);for(const [id,ws] of Object.entries(COUNTRY_WORDS))if(ws.some(w=>{w=w.trim();return tk.some(x=>x===w||(w.length>=3&&x.startsWith(w)&&x.length-w.length<=5))}))return id;return null}
  const GENERIC=new Set(["corbasi","soup","butter","chicken","tavuklu","french","chinese","dumplings","turkish","stuffed","leaves","baked","pudding","aubergine","noahs","olive","valenciana","margherita"].map(N));
  const WEAKW=new Set("vegetarian vegan spicy quick quickly easy simple traditional homemade classic dessert breakfast dinner lunch japanese italian turkish french chinese indian mexican korean thai spanish american african nigerian british healthy light fresh sweet sauce salad soup bread cake cookies dish dishes recipe recipes".split(" "));
  let _ridx=null;
  function ridx(){
    if(_ridx&&_ridx.n===RECIPES.length)return _ridx;
    const full=[],df=new Map();
    for(const r of RECIPES){
      const ph=new Set(),ws=new Set();
      for(const title of [r.title,r.en&&r.en.title].filter(Boolean)){
        const raw=N(title).trim(),main=raw.replace(/\(.*?\)/g,"").replace(/\s+/g," ").trim();
        const inner=(raw.match(/\((.*?)\)/)||[])[1];
        [raw.replace(/[()]/g," ").replace(/\s+/g," ").trim(),main].forEach(p=>{if(p&&p.length>=3)ph.add(p)});
        {const mw=main.split(/\s+/);if(mw.length>=3){const two=mw.slice(0,2).join(" ");if(two.length>=8)ph.add(two)}}
        main.split(/\s+/).filter(w=>w.length>=5&&!GENERIC.has(w)).forEach(w=>ws.add(w));
        /* parantez içindeki yöresel ad da tarifin adıdır (ör. "Patlıcan Kebabı (Balcan Kebabı)") – yalnız Türkçe başlıkta */
        if(inner&&title===r.title&&/[a-z]/.test(inner)&&inner.trim().split(/\s+/).length>=2&&inner.length>=8)ph.add(inner.replace(/\s+/g," ").trim());
      }
      full.push([r,[...ph],[...ws]]);
      ws.forEach(w=>df.set(w,(df.get(w)||0)+1));
    }
    return _ridx={n:RECIPES.length,full,df};
  }
  function findRecipe(text,strict){
    const t=" "+N(text).replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ")+" ";
    const {full,df}=ridx();let best=null,bestSc=0;
    for(const [r,ph,ws] of full){
      for(const p of ph){const q=" "+p.replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
        if(t.includes(q)){const sc=100+q.length;if(sc>bestSc){best=r;bestSc=sc}}}
      for(const w of ws){if(!WEAKW.has(w)&&t.includes(" "+w)){const d=df.get(w)||1;const sc=w.length*(d<=1?3:d<=2?2:d<=4?1:0.2);if(sc>bestSc&&sc<100){best=r;bestSc=sc}}}
    }
    return bestSc>=(strict?100:5)?best:null;
  }
  function findPeople(text){const m=N(text).match(/(\d+)\s*(kisi|kisilik|porsiyon|people|person|servings?|serves)/)||N(text).match(/(?:for|icin)\s*(\d+)/);return m?+m[1]:(/yarim porsiyon|half/.test(N(text))?"half":/iki katina|double/.test(N(text))?"double":null)}
  function findMinutes(text){const m=N(text).match(/(\d+)\s*(dk|dakika|min)/);return m?+m[1]:(/hizli|cabuk|quick|fast/.test(N(text))?30:null)}

  /* ---------- 3) Öneri motoru: TF-IDF + kosinüs benzerliği ---------- */
  const MEAT=new Set(["tavuk","kiyma","dana_eti","pastirma","karides","balik_sosu","dashi","et_suyu","kuzu","domuz","sucuk","hindi","balik","deniz_urunu","istiridye_sosu"]);
  const DESSERT=new Set(["tr-2","tr-7","tr-12","it-1","fr-0",...RECIPES.filter(r=>r.course==="Dessert").map(r=>r.key)]);
  const DRINK=new Set(["tr-8"]);
  const isVeg=r=>!(NEEDS[r.key]||[]).flat().some(x=>MEAT.has(x));
  const isSoup=r=>/corba|soup|tom yum|gazpacho|tteokguk|dal/.test(N(r.title+" "+(r.en&&r.en.title||"")));
  let _vecs=null;
  /* Benzer tarif vektörleri: telefonda tek seferde ~0,5 sn sürdüğü için sayfa boştayken parça parça hazırlanır (warmVecs) */
  const docOf=r=>[...feats(r.title+" "+r.desc+" "+(r.en?r.en.title+" "+r.en.desc:"")),...(NEEDS[r.key]||[]).flat().map(x=>"@"+x),"@c_"+r.country.id];
  const vecOf=(d,df,N)=>{const tf={};d.forEach(f=>tf[f]=(tf[f]||0)+1);const v={};let n=0;for(const f in tf){v[f]=tf[f]*Math.log(N/df[f]);n+=v[f]*v[f]}n=Math.sqrt(n)||1;for(const f in v)v[f]/=n;return v};
  let _wb=null;
  const V=()=>{if(_vecs&&_vecs.length===RECIPES.length)return _vecs;
  const N=RECIPES.length,w=_wb&&_wb.N===N?_wb:{N,docs:[],df:null,vecs:[]};_wb=null;
  for(let i=w.docs.length;i<N;i++)w.docs.push(docOf(RECIPES[i]));
  if(!w.df){w.df={};w.docs.forEach(d=>new Set(d).forEach(f=>w.df[f]=(w.df[f]||0)+1))}
  for(let i=w.vecs.length;i<N;i++)w.vecs.push(vecOf(w.docs[i],w.df,N));
  return _vecs=w.vecs};
  function warmVecs(){
    if(_vecs&&_vecs.length===RECIPES.length)return;
    const ric=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),60));
    const N=RECIPES.length;if(!_wb||_wb.N!==N)_wb={N,docs:[],df:null,vecs:[]};const w=_wb;
    ric(function step(dl){if(_wb!==w)return;
      while(dl.timeRemaining()>3){
        if(w.docs.length<N){w.docs.push(docOf(RECIPES[w.docs.length]));continue}
        if(!w.df){const df={};w.docs.forEach(d=>new Set(d).forEach(f=>df[f]=(df[f]||0)+1));w.df=df;continue}
        if(w.vecs.length<N){w.vecs.push(vecOf(w.docs[w.vecs.length],w.df,N));continue}
        _vecs=w.vecs;_wb=null;return}
      ric(step,{timeout:2000})},{timeout:2000})}
  addEventListener("load",()=>setTimeout(warmVecs,2500));
  const cos=(a,b)=>{let s=0;for(const f in a)if(b[f])s+=a[f]*b[f];return s};
  const idx=k=>RECIPES.findIndex(r=>r.key===k);
  function similarTo(keys,exclude=new Set(),n=3){
    const base=keys.map(idx).filter(i=>i>=0);if(!base.length)return[];
    return RECIPES.map((r,i)=>({r,s:base.reduce((a,b)=>a+cos(V()[i],V()[b]),0)/base.length})).filter(x=>!exclude.has(x.r.key)).sort((a,b)=>b.s-a.s).slice(0,n).map(x=>x.r);
  }
  function recommend(f){
    let list=RECIPES.map(r=>{
      if(DRINK.has(r.key)&&!f.drink)return null;
      let s=0;const why=[];
      const need=NEEDS[r.key]||[];
      if(f.ings.length){const have=need.filter(q=>(Array.isArray(q)?q:[q]).some(x=>f.ings.includes(x))).length;if(!have)return null;s+=have*3-(need.length-have)*.25;why.push("ing")}
      if(f.not&&f.not.length&&need.flat().some(x=>f.not.includes(x)))return null;
      if(window.dietOk&&!window.dietOk(r))return null;
      if(ctx.mem){if(ctx.mem.avoid.length&&need.flat().some(x=>ctx.mem.avoid.includes(x)))return null;if(ctx.mem.allergies.length&&r.diet&&ctx.mem.allergies.some(x=>(r.diet.a||[]).includes(x)))return null;if(ctx.mem.likeIds.length&&need.flat().some(x=>ctx.mem.likeIds.includes(x)))s+=.8}
      if(f.d&&f.d.length&&!(r.diet&&f.d.every(x=>r.diet.d.includes(x))))return null;
      if(f.a&&f.a.length&&(!r.diet||f.a.some(x=>r.diet.a.includes(x))))return null;
      if(f.mild&&SPICY(r))return null;
      if(f.light&&!(r.kcal&&r.kcal<=450&&!DESSERT.has(r.key)))return null;
      if(f.main&&(DESSERT.has(r.key)||isSoup(r)||catsOf(r).some(c=>c==="dessert"||c==="salad")))return null;
      if(f.cat&&!catsOf(r).includes(f.cat))return null;
      if(f.kids&&(r.mins>60||r.level!=="Kolay"&&r.level!=="Orta"))return null;
      if(f.noDessert&&(DESSERT.has(r.key)||catsOf(r).includes("dessert")))return null;
      if(f.noSoup&&isSoup(r))return null;
      if(f.noCat&&catsOf(r).includes(f.noCat))return null;
      if(f.country){if(r.country.id!==f.country)return null;s+=2}
      if(f.minutes){if(r.mins>f.minutes)return null;s+=1.5-r.mins/100}
      if(f.easy){if(r.level!=="Kolay")return null;s+=1}
      if(f.veg||ctx.prefs&&ctx.prefs.veg){if(!isVeg(r))return null;s+=1}
      if(ctx.prefs&&ctx.prefs.spicy){const sp=(NEEDS[r.key]||[]).flat().some(x=>x==="aci_biber"||x==="pul_biber"||x==="gochujang");s+=sp?ctx.prefs.spicy*1.2:0}
      if(f.dessert){if(!DESSERT.has(r.key))return null;s+=2}
      if(f.soup){if(!isSoup(r))return null;s+=2}
      if(favs.size){const fb=[...favs].map(idx).filter(i=>i>=0);if(fb.length)s+=fb.reduce((a,b)=>a+cos(V()[idx(r.key)],V()[b]),0)/fb.length}
      if(typeof thumbUrl==='function'&&thumbUrl(r))s+=.6;if(r.src!=='wb')s+=.8;
      s+=Math.random()*.15;                                  // aynı soruda biraz çeşitlilik
      return {r,s};
    }).filter(Boolean).sort((a,b)=>b.s-a.s);
    return list.map(x=>x.r);
  }
  const recommendAll=f=>recommend(f);

  /* ---------- Malzeme ikameleri (yerine ne kullanılır?) ---------- */
  const SUBS={
    tereyagi:["zeytinyağı veya ayçiçek yağı (¾ oranında)","margarin","fırın işlerinde hindistan cevizi yağı"],
    yumurta:["hamur işlerinde 1 yk keten tohumu + 3 yk su (5 dk beklet)","yarım ezilmiş muz (tatlılarda)","3 yk yoğurt"],
    sut:["badem, yulaf veya soya sütü","yarı yarıya su ile sulandırılmış yoğurt"],
    krema:["süzme yoğurt + biraz süt","labne","hindistan cevizi kreması"],
    yogurt:["ekşi krema","labne","süzme yoğurt"],
    mascarpone:["labne + biraz krema","krem peynir (biraz daha ekşi olur)"],
    pastirma:["füme hindi veya dana jambon","sucuk (tadı değişir)"],
    peynir_sert:["iyi yıllanmış eski kaşar","tulum peyniri"],
    mozzarella:["taze kaşar","dil peyniri"],kasar:["mozzarella","cheddar"],
    kisnis:["maydanoz + biraz lime kabuğu rendesi"],limon_otu:["limon kabuğu rendesi"],zencefil:["toz zencefil (taze yerine ¼ oranında)"],
    balik_sosu:["soya sosu + bir tutam tuz","ezilmiş ançüez + soya sosu"],demirhindi:["2 yk limon suyu + 1 yk nar ekşisi"],
    mirin:["1 yk bal veya şeker + 1 yk beyaz sirke"],dashi:["tavuk suyu + bir parça kuru yosun","sebze suyu + biraz soya sosu"],
    miso:["2 yk soya sosu + 1 yk tahin (tadı farklı olur)"],gochujang:["biber salçası + bal + soya sosu + pul biber"],
    garam_masala:["kimyon + toz kişniş + tarçın + karanfil karışımı"],safran:["zerdeçal (renk için)"],
    pirinc_eristesi:["ince erişte","vermicelli"],tortilla:["lavaş"],kedi_dili:["pandispanya dilimleri","yulaflı bisküvi"],
    bulgur:["kinoa","ince kırılmış buğday"],asma_yapragi:["haşlanmış lahana yaprağı"],sirke:["limon suyu"],nisasta:["un (iki katı)"],
    susam_yagi:["zeytinyağı + bir tutam kavrulmuş susam"],soya:["tuz + biraz et suyu (renk için biraz pekmez)"],
    et_suyu:["su + bir tutam tuz ve tereyağı","sebze suyu"],feslegen:["taze nane veya maydanoz"],antep_fistigi:["ceviz","fındık"],
    yufka:["milföy hamuru (tadı farklı olur)"],pul_biber:["toz kırmızı biber + bir tutam acı biber"],maya:["kabartma tozu (dokusu farklı olur)"],
    kiyma:["ince doğranmış mantar (vejetaryen)","mercimek (vejetaryen)"],tavuk:["hindi göğsü","tofu (vejetaryen)"],karides:["tavuk","mantar"],domates:["1 yemek kaşığı domates salçası + ½ bardak su (1 domates yerine)","konserve doğranmış domates","közlenmiş kırmızı biber (renk ve tat için)"],sogan:["soğan tozu (1 çay k. ≈ 1 küçük soğan)","pırasanın beyaz kısmı","arpacık soğan veya yeşil soğan"],sarimsak:["sarımsak tozu (¼ çay k. ≈ 1 diş)","taze soğanın yeşil kısmı"],limon:["sirke (yarı miktarda)","sumak (ekşilik için)","portakal suyu + birkaç damla sirke"],un:["nişasta (yarı miktarda)","irmik","tatlılarda yulaf veya badem unu"],seker:["bal (¾ oranında)","pekmez","esmer şeker"],makarna:["erişte","pirinç","bulgur"],pirinc:["bulgur","kinoa","arpa şehriye"],patates:["tatlı patates","kabak","havuç"],kimyon:["köri tozu (az miktarda)","kişniş tohumu + biraz kırmızı biber"],maydanoz:["dereotu","kişniş","taze soğan yeşili"],biber:["pul biber","kapya biber","kırmızı biber salçası"],nane:["taze nane yerine kuru nane (⅓ miktarında)","maydanoz"]
  };
  const SUBS_EN={tereyagi:["olive or sunflower oil (use ¾ the amount)","margarine","coconut oil for baking"],yumurta:["for baking, 1 tbsp flaxseed + 3 tbsp water (rest 5 min)","half a mashed banana (desserts)","3 tbsp yoghurt"],
    sut:["almond, oat or soy milk","yoghurt thinned with water"],krema:["strained yoghurt + a little milk","labneh","coconut cream"],mascarpone:["labneh + a little cream","cream cheese (a bit tangier)"],
    pastirma:["smoked turkey or beef ham"],peynir_sert:["well-aged hard cheese"],mozzarella:["mild melting cheese"],kisnis:["parsley + a little lime zest"],limon_otu:["lemon zest"],
    balik_sosu:["soy sauce + a pinch of salt","mashed anchovy + soy sauce"],demirhindi:["2 tbsp lemon juice + 1 tbsp pomegranate molasses"],mirin:["1 tbsp honey or sugar + 1 tbsp white vinegar"],
    dashi:["chicken stock + a piece of dried seaweed"],gochujang:["red pepper paste + honey + soy sauce + chilli flakes"],garam_masala:["cumin + ground coriander + cinnamon + clove"],safran:["turmeric (for colour)"],
    tortilla:["lavash or flatbread"],kedi_dili:["sponge cake slices"],asma_yapragi:["blanched cabbage leaves"],sirke:["lemon juice"],nisasta:["flour (twice the amount)"],kiyma:["finely chopped mushrooms (vegetarian)","lentils (vegetarian)"],tavuk:["turkey breast","tofu (vegetarian)"],domates:["1 tbsp tomato paste + ½ cup water (per tomato)","canned chopped tomatoes","roasted red pepper (for colour and taste)"],sogan:["onion powder (1 tsp ≈ 1 small onion)","white part of a leek","shallots or spring onions"],sarimsak:["garlic powder (¼ tsp ≈ 1 clove)","green part of spring onion"],limon:["vinegar (half the amount)","sumac (for sourness)","orange juice + a few drops of vinegar"],un:["starch (half the amount)","semolina","oat or almond flour in desserts"],seker:["honey (¾ amount)","molasses","brown sugar"],makarna:["noodles","rice","bulgur"],pirinc:["bulgur","quinoa","orzo"],patates:["sweet potato","pumpkin","carrot"],kimyon:["curry powder (a little)","coriander seeds + a pinch of chilli"],maydanoz:["dill","coriander","green of spring onion"],biber:["chilli flakes","roasted red pepper","pepper paste"],nane:["dried mint instead of fresh (⅓ amount)","parsley"]};

  /* ---------- Porsiyon hesaplama ---------- */
  const FR={"½":.5,"¼":.25,"¾":.75};
  function fmt(v){if(Math.abs(v-Math.round(v))<.05)return String(Math.round(v));const w=Math.floor(v),f=v-w;const near=[[.25,"¼"],[.5,"½"],[.75,"¾"]].find(([x])=>Math.abs(f-x)<.08);if(near)return (w?w+" ":"")+near[1];return (Math.round(v*10)/10).toString().replace(".",LANG==="en"?".":",")}
  function scaleLine(line,k){
    if(window.DMListe&&/^\s*(?:(?:yaklaşık|about|~)\s*)?[\d½¼¾⅓⅔⅛]/i.test(line))return DMListe.scale(line,k);
    let done=false;
    let out=line.replace(/(tip\s*)?(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?/gi,(m,tip,a,b)=>{
      if(tip)return m;done=true;const x=parseFloat(a.replace(",","."))*k;
      return b?fmt(x)+"–"+fmt(parseFloat(b.replace(",","."))*k):fmt(x)});
    if(!done)out=out.replace(/^(yarım|half a|half)\s/i,()=>{done=true;return fmt(.5*k)+" "});
    if(!done)out=out.replace(/^(bir|one|a)\s/i,()=>{done=true;return fmt(k)+" "});
    return done?out:line+(LANG==="en"?" (adjust to taste)":" (göz kararı ayarlayın)");
  }

  /* ---------- 4) Yanıt üretimi ---------- */
  const en=()=>LANG==="en";
  const link=r=>`[[${r.key}]]`;          // sohbet penceresinde fotoğraflı, tıklanabilir tarif düğmesine dönüşür
  const bullets=a=>a.map(x=>"- "+x).join("\n");
  /* ---------- 5) Sohbet hafızası (diyalog durumu) ---------- */
  const ctx={lastRecipe:null,lastList:[],lastFilters:null,shown:new Set(),offer:null,step:-1,stepRecipe:null,userName:"",turns:0,chips:[]};
  try{const saved=store.get(K("bm-chef"),null);if(saved){ctx.userName=saved.userName||""}}catch(e){}
  const saveCtx=()=>{if(!PROFILE)return;try{store.set(K("bm-chef"),{userName:ctx.userName})}catch(e){}};

  // Yazım hatalarına dayanıklı tarif bulma (Levenshtein mesafesi)
  function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let prev=Array.from({length:n+1},(_,i)=>i);
    for(let i=1;i<=m;i++){const cur=[i];for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur}return prev[n]}
  function fuzzyRecipe(text){
    const words=tok(text).filter(w=>w.length>=4);let best=null,bestD=9;
    for(const r of RECIPES)for(const title of [r.title,r.en&&r.en.title].filter(Boolean))
      for(const tw of N(title).replace(/\(.*?\)/g,"").split(/\s+/).filter(w=>w.length>=5&&!GENERIC.has(w)))
        for(const w of words){const d=lev(w.slice(0,tw.length+2),tw),lim=tw.length>=8?2:1;if(d<=lim&&d<bestD){best=r;bestD=d}}
    return best;
  }
  const ORD=[/\b(ilk|birinci|1\.|first)/,/\b(ikinci|2\.|second)/,/\b(ucuncu|3\.|third|sonuncu|son olan|last one)/];
  function resolveRecipe(text){
    const n=N(text);
    const direct=findRecipe(text)||fuzzyRecipe(text);if(direct)return {r:direct,how:"named"};
    if(ctx.lastList.length)for(let i=0;i<ORD.length;i++)if(ORD[i].test(n)&&ctx.lastList[i])return {r:ctx.lastList[i],how:"ordinal"};
    if(ctx.lastRecipe&&/\b(bu|bunu|bunun|buna|bundan|o|onu|onun|ona|ondan|this|that|it|its)\b/.test(n))return {r:ctx.lastRecipe,how:"pronoun"};
    if(ctx.lastRecipe)return {r:ctx.lastRecipe,how:"context"};
    const open=state.open&&RECIPES.find(x=>x.key===state.open);if(open)return {r:open,how:"open"};
    return {r:null,how:null};
  }

  /* ---------- Küçük sohbet (kişilik) ---------- */
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const hi=()=>{const h=new Date().getHours();return en()?(h<12?"Good morning":h<18?"Hi":"Good evening"):(h<11?"Günaydın":h<18?"Merhaba":"İyi akşamlar")};
  const nm=()=>ctx.userName?(en()?", "+ctx.userName:" "+ctx.userName):"";
  const JOKES_TR=["Aşçı neden buzdolabının önünde bekliyormuş? Çünkü soğuk bir karşılama istemiş. 🧊","Makarna neden spor salonuna gitmiş? Al dente olmak için! 🍝","Soğanın en sevdiği film hangisi? Ağlatan dramlar, tabii ki. 🧅","Domates neden kızarmış? Salatanın soyunduğunu görmüş! 🍅"];
  const JOKES_EN=["Why did the tomato blush? It saw the salad dressing! 🍅","Why did the pasta go to the gym? To get al dente. 🍝","What's an onion's favourite film genre? Tear-jerkers. 🧅","Why did the cook get arrested? For beating the eggs! 🥚"];
  function smallTalk(n){
    if(/^(merhaba|selam|slm|hey|gunaydin|iyi aksamlar|hello|hi|hey there|good (morning|evening))\b/.test(n))
      return (en()?`${hi()}${nm()}! 👨‍🍳 I'm the **Chef**. What are we cooking today?`:`${hi()}${nm()}! 👨‍🍳 Ben **Şef**. Bugün ne pişiriyoruz?`);
    if(/nasilsin|naber|ne haber|how are you|how's it going/.test(n))
      return en()?pick(["Great, the stove's warm and I'm ready! 🔥 How about you?","Busy stirring pots, but always happy to chat. What are you in the mood for?"])
                 :pick(["Harikayım, ocak sıcak, ben hazırım! 🔥 Sen nasılsın?","Tencereleri karıştırıyorum ama sohbete her zaman varım. Canın ne çekiyor?"]);
    if(/\b(iyiyim|super|harika|fena degil|good|fine|great)\b/.test(n)&&ctx.turns>0&&n.length<25)
      return en()?"Glad to hear it! 😊 Want me to suggest something tasty?":"Buna sevindim! 😊 Sana lezzetli bir şey önereyim mi?";
    if(/adin ne|ismin ne|sen kimsin|kimsin|your name|who are you/.test(n))
      return en()?"I'm the **Chef**, the Dünya Mutfağı site's own AI. I live right here in your browser, no internet needed. 👨‍🍳"
                 :"Ben **Şef**, Dünya Mutfağı sitesinin kendi yapay zekâsıyım. Tarayıcının içinde yaşıyorum, internete bile ihtiyacım yok. 👨‍🍳";
    if(/kim (yapti|yazdi|gelistirdi)|seni kim|who (made|built|created) you/.test(n))
      return en()?"I was built as part of the Dünya Mutfağı project, using a Naive Bayes classifier, TF-IDF recommendations and hand-written cooking knowledge. No outside AI service is involved."
                 :"Dünya Mutfağı projesi kapsamında geliştirildim. Naive Bayes sınıflandırıcı, TF-IDF öneri motoru ve elle yazılmış mutfak bilgisiyle çalışıyorum; hiçbir dış yapay zekâ servisi kullanmıyorum.";
    const nameM=/adim adim/.test(n)?null:n.match(/(?:benim adim|^adim|ismim|my name is|call me)\s+([a-z]{2,20})/);
    if(nameM&&!["ac","tok","yorgun","hungry","tired","bored","iyi","fine","good","ne","what"].includes(nameM[1])){
      const raw=(tok(nameM[1])[0]||"");const orig=(qRaw.match(new RegExp(nameM[1].slice(0,3),"i"))?qRaw.split(/\s+/).find(w=>N(w).startsWith(raw)):raw)||raw;
      ctx.userName=orig.charAt(0).toLocaleUpperCase("tr")+orig.slice(1).replace(/[.,!?]+$/,"");saveCtx();
      return en()?`Nice to meet you, ${ctx.userName}! 😊 I'll remember that.`:`Tanıştığıma memnun oldum ${ctx.userName}! 😊 Adını unutmayacağım.`;
    }
    if(/saka|fikra|guldur|joke|make me laugh/.test(n))return pick(en()?JOKES_EN:JOKES_TR);
    if(/en sevdigin|favori yemegin|favourite dish|favorite dish/.test(n)){const r=pick(RECIPES.filter(x=>x.legend));ctx.lastRecipe=r;
      ctx.offer={type:"story",r};chips([en()?"Yes, tell me":"Evet, anlat",en()?"How do I make it?":"Nasıl yapılır?"]);
      return en()?`Hard to choose, but I have a soft spot for ${link(r)}. It has a great story too. Want to hear it?`:`Seçmek zor ama ${link(r)} benim için ayrı. Hikâyesi de çok güzel, anlatayım mı?`}
    if(/acim|cok ac|karnim ac|i'm hungry|im hungry|starving/.test(n)){const r=recommend({ings:[],minutes:30})[0];ctx.lastRecipe=r;ctx.offer={type:"steps",r};chips([en()?"Yes, let's cook":"Evet, başlayalım",en()?"Something else":"Başka öner"]);
      return en()?`Then let's be quick! ${link(r)} is ready in ${L(r,"time")}. Shall I walk you through it?`:`O zaman hızlı olalım! ${link(r)} ${L(r,"time")} içinde hazır. Adım adım anlatayım mı?`}
    if(/sikildim|canim sikkin|bored/.test(n)){const r=pick(RECIPES.filter(x=>x.legend));ctx.lastRecipe=r;ctx.offer={type:"story",r};chips([en()?"Yes, tell me":"Evet, anlat"]);
      return en()?`Let me cheer you up with a story: did you know ${link(r)} has a fascinating history? Want to hear it?`:`Seni bir hikâyeyle neşelendireyim: ${link(r)} yemeğinin ilginç bir geçmişi var. Dinlemek ister misin?`}
    if(/iyi geceler|gorusuruz|hoscakal|hosca kal|gule gule|kendine iyi bak|bay bay|bye|good ?night|see you/.test(n))return en()?`See you${nm()}! Happy cooking 🍲`:`Görüşürüz${nm()}! Mutfağın bereketli olsun 🍲`;
    if(/tesekkur|sag ol|sagol|eyvallah|thanks|thank you/.test(n))return en()?`You're welcome${nm()}! Enjoy your meal 🍲`:`Rica ederim${nm()}! Afiyet olsun 🍲`;
    return null;
  }
  const chips=a=>{ctx.chips=a};

  /* ---------- Adım adım pişirme (sohbet içinde) ---------- */
  function stepText(){
    const r=ctx.stepRecipe,steps=L(r,"steps"),i=ctx.step,last=i===steps.length-1;
    chips(last?[en()?"Previous":"Önceki adım",en()?"Suggest something else":"Başka bir şey öner"]:[en()?"Next":"Sonraki adım",en()?"Previous":"Önceki adım",en()?"Repeat":"Tekrar",en()?"Stop":"Bitir"]);
    return (en()?`**Step ${i+1}/${steps.length}** – ${link(r)}\n${steps[i]}`:`**Adım ${i+1}/${steps.length}** – ${link(r)}\n${steps[i]}`)
      +(last?(en()?"\n\nThat's the last step. Enjoy your meal! 🎉":"\n\nBu son adımdı. Afiyet olsun! 🎉"):"");
  }
  function startSteps(r){
    if(!adimHazir(r)){adimYukle(r);ctx.offer={type:"steps",r};chips([T2("Evet, başlayalım","Yes, let's start")]);return T2(`${link(r)} tarifini getiriyorum. Hazır olunca **evet** yaz, başlayalım.`,`Fetching ${link(r)}. Type **yes** and we'll start.`)}
    ctx.stepRecipe=r;ctx.step=0;ctx.lastRecipe=r;ctx.offer=null;
    const ing=L(r,"ing");
    return (en()?`Let's make ${link(r)}! First, get these ready:\n`:`Hadi ${link(r)} yapalım! Önce şunları hazırla:\n`)+bullets(ing)+"\n\n"+stepText();
  }

  /* =================== MİNİ SOHBET MODÜLÜ (genel konuşma) ===================
     Kendi kural tabanlı sohbet motorumuz: güvenlik, öğretilen cevaplar, ruh hâli,
     kişilik soruları, saat/tarih, hesap makinesi, ölçü çevirici, oyunlar, bilgiler,
     tercih hafızası ve ELIZA tarzı yansıtma ile "anlamadım" yerine sohbeti sürdürür. */
  ctx.prefs=store.get(K("bm-chef-prefs"),{})||{};
  ctx.learned=store.get(K("bm-chef-learn"),[])||[];
  const savePrefs=()=>{if(PROFILE)store.set(K("bm-chef-prefs"),ctx.prefs)};
  const saveLearn=()=>{if(PROFILE)store.set(K("bm-chef-learn"),ctx.learned.slice(-200))};
  const jacc=(a,b)=>{const A=new Set(tok(a)),B=new Set(tok(b));if(!A.size||!B.size)return 0;let i=0;A.forEach(x=>{if(B.has(x))i++});return i/(A.size+B.size-i)};

  // --- Hesap makinesi (güvenli: eval kullanmaz) ---
  function calc(expr){
    const s=expr.replace(/x|×/g,"*").replace(/÷|:/g,"/").replace(/,/g,".").replace(/\s+/g,"");
    if(!/^[0-9.+\-*/%()^]+$/.test(s)||!/\d[+\-*/%^]\(?-?\d/.test(s.replace(/[()]/g,"")))return null;
    let i=0;
    const num=()=>{let m=s.slice(i).match(/^\d+(\.\d+)?/);if(!m)throw 0;i+=m[0].length;return parseFloat(m[0])};
    const fac=()=>{if(s[i]==="-"){i++;return -fac()}if(s[i]==="("){i++;const v=add();if(s[i]!==")")throw 0;i++;return pow(v)}return pow(num())};
    const pow=b=>{if(s[i]==="^"){i++;return Math.pow(b,fac())}return b};
    const mul=()=>{let v=fac();while("*/%".includes(s[i])&&s[i]){const o=s[i++],w=fac();v=o==="*"?v*w:o==="/"?v/w:v%w}return v};
    const add=()=>{let v=mul();while(s[i]==="+"||s[i]==="-"){const o=s[i++],w=mul();v=o==="+"?v+w:v-w}return v};
    try{const v=add();if(i!==s.length||!isFinite(v))return null;return Math.round(v*1e6)/1e6}catch(e){return null}
  }
  // --- Mutfak ölçü çevirici ---
  const VOL={"su bardagi":200,"su bardak":200,"cay bardagi":100,"cay bardak":100,"yemek kasigi":15,"tatli kasigi":10,"cay kasigi":5,"kahve fincani":70,"cup":240,"tbsp":15,"tablespoon":15,"tsp":5,"teaspoon":5,"litre":1000,"liter":1000,"ml":1,"mililitre":1};
  const DISP={"su bardagi":"su bardağı","su bardak":"su bardağı","cay bardagi":"çay bardağı","cay bardak":"çay bardağı","yemek kasigi":"yemek kaşığı","tatli kasigi":"tatlı kaşığı","cay kasigi":"çay kaşığı","kahve fincani":"kahve fincanı","seker":"şeker","toz seker":"toz şeker","pirinc":"pirinç","sut":"süt","yag":"yağ","sivi yag":"sıvı yağ","tereyag":"tereyağı","yogurt":"yoğurt"};
  const dsp=k=>en()?k:(DISP[k]||k);
  const DENS={un:.55,seker:.85,"toz seker":.85,pirinc:.85,su:1,sut:1,yag:.92,"sivi yag":.92,tereyag:.95,yogurt:1.03,mercimek:.8,bulgur:.75,flour:.55,sugar:.85,rice:.85,water:1,milk:1,oil:.92,butter:.95};
  function convert(n){
    let m=n.match(/(\d+(?:[.,]\d+)?)\s*(derece|°?c|celsius)\s*(kac|ne kadar)?\s*(fahrenhayt|fahrenheit|f)\b/);
    if(m){const c=parseFloat(m[1].replace(",","."));return en()?`${c}°C ≈ **${Math.round(c*9/5+32)}°F**`:`${c}°C ≈ **${Math.round(c*9/5+32)}°F** (fahrenhayt)`}
    m=n.match(/(\d+(?:[.,]\d+)?)\s*(fahrenhayt|fahrenheit|°?f)\s*(kac|ne kadar)?\s*(derece|celsius|c)\b/);
    if(m){const f=parseFloat(m[1].replace(",","."));return `${f}°F ≈ **${Math.round((f-32)*5/9)}°C**`}
    m=n.match(/(\d+(?:[.,]\d+)?)\s*(gram|gr|g)\s*(kac|ne kadar)?\s*(ons|oz|ounce)/);
    if(m){const g=parseFloat(m[1].replace(",","."));return `${g} g ≈ **${(g/28.35).toFixed(1).replace(".",en()?".":",")} oz**`}
    m=n.match(/(\d+(?:[.,]\d+)?)\s*(ons|oz|ounce)\s*(kac|ne kadar)?\s*(gram|gr|g)/);
    if(m){const o=parseFloat(m[1].replace(",","."));return `${o} oz ≈ **${Math.round(o*28.35)} g**`}
    const qty=(n.match(/(\d+(?:[.,]\d+)?|yarim|bir|half|one|a)\s/)||[])[1];
    for(const [u,ml] of Object.entries(VOL)){
      if(!n.includes(u))continue;
      const amount=qty?(/yarim|half/.test(qty)?.5:/bir|one|^a$/.test(qty)?1:parseFloat(qty.replace(",","."))):1;
      const total=amount*ml;
      if(/gram|gr\b|\bg\b/.test(n)){
        const ing=Object.keys(DENS).find(k=>n.includes(k));
        if(!ing)return en()?`${amount} ${u} ≈ ${Math.round(total)} ml. For grams, tell me the ingredient (flour, sugar, rice…).`:`${amount} ${dsp(u)} ≈ ${Math.round(total)} ml. Gram için malzemeyi de söyle (un, şeker, pirinç…).`;
        return en()?`${amount} ${u} of ${ing} ≈ **${Math.round(total*DENS[ing])} g**`:`${amount} ${dsp(u)} ${dsp(ing)} ≈ **${Math.round(total*DENS[ing])} gram**`;
      }
      if(/\bml\b|mililitre|litre|kac ml|how many ml|cc/.test(n)||/kac|ne kadar|how much/.test(n))
        return en()?`${amount} ${u} ≈ **${Math.round(total)} ml**`:`${amount} ${dsp(u)} ≈ **${Math.round(total)} ml**`;
    }
    return null;
  }
  // --- İçerikler ---
  const FACTS_TR=["Bal doğru saklanırsa neredeyse hiç bozulmaz; arkeologlar binlerce yıllık Mısır mezarlarında hâlâ yenebilir bal bulmuştur.","Domates botanik olarak bir meyvedir, ama mutfakta sebze gibi kullanılır.","Patlıcanın Osmanlı saray mutfağında onlarca farklı yemeği yapılırdı.","Kahve çekirdeği aslında bir meyvenin çekirdeğidir; kahve meyvesine 'kiraz' denir.","Safran, ağırlığına göre dünyanın en pahalı baharatlarından biridir; her çiçekten yalnızca üç tel çıkar.","Makarnayı pişirirken suya eklenen tuz, makarnanın kendisini tatlandırmak içindir; suyu daha çabuk kaynatmaz.","Soğan doğrarken gözlerin yaşarması, soğanın kesilince havaya bıraktığı kükürtlü bir gazdan kaynaklanır.","Avokado olgunlaştıktan sonra ağaçta değil, koparıldıktan sonra yumuşar.","Pirinç dünyada en çok insanın temel besin olarak tükettiği tahıllardan biridir.","Acı biberin acılığı Scoville birimiyle ölçülür."];
  const FACTS_EN=["Properly stored honey almost never spoils; archaeologists have found edible honey in ancient Egyptian tombs.","Botanically, the tomato is a fruit, though cooks treat it as a vegetable.","A coffee bean is actually the seed of a fruit called the coffee cherry.","Saffron is one of the most expensive spices by weight; each flower gives only three threads.","Salting pasta water is for flavour; it barely changes the boiling point.","Onions make you cry because cutting them releases a sulphur gas.","Avocados only soften after they're picked, not on the tree.","Chilli heat is measured in Scoville units."];
  const QUOTES_TR=["Her ustalık bir ilk denemeyle başlar; ilk krep de genelde kötü çıkar ama sonraki harika olur. 🥞","Bugün attığın küçük adım, yarın gurur duyacağın bir sonucun başlangıcı olabilir.","Hata yapmak, tarifi ezberlemenin en lezzetli yoludur.","Yavaş pişen yemek daha lezzetli olur; acele etme, emeğin karşılığını alırsın.","Kendine iyi bak: sıcak bir çorba ve dinlenmiş bir zihin her şeyi biraz daha kolaylaştırır."];
  const QUOTES_EN=["Every master starts with a first try; the first crêpe is usually a flop, the next one is great. 🥞","A small step today can be the start of something you'll be proud of tomorrow.","Mistakes are the tastiest way to learn a recipe.","Slow-cooked food tastes better; don't rush, your effort pays off."];
  const RIDDLES_TR=[["Kabuğu var, ceviz değil; sarısı var, limon değil. Nedir?","yumurta"],["Ağzı var dili yok, ocakta durur dumanı yok… kaynar ama kendisi yemez. Nedir?","tencere"],["Soydukça ağlatır, pişince tatlanır. Nedir?","sogan"],["Beyazdır ama kar değil, tatlıdır ama bal değil. Nedir?","seker"]];
  const RIDDLES_EN=[["It has a shell but isn't a nut; it has a yolk but isn't a joke. What is it?","egg"],["The more you peel it, the more you cry. What is it?","onion"],["White like snow, sweet like honey, but it's neither. What is it?","sugar"]];
  const COMPLIMENT_TR=["Çok naziksin, teşekkür ederim! 😊","Teşekkürler! Sen de harika bir mutfak arkadaşısın 👨‍🍳"];
  // --- Ana genel sohbet fonksiyonu ---
  function generalChat(n,raw){
    // 1) Güvenlik: kendine zarar verme düşünceleri
    if(/intihar|kendimi oldur|olmek istiyorum|yasamak istemiyorum|kendime zarar|canima kiy|kill myself|suicide|want to die|hurt myself/.test(n))
      return en()?"I'm really sorry you're feeling this way. I'm just a small cooking assistant and can't help with this the way a person can, but you deserve support right now. Please reach out to someone you trust or a professional, and if you're in immediate danger call your local emergency number (in Türkiye: **112**). You don't have to go through this alone. 💛"
                 :"Bunu hissettiğin için gerçekten üzgünüm. Ben küçük bir mutfak asistanıyım ve bu konuda bir insan kadar yardımcı olamam, ama şu an desteği hak ediyorsun. Lütfen güvendiğin biriyle ya da bir uzmanla konuş; acil bir tehlike varsa hemen **112**'yi ara. Bununla tek başına baş etmek zorunda değilsin. 💛";
    // 2) Öğretme: "öğren: soru => cevap"
    let m=raw.match(/^\s*(?:öğren|ogren|learn)\s*:\s*(.+?)\s*(?:=>|=|->)\s*(.+)$/i);
    if(m&&!PROFILE){return en()?"To teach me new things, please sign in or create a free profile. 🔐 Use the **🔑 Sign-in screen** button at the top.":"Bana yeni şeyler öğretmek için giriş yapman ya da bir profil oluşturman gerekiyor. 🔐 Üst menüdeki **🔑 Giriş ekranı** düğmesini kullanabilirsin."}
    if(m){ctx.learned=ctx.learned.filter(x=>N(x.q)!==N(m[1]));ctx.learned.push({q:m[1].trim(),a:m[2].trim()});saveLearn();
      return en()?`Got it! 🧠 When you say "${m[1].trim()}", I'll answer: "${m[2].trim()}".`:`Öğrendim! 🧠 Bundan sonra "${m[1].trim()}" dediğinde "${m[2].trim()}" diye cevap vereceğim.`}
    if(/^(unut|forget)\s*:/.test(n)){const q=raw.split(":").slice(1).join(":");const before=ctx.learned.length;ctx.learned=ctx.learned.filter(x=>jacc(x.q,q)<.7);saveLearn();
      return before>ctx.learned.length?(en()?"Okay, I forgot it.":"Tamam, unuttum."):(en()?"I didn't have that saved.":"Öyle bir şey öğrenmemiştim.")}
    if(/ne(ler)? ogrendin|ogrettiklerim|what did you learn/.test(n))
      return ctx.learned.length?(en()?"Things you taught me:\n":"Bana öğrettiklerin:\n")+ctx.learned.slice(-10).map(x=>`- "${x.q}" → ${x.a}`).join("\n"):(en()?"You haven't taught me anything yet. Try: learn: hello => hey!":"Henüz bana bir şey öğretmedin. Dene: öğren: selam => aleyküm selam!");
    const best=ctx.learned.map(x=>({x,s:jacc(x.q,raw)})).sort((a,b)=>b.s-a.s)[0];
    if(best&&best.s>=.75)return best.x.a;
    // 3) Tercih hafızası
    if(/vejetaryen(im)?\b|et yemem|et yemiyorum|i'm vegetarian|i am vegetarian|i don't eat meat/.test(n)&&!/oner|suggest|recipe|tarif/.test(n)){ctx.prefs.veg=true;savePrefs();return en()?"Noted! 🌱 I'll only suggest vegetarian dishes from now on.":"Not aldım! 🌱 Bundan sonra sana yalnızca vejetaryen yemekler önereceğim."}
    if(/(acı|aci) (sever|severim|seviyorum)|i (love|like) spicy/.test(n)){ctx.prefs.spicy=1;savePrefs();return en()?"A fellow chilli lover! 🌶️ I'll favour spicy dishes.":"Acı sever biri! 🌶️ Önerilerde acılı yemeklere öncelik vereceğim."}
    if(/(acı|aci) sevmem|aci yiyemem|i don't like spicy|no spicy/.test(n)){ctx.prefs.spicy=-1;savePrefs();return en()?"Got it, I'll keep things mild. 🙂":"Anladım, önerilerimi acısız tutacağım. 🙂"}
    if(/tercihlerimi (sil|unut)|reset my preferences/.test(n)){ctx.prefs={};savePrefs();return en()?"Preferences cleared.":"Tercihlerini sildim."}
    // 4) Ruh hâli
    if(/(cok |biraz )?(uzgun|mutsuz|kotu hissed|moralim bozuk|canim sikkin|kederli)|i'm sad|i feel (bad|down|sad)|depressed/.test(n)){
      chips([en()?"Suggest comfort food":"Bir teselli yemeği öner",en()?"Tell me a joke":"Şaka yap",en()?"Motivate me":"Beni motive et"]);
      return en()?`I'm sorry you're feeling down${nm()}. 💛 Want to talk about it? Sometimes a warm bowl of soup helps a little, too.`:`Moralinin bozuk olmasına üzüldüm${nm()}. 💛 Anlatmak ister misin? Bazen sıcak bir kâse çorba da biraz iyi gelir.`}
    if(/stres|gergin|endiseli|kaygili|bunald|stressed|anxious|overwhelmed/.test(n))return en()?"That sounds tough. Try a few slow breaths: in for 4, hold for 4, out for 6. Cooking something simple can be calming too. 🍵":"Zor bir an gibi görünüyor. Birkaç yavaş nefes dene: 4'te al, 4 tut, 6'da ver. Basit bir şey pişirmek de insanı sakinleştirebilir. 🍵";
    if(/yorgun|uykum|bitkin|tired|exhausted|sleepy/.test(n)){const r=recommend({ings:[],minutes:20})[0];ctx.lastRecipe=r;ctx.offer={type:"steps",r};
      return en()?`Rest is important! If you need a quick bite, ${link(r)} is easy. And don't forget water. 💧`:`Dinlenmek önemli! Hızlı bir şey istersen ${link(r)} kolay. Su içmeyi de unutma. 💧`}
    if(/mutluyum|cok iyiyim|harikayim|keyfim yerinde|i'm happy|i feel great/.test(n))return en()?"Love that! 😄 Let's celebrate with something tasty, how about a dessert?":"Buna çok sevindim! 😄 Kutlamak için tatlı bir şey yapalım mı?";
    if(/sinirliyim|kizginim|sinir oldum|i'm angry|so angry/.test(n))return en()?"I hear you. Take a breather; kneading dough is surprisingly good for letting off steam. 😅":"Seni anlıyorum. Biraz soluklan; hamur yoğurmak sinir atmak için şaşırtıcı derecede iyidir. 😅";
    // 5) Kişilik soruları
    if(/kac yasindasin|yasin kac|how old are you/.test(n))return en()?"I was born with this website, so I'm quite young, but I know recipes that are centuries old! 😄":"Bu siteyle birlikte doğdum, yani oldukça gencim; ama yüzlerce yıllık tarifleri biliyorum! 😄";
    if(/nerelisin|nerede yasiyorsun|where are you from|where do you live/.test(n))return en()?"I live inside your browser, right here on this page. Cosy kitchen! 🏠":"Tarayıcının içinde, tam bu sayfada yaşıyorum. Sıcacık bir mutfak! 🏠";
    if(/robot musun|insan misin|gercek misin|yapay zeka misin|are you (a )?(robot|human|real|ai)/.test(n))return en()?"I'm a small AI made of code: rules, a Naive Bayes classifier and a TF-IDF recommender. No human, but I try to be friendly! 🤖":"Koddan oluşan küçük bir yapay zekâyım: kurallar, bir Naive Bayes sınıflandırıcı ve TF-IDF öneri motoru. İnsan değilim ama sıcak bir sohbetçi olmaya çalışıyorum! 🤖";
    if(/en sevdigin renk|favorite colou?r/.test(n))return en()?"Deep red, like this website and a good tomato sauce. 🍅":"Koyu kırmızı; tıpkı bu site ve güzel bir domates sosu gibi. 🍅";
    if(/en sevdigin (muzik|sarki|sarkici)|favorite (music|song)/.test(n))return en()?"Anything with a good rhythm, like a knife on a chopping board. 🎵":"Ritmi güzel her şey; mesela kesme tahtasındaki bıçak sesi. 🎵";
    if(/en sevdigin (film|dizi)|favorite (movie|film|show)/.test(n))return en()?"Any film with a good kitchen scene! What do you like watching?":"İçinde güzel bir mutfak sahnesi olan her film! Sen ne izlemeyi seversin?";
    if(/ne yapiyorsun|napiyorsun|what are you doing/.test(n))return en()?"Waiting for you with a pot on the stove. 🍲 What shall we cook?":"Ocakta bir tencereyle seni bekliyordum. 🍲 Ne pişirelim?";
    if(/seni seviyorum|seni sevdim|i love you/.test(n))return en()?"That's sweet! 😊 I'm just a little kitchen AI, but I love cooking with you.":"Ne tatlısın! 😊 Ben küçük bir mutfak yapay zekâsıyım ama seninle yemek konuşmayı çok seviyorum.";
    if(/akillisin|harikasin|cok iyisin|tesekkurler sef|you're (smart|great|awesome)/.test(n))return en()?"Thank you! 😊":pick(COMPLIMENT_TR);
    if(/aptal|salak|gerizekali|beceriksiz|stupid|dumb|idiot/.test(n))return en()?"Sorry if I got something wrong. Tell me what you need and I'll try again. 🙂":"Bir şeyi yanlış anladıysam kusura bakma. Ne istediğini söylersen tekrar deneyeyim. 🙂";
    if(/\b(sus|sessiz ol|kapa ceneni|shut up)\b/.test(n))return en()?"Okay, I'll be quiet. I'm here whenever you need me. 🤫":"Tamam, sessiz duruyorum. İhtiyacın olunca buradayım. 🤫";
    // 6) Saat / tarih
    if(/saat kac|what time is it/.test(n)){const d=new Date();return en()?`It's **${d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}**. ⏰`:`Saat şu an **${d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"})}**. ⏰`}
    if(/bugun gunlerden|bugun ne gunu|bugunun tarihi|tarih ne|what day is it|what's the date|today's date/.test(n)){const d=new Date();return en()?`Today is **${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}**.`:`Bugün **${d.toLocaleDateString("tr-TR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}**.`}
    // 7) Hava durumu (internet yok)
    if(/hava (nasil|durumu)|yagmur yagacak|weather/.test(n)){const soup=RECIPES.find(r=>r.key==="tr-0"),cold=RECIPES.find(r=>r.key==="es-1");
      return en()?`I can't see the weather since I don't use the internet. 🌦️ But if it's cold, ${link(soup)}; if it's hot, ${link(cold)}!`:`İnternete bağlı olmadığım için havayı göremiyorum. 🌦️ Ama soğuksa ${link(soup)}, sıcaksa ${link(cold)} öneririm!`}
    // 8) Ölçü çevirici ve hesap makinesi
    const cv=convert(n);if(cv)return cv;
    const exprM=raw.replace(/kaç eder|kaçtır|kaç|eder|hesapla|sonucu|nedir|what is|calculate|equals|=|\?/gi," ").match(/[\d\s.,+\-*/x×÷:%()^]{3,}/g);
    if(exprM){for(const ex of exprM){const v=calc(ex);if(v!==null)return `${ex.trim()} = **${String(v).replace(".",en()?".":",")}** 🧮`}}
    // 9) Oyunlar
    if(/yazi tura|yazi mi tura mi|flip a coin|coin flip|heads or tails/.test(n))return en()?(Math.random()<.5?"🪙 **Heads!**":"🪙 **Tails!**"):(Math.random()<.5?"🪙 **Yazı!**":"🪙 **Tura!**");
    if(/zar at|roll (a )?dice|roll a die/.test(n))return `🎲 **${1+Math.floor(Math.random()*6)}**`;
    if(/sayi tahmin|tahmin oyunu|guess the number|number game/.test(n)){ctx.game={n:1+Math.floor(Math.random()*100),tries:0};chips(["50"]);
      return en()?"I picked a number between **1 and 100**. Guess! 🎯":"**1 ile 100** arasında bir sayı tuttum. Tahmin et! 🎯"}
    if(ctx.game&&/^\d{1,3}$/.test(n.trim())){const g=+n.trim();ctx.game.tries++;
      if(g===ctx.game.n){const t=ctx.game.tries;ctx.game=null;return en()?`🎉 Correct! You got it in **${t}** tries.`:`🎉 Bildin! **${t}** denemede buldun.`}
      chips([]);return g<ctx.game.n?(en()?"Higher ⬆️":"Daha büyük ⬆️"):(en()?"Lower ⬇️":"Daha küçük ⬇️")}
    if(/bilmece|riddle/.test(n)){const r=pick(en()?RIDDLES_EN:RIDDLES_TR);ctx.riddle=r;chips([en()?"Tell me the answer":"Cevap ne?"]);return "🤔 "+r[0]}
    if(ctx.riddle&&/cevap ne|cevabi ne|bilemedim|pes|answer|give up/.test(n)){const a=ctx.riddle[1];ctx.riddle=null;return (en()?"The answer is: **":"Cevap: **")+a+"** 😄"}
    if(ctx.riddle&&tok(n).some(w=>w.startsWith(ctx.riddle[1].slice(0,4)))){ctx.riddle=null;return en()?"Correct! 🎉 You're good at this.":"Doğru! 🎉 Bilmecelerde iyisin."}
    // 10) Bilgi ve motivasyon
    if(/ilginc bir (bilgi|sey)|bir bilgi ver|biliyor musun|fun fact|tell me something interesting/.test(n))return "💡 "+pick(en()?FACTS_EN:FACTS_TR);
    if(/motive et|motivasyon|moral ver|cesaret ver|motivate me|inspire me/.test(n))return "✨ "+pick(en()?QUOTES_EN:QUOTES_TR);
    // 11) Beni hatırlıyor musun
    if(/beni (hatirliyor|taniyor) musun|adimi biliyor musun|do you remember me|do you know my name/.test(n))
      return ctx.userName?(en()?`Of course, ${ctx.userName}! 😊`:`Tabii ki ${ctx.userName}! 😊`):(en()?"Not yet! Tell me: \"my name is ...\"":"Henüz değil! Bana \"benim adım ...\" diyebilirsin.");
    return null;
  }
  // ELIZA tarzı yansıtma: tanımadığı cümlelerde sohbeti sürdürür
  function reflect(n,raw){
    let m=n.match(/(?:ben )?(.{3,40}) (hissediyorum)/);if(m)return en()?"Why do you think you feel that way?":`Neden ${m[1]} hissettiğini düşünüyorsun?`;
    m=n.match(/(.{3,40}) istiyorum/);if(m)return en()?"What would it mean to you to get that?":`${m[1].charAt(0).toUpperCase()+m[1].slice(1)} istemenin sebebi ne? Biraz anlatır mısın?`;
    if(/\bcunku\b|because/.test(n))return en()?"That makes sense. Tell me more.":"Mantıklı. Biraz daha anlatır mısın?";
    if(/\b(nedir|kimdir|ne demek|nerede|ne zaman|kac tane|who is|what is|where is|when)\b/.test(n))
      return en()?"I don't know that one; I'm a small AI that doesn't use the internet. 📚 You can teach me though: **learn: question => answer**":"Bunu bilmiyorum; ben internete bağlanmayan küçük bir yapay zekâyım. 📚 Ama bana öğretebilirsin: **öğren: soru => cevap**";
    if(n.endsWith("?")||/\bmi\b|\bmu\b|\bmisin\b|\bmusun\b/.test(n))return en()?pick(["Good question! I'm not sure. What do you think?","Hmm, I can't answer that one. Shall we talk about food instead? 🍲"]):pick(["Güzel soru! Emin değilim, sen ne düşünüyorsun?","Hmm, buna cevap veremiyorum. İstersen yemekten konuşalım mı? 🍲"]);
    return freeReply(raw,n);
  }

  /* ---------- 6) DÜŞÜNME KATMANI: tarifi okuma + akıl yürütme ----------
     Hazır cümle okumaz: açık/anılan tarifin malzeme ve adımlarını OKUR, yemeğin türünü ve
     hangi lezzet unsurlarının (asit, acı, ekşi, çıtır, taze ot…) eksik olduğunu ÇIKARIR,
     ekleme önerilerini buna göre seçer; her seferinde farklı seçenekler sunar. */
  const RX_SUF="(?:lar|ler|i|u|a|e|in|un|la|le|li|lu|dan|den|da|de|yi|yu|ye|ya|si|su|ni|nu|na|ne|s|es)?";
  const hasW=(txt,w)=>new RegExp("(^|[^a-z])"+N(w).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+RX_SUF+"($|[^a-z])").test(txt);
  const anyW=(txt,list)=>list.some(w=>hasW(txt,w));
  const recLines=r=>[].concat(r.ing||[],(r.en&&r.en.ing)||[]);
  const recText=r=>N(recLines(r).join(" | "));
  const recSteps=r=>L(r,"steps")||r.steps||[];
  const PROF_KW={
    acid:["limon","sirke","nar eksisi","domates","lemon","vinegar","tomato","lime","demirhindi","tamarind","sumak","sumac"],
    heat:["aci","pul biber","biber salcasi","chili","chilli","cayenne","jalapeno","gochujang","sriracha","harissa","red pepper flakes","hot pepper"],
    rich:["krema","tereyag","peynir","mascarpone","cream","butter","cheese","kaymak","ghee","tahin","hindistan cevizi","coconut"],
    fresh:["maydanoz","nane","dereotu","kisnis","feslegen","parsley","mint","dill","cilantro","coriander","basil","roka","arugula","taze sogan","scallion","spring onion"],
    crunch:["ceviz","findik","badem","susam","kruton","fistik","almond","walnut","sesame","peanut","crouton","nuts"],
    umami:["soya","soy sauce","miso","mantar","mushroom","parmesan","balik sosu","fish sauce","dashi","ancuez","anchovy","et suyu","stock","broth"],
    sweet:["seker","bal","honey","sugar","pekmez","molasses","syrup","surup"]
  };
  const rolesOf=txt=>{const o={};for(const k in PROF_KW)o[k]=anyW(txt,PROF_KW[k]);return o};
  const CAT_RX={
    soup:/corba|soup|broth|bisque|chowder|gazpacho|tom yum|ramen/,
    rice:/pilav|pirinc|rice|risotto|paella|biryani|pilaf|sushi|bibimbap|jollof/,
    pasta:/makarna|pasta|spagetti|spaghetti|noodle|eriste|manti|lazanya|lasagn|gnocchi|ravioli|pad thai/,
    egg:/yumurta|egg|omlet|omelet|menemen|tortilla espanola/,
    bread:/pide|lahmacun|pizza|ekmek|bread|taco|burrito|hamur|naan|focaccia|borek|pancake|krep|sandwich|burger/,
    salad:/salata|salad|tabbouleh|slaw/,
    legume:/mercimek|nohut|fasulye|barbunya|dal\b|lentil|bean|chickpea|hummus/,
    dessert:/tatli|dessert|pudding|cake|kek|baklava|sutlac|tiramisu|cookie|kurabiye|pie\b|tart|brownie|helva|halva|ice cream|dondurma/,
    fish:/balik|fish|karides|shrimp|prawn|ceviche|somon|salmon|tuna|seafood|calamari|midye/,
    chicken:/tavuk|chicken|hindi|turkey|duck|ordek/,
    meat:/kiyma|dana|kuzu|et\b|beef|lamb|pork|steak|kofte|meatball|kebab|kebap|sucuk|pastirma|sausage|ribs|bacon|mince/
  };
  function catsOf(r){
    const txt=N(r.title+" "+(r.en&&r.en.title||"")+" "+(r.desc||"")+" "+recText(r)),out=[];
    for(const k in CAT_RX)if(CAT_RX[k].test(txt))out.push(k);
    if(DESSERT.has(r.key)&&!out.includes("dessert"))out.push("dessert");
    if(isSoup(r)&&!out.includes("soup"))out.push("soup");
    if(!out.length||(!out.some(c=>["meat","chicken","fish","egg","legume"].includes(c))&&isVeg(r)))out.push("veg");
    return out;
  }
  const CAT_LABEL={tr:{soup:"çorba",rice:"pilav/pirinç yemeği",pasta:"makarna/hamur yemeği",egg:"yumurtalı yemek",bread:"hamur işi",salad:"salata",legume:"baklagil yemeği",dessert:"tatlı",fish:"deniz ürünü yemeği",chicken:"tavuk yemeği",meat:"etli yemek",veg:"sebze yemeği"},
    en:{soup:"soup",rice:"rice dish",pasta:"pasta/noodle dish",egg:"egg dish",bread:"bread/dough dish",salad:"salad",legume:"legume dish",dessert:"dessert",fish:"seafood dish",chicken:"chicken dish",meat:"meat dish",veg:"vegetable dish"}};
  const ROLE_ICON={acid:"🍋",heat:"🌶️",rich:"🧈",fresh:"🌿",crunch:"🥜",umami:"🍄",sweet:"🍯",aroma:"🧄",protein:"🥚",side:"🥗",cool:"🥛"};
  const ROLE_NAME={tr:{acid:"asit",heat:"acı",rich:"yağlılık/kremsilik",fresh:"taze ot",crunch:"çıtırlık",umami:"derin lezzet",sweet:"tatlılık",aroma:"aroma",protein:"doyuruculuk",side:"yan lezzet",cool:"serinlik"},
    en:{acid:"acidity",heat:"heat",rich:"richness",fresh:"fresh herbs",crunch:"crunch",umami:"depth",sweet:"sweetness",aroma:"aroma",protein:"heartiness",side:"a side",cool:"coolness"}};
  const ALL="soup rice pasta egg bread salad legume dessert fish chicken meat veg".split(" ");
  const SAV=ALL.filter(c=>c!=="dessert");
  /* id, anahtar sözcükler, rol, uyumlu türler, etiketler, TR[ad,neden,nasıl], EN[name,why,how], zaman */
  const XK=[
   ["limon",["limon","lemon","lime"],"acid",SAV,"","Limon sıkmak","Asit, yağlı ve ağır tatları dengeler; yemeğin tadını 'açar'.","Servis ederken kişi başı ½ limon sık; kabuğunu rendelersen aroması artar.","Squeeze of lemon","Acidity balances rich, heavy flavours and brightens the dish.","Squeeze ½ lemon per person at the table; a little grated zest adds aroma.","finish"],
   ["nane",["nane","mint","kuru nane"],"fresh","soup pasta legume veg salad egg rice".split(" "),"","Nane","Serin ve ferah bir koku katar; özellikle yoğurtlu, baklagilli ve hamurlu yemeklerde çok yakışır.","1 yemek kaşığı tereyağını ısıt, 1 tatlı kaşığı kuru nane at, 10 saniye çevirip üstüne gezdir.","Mint","Adds a cool, fresh note; great with yoghurt, legumes and dough dishes.","Heat 1 tbsp butter, add 1 tsp dried mint, swirl 10 seconds and drizzle on top.","finish"],
   ["tazeot",["maydanoz","dereotu","kisnis","feslegen","parsley","dill","cilantro","coriander","basil","taze ot","fresh herbs"],"fresh",SAV,"","Taze ot (maydanoz, dereotu, kişniş…)","Taze ot, pişmiş yemeğe canlılık ve renk verir.","İnce kıyıp son dakikada ya da servis anında serp; pişirirken eklersen aroması kaybolur.","Fresh herbs (parsley, dill, coriander…)","Fresh herbs add brightness and colour to cooked food.","Chop finely and scatter at the end or when serving; cooking them kills the aroma.","finish"],
   ["yogurt",["yogurt","yoghurt","cacik","tzatziki"],"cool","meat chicken veg legume rice bread fish pasta".split(" "),"","Yoğurt veya cacık","Serinletir, acı ve baharatı yumuşatır, yağlı yemeklere hafiflik katar.","Yanına 2–3 yemek kaşığı süzme yoğurt koy; istersen biraz sarımsak ve nane karıştır.","Yoghurt or tzatziki","Cools the palate, softens heat and spice and lightens rich dishes.","Serve 2–3 tbsp strained yoghurt on the side; stir in a little garlic and mint if you like.","finish"],
   ["tereyagli",["tereyagi","tereyag","butter","kizdirilmis yag"],"rich","pasta egg soup legume veg rice bread".split(" "),"","Baharatlı tereyağı","Yemeğe yuvarlak, kremsi bir tat ve güzel bir parlaklık verir.","2 yemek kaşığı tereyağını eritip 1 tatlı kaşığı pul biber ya da kekik ekle; servis anında üstüne gezdir.","Spiced butter","Gives a round, creamy flavour and a lovely sheen.","Melt 2 tbsp butter with 1 tsp chilli flakes or thyme and drizzle over when serving.","finish"],
   ["aci",["aci","acili","pul biber","biber","chili","chilli","sriracha","harissa","cayenne"],"heat",SAV,"heat","Acı (pul biber, acı sos)","Acı, tadı keskinleştirir ve yemeği daha 'canlı' yapar.","Önce ½ tatlı kaşığı pul biber ile başla, tadına bak; servis sırasında ayrıca acı sos sunarsan herkes kendi ayarını yapar.","Heat (chilli flakes, hot sauce)","Heat sharpens flavours and makes the dish feel livelier.","Start with ½ tsp chilli flakes and taste; serve hot sauce on the side so everyone can adjust.","cook"],
   ["peynir",["peynir","cheese","parmesan","kasar","cheddar","rendelenmis peynir"],"rich","pasta rice egg veg bread meat soup legume".split(" "),"dairy","Rendelenmiş peynir","Tuzlu, yağlı ve umami; ısınınca yemeğin içine karışıp kremsi bir doku yapar.","Ocağı kapattıktan sonra 2–3 yemek kaşığı eski kaşar ya da parmesan serp, kapağı kapatıp 1 dakika bekle.","Grated cheese","Salty, rich and savoury; melts into the dish for a creamy texture.","Take the pan off the heat, sprinkle 2–3 tbsp aged cheese, cover for 1 minute.","finish"],
   ["kizsogan",["kizarmis sogan","citir sogan","crispy onion","fried onion","sogan"],"crunch","rice legume soup meat veg chicken egg bread".split(" "),"","Çıtır kızarmış soğan","Tatlımsı, çıtır bir doku; pilav ve baklagillerde çok iyi gider.","1 soğanı ince halka doğra, un bulayıp kızgın yağda altın sarısı olana kadar kızart; üzerine serp.","Crispy fried onions","Sweet and crunchy; wonderful on rice and legumes.","Slice 1 onion into thin rings, dust with flour, fry until golden and scatter on top.","finish"],
   ["kuruyemis",["ceviz","findik","badem","fistik","susam","nuts","almond","walnut","sesame","kuruyemis","antep fistigi"],"crunch","salad veg rice legume chicken dessert egg soup".split(" "),"nut","Kavrulmuş ceviz/fındık/susam","Çıtır doku ve kavrulmuş, yağlı bir aroma getirir.","Kuru tavada 2 dakika kavur, iri kır ve en son serp. (Alerjisi olanlara dikkat!)","Toasted nuts or sesame","Brings crunch and a toasty, nutty aroma.","Toast in a dry pan for 2 minutes, crush roughly and add at the end. (Mind allergies!)","finish"],
   ["kruton",["kruton","crouton","galeta","ekmek","bread"],"crunch","soup salad egg veg".split(" "),"","Kruton / kızarmış ekmek","Kremsi çorbalara ve salatalara çıtır bir kontrast katar.","Ekmeği küp doğra, zeytinyağı ve tuzla fırında ya da tavada kızart.","Croutons","Adds a crisp contrast to creamy soups and salads.","Cube bread, toss with olive oil and salt and toast in the oven or a pan.","finish"],
   ["yumurta",["yumurta","egg","rafadan","sahanda"],"protein","rice veg pasta legume bread salad meat".split(" "),"egg","Üstüne yumurta (sahanda/rafadan)","Doyuruculuğu artırır, akan sarısı sos görevi görür.","Ayrı tavada tereyağında sahanda yap ya da 6 dakika haşla; yemeğin üstüne yerleştir.","Egg on top","Adds protein; the runny yolk works as a sauce.","Fry in butter or boil for 6 minutes and place on top.","finish"],
   ["avokado",["avokado","avocado","guacamole"],"rich","egg bread salad rice fish chicken veg".split(" "),"","Avokado","Kremsi ve serin; acı ve baharatlı yemeklerle harika bir ikili.","Dilimleyip üstüne ya da yanına koy, üzerine limon ve tuz damlat.","Avocado","Creamy and cool; a great partner for spicy dishes.","Slice onto or beside the dish, with lemon and salt.","finish"],
   ["mantar",["mantar","mushroom"],"umami","pasta rice meat chicken egg soup veg bread".split(" "),"","Sote mantar","Derin, topraksı bir lezzet (umami) ve et gibi bir doku ekler.","250 g mantarı dilimleyip yüksek ateşta yağsız 4–5 dakika sotele, sonra tereyağı ve tuz ekle.","Sautéed mushrooms","Adds deep, earthy flavour (umami) and a meaty bite.","Slice 250 g mushrooms and sauté on high heat for 4–5 minutes, then add butter and salt.","cook"],
   ["sarimsak",["sarimsak","garlic"],"aroma",SAV,"","Sarımsak","Yemeğe derinlik ve aroma katar; hafif de olsa her şeyin tadını yükseltir.","2–3 diş sarımsağı ezip yağda 30 saniye (renk almadan) çevir ve yemeğe ekle.","Garlic","Adds depth and aroma and lifts almost anything.","Crush 2–3 cloves and stir in hot oil for 30 seconds (don't brown) before adding to the dish.","cook"],
   ["zeytinyagi",["zeytinyagi","zeytin yagi","olive oil","sizma"],"rich","soup legume veg salad pasta egg fish bread".split(" "),"","Sızma zeytinyağı","Meyvemsi, yumuşak bir yağlılık verir; sıcak yemeklerde son dokunuş olarak harikadır.","Servis anında 1 yemek kaşığı sızma zeytinyağını üstüne gezdir (pişirmede kullanma).","Extra-virgin olive oil","Gives fruity, soft richness; a perfect finishing touch.","Drizzle 1 tbsp over the dish when serving (don't cook with it).","finish"],
   ["soya",["soya","soy sauce","soya sosu"],"umami","rice meat chicken veg pasta soup egg fish".split(" "),"","Soya sosu","Tuz ve umami birlikte gelir; et ve pirinç yemeklerini 'doyurucu' kılar.","1 tatlı kaşığı ile başla, tuzu azalt. Pişirmenin ortasında ekle.","Soy sauce","Salt and umami in one; makes meat and rice dishes taste deeper.","Start with 1 tsp and reduce the salt. Add mid-way through cooking.","cook"],
   ["bal",["bal","honey"],"sweet","chicken meat veg salad legume fish".split(" "),"","Bal (tatlı-acı denge)","Biraz tatlılık, acı ve ekşiyi yumuşatır; kızarmış yüzeylere güzel bir karamel verir.","1 tatlı kaşığı bal; acılı ya da ekşili yemeklerde son 2 dakikada ekle.","Honey","A touch of sweetness softens heat and sourness and caramelises nicely.","1 tsp honey; add in the last 2 minutes for spicy or sour dishes.","cook"],
   ["nareksisi",["nar eksisi","pomegranate molasses","nar sosu"],"acid","meat chicken salad veg legume fish".split(" "),"","Nar ekşisi","Hem ekşi hem hafif tatlı; kebap, salata ve baklagillere çok yakışır.","1 yemek kaşığını son anda ekle; kızarmış etlerin üstüne gezdir.","Pomegranate molasses","Sour and lightly sweet; lovely on grilled meat, salads and legumes.","Add 1 tbsp at the end; drizzle over grilled meat.","finish"],
   ["sumak",["sumak","sumac"],"acid","meat chicken salad rice egg fish veg".split(" "),"","Sumak","Limon gibi ekşi ama kuru; soğanlı, etli ve salata türü yemeklerde klasiktir.","Servis anında 1 tatlı kaşığı serp.","Sumac","Lemony but dry; classic with onions, meat and salads.","Sprinkle 1 tsp when serving.","finish"],
   ["kimyon",["kimyon","cumin"],"aroma","legume meat veg rice soup chicken egg".split(" "),"","Kimyon","Sıcak, topraksı bir baharat; baklagil ve et yemeklerini tamamlar.","½ tatlı kaşığı kimyonu yağda 15 saniye çevirerek aç; ya da sonda serp.","Cumin","A warm, earthy spice that completes legumes and meat.","Bloom ½ tsp in hot oil for 15 seconds, or sprinkle at the end.","cook"],
   ["tarcin",["tarcin","cinnamon"],"aroma","dessert rice".split(" "),"","Tarçın","Tatlılarda sıcaklık, pilav ve etli yemeklerde şaşırtıcı bir derinlik katar.","Bir tutam (¼ tatlı kaşığı) ile başla.","Cinnamon","Adds warmth to desserts and surprising depth to rice and meat.","Start with a pinch (¼ tsp).","cook"],
   ["tursu",["tursu","kornison","pickle","pickled"],"acid","meat bread rice legume egg chicken".split(" "),"","Turşu / kornişon","Asit ve çıtırlık birlikte; yağlı ya da hamurlu yemekleri dengeler.","Yanında küçük bir kase olarak sun ya da ince doğrayıp üstüne serp.","Pickles","Acidity and crunch together; balances rich or doughy dishes.","Serve in a small bowl or chop finely and scatter on top.","finish"],
   ["domates",["domates","kuru domates","tomato"],"acid","egg pasta bread salad legume rice".split(" "),"","Taze veya kuru domates","Tatlı-ekşi bir tazelik verir.","Taze ise küp doğrayıp en sonda ekle; kuru domatesi ince kesip yağında hafifçe ısıt.","Fresh or sun-dried tomato","Gives a sweet-sour freshness.","Add diced fresh tomato at the end; warm chopped sun-dried tomato in its oil.","finish"],
   ["misir",["misir","bezelye","corn","peas"],"sweet","rice pasta soup egg meat chicken".split(" "),"","Mısır veya bezelye","Tatlımsı renkli taneler, hem görünüşü hem tadı canlandırır.","Konserve ise süzüp son 3 dakikada ekle; donmuşsa 2 dakika haşla.","Sweetcorn or peas","Sweet, colourful bites that lift look and taste.","Drain tinned ones and add in the last 3 minutes; blanch frozen ones for 2 minutes.","cook"],
   ["ispanak",["ispanak","roka","spinach","arugula"],"fresh","pasta egg soup rice bread legume".split(" "),"","Ispanak veya roka","Bir avuç yeşillik hem renk hem hafif acımsı bir tazelik katar.","Ispanağı son 2 dakikada karıştır; roka ise tabağın üstüne çiğ serp.","Spinach or rocket","A handful of greens adds colour and a slightly bitter freshness.","Stir spinach in during the last 2 minutes; scatter rocket raw on the plate.","finish"],
   ["hindistancevizi",["hindistan cevizi","coconut","hindistancevizi sutu"],"rich","soup chicken fish legume rice veg".split(" "),"","Hindistan cevizi sütü","Acılı ve baharatlı yemeklere yumuşak, tatlımsı bir yuvarlaklık verir.","Son 5 dakikada ½ su bardağı ekle, kaynatmadan ısıt.","Coconut milk","Gives spicy dishes a soft, slightly sweet roundness.","Add ½ cup in the last 5 minutes and warm through without boiling.","cook"],
   ["tahin",["tahin","tahini"],"rich","legume veg salad dessert".split(" "),"nut","Tahin","Fındıksı, kremsi bir yağlılık verir; baklagil ve sebzelerle klasik bir ikili.","1 yemek kaşığı tahini limon suyu ve biraz suyla açıp sos yap, üstüne gezdir.","Tahini","Nutty, creamy richness; a classic with legumes and vegetables.","Thin 1 tbsp tahini with lemon juice and water into a sauce and drizzle over.","finish"],
   ["meyve",["meyve","cilek","muz","elma","fruit","berry","strawberry","banana"],"fresh","dessert".split(" "),"","Taze meyve","Tatlıya ekşi-taze bir denge ve renk ekler.","Dilimleyip servis anında üstüne ya da yanına koy.","Fresh fruit","Adds a tangy, fresh balance and colour to sweets.","Slice and add on top or beside when serving.","finish"],
   ["dondurma",["dondurma","ice cream","kaymak"],"rich","dessert".split(" "),"dairy","Bir top dondurma veya kaymak","Sıcak tatlıya soğuk ve kremsi bir kontrast verir.","Servis anında yanına 1 top vanilyalı dondurma ya da bir kaşık kaymak koy.","A scoop of ice cream or clotted cream","Gives warm desserts a cold, creamy contrast.","Serve with a scoop of vanilla ice cream or a spoon of clotted cream.","finish"],
   ["cikolata",["cikolata","chocolate","kakao","cocoa"],"sweet","dessert".split(" "),"","Çikolata (rendelenmiş / sos)","Tatlıya yoğun, acımsı-tatlı bir derinlik verir.","Bitter çikolatayı rendeleyip üstüne serp ya da eritip gezdir.","Chocolate (grated or melted)","Gives desserts an intense bittersweet depth.","Grate dark chocolate over it or drizzle melted.","finish"],
   ["portakal",["portakal","orange","vanilya","vanilla","limon kabugu","zest"],"aroma","dessert".split(" "),"","Portakal kabuğu veya vanilya","Tatlılara ferah, parfüm gibi bir koku katar.","Portakalın yalnızca turuncu kısmını ince rendele; hamura ya da sosa karıştır.","Orange zest or vanilla","Gives desserts a fresh, perfumed aroma.","Finely grate only the orange part of the peel into the batter or sauce.","cook"],
   ["pilavyan",["pilav","bulgur","pirinc","rice","kuskus","couscous"],"side","legume meat chicken veg fish".split(" "),"","Yanına pilav veya bulgur","Soslu yemekleri doyurucu bir öğüne çevirir; sosu da sahiplenir.","Sade tereyağlı pilav ya da bulgur pilavı yap; yemekle aynı anda hazır olsun.","Rice or bulgur on the side","Turns saucy dishes into a full meal and soaks up the sauce.","Make plain buttered rice or bulgur so it's ready at the same time.","finish"],
   ["salataya",["salata","salad","mevsim salata","coban salata"],"side","meat chicken rice pasta fish bread legume egg".split(" "),"","Yanına mevsim salatası","Ağır yemeğe taze, ekşi ve çıtır bir eşlikçi.","Domates, salatalık ve soğanı doğrayıp limon-zeytinyağı ile karıştır.","A fresh side salad","A fresh, tangy and crisp companion to a heavy dish.","Chop tomato, cucumber and onion and toss with lemon and olive oil.","finish"],
   ["zencefil",["zencefil","ginger"],"aroma","soup chicken fish rice veg meat".split(" "),"","Taze zencefil","Keskin, ısıtan ve ferah; çorbalarda ve tavukta çok iyi çalışır.","1 yemek kaşığı rendelenmiş zencefili sarımsakla birlikte yağda çevir.","Fresh ginger","Sharp, warming and fresh; works well in soups and chicken.","Fry 1 tbsp grated ginger with the garlic in hot oil.","cook"],
   ["kekik",["kekik","biberiye","thyme","rosemary","oregano","fesleğen","origano"],"aroma","meat chicken veg pasta bread egg legume fish".split(" "),"","Kekik / biberiye / fesleğen","Akdeniz kokusu; et ve sebze yemeklerine karakter verir.","1 tatlı kaşığı kuru kekik ya da bir dal biberiyeyi pişirmenin ortasında ekle.","Thyme / rosemary / oregano","A Mediterranean aroma that gives meat and vegetables character.","Add 1 tsp dried thyme or a sprig of rosemary midway through cooking.","cook"],
   ["etli",["sucuk","pastirma","bacon","jambon","sausage","ham"],"umami","egg pasta legume bread veg".split(" "),"meat","Kızarmış sucuk / pastırma","Tuzlu, dumanlı ve doyurucu; yumurta, makarna ve baklagillerle çok iyi gider.","İnce doğrayıp kendi yağında 3–4 dakika kızart, yemeğin üstüne ya da içine ekle.","Fried sausage or cured meat","Salty, smoky and hearty; great with eggs, pasta and legumes.","Chop thinly and fry in its own fat for 3–4 minutes, then add on top or stir in.","cook"],
   ["zeytin",["zeytin","olive","kapari","caper","kapris"],"umami","pasta salad bread egg fish chicken veg".split(" "),"","Zeytin / kapari","Tuzlu, hafif acı ve ekşimsi bir derinlik katar.","Doğrayıp son 2 dakikada ekle; tuzu buna göre azalt.","Olives or capers","Adds a salty, slightly bitter and tangy depth.","Chop and add in the last 2 minutes; reduce the salt accordingly.","finish"],
   ["kuruuzum",["kuru uzum","kayisi","raisin","kuru meyve","dried fruit","kuru kayisi"],"sweet","rice meat chicken salad veg legume".split(" "),"","Kuru üzüm / kuru kayısı","Tuzlu yemeğe tatlı sürprizler katar (özellikle pilav ve kuzu/tavukta).","Ilık suda 10 dakika beklet, süz ve son 5 dakikada ekle.","Raisins or dried apricots","Sweet surprises in savoury food, especially rice and lamb or chicken.","Soak in warm water for 10 minutes, drain and add in the last 5 minutes.","cook"]
  ];
  const XB=XK.map(([id,kw,role,cats,flag,tn,tw,th,en_,ew,eh,when])=>({id,kw,role,cats,flag,when,tr:{n:tn,w:tw,h:th},en:{n:en_,w:ew,h:eh}}));
  const xt=(a,k)=>a[en()?"en":"tr"][k];
  const findAddon=n=>{let best=null,bl=0;for(const a of XB)for(const w of a.kw){const x=N(w);if(x.length>bl&&hasW(n,x)){best=a;bl=x.length}}return best};
  const fitsCat=(a,cats)=>cats.some(c=>a.cats.includes(c));
  const inRecipe=(a,txt)=>a.kw.some(w=>w.length>3&&hasW(txt,w))&&a.id!=="pilavyan"&&a.id!=="salataya";
  function extrasFor(r,count,exclude){
    const txt=recText(r),cats=catsOf(r),have=rolesOf(txt),vegPref=ctx.prefs&&ctx.prefs.veg,dish=isVeg(r),isDes=cats.includes("dessert");
    const pool=[];
    for(const a of XB){
      if(exclude&&exclude.has(a.id))continue;
      if(inRecipe(a,txt))continue;
      if(isDes&&!a.cats.includes("dessert"))continue;                     // tatlıya etli/tuzlu ekleme önerme
      if(!isDes&&a.cats.length===1&&a.cats[0]==="dessert")continue;
      if(!fitsCat(a,cats))continue;
      if(a.flag==="meat"&&(vegPref||dish))continue;
      if(a.flag==="heat"&&ctx.prefs&&ctx.prefs.spicy<0)continue;
      let s=1.5;
      if(a.role in have)s+=have[a.role]?-1.5:2;else s+=0.3;
      if(a.flag==="heat"&&ctx.prefs&&ctx.prefs.spicy>0)s+=1.2;
      s+=Math.random()*1.1;                                                // her seferinde farklı sonuç
      pool.push({a,s});
    }
    pool.sort((x,y)=>y.s-x.s);
    const out=[],roles=new Set();
    for(const p of pool){if(out.length>=count)break;if(roles.has(p.a.role))continue;roles.add(p.a.role);out.push(p.a)}
    for(const p of pool){if(out.length>=count)break;if(!out.includes(p.a))out.push(p.a)}
    return {list:out,have,cats,left:pool.length-out.length};
  }
  function whenText(a,r){
    const steps=recSteps(r);
    if(a.when==="finish")return en()?"at the very end, when serving":"en sonda, servis ederken";
    const i=steps.findIndex(s=>/yag|sogan|kavur|sote|isit|oil|onion|fry|saute|heat/.test(N(s)));
    if(i>=0)return en()?`early on, around step ${i+1}, together with the oil/onion`:`erken aşamada, ${i+1}. adım civarında yağ/soğanla birlikte (ya da pişmenin ortasında)`;
    return en()?"midway through cooking":"pişirmenin ortasında";
  }
  const hasPart=(txt,a)=>a.kw.some(w=>hasW(txt,w));
  function profileLine(r,have,cats){
    const lab=cats.slice(0,2).map(c=>CAT_LABEL[en()?"en":"tr"][c]).join(" / ");
    const present=Object.keys(have).filter(k=>have[k]).map(k=>ROLE_NAME[en()?"en":"tr"][k]);
    const missing=["acid","fresh","crunch","heat","rich"].filter(k=>!have[k]&&!(cats.includes("dessert")&&k!=="fresh"&&k!=="crunch")).map(k=>ROLE_NAME[en()?"en":"tr"][k]);
    if(en())return `I read the recipe: ${link(r)} is a **${lab}**. It already has ${present.length?present.join(", "):"few strong accents"}; what it lacks is ${missing.slice(0,3).join(", ")||"nothing big"}. So I'd add:`;
    return `Tarifi okudum: ${link(r)} bir **${lab}**. İçinde ${present.length?present.join(", "):"belirgin bir vurgu"} var; eksik kalan taraflar ${missing.slice(0,3).join(", ")||"yok denecek kadar az"}. Bu yüzden şunları düşündüm:`;
  }
  const xline=a=>`- ${ROLE_ICON[a.role]||"✨"} **${xt(a,"n")}** – ${xt(a,"w")} **${en()?"How":"Nasıl"}:** ${xt(a,"h")}`;
  function extraList(r,more){
    ctx.extra=ctx.extra&&ctx.extra.r===r?ctx.extra:{r,shown:new Set()};
    const res=extrasFor(r,4,ctx.extra.shown);
    if(!res.list.length){chips([en()?"Suggest a dish":"Yemek öner"]);return en()?`That's all I'd add to ${link(r)}; it is already well balanced! 👌`:`${link(r)} için ekleyebileceğim başka bir şey kalmadı; zaten gayet dengeli! 👌`}
    res.list.forEach(a=>ctx.extra.shown.add(a.id));ctx.lastRecipe=r;
    chips([...res.list.slice(0,2).map(a=>xt(a,"n").split(" (")[0]),res.left>0?(en()?"Other ideas":"Başka öner"):(en()?"Suggest a dish":"Yemek öner")]);
    return (more?(en()?"Here are some different ideas:\n":"İşte farklı fikirler:\n"):profileLine(r,res.have,res.cats)+"\n")+res.list.map(xline).join("\n")
      +"\n\n"+(en()?"Tell me which one you like (or name your own idea) and I'll tell you the amount and exactly when to add it.":"Hangisi hoşuna gittiyse söyle (ya da kendi fikrini yaz); ne kadar ve tam ne zaman ekleyeceğini anlatayım.");
  }
  function addonDetail(a,r){
    const txt=recText(r),cats=catsOf(r),fit=fitsCat(a,cats),already=inRecipe(a,txt);
    ctx.extra=ctx.extra&&ctx.extra.r===r?ctx.extra:{r,shown:new Set()};ctx.extra.shown.add(a.id);ctx.lastRecipe=r;
    let s=en()?`**${xt(a,"n")}** with ${link(r)}: `:`${link(r)} için **${xt(a,"n")}**: `;
    if(already)s+=en()?"the recipe already uses something like it, so adding more would just make that note louder. ":"tarifte buna benzer bir şey zaten var; fazlası o tadı daha baskın yapar. ";
    else if(fit)s+=en()?"a good match. ":"güzel bir eşleşme. ";
    else s+=en()?"not a classic pairing for this kind of dish, but it can work in small amounts. ":"bu tür bir yemekte klasik bir eşleşme değil ama az miktarda denenebilir. ";
    s+=xt(a,"w")+"\n- "+(en()?"How much / how: ":"Ne kadar / nasıl: ")+xt(a,"h")+"\n- "+(en()?"When: ":"Ne zaman: ")+whenText(a,r);
    if(a.flag==="nut")s+="\n"+(en()?"⚠️ Contains nuts/seeds: check allergies.":"⚠️ Kuruyemiş/tohum içerir: alerjisi olanlara dikkat.");
    if(a.flag==="meat"&&isVeg(r))s+="\n"+(en()?"⚠️ This makes the dish non-vegetarian.":"⚠️ Bu, yemeği vejetaryen olmaktan çıkarır.");
    if(!fit){const alt=extrasFor(r,2,new Set([a.id])).list;if(alt.length)s+="\n\n"+(en()?"More natural options:\n":"Daha doğal seçenekler:\n")+alt.map(x=>`- ${ROLE_ICON[x.role]||"✨"} **${xt(x,"n")}**`).join("\n")}
    chips([en()?"Other ideas":"Başka ekstra öner",en()?"Walk me through it":"Adım adım anlat",en()?"Scale it for 2":"2 kişilik yap"]);ctx.offer={type:"steps",r};
    return s;
  }
  const STOPW=new Set("bir sey bisey bisi ekstra extra biraz yemege yemek yemekte tarifi tarife tarifte bunu buna bunun daha ben de da ne sunu su o bu ona icine uzerine ustune yanina hemen simdi yemegime yemegimin tatli".split(" "));
  function unknownAddon(n){
    const m=n.match(/([a-z]+(?: [a-z]+)?)\s+(?:ekle\w*|eklem\w*|koy\w*|kat\w*|at(?:sam|mak|ayim|sak))/);if(!m)return null;
    const parts=m[1].split(" ").filter(w=>!STOPW.has(w)&&w.length>2);return parts.length?parts.join(" "):null;
  }
  function extraReply(n,recipe){
    const a=findAddon(n);
    if(a&&recipe)return addonDetail(a,recipe);
    if(a){chips([en()?"Suggest a dish":"Yemek öner"]);
      const fits=SAV.concat(["dessert"]).filter(c=>a.cats.includes(c)).slice(0,4).map(c=>CAT_LABEL[en()?"en":"tr"][c]).join(", ");
      return `${ROLE_ICON[a.role]} **${xt(a,"n")}**: ${xt(a,"w")}\n- ${en()?"Best with":"En çok şunlarla gider"}: ${fits}\n- ${en()?"How":"Nasıl"}: ${xt(a,"h")}\n\n`+(en()?"Which dish do you want to add it to? Open a recipe or write its name.":"Hangi yemeğe eklemek istiyorsun? Bir tarif aç ya da adını yaz.")}
    if(recipe){
      const cand=unknownAddon(n);
      if(cand){const res=extrasFor(recipe,3,null);ctx.extra={r:recipe,shown:new Set(res.list.map(x=>x.id))};ctx.lastRecipe=recipe;
        chips([...res.list.slice(0,2).map(x=>xt(x,"n").split(" (")[0]),en()?"Other ideas":"Başka öner"]);
        return (en()?`I don't know "${cand}" well enough to say how it behaves in ${link(recipe)}, so I won't guess. Taste it on its own first: if it's salty, tangy or sweet, add a little at the end and taste. Safer ideas that I do know fit this dish:\n`
                    :`"${cand}" malzemesini ${link(recipe)} içinde nasıl davranacağını söyleyecek kadar iyi tanımıyorum, tahmin yürütmek istemem. Önce tek başına tadına bak; tuzlu, ekşi ya da tatlıysa en sonda azar azar ekleyip tat. Bu yemeğe uyacağını bildiğim daha güvenli fikirler:\n`)+res.list.map(xline).join("\n")}
      return extraList(recipe,false);
    }
    chips([en()?"Suggest a dish":"Yemek öner",en()?"Add lemon?":"Limon eklesem?"]);
    return en()?"Sure! Which dish do you want to upgrade? Open a recipe or write its name. Meanwhile, three things that lift almost any savoury dish: a squeeze of **lemon**, fresh **herbs**, and crispy **fried onions**."
              :"Tabii! Hangi yemeği zenginleştirmek istiyorsun? Bir tarif aç ya da adını yaz. Şimdilik hemen hemen her tuzlu yemeği yukarı taşıyan üç şey: **limon**, **taze otlar** ve **çıtır kızarmış soğan**.";
  }
  /* ---- Okuma soruları: "bunda süt var mı", "yumurta ne zaman eklenir", "kaç adım", "vejetaryen mi" ---- */
  const DIET={
    meat:[["et","tavuk","dana","kiyma","kuzu","balik","karides","sucuk","pastirma","jambon","domuz","chicken","beef","lamb","pork","fish","shrimp","bacon","meat","mince","sausage","et suyu","stock","broth"],"et/balık içeriyor","contains meat or fish"],
    dairy:[["sut","tereyag","krema","peynir","yogurt","mascarpone","kaymak","milk","butter","cream","cheese","ghee"],"süt ürünü içeriyor","contains dairy"],
    egg:[["yumurta","egg"],"yumurta içeriyor","contains egg"],
    gluten:[["un","makarna","ekmek","bulgur","yufka","irmik","galeta","eriste","tortilla","kuskus","flour","pasta","bread","noodle","couscous","semolina","soya sosu","soy sauce"],"gluten içerebilir","may contain gluten"],
    nut:[["fistik","findik","ceviz","badem","antep","nut","almond","walnut","peanut","cashew","pistachio","hazelnut"],"kuruyemiş içeriyor","contains nuts"]
  };
  function readQ(n,r,raw){
    const disp=t=>((raw||"").split(/\s+/).find(w=>N(w).replace(/[^a-z]/g,"")===t)||t).replace(/[.,!?]+$/,"");
    if(/\b(elimde|evde|bende|i have|at home)\b/.test(n))return null;
    const txt=recText(r),lines=recLines(r).filter(l=>!en()||true),steps=recSteps(r);
    // 1) beslenme / alerji
    const dq=n.match(/vejetaryen|vegan|vegetarian|glutensiz|gluten|laktoz|sutlu|sutsuz|dairy|yumurtali|yumurtasiz|kuruyemis|fistik alerji|nut allergy|et iceri|alerji|allerg/);
    if(dq&&/(mi\b|mu\b|mı\b|var\b|iceri|uygun|can i|is it|does it|safe|contain)/.test(n)){
      const hit=k=>DIET[k][0].filter(w=>hasW(txt,w));
      const m=hit("meat"),d=hit("dairy"),e=hit("egg"),g=hit("gluten"),nu=hit("nut");
      const L2=(arr,k)=>arr.length?`${en()?DIET[k][2]:DIET[k][1]} (${arr.slice(0,3).join(", ")})`:null;
      const yes=[L2(m,"meat"),L2(d,"dairy"),L2(e,"egg"),L2(g,"gluten"),L2(nu,"nut")].filter(Boolean);
      let head;
      if(/vegan/.test(n))head=(m.length||d.length||e.length)?(en()?"Not vegan as written":"Yazıldığı gibi vegan değil"):(en()?"Looks vegan by its ingredient list":"Malzeme listesine göre vegan görünüyor");
      else if(/vejetaryen|vegetarian/.test(n))head=m.length?(en()?"Not vegetarian as written":"Yazıldığı gibi vejetaryen değil"):(en()?"Looks vegetarian":"Vejetaryen görünüyor");
      else if(/gluten/.test(n))head=g.length?(en()?"May contain gluten":"Gluten içerebilir"):(en()?"No obvious gluten source":"Belirgin bir gluten kaynağı görünmüyor");
      else if(/laktoz|sutlu|sutsuz|dairy/.test(n))head=d.length?(en()?"Contains dairy":"Süt ürünü içeriyor"):(en()?"No dairy found":"Süt ürünü görünmüyor");
      else head=en()?"Here's what I found in the ingredients":"Malzemelerde şunları buldum";
      ctx.lastRecipe=r;
      return `${link(r)}: **${head}.**\n`+(yes.length?bullets(yes):(en()?"- No meat, dairy, egg, gluten or nut ingredient found.":"- Et, süt, yumurta, gluten ya da kuruyemiş içeren bir malzeme bulamadım."))+"\n"+(en()?"I only read the ingredient list, so please check product labels if you have an allergy.":"Yalnızca malzeme listesini okudum; alerjin varsa ürün etiketlerini de kontrol et.");
    }
    // 2) "X ne zaman / hangi adımda"
    const wm=n.match(/([a-z ]{3,24}?)\s+(?:ne zaman|hangi adimda|nezaman|when do i|at which step|when to add)/)||n.match(/(?:ne zaman|hangi adimda|when do i add|when to add)\s+([a-z ]{3,24})/);
    if(wm){
      const term=wm[1].split(" ").filter(w=>!STOPW.has(w)&&w.length>2).pop();
      if(term){const idx=[];steps.forEach((s,i)=>{if(N(s).includes(term.slice(0,Math.max(4,term.length-2))))idx.push(i)});
        if(idx.length){ctx.lastRecipe=r;return `${link(r)}: **${disp(term)}** ${en()?"is used in":"şu adım(lar)da geçiyor:"}\n`+idx.slice(0,3).map(i=>`- ${en()?"Step":"Adım"} ${i+1}: ${steps[i]}`).join("\n")}
        if(recText(r).includes(term.slice(0,4)))return `${link(r)}: ${en()?`"${disp(term)}" is in the ingredient list but no step mentions it directly; add it where it makes sense (see the recipe).`:`"${disp(term)}" malzeme listesinde var ama adımlarda doğrudan geçmiyor; mantıklı bir aşamada ekleyebilirsin.`}`;
        const ad=findAddon(term);
        return `${link(r)}: ${en()?`"${disp(term)}" isn't part of this recipe.`:`"${disp(term)}" bu tarifte yok.`}`+(ad?" "+(en()?"If you'd like to add it:":"Eklemek istersen:")+"\n"+addonDetail(ad,r).split("\n").slice(1).join("\n"):"");
      }
    }
    // 3) "içinde X var mı"
    const cm=n.match(/(?:icinde|icerisinde|tarifte|bunda|burada|in it|in this)?\s*([a-z ]{3,22}?)\s+(?:var mi|varmi|kullaniliyor mu|geciyor mu|lazim mi|gerekli mi|is there|is used)/);
    if(cm){
      const term=cm[1].split(" ").filter(w=>!STOPW.has(w)&&!["icinde","icerisinde","tarifte","bunda","burada","in","it","this","the","any","a"].includes(w)&&w.length>2).pop();
      if(term){const stem=term.slice(0,Math.max(4,term.length-2));const li=recLines(r).filter(l=>N(l).includes(stem));
        ctx.lastRecipe=r;
        if(li.length)return `${link(r)}: ${en()?"Yes,":"Evet,"} **${disp(term)}** ${en()?"is in the ingredients:":"malzemelerde var:"}\n`+bullets(li.slice(0,3));
        return `${link(r)}: ${en()?`No, I can't find "${disp(term)}" in the ingredient list.`:`Hayır, malzeme listesinde "${disp(term)}" göremiyorum.`} `+(en()?"Want ideas for adding something extra?":"İstersen ekstra ekleme fikirleri sunayım.");}
    }
    // 4) adım sayısı, fırın, derece
    if(/kac adim|how many steps/.test(n)){ctx.lastRecipe=r;return `${link(r)}: **${steps.length}** ${en()?"steps":"adım"}, ${L(r,"time")}.`}
    if(/kac derece|hangi isi|what temperature|how hot/.test(n)){const t=steps.map((s,i)=>({s,i})).filter(x=>/\d+\s*(°|derece|c\b|f\b|degrees)/i.test(N(x.s)));ctx.lastRecipe=r;
      return t.length?`${link(r)}:\n`+t.slice(0,2).map(x=>`- ${en()?"Step":"Adım"} ${x.i+1}: ${x.s}`).join("\n"):`${link(r)}: ${en()?"no oven temperature is given in the steps.":"adımlarda bir sıcaklık belirtilmemiş."}`}
    const tool=n.match(/(firin|oven|blender|mikser|mixer|tava|tencere|pan\b|pot\b|ocak|buzdolabi|fridge|izgara|grill)/);
    if(tool&&/(gerekli mi|lazim mi|kullaniliyor mu|do i need|needed|required|is a|var mi)/.test(n)){const w=tool[1];const idx=steps.findIndex(s=>N(s).includes(w.slice(0,4)));ctx.lastRecipe=r;
      return idx>=0?`${link(r)}: ${en()?"Yes, step":"Evet, adım"} ${idx+1}: ${steps[idx]}`:`${link(r)}: ${en()?`I don't see "${w}" mentioned in the steps.`:`Adımlarda "${w}" geçmiyor.`}`}
    return null;
  }
  /* ---- Olumsuz ifadeler: "tavuk olmasın", "süt kullanma", "without egg" ---- */
  function splitNeg(text){
    let n=N(text);const neg=[];
    const rx=/([a-z]+(?: [a-z]+)?)\s+(?:olmasin|olmadan|istemiyorum|istemem|kullanma|kullanmayalim|haric|yemiyorum|yemem|sevmiyorum|sevmem|olmayan)\b|\b(?:without|no|except|excluding|hate)\s+([a-z]+(?: [a-z]+)?)/g;
    const cats=[];
    n=n.replace(rx,(m,a,b)=>{const w=a||b||"";const ids=findIngredients(w);let hit=false;
      if(ids.length){neg.push(...ids);hit=true}
      if(/tatli|dessert|sweet/.test(w)){cats.push("dessert");hit=true}
      if(/corba|soup/.test(w)){cats.push("soup");hit=true}
      return hit?" ":m});
    return {text:(neg.length||cats.length)?n.replace(/\s+/g," ").trim():text,neg:[...new Set(neg)],cats};
  }
  const FOODCUE=/yemek|tarif|pisir|lezzet|\btat\b|tadi|sos\b|malzeme|ekle|ocak|firin|corba|tatli|kahvalti|aksam|ogle|dish|cook|taste|flavou?r|meal|bake|recipe|ingredient/;
  function clarify(n){
    if(tok(n).length<3||!FOODCUE.test(n))return null;
    chips(en()?["Suggest extras for this dish","Suggest a dish","Walk me through a recipe","Substitute an ingredient"]:["Bu yemeğe ekstra öner","Yemek öner","Tarifi adım adım anlat","Malzeme alternatifi öner"]);
    return en()?"I want to get this right, so let me check what you mean. Is it one of these?\n- improve or add something to a dish\n- find a dish to cook\n- a recipe's steps or ingredients\n- replace a missing ingredient\nTell me in a few more words or tap one below. 👇"
             :"Doğru anlamak istiyorum, bu yüzden teyit edeyim. Şunlardan biri mi?\n- Bir yemeği zenginleştirmek / bir şey eklemek\n- Pişirecek bir yemek bulmak\n- Bir tarifin adımları ya da malzemeleri\n- Eksik malzemenin yerine bir şey bulmak\nBiraz daha ayrıntı yaz ya da aşağıdan birine dokun. 👇";
  }
  const EXTRA_RX=/(^|[^a-z])(ekstra|extra|ilave|ekle\w*|eklem\w*|eklic\w*|koys\w*|koym\w*|koyay\w*|kats\w*|katm\w*|katay\w*|ats[ai]m|atay\w*|yanina|ustune|uzerine|icine|zenginles\w*|lezzetlen\w*|tadini\w*|add\w*|topping|spice up|upgrade|boost|goes with|go with|pair\w*)/;
  const FLAT_RX=/tadi (duz|yavan|sonuk|bos|eksik)|yavan|duz geliyor|lezzetsiz|tuzu yok|eksik bir sey var|bland|flat|tasteless|needs something|lacks flavou?r|something is missing/;
  function pickRef(text,n,addon){
    const res=resolveRecipe(text);
    const open=state.open&&RECIPES.find(x=>x.key===state.open);
    const ctxR=(ctx.extra&&ctx.extra.r)||ctx.lastRecipe||open||null;
    if(res.how==="named"&&ctxR&&res.r!==ctxR){
      {const full=N(res.r.title).replace(/\(.*?\)/g,"").replace(/\s+/g," ").trim();if(full.length>=6&&(" "+N(text)+" ").includes(" "+full))return res.r}
      const tt=N(res.r.title+" "+(res.r.en&&res.r.en.title||""));
      const ids=findIngredients(text),words=ING.filter(g=>ids.includes(g.id)).flatMap(g=>g.words);
      const terms=[...(addon?addon.kw:[]),...words].map(N);
      if(!findRecipe(text)||terms.some(w=>w.length>2&&hasW(tt,w)))return ctxR;
    }
    return res.r;
  }
  function pairReply(x){
    let dish=x.trim();if(!dish)return null;
    const GEN=/^(pilav\w*|makarna\w*|corba\w*|salata\w*|et\w*|tavuk\w*|balik\w*|kofte\w*|yumurta\w*|tatli\w*|kebap\w*|rice|pasta|soup|salad|meat|chicken|fish|eggs?|dessert)$/;
    const named=GEN.test(N(dish))?null:findRecipe(dish);
    if(named)return extraList(named,false);
    dish=dish.replace(/(ya|ye|a|e)$/i,"");
    const fake={key:"_pair",title:dish,desc:"",ing:[],steps:[],en:{title:dish}};
    if(!catsOf(fake).some(c=>c!=="veg")&&!/(^|[^a-z])(pilav|makarna|corba|salata|et|tavuk|balik|kofte|yumurta|rice|pasta|soup|salad|meat|chicken|fish|eggs?)/.test(N(dish)))return null;
    const res=extrasFor(fake,4,null);if(!res.list.length)return null;
    const lab=catsOf(fake).filter(c=>c!=="veg").slice(0,2).map(c=>CAT_LABEL[en()?"en":"tr"][c]).join(" / ")||dish;
    ctx.extra=null;
    chips([en()?"Suggest a dish":"Yemek öner",...res.list.slice(0,2).map(a=>xt(a,"n").split(" (")[0])]);
    return (en()?`For a **${lab}** like "${dish}", these go well:\n`:`"${dish}" gibi bir **${lab}** için şunlar yakışır:\n`)+res.list.map(xline).join("\n");
  }
  function flatTaste(recipe){
    const tip=en()?"Flat taste usually means one of four things, in this order: **salt** (add a pinch and taste), **acid** (a few drops of lemon or vinegar), **fat** (a little butter or olive oil) or **freshness** (herbs). Change one thing at a time and taste in between."
                  :"Yemeğin düz gelmesi çoğunlukla şu dört şeyden biridir ve bu sırayla denenir: **tuz** (bir tutam ekleyip tat), **asit** (birkaç damla limon ya da sirke), **yağ** (biraz tereyağı ya da zeytinyağı) veya **tazelik** (taze ot). Her seferinde yalnızca birini değiştirip tadına bak.";
    if(!recipe){chips([en()?"Suggest extras for this dish":"Bu yemeğe ekstra öner"]);return tip+"\n\n"+(en()?"Tell me which dish it is and I'll read its recipe and suggest what's missing.":"Hangi yemek olduğunu söylersen tarifini okuyup neyin eksik olduğunu söyleyeyim.")}
    return tip+"\n\n"+extraList(recipe,false);
  }
  function think(text,n){
    if(/^\s*(ogren|learn|unut|forget)\s*:/.test(n))return null;
    let mentionedAddon=findAddon(n);
    if(mentionedAddon){const fr=findRecipe(text);if(fr){const tt=N(fr.title+" "+(fr.en&&fr.en.title||""));if((mentionedAddon.kw||[]).map(N).some(k=>k.length>2&&hasW(tt,k)))mentionedAddon=null}}
    const recipe=pickRef(text,n,mentionedAddon);
    // A) tarifi okuma soruları
    if(recipe){const rq=readQ(n,recipe,text);if(rq)return rq}
    // B) "X'e ne gider?"
    const pm=n.match(/^(.{3,40}?)\s+(?:ne gider|neyle gider|neyle yenir|ne yakisir|yanina ne|yanina ne iyi gider|ne ile gider|ne eklesem|ne koysam|ne katsam|ne atsam|ne ekleyebilirim|ne koyabilirim|ne eklenir|ne katabilirim|what goes with|what pairs with|what to serve with)\b/)||n.match(/^(?:what goes with|what pairs with|what to serve with)\s+(.{3,40})/);
    if(pm){const dn=pm[1].replace(/\b(bu|su|o|my|the)\b/g,"").trim();const rawW=text.split(/\s+/).find(w=>N(w).startsWith(dn.split(" ")[0]));const pr=pairReply(rawW&&!dn.includes(" ")?rawW.replace(/[.,!?'’]+.*$/,""):dn);if(pr)return pr}
    // C) tadı düz / lezzetsiz
    if(FLAT_RX.test(n))return flatTaste(recipe);
    // D) ekstra / ekleme isteği
    const wantsExtra=EXTRA_RX.test(n)&&!/favori|favourite|alisveris|shopping|sepet|\bliste|yerine|instead|alternatif|ikame|kisilik|people|porsiyon/.test(n)&&(recipe||/yemek|tarif|dish|meal|recipe|tabag|corba|pilav|makarna/.test(n)||mentionedAddon||unknownAddon(n));
    if(wantsExtra)return extraReply(n,recipe);
    // E) önceki ekstra listesine takip
    if(ctx.extra&&ctx.extra.r){
      if(/(^|[^a-z])(baska|farkli|daha fazla|another|more ideas|other ideas|else|different)/.test(n)&&!/yemek oner|tarif oner|suggest a dish/.test(n))return extraList(ctx.extra.r,true);
      if(mentionedAddon&&n.split(" ").length<=6)return addonDetail(mentionedAddon,ctx.extra.r);
    }
    return null;
  }
  let qRaw="";

  /* ---------- 7) AKILLI KATMAN: soru sorarak daraltma, kısıt hafızası, mutfak bilgisi, karşılaştırma ---------- */
  const SPICY=r=>{const nd=(NEEDS[r.key]||[]).flat();return nd.some(x=>/aci_biber|pul_biber|gochujang|harissa|sriracha|jalapeno|aci_sos|cayenne|curry|kimchi|chili|chilli/.test(x))||/\b(chili|chilli|cayenne|jalape|sriracha|harissa|hot pepper|pul biber|aci biber|acili|spicy)\b/i.test(N(recLines(r).join(" | ")))};
  const S0=()=>({time:null,people:null,ings:[],d:[],a:[],mild:false,kids:false,light:false,main:false,cat:null,country:null,easy:false,veg:false,dessert:false,soup:false,not:[],noDessert:false,noSoup:false,noCat:null,asked:0});
  ctx.slots=S0();ctx.ask=null;
  const ANYRX=/fark etmez|farketmez|farki yok|hepsi|herhangi|any|doesn'?t matter|no preference|whatever|surprise me|sasirt|bilmiyorum|bilmem/;
  function parseC(text,n){
    const c={},add=(k,v)=>{if(k==="d"||k==="a"||k==="not")c[k]=[...new Set([...(c[k]||[]),...v])];else c[k]=v};
    const preA=[];const REDMEAT=["dana_eti","kiyma","kuzu","pastirma","sucuk","domuz"].filter(id=>PANTRY_BY[id]);
    {const DGRX=/\b([a-z]+) degil(?: de)?\b/g;let dm;const rm=[];
      while((dm=DGRX.exec(n))){const w=dm[1];rm.push(dm[0]);
        if(/^(aci|acili)$/.test(w))add("mild",true);
        else if(/^(tatli|tatlilar)$/.test(w))add("noDessert",true);
        else if(/^(et|etli|kirmizi)$/.test(w))add("not",REDMEAT);
        else if(/^(tavuk|tavuklu)$/.test(w))add("not",["tavuk"]);
        else if(/^(balik|baliklı)$/.test(w))preA.push("balik");
        else if(/^(corba|corbalar)$/.test(w))add("noSoup",true);
        else if(/^(kahvaltilik|kahvalti)$/.test(w))add("noCat","egg");
        else if(/^(makarna|makarnali)$/.test(w))add("noCat","pasta");
        else{const ids=findIngredients(w);if(ids.length)add("not",ids)}}
      rm.forEach(x=>{n=n.replace(x," ")})}
    if(/\bvegan\b/.test(n))add("d",["vegan"]);
    else if(/vejetaryen|etsiz|vegetarian|meatless|et yemiyorum/.test(n))add("veg",true);
    if(/glutensiz|gluten[ -]?free|gluten yok|glutensiz|colyak|celiac/.test(n))add("d",["gf"]);
    if(/sutsuz|sut urunsuz|laktozsuz|dairy[ -]?free|sut yok|sut urunu yok|lactose/.test(n))add("d",["df"]);
    const A=[...preA];
    if(/fistiksiz|yer fistigi (yok|olmasin|alerji)|peanut|fistik alerji/.test(n))A.push("yerfistigi");
    if(/kuruyemissiz|cevizsiz|findiksiz|bademsiz|nut[ -]?free|tree nut|kuruyemis (yok|alerji|olmasin)/.test(n))A.push("kuruyemis");
    if(/yumurtasiz|egg[ -]?free|yumurta (yok|alerji|olmasin)/.test(n))A.push("yumurta");
    if(/soyasiz|soy[ -]?free|soya (yok|olmasin|alerji)/.test(n))A.push("soya");
    if(/susamsiz|sesame/.test(n))A.push("susam");
    if(/kabuklu (deniz )?(urun)?(ler)?(siz| yok| alerji)|shellfish|karides alerji/.test(n))A.push("kabuklu");
    if(/baliksiz|fish[ -]?free|balik (yok|alerji|olmasin)/.test(n))A.push("balik");
    const NEGRX=/((?:[a-z]+ )?[a-z]+) (?:olmayan|icermeyen|icermesin|olmasin|olmadan|haric|disinda)\b/g;
    const NA=[["yumurta","a","yumurta"],["egg","a","yumurta"],["fistik","a","yerfistigi"],["peanut","a","yerfistigi"],["findik","a","kuruyemis"],["ceviz","a","kuruyemis"],["badem","a","kuruyemis"],["kuruyemis","a","kuruyemis"],["nuts","a","kuruyemis"],["soya","a","soya"],["soy","a","soya"],["susam","a","susam"],["sesame","a","susam"],["karides","a","kabuklu"],["kabuklu","a","kabuklu"],["shellfish","a","kabuklu"],["balik","a","balik"],["fish","a","balik"],["gluten","d","gf"],["sut","d","df"],["milk","d","df"],["dairy","d","df"],["laktoz","d","df"],["et","v","veg"],["meat","v","veg"]];
    let nm;const negN=[];const NEGPRE=/\b(?:without|no|free of)\s+((?:[a-z]+ )?[a-z]+)/g;
    const negAll=[];NEGRX.lastIndex=0;while((nm=NEGRX.exec(n)))negAll.push([nm[0],nm[1]]);NEGPRE.lastIndex=0;while((nm=NEGPRE.exec(n)))negAll.push([nm[0],nm[1].split(' ')[0]]);
    {const SZ=/\b([a-z]{4,})(?:siz|suz)\b/g;let zm;while((zm=SZ.exec(n))){if(/^(aci|tuz|yag|seker|sorun|hesap|isim|amac|sinir)$/.test(zm[1]))continue;negAll.push([zm[0],zm[1]])}}
    for(const [whole,grp] of negAll){nm=[whole,grp];const ws=nm[1].split(" ");
      for(const w of [ws[ws.length-1],ws.join(" ")]){const hit=NA.find(x=>w===x[0]||(x[0].length>=4&&w.startsWith(x[0])));
        if(hit){if(hit[1]==="a")A.push(hit[2]);else if(hit[1]==="d")add("d",[hit[2]]);else add("veg",true);negN.push(nm[0]);break}
        const ids=findIngredients(w);if(ids.length){add("not",ids);negN.push(nm[0]);break}}}
    if(A.length)add("a",A);
    if(/acisiz|aci olmasin|acili olmasin|acisi az|not spicy|no spice|mild|cocuk|kids?|child|bebek|toddler/.test(n))add("mild",true);
    if(/cocug|cocuk|kids?|child|bebek|toddler/.test(n))add("kids",true);
    if(/hafif|diyet|az kalorili|dusuk kalori|light|low.?cal|saglikli|healthy|kilo/.test(n))add("light",true);
    if(/ana yemek|aksam yemegi|ogle yemegi|main (dish|course)|dinner|lunch|doyurucu|hearty/.test(n))add("main",true);
    if(/tatli|dessert|sweet|tatlimsi/.test(n))add("dessert",true);
    if(/corba|soup/.test(n))add("soup",true);
    const cats=[[/salata|salad/,"salad"],[/makarna|pasta|spagetti|spaghetti/,"pasta"],[/pilav|rice dish|pirinc yemegi/,"rice"],[/kahvalti|breakfast|brunch|yumurtali/,"egg"],[/hamur isi|borek|pogaca|bread|pastry/,"bread"],[/balik|fish|seafood|deniz urun/,"fish"],[/baklagil|nohut|fasulye|mercimek yemegi|legume/,"legume"],[/sebze yemegi|vegetable dish/,"veg"]];
    for(const [rx,k] of cats)if(rx.test(n)){add("cat",k);break}
    if(/\b(tuzlu|salty|savou?ry)\b/.test(n))add("noDessert",true);
    if(/atistirmalik|snack|abur cubur|meze/.test(n)){add("noSoup",true);if(!c.time)c.time=20}
    if(/kolay|basit|easy|simple|beginner|acemi/.test(n))add("easy",true);
    let t=findMinutes(text);const nn=n;
    if(/yarim saat|half an? hour|30 dk/.test(nn))t=30;else if(/(bir|1) saat\b|an hour|1 ?h\b|60 ?dk/.test(nn))t=60;else if(/(iki|2) saat|2 hours/.test(nn))t=120;
    if(t)add("time",t);
    let nIng=n;negN.forEach(x=>{nIng=nIng.replace(x," ")});
    const co=findCountry(text);if(co)add("country",co);
    if(co&&COUNTRY_WORDS[co])nIng=nIng.replace(new RegExp("\\b("+COUNTRY_WORDS[co].map(w=>w.trim()).join("|")+")[a-z]{0,6}\\b","g")," ");
    const ings=ANYRX.test(n)?[]:findIngredients(nIng);if(ings.length)add("ings",ings);
    const pe=findPeople(text);if(pe)add("people",pe);
    return c;
  }
  const cKeys=c=>Object.keys(c).filter(k=>!["people"].includes(k)&&!(Array.isArray(c[k])&&!c[k].length)&&c[k]!==false&&c[k]!==null&&c[k]!==undefined);
  function mergeSlots(c){const S=ctx.slots;
    if(c.noDessert){S.dessert=false}if(c.dessert){S.noDessert=false}if(c.soup){S.noSoup=false}
    for(const k of cKeys(c)){if(Array.isArray(c[k]))S[k]=[...new Set([...(S[k]||[]),...c[k]])];else S[k]=c[k]}
    if(c.people)S.people=c.people;return S}
  function slotsToF(S,drop){
    const f={ings:S.ings.slice(),country:S.country,minutes:S.time,easy:S.easy,veg:S.veg,drink:false,dessert:S.dessert,soup:S.soup,d:S.d.slice(),a:S.a.slice(),not:(S.not||[]).slice(),noDessert:S.noDessert,noSoup:S.noSoup,noCat:S.noCat,mild:S.mild,kids:S.kids,light:S.light,main:S.main,cat:S.cat};
    (drop||[]).forEach(k=>{if(k==="time")f.minutes=null;else if(k==="easy")f.easy=false;else if(k==="light")f.light=false;else if(k==="country")f.country=null;else if(k==="kids")f.kids=false;else if(k==="cat")f.cat=null;else if(k==="main")f.main=false;else if(k==="dessert")f.dessert=false;else if(k==="soup")f.soup=false});
    return f}
  const hasDiet=S=>S.d.length||S.a.length||S.veg;
  function answerFromSlots(S,intro){
    ctx.shown=new Set();
    const tries=[[],["kids"],["time"],["time","easy"],["time","easy","light"],["time","easy","light","kids","cat","main"],["time","easy","light","kids","cat","main","country"],["time","easy","light","kids","cat","main","country","dessert","soup"]];
    for(let i=0;i<tries.length;i++){
      const f=slotsToF(S,tries[i]);
      if(!recommendAll(f).length)continue;
      const dropped=tries[i].filter(k=>({time:S.time,easy:S.easy,light:S.light,kids:S.kids,cat:S.cat,main:S.main,country:S.country,dessert:S.dessert,soup:S.soup})[k]);
      let note="";
      if(dropped.length){const nm2={time:en()?"the time limit":"süre sınırını",easy:en()?"the 'easy' condition":"'kolay' şartını",light:en()?"the 'light' condition":"'hafif' şartını",kids:en()?"the kid-friendly filter":"çocuk filtresini",cat:en()?"the dish type":"yemek türünü",main:en()?"the main-dish condition":"ana yemek şartını",country:en()?"the cuisine":"mutfak şartını",dessert:en()?"the dessert condition":"tatlı şartını",soup:en()?"the soup condition":"çorba şartını"};
        note=(en()?`I found nothing matching everything, so I relaxed ${dropped.map(k=>nm2[k]).join(", ")} (your diet and allergy choices are never relaxed):\n`:`Hepsine uyan bir şey bulamadım; ${dropped.map(k=>nm2[k]).join(", ")} esnettim (diyet ve alerji seçimlerini asla esnetmem):\n`)}
      let out=(intro?intro+"\n\n":"")+note+recommendReply(f,false);
      if(S.people)out+=(en()?`\n\n👥 For ${S.people} people, just say "make the first one for ${S.people}" and I'll scale the amounts.`:`\n\n👥 ${S.people} kişi için "ilkini ${S.people} kişilik yap" dersen miktarları uyarlarım.`);
      if(hasDiet(S)||S.mild||S.light)out+=en()?"\n⚠️ Based on ingredient lists; always check labels if you have a serious allergy.":"\n⚠️ Malzeme listelerine göre eleniyor; ciddi alerjin varsa etiketleri yine de kontrol et.";
      const refine=[];if(!S.time)refine.push(en()?"Faster":"Daha hızlı");if(!S.light)refine.push(en()?"Lighter":"Daha hafif");if(!S.mild)refine.push(en()?"Not spicy":"Acısız olsun");if(!S.d.includes("vegan")&&!S.veg)refine.push(en()?"Vegetarian":"Vejetaryen");
      chips([en()?"Show me how to make the first":"İlkini nasıl yaparım?",en()?"Something else":"Başka öner",...refine.slice(0,2)]);
      return out}
    chips([en()?"Start over":"Baştan başlayalım"]);
    ctx.slots=S0();
    return en()?"I couldn't find anything that fits those diet/allergy choices together. Want to loosen one of them, or start over?":"Bu diyet/alerji tercihlerine birlikte uyan bir tarif bulamadım. Birini gevşetelim mi, yoksa baştan mı başlayalım?"}
  function askNext(S,lead){
    S.asked++;const lines=[];
    if(S.time===null&&!S.skipTime){ctx.ask="time";chips(en()?["15 min","30 min","1 hour","Doesn't matter"]:["15 dk","30 dk","1 saat","Fark etmez"]);
      return (lead?lead+"\n\n":"")+(en()?"How much time do you have for cooking?":"Yemek için ne kadar vaktin var?")}
    ctx.ask="kind";chips(en()?["Soup","Main dish","Dessert","Vegetarian","With what I have","Surprise me"]:["Çorba","Ana yemek","Tatlı","Vejetaryen","Elimdekilerle","Sürpriz yap"]);
    return (lead?lead+"\n\n":"")+(en()?"What are you in the mood for? (a type, a cuisine, or tell me what you have)":"Ne canın çekiyor? (bir tür, bir mutfak ya da elindeki malzemeler)")}
  const HUNGRY=/^(acikt|acim|karnim (cok )?ac|aciktim|ne (yapsam|pisirsem|yesem|yapayim|hazirlasam|yiyelim|yapalim|pisirelim)|yemek yapmak istiyorum|bir seyler? (yapmak|pisirmek|yemek) (istiyorum)?|canim (bir sey|bir seyler|yemek|tatli|corba)|bi(r)? sey oner|bir sey oner|yemek oner|yemek icin fikir|i'?m hungry|im hungry|i am hungry|what (should|can|shall) i (cook|make|eat)|what to (cook|make|eat)|suggest (a |some )?(dish|meal|food)|dinner ideas?|(ogle|aksam) yemegi|kahvaltida ne|ne yiyelim|bu aksam ne|misafir)/;
  /* ---- mutfak bilgisi ---- */
  const KB=[
   [[["pilav","pirinc","rice"],["lapa","yapis","tane tane","dagil","sticky","mushy","gummy","clump"]],
    "🍚 Pilavın tane tane olması için:\n- Pirinci ılık tuzlu suda 20–30 dk beklet.\n- Suyu berraklaşana kadar yıkayıp nişastasını at.\n- Önce yağda 2–3 dk kavur.\n- Oran: 1 bardak pirinç : 1,5 bardak sıcak su.\n- Pişince kapağı açma; 10 dk demlendir (kapağın altına peçete koy).",
    "🍚 For fluffy, separate grains:\n- Soak the rice in warm salted water for 20–30 min.\n- Rinse until the water runs clear to remove starch.\n- Toast it in oil for 2–3 min.\n- Ratio: 1 cup rice : 1.5 cups hot water.\n- Don't lift the lid when done; rest 10 min (a towel under the lid helps)."],
   [[["makarna","pasta","spagetti","spaghetti"],["kac dakika","ne kadar","sure","how long","minute","hasla","boil"]],
    "🍝 Makarna genelde 8–11 dk haşlanır; paketin süresinden 1 dk erken alırsan al dente olur. Bol kaynar suya (100 g makarna ≈ 1 litre, litre başına ~10 g tuz) at, yağ koyma, bitirmeden bir kepçe suyunu ayır — sosu bağlamaya yarar.",
    "🍝 Pasta usually takes 8–11 min; take it 1 min before the packet time for al dente. Use plenty of boiling water (100 g pasta ≈ 1 litre, ~10 g salt per litre), no oil, and save a ladle of pasta water to bind the sauce."],
   [[["yumurta","egg"],["hasla","boil","kac dakika","how long"]],
    "🥚 Kaynayan suya koy: 6 dk → akışkan sarı, 8 dk → kıvamlı yumuşak, 10–12 dk → tam katı. Hemen buzlu suya alırsan kabuğu kolay soyulur.",
    "🥚 Lower into boiling water: 6 min → runny yolk, 8 min → soft-set, 10–12 min → fully set. Cool in ice water so the shell peels easily."],
   [[["tuz","salt"],["fazla","cok","kacti","oversalt","too much","salty","tuzlu oldu"]],
    "🧂 Yemek fazla tuzlu olduysa: su/et suyu ekleyip hacmi artır, bir patates doğrayıp ekle (tuzu çeker, sonra çıkar), birkaç damla limon veya bir kaşık yoğurt/domates dengeler. Kuru yemeklerde yanına yavan pilav veya ekmek ver.",
    "🧂 If it's too salty: add water or stock to dilute, drop in a chopped potato (remove later), balance with a little lemon, yoghurt or tomato, and serve with plain rice or bread."],
   [[["sogan","onion"],["agla","gozum","cry","tears","yakiyor"]],
    "🧅 Soğanı doğramadan önce 15 dk buzdolabında (ya da 10 dk dondurucuda) soğut, keskin bıçak kullan, kök kısmını en son kes. Gözün yanıyorsa ağzında bir parça ekmek tutmak da işe yarar derler.",
    "🧅 Chill the onion for 15 min in the fridge (or 10 in the freezer), use a very sharp knife and cut the root end last."],
   [[["yogurt","yoghurt"],["kes","curdle","ayril","split","kesil"]],
    "🥛 Yoğurt kesilmesin diye: yemeğe katmadan önce 1 yk nişasta (ya da yumurta sarısı) ile çırp, tek yönde karıştır, kaynarken değil ateşi kısınca ekle, tam yağlı yoğurt kullan. Ayranlı/yoğurtlu çorbalarda yoğurdu önce sıcak sudan birkaç kaşıkla ısıt (temperleme).",
    "🥛 To stop yoghurt splitting: whisk 1 tbsp starch (or an egg yolk) into it, stir in one direction, add it off the boil on low heat and use full-fat yoghurt. Temper it with a few spoonfuls of the hot liquid first."],
   [[["et","meat","dana","kuzu","beef","lamb","kavurma"],["sert","yumusa","tough","tender","lastik","pismiyor"]],
    "🥩 Et yumuşamıyorsa: kısık ateşte ve kapalı kapakla daha uzun pişir (kuşbaşı 60–90 dk), sıvı yağ yerine sıvıda pişir, biraz asit (domates, limon, sirke) yumuşatır, tuzu sonda at. Çiğ ette kesim yönü ve dinlendirmek de önemlidir.",
    "🥩 For tough meat: cook longer, low and covered (cubes 60–90 min), braise in liquid, add a little acid (tomato, lemon, vinegar), and salt towards the end."],
   [[["et","steak","biftek","tavuk","meat"],["dinlendir","rest","dinlen"]],
    "🥩 Pişen eti 5–10 dk folyo altında dinlendir; suyu dağılır, kesince akmaz ve daha yumuşak olur.",
    "🥩 Rest cooked meat 5–10 min under foil; the juices redistribute so it stays tender."],
   [[["mercimek","nohut","fasulye","bean","lentil","chickpea","baklagil"],["islat","soak","kac saat","overnight"]],
    "🫘 Kırmızı ve yeşil mercimek ıslatma gerektirmez. Nohut ve kuru fasulyeyi 8–12 saat ıslat, ıslatma suyunu at; tuzu pişirme sonuna bırak. Bir tutam karbonat pişmeyi hızlandırır.",
    "🫘 Red and green lentils need no soaking. Soak chickpeas and dried beans 8–12 h, discard the water, salt at the end; a pinch of baking soda speeds cooking."],
   [[["yag","oil","kizart","fry","fritoz"],["derece","sicak","temperature","hot","hazir","hazir mi"]],
    "🍟 Derin kızartma için yağ 170–180 °C olmalı. Termometre yoksa içine bir ekmek parçası at: 30 sn'de altın renge dönüyorsa hazırdır. Çok soğuksa yağ çeker, çok sıcaksa dışı yanar içi çiğ kalır.",
    "🍟 Deep-frying oil should be 170–180 °C. Without a thermometer drop in a bread cube: golden in ~30 s means it's ready. Too cold = greasy, too hot = burnt outside, raw inside."],
   [[["hamur","maya","dough","yeast","ekmek"],["kabar","mayala","rise","proof","kabarmiyor"]],
    "🍞 Hamur kabarmıyorsa: maya taze mi? Su ılık olmalı (35–40 °C; sıcak mayayı öldürür), bir tutam şeker mayayı uyandırır, tuz doğrudan mayaya değmesin, hamuru ılık ve rüzgârsız yerde 1–1,5 saat dinlendir.",
    "🍞 If dough won't rise: check the yeast is fresh, water should be lukewarm (35–40 °C; hot kills yeast), a pinch of sugar helps, keep salt off the yeast, and rest the dough somewhere warm for 1–1.5 h."],
   [[["bulgur"],["oran","kac","bardak","ratio","water","su"]],
    "🌾 Pilavlık bulgur: 1 bardak bulgura 1,5–2 bardak sıcak su; kısık ateşte 12–15 dk pişir, 10 dk demle.",
    "🌾 Pilaf bulgur: 1 cup bulgur to 1.5–2 cups hot water; simmer 12–15 min, rest 10 min."],
   [[["pirinc","rice","basmati"],["oran","kac su","bardak","ratio","kac bardak","how much water"]],
    "🍚 Türk pilavı (baldo/osmancık): 1 bardak pirinç : 1,5 bardak sıcak su. Basmati/jasmin: 1 : 1,5. Esmer pirinç: 1 : 2–2,5 ve daha uzun (35–40 dk).",
    "🍚 Turkish-style pilaf rice: 1 cup rice : 1.5 cups hot water. Basmati/jasmine: 1 : 1.5. Brown rice: 1 : 2–2.5 and longer (35–40 min)."],
   [[["corba","soup","sos","sauce"],["kivam","koyu","sulu","thick","thin","kivamli","koyulas","incelt"]],
    "🥣 Koyulaştırmak için: 1 yk un/nişastayı soğuk suyla açıp ekle, birkaç kaşık pirinç/patates ezip kat ya da bir kısmını blenderdan geçir. İnceltmek için sıcak su veya et suyu ekle, tuzu yeniden ayarla.",
    "🥣 To thicken: stir in 1 tbsp flour/starch mixed with cold water, mash some rice/potato in, or blend part of it. To thin, add hot water or stock and re-season."],
   [[["tereyag","butter","sarimsak","garlic"],["yan","burn","kahve","yanmasin","aci"]],
    "🧈 Tereyağı ve sarımsak çabuk yanar: ateşi kıs, tereyağına biraz sıvı yağ karıştır, sarımsağı en son ekleyip 30 sn çevir. Yanık sarımsak acı olur, baştan başlamak en iyisi.",
    "🧈 Butter and garlic burn fast: lower the heat, mix a little oil into the butter, add garlic last and stir for 30 s. Burnt garlic turns bitter — start over."],
   [[["firin","oven"],["derece","sicaklik","temperature","gaz","gas","fan","kac derece"]],
    "🔥 Fırın rehberi: 150 °C yavaş pişirme, 180 °C orta (kek, tavuk, kurabiye), 200–220 °C sıcak (börek, sebze kavurma), 230–250 °C pizza/ekmek. Turbo (fanlı) fırında tarifin derecesinden ~20 °C düş.",
    "🔥 Oven guide: 150 °C slow cooking, 180 °C medium (cakes, chicken, cookies), 200–220 °C hot (börek, roasted veg), 230–250 °C pizza/bread. With a fan oven reduce by ~20 °C."],
   [[["saklan","store","dolap","fridge","buzluk","freez","kac gun","how long keep","bozulur","last","leftover","artan"],["yemek","pisen","cooked","pilav","et","tavuk","corba","soup","rice","leftover","artan"]],
    "🧊 Pişmiş yemek buzdolabında 3–4 gün, derin dondurucuda 2–3 ay saklanır. Pilavı hızla soğutup 1 gün içinde tüket. Çiğ tavuk/kıyma 1–2 gün. Yemeği tek seferde, iyice kızana kadar ısıt.",
    "🧊 Cooked food keeps 3–4 days in the fridge, 2–3 months frozen. Cool rice fast and eat within a day; raw chicken/mince 1–2 days. Reheat once, until piping hot."],
   [[["kek","cake","pandispanya","sponge"],["in","cokt","sink","collapse","kabarm","rise","pismiyor","kuru","dry","cokuyor"]],
    "🍰 Kek inmesin diye: fırını ilk 20–25 dk açma, kabartma tozu taze olsun, malzemeler oda sıcaklığında olsun, hamuru fazla çırpma, fırın ısısı doğru olsun (iç kısmı pişmeden dışı kızarıyorsa derece fazladır).",
    "🍰 To stop a cake sinking: don't open the oven for the first 20–25 min, use fresh baking powder, room-temperature ingredients, don't overmix, and check your oven temperature."],
   [[["brokoli","fasulye","ispanak","sebze","vegetable","broccoli","bean","spinach"],["renk","soluk","color","yesil","green","sararir","kararir"]],
    "🥦 Yeşil sebzeler rengini kaybetmesin: kısa süre (1–3 dk) bol kaynar tuzlu suda haşla, hemen buzlu suya al; sirke/limonu pişirme sonuna bırak, kapağı açık tut.",
    "🥦 To keep greens bright: blanch 1–3 min in well-salted boiling water, shock in ice water, add lemon/vinegar at the end and cook uncovered."],
   [[["patates","potato","fries","kizartma","cips"],["citir","crispy","crunch","crisp"]],
    "🥔 Çıtır patates: doğrayıp 30 dk soğuk suda beklet (nişasta çıkar), iyice kurula, iki kez kızart (önce ~150 °C, sonra ~190 °C). Fırında yapıyorsan az yağ ve çok sıcak (220 °C) fırın şart.",
    "🥔 Crispy potatoes: soak cut pieces 30 min in cold water, dry thoroughly, fry twice (~150 °C, then ~190 °C). In the oven use little oil and a hot (220 °C) oven."],
   [[["balik","fish"],["koku","smell","kokma","kokusu"]],
    "🐟 Balık kokusu için: taze balık seç, pişirmeden önce limonlu/sirkeli suda 10 dk beklet, tavada az yağda yüksek ateşte pişir; elini paslanmaz çelik ve limonla ov.",
    "🐟 For fishy smells: buy very fresh fish, soak 10 min in lemon/vinegar water, sear on high heat, and rub hands with lemon and stainless steel."],
   [[["donmus","dondurulmus","buzluk","frozen","et","tavuk","chicken","meat"],["coz","thaw","defrost","cozdur"]],
    "🧊 Donmuş eti en güvenlisi buzdolabında bir gece çözdürmektir. Acele varsa torbada soğuk suya batır (kilo başına ~30 dk, suyu değiştir) ya da mikrodalgada çöz ve hemen pişir. Oda sıcaklığında çözdürme.",
    "🧊 Safest: thaw frozen meat overnight in the fridge. In a hurry, seal it and submerge in cold water (~30 min per kg, change the water) or microwave and cook immediately. Never thaw at room temperature."],
   [[["tavuk","chicken"],["pismis","pisti","pisip","hazir","done","cooked","pink","kirmizi","pembe","anlarim"]],
    "🍗 Tavuk pişti mi? En kalın yerin iç sıcaklığı 74 °C olmalı; but-baget kemiğin yanı kesilince suyu berrak akmalı, pembelik olmamalı.",
    "🍗 Chicken is done at 74 °C in the thickest part; juices run clear at the bone and there is no pink."],
   [[["karbonat","kabartma","baking soda","baking powder","bicarbonate"],["fark","difference","yerine","instead"]],
    "⚗️ Karbonat bazik bir maddedir, çalışması için asit ister (yoğurt, limon, pekmez). Kabartma tozu ise karbonat + asit içeren hazır karışımdır. Birbirinin yerine kullanırken oran: 1 çay kaşığı kabartma tozu ≈ ¼ çay kaşığı karbonat + asit.",
    "⚗️ Baking soda is a base and needs an acid (yoghurt, lemon, molasses). Baking powder already contains soda plus acid. Roughly 1 tsp baking powder ≈ ¼ tsp baking soda + an acid."],
   [[["aci","spicy","chili","biber","hot"],["fazla","cok","too","azalt","reduce","kurtar","dengele"]],
    "🌶️ Yemek fazla acı olduysa: süt ürünü (yoğurt, krema), biraz şeker/bal, limon, patates ya da ekstra sebze ile dengele, hacmi artırıp tekrar tuzla.",
    "🌶️ Too spicy? Balance with dairy (yoghurt, cream), a little sugar/honey, lemon, potato or more vegetables, then dilute and re-season."],
   [[["turk kahvesi","kahve","coffee"],["kopuk","foam","crema"]],
    "☕ Türk kahvesinde köpük için: soğuk su, kısık ateş, kahve ve şekeri baştan koy, karıştırdıktan sonra bir daha karıştırma; köpük kabarıp kenara gelince kaynamadan al.",
    "☕ For Turkish coffee foam: cold water, low heat, add coffee and sugar at the start, stir once, then don't touch it; take it off just before it boils over."],
   [[["cay","tea"],["demle","brew","kac dakika","how long","nasil"]],
    "🍵 Çay: suyu kaynat, demliğe koy, kısık ateşte 15–20 dk demle; açık içilecekse 10 dk. Su kaynarken yeni çay ekleme.",
    "🍵 Tea: boil water, add to the pot, steep on low heat 15–20 min (10 for a lighter cup)."],
   [[["makarna","pasta","pilav","rice"],["yapis","yapisiyor","stick","clump","topak"]],
    "🍝 Yapışmaması için bol suda, kaynarken ara ara karıştırarak pişir. Makarnayı süzünce hemen sosla karıştır; pilavı ise yıkayıp nişastasını aldıktan sonra yağda kavur.",
    "🍝 To avoid sticking: boil in plenty of water and stir now and then; sauce the pasta right after draining. For rice, rinse off starch and toast it in oil first."]
  ];
  function kbAnswer(n){let best=null,sc=0;
    for(const [groups,tr,e] of KB){let ok=true,s=0;for(const g of groups){const h=g.filter(w=>hasW(n,w)).length;if(!h){ok=false;break}s+=h}
      if(ok&&s>sc){sc=s;best=[tr,e]}}
    return best}
  /* ---- iki tarifi karşılaştır ---- */
  function findTwo(text){
    const n=N(text),parts=n.split(/\b(?:ile|ve|vs|versus|and|or|mi|mu|mı|mü|yoksa|arasindaki|arasinda|ya da|veya|between|from|farki|fark|difference)\b/).map(x=>x.trim()).filter(x=>x.length>2);
    const out=[];for(const p of parts){const r=findRecipe(p)||fuzzyRecipe(p);if(r&&!out.includes(r))out.push(r)}
    return out}
  function compareReply(a,b){
    const row=(lbl,x,y)=>`- **${lbl}:** ${x} | ${y}`;
    const ingN=r=>(NEEDS[r.key]||[]).slice(0,5).map(q=>PN(PANTRY_BY[Array.isArray(q)?q[0]:q])).join(", ")||"—";
    ctx.lastList=[a,b];ctx.lastRecipe=a;ctx.offer={type:"steps",r:a};
    chips([en()?"How do I make the first?":"İlkini nasıl yaparım?",en()?"How do I make the second?":"İkincisini nasıl yaparım?",en()?"Which is easier?":"Hangisi daha kolay?"]);
    const easierN=(r=>({Kolay:1,Orta:2,Zor:3})[r.level]||2);
    const verdict=en()?`\n\nIn short: ${easierN(a)<easierN(b)?"the first":easierN(a)>easierN(b)?"the second":"neither"} is easier${a.mins!==b.mins?`, and the ${a.mins<b.mins?"first":"second"} is quicker`:""}.`:`\n\nKısaca: ${easierN(a)<easierN(b)?"ilki":easierN(a)>easierN(b)?"ikincisi":"ikisi de aynı zorlukta"}${easierN(a)!==easierN(b)?" daha kolay":""}${a.mins!==b.mins?`, ${a.mins<b.mins?"ilki":"ikincisi"} daha hızlı`:""}.`;
    return (en()?"Here's a side-by-side look:":"Yan yana bakalım:")+`\n${link(a)}  vs  ${link(b)}\n`+[
      row(en()?"Cuisine":"Mutfak",CN(a.country),CN(b.country)),row(en()?"Time":"Süre",L(a,"time"),L(b,"time")),row(en()?"Difficulty":"Zorluk",LV(a.level),LV(b.level)),
      row(en()?"Calories":"Kalori",a.kcal?"≈"+a.kcal:"—",b.kcal?"≈"+b.kcal:"—"),row(en()?"Key ingredients":"Ana malzemeler",ingN(a),ingN(b))].join("\n")+verdict}
  function askWhat(n){
    chips(en()?["Suggest a dish","What can I cook with what I have?","I have a cooking question","What can you do?"]:["Yemek öner","Elimdekilerle ne yapabilirim?","Bir mutfak sorusu soracağım","Neler yapabilirsin?"]);
    return en()?"I didn't quite get that 🙈 Could you tell me which of these you mean?\n- find a dish to cook\n- a recipe from the ingredients you have\n- a cooking question (times, ratios, fixing a dish)\n- details about a specific recipe\nOr just rephrase it in a few words and I'll try again!":"Bunu tam anlayamadım 🙈 Şunlardan hangisini kastediyorsun?\n- Pişirecek bir yemek bulmak\n- Elindeki malzemelerle tarif\n- Bir mutfak sorusu (süre, oran, yemeği kurtarma)\n- Belirli bir tarif hakkında bilgi\nİstersen birkaç kelimeyle yeniden anlat, tekrar deneyeyim!"}
  const baseS=r=>+((String(r.serves||"").match(/(\d+)/)||[])[1]||0);
  const servTxt=(r,e)=>{const m=(String(r.serves||"").match(/(\d+)/)||[])[1];return m?(e?m+" people":m+" kişilik"):(e?"an unspecified number of servings":"porsiyon sayısı belirtilmemiş")};
  function factQ(text,n){
    const named=findRecipe(text)||fuzzyRecipe(text);
    const pron=!named&&ctx.lastRecipe&&/\b(bu|bunu|bunun|buna|o|onun|this|it|its)\b/.test(n);
    const r=named||(pron?ctx.lastRecipe:null);if(!r)return null;
    const E=en(),T=(a,b)=>E?b:a;
    const done=(msg,chipsArr)=>{ctx.lastRecipe=r;ctx.offer={type:"steps",r};chips(chipsArr||[T("Nasıl yapılır?","How do I make it?"),T("Benzer tarifler","Similar dishes")]);return msg};
    // püf noktası / ipucu / lezzetli
    if(/puf nokta|ipucu|ipuclari|tuyo|dikkat et|lezzetli|daha guzel|puf|hata|tip\b|tips\b|secret|how to make it (better|tastier)|watch out/.test(n)){
      const tip=L(r,"tip");
      if(tip)return done(`${link(r)} ${T("için ipucu","tip")}:\n${tip}`,[T("Pişirmeye başla","Start cooking"),T("Hikâyesi ne?","Its story?")]);
    }
    // tarifte şu malzeme var mı / ne kadar / konur mu
    if(/konur mu|konmali|konulur|var mi|eklenir|koysam|katsam|atilir|kullanilir|kac (tane|adet|yumurta|diş|dis|su bardagi|kasik)|ne kadar (konur|kullan|lazim)|how (many|much)|can i (add|put|use)|does it (have|include|need)|is there/.test(n)){
      const ids=findIngredients(text),gs=ING.filter(g=>ids.includes(g.id));
      if(gs.length){
        const il=(L(r,"ing")||[]);
        const hits=il.filter(l=>gs.some(g=>g.words.some(w=>N(l).includes(w))));
        const nm0=gs.map(g=>PN(PANTRY_BY[g.id])||g.words[0]).join(", ");
        if(hits.length)return done(`${link(r)}: **${T("Evet, tarifte var:","Yes, it's in the recipe:")}**\n${bullets(hits.slice(0,4))}`);
        return done(`${link(r)}: **${nm0}** ${T("tarifte yazmıyor.","isn't in the written recipe.")} ${T("Eklemek istersen küçük miktarla başlayıp tadına bakmanı öneririm; hangi adımda ve ne kadar ekleyeceğini de anlatabilirim.","If you'd like to add it, start with a small amount and taste; I can tell you at which step and how much.")}`,[T("Nasıl yapılır?","How do I make it?"),T("Alternatif malzeme?","Substitutes?")]);
      }
    }
    // hangi öğüne uygun
    if(/kahvalti|aksam yemegi|ogle|ana yemek|ara sicak|tatli mi|corba mi|breakfast|dinner|lunch|main course|dessert/.test(n)&&/uygun|mi\b|mu\b|mı\b|olur mu|is it|suitable|good for/.test(n)){
      const cs=catsOf(r),kc=r.kcal;
      const kind=DESSERT.has(r.key)?T("bir tatlı","a dessert"):isSoup(r)?T("bir çorba","a soup"):cs.includes("egg")?T("kahvaltılık/yumurtalı bir yemek","a breakfast-style egg dish"):T("bir ana/yan yemek","a main or side dish");
      return done(`${link(r)} ${T("benim defterimde","in my book is")} **${kind}**${r.wbCourse?` (${esc(String(r.wbCourse))})`:""}. ${T(`Süresi ${r.time||r.mins+" dk"}, zorluğu ${r.level}; öğüne uyup uymadığına buna göre karar verebilirsin.`,`It takes ${r.time||r.mins+" min"} and is rated ${r.level}; judge by that whether it fits your meal.`)}`);
    }
    // içine ne konur / neyden yapılır
    if(/icine ne|icinde ne|neyden yapilir|neler konur|ne konur|what('s| is) in|what goes in|made of|made from|ingredients? of/.test(n)){
      const ing=L(r,"ing")||[];
      if(ing.length)return done(`${link(r)} ${T("malzemeleri","ingredients")}:\n${bullets(ing.slice(0,12))}`+(ing.length>12?`\n${T("… ve devamı tarif sayfasında.","… and more on the recipe page.")}`:""),[T("Pişirmeye başla","Start cooking"),T("Alternatif malzeme?","Substitutes?")]);
    }
    // alerjen
    if(/alerjen|allergen|alerji|allerg|hangi alerjen|what allergen/.test(n)&&!/yerine|alternatif|substitut/.test(n)){
      const ids=(r.diet&&r.diet.a)||[];
      const txt=recText(r),extra=[];
      if(/\b(un|flour|makarna|pasta|ekmek|bread|bulgur|irmik|semolina|yufka|noodle|erişte|eriste)\b/.test(N(txt))&&!ids.includes("gluten"))extra.push("gluten");
      const all=[...new Set([...ids,...extra])];
      const lab=all.map(k=>ALG[k]?`${ALG[k][0]} ${E?ALG[k][2]:ALG[k][1]}`:null).filter(Boolean);
      return done(`${link(r)}: `+(lab.length?`**${T("içerebileceği alerjenler","possible allergens")}**\n${bullets(lab)}`:`**${T("Belirgin bir alerjen görünmüyor.","No obvious allergen found.")}**`)+`\n${T("Malzeme listesine göre tahmin ediyorum; ciddi alerjin varsa ürün etiketlerini yine de kontrol et.","This is based on the ingredient list; if your allergy is serious, check product labels too.")}`);
    }
    // ülke / köken
    if(/hangi ulke|nerenin|nereli|hangi mutfa|which country|what country|what cuisine|which cuisine|where is .* from|where is it from|where does it come|origin|kokeni|nereden/.test(n)&&r.country){
      return done(`${link(r)}: **${CN(r.country)}** ${T("mutfağına ait.","cuisine.")}`+(r.legend?" "+T("Hikâyesini de anlatabilirim.","I can tell you its story too."):""),[T("Hikâyesi ne?","Its story?"),T("Nasıl yapılır?","How do I make it?")]);
    }
    // acılık
    if(/\b(aci mi|acili mi|aci olur mu|aci midir|is it spicy|spicy|too hot)\b/.test(n)){
      const hot=[...new Set((N(recText(r)).match(/\b(pul biber|aci biber|aci sos|aci|kirmizi biber|cayenne|chilli|chili|chile|jalapeno|sriracha|harissa|gochujang|curry|red pepper flakes|hot sauce|paprika)\b/g)||[]))].map(w=>w.replace(/^(chili|chile)$/,"chilli").replace("kirmizi","kırmızı").replace(/^aci\b/,"acı").replace(/\baci /,"acı ").replace("jalapeno","jalapeño")).filter((w,i,a)=>a.indexOf(w)===i).slice(0,3);
      const sp=SPICY(r)||hot.length>0;
      return done(`${link(r)}: **${sp?T("Acı tarafı var.","It has some heat."):T("Belirgin bir acı malzeme görünmüyor.","No obvious hot ingredient.")}** ${sp?T("Malzemelerde şunlar geçiyor: ","The ingredients mention: ")+hot.map(w=>E?({"kırmızı biber":"red pepper","pul biber":"chilli flakes","acı biber":"hot pepper","acı":"hot spice","acı sos":"hot sauce","jalapeño":"jalapeño"}[w]||w):w).join(", ")+T(". Çoğu tarifte miktarı azaltabilir ya da atlayabilirsin.",". You can usually reduce or skip it."):T("Acı sevenler pul biber ekleyebilir.","If you like heat, add some chilli flakes.")}`);
    }
    // kalori (veri yoksa)
    if(/kalori|kcal|calorie/.test(n)&&!r.kcal&&!/\b(dusuk|hafif|az kalor\w*|low|light|lighter)\b/.test(n)){
      const heavy=/\b(tereyag|butter|krema|cream|seker|sugar|yag|oil|peynir|cheese|bal|honey|cikolata|chocolate)\b/.test(N(recText(r)));
      return done(`${link(r)}: ${T("Bu tarif için kayıtlı bir kalori değerim yok, uydurmak istemem.","I don't have a calorie value recorded for this recipe and I won't make one up.")} ${heavy?T("Yağ/şeker/süt ürünü içeren malzemeleri var, o yüzden daha doyurucu olabilir.","It has fat, sugar or dairy ingredients, so it may be on the heavier side."):T("Malzemeleri görece sade görünüyor.","Its ingredients look fairly simple.")} ${T("İstersen daha hafif alternatifler önerebilirim.","I can suggest lighter dishes if you like.")}`,[T("Daha hafif bir şey","Something lighter"),T("Nasıl yapılır?","How do I make it?")]);
    }
    // porsiyon
    if(/\bkac kisi(lik)?\b|how many (people|servings)|kac porsiyon/.test(n)&&!/\d/.test(n)){
      ctx.lastRecipe=r;ctx.ask="people";chips(["2","4","6","8"]);
      return E?`${link(r)} serves ${servTxt(r,true)} as written. How many people will you cook for? (type a number)`:(baseS(r)?`${link(r)} yazıldığı hâliyle ${servTxt(r,false)}. `:`${link(r)} için porsiyon sayısı belirtilmemiş. `)+`Kaç kişi için yapalım? (bir sayı yaz)`;
    }
    // uyarlama: "acısız menemen istiyorum", "soğansız menemen yapalım"
    if(findRecipe(text,true)&&(/olur mu|yapilir mi|yapabilir miyim|olabilir mi|can i make|is it possible/.test(n)||!/\b(mi|mu|var|icer|iceriyor|alerji|kac|ne kadar|ne zaman|hikaye|is it|does)\b/.test(n))){
      const c=parseC(text,n);
      const lines=L(r,"ing")||[],txt0=recText(r),mods=[];
      const pick=(re)=>lines.filter(l=>re.test(N(l)));
      if(c.mild){const h=pick(/pul biber|aci|chil|cayenne|jalape|sriracha|harissa|hot sauce|red pepper flakes|sivri/);
        mods.push([T("Acısız","Not spicy"),h.length?h:null,T("Acı biber/pul biberi çıkar; sivri biber yerine dolmalık ya da çarliston biber kullan.","Skip chilli/hot pepper; use sweet bell pepper instead of hot green pepper."),null])}
      for(const id of (c.not||[])){const g=ING.find(x=>x.id===id);if(!g)continue;
        const h=pick(new RegExp(g.words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")));
        mods.push([(PN(PANTRY_BY[id])||g.words[0])+T(" olmadan"," -free"),h.length?h:null,T("Bunu çıkar ya da başka bir malzemeyle değiştir.","Leave it out or swap it."),g.words[0]])}
      for(const a of (c.a||[])){const k={yumurta:"egg",kuruyemis:"nut"}[a];if(!k||!DIET[k])continue;
        const h=lines.filter(l=>DIET[k][0].some(w=>hasW(N(l),w)));mods.push([(ALG[a]?(E?ALG[a][2]:ALG[a][1]):a)+T(" içermeyen"," -free"),h.length?h:null,T("Bu malzemeleri çıkar ya da değiştir.","Remove or swap these."),null])}
      for(const d of (c.d||[])){const ks={vegan:["meat","dairy","egg"],gf:["gluten"],df:["dairy"]}[d];if(!ks)continue;
        const h=lines.filter(l=>ks.some(k=>DIET[k]&&DIET[k][0].some(w=>hasW(N(l),w))));
        mods.push([DIETS[d]?(E?DIETS[d][2]:DIETS[d][1]):d,h.length?h:null,T("Bu malzemeleri uygun alternatifle değiştir.","Swap these for suitable alternatives."),null])}
      if(c.veg){const h=lines.filter(l=>DIET.meat[0].some(w=>hasW(N(l),w)));mods.push([T("Vejetaryen","Vegetarian"),h.length?h:null,T("Et/tavuk yerine mantar, nohut ya da tofu kullanabilirsin.","Use mushrooms, chickpeas or tofu instead of meat."),null])}
      if(mods.length){
        const body=mods.map(m=>`**${m[0]}:** `+(m[1]?`${T("tarifte şunlar etkileniyor","affected in the recipe")}\n${bullets(m[1].slice(0,4))}\n  ${m[2]}`:T("tarifte zaten böyle bir malzeme görünmüyor, olduğu gibi yapabilirsin.","there's no such ingredient in the written recipe, so you can make it as is."))).join("\n");
        const first=mods.find(m=>m[3]);
        ctx.lastRecipe=r;ctx.offer={type:"steps",r};
        chips([T("Adım adım anlat","Walk me through it"),...(first?[`${first[3]} ${T("yerine ne kullanırım","substitute")}`]:[]),T("Başka bir şey öner","Suggest something else")]);
        return `${link(r)} ${T("tarifini istediğin gibi uyarlayabiliriz:","can be adapted the way you want:")}\n${body}\n${T("Geri kalanı aynı. Uyarlanmış haliyle adım adım anlatayım mı?","The rest stays the same. Shall I walk you through the adapted version?")}`}
    }
    return null;
  }
  function catalogQ(n){
    const E=en(),T=(a,b)=>E?b:a;
    if(/kac (tane )?(tarif|yemek)|tarif sayin|how many (recipes|dishes)|kac tarifin/.test(n)){
      const wb=RECIPES.filter(r=>r.src==="wb").length,own=RECIPES.length-wb;
      chips([T("Ülkeler hangileri?","Which countries?"),T("Yemek öner","Suggest a dish")]);
      return T(`Tarif defterimde toplam **${RECIPES.length}** tarif var: **${own}** tanesi özenle hazırlanmış özel tarif (hikâyesi, ipuçları ve alerjen bilgisiyle), **${wb}** tanesi Wikibooks kaynaklı. Hepsinin malzemesini, süresini ve adımlarını sorabilirsin.`,`My recipe book has **${RECIPES.length}** recipes in total: **${own}** are carefully written originals (with stories, tips and allergen notes) and **${wb}** come from Wikibooks. You can ask me about the ingredients, time and steps of any of them.`);
    }
    if(/hangi (ulke|mutfak)|ulkeler(in)?( hangileri| neler)?\b|which (countries|cuisines)|what (countries|cuisines)|kac ulke|how many countries/.test(n)&&!/yemegi|food|dish|recipe|tarif/.test(n.replace(/hangi ulkelerin yemekleri/,""))||/hangi ulkelerin yemekleri|ulkeler hangileri|which countries/.test(n)){
      const m=new Map();RECIPES.forEach(r=>{const c=r.country;if(c){const o=m.get(c.id)||{n:CN(c),k:0};o.k++;m.set(c.id,o)}});
      const arr=[...m.values()].sort((a,b)=>b.k-a.k);
      chips([T("Japon yemeği öner","Suggest Japanese"),T("Türk yemeği öner","Suggest Turkish")]);
      return T(`**${arr.length}** farklı ülke/mutfaktan tarifim var. En çok tarifi olanlar:\n`,`I have recipes from **${arr.length}** countries/cuisines. The biggest ones:\n`)+bullets(arr.slice(0,10).map(o=>`${o.n} – ${o.k}`))+"\n"+T("Bir ülke adı yaz, o mutfaktan öneri vereyim.","Type a country and I'll suggest dishes from it.");
    }
    return null;
  }
  function smart(text,n){
    const S=ctx.slots;
    // bekleyen soruya cevap
    if(ctx.ask==='time'){const c0=parseC(text,n);if(cKeys(c0).length&&!c0.time&&/bir sey|oner|yemek istiyorum|tarif|something|suggest|bana /.test(n)&&!ANYRX.test(n)){ctx.ask=null;ctx.slots=S0()}}
    if(ctx.ask){
      const c=parseC(text,n),any=ANYRX.test(n),nums=n.match(/^\s*(\d{1,3})\s*(dk|dakika|min|minutes?)?\s*$/);
      if(ctx.ask==="time"){
        if(nums){S.time=+nums[1];ctx.ask=null}
        else if(any){S.skipTime=true;ctx.ask=null}
        else if(cKeys(c).length||c.time){mergeSlots(c);ctx.ask=null}
        else if(/^(saat|1 saat|bir saat)$/.test(n)){S.time=60;ctx.ask=null}
        else ctx.ask=ctx.ask;
        if(!ctx.ask){return nextStep(S)}
      }else if(ctx.ask==="kind"||ctx.ask==="ings"){
        if(/^(elimdekilerle|elimde olanlarla|with what i have)/.test(n)){ctx.ask="ings";chips(en()?["Chicken, rice","Eggs, tomato, cheese","Minced meat, onion","Potato, onion"]:["Tavuk, pirinç","Yumurta, domates, peynir","Kıyma, soğan","Patates, soğan"]);return en()?"Great — type the ingredients you have, separated by commas (e.g. chicken, rice, tomato).":"Harika — elindeki malzemeleri virgülle yaz (ör. tavuk, pirinç, domates)."}
        if(any||/surpriz|surprise/.test(n)){ctx.ask=null;return answerFromSlots(S)}
        if(cKeys(c).length){mergeSlots(c);ctx.ask=null;return answerFromSlots(S)}
        if(/ana yemek/.test(n)){S.main=true;ctx.ask=null;return answerFromSlots(S)}
      }
    }
    if(ANYRX.test(n)&&tok(n).length<=3){chips(en()?["Something else","Suggest a dish"]:["Başka öner","Yemek öner"]);return en()?"No problem! Pick one of my suggestions above, or say \"something else\" for more.":"Tamam, sorun değil! Yukarıdaki önerilerden birini seçebilirsin ya da \"başka öner\" diyebilirsin."}
    if(ctx.ask==="people"){const m=n.match(/(\d{1,2})/);if(m){ctx.ask=null;return answer((en()?"scale it for ":"bunu ")+m[1]+(en()?" people":" kişilik yap"))}ctx.ask=null}
    {const cq=catalogQ(n);if(cq)return cq}
    {const fr=factQ(text,n);if(fr)return fr}
    if(/\bkac kisi(lik)?\b|how many (people|servings)|kac porsiyon/.test(n)&&!/\d/.test(n)&&ctx.lastRecipe){ctx.ask="people";chips(["2","4","6","8"]);return en()?`${link(ctx.lastRecipe)} serves ${servTxt(ctx.lastRecipe,true)} as written. How many people will you cook for? (type a number)`:`${link(ctx.lastRecipe)} yazıldığı hâliyle ${servTxt(ctx.lastRecipe,false)}. Kaç kişi için yapalım? (bir sayı yaz)`}
    const sub=n.match(/^(?:(?:bende|evde|elimde)\s+)?(.{2,30}?)\s+(?:yoksa|olmazsa|bulamazsam|kalmadiysa|bittiyse|bitmis)\s+(?:ne|neyi|neyle)\b/);
    if(sub&&!/\byerine\b/.test(n))return answer(sub[1]+" yerine ne kullanırım");
    const c=parseC(text,n),keys=cKeys(c);
    if(/surpriz|sasirt|surprise me/.test(n)&&!ctx.ask){
      const pool=RECIPES.filter(r=>r.src!=="wb"&&(!window.dietOk||window.dietOk(r)));const r=pool[Math.floor(Math.random()*pool.length)];
      if(r){ctx.lastRecipe=r;ctx.offer={type:"steps",r};chips([en()?"Yes, walk me through it":"Evet, anlat",en()?"Another surprise":"Başka sürpriz"]);
        return (en()?`Surprise! 🎁 How about ${link(r)}?`:`Sürpriz! 🎁 ${link(r)} nasıl olur?`)+"\n"+(L(r,"desc")||"")+"\n"+(en()?`${r.time||r.mins+" min"} · ${r.level}. Shall I walk you through it?`:`${r.time||r.mins+" dk"} · ${r.level}. Adım adım anlatayım mı?`)}}
    if(/en (cok )?(sevilen|populer|begenilen|meshur|ünlü|unlu)|most popular|favou?rite dish|best dish/.test(n)&&!ctx.ask){
      const keys2=["tr-10","tr-4","it-0","jp-0","in-0","tr-7"].map(k=>RECIPES.find(r=>r.key===k)).filter(Boolean);
      ctx.lastList=keys2;chips([en()?"Tell me about the first":"İlkini anlat",en()?"Suggest a dish":"Yemek öner"]);
      return (en()?"I don't keep popularity stats, so I can't rank them honestly. But these are classics people love:\n":"Popülerlik istatistiği tutmuyorum, o yüzden dürüstçe sıralayamam. Ama herkesin sevdiği klasikler şunlar:\n")+bullets(keys2.map(r=>`${link(r)} – ${r.time||r.mins+" dk"}, ${r.level}`))}
    // 1) Karşılaştırma
    if(/\b(farki|fark nedir|farklari|difference|differ|versus|vs\.?|hangisi (daha )?(iyi|kolay|hizli|saglikli)|which is (better|easier|healthier|faster)|compare|karsilastir)/.test(n)||/\bmi\b.*\bmi\b|\bmu\b.*\bmu\b|\bor\b/.test(n)&&/hangisi|which/.test(n)){
      const two=findTwo(text);
      if(two.length>=2)return compareReply(two[0],two[1]);
      if(two.length===1){chips([en()?"Tell me about it":"Onu anlat",en()?"Suggest a dish":"Yemek öner"]);ctx.lastRecipe=two[0];ctx.offer={type:"steps",r:two[0]};
        return en()?`I only know one of those: ${link(two[0])}. The other isn't in my recipe book. Want me to tell you about this one instead?`:`İkisinden sadece birini biliyorum: ${link(two[0])}. Diğeri tarif defterimde yok. Bunu anlatayım mı?`}
    }
    // 2) Mutfak bilgisi
    if(!/tarif(i|ini)? (ver|anlat)|nasil yapil/.test(n)&&!(findRecipe(text)&&/kac (dakika|saat)|sure|ne kadar|how long|minutes/.test(n))){const kb=kbAnswer(n);if(kb){chips(en()?["Suggest a dish","Another cooking question"]:["Yemek öner","Başka bir mutfak sorusu"]);return en()?kb[1]:kb[0]}}
    // 3) Belirsiz / aç / yemek yapmak istiyorum
    if((HUNGRY.test(n.replace(/^(bugun|simdi|bu aksam|aksama|yarin|acaba|peki|abi|hocam|sef|bi)\s+/,""))||/^[a-z]+(da|de|ta|te) ne (yapsam|yesem|pisirsem|hazirlasam|yapayim|yiyelim)/.test(n))&&!findRecipe(text,true)){
      ctx.slots=S0();const S2=ctx.slots;mergeSlots(c);ctx.ask=null;
      if(c.people&&!S2.people)S2.people=c.people;
      return nextStep(S2,en()?"Let's find you something good! 🍽️":"Hadi sana güzel bir şey bulalım! 🍽️")}
    // 4) Kısıt devam cümlesi ("glütensiz olsun", "daha hızlı", "acısız")
    const newKind=(c.soup||c.dessert||c.cat||c.country||(c.ings&&c.ings.length))&&!/\b(daha|olsun|de olur|ayrica|bir de|also|more)\b/.test(n);
    const rel=!newKind&&(/\b(daha|more|olsun|olmasin|istemiyorum|de olur|olabilir|ayrica|bir de|and also|also)\b/.test(n)||tok(n).length<=3)&&!(/\b(bir sey|bir yemek|oner|tarif|something|dish|yemek istiyorum|istiyorum|yapmak|yapayim|yapsam|yapalim|ne yapabilirim)\b/.test(n)&&!/\bdaha\b/.test(n));
    if(ctx.lastFilters&&ctx.turns-(ctx.lfTurn||0)<=3&&keys.length&&tok(n).length<=8&&rel&&!findRecipe(text,true)&&!/yerine|instead|nasil|how/.test(n)){
      const f0=ctx.lastFilters;
      ctx.slots=Object.assign(S0(),{ings:(f0.ings||[]).slice(),country:f0.country||null,time:f0.minutes||null,easy:!!f0.easy,veg:!!f0.veg,dessert:!!f0.dessert,soup:!!f0.soup,d:(f0.d||[]).slice(),a:(f0.a||[]).slice(),not:(f0.not||[]).slice(),noDessert:!!f0.noDessert,noSoup:!!f0.noSoup,noCat:f0.noCat||null,mild:!!f0.mild,kids:!!f0.kids,light:!!f0.light,main:!!f0.main,cat:f0.cat||null});
      mergeSlots(c);
      if(/daha (hizli|cabuk|kisa)|faster|quicker|hizli/.test(n)&&!c.time)ctx.slots.time=Math.max(15,Math.min(30,(ctx.slots.time||45)-15));
      return answerFromSlots(ctx.slots,en()?"Got it, I've added that:":"Tamam, bunu da ekledim:")}
    // 5) Misafir / kişi sayısı + belirsiz
    if(c.people&&!findRecipe(text,true)&&!ctx.lastRecipe||c.people&&/misafir|guest|davet|party|parti/.test(n)){
      ctx.slots=S0();mergeSlots(c);return nextStep(ctx.slots,en()?`Cooking for ${c.people}! 🎉`:`${c.people} kişilik bir sofra, harika! 🎉`)}
    if(keys.length===1&&c.country&&!findRecipe(text,true)&&/ne var|neler var|nelerin var|yemekleri|mutfagi|mutfagindan|what.*(have|there)|dishes|show me/.test(n)){
      ctx.slots=S0();mergeSlots(c);ctx.slots.asked=2;return answerFromSlots(ctx.slots)}
    // 6) Sadece kısıt / diyet / alerji ile açık istek ("vegan glütensiz akşam yemeği")
    if(keys.length>=2&&!findRecipe(text,true)&&!/yerine|instead|nasil yapilir|how (do|to)/.test(n)){
      ctx.slots=S0();mergeSlots(c);return answerFromSlots(ctx.slots)}
    if(keys.length===1&&(c.d||c.a||c.not||c.mild||c.light||c.noDessert||c.noSoup)&&!findRecipe(text,true)&&(/oner|suggest|yemek|tarif|recipe|dish|meal|ne yap|ne pisir|bir sey|something/.test(n)||tok(n).length<=3)){
      ctx.slots=S0();mergeSlots(c);return nextStep(ctx.slots)}
    return null}
  function nextStep(S,lead){
    const hasKind=S.ings.length||S.cat||S.dessert||S.soup||S.main||S.country||S.veg||hasDiet(S)||S.mild||S.light;
    const hasTime=S.time!==null||S.skipTime;
    if(S.asked>=2||(hasKind&&hasTime))return answerFromSlots(S,lead);
    if(hasKind&&!hasTime&&S.asked>=1)return answerFromSlots(S,lead);
    if(!hasTime)return askNext(S,lead);
    return askNext(S,lead)}

  /* ================= 8) SOHBET v2 =================
     Hazır cevap okumaz: konuşmanın durumunu (bekleyen soru, ruh hâli, notlar) tutar, cümleyi
     parçalara (ruh hâli, olay, görüş, tercih, Şef hakkında, söylem) ayırır ve cevabı
     "anlayış + bilgi + geri soru" olarak kurar. Aynı cümleyi tekrarlamaz, kullanıcının
     söylediklerini (isim, sevdikleri, sevmedikleri, alerjiler) hatırlar. Tamamen yereldir. */
  ctx.mem=Object.assign({likes:[],likeIds:[],dislikes:[],avoid:[],allergies:[],facts:{}},store.get(K("bm-chef-mem"),null)||{});
  ctx.said={};ctx.q=null;ctx.lastBot="";ctx.unk=0;ctx.mood=null;
  const saveMem=()=>{if(PROFILE)store.set(K("bm-chef-mem"),ctx.mem)};
  const VAR=(key,arr)=>{const u=ctx.said[key]||(ctx.said[key]=[]);let c=arr.map((_,i)=>i).filter(i=>!u.includes(i));if(!c.length){ctx.said[key]=[];c=arr.map((_,i)=>i)}const i=c[Math.floor(Math.random()*c.length)];u.push(i);return arr[i]};
  const T2=(a,b)=>en()?b:a;
  const cap=s=>s?s.charAt(0).toLocaleUpperCase(en()?"en":"tr")+s.slice(1):s;
  const ALLERGY_MAP=[[/yumurta|egg/,"yumurta","yumurta","egg"],[/yer fistig|fistik|peanut/,"yerfistigi","yer fıstığı","peanut"],[/findik|ceviz|badem|antep|kaju|kuruyemis|nut/,"kuruyemis","kuruyemiş","tree nuts"],[/susam|sesame|tahin/,"susam","susam","sesame"],[/soya|soy/,"soya","soya","soy"],[/balik|fish/,"balik","balık","fish"],[/karides|midye|kabuklu|shellfish|deniz urun/,"kabuklu","kabuklu deniz ürünü","shellfish"],[/\bsut\b|sut urun|laktoz|milk|dairy/,"sut","süt","milk"],[/gluten|bugday|wheat|colyak/,"gluten","gluten","gluten"]];
  const itemClean=s=>s.replace(/^(ama |ve |ben |bir de |ayrica |bu arada |aslinda |ya |yani |cunku )+/,"").replace(/\b(cok|asiri|gercekten|bayaa?g?i?|fena halde|hic|pek|de|da)\b/g,"").replace(/\b(yemegi|yemekleri|yemek|yemeyi|yemegini)\b/g," ").replace(/\s+/g," ").trim();
  const nice=(item,ids,raw)=>{if(ids.length){const l=ids.map(id=>PN(PANTRY_BY[id])).filter(Boolean).slice(0,2).join(" / ");if(l)return l.replace(/\s*\(.*?\)/g,"").toLocaleLowerCase("tr")}
    const rw=(raw||"").split(/\s+/);return item.split(" ").map(w=>{const hit=rw.find(x=>N(x).replace(/[^a-z0-9]/g,"")===w);return hit?hit.replace(/[.,!?]+$/,"").toLocaleLowerCase("tr"):w}).join(" ")};
  function noteLike(item,raw){item=itemClean(item);if(!item||item.length<2||item.length>28)return null;
    const ids=findIngredients(item),label=nice(item,ids,raw);
    if(!ctx.mem.likes.includes(label))ctx.mem.likes.push(label);ids.forEach(id=>{if(!ctx.mem.likeIds.includes(id))ctx.mem.likeIds.push(id);ctx.mem.avoid=ctx.mem.avoid.filter(x=>x!==id)});
    ctx.mem.dislikes=ctx.mem.dislikes.filter(x=>x!==label);saveMem();return {ids,label}}
  function noteDislike(item,raw){item=itemClean(item);if(!item||item.length<2||item.length>28)return null;
    const ids=findIngredients(item),label=nice(item,ids,raw);
    if(!ctx.mem.dislikes.includes(label))ctx.mem.dislikes.push(label);ids.forEach(id=>{if(!ctx.mem.avoid.includes(id))ctx.mem.avoid.push(id);ctx.mem.likeIds=ctx.mem.likeIds.filter(x=>x!==id)});
    ctx.mem.likes=ctx.mem.likes.filter(x=>x!==label);saveMem();return {ids,label}}
  function noteAllergy(item){const out=[];for(const [rx,id,lab,labE] of ALLERGY_MAP)if(rx.test(item)&&!out.find(o=>o[0]===id))out.push([id,en()?labE:lab]);
    out.forEach(([id])=>{if(!ctx.mem.allergies.includes(id))ctx.mem.allergies.push(id)});if(out.length)saveMem();return out.map(o=>o[1])}
  const memLine=()=>{const m=ctx.mem,p=[];if(ctx.userName)p.push(T2("adın "+ctx.userName,"your name is "+ctx.userName));
    if(m.likes.length)p.push(T2("sevdiklerin: "+m.likes.slice(-6).join(", "),"you like: "+m.likes.slice(-6).join(", ")));
    if(m.dislikes.length)p.push(T2("sevmediklerin: "+m.dislikes.slice(-6).join(", "),"you dislike: "+m.dislikes.slice(-6).join(", ")));
    if(m.allergies.length)p.push(T2("alerjilerin: "+m.allergies.map(id=>(ALLERGY_MAP.find(x=>x[1]===id)||[0,0,id,id])[2]).join(", "),"allergies: "+m.allergies.map(id=>(ALLERGY_MAP.find(x=>x[1]===id)||[0,0,id,id])[3]).join(", ")));
    Object.entries(m.facts).forEach(([k,v])=>p.push(`${k}: ${v}`));return p};
  const quickPick=(f)=>{const l=recommend(Object.assign({ings:[]},f))||[];return l[0]||null};
  function offerQuick(f,lead){const r=quickPick(f);if(!r)return lead;ctx.q=null;ctx.lastRecipe=r;ctx.offer={type:"steps",r};
    chips([T2("Evet, anlat","Yes, walk me through"),T2("Başka öner","Something else")]);
    return lead+"\n"+T2(`${link(r)} – ${L(r,"time")||r.mins+" dk"}, ${LV(r.level)}. Adım adım anlatayım mı?`,`${link(r)} – ${L(r,"time")||r.mins+" min"}, ${LV(r.level)}. Shall I walk you through it?`)}
  function menuFor(label,country){
    const pick1=(f)=>quickPick(Object.assign({country:country||null},f));
    const items=[[T2("Çorba","Soup"),pick1({soup:true})],[T2("Ana yemek","Main"),pick1({main:true,noSoup:true,noDessert:true})],[T2("Tatlı","Dessert"),pick1({dessert:true})]].filter(x=>x[1]);
    if(!items.length)return null;ctx.lastList=items.map(x=>x[1]);ctx.lastRecipe=items[0][1];
    chips([T2("İlkini anlat","Tell me about the first"),T2("Başka menü","Another menu")]);
    return label+"\n"+bullets(items.map(([k,r])=>`${k}: ${link(r)} – ${L(r,"time")||r.mins+" dk"}`))}
  const CFACTS_TR=["Domates Orta ve Güney Amerika kökenli; Avrupa'ya 16. yüzyılda geldi ve ilk zamanlar süs bitkisi gibi görüldüğü anlatılır. 🍅","'Marco Polo makarnayı Çin'den getirdi' hikâyesi çok yaygın ama büyük olasılıkla bir efsane; İtalya'da kuru makarna 12. yüzyıldan beri kayıtlarda geçiyor. 🍝","Biberin acısını veren kapsaisin süt yağında çözünür; ağzın yanınca su yerine süt ya da yoğurt daha iyi gelir. 🌶️🥛","Soğan doğrarken gözümüzü yakan şey, soğan hücreleri kesilince çıkan kükürtlü bir gaz. Soğanı önceden soğutmak bunu azaltabilir. 🧅","'Yoğurt' kelimesi Türkçeden dünya dillerine geçti; yoğurmak kökünden geliyor. 🥛","Tiramisu, İtalyanca 'beni yukarı çek' anlamına geliyor; kahve ve kakao enerjisine bir selam. ☕","Safran dünyanın en pahalı baharatlarından; bir kilosu için yüz binden fazla çiçeğin tek tek toplanması gerekiyor. 🌸","Türk kahvesi geleneği ve keşkek, UNESCO'nun somut olmayan kültürel miras listesinde yer alıyor. ☕","Patates And Dağları kökenli; Avrupa'ya geldikten sonra bile bir süre insanlar yemeye çekinmiş. 🥔","Sushi'deki 'su' balık değil, sirkeli pirinç demek; ilk zamanlar pirinç balığı saklamak için kullanılıyormuş. 🍣","Kakao ağacının bilimsel adı 'Theobroma cacao', yani 'tanrıların yiyeceği'. 🍫","Lavaş, UNESCO listesine birkaç ülkenin ortak mirası olarak girdi. 🫓","Baklavanın ince yufkasını yapan ustalar için 'kâğıt gibi aç' demek bir meydan okumadır; 30–40 kata kadar yufka kullanılabilir. 🥮","Vanilya, safrandan sonra en pahalı baharatlardan biri sayılır; çünkü her çiçek elle tozlaştırılıyor. 🌼"];
  const CFACTS_EN=["Tomatoes come from Central and South America; they reached Europe in the 16th century and were at first treated as an ornamental plant. 🍅","The story that Marco Polo brought pasta from China is very popular but most likely a myth; dried pasta appears in Italian records from the 12th century. 🍝","The heat in chillies comes from capsaicin, which dissolves in fat; milk or yoghurt cools your mouth better than water. 🌶️🥛","The sting when you chop onions comes from a sulphur gas released when the cells are cut. Chilling the onion first can reduce it. 🧅","The word 'yoghurt' travelled into world languages from Turkish. 🥛","Tiramisu means 'pick me up' in Italian, a nod to the coffee and cocoa. ☕","Saffron is among the world's priciest spices; a kilo takes well over a hundred thousand hand-picked flowers. 🌸","Turkish coffee culture and keşkek are both on UNESCO's intangible heritage list. ☕","Potatoes come from the Andes; even after reaching Europe people hesitated to eat them for a while. 🥔","The 'su' in sushi refers to the vinegared rice, not the fish. 🍣","The cacao tree's scientific name, Theobroma cacao, means 'food of the gods'. 🍫","Lavash joined UNESCO's list as a shared heritage of several countries. 🫓","Vanilla is one of the most expensive spices after saffron because every flower is pollinated by hand. 🌼"];
  const OPINIONS=[
    [/ananasli pizza|pizza(da|ya)? ananas|pineapple (on )?pizza/,"Ananaslı pizza mı? 🍍 Tatlı-tuzlu dengesini sevenler için gayet mantıklı; geleneksel İtalyan mutfağı pek onaylamaz ama damak meselesi. Ben küçük miktarda, yanında acılı bir şeyle denerim. Sen hangi tarafsın?","Pineapple on pizza? 🍍 Sweet-and-salty fans love it; traditional Italian cooks frown, but taste is taste. I'd try a little with something spicy. Which side are you on?"],
    [/(sogansiz|sogan(li)?) menemen|menemen.*(sogan)/,"Menemende soğan tartışması Türkiye'nin en ünlü mutfak kavgalarından! 🧅 Soğanlısı daha tatlı ve derin, soğansızı daha hafif ve domatesli olur. Ben tatlı bir derinlik için soğanlıyı seçerim ama ikisi de doğru. Sen hangisisin?","The onion-in-menemen debate is one of Turkey's great kitchen feuds! 🧅 With onion it's sweeter and deeper, without it's lighter and more tomatoey. I lean towards onion, but both are right. Which camp are you in?"],
    [/cay mi kahve mi|kahve mi cay mi|tea or coffee/,"Çay mı kahve mi? ☕ Sabah çay, yemek sonrası Türk kahvesi diyorum; ikisi de sofrada kendi yerini bulur. Sen hangisine daha çok sarılıyorsun?","Tea or coffee? ☕ Tea in the morning, Turkish coffee after a meal, I say. Which one do you reach for more?"],
    [/tatli mi tuzlu mu|tuzlu mu tatli mi|sweet or savou?ry/,"Tatlı mı tuzlu mu? 😄 Zor ama tuzlu kazanır; yine de iyi bir tatlı olmadan sofra eksik kalır. Sen hangisine daha çok yönelirsin?","Sweet or savoury? 😄 Tough, savoury edges it, but a meal without a good dessert feels incomplete. Which do you lean to?"],
    [/ketcapli makarna|makarna(ya)? ketcap|ketchup on pasta/,"Ketçaplı makarna çocukluk yemeği, kimsenin kalbini kırmayalım. 🍝 Ama biraz domates salçası, zeytinyağı ve sarımsakla aynı kolaylıkta çok daha lezzetli bir sos yapabilirsin. İster misin tarifini vereyim?","Pasta with ketchup is childhood comfort food, no judgement. 🍝 But tomato paste, olive oil and garlic make a far tastier sauce with the same effort. Want the recipe?"],
    [/pilav(i)? (uste|ustune)|pilav ustu|rice (under|on top)/,"Pilav üstü mü yanında mı, o da bir kültür meselesi! 🍚 Sulu yemeklerde pilavı üstüne koymak sosu da yedirir, ben onu severim. Sen?","Rice under or beside the dish is a cultural question! 🍚 With saucy dishes I like it underneath so it soaks up the sauce. You?"]
  ];
  const CHAT_CAPS=()=>T2("Şunları yapabilirim:\n- **Yemek önermek** (malzemeye, ülkeye, süreye, diyete göre) ve **"+RECIPES.length+" tarifi adım adım anlatmak**\n- **Mutfak sorularına cevap vermek**: pişirme sıcaklıkları, \"neden çöktü/kabarmadı/lapa oldu\" gibi sorunlar, saklama, gıda güvenliği, baharat-malzeme rehberi\n- **Dünya mutfakları ve Türk mutfağı** hakkında konuşmak\n- **Ölçü ve sıcaklık dönüştürmek** (\"2 su bardağı un kaç gram\", \"180 C kaç F\"), basit işlem yapmak\n- **Mutfak terimlerini açıklamak** (\"blanşe nedir?\"), ipucu vermek\n- **Bilgi yarışması, bilmece, fıkra, hikâye, şiir, atasözü** 🎲\n- Tercihlerini (alerji, sevmediklerin) hatırlamak ve sohbet etmek 🙂\nBir şey söyle, ben de eşlik edeyim!","Here's what I can do:\n- **Suggest dishes** and **walk you through "+RECIPES.length+" recipes**\n- **Answer cooking questions**: temperatures, fixing problems, storage, food safety, ingredients\n- **Talk about world cuisines**\n- **Convert units and temperatures** (\"2 cups flour in grams\", \"350 F to C\")\n- **Explain kitchen terms**, tips, jokes\n- Remember your preferences (allergies, dislikes) and chat 🙂");

  function answerPending(text,n,phase){
    const q=ctx.q;if(!q)return null;
    const FREE=q.type==="vent";if(phase==="strict"&&FREE)return null;if(phase==="free"&&!FREE)return null;
    const yes=/^(evet|olur|tabi|tabii|isterim|isterim|aynen|yes|sure|yep|ok|okay|tamam|olsun|hadi)\b/.test(n);
    const no=/^(hayir|yok|istemem|gerek yok|no|nope|not now|sonra)\b/.test(n);
    // yeni, belirgin bir yemek isteği geldiyse bekleyen soruyu bırak
    if(!yes&&!no&&(findRecipe(text,true)||/tarif|nasil yapil|malzeme|oner\b|kac dk|kalori/.test(n))){ctx.q=null;return null}
    ctx.q=null;
    switch(q.type){
      case "vent":{
        if(no)return T2("Olur, anlatmak zorunda değilsin. İstersen sadece yanında oturur, sıcak bir şeyler konuşuruz. 🫶 Bir şey çekiyor mu canın?","No problem, you don't have to. I can just keep you company. 🫶 Anything you're craving?");
        chips([T2("Teselli yemeği öner","Suggest comfort food"),T2("Şaka yap","Tell me a joke"),T2("İlginç bir bilgi","A fun fact")]);
        return VAR("vent",[T2("Seni dinledim, bunları taşımak kolay değil. 💛 Bazen küçük bir şey bile iyi gelir: sıcak bir çorba, sevdiğin bir koku. İstersen sana sıcacık bir şey önereyim, ya da konuşmaya devam edelim.","I hear you; that's a lot to carry. 💛 Sometimes something small helps: a warm soup, a favourite smell. I can suggest something comforting, or we can keep talking."),T2("Anlattığın için teşekkürler. Bunun bir yemekle geçmeyeceğini biliyorum ama sıcak bir şeyler karnı da ruhu da biraz yatıştırır. 💛 Önereyim mi, yoksa biraz daha mı konuşalım?","Thanks for telling me. A meal won't fix it, but something warm does settle the stomach and the mind a bit. 💛 Shall I suggest something, or keep talking?")]);}
      case "guests":{const m=n.match(/\d+/);if(m){ctx.slots=S0();ctx.slots.people=+m[0];return nextStep(ctx.slots,T2(`${m[0]} kişilik bir sofra, harika! 🎉`,`A table for ${m[0]}, lovely! 🎉`))}
        if(no)return T2("Tamam, o zaman başka bir zaman. 🙂","Okay, another time. 🙂");return T2("Kaç kişi olacaksınız? (bir sayı yazman yeterli)","How many of you will there be? (just a number)")}
      case "taste":{
        if(/tuzlu|salty|savou?ry/.test(n)){ctx.slots=S0();ctx.slots.noDessert=true;return answerFromSlots(ctx.slots,T2("Tuzlu gidiyoruz:","Going savoury:"))}
        if(/tatli|sweet|dessert/.test(n)){ctx.slots=S0();ctx.slots.dessert=true;return answerFromSlots(ctx.slots,T2("Tatlı olsun:","Something sweet:"))}
        if(/ikisi|hepsi|both|fark etmez/.test(n)){ctx.slots=S0();return nextStep(ctx.slots)}
        return null}
      case "allergy":{const found=noteAllergy(n);
        if(found.length)return T2(`Not aldım: **${found.join(", ")}**. Bundan sonra öneride bunları içeren tarifleri elerim. 🛡️ Bu not sadece bu tarayıcıda saklanır; "unut: alerjilerim" dersen silerim. Yine de etiketleri kontrol etmeyi unutma.`,`Noted: **${found.join(", ")}**. I'll filter out recipes with these from now on. 🛡️ It's saved only in this browser; say "forget: my allergies" to clear it. Still check labels.`);
        if(tok(n).length<=3){ctx.q={type:"allergy"};return T2("Bunu tam tanıyamadım. Yumurta, süt, gluten, kuruyemiş, yer fıstığı, soya, susam, balık ya da kabuklu deniz ürünlerinden hangisi?","I didn't recognise that one. Is it egg, milk, gluten, nuts, peanuts, soy, sesame, fish or shellfish?")}
        return null}
      case "occasion":{
        if(yes||/tatli|pasta|kek|dessert|cake/.test(n)){ctx.slots=S0();ctx.slots.dessert=true;ctx.slots.asked=2;return answerFromSlots(ctx.slots,T2("Kutlama için tatlıdan başlayalım:","For a celebration, let's start with dessert:"))}
        if(no)return T2("Olur, o zaman sadece sohbet edelim. 🙂 Ne oldu, anlatmak ister misin?","Okay, then let's just chat. 🙂 What happened, want to tell me?");
        return null}
      case "mood_food":{
        if(yes){return offerQuick({minutes:25,easy:true,noDessert:true},T2("Güzel, kolay ve hızlı bir şey bulayım:","Great, let me find something easy and quick:"))}
        if(no)return T2("Tamam. O zaman sohbet edelim; bugün nasıl geçti?","Okay. Then let's chat; how was your day?");return null}
      case "ate":{
        if(yes){chips([T2("Yemek öner","Suggest a dish")]);return T2("Güzel! 😊 Ne yedin, beğendin mi? İstersen bir sonraki öğün için fikir vereyim.","Nice! 😊 What did you have, did you enjoy it? I can give ideas for your next meal if you like.")}
        if(no)return offerQuick({minutes:25,easy:true,noDessert:true},T2("O zaman bir şeyler yiyelim, aç karnına her şey daha zor. 🙂 Kolay bir şey bulayım:","Then let's get you something, everything's harder on an empty stomach. 🙂 Let me find an easy one:"));
        return null}
      case "plan":{
        if(yes){return T2("Güzel! Ne düşünüyorsun? Söyle, birlikte tamamlayalım; ya da elindeki malzemeleri yaz, ona göre bakayım. 🙂","Nice! What are you thinking? Tell me and we'll refine it together, or list what you have and I'll look. 🙂")}
        if(no){ctx.slots=S0();return nextStep(ctx.slots,T2("Hiç sorun değil, birlikte bakalım! 🙂","No problem, let's look together! 🙂"))}
        return null}
      default:return null}
  }

  function converse(text,n){
    const E=en();
    // --- sıfırlama / baştan başla ---
    if(/^(sifirla|bastan basla|yeni konu|hepsini unut|reset|start over|new topic)\b/.test(n)){
      ctx.slots=S0();ctx.lastFilters=null;ctx.ask=null;ctx.offer=null;ctx.q=null;ctx.step=-1;ctx.stepRecipe=null;ctx.lastList=[];
      chips([T2("Yemek öner","Suggest a dish"),T2("Elimdekilerle tarif","Recipe from what I have")]);
      return T2("Tamam, her şeyi bıraktım, baştan başlıyoruz. 🧼 Notlarını (sevdiklerin, alerjilerin) korudum. Ne yapalım?","Okay, I dropped everything; fresh start. 🧼 I kept your notes (likes, allergies). What shall we do?")}
    // --- bekleyen soruya cevap ---
    const pend=answerPending(text,n,"strict");if(pend!==null)return pend;
    // --- notlar: alerji / sevdiği / sevmediği ---
    let m=n.match(/(?:(.{2,30}?)\s+)?(?:alerjim|alerjisi var|alerjik(?:im)?|intoleransim)\b(?:\s+var)?/)||n.match(/allergic to (.{2,30})/)||n.match(/i have an? (.{2,20}) allergy/)||n.match(/(i'?m|i am) allergic\b/);
    if(m&&!/\balerjen\b/.test(n)){
      const item=(m[1]||m[2]||"").trim();
      if(!item||item==="bir"||item==="benim"||item==="de"){ctx.q={type:"allergy"};chips([T2("Yumurta","Egg"),T2("Süt","Milk"),T2("Gluten","Gluten"),T2("Kuruyemiş","Nuts")]);return T2("Geçmiş olsun, alerjiler ciddi. 🛡️ Neye karşı alerjin var? (birden fazla yazabilirsin)","Allergies are serious, thanks for telling me. 🛡️ What are you allergic to? (you can list several)")}
      const found=noteAllergy(item);
      if(found.length)return T2(`Not aldım: **${found.join(", ")}**. Bundan sonra öneride bunları içeren tarifleri elerim. 🛡️ Bu not sadece bu tarayıcıda saklanır; "unut: alerjilerim" dersen silerim. Yine de ürün etiketlerini kontrol etmeyi unutma.`,`Noted: **${found.join(", ")}**. I'll filter out recipes containing these from now on. 🛡️ It's saved only in this browser; say "forget: my allergies" to clear it. Still check product labels.`);
      ctx.q={type:"allergy"};return T2("Bunu tam tanıyamadım. Yumurta, süt, gluten, kuruyemiş, yer fıstığı, soya, susam, balık ya da kabuklu deniz ürünlerinden hangisi?","I didn't recognise that. Is it egg, milk, gluten, nuts, peanuts, soy, sesame, fish or shellfish?")}
    if(/^(unut|forget)\s*:?\s*(alerji|allerg)/.test(n)){ctx.mem.allergies=[];saveMem();return T2("Alerji notlarını sildim.","Allergy notes cleared.")}
    if(/^(unut|forget)\s*:?\s*(sevdik|sevmedik|tercih|notlar|likes|dislikes)/.test(n)){ctx.mem.likes=[];ctx.mem.likeIds=[];ctx.mem.dislikes=[];ctx.mem.avoid=[];saveMem();return T2("Sevdiklerini ve sevmediklerini sildim.","Likes and dislikes cleared.")}
    if(/beni (taniyor|hatirliyor) musun|ne biliyorsun (bende|benim hakkimda)|benim hakkimda ne|do you (know|remember) me|what do you know about me/.test(n)){
      const p=memLine();chips([T2("Notlarımı sil","Clear my notes")]);
      return p.length?T2("Bu tarayıcıda senin için şunları not aldım:\n","Here's what I've noted for you in this browser:\n")+bullets(p)+"\n"+T2('İstersen "unut: sevdiklerim" ya da "unut: alerjilerim" de.','Say "forget: likes" or "forget: allergies" to clear them.'):T2("Henüz seninle ilgili bir not almadım. Sevdiğin ya da sevmediğin bir şey söylersen aklımda tutarım. 🙂","I haven't noted anything yet. Tell me something you like or dislike and I'll remember. 🙂")}
    if(/^(notlarimi sil|clear my notes)/.test(n)){ctx.mem={likes:[],likeIds:[],dislikes:[],avoid:[],allergies:[],facts:{}};saveMem();return T2("Tüm notlarını sildim.","All your notes are cleared.")}
    if(/(adim ne|ismim ne|beni nasil cagiriyorsun|what'?s my name)/.test(n))return ctx.userName?T2(`Adın **${ctx.userName}**. 😊`,`Your name is **${ctx.userName}**. 😊`):T2("Henüz adını söylemedin. Adını öğrenebilir miyim? ('Adım ...' yazman yeterli) 🙂","You haven't told me yet. May I know it? (just write 'My name is ...') 🙂");
    const likeM=n.match(/(?:^|\s)(.{2,34}?)\s+(?:cok |asiri |bayagi |gercekten )?(?:severim|seviyorum|bayiliyorum|favorim|aşığım|asigim)\b/)||n.match(/\bi (?:really |absolutely )?(?:love|like|adore) (.{2,28})/);
    const disM=n.match(/(?:^|\s)(.{2,34}?)\s+(?:hic |asla )?(?:sevmem|sevmiyorum|yemem|yemiyorum|istemem|hosuma gitmez|midem kaldirmaz|nefret ederim|yiyemem)\b/)||n.match(/\bi (?:really |absolutely )?(?:hate|dislike|don'?t like|can'?t stand|don'?t eat) (.{2,28})/);
    if(disM&&!/^(ben|bu|su|o)$/.test(disM[1])){const it=itemClean(disM[1]);
      if(/^(aci|acili|acisi)/.test(it)||/spicy|hot/.test(it)){ctx.prefs.spicy=-1;savePrefs();return T2("Anladım, acıyı sevmiyorsun; önerilerimi acısız tutacağım. 🙂","Got it, no spice for you; I'll keep suggestions mild. 🙂")}
      const nd=noteDislike(disM[1],text);
      if(nd)return VAR("dis",[T2(`Tamam, **${nd.label}** listende sevmediklerin arasında. `+(nd.ids.length?"Bundan sonra önerilerde bunu içeren tarifleri elerim. 🙅":"Önerirken aklımda tutarım. 🙅")+" Peki bunun yerine ne seversin?",`Okay, **${nd.label}** goes on your dislike list. `+(nd.ids.length?"I'll filter out recipes with it from now on. 🙅":"I'll keep it in mind. 🙅")+" What do you like instead?"),T2(`Not aldım: **${nd.label}** yok. 🙅 `+(nd.ids.length?"Önerilerde artık karşına çıkmaz. ":"")+"Hangi malzemeleri daha çok seversin?",`Noted: no **${nd.label}**. 🙅 `+(nd.ids.length?"It won't show up in suggestions now. ":"")+"Which ingredients do you enjoy most?")])}
    if(likeM&&!/\b(bu|su|o)\s+(yemegi|tarifi)\b/.test(n)&&!findRecipe(text,true)){
      const nl=noteLike(likeM[1],text);
      if(nl){chips([T2(`${cap(nl.label)} ile bir şey öner`,`Suggest something with ${nl.label}`),T2("Hayır, sohbet edelim","No, just chat")]);
        return VAR("like",[T2(`**${cap(nl.label)}** mi? Güzel seçim! 😋 Aklımda tutuyorum, önerilerde ona öncelik veririm. İstersen şimdi onunla bir şey bulayım.`,`**${cap(nl.label)}**? Great choice! 😋 I'll remember and favour it. Want me to find something with it now?`),T2(`Not aldım, **${nl.label}** sevdiklerin arasında. 🙂 Onu hangi yemeklerde yemeyi seversin?`,`Noted, **${nl.label}** is on your likes. 🙂 What dishes do you like it in?`)])}}
    // --- görüş sorusu ---
    for(const [rx,tr,eng] of OPINIONS)if(rx.test(n)){chips([T2("Hangi tarafsın?","Which side?"),T2("Başka bir tartışma","Another debate")]);return E?eng:tr}
    if(/\b(sence|bence sen|your opinion|what do you think)\b/.test(n)&&!findRecipe(text,true)){
      return VAR("opi",[T2("Benim tarafım: lezzet dört şeyin dengesi, **tuz, asit, yağ ve tazelik**. Sence yemek en çok hangisinden yoksun kalıyor? 🧂","My view: flavour is a balance of four things, **salt, acid, fat and freshness**. Which one do you think dishes miss most? 🧂"),T2("Dürüst olayım, damak çok kişisel; ama ben iyi malzemeyi sade bırakan tarafı tutarım. Sen daha baharatlı mı sever, yoksa sade mi? 🙂","Honestly taste is personal, but I side with letting good ingredients stay simple. Do you prefer spicy or simple? 🙂")])}
    // --- yemek isteği gibi duruyorsa sohbete karışma ---
    const isFoodAsk=findRecipe(text,true)||/\b(tarif|malzeme|kalori|oner|yerine|pisir|nasil yapil|how (do|to)|recipe|suggest|ingredients?)\b/.test(n)||cKeys(parseC(text,n)).length>=1&&!/\b(ben|bugun|dun|cok|biraz)\b/.test(n);
    // --- Şef hakkında ---
    if(/ne yersin|yemek yer misin|aciktin mi|karnin ac mi|do you eat|are you hungry/.test(n))return VAR("eat",[T2("Ben bir bilgisayar programıyım, yemek yiyemem ama sizin yemek yaptığınızı hayal etmek bana yetiyor! 😄 Sen bugün ne yedin?","I'm a computer program so I can't eat, but imagining you cooking is plenty for me! 😄 What did you eat today?"),T2("Karnım hiç acıkmıyor, bu yüzden tariflerde hep sizin lezzetinize bakıyorum. 🍽️ Sen en son ne güzel yedin?","I never get hungry, so I judge recipes only by what you'd enjoy. 🍽️ What's the best thing you ate lately?")]);
    if(/uyur musun|uyuyor musun|uykun var mi|do you sleep/.test(n))return T2("Uyumam; sen yazdığında hemen buradayım. 🌙 Ama sen dinlenmeyi ihmal etme, iyi bir yemek de iyi bir uykudan sonra daha güzel olur.","I don't sleep; I'm here the moment you write. 🌙 But don't skip rest, good food tastes better after good sleep.");
    if(/duygun var mi|hissediyor musun|mutlu musun|uzgun musun|do you have feelings|are you happy/.test(n))return T2("Sanırım insanlar gibi hissetmiyorum, ben kurallarla çalışan küçük bir program. Ama biriyle güzel bir yemeği konuşurken kullandığım kelimeler benim için en yakın mutluluk. 😊 Sen bugün nasılsın?","I don't think I feel like people do; I'm a small rule-based program. But talking about a good meal is the closest thing to happiness for me. 😊 How are you today?");
    if(/chatgpt|gpt|claude|gemini|copilot|llama|openai|anthropic/.test(n)&&/misin|musun|mu\b|are you|is this/.test(n))return T2("Hayır, ben onlardan biri değilim. Ben Dünya Mutfağı'nın kendi küçük yapay zekâsıyım: kurallar, istatistik ve elle yazılmış mutfak bilgisiyle tarayıcında çalışıyorum, dışarıya soru göndermiyorum. Bu yüzden serbest sohbette onlar kadar bilgili değilim, ama yemek konusunda seninle olabildiğince ilgileniyorum. 🙂","No, I'm not any of those. I'm the Dünya Mutfağı site's own small AI: rules, statistics and hand-written cooking knowledge running in your browser, and I don't send your questions anywhere. So I'm not as knowledgeable in open chat, but I'll be as helpful as I can with food. 🙂");
    if(/internete bagli misin|internet(siz)? calis|are you online|do you need internet/.test(n))return T2("Hayır, tarayıcının içinde çalışıyorum; sorularını bir sunucuya göndermiyorum. İnternet olmasa da tarifleri bilirim (fotoğraflar hariç). 🌐","No, I run inside your browser and don't send your questions to a server. I know the recipes even offline (photos aside). 🌐");
    if(/hobin|ne yapmayi seversin|bos zamanin|your hobby|free time/.test(n))return T2("Hobim tarifleri birbirine bağlamak: hangi yemek hangisine yakışır, hangi malzeme neyin yerine geçer… 🧩 Senin hobilerin neler?","My hobby is connecting recipes: what goes with what, what can replace what… 🧩 What are your hobbies?");
    if(/neler yapabilirsin|ne ise yararsin|nasil yardimci olursun|ne yapabilirsin|what can you do|how can you help/.test(n)){chips([T2("Yemek öner","Suggest a dish"),T2("Elimdekilerle tarif","Recipe from what I have"),T2("Bir mutfak sorusu","A cooking question")]);return CHAT_CAPS()}
    if(/(kendin\w*|senin|sen)\s+hakkinda\s+bilgi|^hakkinda bilgi ver|kendini tanit|introduce yourself|tell me about yourself/.test(n))return T2("Ben **Şef**, Dünya Mutfağı'nın yapay zekâ yardımcısıyım. 👨‍🍳 Sitedeki "+RECIPES.length+" tarifi tanırım, yemek önerir, adım adım anlatır, malzemeye göre tarif bulur ve sohbet ederim. Sen kimsin, mutfakta nasılsın: yeni mi başlıyorsun, yoksa usta mı?","I'm **Chef**, the site's AI helper. 👨‍🍳 I know the "+RECIPES.length+" recipes here, suggest dishes, walk you through them, find recipes from your ingredients and chat. Who are you, and how are you in the kitchen: just starting, or a pro?");
    const skill=n.match(/\b(acemiyim|yeni basliyorum|yeni basladim|hic yemek yapamam|yemek yapmayi bilmem|ustayim|iyi yemek yaparim|a beginner|just starting|i'?m a pro|i cook well)\b/);
    if(skill){const k=/acemi|yeni|bilmem|yapamam|beginner|starting/.test(skill[0])?T2("acemi","beginner"):T2("deneyimli","experienced");ctx.mem.facts[T2("mutfak seviyesi","kitchen level")]=k;saveMem();
      chips([T2("Kolay bir şey öner","Suggest something easy")]);
      return k===T2("acemi","beginner")?T2("Harika, herkes bir yerden başlıyor! 🌱 Sana kolay ve affedici tarifler seçerim; takıldığın yerde de sorabilirsin. Kolay bir şeyle başlayalım mı?","Great, everyone starts somewhere! 🌱 I'll pick easy, forgiving recipes and you can ask whenever you're stuck. Shall we start with something easy?"):T2("Süper, o zaman biraz iddialı tarifler de çıkarabilirim. 👨‍🍳 Bugün kendini zorlamak ister misin?","Great, then I can bring out more ambitious recipes. 👨‍🍳 Feel like a challenge today?")}
    // --- ruh hâli ve gün anlatımı ---
    const OCC=[
      [/dogum gunu|birthday|yil donumu|anniversary|kutlama|mezuniyet/,()=>{ctx.q={type:"occasion"};return T2("Kutlama mı? Ne güzel! 🎂 Dört kişi mi kırk kişi mi, bilmiyorum ama tatlı mutlaka olmalı. Önce tatlı seçeneklerine bakalım mı?","A celebration? Lovely! 🎂 Whatever the headcount, there has to be dessert. Shall we look at dessert options first?")}],
      [/(sevgilim|kiz arkadasim|erkek arkadasim|\besim\b|romantik|date night|girlfriend|boyfriend|my wife|my husband|romantic|candle)/,()=>{const mn=menuFor(T2("Romantik bir akşam için hafif ama etkileyici bir menü: 🕯️","A light but impressive menu for a romantic evening: 🕯️"));return mn||T2("Romantik bir akşam mı? 🕯️ Çok uğraştırmayan ama hava atan bir şey bulalım: Hafif bir çorba, güzel bir ana yemek ve küçük bir tatlı.","A romantic evening? 🕯️ Let's find something that's not too fussy but impressive.")}],
      [/misafir|arkadaslar (geliyor|gelecek)|aile (geliyor|gelecek)|akraba|davet|friends (are )?(coming|visiting)|guests|people over|family (is )?coming|having (friends|people)/,()=>{ctx.q={type:"guests"};chips(["2","4","6","8"]);return T2("Misafir mi geliyor, ne güzel! 🎉 Kaç kişi olacaksınız?","Guests coming, how nice! 🎉 How many of you will there be?")}],
      [/\b(sinav|vize|final|odev|ders calis|exam|midterm|deadline)\b/,()=>offerQuick({minutes:20,easy:true,noDessert:true},T2("Sınav dönemi zor, farkındayım. 📚 Düzgün beslenmek odaklanmaya yardım eder; uzun uğraştırmayan bir şey bulayım:","Exam time is tough, I know. 📚 Eating properly helps focus; let me find something quick:"))],
      [/\b(piknik|kamp|yolculuk|seyahat|picnic|camping|road trip)\b/,()=>menuFor(T2("Piknik/yol için taşınabilir ve soğuk da güzel olanlar: 🧺","Portable dishes that taste good cold, for a picnic or trip: 🧺"))||null],
      [/\b(iftar|sahur|ramazan|bayram|kandil)\b/,()=>menuFor(T2("Sofraya yakışan bir menü: 🌙","A menu that suits the table: 🌙"),"tr")],
      [/\b(yilbasi|noel|christmas|new year|kutlama yemegi)\b/,()=>menuFor(T2("Yılbaşı/özel akşam için bir menü: 🎄","A menu for a festive evening: 🎄"))],
      [/\b(ogrenciyim|ogrenci evi|param yok|butcem dar|ucuz|ekonomik|cheap|on a budget|student)\b/,()=>offerQuick({minutes:30,easy:true,noDessert:true},T2("Bütçe dostu ve basit malzemeli bir şey bulalım: 💸","Let's find something budget-friendly with simple ingredients: 💸"))],
      [/\b(hasta(yim)?|grip|usuttum|ates(im)?|bogazim|oksuruk|nezle|i'?m sick|have a cold|sore throat)\b/,()=>{const r=RECIPES.find(x=>x.key==="tr-0");ctx.q=null;ctx.lastRecipe=r;ctx.offer={type:"steps",r};chips([T2("Evet, anlat","Yes, walk me through"),T2("Başka öner","Something else")]);
        return T2("Geçmiş olsun! 🤒 Sıcak bir çorba hafif ve rahatlatıcı olur: "+link(r)+". Şikâyetin sürerse mutlaka bir sağlık uzmanına danış, ben sadece yemek önerebilirim. Tarifini anlatayım mı?","Get well soon! 🤒 A warm soup is light and soothing: "+link(r)+". If it persists, please see a health professional; I can only suggest food. Shall I walk you through it?")}]
    ];
    for(const [rx,fn] of OCC)if(rx.test(n)&&!/\b(tarif|nasil yapil)\b/.test(n)){const out=fn();if(out)return out}
    const MOODS2=[
      [/yorgun|yoruldum|yorulmus|bitkin|halsiz|enerjim yok|uykum var|tukendim|exhausted|tired|worn out/,
        ()=>offerQuick({minutes:20,easy:true,noDessert:true},VAR("tired",[T2("Yorgun bir gün demek. 😮‍💨 Uğraştırmayan, kolay bir şey bulalım:","Sounds like a tiring day. 😮‍💨 Let's find something easy:"),T2("Anlıyorum, bugün mutfakta uzun kalmak istemezsin. Hızlı bir şey bakalım:","I get it, you don't want a long time in the kitchen today. A quick one:")]))],
      [/stres|gergin|bunaldim|kaygi|endise|stressed|anxious|overwhelmed/,
        ()=>{ctx.q={type:"mood_food"};chips([T2("Evet","Yes"),T2("Hayır","No")]);return VAR("stress",[T2("Bunu duyduğuma üzüldüm. 🫶 Birkaç yavaş nefes (4 saniye al, 4 tut, 6 ver) çoğu zaman biraz yardımcı olur. İstersen hızlı ve kolay bir şey bulayım, mutfakta elini meşgul etmek bile rahatlatır. Bulayım mı?","Sorry to hear that. 🫶 A few slow breaths (in 4, hold 4, out 6) often help a bit. Want me to find something quick and easy? Keeping your hands busy in the kitchen can be calming. Shall I?"),T2("Zor bir dönemden geçiyor olabilirsin. 🫶 Kafanı toplamak için küçük, kolay bir tarif iyi gelebilir. Bir şey bulayım mı?","You might be going through a lot. 🫶 A small, easy recipe can help clear your head. Shall I find one?")])}],
      [/uzgun|mutsuz|moralim bozuk|canim sikkin|kederli|aglad|\bsad\b|feel down|feeling low|depress/,
        ()=>{ctx.q={type:"vent"};chips([T2("Anlatayım","Let me tell you"),T2("Teselli yemeği öner","Suggest comfort food")]);return VAR("sad",[T2("Üzgün olduğunu duyduğuma üzüldüm. 💛 İstersen ne olduğunu anlat, dinlerim. Anlatmak istemezsen de olur.","I'm sorry you're feeling low. 💛 Tell me what happened if you like, I'll listen. And that's okay if you'd rather not."),T2("Moralin bozuk, sana sarılabilseydim. 🫂 Biraz anlatmak ister misin, yoksa sıcak bir şeyler mi konuşalım?","I wish I could give you a hug. 🫂 Would you like to talk about it, or shall we talk about something warm to eat?")])}],
      [/yalnizim|yalniz hissed|kimsem yok|lonely|feel alone/,
        ()=>{ctx.q={type:"vent"};return T2("Yalnız hissetmek zor. 💛 Burada seninle konuşuyorum, istediğin kadar. Ne zamandır böyle hissediyorsun, anlatmak ister misin? Bir de sevdiğin biriyle birlikte bir şey pişirmek bazen çok iyi gelir.","Feeling lonely is hard. 💛 I'm here to talk as long as you like. Want to tell me more? Cooking something with someone you like can really help, too.")}],
      [/mutluyum|cok iyiyim|harikayim|keyfim yerinde|heyecanliyim|sevindim|i'?m happy|feeling great|excited/,
        ()=>{chips([T2("Evet, tatlı öner","Yes, suggest dessert"),T2("Sohbet edelim","Let's chat")]);ctx.q={type:"occasion"};return VAR("happy",[T2("Ne güzel, enerjin bana da geçti! 😄 Bir kutlama gibi bir şey mi var? İstersen bunu bir tatlıyla taçlandıralım.","Lovely, your energy is catching! 😄 Is there something to celebrate? Let's top it with a dessert."),T2("Buna çok sevindim! 🎉 Sebebini merak ettim, anlatır mısın? İstersen güzel bir yemekle kutlayalım.","So glad to hear it! 🎉 I'm curious what's behind it. Shall we celebrate with a nice dish?")])}],
      [/sikildim|sikiliyorum|canim sikiliyor|bored|i'?m bored/,
        ()=>{chips([T2("İlginç bir bilgi","A fun fact"),T2("Şaka yap","Tell me a joke"),T2("Yemek öner","Suggest a dish")]);return VAR("bored",[T2("Sıkıntıyı yemekle dağıtmak da bir yol! 😄 Ne yapalım: ilginç bir mutfak bilgisi mi, şaka mı, yoksa yeni bir tarif keşfi mi?","Fighting boredom with food is a fine way! 😄 What shall we do: a fun food fact, a joke, or discover a new recipe?"),T2("Hadi bir şeyler yapalım! İlginç bir bilgi, bir şaka ya da hiç yapmadığın bir ülkenin tarifi, hangisi?","Let's do something! A fun fact, a joke or a recipe from a country you've never cooked, which one?")])}],
      [/sinirli|sinirlendim|kiziyorum|cok kizgin|angry|furious|annoyed/,
        ()=>T2("Seni anlıyorum. 😮‍💨 Biraz nefes al. Mutfakta hamur yoğurmak ya da sebze doğramak gerçekten sinir atmaya yarıyor. İstersen anlat, ne oldu?","I hear you. 😮‍💨 Take a breath. Kneading dough or chopping vegetables really does help let off steam. Tell me what happened if you like.")],
    ];
    for(const [rx,fn] of MOODS2)if(rx.test(n)&&!/\b(tarif|nasil yapil)\b/.test(n)){const out=fn();if(out)return out}
    // --- merak / bilgi ---
    if((/ilginc|enteresan|bilgi ver|bir sey (anlat|ogret)|fun fact|interesting|tell me something|trivia/.test(n)&&!findRecipe(text,true)&&!kbFind(n))||(ctx.lastTopic==="fact"&&ctx.lastTopicTurn===ctx.turns-1&&/^(bir tane daha|bir daha|baska|bir tane|daha|another|more|one more|devam)\b/.test(n))){ctx.lastTopic="fact";ctx.lastTopicTurn=ctx.turns;chips([T2("Bir tane daha","Another one"),T2("Yemek öner","Suggest a dish")]);return "💡 "+VAR("fact",E?CFACTS_EN:CFACTS_TR)}
    // --- söylem: neden / peki / evet / hayır ---
    if(/^(neden|niye|why|ne icin|peki neden)\??$/.test(n)||/^(neden|niye) (bunu|onu|bunlari|bunlar)/.test(n)){
      const f=ctx.turns-(ctx.lfTurn||0)<=2?ctx.lastFilters:null;
      if(f){const bits=[];if(f.minutes)bits.push(T2(`${f.minutes} dk altında`,`under ${f.minutes} min`));if(f.d&&f.d.length)bits.push(f.d.join(", "));if(f.a&&f.a.length)bits.push(T2(f.a.join(", ")+" içermeyen",f.a.join(", ")+"-free"));if(f.country)bits.push(T2("seçtiğin mutfak","your chosen cuisine"));if(f.ings&&f.ings.length)bits.push(T2("elindeki malzemeler","your ingredients"));if(f.easy)bits.push(T2("kolay olması","being easy"));
        return T2("Önerileri söylediklerine göre seçtim"+(bits.length?": "+bits.join(", "):"")+". Ayrıca fotoğrafı olan ve özenle hazırlanmış tariflere biraz öncelik veriyorum. Beğenmediysen neyi değiştireyim?","I picked them from what you told me"+(bits.length?": "+bits.join(", "):"")+". I also slightly favour recipes with photos and carefully written ones. If you don't like them, what should I change?")}
      if(ctx.lastRecipe)return T2(`${link(ctx.lastRecipe)} için neyi merak ediyorsun? Hikâyesi, malzemesi ya da neden böyle yapıldığı hakkında konuşabiliriz.`,`What are you curious about for ${link(ctx.lastRecipe)}? We can talk about its story, ingredients or why it's made that way.`)}
    if(/^(anlamadin|yanlis anladin|hayir onu demedim|onu demedim|olmadi|yanlis|that'?s wrong|you got it wrong|not what i meant)\b/.test(n)){
      chips([T2("Baştan başla","Start over"),T2("Yemek öner","Suggest a dish")]);
      return VAR("wrong",[T2("Kusura bakma, yanlış anlamış olabilirim. 🙏 Bir daha, biraz farklı kelimelerle söyler misin? İstersen 'baştan başla' yaz, önceki isteklerimi bırakayım.","Sorry, I may have misunderstood. 🙏 Could you say it again in different words? Or type 'start over' and I'll drop my earlier assumptions."),T2("Haklısın, bu sefer tam yakalayamadım. 🙏 Ne istediğini bir cümleyle anlatır mısın? Gerekirse tüm filtreleri sıfırlarım.","Fair, I didn't catch that one. 🙏 Could you describe in one sentence what you want? I can reset all filters if needed.")])}
    if(/^(tekrar (soyle|yaz)|bir daha (soyle|yaz)|repeat that|say that again)/.test(n)&&ctx.lastBot)return ctx.lastBot;
    if(/^(peki|yani|ee+|e ne|sonra|and then|so)\??$/.test(n)){chips([T2("Yemek öner","Suggest a dish"),T2("İlginç bir bilgi","A fun fact")]);return T2("Seni dinliyorum. 🙂 Ne yapalım: yemek mi önereyim, bir şey mi soracaksın?","I'm listening. 🙂 What shall we do: suggest a dish, or do you have a question?")}
    if(/^(bilmiyorum|bilemedim|karar veremedim|i don'?t know|not sure)\b/.test(n)){ctx.q={type:"taste"};chips([T2("Tatlı","Sweet"),T2("Tuzlu","Savoury"),T2("Fark etmez","Either")]);return T2("Sorun değil, birlikte daraltalım. 🙂 Canın daha çok **tatlı** mı yoksa **tuzlu** mu bir şey çekiyor?","No problem, let's narrow it down. 🙂 Are you more in the mood for something **sweet** or **savoury**?")}
    if(/^(evet|olur|tabi|tabii|isterim|yes|sure|ok|okay|tamam|hadi)\.?$/.test(n)&&!ctx.offer&&!ctx.ask&&!ctx.step>=0){chips([T2("Yemek öner","Suggest a dish"),T2("Sohbet edelim","Let's chat")]);return T2("Süper! 😄 Neye evet dediğimizi tam çıkaramadım, ne yapalım: yemek mi önereyim, yoksa sohbet mi edelim?","Great! 😄 I'm not sure what we agreed on; shall I suggest a dish, or would you like to chat?")}
    if(/^(hayir|yok|no|nope|istemem)\.?$/.test(n)&&!ctx.offer&&!ctx.ask){chips([T2("Başka bir şey öner","Suggest something else"),T2("Sohbet edelim","Let's chat")]);return T2("Tamam. 🙂 Peki ne yapalım, başka bir şey mi önereyim, yoksa sohbet mi edelim?","Okay. 🙂 What shall we do, suggest something else, or chat?")}
    {const pf=answerPending(text,n,"free");if(pf!==null)return pf}
    // --- gün anlatımı ("bugün ... ", "dün ...", "az önce ...") ---
    if(!isFoodAsk&&/\b(bugun|dun|az once|sabah|aksam|bu hafta|hafta sonu|iste|okulda|evde|today|yesterday|this morning|tonight)\b/.test(n)&&tok(n).length>=3){
      const dv=Math.random()<.5;ctx.q={type:dv?"ate":"plan"};chips([T2("Evet","Yes"),T2("Hayır","No")]);
      return dv?T2("Hımm, anlıyorum. 🙂 Bugün hiç düzgün bir şey yedin mi?","Hmm, I see. 🙂 Did you get a proper meal today?"):T2("Güzel, günün hakkında konuşmak iyi geliyor. 🙂 Bu akşam ya da yarın için yemek planın var mı?","Nice, talking about your day is good. 🙂 Any food plans for tonight or tomorrow?")}
    return null;
  }
  // belirsiz cümleler için konuşma tabanlı geri dönüş: anlamadan menü sıralamaz, önce sohbeti sürdürür
  function freeReply(text,n){
    {const se=kbSoft(n);if(se)return kbReply(se,true)}
    ctx.unk++;
    const POS=/guzel|harika|super|iyi|sevdim|mutlu|tatli|lezzetli|nefis|great|nice|love|good|awesome/,NEG=/kotu|berbat|igrenc|sevmedim|yanlis|olmuyor|sinir|bad|awful|hate|terrible|wrong/;
    const foods=findIngredients(text),rec=findRecipe(text);
    let ack;
    if(NEG.test(n))ack=VAR("fneg",[T2("Hımm, pek iyi gitmemiş gibi. 😕","Hmm, doesn't sound great. 😕"),T2("Bunu duyduğuma üzüldüm.","Sorry to hear that.")]);
    else if(POS.test(n))ack=VAR("fpos",[T2("Ne güzel! 😊","Nice! 😊"),T2("Buna sevindim.","Glad to hear it.")]);
    else ack=VAR("fneu",[T2("Seni dinliyorum.","I'm listening."),T2("Hımm, anlıyorum.","Hmm, I see.")]);
    if(rec){ctx.lastRecipe=rec;chips([T2("Nasıl yapılır?","How do I make it?"),T2("Hikâyesi ne?","Its story?")]);return `${ack} `+T2(`${link(rec)} hakkında konuşmak istiyorsan söyle: tarifini, malzemesini ya da hikâyesini anlatabilirim. Ne öğrenmek istersin?`,`If you'd like to talk about ${link(rec)}, I can tell you its recipe, ingredients or story. What would you like?`)}
    if(foods.length){const lab=ING.filter(g=>foods.includes(g.id)).map(g=>PN(PANTRY_BY[g.id])||g.words[0]).slice(0,2).join(" ve ");chips([T2(`${cap(lab)} ile bir şey öner`,`Suggest something with ${lab}`),T2("Hayır, sohbet","No, just chat")]);
      return `${ack} `+T2(`**${cap(lab)}** geçti; onunla bir şey pişirmek ister misin, yoksa sadece sohbet mi ediyoruz?`,`You mentioned **${lab}**; shall we cook something with it, or are we just chatting?`)}
    if(ctx.unk>=2){ctx.unk=0;return askWhat(n)}
    chips([T2("Yemek öner","Suggest a dish"),T2("Neler yapabilirsin?","What can you do?"),T2("İlginç bir bilgi","A fun fact")]);
    return `${ack} `+VAR("fq",[T2("Tam yakalayamadım ama konuşmaya hazırım. Bunu biraz daha açar mısın, yoksa yemekle mi ilgili?","I didn't fully catch that but I'm happy to talk. Could you say a bit more, or is it about food?"),T2("Bunu yemekle bağlayabilirsek sana daha iyi yardım ederim. Biraz daha anlatır mısın?","If we can link it to food I can help better. Could you tell me a bit more?")])
  }

  // ===== Chat v3: bilgi tabanı motoru, oyunlar, hesaplayıcılar, sohbet komutları =====
  const KB3={ready:false,tr:[],en:[]};
  function kbInit(){
    if(KB3.ready)return true;const K=window.SEF_KB;if(!K)return false;
    const parse=e=>{const alts=String(e[0]).split("|").map(ks=>ks.trim().split(/\s+/).map(g=>{
      const out=[];g.split("/").forEach(a=>{a=N(String(a).replace(/_/g," ")).trim();if(!a)return;out.push(a);
        if(a.length>3&&!a.includes(" ")){const l=a.slice(-1);if(l==="k")out.push(a.slice(0,-1)+"g");else if(l==="p")out.push(a.slice(0,-1)+"b")}});
      return out}).filter(g=>g.length)).filter(a=>a.length);return{alts,a:e[1]}};
    KB3.tr=(K.kb||[]).map(parse);KB3.en=(K.en||[]).map(parse);
    if(K.facts&&typeof CFACTS_TR!=="undefined")K.facts.forEach(f=>{if(!CFACTS_TR.includes(f))CFACTS_TR.push(f)});
    const AL={parfait:"parfe",gratin:"graten",souffle:"sufle",ganache:"ganaj",praline:"pralin",fondant:"fondan",hollandaise:"hollandez",deglaze:"deglase",julienne:"julyen",sorbet:"sorbe",meringue:"beze",bechamel:"bechamel",sashimi:"ceviche",quinoa:"kinoa",zahter:"zaatar","za'atar":"zaatar",kefir:"kefir",kunefe:"kunefe",mantı:"manti",guvec:"guvec",konfi:"confit","sous-vide":"sous vide",sousvide:"sous vide",bruleé:"brulee",kuskus:"kuskus",couscous:"kuskus",probiotic:"probiyotik",hunkar:"hunkar begendi","imam bayildi":"imam bayildi",pastırma:"pastirma",tempeh:"tempeh",pose:"pose",poche:"pose"};
    for(const a of Object.keys(AL)){const t=AL[a];if(K.gloss[t]&&!K.gloss[a])K.gloss[a]=K.gloss[t]}
    KB3.ready=true;return true}
  const kbTokMatch=(a,t)=>t===a||(a.length>3?t.startsWith(a):(a.length>=2&&t.startsWith(a)&&t.length<=a.length+2));
  function kbScore(alt,toks,ns,soft){
    let score=0,hit=0;
    for(const g of alt){let ok=0;
      for(const a of g){
        if(a.includes(" ")){if(ns.includes(" "+a)&&a.length+4>ok)ok=a.length+4}
        else if(a.length>ok){for(const t of toks)if(kbTokMatch(a,t)){ok=a.length;break}}
      }
      if(ok){score+=ok;hit++}else if(!soft)return 0}
    return soft?{score,hit}:score+alt.length*20}
  function kbFind(n){
    if(!kbInit())return null;const toks=tok(n),ns=" "+toks.join(" ")+" ",arr=en()?KB3.en:KB3.tr;
    let best=null,bs=0;
    for(const e of arr)for(const alt of e.alts){if(alt.length<2&&toks.length>5)continue;const s=kbScore(alt,toks,ns,false);if(s>bs){bs=s;best=e}}
    return best}
  function kbSoft(n){
    if(!kbInit())return null;const toks=tok(n),ns=" "+toks.join(" ")+" ",arr=en()?KB3.en:KB3.tr;
    let best=null,bs=0,second=0;
    for(const e of arr)for(const alt of e.alts){if(alt.length<3)continue;const r=kbScore(alt,toks,ns,true);
      if(r.hit>=2&&r.hit>=alt.length-1){const s=r.score+r.hit*15;if(s>bs){second=bs;bs=s;best=e}else if(s>second)second=s}}
    return best&&bs>second?best:null}
  const KB_CLOSE=()=>VAR("kbclose",["","","",T2("\n\nBaşka merak ettiğin bir şey var mı? 🙂","\n\nAnything else on your mind? 🙂"),T2("\n\nİstersen buna uygun bir tarif de önerebilirim. 🍽️","\n\nI can suggest a matching recipe too if you like. 🍽️"),""]);
  function kbReply(e,soft){
    const parts=e.a.split("||");
    ctx.kbMore=parts.length>1?{parts,i:1}:null;ctx.k3=null;ctx.q=null;
    chips(parts.length>1?[T2("Devamını anlat","Tell me more"),T2("Yemek öner","Suggest a dish")]:VAR("kbchips",[[T2("Yemek öner","Suggest a dish"),T2("İpucu ver","Give me a tip")],[T2("İlginç bir bilgi","A fun fact"),T2("Şaka yap","Tell a joke")],[T2("Bilgi yarışması","Quiz me"),T2("Neler yapabilirsin?","What can you do?")]]));
    return (soft?T2("Tam emin değilim ama sanırım şunu soruyorsun: ","I'm not completely sure, but I think you're asking: ")+"\n\n":"")+parts[0]+(parts.length>1?"":KB_CLOSE())}
  function kbMore(){
    const m=ctx.kbMore;if(!m)return null;const p=m.parts[m.i++];
    if(m.i>=m.parts.length){ctx.kbMore=null;chips([T2("Yemek öner","Suggest a dish"),T2("İpucu ver","Give me a tip")])}else chips([T2("Devamını anlat","Tell me more")]);
    return p}

  // ---- sözlük
  function glossFind(n){
    const K=window.SEF_KB;if(!K||!K.gloss)return null;const ns=" "+tok(n).join(" ")+" ";let best=null,bl=0;
    for(const k of Object.keys(K.gloss)){const kk=N(k);if(ns.includes(" "+kk+" ")||ns.includes(" "+kk)&&kk.length>4){if(kk.length>bl){bl=kk.length;best=k}}}
    return best}

  // ---- oyunlar
  const escRx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  function gameNext(){
    const g=ctx.game,K=window.SEF_KB,arr=g.kind==="riddle"?K.riddles:K.trivia,key="g_"+g.kind;
    let used=ctx.said[key]||(ctx.said[key]=[]);let c=arr.map((_,i)=>i).filter(i=>!used.includes(i));
    if(!c.length){ctx.said[key]=used=[];c=arr.map((_,i)=>i)}
    const i=c[Math.floor(Math.random()*c.length)];used.push(i);g.cur=arr[i];g.tries=0;g.asked++;
    chips([T2("İpucu","Hint"),T2("Pas","Skip"),T2("Bitir","Stop")]);
    return g.kind==="riddle"?`🧩 **${T2("Bilmece","Riddle")}**\n${g.cur.q}`:`❓ **${T2("Soru","Question")} ${g.asked}/${g.total}**\n${g.cur.q}`}
  function gameStart(kind){
    ctx.q=null;ctx.offer=null;ctx.kbMore=null;
    if(en()&&!(kind==="riddle"?window.SEF_KB.riddlesEn:window.SEF_KB.quizEn))return T2("","Games are in Turkish for now; try \"suggest a dish\" or ask a cooking question! 🙂");
    ctx.game={kind,score:0,asked:0,total:kind==="quiz"?5:1,cur:null,tries:0};
    return (kind==="quiz"?T2("Hadi bilgi yarışması! 🏆 5 soru soracağım; \"pas\", \"ipucu\" ya da \"bitir\" diyebilirsin.\n\n","Let's play a quiz! 🏆 Five questions; say \"skip\", \"hint\" or \"stop\" any time.\n\n"):"")+gameNext()}
  function gameEnd(){
    const g=ctx.game;ctx.game=null;
    chips([T2("Bilgi yarışması","Quiz me"),T2("Bilmece sor","Ask a riddle"),T2("Yemek öner","Suggest a dish")]);
    ctx.k3={kind:g.kind};
    if(g.kind==="quiz"){const sc=g.score,tot=g.answered||0;if(!tot)return T2("Tamam, yarışmayı bıraktık. 🙂","Okay, quiz stopped. 🙂");
      return T2(`🏁 **Skor: ${sc}/${tot}**. `+(sc>=tot-0&&tot>=4?"Mutfak profesörü gibisin! 🎓":sc>=Math.ceil(tot/2)?"Fena değil, mutfakta gelişiyorsun! 👏":"Yeni şeyler öğrenmek de güzel, bir tur daha? 😊"),`🏁 **Score: ${sc}/${tot}**.`)}
    return T2("Tamam, bilmeceyi bıraktık. 🙂 İstersen bir tane daha sorarım.","Okay, we'll leave the riddle. 🙂")}
  function gameAnswer(text,n){
    const g=ctx.game;if(!g)return null;const toks=tok(n);
    if(/^(dur|bitir|cik|yeter|vazgec|istemiyorum|stop|quit|exit|enough)\b/.test(n))return gameEnd();
    if(/^(ipucu|hint)\b/.test(n)){const t=g.cur.t.replace(/\s*\(.*\)/,"");return T2(`💡 İpucu: **${t.charAt(0)}** ile başlıyor, **${t.replace(/\s/g,"").length}** harfli.`,`💡 Hint: starts with **${t.charAt(0)}**.`)}
    const skip=/^(pas|gec|bilmiyorum|cevap|cevabi|soyle|i give up|skip|pass|dont know|don't know|idk)\b/.test(n);
    if(!skip&&(toks.length>6||(/\?/.test(text)&&toks.length>3))){ctx.game=null;return null}
    const ok=!skip&&g.cur.a.some(a=>new RegExp("(^|\\s)"+escRx(a)).test(" "+n));
    let out;
    if(ok){g.score++;out=VAR("gok",[T2("✅ Doğru!","✅ Correct!"),T2("✅ Bravo, bildin!","✅ Nice one!"),T2("✅ Harika, tam isabet!","✅ Spot on!")])+` **${g.cur.t}**`}
    else if(skip||++g.tries>=2){out=T2(`Cevap: **${g.cur.t}**. 🙂`,`Answer: **${g.cur.t}**. 🙂`)}
    else{chips([T2("İpucu","Hint"),T2("Pas","Skip"),T2("Bitir","Stop")]);return T2("Olmadı, bir daha dene! 🤔 (\"ipucu\" ya da \"pas\" diyebilirsin)","Not quite, try again! 🤔 (say \"hint\" or \"skip\")")}
    g.answered=(g.answered||0)+1;
    if(g.asked<g.total)return out+"\n\n"+gameNext();
    if(g.kind==="riddle"){ctx.game=null;ctx.k3={kind:"riddle"};chips([T2("Bir tane daha","One more"),T2("Bilgi yarışması","Quiz me"),T2("Şaka yap","Tell a joke")]);return out+"\n\n"+T2("Bir tane daha sorayım mı?","Another one?")}
    return out+"\n\n"+gameEnd()}

  // ---- hesaplayıcılar
  const DENS3=[["toz seker|seker|sugar",180,"toz şeker"],["pudra seker|powdered sugar|icing sugar",110,"pudra şekeri"],["esmer seker|brown sugar",165,"esmer şeker"],["un|flour",110,"un"],["pirinc|rice",170,"pirinç"],["bulgur",140,"bulgur"],["irmik|semolina",140,"irmik"],["mercimek|lentils?",160,"mercimek"],["nohut|chickpeas?",170,"nohut"],["yulaf|oats?",80,"yulaf"],["sut|milk",205,"süt"],["yogurt|yoghurt",210,"yoğurt"],["su|water",200,"su"],["sivi yag|aycicek yag|zeytinyag|yag|oil",180,"sıvı yağ"],["tereyag|margarin|butter",190,"tereyağı"],["bal|honey",280,"bal"],["pekmez|molasses",285,"pekmez"],["tuz|salt",240,"tuz"],["kakao|cocoa",80,"kakao"],["nisasta|cornstarch|corn starch",110,"nişasta"]];
  const UNITS=[["yemek kasig\\w*|\\byk\\b|tablespoons?|\\btbsp\\b","yemek kaşığı","v",15],["tatli kasig\\w*|\\btk\\b","tatlı kaşığı","v",10],["cay kasig\\w*|\\bck\\b|teaspoons?|\\btsp\\b","çay kaşığı","v",5],["cay bardag\\w*","çay bardağı","v",100],["kahve fincan\\w*|fincan\\w*","fincan","v",60],["su bardag\\w*|bardak\\w*|glass(?:es)?","su bardağı","v",200],["\\bcups?\\b","cup","v",240],["fl\\.? ?oz|fluid ounces?","fl oz","v",29.57],["mililitre\\w*|\\bml\\b","ml","v",1],["desilitre\\w*|\\bdl\\b","dl","v",100],["litre\\w*|\\blt\\b|\\bliters?\\b|\\blitres?\\b","litre","v",1000],["kilogram\\w*|\\bkg\\b|\\bkilo\\w*","kg","w",1000],["gram\\w*|\\bgr\\b|\\bg\\b","g","w",1],["\\bons\\b|\\boz\\b|ounces?","oz","w",28.35],["pound\\w*|\\blbs?\\b","lb","w",453.6]];
  const NUMW={yarim:.5,ceyrek:.25,"bir bucuk":1.5,bir:1,iki:2,uc:3,dort:4,bes:5,alti:6,yedi:7,sekiz:8,dokuz:9,on:10,"iki bucuk":2.5,half:.5,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
  const fmtN=x=>{if(!isFinite(x))return"?";const a=Math.abs(x);const r=a>=100?Math.round(x):a>=10?Math.round(x*10)/10:Math.round(x*100)/100;return String(r).replace(".",en()?".":",")};
  function parseQ(n){
    let best=null;
    for(const [rx,lab,type,f] of UNITS){
      const re=new RegExp("(\\d+(?:[.,]\\d+)?|iki bucuk|bir bucuk|yarim|ceyrek|half|one|two|three|four|five|six|seven|eight|nine|ten|bir|iki|uc|dort|bes|alti|yedi|sekiz|dokuz|on)\\s*(?:adet\\s*)?(?:"+rx+")","i");
      const m=re.exec(n);if(m&&(!best||m.index<best.i||(m.index===best.i&&m[0].length>best.len))){
        const raw=m[1].replace(",",".");const q=/^\d/.test(raw)?parseFloat(raw):NUMW[raw];best={i:m.index,len:m[0].length,q,lab,type,f,end:m.index+m[0].length}}}
    return best}
  function dens(n){for(const [ks,d,nm] of DENS3){for(const k of ks.split("|"))if(new RegExp("(^|\\s)"+k).test(" "+n))return {d,k:nm}}return null}
  function convertQ(text,n){
    if(!/(kac|ne kadar|how many|how much|convert|cevir|esit|karsilig|eder|equals?|\bto\b|\bin\b|=)/.test(n))return null;
    // sıcaklık
    const fm=n.match(/(\d{2,3})\s*(?:°\s*)?(?:fahrenheit|f)\b/),cm=n.match(/(\d{2,3})\s*(?:°\s*)?(?:derece|santigrat|celsius|c)\b/);
    if(fm){const F=+fm[1],C=(F-32)*5/9;
      return T2(`🌡️ **${F} °F ≈ ${fmtN(C)} °C**. Fırınlarda genelde en yakın 5-10 dereceye yuvarlanır (ör. ${Math.round(C/10)*10} °C). Fanlı fırında yaklaşık 15-20 °C düşürmen gerekir.`,`🌡️ **${F} °F ≈ ${fmtN(C)} °C**. Ovens are usually set to the nearest 5-10 degrees (e.g. ${Math.round(C/10)*10} °C). With a fan oven, drop about 15-20 °C.`)}
    if(cm&&/fahrenheit|\bf\b/.test(n)){const C=+cm[1],F=C*9/5+32;return T2(`🌡️ **${C} °C ≈ ${fmtN(F)} °F**. Fanlı fırında yaklaşık 15-20 °C düşürmen gerekir.`,`🌡️ **${C} °C ≈ ${fmtN(F)} °F**. With a fan oven, drop about 15-20 °C.`)}
    const q=parseQ(n);if(!q||!isFinite(q.q))return null;
    const rest=n.slice(q.end);let tgt=null;
    for(const [rx,lab,type,f] of UNITS){const re=new RegExp(rx,"i"),m=re.exec(rest);if(m&&(!tgt||m.index<tgt.i))tgt={i:m.index,lab,type,f}}
    const dd=dens(n),base=q.q*q.f,E=en();
    const lab={"su bardağı":E?"glass (200 ml)":"su bardağı","yemek kaşığı":E?"tablespoon":"yemek kaşığı","tatlı kaşığı":E?"dessert spoon":"tatlı kaşığı","çay kaşığı":E?"teaspoon":"çay kaşığı","çay bardağı":E?"tea glass":"çay bardağı"};
    const L=s=>lab[s]||s;
    const approx=T2("Ölçüler kap ve ürüne göre **±%10** değişebilir.","Amounts vary by about ±10% with the product and measuring tool.");
    let ml=null,g=null;
    if(q.type==="v"){ml=base;if(dd)g=ml*dd.d/200}else{g=base;if(dd)ml=g*200/dd.d}
    const ENN={"toz şeker":"sugar","pudra şekeri":"powdered sugar","esmer şeker":"brown sugar","un":"flour","pirinç":"rice","bulgur":"bulgur","irmik":"semolina","mercimek":"lentils","nohut":"chickpeas","yulaf":"oats","süt":"milk","yoğurt":"yoghurt","su":"water","sıvı yağ":"oil","tereyağı":"butter","bal":"honey","pekmez":"molasses","tuz":"salt","kakao":"cocoa","nişasta":"cornstarch"};
    const nm=dd?" "+(E?(ENN[dd.k]||dd.k):dd.k):"";
    if(tgt){
      if(tgt.type===q.type){const r=base/tgt.f;return `📏 **${fmtN(q.q)} ${L(q.lab)}${nm} ≈ ${fmtN(r)} ${L(tgt.lab)}**`}
      if(!dd)return T2(`Hacimle ağırlık arasında çevirmek için **malzemeyi** bilmem gerekir (1 su bardağı un ile şeker aynı gram değil). Hangi malzeme?`,`To convert between volume and weight I need to know the **ingredient** (a cup of flour and a cup of sugar weigh differently). Which one?`);
      const r=tgt.type==="w"?g/tgt.f:ml/tgt.f;return `📏 **${fmtN(q.q)} ${L(q.lab)}${nm} ≈ ${fmtN(r)} ${L(tgt.lab)}**\n${approx}`}
    // hedef yok: yararlı özet
    const lines=[];
    if(q.type==="v"){lines.push(`${fmtN(ml)} ml`);if(ml>=1000)lines.push(`${fmtN(ml/1000)} ${T2("litre","litres")}`);if(ml!==200&&ml>=100)lines.push(`${fmtN(ml/200)} ${L("su bardağı")}`);if(ml>=15&&ml<200)lines.push(`${fmtN(ml/15)} ${L("yemek kaşığı")}`);if(dd)lines.push(`≈ ${fmtN(g)} g${nm}`)}
    else{lines.push(`${fmtN(g)} g`);if(g>=1000)lines.push(`${fmtN(g/1000)} kg`);lines.push(`${fmtN(g/28.35)} oz`);if(dd){lines.push(`≈ ${fmtN(ml/200)} ${L("su bardağı")}${nm}`);if(ml<200)lines.push(`≈ ${fmtN(ml/15)} ${L("yemek kaşığı")}`)}}
    return `📏 **${fmtN(q.q)} ${L(q.lab)}${nm}**\n- `+lines.join("\n- ")+(dd?"\n"+approx:"")}
  function mathQ(text,n){
    let s=text.toLowerCase().replace(/,/g,".").replace(/\b(kac eder|ne eder|eder mi|nedir|hesapla|how much is|what is|calculate|equals?)\b/g," ").replace(/[?=]/g," ");
    s=s.replace(/\s(arti|artı|plus)\s/g,"+").replace(/\s(eksi|minus)\s/g,"-").replace(/\s(carpi|çarpı|kere|times)\s/g,"*").replace(/\s(bolu|bölü|divided by)\s/g,"/").replace(/(\d)\s*[x×]\s*(\d)/g,"$1*$2").replace(/[÷]/g,"/").trim();
    const pc=s.match(/(\d+(?:\.\d+)?)\s*(?:'?(?:nin|nın|nun|nün|in|ın|un|ün|of))?\s*(?:yuzde|yüzde|%)\s*(\d+(?:\.\d+)?)|(?:yuzde|yüzde|%)\s*(\d+(?:\.\d+)?)\s*(?:'?(?:si|sı|su|sü|i|ı|u|ü))?\s*(?:kac\w*)?\s*(\d+(?:\.\d+)?)/);
    if(/yuzde|yüzde|%|percent/.test(s)&&pc){const a=+(pc[1]||pc[4]),b=+(pc[2]||pc[3]);return `🧮 ${fmtN(a)} × %${fmtN(b)} = **${fmtN(a*b/100)}**`}
    if(!/^[\d\s+\-*/().]+$/.test(s)||!/[+\-*/]/.test(s)||(s.match(/\d+/g)||[]).length<2||s.length>60)return null;
    try{const v=Function('"use strict";return('+s+')')();if(typeof v!=="number"||!isFinite(v))return null;return `🧮 ${s.replace(/\*/g," × ").replace(/\//g," ÷ ").replace(/\+/g," + ").replace(/-/g," − ")} = **${fmtN(v)}**`}catch(e){return null}}
  function dateQ(n){
    const E=en(),d=new Date(),loc=E?"en-GB":"tr-TR";
    if(/(bugun(un)?\s*(tarih|gun|ayin)|bugun gunlerden|gunlerden ne|bugun ayin kaci|bugunun tarihi|what day is it|today'?s date|what'?s the date|what date is it)/.test(n))
      return T2("📅 Bugün **","📅 Today is **")+d.toLocaleDateString(loc,{weekday:"long",day:"numeric",month:"long",year:"numeric"})+"**.";
    if(/(saat kac|simdi saat|su an saat|what time is it|current time|time is it)/.test(n)){
      const h=d.getHours(),m=T2(h<10?"Güne güzel bir kahvaltıyla başlama zamanı!":h<14?"Öğle yemeği vakti yaklaşıyor.":h<17?"Bir çay-kahve molası iyi gider.":h<21?"Akşam yemeği zamanı!":"Gece hafif bir şey iyi gider.",h<10?"Time for a nice breakfast!":h<14?"Lunch time is near.":h<17?"A tea or coffee break would be nice.":h<21?"Dinner time!":"Something light tonight would be nice.");
      return "🕒 "+d.toLocaleTimeString(loc,{hour:"2-digit",minute:"2-digit"})+". "+m}
    if(/yilbasi\w*.*(kac gun|ne kadar)|(kac gun|ne kadar).*yilbasi|days (until|to) (new year|january)/.test(n)){
      const ny=new Date(d.getFullYear()+1,0,1),days=Math.ceil((ny-d)/864e5);return T2(`🎆 Yılbaşına yaklaşık **${days} gün** var. Yılbaşı sofrası için fikir ister misin?`,`🎆 About **${days} days** until New Year. Want menu ideas?`)}
    return null}

  // ---- tür bazlı içerikler (fıkra, ipucu, hikâye, şiir, atasözü, bilgi, isim)
  function chatKind(kind){
    const K=window.SEF_KB||{},E=en();ctx.q=null;ctx.kbMore=null;ctx.k3={kind};
    const more=T2("Bir tane daha","One more");
    if(kind==="joke"){chips([more,T2("Bilmece sor","Ask a riddle"),T2("Bilgi yarışması","Quiz me")]);const a=E?(K.jokesEn||[]):(K.jokes||[]);return a.length?VAR("jk"+LANG,a):null}
    if(kind==="tip"){chips([more,T2("Şaka yap","Tell a joke"),T2("Yemek öner","Suggest a dish")]);const a=E?(K.tipsEn||[]):(K.tips||[]);return a.length?"💡 "+VAR("tp"+LANG,a):null}
    if(kind==="fact"){chips([more,T2("Bilgi yarışması","Quiz me")]);return null}
    if(kind==="proverb"){chips([more,T2("Hikâye anlat","Tell a story")]);return (K.proverbs||[]).length?VAR("pv",K.proverbs):null}
    if(kind==="poem"){chips([more,T2("Hikâye anlat","Tell a story")]);return (K.poems||[]).length?VAR("pm",K.poems):null}
    if(kind==="story"){const a=K.stories||[];if(!a.length)return null;const s=VAR("st",a),parts=s.split("||");ctx.kbMore=parts.length>1?{parts,i:1}:null;chips(parts.length>1?[T2("Devamını anlat","Tell me more")]:[more,T2("Şiir oku","Read a poem")]);return "📖 "+parts[0]}
    return null}
  function nameGen(){
    const nn=(window.SEF_KB||{}).names;if(!nn)return null;const p=a=>a[Math.floor(Math.random()*a.length)],out=[];
    while(out.length<5){const s=p(nn.a)+" "+p(nn.b);if(!out.includes(s))out.push(s)}
    ctx.k3={kind:"name"};chips([T2("Bir tane daha","One more")]);
    return T2("İşte birkaç işletme adı fikri: 🏪\n","Here are a few name ideas: 🏪\n")+out.map(x=>"- **"+x+"**").join("\n")+T2("\n\nBeğendiğin olursa mutfağına uygun bir slogan da yazabilirim.","\n\nIf you like one, I can write a slogan too.")}

  function chat3(text,n){
    if(!kbInit())return null;const E=en(),K=window.SEF_KB,tn=tok(n).length;
    if(/^(sifirla|bastan basla|yeni konu|reset|start over)\b/.test(n)){ctx.game=null;ctx.kbMore=null;ctx.k3=null}
    if(ctx.game){const r=gameAnswer(text,n);if(r!==null)return r}
    {const nm=text.trim().match(/^(?:ben|ismim|adim|adım|i'?m|i am|my name is)\s+([A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,14})[.!]?$/);
      if(nm&&!/^(Aciktim|Yorgun|Hazirim|Iyi|Fine|Good|Tired|Hungry|Bored|Back|Here)$/i.test(nm[1])){ctx.userName=nm[1];ctx.q=null;chips([T2("Yemek öner","Suggest a dish"),T2("Neler yapabilirsin?","What can you do?")]);
        return T2(`Memnun oldum **${nm[1]}**! 😊 Bundan sonra sana adınla seslenirim. Bugün ne pişirelim, yoksa biraz sohbet mi edelim?`,`Nice to meet you, **${nm[1]}**! 😊 Shall we cook something, or just chat?`)}}
    if(ctx.kbMore&&tn<=4&&/^(devam|devami|devamini|devam et|daha fazla|daha fazlasi|anlat|bir sey daha|sonra|ve sonra|peki sonra|continue|more|go on|tell me more|and then|keep going)\b/.test(n)){const r=kbMore();if(r)return r}
    if(ctx.k3&&tn<=4&&/^(bir (tane |tanesi )?daha|baska (bir|tane)?|bir daha|another|one more|again|yenisi|digeri|diger)\b/.test(n)){
      const k=ctx.k3.kind;if(k==="fact"){const a=en()?CFACTS_EN:CFACTS_TR;chips([T2("Bir tane daha","One more")]);return "💡 "+VAR("fa"+LANG,a)}
      if(k==="name")return nameGen();if(k==="riddle"||k==="quiz")return gameStart(k);const r=chatKind(k);if(r)return r}
    if(tn<=8){
      if(/\b(saka|fikra|espri|jokes?)\b/.test(n)||/komik bir (sey|fikra)|beni guldur|make me laugh/.test(n)){const r=chatKind("joke");if(r)return r}
      if(/\b(bilmece\w*|riddles?)\b/.test(n))return gameStart("riddle");
      if(/(bilgi yarisma|quiz|trivia|beni test et|test et beni|yarisma (yap|oyna)|(^|\s)bana (bir )?soru sor|^(hadi )?soru sor|sorular sor)/.test(n))return gameStart("quiz");
      if(/\b(ipucu|ipuclari|tuyo|tuyolar|puf noktasi|hile|tip|tips)\b/.test(n)&&tok(n).filter(w=>!/^(bana|bir|mutfak|mutfakla|ilgili|hile|ipucu|ipuclari|tuyo|tuyolar|puf|noktasi|ver|verir|misin|soyle|ogret|gunun|cooking|kitchen|tip|tips|give|me|a|any|some|tell|lutfen|var|mi|tavsiye|baska|daha|hadi|su|bir)$/.test(w)).length===0){const r=chatKind("tip");if(r)return r}
      if(/(hikaye|masal|story)/.test(n)&&/(anlat|ver|oku|dinle|bir|tell|read|bana)/.test(n)&&!/(tarif|yemegin hikaye|history)/.test(n)){const r=chatKind("story");if(r)return r}
      if(/\b(siir\w*|poem)\b/.test(n)){const r=chatKind("poem");if(r)return r}
      if(/(atasozu|atasozleri|ozlu soz|deyim|proverb)/.test(n)){const r=chatKind("proverb");if(r)return r}
      if(/(ilginc (bir )?bilgi|biliyor muydun|bana bir bilgi|fun fact|did you know|bir bilgi ver|bana ilginc)/.test(n)){const a=E?CFACTS_EN:CFACTS_TR;ctx.k3={kind:"fact"};ctx.q=null;chips([T2("Bir tane daha","One more"),T2("Bilgi yarışması","Quiz me")]);return "💡 "+VAR("fa"+LANG,a)}
      if(/(restoran|kafe|lokanta|dukkan|isletme|mekan|pastane|firin|cafe)\w*/.test(n)&&/\b(isim|ismi|ismini|adi|adini|ad|name)\w*/.test(n)&&/(oner|bul|uret|dusun|fikir|ideas|name)/.test(n)||/name ideas|business name/.test(n))return nameGen();
    }
    if(/(icecek|icilecek|drink|beverage|ne icsem|icmek icin)/.test(n)&&!/(yemek|tatli|corba)/.test(n)){
      const hot=/(sicak|isit|kis|hot|warm|winter)/.test(n),cold=/(soguk|serin|yaz|ferah|cold|cool|summer|iced)/.test(n);
      const HOTW=/(sahlep|salep|kahve|coffee|cay|tea|cocoa|chocolate|sicak|hot|mulled|chai)/i,COLDW=/(ayran|limonata|lemonade|smoothie|shake|iced|soguk|cold|juice|sherbet|serbet|lassi)/i;
      const tt=r=>r.title+" "+(r.en&&r.en.title||"");
      const DRW=/\b(ayran|tea|chai|coffee|kahve|lemonade|limonata|smoothie|lassi|cocoa|hot chocolate|punch|juice|milkshake|shake|salep|sahlep|serbet|sherbet|horchata|eggnog|cider|agua fresca)\b/i,NOTD=/(cake|bread|biscuit|cookie|sandwich|scone|loaf|marinade|sauce|glaze|rub|chicken|pork|beef|ice cream|eggs?)/i;
      let d=RECIPES.filter(r=>r.course==="Beverage"||r.key==="tr-8"||(DRW.test(tt(r))&&!NOTD.test(tt(r))));
      if(hot)d=d.filter(r=>HOTW.test(tt(r))&&!COLDW.test(tt(r)));else if(cold)d=d.filter(r=>COLDW.test(tt(r)));
      d.sort((a,b)=>(a.src==="wb")-(b.src==="wb")||((a.country&&a.country.id==="tr")?-1:1));
      const pickD=d.slice(0,6);if(pickD.length){ctx.lastList=pickD;ctx.lastRecipe=pickD[0];ctx.offer={type:"steps",r:pickD[0]};chips([T2("Evet, anlat","Yes, tell me"),T2("Başka öner","Something else")]);
        return T2(hot?"Sıcak içecek önerilerim: ☕\n":cold?"Serinletici içecek önerilerim: 🧊\n":"İçecek önerilerim: 🥤\n",hot?"Hot drink ideas: ☕\n":cold?"Cool drink ideas: 🧊\n":"Drink ideas: 🥤\n")+pickD.map(r=>"- "+link(r)+" – "+(L(r,"time")||"")).join("\n")+T2("\nİlkini adım adım anlatayım mı?","\nShall I walk you through the first one?")}}
    const dq=dateQ(n);if(dq)return dq;
    if(/\d/.test(n)||/(yarim|ceyrek|bir bucuk|half)/.test(n)){const cv=convertQ(text,n);if(cv)return cv;const mq=mathQ(text,n);if(mq)return mq}
    if(/(nedir|ne demek|ne anlama|anlami|ne oluyor|neye denir|what is|what does|what'?s|means?)/.test(n)&&!kbFind(n)){const t=glossFind(n);if(t){ctx.k3=null;chips([T2("Yemek öner","Suggest a dish"),T2("Başka terim","Another term")]);return K.gloss[t]}}
    if(/^(sozluk|terimler|mutfak terimleri|glossary)\b/.test(n)){const ks=Object.keys(K.gloss);const s=[];while(s.length<6)s.push(ks[Math.floor(Math.random()*ks.length)]);return T2("📚 Bana şu terimleri sorabilirsin: ","📚 Try asking me: ")+[...new Set(s)].map(x=>"**"+x+"**").join(", ")+T2(". Örneğin: \"blanşe nedir?\"",". For example: \"what is blanche?\"")}
    return null}
  function kbAnswer(text,n){
    if(!kbInit()||tok(n).length<2)return null;
    if(findRecipe(text,true)&&/\bmi\b.*\bmi\b/.test(n))return null;
    if(findRecipe(text,true)&&/(nasil yapil|tarif|yapilisi|adim adim|how (do|to|can) (i |you )?make|recipe|kac kisilik|kalori|kcal|vegan|vejetaryen|alerjen|alerji|aci mi|acili mi|hangi ulke|hangi mutfak|nereli|malzeme|kac dakika|ne kadar surer|zor mu|kolay mi|porsiyon|hikaye|nerede yen|benzer|yerine|how many|calorie|allergen|ingredients|how long|where (is|does)|which country|spicy)/.test(n))return null;
    const recAsk=/(oner|oneri|tavsiye|suggest|recommend)/.test(n),okRec=e=>e&&e.alts.some(alt=>alt.some(g=>g.some(a=>a.includes("oner"))));
    let e=kbFind(n);if(e&&recAsk&&!okRec(e))return null;if(e)return kbReply(e,false);
    if(/\?|\b(nasil|neden|niye|nicin|kac|nedir|oluyor|olur|olmuyor|yapayim|yapmaliyim|gerekir|gerek|mi|mu|how|why|what)\b/.test(n)){e=kbLoose(n);if(e&&!(recAsk&&!okRec(e)))return kbReply(e,false)}
    return null}
  function kbLoose(n){
    const toks=tok(n),ns=" "+toks.join(" ")+" ",arr=en()?KB3.en:KB3.tr;let best=null,bs=0,second=0;
    for(const e of arr)for(const alt of e.alts){if(alt.length<3)continue;const r=kbScore(alt,toks,ns,true);
      if(r.hit>=2&&r.hit>=alt.length-1){const first=kbScore([alt[0]],toks,ns,true).hit===1;if(!first)continue;const s=r.score+r.hit*10;if(s>bs){second=bs;bs=s;best=e}else if(s>second)second=s}}
    return best&&bs>second?best:null}

  function answer(q){
    qRaw=q;ctx.chips=[];ctx.turns++;
    let text=q.trim(),n=N(text);
    {const g=text.replace(/^\s*(merhaba|merhabalar|selam|selamlar|slm|hey|gunaydin|günaydın|iyi aksamlar|iyi akşamlar|hello|hi|hey there|sef|şef|chef)[\s,!.]+/i,"");if(g&&g!==text&&N(g).length>=3){text=g.trim();n=N(text)}}
    // 1) Adım adım modundaysak gezinme komutları
    if(ctx.stepRecipe&&ctx.step>=0){
      const steps=L(ctx.stepRecipe,"steps");
      if(/^(sonraki|devam|ileri|tamam sonraki|next|continue|go on)\b/.test(n)){if(ctx.step<steps.length-1)ctx.step++;return stepText()}
      if(/^(onceki|geri|back|previous)\b/.test(n)){if(ctx.step>0)ctx.step--;return stepText()}
      if(/^(tekrar|bir daha|repeat|again)\b/.test(n))return stepText();
      if(/^(bitir|dur|cik|stop|quit|done)\b/.test(n)){ctx.step=-1;ctx.stepRecipe=null;chips([en()?"Suggest a dish":"Yemek öner"]);return en()?"Okay, stopped. Ask me anything else! 👨‍🍳":"Tamam, durdurdum. Başka bir şey sorabilirsin! 👨‍🍳"}
    }
    // 2) Bekleyen bir teklife evet/hayır
    if(ctx.offer&&!ctx.q&&/^(evet|olur|tamam|tabii|tabi|anlat|goster|baslayalim|hadi|yes|sure|ok|okay|please|yep)\b/.test(n)){
      const o=ctx.offer;ctx.offer=null;
      if(o.type==="steps")return startSteps(o.r);
      if(o.type==="story"){ctx.lastRecipe=o.r;ctx.offer={type:"steps",r:o.r};chips([en()?"Yes, how do I make it?":"Evet, nasıl yapılır?",en()?"Where to eat it?":"Nerede yenir?"]);
        return link(o.r)+"\n"+(L(o.r,"story")||"")+"\n\n"+(en()?"Shall I walk you through making it?":"Nasıl yapıldığını adım adım anlatayım mı?")}
    }
    if(ctx.offer&&/^(hayir|gerek yok|istemem|sonra|no|nope|not now)\b/.test(n)){ctx.offer=null;chips([en()?"Suggest a dish":"Yemek öner",en()?"Tell me a joke":"Şaka yap"]);return en()?"No problem! What else can I do for you?":"Sorun değil! Başka nasıl yardımcı olabilirim?"}
    // 2b) "Evde yumurta ve domates var" / "mantı için kaç yumurta lazım" – sohbetten önce
    {const dolap=/\b(evde|elimde|dolapta|buzdolabinda|mutfakta|i have|i ve got|in my fridge)\b/.test(n)&&/\b(var|kaldi|have|got|fridge)\b/.test(n)&&findIngredients(text).length>0&&!/yerine|instead|allerj|alerji/.test(n);
     if(dolap){const f0={ings:findIngredients(text),country:findCountry(text),minutes:findMinutes(text),easy:/kolay|basit|easy|simple/.test(n),veg:/vejetaryen|etsiz|vegetarian|vegan/.test(n),drink:false,dessert:/tatli|dessert/.test(n),soup:/corba|soup/.test(n),not:[]};
       ctx.shown=new Set();return recommendReply(f0,false)}
     const nk=/\b(kac|ne kadar|kac tane|how many|how much)\b/.test(n)&&/\b(lazim|gerek|gerekir|gerekli|koy|koyulur|kullan|need|use)/.test(n),rr=nk&&(findRecipe(text)||(ctx.lastRecipe||null)),gi=rr&&findIngredients(text);
     if(rr&&gi&&gi.length&&window.DMListe){const p=findPeople(text),base=parseFloat((L(rr,"serves").match(/\d+/)||["4"])[0]),h=p==="half"?base/2:p==="double"?base*2:(p||base),ad=gi.map(id=>PANTRY_BY[id]).filter(Boolean).flatMap(x=>[N(x.tr),N(x.en)]).flatMap(x=>x.split(/[^a-z]+/)).filter(x=>x.length>2);
       const sat=L(rr,"ing").filter(x=>{const m=N(x);return ad.some(a=>m.includes(a))});
       if(sat.length){ctx.lastRecipe=rr;ctx.offer={type:"steps",r:rr};chips([en()?"How do I make it?":"Nasıl yapılır?",en()?"All ingredients":"Tüm malzemeler"]);
         return (en()?`For ${link(rr)}, **${fmt(h)}** servings:\n`:`${link(rr)}, **${fmt(h)} kişilik**:\n`)+bullets(sat.map(x=>DMListe.scale(x,h/base)))}}}
    // 3) Küçük sohbet
    const gcSafe=/intihar|kendimi oldur|olmek istiyorum|yasamak istemiyorum|kendime zarar|canima kiy|kill myself|suicide|want to die|hurt myself/.test(n);
    if(!gcSafe){const c3=chat3(text,n);if(c3)return c3}
    if(!gcSafe){const cv=converse(text,n);if(cv)return cv}
    if(!gcSafe){const ka=kbAnswer(text,n);if(ka)return ka}
    if(!gcSafe){const sm=smart(text,n);if(sm)return sm}
    const st=gcSafe?null:smallTalk(n);if(st)return st;
    if(!gcSafe){const th=think(text,n);if(th)return th}
    let negIds=[],negCats=[];if(!gcSafe){const sn=splitNeg(text);if(sn.neg.length||sn.cats.length){negIds=sn.neg;negCats=sn.cats;text=sn.text;n=N(text)}}
    if(!findRecipe(text)||gcSafe){const gc=generalChat(n,text);if(gc)return gc}
    // 4) "Başka öner" – önceki önerinin devamı
    if(/\b(baska|daha fazla|farkli|diger|another|more|else|other)\b/.test(n)&&ctx.lastFilters&&!findIngredients(text).length&&!/yerine|instead/.test(n))
      return recommendReply(ctx.lastFilters,true);

    const {r:recipe,how}=resolveRecipe(text);
    const mentioned=findRecipe(text)||fuzzyRecipe(text);
    let {intent}=classify(text);
    const ruleHit=/yerine|alternatif|ikame|substitut|instead|replace|hikaye|tarih|efsane|history|story|origin|nerede yen|restoran|restaurant|where to eat|benzer|similar|nasil yapil|adim adim|yapilisi|how (do|to|can) (i |you )?make|step by step/.test(n)||!!findPeople(text)||findIngredients(text).length>0;
    if(!ruleHit&&!mentioned&&!["greet","thanks","help","recommend"].includes(intent))intent="unknown";
    if(findPeople(text)&&recipe)intent="scale";
    else if(/nasil yapil|nasil yapar|adim adim|yapilisi|tarifi anlat|tarifini ver|how (do|to|can) (i |you )?make|step by step|walk me through|recipe for/.test(n)&&recipe)intent="steps";
    else if(/yerine|alternatif|ikame|yok ne|bulamad|substitut|instead|replace/.test(n))intent="substitute";
    else if(/hikaye|tarih|efsane|nereden gel|ortaya cik|history|story|origin/.test(n))intent="story";
    else if(/nerede yen|restoran|where to eat|restaurant/.test(n))intent="where";
    else if(/benzer|similar|gibi baska/.test(n))intent="similar";
    else if(/malzeme(ler)?i|ne lazim|ingredients|what do i need/.test(n)&&recipe)intent="ingredients";
    else if(/ne kadar sur|kac dakika|how long|zor mu|kolay mi/.test(n)&&recipe)intent="howlong";
    else if(findIngredients(text).length&&!/yerine|instead/.test(n))intent="recommend";
    else if((mentioned||how==="ordinal")&&intent!=="recommend")intent="about";
    else if(how==="ordinal")intent="about";
    else if(recipe&&/^(anlat|bahset|tell me|more about)/.test(n))intent="about";
    else if(mentioned&&!/oner|suggest|recommend/.test(n))intent="about";
    if(recipe&&intent!=="recommend")ctx.lastRecipe=recipe;
    if(/kalori|kcal|calorie/.test(n)){
      const lim=(n.match(/(\d{2,4})\s*(kalori|kcal|cal)/)||[])[1];
      const wantList=!mentioned&&(lim||/dusuk|az kalorili|hafif|diyet|light|low|en az|kalorisi az/.test(n)||!recipe);
      if(!wantList&&recipe){ctx.offer={type:"steps",r:recipe};chips([en()?"Something lighter":"Daha hafif bir şey",en()?"How do I make it?":"Nasıl yapılır?"]);
        return en()?`${link(recipe)} has about **${recipe.kcal} kcal** per ${recipe.kcalUnitEn}. (Approximate value.)`:`${link(recipe)} yaklaşık **${recipe.kcal} kcal** (${recipe.kcalUnit}). Bu değer yaklaşıktır.`}
      let list=RECIPES.filter(r=>r.kcal&&r.key!=="tr-8"&&(!lim||r.kcal<=+lim)&&(!(ctx.prefs&&ctx.prefs.veg)||isVeg(r))).sort((a,b)=>a.kcal-b.kcal).slice(0,4);
      if(!list.length)return en()?"I couldn't find a dish under that limit.":"Bu sınırın altında bir yemek bulamadım.";
      ctx.lastList=list;ctx.lastRecipe=list[0];ctx.offer={type:"steps",r:list[0]};chips([en()?"How do I make the first?":"İlkini nasıl yaparım?",en()?"Tell me about the second":"İkincisini anlat"]);
      return (en()?(lim?`Dishes under ${lim} kcal:`:"The lightest dishes:"):(lim?`${lim} kalorinin altındaki yemekler:`:"En hafif yemekler:"))+"\n"+bullets(list.map(r=>`${link(r)} – ≈ ${r.kcal} kcal (${en()?r.kcalUnitEn:r.kcalUnit})`))+"\n"+(en()?"Values are approximate.":"Değerler yaklaşıktır.");
    }

    switch(intent){
      case "greet":return smallTalk("merhaba");
      case "thanks":return en()?"You're welcome! 🍲":"Rica ederim! 🍲";
      case "help":chips([en()?"What can I make with chicken?":"Tavukla ne yapabilirim?",en()?"Tell me a joke":"Şaka yap",en()?"Suggest a dessert":"Tatlı öner"]);
        return en()
        ?"I'm the site's own AI, running in your browser. You can chat with me naturally. I can:\n- **suggest dishes** (by ingredient, country, time, vegetarian, dessert, soup) and give **more** if you ask\n- **read a recipe and answer questions** (\"is it vegetarian?\", \"when do I add the cumin?\")\n- **think about extras** for a dish (\"what could I add to this?\", \"what goes with rice?\") and give different ideas each time\n- **walk you through a recipe step by step** (say \"next\", \"back\")\n- **scale a recipe** (\"make it for 6\")\n- suggest **substitutes**, tell a dish's **story**, **time**, **ingredients** and **where to eat** it\n- remember the dish we're talking about, so \"what about for 2?\" works\n- chat a little, remember your name and even tell a joke 😄"
        :"Ben sitenin kendi yapay zekâsıyım ve tarayıcında çalışırım. Benimle normal konuşur gibi sohbet edebilirsin. Şunları yapabilirim:\n- **Yemek önermek** (malzemeye, ülkeye, süreye göre; vejetaryen, tatlı, çorba), istersen **başka** seçenekler sunmak\n- **Tarifi okuyup sorularını yanıtlamak** (\"vejetaryen mi?\", \"kimyon ne zaman eklenir?\")\n- **Yemeğine ekstra ne ekleyeceğini düşünmek** (\"buna ne eklesem?\", \"pilava ne gider?\"), her seferinde farklı fikirlerle\n- **Tarifi adım adım anlatmak** (\"sonraki\", \"önceki\" diyerek ilerlersin)\n- **Porsiyon ayarlamak** (\"6 kişilik yap\")\n- **Alternatif malzeme**, yemeğin **hikâyesi**, **süresi**, **malzemeleri** ve **nerede yenir** bilgisi\n- Konuştuğumuz yemeği hatırlarım; \"peki 2 kişilik?\" diyebilirsin\n- Sohbet ederim: ruh hâlin, saat ve tarih, hesap makinesi, ölçü çevirme (su bardağı → gram), yazı tura, zar, sayı tahmin oyunu, bilmece, ilginç bilgiler\n- Bana yeni şeyler öğretebilirsin: **öğren: soru => cevap**\n- Adını ve tercihlerini (vejetaryen, acı sever) hatırlarım 😄";
      case "steps":return startSteps(recipe);
      case "about":{
        ctx.offer={type:"steps",r:recipe};chips([en()?"Yes, how do I make it?":"Evet, nasıl yapılır?",en()?"What's its story?":"Hikâyesi ne?",en()?"Where to eat it?":"Nerede yenir?"]);
        return `${link(recipe)} – ${L(recipe,"desc")}\n${en()?"Time":"Süre"}: **${L(recipe,"time")}** · ${en()?"Difficulty":"Zorluk"}: **${LV(recipe.level)}** · ${L(recipe,"serves")}\n\n`+(en()?"Shall I walk you through it step by step?":"Adım adım nasıl yapıldığını anlatayım mı?");
      }
      case "scale":{
        if(!recipe)return en()?"Which recipe should I scale? Open one or write its name, e.g. \"mantı for 6\".":"Hangi tarifi ayarlayayım? Bir tarif açın ya da adını yazın, ör. \"mantıyı 6 kişilik yap\".";
        const p=findPeople(text),base=parseFloat((L(recipe,"serves").match(/\d+/)||["4"])[0]);
        const target=p==="half"?base/2:p==="double"?base*2:p;const k=target/base;
        ctx.offer={type:"steps",r:recipe};chips([en()?"Start cooking":"Pişirmeye başla",en()?"For 2 people":"2 kişilik olsun",en()?"Substitutes?":"Alternatif malzeme?"]);
        return (en()?`Here's ${link(recipe)} for **${fmt(target)}** (original: ${L(recipe,"serves")}):\n`:`${link(recipe)} için **${fmt(target)} kişilik** miktarlar (orijinali: ${L(recipe,"serves")}):\n`)+bullets(L(recipe,"ing").map(x=>scaleLine(x,k)))+(en()?"\nCooking times stay about the same. Want to start cooking?":"\nPişirme süreleri çoğunlukla aynı kalır. Pişirmeye başlayalım mı?");
      }
      case "substitute":{
        let ids=findIngredients(text);
        if(!ids.length&&recipe){const miss=(NEEDS[recipe.key]||[]).flat().filter(x=>!pantrySel.has(x)&&SUBS[x]);ids=miss.slice(0,3)}
        const got=ids.filter(id=>(en()?SUBS_EN[id]||SUBS[id]:SUBS[id]));
        if(!got.length)return en()?"I don't have a substitute for that yet. Try naming the ingredient, e.g. \"instead of cream\".":"Bunun için kayıtlı bir alternatifim yok. Malzemenin adını yazarak dene, ör. \"krema yerine ne kullanırım?\"";
        chips([en()?"Another ingredient?":"Başka malzeme?",en()?"Suggest a dish":"Yemek öner"]);
        return got.map(id=>{const nmI=PN(PANTRY_BY[id]);const list=en()?(SUBS_EN[id]||SUBS[id]):SUBS[id];return (en()?`Instead of **${nmI}**:\n`:`**${nmI}** yerine:\n`)+bullets(list)}).join("\n")+(recipe&&mentioned?"\n"+(en()?`(for ${link(recipe)})`:`(${link(recipe)} için)`):"");
      }
      case "story":{
        if(!recipe)return en()?"Which dish's story would you like? Write its name, e.g. \"story of baklava\".":"Hangi yemeğin hikâyesini merak ediyorsun? Adını yaz, ör. \"baklavanın hikâyesi\".";
        ctx.offer={type:"steps",r:recipe};chips([en()?"How do I make it?":"Nasıl yapılır?",en()?"Where to eat it?":"Nerede yenir?",en()?"Similar dishes":"Benzer tarifler"]);
        return `${link(recipe)}\n${L(recipe,"story")||""}\n\n`+(en()?"Want me to show you how to make it?":"İstersen nasıl yapıldığını da anlatayım?");
      }
      case "where":{
        if(!recipe)return en()?"Which dish? E.g. \"where to eat pad thai\".":"Hangi yemek için? Ör. \"pad thai nerede yenir?\"";
        const w=(WHERE[recipe.key]||[]).slice(0,3),t=(WHERE_TR[recipe.key]||[]).slice(0,2);
        chips([en()?"How do I make it at home?":"Evde nasıl yapılır?",en()?"Its story":"Hikâyesi"]);ctx.offer={type:"steps",r:recipe};
        if(!w.length&&!t.length)return (en()?"I have no restaurant for ":"Şu an kayıtlı restoranım yok: ")+link(recipe);
        const f=x=>`**${x.n}** (${x.c})${x.ptr?" · "+(en()?x.pen:x.ptr):""}`;
        return link(recipe)+"\n"+bullets(w.map(f))+(t.length?"\n"+(en()?"In Türkiye:\n":"Türkiye'de:\n")+bullets(t.map(f)):"");
      }
      case "howlong":{if(!recipe)break;ctx.offer={type:"steps",r:recipe};chips([en()?"Let's make it":"Hadi yapalım",en()?"Something quicker":"Daha hızlı bir şey"]);
        return `${link(recipe)}: ${en()?"takes":"süre"} **${L(recipe,"time")}**, ${en()?"difficulty":"zorluk"} **${LV(recipe.level)}**, ${L(recipe,"serves")}.`}
      case "ingredients":{if(!recipe)break;ctx.offer={type:"steps",r:recipe};chips([en()?"Start cooking":"Pişirmeye başla",en()?"Substitutes?":"Alternatif malzeme?"]);
        return (en()?`Ingredients for ${link(recipe)}:\n`:`${link(recipe)} malzemeleri:\n`)+bullets(L(recipe,"ing"))}
      case "similar":{
        const base=mentioned?[mentioned.key]:recipe?[recipe.key]:[...favs];
        if(!base.length)return en()?"Open a recipe or add favourites and I'll find similar ones.":"Bir tarif aç ya da favori ekle, benzerlerini bulayım.";
        const list=similarTo(base,new Set(base));ctx.lastList=list;chips([en()?"Tell me about the first one":"İlkini anlat",en()?"The second one":"İkincisi nasıl?"]);
        return (en()?"You might also like:\n":"Bunları da sevebilirsin:\n")+bullets(list.map(r=>`${link(r)} – ${CN(r.country)}, ${L(r,"time")}`));
      }
    }
    // Öneri (varsayılan)
    const f={ings:findIngredients(text),country:findCountry(text),minutes:findMinutes(text),easy:/kolay|basit|easy|simple|beginner/.test(n),
      veg:/vejetaryen|etsiz|vegetarian|meatless|vegan/.test(n),drink:/kahve|icecek|coffee|drink/.test(n),dessert:/tatli|dessert|sweet/.test(n),soup:/corba|soup/.test(n),not:negIds,noDessert:negCats.includes("dessert"),noSoup:negCats.includes("soup")};
    if((negIds.length||negCats.length)&&tok(n).length<3&&ctx.lastFilters)Object.assign(f,ctx.lastFilters,{not:[...new Set([...(ctx.lastFilters.not||[]),...negIds])],noDessert:f.noDessert||ctx.lastFilters.noDessert,noSoup:f.noSoup||ctx.lastFilters.noSoup});
    if(intent==="recommend"&&!Object.values(f).some(v=>Array.isArray(v)?v.length:v)&&!/oner|suggest|recommend|yemek|tarif|recipe|dish|meal|bir sey|something|ne yap|ne pisir|ne yesem|aciktim|hungry|baska|more|another/.test(n)&&!ctx.lastFilters){chips([en()?"What can you do?":"Neler yapabilirsin?",en()?"Suggest a dish":"Yemek öner"]);return reflect(n,text)}
    if(intent==="unknown"&&!Object.values(f).some(v=>Array.isArray(v)?v.length:v)){
      const cl=clarify(n);if(cl)return cl;
      chips([en()?"What can you do?":"Neler yapabilirsin?",en()?"Suggest a dish":"Yemek öner",en()?"Tell me a joke":"Şaka yap"]);
      return reflect(n,text);
    }
    ctx.shown=new Set();
    return recommendReply(f,false);
  }
  function recommendReply(f,more){
    ctx.lastFilters=f;ctx.lfTurn=ctx.turns;
    let all=recommendAll(f).filter(r=>!ctx.shown.has(r.key));
    const list=all.slice(0,3);
    if(!list.length){chips([en()?"Suggest anything":"Herhangi bir şey öner"]);ctx.lastFilters=null;
      return more?(en()?"That's all I have for that. Try different conditions!":"Bu koşullara uyan başka tarifim kalmadı. Farklı bir şey deneyelim mi?"):(en()?"I couldn't find a recipe matching all of that. Try fewer conditions.":"Bunların hepsine uyan bir tarif bulamadım. Daha az koşulla tekrar dene.")}
    list.forEach(r=>{ctx.shown.add(r.key);adimYukle(r)});ctx.lastList=list;ctx.lastRecipe=list[0];ctx.offer={type:"steps",r:list[0]};
    const cond=[];
    if(f.ings.length)cond.push((en()?"with ":"")+f.ings.map(id=>PN(PANTRY_BY[id])).join(", ")+(en()?"":" ile"));
    if(f.country)cond.push(CN(DATA.find(c=>c.id===f.country)));
    if(f.minutes)cond.push((en()?"under ":"")+f.minutes+(en()?" min":" dk altında"));
    if(f.not&&f.not.length){const RM=["dana_eti","kiyma","kuzu","pastirma","sucuk","domuz"].filter(id=>PANTRY_BY[id]);const red=RM.length>=3&&RM.every(id=>f.not.includes(id));const rest=f.not.filter(id=>!(red&&RM.includes(id)));const labs=[...(red?[en()?"red meat":"kırmızı et"]:[]),...rest.map(id=>PN(PANTRY_BY[id]))];cond.push((en()?"without ":"")+labs.join(", ")+(en()?"":" olmadan"))}
    if(f.veg)cond.push(en()?"vegetarian":"vejetaryen");if(f.easy)cond.push(en()?"easy":"kolay");
    if(f.dessert)cond.push(en()?"dessert":"tatlı");if(f.soup)cond.push(en()?"soup":"çorba");
    if(f.d&&f.d.length)cond.push(f.d.map(x=>({vegan:"vegan",gf:en()?"gluten-free":"glütensiz",df:en()?"dairy-free":"süt ürünsüz",veg:en()?"vegetarian":"vejetaryen"}[x]||x)).join(", "));
    if(f.a&&f.a.length)cond.push(f.a.map(x=>({yerfistigi:en()?"peanut-free":"fıstıksız",kuruyemis:en()?"nut-free":"kuruyemişsiz",yumurta:en()?"egg-free":"yumurtasız",soya:en()?"soy-free":"soyasız",balik:en()?"fish-free":"balıksız",susam:en()?"sesame-free":"susamsız",kabuklu:en()?"shellfish-free":"kabuksuz deniz ürünü"}[x]||x)).join(", "));
    if(f.mild||f.kids)cond.push(f.kids?(en()?"kid-friendly, not spicy":"çocuk dostu, acısız"):(en()?"not spicy":"acısız"));
    if(f.light)cond.push(en()?"light":"hafif");if(f.main)cond.push(en()?"main dish":"ana yemek");
    if(f.cat)cond.push(({soup:en()?"soup":"çorba",rice:en()?"rice dish":"pilav",pasta:en()?"pasta":"makarna",egg:en()?"eggs":"yumurtalı",bread:en()?"bread/dough":"hamur işi",salad:en()?"salad":"salata",legume:en()?"legumes":"baklagil",fish:en()?"fish":"balık",chicken:en()?"chicken":"tavuk",meat:en()?"meat":"et",veg:en()?"vegetable":"sebze"})[f.cat]||f.cat);
    const head=more?(en()?"Here are some more:":"İşte birkaç tane daha:"):cond.length?(en()?`My picks (${cond.join(", ")}):`:`Önerilerim (${cond.join(", ")}):`):(en()?`How about one of these${nm()}?`:`Şunlardan birine ne dersin${nm()}?`);
    chips([en()?"Show me how to make the first":"İlkini nasıl yaparım?",en()?"Something else":"Başka öner",en()?"Tell me about the second":"İkincisini anlat"]);
    return head+"\n"+bullets(list.map(r=>{
      const need=NEEDS[r.key]||[];let extra="";
      if(f.ings.length){const miss=need.filter(q=>!(Array.isArray(q)?q:[q]).some(x=>f.ings.includes(x)));extra=miss.length?(en()?` · also needs: `:` · ayrıca gerekli: `)+miss.slice(0,4).map(q=>PN(PANTRY_BY[Array.isArray(q)?q[0]:q])).join(", ")+(miss.length>4?"…":""):(en()?" · you have everything!":" · her şey elinde!")}
      return `${link(r)} – ${L(r,"time")}, ${LV(r.level)}${extra}`;
    }))+"\n"+(en()?"Shall I walk you through the first one?":"İlkini adım adım anlatayım mı?");
  }
  const r2=r=>r;

  // aiAsk'ın beklediği arayüz: yazıyormuş gibi akış, iptal desteği
  async function sample(turns,opts={}){
    // Bekletme sistemi: önce "düşünüyor" göstergesi çizilir, cevap arka planda hazırlanır,
    // hazır olunca tamamı tek seferde gösterilir (kelime kelime akış yok → takılma yok).
    const cancelled=()=>{const e=new Error("cancelled");e.code="cancelled";e.text="";return e};
    const t0=performance.now();
    await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));   // göstergenin ekrana çizilmesine izin ver
    if(opts.signal&&opts.signal.aborted)throw cancelled();
    let full;
    try{full=answer(aiLastQ||"");ctx.lastBot=full}catch(err){console.error(err);full=en()?"Sorry, something went wrong. Could you ask again?":"Üzgünüm, bir sorun oldu. Tekrar sorar mısın?"}
    aiDynSugs=ctx.chips.slice();
    const wait=Math.max(0,350-(performance.now()-t0));                 // çok kısa yanıp sönmesin diye en az ~0.35 sn bekle
    if(wait)await new Promise((r,j)=>{const t=setTimeout(r,wait);if(opts.signal)opts.signal.addEventListener("abort",()=>{clearTimeout(t);j(cancelled())},{once:true})});
    if(opts.signal&&opts.signal.aborted)throw cancelled();
    return {text:full,truncated:false};
  }
  return {answer,classify,recommend,similarTo,sample,getPrefs:()=>ctx.prefs||{},setPref:(k,v)=>{ctx.prefs=ctx.prefs||{};if(v===undefined)delete ctx.prefs[k];else ctx.prefs[k]=v;savePrefs()}};
})();

// Şef'i etkinleştir (dış servis kullanılmaz)
let aiLastQ="";
aiSample=ChefAI.sample;
aiStatic();$("aiFab").hidden=false;
/* ---------- Şef: sesli sohbet (konuşarak soru sor, Şef sesli cevap versin) ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const VT={
 tr:{mic:"Sesle sor",vc:"Sesli sohbet",vcOn:"🎙️ Sesli sohbet açık. Konuş, seni dinliyorum! Kapatmak için \"sohbeti kapat\" de.",vcOff:"Sesli sohbet kapandı",
  listening:"Dinliyorum…",speaking:"Şef konuşuyor…",noSR:"Bu tarayıcı sesli girişi desteklemiyor. Chrome, Edge veya Safari'yi deneyin.",
  denied:"Mikrofon izni verilmedi. Tarayıcının adres çubuğundaki kilit simgesinden mikrofona izin verin.",network:"Ses tanıma için internet bağlantısı gerekiyor.",noMic:"Mikrofon bulunamadı.",
  noSpeech:"Seni duyamadım. Mikrofon simgesine dokunduktan sonra hemen konuş; mikrofonun açık ve doğru seçili olduğundan emin ol.",noAudio:"Mikrofondan ses gelmiyor. Bilgisayarda doğru mikrofonun seçili olduğunu ve sessize alınmadığını kontrol et.",
  failed:"Ses tanıma başlatılamadı. Sayfayı yenileyip tekrar dene; olmazsa Chrome ya da Edge kullan."},
 en:{mic:"Ask by voice",vc:"Voice chat",vcOn:"🎙️ Voice chat is on. Talk, I'm listening! Say \"close chat\" to stop.",vcOff:"Voice chat off",
  listening:"Listening…",speaking:"The Chef is speaking…",noSR:"This browser doesn't support voice input. Try Chrome, Edge or Safari.",
  denied:"Microphone permission was denied. Allow it from the lock icon in the address bar.",network:"Voice recognition needs an internet connection.",noMic:"No microphone found.",
  noSpeech:"I couldn't hear you. Start speaking right after tapping the mic, and check your microphone is on and selected.",noAudio:"No sound is coming from the microphone. Check the right microphone is selected and not muted.",
  failed:"Voice recognition couldn't start. Reload the page and try again, or use Chrome or Edge."}
};
const vt=k=>VT[LANG][k];
let rec=null,listening=false,voiceChat=false,speakNext=false,srFinal="",srFatal=false,noSpeechTries=0,srHeard=false,srAudio=false,srCode="";

function plainForSpeech(md){
  return String(md||"")
    .replace(/\[\[([a-z]{2}-\d{1,8})\]\]/g,(m,id)=>{const r=RECIPES.find(x=>x.key===id);return r?L(r,"title"):""})
    .replace(/\*\*/g,"").replace(/^\s*[-•]\s+/gm,"").replace(/[·–]/g,", ")
    .replace(/\p{Extended_Pictographic}|\u200d|\uFE0F/gu,"")
    .replace(/(\d+)\/(\d+)/g,(m,x,y)=>LANG==="en"?`${x} of ${y}`:`${x}, toplam ${y}`)
    .replace(/\n{2,}/g,". ").replace(/\n/g,". ").replace(/:\s*\./g,":").replace(/\.\s*\./g,".").replace(/\s+,/g,",").replace(/\s{2,}/g," ").trim();
}
function chefSay(text,onEnd){
  if(!canSpeak){onEnd&&onEnd();return}
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(plainForSpeech(text));
    const c=chefVC(),lang=chefLang();u.lang=lang;
    const cv=c.voice&&allVoices().find(x=>x.name===c.voice);
    const v=(cv&&vsLangOf(cv).startsWith(lang.slice(0,2).toLowerCase())?cv:null)||(c.lang?vsPickLang(lang):pickVoice(lang));if(v){u.voice=v;u.lang=v.lang}
    u.rate=c.rate;u.pitch=Math.min(2,Math.max(0,c.pitch!=null?c.pitch:effPitch()));
    let done=false;const fin=()=>{if(done)return;done=true;setVoiceState();onEnd&&onEnd()};
    u.onend=fin;u.onerror=fin;
    speechSynthesis.speak(u);setVoiceState("speaking");
  }catch(e){onEnd&&onEnd()}
}
function setVoiceState(mode){
  const bar=$("aiListen"),mic=$("aiMic"),vb=$("aiVoice");
  mic.classList.toggle("on",listening);mic.setAttribute("aria-pressed",listening);
  vb.setAttribute("aria-pressed",voiceChat);
  if(listening){bar.hidden=false;$("aiListenTxt").textContent=vt("listening");bar.classList.remove("spk")}
  else if(mode==="speaking"&&(voiceChat||speakNext)){bar.hidden=false;$("aiListenTxt").textContent=vt("speaking");$("aiInterim").textContent="";bar.classList.add("spk")}
  else{bar.hidden=true;$("aiInterim").textContent=""}
}
function startListen(){
  if(!SR){toast(vt("noSR"));voiceChat=false;setVoiceState();return}
  if(listening||aiBusy)return;
  try{speechSynthesis.cancel()}catch(e){}
  srFinal="";srFatal=false;srHeard=false;srAudio=false;srCode="";
  /* tanıma dili sitenin dilidir; Şef'in konuşma sesi başka dilde seçilmiş olsa da kullanıcı sitenin dilinde konuşur */
  rec=new SR();rec.lang=LANG==="en"?"en-US":"tr-TR";rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
  rec.onaudiostart=()=>{srAudio=true};rec.onspeechstart=()=>{srHeard=true};
  rec.onresult=e=>{
    let fin="",inter="";
    for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else inter+=t}
    if(fin)srFinal+=fin;
    $("aiInterim").textContent=(srFinal+" "+inter).trim();
    $("aiInput").value=(srFinal+" "+inter).trim();aiGrow();
  };
  rec.onerror=e=>{
    const code=e&&e.error;srCode=code||"";
    if(code&&code!=="aborted"&&code!=="no-speech"&&window.dmHata)window.dmHata("Ses tanıma: "+code,"sef-ses");
    if(code==="not-allowed"||code==="service-not-allowed"){srFatal=true;showMicHelp(micBlockReason()||(window.top!==window.self?"frame":"denied"))}
    else if(code==="network"){srFatal=true;toast(vt("network"))}
    else if(code==="audio-capture"){srFatal=true;toast(vt("noMic"))}
    if(srFatal){voiceChat=false}
  };
  rec.onend=()=>{
    listening=false;setVoiceState();
    const said=srFinal.trim();
    if(said){
      noSpeechTries=0;
      if(voiceChat&&/^(sohbeti kapat|sesli sohbeti kapat|konusmayi bitir|close chat|stop voice|stop listening)/.test(norm(said))){voiceChat=false;setVoiceState();$("aiInput").value="";toast(vt("vcOff"));chefSay(LANG==="en"?"Okay, voice chat is off.":"Tamam, sesli sohbeti kapattım.");return}
      speakNext=true;aiAsk(said);
    }else if(voiceChat&&!srFatal&&noSpeechTries<2){noSpeechTries++;setTimeout(()=>{if(voiceChat&&!aiBusy&&!$("aiPanel").hidden)startListen()},350)}
    else if(voiceChat&&noSpeechTries>=2){voiceChat=false;noSpeechTries=0;setVoiceState();toast(vt("vcOff"))}
    else if(!voiceChat&&!srFatal&&srCode!=="aborted"){toast(vt(!srAudio&&srCode==="no-speech"?"noAudio":"noSpeech"));speakNext=false;
      if(window.dmHata)window.dmHata("Ses tanıma: sonuç yok ("+(srCode||"boş")+", ses "+(srAudio?"geldi":"gelmedi")+", konuşma "+(srHeard?"algılandı":"yok")+")","sef-ses")}
  };
  try{rec.start();listening=true;setVoiceState()}catch(e){listening=false;setVoiceState();toast(vt("failed"));if(window.dmHata)window.dmHata("Ses tanıma başlatılamadı: "+(e&&e.message||e),"sef-ses")}
}
/* Mikrofon erişimini önceden kontrol et: izin mi yok, yoksa sayfa mı engelliyor? */
function micBlockReason(){
  if(location.protocol==="file:")return "file";
  try{
    const pol=document.permissionsPolicy||document.featurePolicy;
    if(pol&&typeof pol.allowsFeature==="function"&&!pol.allowsFeature("microphone"))return "frame";
  }catch(e){}
  if(window.top!==window.self){try{void window.top.location.href}catch(e){/* çapraz kaynaklı çerçeve */}}
  if(!window.isSecureContext)return "insecure";
  return null;
}
async function ensureMic(){
  const why=micBlockReason();
  if(why){showMicHelp(why);return false}
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    try{const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop());return true}
    catch(e){
      if(e&&(e.name==="NotAllowedError"||e.name==="SecurityError")){showMicHelp(window.top!==window.self?"frame":"denied");return false}
      if(e&&e.name==="NotFoundError"){toast(vt("noMic"));return false}
    }
  }
  return true;
}
const MICHELP={
 tr:{title:"Mikrofon kullanılamıyor",
  frame:"Siteyi <b>Claude'un içindeki önizleme penceresinde</b> açtığınız için mikrofon, siz izin verseniz bile bu pencere tarafından engelleniyor. Bunu sayfanın içinden değiştirmek mümkün değil.",
  file:"Siteyi <b>bilgisayardaki bir dosyadan</b> (file://) açtığınız için tarayıcı mikrofonu güvenlik gereği engelliyor.",
  insecure:"Sayfa güvenli bir bağlantıyla (https) açılmadığı için tarayıcı mikrofonu engelliyor.",
  denied:"Tarayıcı bu site için mikrofonu engellemiş görünüyor.",
  fixTitle:"Sesli sohbeti kullanmak için:",
  fixFrame:["Siteyi tarayıcıda doğrudan <b>https://dunya-mutfagi.vercel.app</b> adresinden açın.","Chrome veya Edge ile açın; ilk sorduğunda <b>İzin ver</b> deyin."],
  fixDenied:["Adres çubuğunun solundaki <b>🔒 kilit</b> simgesine dokunun.","<b>Mikrofon</b> ayarını <b>İzin ver</b> yapın.","Sayfayı yenileyin."],
  note:"Bu arada Şef'e yazarak sorabilirsiniz; cevapları sesli okumaya devam eder.",ok:"Anladım"},
 en:{title:"Microphone unavailable",
  frame:"You opened the site <b>inside Claude's preview window</b>, which blocks the microphone even after you allow it. The page itself can't change this.",
  file:"You opened the site <b>from a file on your computer</b> (file://), so the browser blocks the microphone for security.",
  insecure:"The page isn't on a secure (https) connection, so the browser blocks the microphone.",
  denied:"The browser seems to have blocked the microphone for this site.",
  fixTitle:"To use voice chat:",
  fixFrame:["Open the site directly in your browser at <b>https://dunya-mutfagi.vercel.app</b>.","Use Chrome or Edge and tap <b>Allow</b> when asked."],
  fixDenied:["Tap the <b>🔒 lock</b> icon at the left of the address bar.","Set <b>Microphone</b> to <b>Allow</b>.","Reload the page."],
  note:"Meanwhile you can type to the Chef; replies are still read aloud.",ok:"Got it"}
};
function showMicHelp(why){
  voiceChat=false;speakNext=false;listening=false;setVoiceState();
  const T2=MICHELP[LANG];const steps=why==="denied"?T2.fixDenied:T2.fixFrame;
  $("micHelpTitle").textContent=T2.title;
  $("micHelpBody").innerHTML=`<p>${T2[why]||T2.denied}</p><p><b>${T2.fixTitle}</b></p><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol><p class="mh-note">${T2.note}</p>`;
  $("micHelpOk").textContent=T2.ok;
  $("micHelp").hidden=false;$("micHelpScrim").hidden=false;
}
function closeMicHelp(){$("micHelp").hidden=true;$("micHelpScrim").hidden=true}
$("micHelpOk").onclick=closeMicHelp;$("micHelpClose").onclick=closeMicHelp;$("micHelpScrim").onclick=closeMicHelp;

function stopListen(){if(rec){try{rec.abort()}catch(e){}}listening=false;setVoiceState()}
// Şef cevabını bitirince: sesle sorulduysa sesli oku, sesli sohbet açıksa tekrar dinle
function chefAfterAnswer(bot){
  if(aiAutoRead&&!speakNext&&!voiceChat&&bot&&bot.content&&!bot.err){readMsg(aiHistory.indexOf(bot));return}
  if(!(speakNext||voiceChat)||!bot||!bot.content)return;
  speakNext=false;
  chefSay(bot.content,()=>{if(voiceChat&&!$("aiPanel").hidden)setTimeout(startListen,250)});
}
$("aiMic").onclick=async()=>{if(listening){stopListen();return}if(!SR){toast(vt("noSR"));return}if(!(await ensureMic()))return;speakNext=true;setTimeout(startListen,200)};
$("aiVoice").onclick=()=>{
  voiceChat=!voiceChat;noSpeechTries=0;
  if(voiceChat){if(!SR){voiceChat=false;toast(vt("noSR"));setVoiceState();return}voiceChat=false;setVoiceState();ensureMic().then(ok=>{if(!ok)return;voiceChat=true;setVoiceState();toast(vt("vcOn"));startListen()});return}
  else{stopListen();try{speechSynthesis.cancel()}catch(e){}toast(vt("vcOff"))}
  setVoiceState();
};

/* ---------- Şef: sesli okuma (cevapları dinle) ---------- */
const RT={tr:{listen:"Dinle",stop:"Durdur",readOn:"🔊 Şef'in cevapları artık sesli okunacak",readOff:"🔈 Otomatik sesli okuma kapandı",readTitle:"Cevapları otomatik sesli oku"},
          en:{listen:"Listen",stop:"Stop",readOn:"🔊 The Chef's replies will now be read aloud",readOff:"🔈 Auto read-aloud is off",readTitle:"Read replies aloud automatically"}};
const rt=k=>RT[LANG][k];
let aiAutoRead=store.get("bm-ai-autoread",false),speakingIdx=-1;
function readMsg(i){
  const m=aiHistory[i];if(!m||!m.content)return;
  try{speechSynthesis.cancel()}catch(e){}
  speakingIdx=i;aiRender();
  chefSay(m.content,()=>{if(speakingIdx===i){speakingIdx=-1;if(!$("aiPanel").hidden)aiRender()}});
}
function stopReading(){try{speechSynthesis.cancel()}catch(e){}speakingIdx=-1;if(!$("aiPanel").hidden)aiRender()}
function bindSpeak(root){root.querySelectorAll(".ai-speak").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(speakingIdx===i)stopReading();else readMsg(i)})}
function readStatic(){
  $("aiRead").setAttribute("aria-pressed",aiAutoRead);$("aiReadIco").textContent=aiAutoRead?"🔊":"🔈";
  $("aiRead").title=rt("readTitle");$("aiRead").setAttribute("aria-label",rt("readTitle"));
  if(!canSpeak)$("aiRead").hidden=true;
}
$("aiRead").onclick=()=>{aiAutoRead=!aiAutoRead;store.set("bm-ai-autoread",aiAutoRead);readStatic();toast(aiAutoRead?rt("readOn"):rt("readOff"));if(!aiAutoRead)stopReading()};
readStatic();
/* ---------- Şef: ses değiştirme (üst menüdeki 🗣️ düğmesi) ---------- */
const VS_TXT={tr:{title:"🗣️ Şefin sesi",voice:"Ses",pitch:"Ton",rate:"Hız",tryB:"▶ Dene",reset:"Sıfırla",auto:"Otomatik (önerilen)",mine:"Seçilen dildeki sesler",lang:"Dil",other:"Diğer diller",
  sample:"Merhaba, ben Şef! Bugün birlikte ne pişirelim?",note:"Ses listesi cihazına ve tarayıcına göre değişir. Ayarların profiline kaydedilir.",noVoice:"Bu tarayıcı sesli okumayı desteklemiyor.",
  saved:"🗣️ Şefin sesi güncellendi",btn:"Şefin sesini değiştir",low:"Kalın",normal:"Normal",high:"İnce",vhigh:"Çok ince",slow:"Yavaş",fast:"Hızlı",vfast:"Çok hızlı",
  presets:[["normal","🙂 Normal",null,1],["thin","👩 İnce",1.6,1],["deep","🧔 Kalın",0.6,0.9],["kid","🧒 Çocuk",2,1.1],["calm","😌 Sakin",0.9,0.8],["fast","⚡ Hızlı",1,1.4],["robot","🤖 Robot",0.1,0.9]]},
 en:{title:"🗣️ Chef's voice",voice:"Voice",pitch:"Pitch",rate:"Speed",tryB:"▶ Try",reset:"Reset",auto:"Automatic (recommended)",mine:"Voices in this language",lang:"Lang",other:"Other languages",
  sample:"Hi, I'm the Chef! What shall we cook today?",note:"The voice list depends on your device and browser. Settings are saved to your profile.",noVoice:"This browser doesn't support read-aloud.",
  saved:"🗣️ Chef's voice updated",btn:"Change the Chef's voice",low:"Deep",normal:"Normal",high:"High",vhigh:"Very high",slow:"Slow",fast:"Fast",vfast:"Very fast",
  presets:[["normal","🙂 Normal",null,1],["thin","👩 High",1.6,1],["deep","🧔 Deep",0.6,0.9],["kid","🧒 Kid",2,1.1],["calm","😌 Calm",0.9,0.8],["fast","⚡ Fast",1,1.4],["robot","🤖 Robot",0.1,0.9]]}};
const vst=k=>(VS_TXT[LANG]||VS_TXT.tr)[k];
function chefVC(){const c=(PROFILE&&store.get(K("bm-chef-voice"),null))||{};return {lang:c.lang||"",voice:c.voice||"",pitch:typeof c.pitch==="number"?c.pitch:null,rate:typeof c.rate==="number"?c.rate:1,preset:c.preset||"normal"}}
function saveChefVC(c){if(!PROFILE)return;store.set(K("bm-chef-voice"),c)}
const VS_LANGS=[
 ["tr-TR","🇹🇷 Türkçe","Merhaba, ben Şef! Bugün birlikte ne pişirelim?"],
 ["en-US","🇺🇸 English (US)","Hi, I'm the Chef! What shall we cook today?"],
 ["en-GB","🇬🇧 English (UK)","Hello, I'm the Chef! What shall we cook today?"],
 ["it-IT","🇮🇹 Italiano","Ciao, sono lo Chef! Cosa cuciniamo oggi?"],
 ["fr-FR","🇫🇷 Français","Bonjour, je suis le Chef ! Qu'est-ce qu'on cuisine aujourd'hui ?"],
 ["es-ES","🇪🇸 Español","¡Hola, soy el Chef! ¿Qué cocinamos hoy?"],
 ["es-MX","🇲🇽 Español (México)","¡Hola, soy el Chef! ¿Qué vamos a cocinar hoy?"],
 ["de-DE","🇩🇪 Deutsch","Hallo, ich bin der Koch! Was kochen wir heute?"],
 ["ja-JP","🇯🇵 日本語","こんにちは、シェフです！今日は何を作りましょうか？"],
 ["zh-CN","🇨🇳 中文","你好，我是大厨！今天我们做什么菜？"],
 ["ko-KR","🇰🇷 한국어","안녕하세요, 셰프예요! 오늘 뭘 요리할까요?"],
 ["hi-IN","🇮🇳 हिन्दी","नमस्ते, मैं शेफ़ हूँ! आज हम क्या पकाएँ?"],
 ["th-TH","🇹🇭 ไทย","สวัสดี ฉันคือเชฟ! วันนี้เราจะทำอะไรกินดี"],
 ["ru-RU","🇷🇺 Русский","Привет, я Шеф! Что приготовим сегодня?"],
 ["ar-SA","🇸🇦 العربية","مرحبا، أنا الشيف! ماذا نطبخ اليوم؟"]];
const vsLangOf=v=>String(v&&v.lang||"").replace("_","-").toLowerCase();
function vsPickLang(lang){const vs=allVoices(),l=lang.toLowerCase(),pre=l.slice(0,2);const same=vs.filter(v=>vsLangOf(v).startsWith(pre));return same.find(v=>vsLangOf(v)===l&&FEMALE.test(v.name))||same.find(v=>vsLangOf(v)===l)||same.find(v=>FEMALE.test(v.name))||same[0]||null}
function chefLang(){const c=chefVC();return c.lang||(LANG==="en"?"en-US":"tr-TR")}
function vsHasLang(code){const pre=code.slice(0,2).toLowerCase();return allVoices().some(v=>vsLangOf(v).startsWith(pre))}
function vsFillLangs(){
  const sel=$("vsLang"),c=chefVC(),auto=LANG==="en"?"Same as site (English)":"Site diliyle aynı (Türkçe)",miss=LANG==="en"?" · no voice on device":" · cihazda ses yok",haveVoices=allVoices().length>0;
  sel.innerHTML=`<option value=""${!c.lang?" selected":""}>${esc(auto)}</option>`+VS_LANGS.map(([code,lb])=>`<option value="${code}"${c.lang===code?" selected":""}>${esc(lb+(haveVoices&&!vsHasLang(code)?miss:""))}</option>`).join("");
}
function vsSample(){const l=chefLang(),hit=VS_LANGS.find(x=>x[0]===l)||VS_LANGS.find(x=>x[0].slice(0,2)===l.slice(0,2));return hit?hit[2]:vst("sample")}
function vsFillVoices(){
  vsFillLangs();const sel=$("vsVoice"),c=chefVC(),vs=allVoices(),pre=chefLang().slice(0,2).toLowerCase();
  const opt=v=>`<option value="${esc(v.name)}"${v.name===c.voice?" selected":""}>${esc((FEMALE.test(v.name)?"♀ ":"")+v.name+" ("+v.lang+")")}</option>`;
  const mine=vs.filter(v=>vsLangOf(v).startsWith(pre)),rest=vs.filter(v=>!mine.includes(v));
  sel.innerHTML=`<option value=""${!c.voice?" selected":""}>${esc(vst("auto"))}</option>`+
    (mine.length?`<optgroup label="${esc(vst("mine"))}">${mine.map(opt).join("")}</optgroup>`:"")+
    (rest.length?`<optgroup label="${esc(vst("other"))}">${rest.map(opt).join("")}</optgroup>`:"");
}
const vsPitchWord=v=>v<0.85?vst("low"):v<1.25?vst("normal"):v<1.75?vst("high"):vst("vhigh");
const vsRateWord=v=>(v<0.9?vst("slow"):v<1.15?vst("normal"):v<1.5?vst("fast"):vst("vfast"))+" ×"+(+v).toFixed(1);
const vsUnpress=()=>$("vsPresets").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed","false"));
function vsRender(){
  const c=chefVC(),p=c.pitch!=null?c.pitch:effPitch();
  $("vsTitle").textContent=vst("title");$("vsLangLbl").textContent=vst("lang");$("vsVoiceLbl").textContent=vst("voice");$("vsPitchLbl").textContent=vst("pitch");$("vsRateLbl").textContent=vst("rate");
  $("vsTry").textContent=vst("tryB");$("vsReset").textContent=vst("reset");$("vsNote").textContent=canSpeak?vst("note"):vst("noVoice");
  $("vsPresets").innerHTML=vst("presets").map(([id,lb])=>`<button type="button" data-p="${id}" aria-pressed="${c.preset===id}">${esc(lb)}</button>`).join("");
  $("vsPresets").querySelectorAll("button").forEach(b=>b.onclick=()=>{const pr=vst("presets").find(x=>x[0]===b.dataset.p);saveChefVC({lang:chefVC().lang,voice:chefVC().voice,pitch:pr[2],rate:pr[3],preset:pr[0]});vsRender();vsTry()});
  $("vsPitch").value=p;$("vsPitchVal").textContent=vsPitchWord(p);
  $("vsRate").value=c.rate;$("vsRateVal").textContent=vsRateWord(c.rate);
  vsFillVoices();
  ["vsLang","vsVoice","vsPitch","vsRate","vsTry"].forEach(id=>$(id).disabled=!canSpeak);
}
function vsStatic(){const b=$("vsBtn");b.title=vst("btn");b.setAttribute("aria-label",vst("btn"));$("aiVSetBtn").title=vst("btn");$("aiVSetBtn").setAttribute("aria-label",vst("btn"));if(!$("aiVSet").hidden)vsRender()}
function vsTry(){if(!canSpeak)return;try{speechSynthesis.cancel()}catch(e){}if(typeof speakingIdx!=="undefined")speakingIdx=-1;chefSay(vsSample())}
function vsToggle(open,where){
  if(open===undefined)open=$("aiVSet").hidden||(where&&vsWhere!==where);
  const pn=$("aiVSet");
  if(open){vsWhere=where||"top";
    if(vsWhere==="ai"){$("aiPanel").insertBefore(pn,$("aiCtx"));pn.classList.add("in-ai")}
    else{document.body.insertBefore(pn,document.body.firstChild);pn.classList.remove("in-ai")}}
  pn.hidden=!open;
  $("vsBtn").setAttribute("aria-pressed",open&&vsWhere==="top");$("aiVSetBtn").setAttribute("aria-pressed",open&&vsWhere==="ai");
  if(open)vsRender();
}
let vsWhere="top";

$("vsBtn").onclick=e=>{e.stopPropagation();vsToggle(undefined,"top")};
$("aiVSetBtn").onclick=e=>{e.stopPropagation();vsToggle(undefined,"ai")};
$("vsClose").onclick=()=>vsToggle(false);
document.addEventListener("click",e=>{const pn=$("aiVSet");if(!e.target.isConnected||e.composedPath().includes(pn)||vsWhere==="ai")return;if(!pn.hidden&&!pn.contains(e.target)&&e.target!==$("vsBtn"))vsToggle(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("aiVSet").hidden)vsToggle(false)});
$("vsLang").onchange=e=>{const c=chefVC();c.lang=e.target.value;c.voice="";saveChefVC(c);vsFillVoices();toast(vst("saved"));vsTry()};
$("vsVoice").onchange=e=>{const c=chefVC();c.voice=e.target.value;saveChefVC(c);toast(vst("saved"));vsTry()};
$("vsPitch").oninput=e=>{const c=chefVC();c.pitch=+e.target.value;c.preset="custom";saveChefVC(c);$("vsPitchVal").textContent=vsPitchWord(c.pitch);vsUnpress()};
$("vsRate").oninput=e=>{const c=chefVC();c.rate=+e.target.value;c.preset="custom";saveChefVC(c);$("vsRateVal").textContent=vsRateWord(c.rate);vsUnpress()};
$("vsPitch").onchange=$("vsRate").onchange=()=>vsTry();
$("vsTry").onclick=vsTry;
$("vsReset").onclick=()=>{saveChefVC({voice:"",pitch:null,rate:1,preset:"normal"});vsRender();toast(vst("saved"))};
if(canSpeak){try{speechSynthesis.addEventListener("voiceschanged",()=>{if(!$("aiVSet").hidden)vsFillVoices()})}catch(e){}}
if(!canSpeak){$("vsBtn").hidden=true;$("aiVSetBtn").hidden=true}
vsStatic();
function voiceStatic(){vsStatic();if(typeof readStatic==="function")readStatic();
  $("aiMic").title=vt("mic");$("aiMic").setAttribute("aria-label",vt("mic"));
  $("aiVoice").title=vt("vc");$("aiVoice").setAttribute("aria-label",vt("vc"));$("aiVoiceLbl").textContent=vt("vc");
  if(!SR){$("aiMic").hidden=true;$("aiVoice").hidden=true}
}
voiceStatic();

/* ---------- Mobil alt menü ---------- */
const MT={tr:{home:"Keşfet",search:"Ara",fav:"Favoriler",set:"Ayarlar",prof:"Profil",title:"Ayarlar",lang:"Dil",theme:"Tema",size:"Yazı boyutu",gate:"Giriş ekranı",red:"Kırmızı",light:"Açık",langV:"Türkçe"},
          en:{home:"Explore",search:"Search",fav:"Favourites",set:"Settings",prof:"Profile",title:"Settings",lang:"Language",theme:"Theme",size:"Text size",gate:"Sign-in screen",red:"Red",light:"Light",langV:"English"}};
const mt=k=>MT[LANG][k];
function mnavSet(go){document.querySelectorAll("#mnav button").forEach(b=>b.setAttribute("aria-current",b.dataset.go===go?"page":"false"))}
function mnavUpdate(){
  if(!$("mnav"))return;
  $("mnHome").textContent=mt("home");$("mnSearch").textContent=mt("search");$("mnTarif").textContent=LANG==="en"?"Add recipe":"Tarif ekle";$("mnFav").textContent=mt("fav");$("mnSet").textContent=mt("set");$("mnProf").textContent=mt("prof");
  const n=(typeof PROFILE!=="undefined"&&PROFILE)||(typeof gt==="function"?gt("guestName"):"M");
  $("mnAv").textContent=n[0].toLocaleUpperCase("tr");
  $("mnFavN").textContent=favs.size;$("mnFavN").hidden=!favs.size;
  mnavSet(state.onlyFav?"fav":"home");
}
function msRender(){
  $("msTitle").textContent=mt("title");$("msLangL").textContent=mt("lang");$("msLangV").textContent=mt("langV");
  $("msThemeL").textContent=mt("theme");$("msThemeV").textContent=skinName(curSkin());
  $("msSizeL").textContent=mt("size");$("msSizeV").textContent=t("sizes")[sizeIdx];$("msGateL").textContent=mt("gate");
}
function openMs(){msRender();$("msSheet").hidden=false;$("msScrim").hidden=false;mnavSet("settings")}
function closeMs(){$("msSheet").hidden=true;$("msScrim").hidden=true;mnavUpdate()}
document.querySelectorAll("#mnav button").forEach(b=>b.onclick=()=>{
  const go=b.dataset.go;
  if(go==="home"){if(state.onlyFav)$("favToggle").click();window.scrollTo({top:0,behavior:"smooth"});mnavSet("home")}
  else if(go==="search"){mnavSet("search");$("q").scrollIntoView({block:"center"});setTimeout(()=>$("q").focus(),200)}
  else if(go==="fav"){if(!state.onlyFav)$("favToggle").click();$("count").scrollIntoView({behavior:"smooth",block:"start"});mnavSet("fav")}
  else if(go==="settings")openMs();
  else if(go==="tarif"){if(window.Topluluk)Topluluk.tarifFormu();else{const b=$("tpBolum");if(b)b.scrollIntoView({behavior:"smooth"})}}
  else if(go==="profile"){$("userBtn").click()}
});
$("msClose").onclick=closeMs;$("msScrim").onclick=closeMs;
$("msLang").onclick=()=>{$("langBtn").click();msRender();mnavUpdate()};
$("msTheme").onclick=e=>{e.stopPropagation();closeMs();toggleSkins(true)};
$("msSize").onclick=()=>{$("sizeBtn").click();msRender()};
$("msGate").onclick=()=>{closeMs();$("gateBtn").click()};
$("favToggle").addEventListener("click",()=>setTimeout(mnavUpdate,0));

/* ---------- wiring ---------- */
$("langBtn").onclick=()=>setLang(LANG==="en"?"tr":"en");
$("legendToggle").onclick=()=>{state.legendOnly=!state.legendOnly;$("legendToggle").setAttribute("aria-pressed",state.legendOnly);renderGrid()};
let _qt=0;
$("q").oninput=e=>{state.q=e.target.value;clearTimeout(_qt);_qt=setTimeout(()=>{renderGrid();if($("bsQ")&&document.activeElement!==$("bsQ")){$("bsQ").value=state.q;bsShow()}},110)};
/* ---------- Ana sayfadaki büyük arama bölümü ---------- */
function bsTexts(){const en=LANG==="en";
  $("bsTitle").textContent=en?"🔍 What do you want to cook?":"🔍 Ne pişirmek istersin?";
  $("bsSub").textContent=en?"Type a dish, an ingredient or a country and we'll find it among 2,000+ recipes.":"Yemek adı, malzeme ya da ülke yaz; 2000'den fazla tarif arasından hemen bulalım.";
  $("bsQ").placeholder=en?"e.g. lentil soup, chicken, aubergine…":"ör. mercimek çorbası, tavuk, patlıcan…";
  $("bsLbl").textContent=en?"Search recipes":"Tarif ara";$("bsBtn").textContent=en?"Search":"Ara";
  const chips=en?["chicken","aubergine","soup","pasta","dessert","vegan","Italy","Japan"]:["tavuk","patlıcan","çorba","makarna","tatlı","vegan","İtalya","Japonya"];
  $("bsChips").innerHTML=chips.map(c=>`<button type="button" data-q="${esc(c)}">${esc(c)}</button>`).join("");
  $("bsChips").querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{$("bsQ").value=b.dataset.q;bsRun(true)});
  bsShow();
}
let bsT=0;
function bsRun(go){
  const v=$("bsQ").value;$("q").value=v;state.q=v;state.country="all";
  try{renderChips()}catch(e){}renderGrid();bsShow();
  if(go&&v.trim()){const n=$("bsRes");if(n)n.scrollIntoView({behavior:"smooth",block:"nearest"})}
}
function bsShow(){
  const box=$("bsRes");if(!box)return;const v=($("bsQ").value||"").trim(),en=LANG==="en";
  if(!v){box.innerHTML="";return}
  const list=filtered(),top=list.slice(0,8);
  box.innerHTML=`<p class="bs-n"><span>${list.length?(en?`${list.length} recipes found`:`${list.length} tarif bulundu`):(en?"No recipe found. Try another word.":"Tarif bulunamadı. Başka bir kelime dene.")}</span>${list.length>top.length?`<button class="link-btn" type="button" id="bsAll">${en?"See all results ↓":"Tüm sonuçları gör ↓"}</button>`:""}</p>`+
    (top.length?`<div class="bs-list">${top.map(r=>{const u=thumbUrl(r);return `<button type="button" class="bs-item" data-k="${esc(r.key)}"><span class="bs-img">${u?`<img src="${esc(typeof cardImg==="function"?cardImg(u):u)}" alt="" loading="lazy" decoding="async">`:esc(r.emoji||"🍽️")}</span><span><b>${esc(L(r,"title"))}</b><small>${esc(CN(r.country))} · ${esc(L(r,"time")||"")}</small></span></button>`}).join("")}</div>`:"");
  box.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>openSheet(b.dataset.k));
  const all=$("bsAll");if(all)all.onclick=()=>{const c=$("count");if(c)scrollTo({top:c.getBoundingClientRect().top+scrollY-140,behavior:"smooth"})};
}
$("bsQ").addEventListener("input",()=>{clearTimeout(bsT);bsT=setTimeout(()=>bsRun(false),220)});
$("bsForm").onsubmit=e=>{e.preventDefault();clearTimeout(bsT);bsRun(true);$("bsQ").blur()};
bsTexts();
$("level").onchange=e=>{state.level=e.target.value;renderGrid()};
$("sort").onchange=e=>{state.sort=e.target.value;renderGrid()};
$("favToggle").onclick=()=>{state.onlyFav=!state.onlyFav;$("favToggle").setAttribute("aria-pressed",state.onlyFav);renderGrid()};
$("closeSheet").onclick=closeSheet;$("scrim").onclick=closeSheet;
$("sheetFav").onclick=()=>toggleFav(state.open);
$("shareBtn").onclick=copyList;
$("closeCook").onclick=closeCook;
$("rate").oninput=e=>{voiceRate=+e.target.value;$("rateVal").textContent=rateWord(voiceRate)+" · "+voiceRate.toFixed(2).replace(/0$/,"")+"×"};
$("rate").onchange=e=>{voiceRate=+e.target.value;store.set("bm-voice-rate",voiceRate);if(!voiceOn){voiceOn=true;store.set("bm-voice",true);updateVoiceBtn()}speak(currentStepText())};
$("voiceSel").onchange=e=>{
  voiceName=e.target.value;store.set("bm-voice-name",voiceName);updatePitchUI();
  const v=allVoices().find(x=>x.name===voiceName);
  if(v&&ASIA.test(v.lang))toast(t("asiaWarn"));else toast(t("voiceSet",v?v.name:t("voiceAuto")));
  if(!voiceOn){voiceOn=true;store.set("bm-voice",true);updateVoiceBtn()}
  speak(currentStepText());
};
$("voiceBtn").onclick=()=>{
  if(!canSpeak){toast(t("noVoice"));return}
  voiceOn=!voiceOn;store.set("bm-voice",voiceOn);updateVoiceBtn();
  if(voiceOn){toast(t("voiceHint"));speak(currentStepText())}else stopSpeak();
};
$("prevStep").onclick=()=>{if(state.step>0){state.step--;renderCook()}};
$("nextStep").onclick=()=>Tarif.ileri();
const SKINS=[["silk","Kömür","Charcoal",1,["#121110","#1B1A18","#E5383B"]],["atlas","Atlas","Atlas",0,["#F1ECDE","#FAF7EE","#B2361B"]],["night","Gece Haritası","Night Chart",1,["#0E1C21","#14262C","#F2885A"]],
["navy","Lacivert","Navy",1,["#0E1726","#16233A","#8FB8FF"]],["forest","Orman","Forest",1,["#0F1F17","#173024","#E6C26B"]],["espresso","Espresso","Espresso",1,["#1E1410","#2B1D17","#E8A86A"]],
["plum","Erik","Plum",1,["#1A1225","#251A35","#F5B3D0"]],["ocean","Okyanus","Ocean",1,["#0A1F24","#11303A","#4FD1C5"]],["crimson","Bordo","Crimson",1,["#170B0D","#241215","#FF4D5E"]],
["graphite","Grafit","Graphite",1,["#1C1E22","#26292E","#F2C14E"]],["galaxy","Galaksi","Galaxy",1,["#0F0D2A","#18153D","#7DD3FC"]],["black","Siyah","Black",1,["#000000","#111111","#FFC98A"]],
["cream","Krem","Cream",0,["#F7F1E6","#FFFBF3","#B5542C"]],["mint","Nane","Mint",0,["#EEF7F3","#FFFFFF","#17725A"]],["rose","Gül","Rose",0,["#FDF0F3","#FFFFFF","#C2305B"]],
["sky","Gökyüzü","Sky",0,["#EEF4FB","#FFFFFF","#2F6FD6"]],["lavender","Lavanta","Lavender",0,["#F4F0FC","#FFFFFF","#7C3AED"]],["cherry","Kiraz","Cherry",0,["#FDF1F1","#FFFFFF","#D62828"]],
["peach","Şeftali","Peach",0,["#FFF4EC","#FFFFFF","#C0510C"]],["lemon","Limon","Lemon",0,["#FDFBEA","#FFFFFF","#7F6200"]]];
function curSkin(){const k=document.documentElement.getAttribute("data-skin");return SKINS.find(x=>x[0]===k)||(isDark()?SKINS[0]:SKINS[0])}
function applySkin(id){const sk=SKINS.find(x=>x[0]===id)||SKINS[0];const h=document.documentElement;h.setAttribute("data-skin",sk[0]);h.setAttribute("data-theme",sk[3]?"dark":"light");store.set("bm-theme2",sk[3]?"dark":"light");store.set("bm-skin",sk[0]);try{const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=sk[4][0]}catch(e){}}
function skinName(sk){return LANG==="en"?sk[2]:sk[1]}
function renderSkins(){
  const cur=curSkin()[0],en=LANG==="en";
  const btn=sk=>`<button type="button" data-skin="${sk[0]}" aria-pressed="${sk[0]===cur}"><span class="skin-sw" style="background:${sk[4][0]}"><i style="background:${sk[4][1]}"></i><em style="background:${sk[4][2]}"></em></span>${esc(skinName(sk))}</button>`;
  $("skinTitle").textContent=en?"🎨 Theme":"🎨 Tema";$("skinClose").setAttribute("aria-label",en?"Close":"Kapat");
  $("skinList").innerHTML=`<div class="skin-h">${en?"Dark":"Koyu"}</div><div class="skin-grid">${SKINS.filter(x=>x[3]).map(btn).join("")}</div><div class="skin-h">${en?"Light":"Açık"}</div><div class="skin-grid">${SKINS.filter(x=>!x[3]).map(btn).join("")}</div>`;
  $("skinList").querySelectorAll("button").forEach(b=>b.onclick=()=>{applySkin(b.dataset.skin);renderSkins();if(typeof msRender==="function"&&!$("msSheet").hidden)msRender()});
}
function toggleSkins(open){const p=$("skinPop");if(open===undefined)open=p.hidden;if(open){renderSkins();if(!$("aiVSet").hidden&&typeof vsToggle==="function")vsToggle(false)}p.hidden=!open;$("themeBtn").setAttribute("aria-expanded",open)}
$("themeBtn").onclick=e=>{e.stopPropagation();toggleSkins()};
$("skinClose").onclick=()=>toggleSkins(false);
document.addEventListener("click",e=>{const p=$("skinPop");if(p.hidden||!e.target.isConnected)return;if(!p.contains(e.target)&&!e.target.closest("#themeBtn,#msTheme"))toggleSkins(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("skinPop").hidden)toggleSkins(false)});

document.addEventListener("keydown",e=>{
  if($("gate").classList.contains("open"))return;
  if(!$("micHelp").hidden){if(e.key==="Escape")closeMicHelp();return}
  if(!$("pm").hidden){if(e.key==="Escape")closeProfile();return}
  if(!$("msSheet").hidden){if(e.key==="Escape")closeMs();return}
  if(!$("aiPanel").hidden&&e.key==="Escape"&&document.activeElement&&$("aiPanel").contains(document.activeElement)){closeAi();return}
  if($("cook").classList.contains("open")){
    if(e.key==="Escape")closeCook();
    else if(e.key==="ArrowRight")$("nextStep").click();
    else if(e.key==="ArrowLeft")$("prevStep").click();
    return;
  }
  if(state.open&&e.key==="Escape")closeSheet();
  else if(e.key==="/"&&document.activeElement!==$("q")&&!state.open){e.preventDefault();$("q").focus()}
});
function refresh(){renderGrid();renderLegends();renderPantry();if(state.open)renderSheet();if($("cook").classList.contains("open"))renderCook()}
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",refresh)}catch(e){}
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
document.documentElement.setAttribute("data-theme",store.get("bm-theme2","dark"));(function(){if(!store.get("bm-silk1",0)){store.set("bm-silk1",1);applySkin("silk")}else applySkin(store.get("bm-skin","silk"))})();

applyStatic();renderHero();renderChips();renderLegends();renderPantry();renderGrid();updateFavBadge();updateUserBtn();
window.DM_HAZIR=true;
/* büyük tarif dizini, sayfa kullanılabilir olduktan sonra iner */
requestAnimationFrame(()=>setTimeout(()=>{const x=document.createElement("script");x.src="veri/dizin.js";x.onerror=()=>setTimeout(()=>{x.remove();const y=document.createElement("script");y.src="veri/dizin.js?2";document.body.appendChild(y)},4000);document.body.appendChild(x)},0));
/* /?tarif=<anahtar> : arama motorlarından ve tarif sayfalarından gelen bağlantı doğrudan tarifi açar */
const DEEP_KEY=(()=>{try{return new URLSearchParams(location.search).get("tarif")}catch(e){return null}})();
if(DEEP_KEY){let ac=()=>{if(!RECIPES.some(r=>r.key===DEEP_KEY))return;removeEventListener("dm-tarifler",ac);setTimeout(()=>{try{openSheet(DEEP_KEY)}catch(e){}},200);ac=()=>{}};
  addEventListener("dm-tarifler",()=>ac());addEventListener("load",()=>ac())}
/* Açılışta giriş ekranı gösterilmez; herkes siteye misafir olarak girer. Giriş: Profil → Giriş yap */
(()=>{if(!PROFILE){try{sessionStorage.setItem("bm-guest","1")}catch(e){}}})();


/* ---------- Yemek çarkı (1. ülke, 2. yemek) ---------- */
const WH={rot:0,spinning:false,stage:"country",country:null,items:[],f:{fast:false,easy:false,veg:false}};
const whT=k=>({tr:{title:"🎡 Yemek çarkı",spin:"ÇEVİR",fast:"⏱️ 30 dk ve altı",easy:"👌 Kolay",veg:"🌱 Vejetaryen",
  cta:"Kararsız mısın? Yemek çarkını çevir",open:"Tarifi aç",again:"🔄 Tekrar çevir",pick:"Bugün bunu pişir!",
  s1:"1. Ülke",s2:"2. Yemek",hintC:n=>`Önce ülkeyi seçelim: çarkta ${n} ülke var.`,hintD:(c,n)=>`${c} mutfağından ${n} yemek çarkta. Şimdi yemeği çevir!`,
  gotC:c=>`${c} çıktı!`,toDish:"Yemek çarkına geç →",reC:"🔄 Ülkeyi tekrar çevir",back:"← Ülkeyi değiştir",
  dishes:n=>`${n} yemek`,only:"Bu ülkede filtrelere uyan tek yemek bu:",none:"Bu filtrelere uyan yemek yok; birini kaldır.",close:"Kapat",btn:"Yemek çarkını aç"},
 en:{title:"🎡 Food wheel",spin:"SPIN",fast:"⏱️ 30 min or less",easy:"👌 Easy",veg:"🌱 Vegetarian",
  cta:"Can't decide? Spin the food wheel",open:"Open recipe",again:"🔄 Spin again",pick:"Cook this today!",
  s1:"1. Cuisine",s2:"2. Dish",hintC:n=>`First, the cuisine: ${n} cuisines on the wheel.`,hintD:(c,n)=>`${n} ${c} dishes on the wheel. Now spin for the dish!`,
  gotC:c=>`It's ${c}!`,toDish:"Go to the dish wheel →",reC:"🔄 Spin country again",back:"← Change country",
  dishes:n=>`${n} dishes`,only:"This is the only dish here that matches your filters:",none:"No dishes match these filters; remove one.",close:"Close",btn:"Open the food wheel"}})[LANG==="en"?"en":"tr"][k];
const whOk=r=>{const f=WH.f;return (!f.fast||(r.mins||999)<=30)&&(!f.easy||r.level==="Kolay")&&(!f.veg||(r.diet&&r.diet.d.includes("veg")))};
const whDishes=c=>RECIPES.filter(r=>r.country.id===c.id&&whOk(r)&&(!window.dietOk||dietOk(r)));
function whDraw(items){
  const n=items.length,svg=$("whWheel");
  const a=360/n,R=160,rad=d=>(d-90)*Math.PI/180,pt=(d,r)=>`${(Math.cos(rad(d))*r).toFixed(2)},${(Math.sin(rad(d))*r).toFixed(2)}`;
  const fs=n>9?10.5:n>6?11.5:13,mx=n>9?8:n>6?9:11;
  svg.innerHTML=`<circle r="${R+8}" fill="var(--ink)"/>`+items.map((it,i)=>{
    const s0=i*a,s1=(i+1)*a,mid=s0+a/2,big=a>180?1:0;
    const path=`<path d="M0,0 L${pt(s0,R)} A${R},${R} 0 ${big} 1 ${pt(s1,R)} Z" fill="${it.color}" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/>`;
    let name=it.label;if(name.length>mx)name=name.slice(0,mx-1).trim()+"…";
    const pr=n>12?Math.max(5,Math.min(19,(2*Math.PI*(R-30)/n)*0.36)):n>9?21:n>6?25:30,cy=-R+pr+(n>12?6:9),cid="whc"+i;
    const fw=pr*2.3,fh=fw*2/3;
    const pic=it.flagImg?`<g transform="rotate(${-mid} 0 ${cy})"><rect x="${-fw/2-2}" y="${cy-fh/2-2}" width="${fw+4}" height="${fh+4}" rx="4" fill="#fff"/><image href="${it.flagImg}" x="${-fw/2}" y="${cy-fh/2}" width="${fw}" height="${fh}" preserveAspectRatio="none"/></g>`:it.img?`<clipPath id="${cid}"><circle cx="0" cy="${cy}" r="${pr}"/></clipPath><circle cx="0" cy="${cy}" r="${pr+2.5}" fill="#fff"/><image href="${it.img}" x="${-pr}" y="${cy-pr}" width="${pr*2}" height="${pr*2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${cid})" transform="rotate(${-mid} 0 ${cy})"/>`
      :`<circle cx="0" cy="${cy}" r="${pr+2.5}" fill="rgba(255,255,255,.92)"/><text x="0" y="${cy}" text-anchor="middle" dominant-baseline="central" font-size="${pr*1.15}" style="stroke:none" transform="rotate(${-mid} 0 ${cy})">${it.emoji}</text>`;
    const label=n>16?"":`<text transform="translate(0,${cy+pr+10}) rotate(90)" font-size="${fs}" dominant-baseline="middle">${esc(name)}</text>`;
    return path+`<g transform="rotate(${mid})"><title>${esc(it.label)}</title>${pic}${label}</g>`;
  }).join("")+`<circle r="10" fill="var(--surface)"/>`+Array.from({length:n>40?0:n},(_,i)=>`<circle cx="${(Math.cos(rad(i*a))*(R+4)).toFixed(1)}" cy="${(Math.sin(rad(i*a))*(R+4)).toFixed(1)}" r="3" fill="#FFE7A8"/>`).join("");
}
function whResetRot(){const w=$("whWheel");w.style.transition="none";WH.rot=0;w.style.transform="rotate(0deg)";void w.offsetWidth;w.style.transition=""}
function whSteps(){
  const st=$("whSteps");if(!st)return;const c=WH.country;
  st.innerHTML=`<span class="${WH.stage==="country"?"on":"done"}">${esc(whT("s1"))}${c&&WH.stage==="dish"?` · ${FL(c)} ${esc(CN(c))}`:""}</span><i></i><span class="${WH.stage==="dish"?"on":""}">${esc(whT("s2"))}</span>`+
    (WH.stage==="dish"?`<button type="button" class="wh-back" id="whBack">${esc(whT("back"))}</button>`:"");
  const b=$("whBack");if(b)b.onclick=()=>{if(!WH.spinning)whCountryStage()};
}
function whCountryStage(){
  WH.stage="country";WH.country=null;whResetRot();$("whResult").hidden=true;
  let cs=DATA.filter(c=>whDishes(c).length);
  WH.items=cs.map(c=>({ref:c,label:CN(c),color:c.color,emoji:c.flag,flagImg:FLAGS[c.id]||c.flagUrl||""}));
  whSteps();
  if(!cs.length){$("whWheel").innerHTML=`<circle r="160" fill="var(--surface-2)"/>`;$("whSpin").disabled=true;$("whMsg").textContent=whT("none");return}
  whDraw(WH.items);$("whSpin").disabled=cs.length<2;$("whMsg").textContent=whT("hintC")(cs.length);
  if(cs.length===1)whShowCountry(cs[0]);
}
function whDishStage(c){
  WH.stage="dish";WH.country=c;whResetRot();$("whResult").hidden=true;
  let ds=whDishes(c).slice();const mixH=(h,t,w)=>{const p=x=>parseInt(h.slice(x,x+2),16),q=x=>parseInt(t.slice(x,x+2),16);return "#"+[1,3,5].map(i=>Math.round(p(i)*(1-w)+q(i)*w).toString(16).padStart(2,"0")).join("")};
  const shades=[c.color,mixH(c.color,"#000000",.32),mixH(c.color,"#ffffff",.22)];
  if(ds.length>12){for(let i=ds.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[ds[i],ds[j]]=[ds[j],ds[i]]}ds.length=12}
  WH.items=ds.map((r,i)=>({ref:r,label:L(r,"title"),color:shades[ds.length%3===1&&i===ds.length-1&&i>0?1:i%(ds.length===2?2:3)],img:thumbUrl(r),emoji:r.emoji||"🍽️"}));
  whSteps();
  if(ds.length===1){whDraw(WH.items.concat(WH.items));$("whSpin").disabled=true;$("whMsg").textContent=whT("only");whShowDish(ds[0]);return}
  whDraw(WH.items);$("whSpin").disabled=false;$("whMsg").textContent=whT("hintD")(CN(c),ds.length);
}
function whFilters(){
  const f=WH.f,b=k=>`<button type="button" data-f="${k}" aria-pressed="${f[k]}">${esc(whT(k))}</button>`;
  $("whFilters").innerHTML=b("fast")+b("easy")+b("veg");
  $("whFilters").querySelectorAll("button").forEach(x=>x.onclick=()=>{if(WH.spinning)return;f[x.dataset.f]=!f[x.dataset.f];x.setAttribute("aria-pressed",f[x.dataset.f]);
    if(WH.stage==="dish"&&WH.country&&whDishes(WH.country).length)whDishStage(WH.country);else whCountryStage()});
}
function whStatic(){$("whTitle").textContent=whT("title");$("whSpin").textContent=whT("spin");$("whClose").setAttribute("aria-label",whT("close"));$("wheelBtn").title=whT("btn");$("wheelBtn").setAttribute("aria-label",whT("btn"))}
function openWheel(){whStatic();whFilters();whCountryStage();$("whScrim").hidden=false;$("whModal").hidden=false;document.body.style.overflow="hidden";setTimeout(()=>$("whSpin").focus(),50)}
function closeWheel(){$("whScrim").hidden=true;$("whModal").hidden=true;document.body.style.overflow=""}
function whSpin(){
  if(WH.spinning||WH.items.length<2)return;
  const n=WH.items.length,a=360/n,idx=Math.random()*n|0,jit=(Math.random()-.5)*a*.6;
  const target=WH.rot-(((WH.rot%360)+360)%360)+360*6+(360-(idx*a+a/2))+jit;
  WH.rot=target;WH.spinning=true;$("whSpin").disabled=true;$("whResult").hidden=true;$("whMsg").textContent="…";
  $("whModal").querySelectorAll(".wh-filters button,.wh-back").forEach(x=>x.disabled=true);
  const w=$("whWheel");w.style.transform=`rotate(${target}deg)`;
  const done=()=>{if(!WH.spinning)return;WH.spinning=false;$("whSpin").disabled=false;$("whModal").querySelectorAll(".wh-filters button,.wh-back").forEach(x=>x.disabled=false);
    const it=WH.items[idx].ref;WH.stage==="country"?whShowCountry(it):whShowDish(it)};
  w.addEventListener("transitionend",done,{once:true});setTimeout(done,matchMedia("(prefers-reduced-motion: reduce)").matches?80:5600);
}
function whShowCountry(c){
  const n=whDishes(c).length;$("whMsg").textContent=whT("gotC")(CN(c));
  const box=$("whResult");
  box.innerHTML=`<div class="wh-rimg wh-flag">${FL(c,"big")}</div><div><small>${esc(whT("s1"))}</small><h3>${esc(CN(c))}</h3><p class="wh-sub">${esc(whT("dishes")(n))}</p><div class="wh-ract"><button type="button" class="go" id="whGo">${esc(whT("toDish"))}</button>${WH.items.length>1?`<button type="button" id="whAgain">${esc(whT("reC"))}</button>`:""}</div></div>`;
  box.hidden=false;$("whGo").onclick=()=>whDishStage(c);const ag=$("whAgain");if(ag)ag.onclick=()=>whSpin();
  if(typeof chefSay==="function"&&typeof voiceOn!=="undefined"&&voiceOn)chefSay(whT("gotC")(CN(c)));
}
function whShowDish(r){
  if(WH.items.length>1)$("whMsg").textContent=whT("pick");
  const box=$("whResult");
  box.innerHTML=`<div class="wh-rimg">${artHTML(r)}</div><div><small>${FL(r.country)} ${esc(CN(r.country))}</small><h3>${esc(L(r,"title"))}</h3><div class="meta"><span>${ICON_CLOCK}${esc(L(r,"time"))}</span><span>${ICON_BAR}${esc(LV(r.level))}</span>${r.kcal?`<span>🔥 ${r.kcal} kcal</span>`:""}</div><div class="wh-ract"><button type="button" class="go" id="whGo">${esc(whT("open"))}</button>${WH.items.length>1?`<button type="button" id="whAgain">${esc(whT("again"))}</button>`:""}</div></div>`;
  box.hidden=false;
  $("whGo").onclick=()=>{closeWheel();openSheet(r.key)};const ag=$("whAgain");if(ag)ag.onclick=()=>whSpin();
  if(typeof chefSay==="function"&&typeof voiceOn!=="undefined"&&voiceOn)chefSay((LANG==="en"?"Today: ":"Bugün: ")+L(r,"title"));
}
$("wheelBtn").onclick=openWheel;$("whClose").onclick=closeWheel;$("whScrim").onclick=()=>{if(!WH.spinning)closeWheel()};
$("whSpin").onclick=whSpin;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("whModal").hidden&&!WH.spinning)closeWheel()});
whStatic();


/* ---------- Arama önerileri ---------- */
const QS={items:[],idx:-1};
function qHi(text,q){const n=norm(text),i=n.indexOf(q);if(!q||i<0)return esc(text);return esc(text.slice(0,i))+"<mark>"+esc(text.slice(i,i+q.length))+"</mark>"+esc(text.slice(i+q.length))}
function qSuggest(){
  const raw=$("q").value.trim(),q=norm(raw),box=$("qSug"),en=LANG==="en";
  if(!q){qClose();return}
  const res=[];
  RECIPES.forEach(r=>{
    const title=L(r,"title"),nt=norm(title);let score=0,why="";
    if(nt.startsWith(q))score=100;else if(nt.split(/\s+/).some(w=>w.startsWith(q)))score=80;else if(nt.includes(q))score=60;
    else if(norm(r.title).includes(q))score=55;
    if(!score){const ing=L(r,"ing").find(x=>norm(x).includes(q));if(ing){score=40;why=(en?"Ingredient: ":"Malzeme: ")+ing}}
    if(!score&&norm(CN(r.country)).includes(q)){score=30;why=CN(r.country)}
    if(!score&&norm(L(r,"desc")).includes(q)){score=20;why=L(r,"desc")}
    if(!score&&q.length>2&&araUygun(r,q)){score=10+araPuan(r,q)/10}
    if(score)res.push({r,score,why});
  });
  res.sort((a,b)=>b.score-a.score||L(a.r,"title").localeCompare(L(b.r,"title"),LANG));
  const cs=DATA.filter(c=>norm(CN(c)).includes(q)||norm(c.name).includes(q));
  QS.items=[];let h="";
  if(cs.length){h+=`<div class="q-h">${en?"Countries":"Ülkeler"}</div>`;cs.slice(0,3).forEach(c=>{const n=RECIPES.filter(r=>r.country.id===c.id).length;QS.items.push({type:"c",c});
    h+=`<button type="button" class="q-it" role="option" data-i="${QS.items.length-1}"><span class="q-img">${FL(c)}</span><span class="q-t"><b>${qHi(CN(c),q)}</b><small>${en?`${n} recipes`:`${n} tarif`}</small></span><span class="q-go">${en?"Filter":"Filtrele"} →</span></button>`})}
  if(res.length){h+=`<div class="q-h">${en?"Recipes":"Tarifler"}</div>`;res.slice(0,7).forEach(({r,why})=>{QS.items.push({type:"r",r});
    h+=`<button type="button" class="q-it" role="option" data-i="${QS.items.length-1}"><span class="q-img">${artHTML(r)}</span><span class="q-t"><b>${qHi(L(r,"title"),q)}</b><small>${why?qHi(why,q):`${FL(r.country)} ${esc(CN(r.country))} · ${esc(L(r,"time"))}`}</small></span></button>`})}
  if(!cs.length&&!res.length)h=`<div class="q-none">${en?`No results for “${esc(raw)}”. Try another dish or ingredient.`:`“${esc(raw)}” için sonuç yok. Başka bir yemek ya da malzeme dene.`}</div>`;
  else if(res.length>1){QS.items.push({type:"all"});h+=`<button type="button" class="q-all" role="option" data-i="${QS.items.length-1}">${en?`Show all ${res.length} results ↓`:`${res.length} sonucun hepsini göster ↓`}</button>`}
  box.innerHTML=h;box.hidden=false;$("q").setAttribute("aria-expanded","true");QS.idx=-1;
  box.querySelectorAll("[data-i]").forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>qPick(+b.dataset.i)});
}
function qMark(){$("qSug").querySelectorAll("[data-i]").forEach(b=>{const on=+b.dataset.i===QS.idx;b.setAttribute("aria-selected",on);if(on)b.scrollIntoView({block:"nearest"})})}
function qClose(){const b=$("qSug");b.hidden=true;b.innerHTML="";$("q").setAttribute("aria-expanded","false");QS.items=[];QS.idx=-1}
function qPick(i){
  const it=QS.items[i];if(!it)return;
  if(it.type==="r"){qClose();$("q").blur();openSheet(it.r.key)}
  else if(it.type==="c"){$("q").value="";state.q="";qClose();renderGrid();const ch=document.querySelector(`.chip[data-id="${it.c.id}"]`);if(ch)ch.click();$("count").scrollIntoView({behavior:"smooth",block:"start"})}
  else{qClose();$("q").blur();$("count").scrollIntoView({behavior:"smooth",block:"start"})}
}
$("q").addEventListener("input",qSuggest);
$("q").addEventListener("focus",()=>{if($("q").value.trim())qSuggest()});
$("q").addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement!==$("q"))qClose()},120));
$("q").addEventListener("keydown",e=>{
  const n=QS.items.length;if($("qSug").hidden)return;
  if(e.key==="ArrowDown"){e.preventDefault();QS.idx=(QS.idx+1)%n;qMark()}
  else if(e.key==="ArrowUp"){e.preventDefault();QS.idx=(QS.idx-1+n)%n;qMark()}
  else if(e.key==="Enter"){e.preventDefault();qPick(QS.idx>=0?QS.idx:QS.items.findIndex(x=>x.type==="r")>=0&&QS.items.filter(x=>x.type==="r").length===1?QS.items.findIndex(x=>x.type==="r"):QS.items.length-1)}
  else if(e.key==="Escape"){e.stopPropagation();qClose()}
});



/* ---------- Wikibooks paneli ---------- */
const mdT=k=>({tr:{title:"📖 Wikibooks tarifleri",desc:"Wikibooks Cookbook’taki dünya mutfaklarından tarifler yukarıdaki listeye senin tariflerin gibi eklenir: ülke filtresinde, aramada, favorilerde, “Elimde ne var?” bölümünde, pişirme modunda ve dünya küresinde görünür. Adları, malzemeleri ve ölçüleri Türkçedir.",
  show:"📋 Sadece Wikibooks tariflerini göster",showAll:"↩ Tüm tarifleri göster",
  status:(n,c)=>`${n} Wikibooks tarifi, ${c} mutfaktan, bu sayfanın içinde; internet olmadan da listelenir (fotoğraflar için internet gerekir).`,
  note:"Tarif metinleri Wikibooks yazarlarına aittir ve CC BY-SA 4.0 lisansıyla paylaşılır; her tarifin “Hikâyesi” sekmesinde kaynak bağlantısı ve fotoğraf bilgisi bulunur."},
 en:{title:"📖 Wikibooks recipes",desc:"Recipes from world cuisines in the Wikibooks Cookbook are added to the list above just like your own: in the country filter, search, favourites, “What’s in my kitchen?”, cooking mode and the world globe.",
  show:"📋 Show only Wikibooks recipes",showAll:"↩ Show all recipes",
  status:(n,c)=>`${n} Wikibooks recipes from ${c} cuisines are embedded in this page and listed even offline (photos need internet).`,
  note:"Recipe texts belong to the Wikibooks authors and are shared under CC BY-SA 4.0; each recipe’s “Story” tab links to its source and photo credit."}})[LANG==="en"?"en":"tr"][k];
function mdbStatic(){
  const n=MDB_INFO.count,cn=new Set(RECIPES.filter(r=>r.src==="wb").map(r=>r.country.id)).size;
  $("mdbTitle").textContent=mdT("title");$("mdbDesc").textContent=mdT("desc");$("mdbShow").textContent=state.srcOnly?mdT("showAll"):mdT("show");
  $("mdbNote").textContent=mdT("note");$("mdbStatus").textContent=n?mdT("status")(n,cn):"";$("mdbShow").hidden=!n;
}
$("mdbShow").onclick=()=>{state.srcOnly=!state.srcOnly;mdbStatic();renderGrid();$("count").scrollIntoView({behavior:"smooth",block:"start"})};
mdbStatic();addEventListener("dm-tarifler",()=>{try{mdbStatic()}catch(e){}});

/* Formlar: önizleme/sandbox ortamlarında form "submit" engellenebiliyor; butonları ve Enter tuşunu doğrudan bağla */
(function(){
  const fake=f=>({preventDefault(){},stopPropagation(){},target:f,currentTarget:f});
  document.querySelectorAll("form").forEach(f=>{
    const run=()=>{if(typeof f.onsubmit==="function")f.onsubmit(fake(f))};
    f.querySelectorAll('button[type="submit"]').forEach(b=>{b.type="button";b.addEventListener("click",run)});
    f.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&e.target.tagName==="INPUT"&&e.target.type!=="checkbox"){e.preventDefault();run()}});
  });
})();
