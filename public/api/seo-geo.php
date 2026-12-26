<?php
// SEO / AEO / GEO helpers: homepage JSON-LD @graph, direct-answer FAQ data and crawlable <noscript> summary.
// All facts come from the site's own copy. Included by render.php. Added 2026-12-26.
declare(strict_types=1);
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'seo-geo.php') { http_response_code(404); exit; }

const SMD_CALENDLY = 'https://calendly.com/smdigital7019/new-meeting';

/** Direct-answer Q&A pairs used by FAQPage JSON-LD, the <noscript> block and llms.txt. */
function smd_faq_items(): array {
    return [
    ['What does Sky Mate Digital do?', 'Sky Mate Digital is a Dubai and Pakistan based e-commerce growth agency. It builds high-converting Shopify stores, creates brand identities, and delivers AI automation, Shopify SEO, speed optimization and conversion rate optimization. The team also works on Amazon storefronts and performance media across Meta, Google and TikTok for ecommerce brands worldwide.'],
    ['Where is Sky Mate Digital based?', 'Sky Mate Digital is based in Dubai and Pakistan and serves clients worldwide. Its Dubai office is at RAG Tower Business Center, Al Barsha, Dubai, UAE. You can reach the team on WhatsApp (UAE) at +971 58 862 1413, by phone in Pakistan at +92 300 0968859, or by email at contact@skymatedigitals.com.'],
    ['What Shopify services does Sky Mate Digital offer?', 'Sky Mate Digital offers Shopify store development, brand identity and branding, AI automation, Shopify SEO with AEO and GEO, speed optimization, and conversion rate optimization. Store builds include custom design, theme customization, mobile-first UX, GA4 and analytics setup, technical SEO, app integration and automation, so the store is fast, secure and ready to grow.'],
    ['How does Sky Mate Digital\'s project process work?', 'The process has four steps: a free consultation, discovering the product, wireframe and production, and prototype and launch. Sky Mate Digital also offers a free store or conversion audit that shows where a Shopify store is leaking sales, followed by a clear roadmap. On business days the team typically replies to enquiries within 24 hours.'],
    ['Does Sky Mate Digital offer AI and CRM automation?', 'Yes. Sky Mate Digital builds AI-driven customer service and workflow automation for e-commerce, including n8n and Zapier automations, GoHighLevel and custom CRM pipelines, website AI chatbots, WhatsApp or voice receptionists, and automated lead capture, alerts and follow-ups. One implementation automated customer support for NoblTravel, a high-volume e-commerce store.'],
    ['Does Sky Mate Digital provide SEO, AEO and GEO services?', 'Yes. Sky Mate Digital provides Shopify SEO for Google, AEO (Answer Engine Optimization) for featured snippets, People Also Ask and voice search, and GEO (Generative Engine Optimization) for AI citations in tools such as ChatGPT and Perplexity. The work covers technical SEO, on-page optimization, content and FAQ schema, and off-page SEO, and starts with a free SEO audit.'],
    ['How can I book a free consultation with Sky Mate Digital?', 'You can book a free consultation on Calendly at https://calendly.com/smdigital7019/new-meeting, send the contact form at https://skymatedigital.com/contact-us, email contact@skymatedigitals.com, or message the team on WhatsApp at +971 58 862 1413. You can also request a free quote through the Sky Mate Digital Assistant chat on the website.'],
    ['How long does it take to launch a Shopify store with Sky Mate Digital?', 'Sky Mate Digital describes a 21-day timeline for Shopify store work: its homepage says store sales leaks are found for free and fixed in 21 days, and its FAQ states stores are built, tested and ready to sell within three weeks. The exact timeline depends on scope, so confirm it during the free consultation.'],
    ['Does Sky Mate Digital work with brands outside the UAE and Pakistan?', 'Yes. Sky Mate Digital describes itself as a Dubai and Pakistan based growth partner for ecommerce brands worldwide, trusted by clients worldwide. It helps global brands launch and scale on Shopify and Amazon, run performance media across Meta, Google and TikTok, and build brand identities that convert, with one accountable team working end to end.'],
    ['What do Sky Mate Digital\'s speed optimization and CRO services include?', 'Speed optimization starts with an audit using PageSpeed Insights, GTmetrix, WebPageTest and Core Web Vitals, followed by image optimization, code minification, caching, CDN and app cleanup. CRO includes heatmap and session-recording analysis, A/B testing, and UX fixes for product pages, checkout and mobile. Both services begin with a free audit.'],
    ];
}

