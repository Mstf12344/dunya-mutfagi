<?php
declare(strict_types=1);
require __DIR__ . '/config.php';
header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
?>
<!DOCTYPE html>
<html lang="en" data-theme="light" data-skin="atlas">
<head>
<?php include __DIR__ . '/partials/head.php'; ?>
</head>
<body>
<?php include __DIR__ . '/partials/body.php'; ?>

<script>
window.APP_CONFIG = <?= json_encode([
    'supaUrl'    => SUPA_URL,
    'supaKey'    => SUPA_KEY,
    'supaGoogle' => SUPA_GOOGLE,
], JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>;
</script>
<script src="data.php?set=wb" defer></script>
<script src="data.php?set=flags" defer></script>
<script src="data.php?set=embed" defer></script>
<script src="<?= asset('assets/js/app.js') ?>" defer></script>
<script src="<?= asset('assets/js/atlas.js') ?>" defer></script>
<?php include __DIR__ . '/partials/extras.php'; ?>
<script src="<?= asset('assets/js/extra1.js') ?>" defer></script>
<script src="<?= asset('assets/js/extra2.js') ?>" defer></script>
<script src="<?= asset('assets/js/extra3.js') ?>" defer></script>
<script src="<?= asset('assets/js/extra4.js') ?>" defer></script>
<script src="<?= asset('assets/js/extra5.js') ?>" defer></script>
<script src="<?= asset('assets/js/extra6.js') ?>" defer></script>
<script src="<?= asset('assets/js/extra7.js') ?>" defer></script>
</body>
</html>
