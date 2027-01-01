<?php
/**
 * Tarif sayfaları.
 *   tarif.php            -> bütün tariflerin ülkelere göre listesi
 *   tarif.php?ad=<anahtar> -> tek tarifin sayfası
 * Veriler data/tarif-dizin.json ve data/tarif/NN.json dosyalarındadır.
 */
declare(strict_types=1);
require __DIR__ . '/config.php';
header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const PARCA = 32;

/** @return array<string, mixed> */
function veri_oku(string $dosya): array
{
    $yol = __DIR__ . '/data/' . $dosya;
    return is_file($yol) ? json_decode((string)file_get_contents($yol), true, 512, JSON_THROW_ON_ERROR) : [];
}

$dizin = veri_oku('tarif-dizin.json');
$ad    = $_GET['ad'] ?? '';
$tarif = null;
if ($ad !== '') {
    // Anahtar yalnızca küçük harf, rakam ve tire içerebilir; dosya yolu kullanıcı girdisinden oluşturulmaz
    if (is_string($ad) && preg_match('/^[a-z0-9-]{1,160}$/', $ad) === 1) {
        $tarif = veri_oku('tarif/' . (crc32($ad) % PARCA) . '.json')[$ad] ?? null;
    }
    if ($tarif === null) {
        http_response_code(404);
    }
}

$en      = ($tarif['dil'] ?? 'tr') === 'en';
$site    = $en ? 'World Kitchen' : 'Dünya Mutfağı';
$adet    = count($dizin['tarif'] ?? []);
$baslik  = $tarif['baslik'] ?? ($ad !== '' ? 'Tarif bulunamadı | Dünya Mutfağı' : "Tüm Tarifler – $adet tarif | Dünya Mutfağı");
$aciklama = $tarif['aciklama'] ?? "Dünya Mutfağı'ndaki $adet tarifin ülkelere göre listesi.";
?>
<!DOCTYPE html>
<html lang="<?= $en ? 'en' : 'tr' ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title><?= e($baslik) ?></title>
<meta name="description" content="<?= e($aciklama) ?>">
<meta name="theme-color" content="<?= e($tarif['renk'] ?? '#12403A') ?>">
<link rel="icon" href="icons/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Figtree:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= asset('assets/css/tarif-sayfa.css') ?>">
<?php analiz(); ?>
</head>
<body<?= $tarif ? ' style="--rz:' . e($tarif['renk']) . '"' : '' ?>>
<div class="u">
<header class="ic"><a class="lg" href="./"><?php include __DIR__ . '/partials/logo.html'; ?><?= e($site) ?></a><?php if ($ad !== ''): ?><a class="h g1" href="tarif.php"><?= $en ? 'All recipes' : 'Tüm tarifler' ?></a><?php endif; ?><a class="h p" href="./"><?= $en ? 'Open the site' : 'Siteyi aç' ?></a></header>
<?php if ($tarif): ?>
<?= $tarif['icerik'] /* aktar.py'nin ürettiği hazır HTML; kullanıcı girdisi içermez */ ?>

<?php if ($tarif['benzer']): ?>
<section class="ic bn"><h2><?= $en ? 'From the same cuisine' : 'Aynı mutfaktan' ?></h2><ul>
<?php foreach ($tarif['benzer'] as $b): if (!isset($dizin['tarif'][$b])) { continue; } [$bAd, , $bFoto] = $dizin['tarif'][$b]; ?>
<li><a href="tarif.php?ad=<?= e($b) ?>"><span><?php if ($bFoto !== ''): ?><img src="<?= e(str_replace('/960px-', '/330px-', $bFoto)) ?>" alt="" loading="lazy" width="50" height="50"><?php endif; ?></span><?= e($bAd) ?></a></li>
<?php endforeach; ?>
</ul></section>
<?php endif; ?>
</main>
<?php elseif ($ad !== ''): ?>
<div class="ic" style="padding-top:34px;padding-bottom:56px"><h1>Tarif bulunamadı</h1><p class="ld">Aradığın tarif yok ya da kaldırılmış. <a href="tarif.php" style="color:inherit">Tüm tariflere bak</a>.</p></div></div>
<?php else: ?>
<div class="ic" style="padding-top:34px;padding-bottom:56px"><h1>Tüm tarifler</h1><p class="ld"><?= count($dizin['ulke']) ?> ülkeden <?= $adet ?> tarif. Bir ülke seç ya da aşağı kaydır.</p></div></div>
<main class="ic"><nav class="nv" aria-label="Ülkeler"><?php foreach ($dizin['ulke'] as $u): ?><a href="#<?= e($u['id']) ?>"><?= e($u['ad']) ?> <small><?= count($u['tarif']) ?></small></a><?php endforeach; ?></nav>
<?php foreach ($dizin['ulke'] as $u): ?>
<section class="ls"><h2 id="<?= e($u['id']) ?>"><?= e($u['ad']) ?> <small><?= count($u['tarif']) ?> tarif</small></h2><div><?php foreach ($u['tarif'] as $t): ?><a href="tarif.php?ad=<?= e($t) ?>"><?= e($dizin['tarif'][$t][0]) ?></a><?php endforeach; ?></div></section>
<?php endforeach; ?>
</main>
<?php endif; ?>
<footer class="ic"><a href="./"><?= e($site) ?></a> · <a href="tarif.php"><?= $en ? 'All recipes' : 'Tüm tarifler' ?></a> · <a href="kvkk.php">KVKK</a> · <a href="gizlilik.php"><?= $en ? 'Privacy' : 'Gizlilik' ?></a> · <a href="kosullar.php"><?= $en ? 'Terms' : 'Koşullar' ?></a></footer>
</body>
</html>
