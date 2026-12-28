<?php
// Server-rendered summaries (crawlable without JS) + structured data for the main static pages.
// Text is taken from the existing site copy. Included by render.php.
declare(strict_types=1);
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'pages.php') { http_response_code(404); exit; }

// Social profiles the site itself links to (footer).
const SMD_CALENDLY_URL = 'https://calendly.com/smdigital7019/new-meeting';
const SMD_SAME_AS = [
    'https://www.instagram.com/skymatedigital/',
    'https://www.facebook.com/profile.php?id=61562659003504',
    'https://www.linkedin.com/company/skymatedigital/',
];

function smd_static_nav(): string {
    $links = ['/' => 'Home', '/about' => 'About', '/services' => 'Services', '/services/store-development' => 'Shopify Store Development',
        '/services/add-branding' => 'Branding', '/services/ai-automation' => 'AI Automation', '/services/seo' => 'SEO', '/services/speed-optimization' => 'Speed Optimization', '/services/cro' => 'CRO', '/portfolio' => 'Portfolio',
        '/content-creation' => 'Content Creation', '/blog' => 'Blog', '/contact-us' => 'Contact'];
    $o = '<nav aria-label="Site"><ul>';
    foreach ($links as $u => $t) $o .= '<li><a href="' . $u . '">' . h($t) . '</a></li>';
    return $o . '</ul></nav>';
}

