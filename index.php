<?php
/**
 * Dünya Mutfağı / World Kitchen – ana sayfa.
 * Sayfanın parçaları partials/ klasöründedir; stil ve betikler assets/ ile js/ klasörlerinden yüklenir.
 */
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
</body>
</html>