/** Services offered, as listed on /services (plus media buying described on /about). */
function smd_service_catalog(string $site): array {
    return [
        ['Shopify Store Development', '/services/store-development', 'Building high-converting Shopify stores designed to grow your business and maximise sales.'],
        ['Brand Identity & Branding', '/services/add-branding', 'Building memorable brands that inspire trust, recognition, and long-term business growth.'],
        ['AI Automation for E-commerce', '/services/ai-automation', 'AI-driven customer service and end-to-end business automation systems for high-volume e-commerce.'],
        ['Shopify SEO, AEO & GEO', '/services/seo', 'Technical SEO, on-page work, AEO and GEO so more customers find your store in Google and AI answers.'],
        ['Shopify Speed Optimization', '/services/speed-optimization', 'Shopify store speed optimization for better UX, SEO, and conversions.'],
        ['Shopify Conversion Rate Optimization', '/services/cro', 'CRO for Shopify stores to increase the percentage of visitors who purchase, subscribe, or add to cart.'],
        ['Performance Media Buying', '/services', 'Performance media buying across Meta, Google and TikTok for ecommerce brands.'],
    ];
}

/** Homepage JSON-LD @graph: Organization/ProfessionalService, WebSite, OfferCatalog, FAQPage. */
function smd_home_graph(string $site, array $org): array {
    $org['@type'] = ['Organization', 'ProfessionalService'];
    $org['description'] = 'Sky Mate Digital is a Dubai and Pakistan based e-commerce growth agency building high-converting Shopify stores, brand identities, AI automations, Shopify SEO (including AEO and GEO), speed optimization and conversion rate optimization for ecommerce brands worldwide.';
    $org['areaServed'] = [
        ['@type' => 'Country', 'name' => 'United Arab Emirates'],
        ['@type' => 'City', 'name' => 'Dubai'],
        ['@type' => 'Country', 'name' => 'Pakistan'],
        'Worldwide',
    ];
    $org['knowsAbout'] = ['Shopify store development', 'E-commerce branding', 'AI automation', 'CRM automation', 'Shopify SEO', 'Answer Engine Optimization (AEO)', 'Generative Engine Optimization (GEO)', 'Speed optimization', 'Conversion rate optimization'];
    $offers = [];
    foreach (smd_service_catalog($site) as [$name, $path, $desc]) {
        $offers[] = ['@type' => 'Offer', 'itemOffered' => ['@type' => 'Service', 'name' => $name, 'description' => $desc, 'url' => $site . $path,
            'provider' => ['@id' => $site . '/#organization'], 'areaServed' => ['United Arab Emirates', 'Dubai', 'Pakistan', 'Worldwide']]];
    }
    $org['hasOfferCatalog'] = ['@type' => 'OfferCatalog', '@id' => $site . '/#services', 'name' => 'Sky Mate Digital services', 'itemListElement' => $offers];
    $website = smd_website_ld($site);
    unset($website['@context']);
    $faq = ['@type' => 'FAQPage', '@id' => $site . '/#faq', 'url' => $site . '/', 'inLanguage' => 'en',
        'isPartOf' => ['@id' => $site . '/#website'], 'about' => ['@id' => $site . '/#organization'],
        'mainEntity' => array_map(fn($qa) => ['@type' => 'Question', 'name' => $qa[0], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $qa[1]]], smd_faq_items())];
    return ['@context' => 'https://schema.org', '@graph' => [$org, $website, $faq]];
}

/** Crawlable <noscript> summary for non-JS crawlers and answer engines (not shown to JS visitors). */
function smd_noscript_block(string $site): string {
    $o = '<noscript><section class="smd-ssr" aria-label="Sky Mate Digital overview">'
        . '<h2>Sky Mate Digital: Shopify development, branding, AI automation and SEO agency in Dubai and Pakistan</h2>'
        . '<p>Sky Mate Digital is a Dubai and Pakistan based e-commerce growth agency serving clients worldwide. It builds high-converting Shopify stores, creates brand identities, and delivers AI automation, Shopify SEO (including AEO and GEO), speed optimization and conversion rate optimization.</p>'
        . '<h3>Services</h3><ul>';
    foreach (smd_service_catalog($site) as [$name, $path, $desc]) $o .= '<li><a href="' . h($path) . '">' . h($name) . '</a>: ' . h($desc) . '</li>';
    $o .= '</ul><h3>Contact</h3><ul>'
        . '<li>Email: <a href="mailto:' . SMD_CONTACT_EMAIL . '">' . SMD_CONTACT_EMAIL . '</a></li>'
        . '<li>WhatsApp (UAE): <a href="tel:+971588621413">+971 58 862 1413</a></li>'
        . '<li>Phone (Pakistan): <a href="tel:+923000968859">+92 300 0968859</a></li>'
        . '<li>Dubai office: RAG Tower Business Center, Al Barsha, Dubai, UAE</li>'
        . '<li>Book a free consultation: <a href="' . SMD_CALENDLY . '">' . SMD_CALENDLY . '</a></li>'
        . '<li><a href="/contact-us">Contact form</a></li></ul>'
        . '<h3>Frequently asked questions</h3><dl>';
    foreach (smd_faq_items() as [$q, $a]) $o .= '<dt>' . h($q) . '</dt><dd>' . h($a) . '</dd>';
    return $o . '</dl></section></noscript>';
}
