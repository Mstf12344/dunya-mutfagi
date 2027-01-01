#!/usr/bin/env python3
"""Ana sitenin (tek HTML) güncel sürümünü bu PHP sürümüne aktarır.

Kullanım:  python3 tools/aktar.py <Mustafa-Cakmak-254309252 deposunun klasörü>

- index.html   -> partials/head.php, partials/body.php, assets/css/*.css, assets/js/*.js
- js/ veri/ tezgah/ bayrak/ foto/ icons/  -> aynı klasörler (yollar göreli yapılır)
- tarif/*.html -> data/tarif/NN.json + data/tarif-dizin.json (tarif.php bu verilerle sayfayı üretir)
- kvkk, acik-riza, gizlilik, kosullar -> .php
tariflerim/ (MySQL bölümü) ve hafta-N/ klasörlerine dokunmaz.
"""
import html, json, os, re, shutil, sys, zlib

K = os.path.abspath(sys.argv[1]); H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
oku = lambda p: open(os.path.join(K, p), encoding='utf8').read()
def yaz(p, s):
    p = os.path.join(H, p); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf8', newline='\n').write(s)
def degis(s, a, b, n=1):
    """Tam n kez geçen metni değiştirir; ana site değiştiyse sessizce atlamak yerine hata verir."""
    if s.count(a) != n: sys.exit(f'beklenen {n}, bulunan {s.count(a)}: {a[:90]!r}')
    return s.replace(a, b)

KLASOR = 'js|veri|foto|tezgah|icons|bayrak'
def yollar(s):
    """/js/x gibi kök yolları göreli yapar: site http://localhost/dunya-mutfagi/ altında da çalışsın."""
    s = re.sub(r'''(["'`(])/(%s)/''' % KLASOR, r'\1\2/', s)
    s = re.sub(r'''(["'`])/(kvkk|acik-riza|gizlilik|kosullar)\.html''', r'\1\2.php', s)
    s = re.sub(r'''(["'`])/tarif/([a-z0-9-]+)\.html''', r'\1tarif.php?ad=\2', s)
    s = re.sub(r'''(["'`])/tarif/(#[^"'`]*)?(?=["'`])''', r'\1tarif.php\2', s)
    s = re.sub(r'''(["'`])/(manifest\.webmanifest|sw\.js)''', r'\1\2', s)
    return s
ANALIZ = re.compile(r'<script>window\.va=.*?</script>\s*(?:<script defer src="/_vercel/insights/script\.js"></script>)?', re.S)
ANALIZ2 = '<script defer src="/_vercel/insights/script.js"></script>'
ANALIZ_PHP = '<?php analiz(); ?>'
def analiz(s):
    return ANALIZ.sub(lambda m: ANALIZ_PHP, s).replace(ANALIZ2, '')

# ---------------------------------------------------------------- statik klasörler
for d in KLASOR.split('|'):
    for kok, _, ds in os.walk(os.path.join(K, d)):
        for f in ds:
            if f == 'veri.js': continue           # kaynak veri; site dizin.js + adim/ kullanır
            a = os.path.join(kok, f); b = os.path.join(H, os.path.relpath(a, K)); os.makedirs(os.path.dirname(b), exist_ok=True)
            if f.endswith('.css'): yaz(os.path.relpath(b, H), re.sub(r'url\(/', 'url(../', oku(os.path.relpath(a, K))))
            elif f.endswith('.js'): yaz(os.path.relpath(b, H), yollar(oku(os.path.relpath(a, K))))
            else: shutil.copyfile(a, b)

p = 'js/gezinti.js'; s = open(os.path.join(H, p), encoding='utf8').read()
s = degis(s, 'return k ? "/?tarif=" + encodeURIComponent(k) : "/";', 'return k ? KOK + "?tarif=" + encodeURIComponent(k) : KOK;')
s = degis(s, 'history.replaceState(null, "", "/")', 'history.replaceState(null, "", KOK)')
s = degis(s, '"use strict";\n', '"use strict";\n  var KOK = location.pathname.replace(/index\\.php$/, "");   /* PHP sürümü alt klasörde de çalışır */\n')
yaz(p, s)
p = 'js/menu.js'; s = open(os.path.join(H, p), encoding='utf8').read()
s = degis(s, '["mutfak", [["msPan"', '["mutfak", [["msTarifim", "book", function () { location.href = "tariflerim/liste.php"; }], ["msPan"')
s = degis(s, 'var y = { msPan:', 'var y = { msTarifim: T("Tariflerim (MySQL)", "My recipes (MySQL)"), msPan:')
s = degis(s, '["favToggle", "shopBtn",', '["myRecipesBtn", "favToggle", "shopBtn",')
s = degis(s, '$("msTitle").textContent = T("Menü", "Menu");', '$("msTitle").textContent = T("Menü", "Menu"); var tb = $("myRecipesLbl"); if (tb) tb.textContent = T("Tariflerim", "My recipes"); var ti = $("myRecipesIc"); if (ti && !ti.firstChild) ti.innerHTML = IK("book");')
yaz(p, s)