/** @return array{h1:string, html:string, crumb:?string, service:?array} */
function smd_static_page(string $path): ?array {
    $P = fn(string ...$ps) => implode('', array_map(fn($p) => '<p>' . h($p) . '</p>', $ps));
    $L = fn(array $items) => '<ul>' . implode('', array_map(fn($i) => '<li>' . h($i) . '</li>', $items)) . '</ul>';
    $cta = '<p><a href="/contact-us">Get a free store audit</a> · <a href="/services">Explore our services</a></p>';
    switch ($path) {
    case '/': return ['h1' => 'We automate businesses and help them excel.', 'crumb' => null, 'service' => null,
        'html' => $P('Sky Mate Digital is an AI Automation and Digital Marketing Agency in Dubai. AI assistants, WhatsApp and workflow automation, paid ads, SEO and websites from one team, for businesses in every industry.',
            'Book a free strategy call, or start with Business Automation in 60 Minutes: pick one repetitive task and we map it with you and switch on an automation that handles it.')
            . '<h2>Automation</h2>' . $L(['Business Automation in 60 Minutes', 'AI Assistants', 'WhatsApp Automation', 'Chatbot Automation', 'Excel & Workflow Automation', 'CRM & Lead Pipelines', 'E-commerce Automation'])
            . '<h2>Marketing & Growth</h2>' . $L(['Performance Marketing & Paid Ads', 'SEO / AEO / GEO (AI Search Optimization)', 'Social Media & Content Strategy', 'Creative & Brand Systems'])
            . '<h2>Web & E-commerce</h2>' . $L(['High-Converting Website Development', 'E-commerce / Online Store Development'])
            . '<h2>How we work</h2>' . $L(['Discovery call', 'Scope & strategy', 'Design & wireframes', 'Build & iterate', 'Launch & support'])
            . '<h2>Founder</h2>' . $P('Sky Mate Digital was founded by Noman Rashid.')
            . '<h2>Proof</h2>' . $P('250+ projects delivered, 15+ regions served and 4.7+ client ratings. Case study: AI customer service automation for NoblTravel, a high-volume e-commerce store.')
            . '<p><a href="' . SMD_CALENDLY_URL . '">Book a free strategy call</a> · <a href="/services">Explore our services</a> · <a href="https://wa.me/971588621413">WhatsApp us</a></p>'];
    case '/about': return ['h1' => 'Brand it, sell it, scale it', 'crumb' => 'About', 'service' => null,
        'html' => $P('A growth partner for ecommerce brands worldwide — Shopify & Amazon builds, performance media buying, and branding that converts.')
            . '<h2>From Startup to Strategic Partner</h2>' . $P('Founded with a passion for ecommerce, Sky mate digital has a history of delivering excellence — evolving, adapting, and aiming to exceed expectations. Ensuring customer satisfaction is our foremost priority.',
                'Today we help global brands launch and scale on Shopify and Amazon, run performance media across Meta, Google and TikTok, and build brand identities that convert — one accountable team, end to end.')
            . '<h2>Vision</h2>' . $P("Elevate your brand's digital presence with Sky mate digital's ecommerce expertise — we aspire to lead in performance-driven growth and help brands sell with confidence.")
            . '<h2>Mission</h2>' . $P("Unleash your brand's potential — empowering ecommerce businesses through high-converting stores, smart media buying, and branding built for growth.")
            . '<h2>What Drives Us</h2>' . $L(['Innovation', 'Integrity', 'Collaboration', 'Excellence'])];
    case '/services': return ['h1' => 'Where strategy meets digital', 'crumb' => 'Services', 'service' => null,
        'html' => $P('Everything you need to grow your online store, delivered with clarity and care.')
            . '<h2>Our services</h2><ul><li><a href="/services/store-development">Shopify Store Development</a> — building high-converting Shopify stores designed to grow your business and maximise sales.</li>'
            . '<li><a href="/services/add-branding">Brand Identity &amp; Branding</a> — building memorable brands that inspire trust, recognition, and long-term business growth.</li>'
            . '<li><a href="/services/ai-automation">AI Automation</a> — AI-driven customer service and business automation systems for high-volume e-commerce.</li>'. '<li><a href="/services/seo">Shopify SEO</a> — technical SEO, on-page work, AEO and GEO so more customers find your store in Google and AI answers.</li>'. '<li><a href="/services/speed-optimization">Speed Optimization</a> — Shopify speed work to improve Core Web Vitals, load time and conversions.</li>'. '<li><a href="/services/cro">Conversion Rate Optimization</a> — audits, A/B testing and UX fixes that turn more visitors into customers.</li></ul>' . $cta];
    case '/services/store-development': return ['h1' => 'Shopify Store Development', 'crumb' => 'Shopify Store Development',
        'service' => ['Shopify Store Development', 'Building high-converting Shopify stores designed to grow your business and maximise sales.'],
        'html' => $P('Building high-converting Shopify stores designed to grow your business and maximise sales.',
            "A successful Shopify store is more than just an attractive website—it's a complete eCommerce solution built for performance, conversions, and scalability. We create premium Shopify stores with custom designs, advanced integrations, marketing tools, and automation that help your business sell more while reducing manual work.")
            . '<h2>Building measurable outcomes</h2>' . $P('Every Shopify store is equipped with essential analytics and marketing tools including Google Analytics 4 (GA4), Microsoft Clarity, Google Tag Manager, Meta Pixel, and Google Search Console. We also implement technical SEO, optimise Core Web Vitals, integrate automation workflows, and ensure your store is fast, secure, scalable, and ready for long-term business growth.')
            . '<h2>What you get</h2>' . $L(['Custom Shopify Store Development', 'Premium Theme Customisation', 'Conversion-Focused UI/UX Design', 'Mobile-First Responsive Design', 'GA4 & Analytics Integration', 'Technical SEO Optimisation', 'App Integration & Automation', 'Performance & Security Optimisation']) . $cta];
    case '/services/add-branding': return ['h1' => 'Brand Identity & Branding', 'crumb' => 'Branding',
        'service' => ['Brand Identity & Branding', 'Building memorable brands that inspire trust, recognition, and long-term business growth.'],
        'html' => $P('Building memorable brands that inspire trust, recognition, and long-term business growth.',
            "Your brand is more than a logo—it's how customers perceive, remember, and connect with your business. We create complete brand identities that communicate your values, differentiate you from competitors, and provide a consistent experience across every customer touchpoint.")
            . '<h2>What you get</h2>' . $L(['Custom Logo Design', 'Brand Style Guide', 'Packaging Design', 'Social Media Branding', 'Marketing Collateral'])
            . '<h2>Our Branding Process</h2>' . $L(['Brand Discovery: understand your business, customers, competitors, and market.', 'Strategy & Identity: positioning, messaging, logo, colour palette, typography, and visual identity system.', 'Brand Launch: complete brand assets, guidelines, and marketing materials ready for print, digital platforms, and eCommerce.']) . $cta];
    case '/services/ai-automation': return ['h1' => 'Customer Support Automation for NoblTravel', 'crumb' => 'AI Automation',
        'service' => ['AI Automation for E-commerce', 'AI-driven customer service and end-to-end business automation systems for high-volume e-commerce.'],
        'html' => $P('At Sky Mate Digital, we specialize in building automation systems that transform how businesses operate. One of our notable implementations was for NoblTravel, a high-volume e-commerce store handling thousands of customer interactions every day.')
            . '<h2>The Challenge</h2>' . $P('NoblTravel receives thousands of customer inquiries related to orders, returns, product questions, and post-purchase support. Managing this volume manually created operational pressure, higher costs, and slower response times.')
            . '<h2>Our Solution</h2>' . $P('Our team designed and deployed a fully automated AI-driven customer service infrastructure that could handle large volumes of support requests in real time.') . $cta];
    case '/portfolio': return ['h1' => 'Featured projects', 'crumb' => 'Portfolio', 'service' => null,
        'html' => $P('Unleashing the power of innovation and creativity—web builds, SEO wins, integrations, and campaigns shipped with clients across the globe.')
            . '<h2>Innovation and creativity in action</h2>' . $L(['Kings Institute', 'Makaan', 'ZB Creators', 'Sell It Easy', 'IELTS PrepHub', 'Pak British Education'])];
    case '/contact-us': return ['h1' => 'Contact us', 'crumb' => 'Contact', 'service' => null,
        'html' => $P("Premium support with personalized solutions—tell us what you're building, and we'll respond with clear next steps.")
            . '<h2>Send us a message</h2>' . $P("Share a few details and we'll route your request to the right team. On business days, we typically reply within 24 hours. We can sign NDAs before sharing sensitive details.")];
    case '/content-creation': return ['h1' => 'Content Creation', 'crumb' => 'Content Creation', 'service' => null,
        'html' => '<h2>Brand Content</h2>' . $P('Short-form video and brand content produced by Sky Mate Digital for e-commerce brands.')];

    case '/services/seo': return ['h1' => 'SEO Services for Shopify Stores', 'crumb' => 'SEO',
        'service' => ['Shopify SEO Services', 'SEO for Shopify stores so more potential customers find your products in Google search results.'],
        'html' => $P('SEO (Search Engine Optimization) for Shopify is the process of improving your store\'s visibility in Google search results so more potential customers find your products. Shopify is a powerful platform, but without proper optimization, your store can remain invisible to search engines.')
            . '<h2>Why SEO Matters for Shopify</h2>' . $L(['75% of users never scroll past page 1 of Google search results', 'Organic traffic has a 14.6% conversion rate vs 1.7% for paid ads', 'SEO builds lasting assets — unlike ads that stop when you stop paying', 'Shopify SEO is a long-term growth engine for your e-commerce business'])
            . '<h2>Our Shopify SEO Services</h2>' . $L(['Technical SEO: site speed and Core Web Vitals, schema markup, crawl budget, mobile-first indexing, and XML sitemap management', 'On-Page SEO: product and category page optimization, meta titles and descriptions, URL structure, and internal linking', 'Content & AEO: blog content for featured snippets, FAQ schema, People Also Ask, and voice search', 'Off-Page SEO: link building, digital PR, and local SEO for brick-and-click brands'])
            . '<h2>AEO vs GEO vs SEO: The Future of Search</h2>' . $P('SEO is traditional search engine optimization for Google. AEO is Answer Engine Optimization for featured snippets, People Also Ask, and voice search. GEO is Generative Engine Optimization for AI citations in tools such as ChatGPT and Perplexity.', 'Sky Mate Digital handles all three — optimizing your Shopify store for Google, featured snippets, and AI-generated search results.')
            . '<h2>Why Choose Sky Mate Digital for Shopify SEO?</h2>' . $L(['Shopify Partner agency with 250+ stores launched', 'Results-driven approach: we focus on revenue, not just rankings', 'All services under one team — no outsourcing, no jargon', 'Free initial audit to identify your biggest SEO opportunities'])
            . $cta];
    case '/services/speed-optimization': return ['h1' => 'Speed Optimization for Shopify Stores', 'crumb' => 'Speed Optimization',
        'service' => ['Shopify Speed Optimization', 'Shopify store speed optimization for better UX, SEO, and conversions.'],
        'html' => $P('Slow Shopify stores lose revenue. 53% of mobile users abandon a site if it takes longer than 3 seconds to load, Google uses Core Web Vitals as a ranking factor, every 1-second delay in page load time can reduce conversions by 7%, and Amazon found that every 100ms of latency cost them 1% in sales.')
            . '<h2>What Causes Slow Shopify Stores?</h2>' . $L(['Unoptimized images — the #1 cause of slow Shopify stores', 'Too many apps — each app adds JavaScript and HTTP requests', 'Render-blocking CSS/JS — blocks page rendering', 'Slow theme code — poorly coded themes are slow by default', 'No CDN — serving images from the wrong server', 'Lack of caching — no browser or server-side caching'])
            . '<h2>Our Shopify Speed Optimization Service</h2>' . $L(['Audit: PageSpeed Insights, GTmetrix, WebPageTest, Core Web Vitals, and Shopify Theme Inspector', 'Implementation: image optimization (WebP, lazy loading, compression), CSS/JS minification and deferral, critical CSS, CDN, caching, font-display: swap, and app cleanup', 'Results we work toward: LCP under 2.5 seconds, CLS under 0.1, INP under 200ms, and a 50-80% improvement in load time'])
            . '<h2>How to Speed Up Your Shopify Store</h2>' . $L(['Optimize images with WebP, compression, descriptive file names, and lazy loading', 'Minify CSS and JavaScript, defer non-critical JS, and inline critical CSS', 'Use a CDN, including Shopify\'s built-in CDN or a third-party solution', 'Optimize fonts with font-display: swap, fewer weights, and preloading', 'Audit apps, remove unused ones, and prefer native Shopify features where possible', 'Enable browser caching, server-side caching, and Shopify\'s built-in caching'])
            . $cta];
    case '/services/cro': return ['h1' => 'Conversion Rate Optimization (CRO) for Shopify', 'crumb' => 'CRO',
        'service' => ['Shopify Conversion Rate Optimization', 'CRO for Shopify stores to increase the percentage of visitors who purchase, subscribe, or add to cart.'],
        'html' => $P('Conversion Rate Optimization (CRO) is the systematic process of improving your Shopify store to increase the percentage of visitors who complete a desired action — making a purchase, signing up for a newsletter, or adding to cart.')
            . '<h2>Why CRO Matters for Shopify Stores</h2>' . $L(['The average Shopify conversion rate is 1-3% — most stores are leaving 97%+ of traffic on the table', 'CRO can double or triple your revenue without increasing traffic', 'CRO compounds over time — every improvement builds on the last', 'CRO is data-driven — we use heatmaps, recordings, and A/B testing'])
            . '<h2>Our Shopify CRO Services</h2>' . $L(['CRO audit: heatmap analysis (Microsoft Clarity, Hotjar), session recordings, funnel analysis, competitor benchmarking, and a mobile UX audit', 'A/B testing: product pages, checkout flow, CTAs, pricing pages, and landing pages', 'UX/UI optimization: product page redesign, trust signals, social proof, mobile experience, and cart abandonment reduction', 'Results we work toward: 2-3x conversion rate improvement, reduced cart abandonment, higher average order value, and better mobile conversion'])
            . '<h2>15 Ways to Increase Your Shopify Conversion Rate</h2>' . $L(['Add customer reviews and ratings — social proof builds trust', 'Show security badges — SSL, payment security, money-back guarantee', 'Optimize product images — multiple angles, zoom, video', 'Simplify the checkout — guest checkout, one-page checkout', 'Add live chat — answer questions instantly', 'Use urgency and scarcity — limited stock, flash sales', 'Implement a free shipping threshold — increases AOV', 'Add trust badges — money-back guarantee, secure checkout', 'Optimize for mobile — 60%+ of e-commerce traffic is mobile', 'Use social proof — customer photos and user-generated content', 'Simplify product descriptions — clear, scannable, benefit-focused', 'Add product recommendations — related products and recently viewed', 'Use exit-intent popups — capture abandoning visitors', 'Offer multiple payment options — cards, PayPal, buy now pay later', 'Test everything — A/B test headlines, buttons, and images'])
            . $cta];
    case '/privacy-policy': return ['h1' => 'Privacy Policy', 'crumb' => 'Privacy Policy', 'service' => null,
        'html' => $P('How Sky Mate Digital collects, uses, and safeguards your personal information when you engage our Shopify store creation, branding, advertising, and growth services.', 'We do not sell your personal data.')];
    case '/terms-of-service': case '/terms-condition': return ['h1' => 'Terms of Service', 'crumb' => 'Terms of Service', 'service' => null,
        'html' => $P('These Terms govern your access to our website and the e-commerce Services we provide, including Shopify store creation, branding, paid advertising, and store management. By using our Site or engaging our Services, you accept these Terms.')];
    }
    return null;
}

/** Extra Organization/ProfessionalService properties (merged into render.php's $org). */
function smd_org_extra(string $site): array {
    return ['@type' => ['Organization', 'ProfessionalService'], 'logo' => ['@type' => 'ImageObject', 'url' => $site . '/logo-512.png', 'width' => 512, 'height' => 512],
        'image' => $site . '/og-image.png', 'sameAs' => SMD_SAME_AS,
        'founder' => [['@type' => 'Person', 'name' => 'Noman Rashid', 'jobTitle' => 'Founder'], ['@type' => 'Person', 'name' => 'Furqan Ahmed', 'jobTitle' => 'CEO & Co-founder']]];
}
function smd_website_ld(string $site): array {
    return ['@context' => 'https://schema.org', '@type' => 'WebSite', '@id' => $site . '/#website', 'url' => $site . '/', 'name' => SMD_SITE_NAME,
        'inLanguage' => 'en', 'publisher' => ['@id' => $site . '/#organization']];
}
