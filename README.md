# Dünya Mutfağı (World Kitchen) – PHP sürümü

**Mustafa Çakmak – 254309252**

Dünya mutfaklarından tarifleri, hikâyeleriyle birlikte sunan bir tarif sitesi. Sitede **115 mutfaktan 2.036 tarif** var: 92 el yazımı tarif ve [Wikibooks Cookbook](https://en.wikibooks.org/wiki/Cookbook)'tan alınan yaklaşık 1.900 tarif. Site PHP ile sunulur, arayüzü İngilizcedir (World Kitchen).

![Ana sayfa](docs/ekran-goruntuleri/ana-sayfa.png)

## Projenin amacı
Evde elindeki malzemeyle ne pişireceğini bilmeyen ya da farklı ülkelerin mutfaklarını keşfetmek isteyen kişiye, tarifi tek ekranda adım adım pişirebileceği bir kaynak sunmak. Her tarifte malzemeler, yapılış, tarifin hikâyesi, nerede yenir bilgisi, diyet ve alerji bilgisi bulunur.


## 1 Ocak 2027 güncellemesi (ana siteden aktarıldı)
Ana sitenin 29 Aralık 2026 sürümündeki (dm-v77) bütün özellikler PHP sürümüne aktarıldı: 3B dünya küresi, Tezgâh, yeni tarif sayfası ve pişirme modu, akıllı alışveriş listesi, Türkçeleştirilen Wikibooks tarifleri, 60 yeni Türk tarifi, üye yorumları ve tarifleri, gelişmiş Şef, temalar, KVKK sayfaları ve tarif sayfaları (`tarif.php`).

Aktarım `tools/aktar.py` ile yapılır; ana site değişince yeniden çalıştırmak yeterlidir:
```bash
python3 tools/aktar.py ../Mustafa-Cakmak-254309252
```

## Özellikler
- **3B dünya küresi:** Küreyi çevir, bir ülkeye dokun, yemekleri açılsın; süre, zorluk ve vejetaryen filtresi
- **Tarif kataloğu:** 115 mutfak; ülkeye ve zorluğa göre filtreleme, diyet ve alerji filtresi, favoriler, arama
- **Tarif sayfası:** Malzemeler, yapılış, hikâye, "Nerede yenir?", diyet ve alerji, yorumlar
- **Pişirme modu:** Adım adım ekran, zamanlayıcı, sesli okuma ve sesli komut
- **Elimde ne var?:** Seçilen malzemeler tencereye düşer, yapılabilecek yemekler listelenir
- **Şef:** Soru-cevap ve sesli sohbet asistanı
- **Mutfak araçları:** Alışveriş listesi, haftalık menü, zamanlayıcılar, ölçü dönüştürücü, mutfak pasaportu, mutfak testi
- **Üyelik:** Kullanıcı adı, e-posta ya da Google ile giriş; yorum, puan ve tarif gönderme
- **Tariflerim:** Kişisel tarif kayıtları (PHP, PDO, MySQL)
- **Kişiselleştirme:** Açık ve koyu temalar, Türkçe ve İngilizce, yazı boyutu; telefona uyumlu, çevrimdışı çalışır

| Tarif listesi | Tarif sayfası |
|---|---|
| ![Tarifler](docs/ekran-goruntuleri/tarifler.png) | ![Tarif sayfası](docs/ekran-goruntuleri/tarif-detay.png) |

| Elimde ne var? | Mobil görünüm |
|---|---|
| ![Elimde ne var?](docs/ekran-goruntuleri/elimde-ne-var.png) | <img src="docs/ekran-goruntuleri/mobil.png" width="260" alt="Mobil görünüm"> |

## Kullanılan teknolojiler
- **PHP 7.4+** – sayfa iskeleti, ayarlar, tarif sayfaları (`tarif.php`), Tariflerim bölümü
- **HTML, CSS, JavaScript** (kütüphanesiz)
- **Supabase Auth** – e-posta ve Google ile giriş
- **Wikibooks Cookbook** (CC BY-SA 4.0) ve **Wikimedia Commons** – tarifler ve fotoğraflar

## Kurulum ve çalıştırma
PHP dosyaları çift tıklayarak açılmaz, bir sunucu üzerinden çalışır.

### XAMPP ile (Windows)
1. Bu klasörü `C:\xampp\htdocs\dunya-mutfagi` olarak kopyalayın.
2. XAMPP Control Panel'den **Apache**'yi başlatın.
3. Tarayıcıda `http://localhost/dunya-mutfagi/` adresini açın.

### PHP yerleşik sunucusuyla
```bash
php -S localhost:8000
```
Sonra `http://localhost:8000` adresini açın.

> Yazı tipleri ve tarif fotoğrafları internetten yüklendiği için sunum yapılan bilgisayarın internete bağlı olması gerekir.

## MySQL görevi: haftalık sürümler ve son sürüm
Vize sonrası görevin beş haftası, her biri ayrı çalışan ve ayrı gösterilebilen klasör olarak durur. Her klasörün kendi `kurulum.sql`, `README.md` ve `TESTLER.md` dosyası vardır:

| Hafta | Klasör | İçerik | Veritabanı |
|---|---|---|---|
| 1 | [hafta-1](hafta-1/) | Veritabanı, `tarifler` tablosu, `kurulum.sql`, PDO deneme sayfası | `dunya_mutfagi_hafta1` |
| 2 | [hafta-2](hafta-2/) | PDO ile listeleme, kayıt ekleme, doğrulama | `dunya_mutfagi_hafta2` |
| 3 | [hafta-3](hafta-3/) | Güncelleme ve silme (POST) | `dunya_mutfagi_hafta3` |
| 4 | [hafta-4](hafta-4/) | Arama, filtre, sıralama | `dunya_mutfagi_hafta4` |
| 5 | [hafta-5](hafta-5/) | Kullanıcı girişi, oturum, kayıt sahipliği | `dunya_mutfagi_hafta5` |
| Son | [tariflerim](tariflerim/) | Hafta 5'in kodu ana siteye **"Tariflerim"** bölümü olarak eklendi (**son sürüm**) | `dunya_mutfagi` |

### Son sürüm: sitede "Tariflerim" bölümü
Ana sitenin üst çubuğundaki **Tariflerim** düğmesi (ya da `tariflerim/liste.php` adresi) **Tariflerim** bölümünü açar. Bölüm sitenin teması ve yazı tipiyle çalışır; kullanıcı kendi tariflerini MySQL'e ekler, düzenler, siler, arar ve filtreler. Her kullanıcı yalnızca kendi tariflerini görür. Tarif kataloğu, çark ve Şef gibi mevcut özellikler değişmedi. Tariflerim, sitedeki Supabase girişinden ayrı, kendi PHP oturumlu hesabıyla çalışır (hesaplar `kullanicilar` tablosundadır). Yeni hesap `tariflerim/kayit.php` sayfasından açılır (kullanıcı adı 3–30 karakter, parola en az 8 karakter; parola `password_hash()` ile saklanır).

**Kurulum (XAMPP)**
1. Repoyu `C:\xampp\htdocs\dunya-mutfagi` klasörüne koyun.
2. XAMPP Control Panel'den **Apache** ve **MySQL**'i başlatın.
3. `http://localhost/phpmyadmin` > **SQL** sekmesine bu klasördeki `kurulum.sql` (= `tariflerim/kurulum.sql`) içeriğini yapıştırıp **Git**'e basın. `dunya_mutfagi` veritabanı, `kullanicilar` ve `tarifler` tabloları, iki test hesabı ve beş örnek tarif oluşur.
4. `http://localhost/dunya-mutfagi/tariflerim/giris.php` adresini açın.

**Bağlantı ayarları** (`tariflerim/config.php`): sunucu `127.0.0.1`, veritabanı `dunya_mutfagi`, kullanıcı `root`, parola boş (XAMPP varsayılanı). Bağlantı yalnızca `tariflerim/db.php` içindeki `db()` işleviyle (PDO) kurulur.

**Test hesapları** (yalnızca bu projede kullanılır, gerçek bir hesap değildir):

| Kullanıcı adı | Parola | Kayıtları |
|---|---|---|
| `test1` | `Test1234!` | Ayran, Baklava, Baked Ziti |
| `test2` | `Test5678!` | Onigiri, Chunky Guacamole |

Veritabanında parolalar açık yazılmaz; `password_hash()` ile üretilmiş özetler vardır.

Test adımları ve sonuçları: [TESTLER.md](TESTLER.md).

## Proje yapısı
```
index.php            Sayfa iskeleti: parçaları, ayarları ve betikleri birleştirir
config.php           Ayarlar (SITE_URL, Supabase, analytics) ve yardımcı işlevler
kurulum.sql          Son sürümün (tariflerim) veritabanı, tabloları, test hesapları ve örnek kayıtları
tariflerim/          Sitenin MySQL'li "Tariflerim" bölümü (son sürüm)
hafta-1 … hafta-5    Haftalık sürümler (her biri ayrı çalışır; kendi kurulum.sql, README.md, TESTLER.md)
TESTLER.md           Test adımları ve sonuçları
tarif.php            Tarif sayfaları: tüm tarifler listesi ve ?ad=... ile tek tarif
kvkk.php, acik-riza.php, gizlilik.php, kosullar.php   Yasal sayfalar
partials/            <head>, sayfa gövdesi ve logo
assets/              Ana sitenin stilleri ve betikleri (aktar.py üretir)
js/                  Sonradan eklenen bölümler: küre, Tezgâh, menü, alışveriş listesi, yorumlar
veri/                Tarif dizini, yapılış adımları, küre verisi, Şef'in bilgi tabanı
data/                tarif.php'nin okuduğu veriler (JSON, dışarıya kapalı)
foto/, tezgah/, bayrak/, icons/   Görseller
tools/aktar.py       Ana sitenin güncel sürümünü PHP sürümüne aktarır
docs/                Ekran görüntüleri ve tanıtım videoları
```

## Ayarlar
`config.php` içindeki değerler ortam değişkenleriyle değiştirilebilir:

| Değişken | Anlamı | Varsayılan |
|---|---|---|
| `SITE_URL` | Sitenin adresi (paylaşım etiketleri için) | `https://dunya-mutfagi.vercel.app` |
| `SUPA_URL`, `SUPA_KEY` | Supabase projesi ve herkese açık "anon" anahtarı | proje değerleri |
| `SUPA_GOOGLE` | Google ile giriş düğmesi | `true` |
| `VERCEL_ANALYTICS` | Vercel Web Analytics (yalnızca Vercel'de çalışır) | `false` |

Google ile girişin çalışması için Supabase'de izin verilen adreslere sitenin adresi (ör. `http://localhost`) eklenmelidir.

## Tanıtım videosu
Siteyi ve Tariflerim bölümünü tanıtan 1 dakikalık video: [docs/tanitim-1-dakika.mp4](docs/tanitim-1-dakika.mp4) (Drive klasöründe de vardır).
Önceki, daha uzun video: [docs/tanitim-videosu.mp4](docs/tanitim-videosu.mp4).

## Yedek
Son sürümün ZIP paketi ve tanıtım videosu (Google Drive): [254309252_MustafaCakmak_PHP_Proje](https://drive.google.com/drive/folders/1nUrcfA6XQTv1II3nV6swGywZ_tEzSV02?usp=sharing)

## Diğer sürüm
Sitenin tek dosyalık HTML sürümü ve dönem projesi raporları: [Mustafa-Cakmak-254309252](https://github.com/Mstf12344/Mustafa-Cakmak-254309252). Yayındaki HTML sürümü: https://dunya-mutfagi.vercel.app

## Lisans ve kaynaklar
Wikibooks tarif metinleri [Wikibooks Cookbook](https://en.wikibooks.org/wiki/Cookbook) yazarlarına aittir ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) lisansıyla paylaşılır; her tarifin "Story" sekmesinde kaynak sayfası bağlantısı verilir. Fotoğraflar Wikimedia Commons'tandır, her birinin yazarı ve lisansı tarifin yanında gösterilir. Sitenin kodu ve kendi 32 tarifi bu lisansın dışındadır.