p = 'js/pencere.css'; s = open(os.path.join(H, p), encoding='utf8').read()
s = degis(s, '.bar :is(#favToggle,#shopBtn,#menuBtn)', '.bar :is(#myRecipesBtn,#favToggle,#shopBtn,#menuBtn)', 3) + '@media (max-width:1100px){html body .bar #myRecipesBtn{display:none!important}}\n'
yaz(p, s)

# ---------------------------------------------------------------- index.html
s = oku('index.html')
bas, govde = s.split('</head>', 1); bas = bas.split('<head>', 1)[1]
govde = govde.split('<body>', 1)[1].rsplit('</body>', 1)[0]
sayac = {'css': 0, 'js': 0}; ADCSS = {0: 'main', 1: 'ek-1', 2: 'auth', 3: 'atlas'}
def css_al(m):
    n = sayac['css']; sayac['css'] += 1
    ad = ADCSS.get(n) or 'ek-%d' % n; kim = re.search(r'id="([^"]+)"', m.group(1)); kim = f' id="{kim.group(1)}"' if kim else ''
    yaz(f'assets/css/{ad}.css', re.sub(r'url\((["\']?)/', r'url(\1../../', m.group(2)).strip() + '\n')
    return f'<link rel="stylesheet"{kim} href="<?= asset(\'assets/css/{ad}.css\') ?>">'
def js_al(m):
    if len(m.group(2)) < 900 or 'src=' in m.group(1): return m.group(0)     # küçük satır içi betikler yerinde kalır
    n = sayac['js']; sayac['js'] += 1; ad = {0: 'app', 1: 'atlas'}.get(n) or 'extra%d' % (n - 1)
    t = yollar(m.group(2)).strip() + '\n'
    if ad == 'app':
        t = re.sub(r'const SUPA_URL="[^"]*"', 'const SUPA_URL=APP_CONFIG.supaUrl', t, count=1)
        t = re.sub(r'const SUPA_KEY="[^"]*"', 'const SUPA_KEY=APP_CONFIG.supaKey', t, count=1)
        t = degis(t, 'const SUPA_GOOGLE=true', 'const SUPA_GOOGLE=APP_CONFIG.supaGoogle')
    yaz(f'assets/js/{ad}.js', t)
    return f'<script src="<?= asset(\'assets/js/{ad}.js\') ?>"></script>'
for kl, ek in (('css', '.css'), ('js', '.js')):
    d = os.path.join(H, 'assets', kl); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        if f.endswith(ek) and f not in ('legal.css',): open(os.path.join(d, f), 'w').close()
def parca(t):
    t = re.sub(r'<style([^>]*)>(.*?)</style>', css_al, t, flags=re.S)
    t = analiz(t)
    t = re.sub(r'<script([^>]*)>(.*?)</script>', js_al, t, flags=re.S)
    t = yollar(t).replace('href="/"', 'href="./"')
    return re.sub(r'(src|href)="((?:js|veri)/[^"?]+\.(?:js|css))"', lambda x: f'{x.group(1)}="<?= asset(\'{x.group(2)}\') ?>"', t)
bas, govde = parca(bas), parca(govde)
SITE = re.search(r'<link rel="canonical" href="([^"]+)">', s).group(1)
bas = bas.replace(f'"{SITE}"', '"<?= e(SITE_URL) ?>"')
govde = degis(govde, '<script>var WB_DATA=[],MDB_FLAGS={};</script>', '''<script>
window.APP_CONFIG = <?= json_encode(['supaUrl' => SUPA_URL, 'supaKey' => SUPA_KEY, 'supaGoogle' => SUPA_GOOGLE], JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>;
</script>
<script>var WB_DATA=[],MDB_FLAGS={};</script>''')
# Chrome kayıtlı kullanıcı adını malzeme aramasına yazıyordu: kutu dokunulana kadar salt okunur kalır
govde = degis(govde, '<input id="pq" type="search" autocomplete="off">', '<input id="pq" name="malzeme-ara" type="search" autocomplete="off" readonly onpointerdown="this.readOnly=false" onfocus="this.readOnly=false">')
dug = '<button class="icon-btn" id="favToggle"'
govde = degis(govde, dug, '<a class="icon-btn" id="myRecipesBtn" href="tariflerim/liste.php" title="Tariflerim (MySQL)" style="text-decoration:none"><span id="myRecipesIc" aria-hidden="true"></span><span class="bl" id="myRecipesLbl">My recipes</span></a>\n    ' + dug)
yaz('partials/head.php', bas.strip() + '\n'); yaz('partials/body.php', govde.strip() + '\n')
for kl in ('css', 'js'):
    d = os.path.join(H, 'assets', kl)
    for f in os.listdir(d):
        if os.path.getsize(os.path.join(d, f)) == 0: os.remove(os.path.join(d, f))

