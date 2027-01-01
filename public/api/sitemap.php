<?php
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');
$site = smd_site_url();
const SMD_STATIC_LASTMOD = '2027-01-01';
$static = ['/' => '1.0', '/about' => '0.7', '/services' => '0.8', '/portfolio' => '0.7', '/services/store-development' => '0.8',
    '/services/add-branding' => '0.8', '/services/ai-automation' => '0.8', '/services/seo' => '0.9', '/services/speed-optimization' => '0.8', '/services/cro' => '0.8', '/services/paid-ads' => '0.8', '/blog' => '0.9', '/contact-us' => '0.6',
    '/content-creation' => '0.5', '/privacy-policy' => '0.3', '/terms-of-service' => '0.3'];
try { $posts = smd_all_posts(false); } catch (Throwable $e) { $posts = []; error_log('[smd-sitemap] ' . $e->getMessage()); }
$latest = $posts ? max(array_map(fn($p) => $p['updatedAt'], $posts)) : gmdate('c');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' . "\n";
foreach ($static as $u => $prio) {
    $mod = $u === '/blog' ? substr($latest, 0, 10) : SMD_STATIC_LASTMOD;  // static pages: date of last content/SEO update
    echo '  <url><loc>' . smd_xml($site . $u) . '</loc><lastmod>' . smd_xml($mod) . '</lastmod>'
        . '<priority>' . $prio . "</priority></url>\n";
}
foreach ($posts as $p) {
    echo '  <url><loc>' . smd_xml($site . '/blog/' . rawurlencode($p['slug'])) . '</loc><lastmod>' . smd_xml(substr($p['updatedAt'], 0, 10)) . '</lastmod><priority>0.8</priority>';
    if (!empty($p['featuredImage'])) echo '<image:image><image:loc>' . smd_xml(smd_abs_url($p['featuredImage'])) . '</image:loc></image:image>';
    echo "</url>\n";
}
echo "</urlset>\n";