# ---------------------------------------------------------------- yasal sayfalar
for ad in ('kvkk', 'acik-riza', 'gizlilik', 'kosullar'):
    t = analiz(yollar(oku(ad + '.html')).replace('href="/"', 'href="./"'))
    yaz(ad + '.php', "<?php\ndeclare(strict_types=1);\nrequire __DIR__ . '/config.php';\nheader('Content-Type: text/html; charset=utf-8');\n?>\n" + t)

# ---------------------------------------------------------------- manifest ve service worker
m = json.loads(oku('manifest.webmanifest')); m['id'] = './'; m['start_url'] = './?source=pwa'; m['scope'] = './'
for i in m['icons'] + [x for k in m['shortcuts'] for x in k['icons']]: i['src'] = i['src'].lstrip('/')
for k in m['shortcuts']: k['url'] = './' + k['url'].lstrip('/')
yaz('manifest.webmanifest', json.dumps(m, ensure_ascii=False, indent=2) + '\n')
w = oku('sw.js'); w = re.sub(r'const VER = "dm-', 'const VER = "dm-php-', w)
w = degis(w, '"/", "/index.html",', '"./", "index.php",'); w = re.sub(r'"/(%s|manifest)' % KLASOR, r'"\1', w)
w = degis(w, 'caches.match("/index.html")', 'caches.match("index.php")')
w = degis(w, 'if (req.method !== "GET") return;\n  const url = new URL(req.url);', 'if (req.method !== "GET") return;\n  const url = new URL(req.url);\n  /* PHP ile üretilen diğer sayfalar (Tariflerim, tarif.php, hafta klasörleri) önbelleğe alınmaz */\n  if (url.origin === location.origin && (/\\/(tariflerim|hafta-\\d|phpmyadmin)(\\/|$)/.test(url.pathname) || /\\.php$/.test(url.pathname) && !/\\/index\\.php$/.test(url.pathname))) return;')
yaz('sw.js', w)

# ---------------------------------------------------------------- tarif sayfaları
def govde_duz(t):
    t = re.sub(r'href="%s\?([^"]*)"' % re.escape(SITE), r'href="./?\1"', t)
    return yollar(t).replace('href="/"', 'href="./"')
lst = oku('tarif/index.html'); ulke = []; kim = {}
for i, ad, ic in re.findall(r'<section class="ls"><h2 id="([^"]+)">(.*?) <small>.*?</small></h2><div>(.*?)</div></section>', lst, re.S):
    sl = re.findall(r'href="/tarif/([a-z0-9-]+)\.html">(.*?)</a>', ic); ulke.append({'id': i, 'ad': html.unescape(ad), 'tarif': [x[0] for x in sl]})
    for x, b in sl: kim[x] = [html.unescape(b), i]
logo = re.search(r'<a class="lg" href="/">(<i>.*?</i>)', oku('tarif/' + next(iter(kim)) + '.html'), re.S).group(1); yaz('partials/logo.html', logo + '\n')
N = 32; par = [{} for _ in range(N)]; diz = {}
for f in sorted(os.listdir(os.path.join(K, 'tarif'))):
    if not f.endswith('.html') or f == 'index.html': continue
    sl = f[:-5]; t = oku('tarif/' + f)
    al = lambda r: html.unescape(re.search(r, t, re.S).group(1))
    ic = t[t.index('<div class="ic g">'):t.index('</main>')]
    ben = re.findall(r'<li><a href="/tarif/([a-z0-9-]+)\.html">', ic[ic.find('<section class="ic bn">'):]) if 'ic bn' in ic else []
    if 'ic bn' in ic: ic = ic[:ic.index('<section class="ic bn">')]
    og = re.search(r'<meta property="og:image" content="([^"]*)"', t)
    par[zlib.crc32(sl.encode()) % N][sl] = {'dil': al(r'<html lang="(\w+)"'), 'baslik': al(r'<title>(.*?)</title>'), 'aciklama': al(r'<meta name="description" content="([^"]*)"'),
        'renk': al(r'<body style="--rz:([^"]+)"'), 'icerik': govde_duz(ic).strip(), 'benzer': ben}
    diz[sl] = [al(r'<h1[^>]*>(.*?)</h1>'), (kim.get(sl) or ['', ''])[1], html.unescape(og.group(1)) if og else '']
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
for i, x in enumerate(par): yaz(f'data/tarif/{i}.json', J(x))
yaz('data/tarif-dizin.json', J({'ulke': ulke, 'tarif': diz}))
yaz('assets/css/tarif-sayfa.css', re.sub(r'url\((["\']?)/', r'url(\1../../', oku('tarif/s.css')))
for f in ('wb_data.json', 'mdb_flags.json', 'embed.json'):
    if os.path.exists(os.path.join(H, 'data', f)): os.remove(os.path.join(H, 'data', f))
print(sayac, len(diz), 'tarif sayfası,', len(ulke), 'ülke')
