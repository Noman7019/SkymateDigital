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
    $links = ['/' => 'Home', '/about' => 'About', '/services' => 'Services', '/services/store-development' => 'Websites & Online Stores', '/services/paid-ads' => 'Paid Ads',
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
    $cta = '<p><a href="/contact-us#book">Book a free 60-minute automation call</a> · <a href="/services">Explore our services</a></p>';
    switch ($path) {
    case '/': return ['h1' => 'We automate businesses and help them excel.', 'crumb' => null, 'service' => null,
        'html' => $P('Sky Mate Digital is an AI Automation and Digital Marketing Agency serving clients in Pakistan, the UAE and worldwide. AI assistants, WhatsApp and workflow automation, paid ads, SEO and websites from one team, for businesses in every industry.',
            'Book a free strategy call, or start with Business Automation in 60 Minutes: pick one repetitive task and we map it with you and switch on an automation that handles it.')
            . '<h2>Automation</h2>' . $L(['Business Automation in 60 Minutes', 'AI Assistants', 'WhatsApp Automation', 'Chatbot Automation', 'Excel & Workflow Automation', 'CRM & Lead Pipelines', 'E-commerce Automation'])
            . '<h2>Marketing & Growth</h2>' . $L(['Performance Marketing & Paid Ads', 'SEO / AEO / GEO (AI Search Optimization)', 'Social Media & Content Strategy', 'Creative & Brand Systems'])
            . '<h2>Web & E-commerce</h2>' . $L(['High-Converting Website Development', 'E-commerce / Online Store Development'])
            . '<h2>How we work</h2>' . $L(['Discovery call', 'Scope & strategy', 'Design & wireframes', 'Build & iterate', 'Launch & support'])
            . '<h2>Founder</h2>' . $P('Sky Mate Digital was founded by Noman Rashid.')
            . '<h2>Proof</h2>' . $P('250+ projects delivered, 15+ regions served and 4.7+ client ratings. Case study: AI customer service automation for NoblTravel, a high-volume e-commerce store.')
            . '<p><a href="' . SMD_CALENDLY_URL . '">Book a free strategy call</a> · <a href="/services">Explore our services</a> · <a href="https://wa.me/971588621413">WhatsApp us</a></p>'];
    case '/about': return ['h1' => 'We take the busywork off and help you grow', 'crumb' => 'About', 'service' => null,
        'html' => $P('Sky Mate Digital is an AI automation and digital marketing agency based in Bahawalpur, Pakistan, serving clients in Pakistan, the UAE and worldwide.')
            . '<h2>From e-commerce roots to automation partner</h2>' . $P('Sky Mate Digital started with e-commerce: online stores, paid media and branding. Along the way we saw the same problem in every business: good teams losing hours to repetitive work and leads waiting too long for a reply.',
                'Today we automate businesses in every industry and grow them with marketing they can measure, from WhatsApp and chatbot automation and CRM pipelines to paid ads, SEO, content, branding and websites. One accountable team, end to end.')
            . '<h2>Vision</h2>' . $P('To be the partner businesses trust to automate their busywork and grow with confidence.')
            . '<h2>Mission</h2>' . $P('To take repetitive work off teams with practical automation, and to turn marketing spend into tracked leads and sales.')
            . '<h2>Meet the founder</h2>' . $P('Noman Rashid founded Sky Mate Digital to help businesses take repetitive work off their team and grow with marketing they can measure.')
            . '<h2>What drives us</h2>' . $L(['Innovation', 'Integrity', 'Collaboration', 'Excellence']) . $cta];
    case '/services': return ['h1' => 'Automation, marketing and websites from one team', 'crumb' => 'Services', 'service' => null,
        'html' => $P('Automation, marketing and websites from one team, for service businesses, online stores, real estate, agencies and more.')
            . '<h2>Automation</h2><ul><li><a href="/services/ai-automation">AI &amp; business automation</a> — business automation in 60 minutes, AI assistants, WhatsApp and chatbot automation, Excel and workflow automation, CRM and lead pipelines, and e-commerce automation.</li></ul>'
            . '<h2>Marketing &amp; growth</h2><ul><li><a href="/services/paid-ads">Performance marketing &amp; paid ads</a> — Meta, Google and TikTok campaigns built around tracked leads and sales.</li>'
            . '<li><a href="/services/seo">SEO, AEO &amp; GEO</a> — get found in Google, featured answers and AI tools such as ChatGPT and Perplexity.</li>'
            . '<li><a href="/content-creation">Social media &amp; content</a> — content plans and creative made for each platform.</li>'
            . '<li><a href="/services/add-branding">Creative &amp; brand systems</a> — logos, visual identity and brand guidelines.</li></ul>'
            . '<h2>Web &amp; e-commerce</h2><ul><li><a href="/services/store-development">Websites &amp; online stores</a> — fast, mobile-first websites and Shopify stores with tracking, forms and chat wired in.</li>'
            . '<li><a href="/services/speed-optimization">Speed optimisation</a> — faster pages that pass Core Web Vitals.</li>'
            . '<li><a href="/services/cro">Conversion rate optimisation</a> — audits, A/B tests and UX fixes that turn more visitors into customers.</li></ul>' . $cta];
    case '/services/store-development': return ['h1' => 'Websites and online stores built to convert', 'crumb' => 'Websites & Online Stores',
        'service' => ['Website & Online Store Development', 'Fast, mobile-first websites and Shopify stores with tracking, forms, chat and automation wired in.'],
        'html' => $P('Fast, mobile-first websites and Shopify stores with tracking, forms, chat and automation wired in from day one.',
            'A website should do more than look good. We build business websites and Shopify stores for performance, conversions and growth, with custom design, integrations, marketing tools and automation that cut manual work.',
            'Every build ships with Google Analytics 4, Microsoft Clarity, Google Tag Manager, Meta Pixel and Google Search Console set up. We handle technical SEO and Core Web Vitals, and connect forms and chat to your CRM so no lead is missed.')
            . '<h2>What is included</h2>' . $L(['Business websites and landing pages', 'Custom Shopify store development', 'Premium theme customisation', 'Conversion-focused UI/UX design', 'Mobile-first responsive design', 'GA4, GTM and Meta Pixel setup', 'Technical SEO and Core Web Vitals', 'App, CRM and automation integration', 'Performance and security optimisation']) . $cta];
    case '/services/add-branding': return ['h1' => 'Brand identity people remember', 'crumb' => 'Branding',
        'service' => ['Brand Identity & Branding', 'Brand strategy, logo, colour, typography and guidelines that build trust.'],
        'html' => $P('Brand strategy, logo, colour, typography and guidelines that build trust and stay consistent everywhere your customers see you.',
            'Your brand is how customers see, remember and connect with your business. We create complete brand identities that communicate your values, set you apart from competitors and stay consistent across every touchpoint.')
            . '<h2>What is included</h2>' . $L(['Brand discovery and strategy', 'Brand positioning', 'Logo design', 'Colour palette development', 'Typography selection', 'Visual identity system', 'Packaging and label design', 'Brand guidelines', 'Social media branding kit'])
            . '<h2>Our branding process</h2>' . $L(['Brand discovery: your business, customers, competitors and market.', 'Strategy and identity: positioning, messaging, logo, colour palette, typography and visual identity system.', 'Brand launch: complete brand assets, guidelines and marketing materials.']) . $cta];
    case '/services/ai-automation': return ['h1' => 'Automate the busywork and reply in seconds', 'crumb' => 'AI & Business Automation',
        'service' => ['AI & Business Automation', 'AI assistants, WhatsApp and chatbot automation, workflows and CRM pipelines that take repetitive work off your team.'],
        'html' => $P('AI assistants, WhatsApp and chatbot automation, workflows and CRM pipelines that take repetitive work off your team.')
            . '<h2>What we automate</h2>' . $L(['Business automation in 60 minutes', 'AI assistants', 'WhatsApp automation', 'Chatbot automation', 'Excel and workflow automation', 'CRM and lead pipelines', 'E-commerce automation'])
            . '<h2>Business automation in 60 minutes</h2>' . $L(['Pick one task: the repetitive job that costs your team the most time.', 'We map it with you: the steps, the tools and what should happen at each step.', 'We switch it on, then give you a clear list of what to automate next.'])
            . '<h2>Case study: customer support automation for NoblTravel</h2>' . $P('NoblTravel, a high-volume e-commerce store, receives thousands of customer enquiries about orders, returns, product questions and post-purchase support. Our team designed and deployed a fully automated, AI-driven customer service system that handles large volumes of support requests in real time.') . $cta];
    case '/services/paid-ads': return ['h1' => 'Paid ads built around leads and sales', 'crumb' => 'Paid Ads',
        'service' => ['Performance Marketing & Paid Ads', 'Meta, Google, TikTok and LinkedIn campaigns with conversion tracking and leads sent to your CRM.'],
        'html' => $P('Meta, Google, TikTok and LinkedIn campaigns with proper tracking, so every lead lands in your CRM and you see what your budget returns.',
            'Every campaign includes conversion tracking with Google Analytics 4, Google Tag Manager, Microsoft Clarity, Meta Pixel and the Conversions API.')
            . '<h2>What is included</h2>' . $L(['Digital marketing strategy', 'Google Ads management', 'Meta Ads management', 'TikTok and LinkedIn advertising', 'Audience research and targeting', 'Conversion tracking setup', 'Landing page optimisation', 'Campaign optimisation and scaling']) . $cta];
    case '/portfolio': return ['h1' => 'Work we have launched', 'crumb' => 'Portfolio', 'service' => null,
        'html' => $P('Websites, online stores, automations and content we have shipped with clients across the globe.')
            . '<h2>Websites and online stores</h2>' . $L(['Kings Institute', 'Makaan', 'ZB Creators', 'Sell It Easy', 'IELTS PrepHub', 'Pak British Education'])
            . '<h2>Automation case study</h2>' . $P('NoblTravel: AI customer service automation for a high-volume e-commerce store.') . $cta];
    case '/contact-us': return ['h1' => "Let's automate your business", 'crumb' => 'Contact', 'service' => null,
        'html' => $P('Tell us what you want to automate or grow. Book a free call, send a message or chat with us on WhatsApp.')
            . '<h2>Book your free 60-minute automation call</h2>' . $P('On business days, we typically reply within 24 hours. We can sign an NDA before you share sensitive details.')];
    case '/content-creation': return ['h1' => 'Content Creation', 'crumb' => 'Content Creation', 'service' => null,
        'html' => '<h2>Brand Content</h2>' . $P('Brand content, presentations, logos, social media posts and ad creatives produced by Sky Mate Digital.')];

    case '/services/seo': return ['h1' => 'Get found in Google and in AI answers', 'crumb' => 'SEO, AEO & GEO',
        'service' => ['SEO, AEO & GEO', 'Technical SEO, on-page work, content and AEO, and off-page SEO so customers find you in Google, featured answers and AI tools.'],
        'html' => $P('Technical SEO, on-page work, content and AEO, and off-page SEO, so customers find you in Google, featured answers and tools like ChatGPT and Perplexity.')
            . '<h2>SEO, AEO and GEO</h2>' . $P('SEO is traditional Google optimisation. AEO, Answer Engine Optimisation, is about featured snippets, People Also Ask and voice search. GEO, Generative Engine Optimisation, is about being cited by AI tools such as ChatGPT and Perplexity. Sky Mate Digital handles all three, for every kind of business.')
            . '<h2>What is included</h2>' . $L(['Site speed and Core Web Vitals', 'Schema markup', 'Crawl budget optimisation', 'Mobile-first indexing', 'XML sitemap management', 'Service, product and category pages', 'Meta titles and descriptions', 'Internal linking strategy', 'FAQ schema and People Also Ask', 'Link building and local SEO'])
            . $P('We start with a free SEO audit to find your biggest opportunities.') . $cta];
    case '/services/speed-optimization': return ['h1' => 'Faster pages that keep visitors', 'crumb' => 'Speed Optimization',
        'service' => ['Website Speed Optimization', 'Speed optimisation for websites and online stores to pass Core Web Vitals and keep more visitors.'],
        'html' => $P("Slow websites and stores lose visitors and sales. Google's research found that 53% of mobile visitors leave a page that takes longer than 3 seconds to load, and Google uses Core Web Vitals as a ranking factor.")
            . '<h2>What is included</h2>' . $L(['PageSpeed Insights analysis', 'GTmetrix and WebPageTest testing', 'Core Web Vitals assessment', 'Image optimisation (WebP, lazy loading, compression)', 'CSS and JS minification and deferral', 'Critical CSS inlining', 'CDN and browser caching setup', 'Font optimisation and app cleanup'])
            . '<h2>Targets</h2>' . $L(['LCP under 2.5 seconds', 'CLS under 0.1', 'INP under 200ms']) . $cta];
    case '/services/cro': return ['h1' => 'Turn more visitors into customers', 'crumb' => 'CRO',
        'service' => ['Conversion Rate Optimization', 'CRO audits, A/B testing and UX fixes that turn more visitors into customers.'],
        'html' => $P('CRO raises the share of visitors who enquire, book or buy, without needing more traffic. Most online stores convert only 1 to 3% of their visitors.')
            . '<h2>What is included</h2>' . $L(['Heatmap analysis (Microsoft Clarity, Hotjar)', 'Session recording review', 'Funnel analysis', 'A/B testing of landing pages and checkout', 'Trust signals and social proof', 'Mobile UX optimisation', 'Cart abandonment reduction', 'Landing page testing'])
            . $P('We start with a free CRO audit to find your biggest conversion leaks.') . $cta];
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
        'image' => $site . '/og-image-v2.png', 'sameAs' => SMD_SAME_AS,
        'founder' => [['@type' => 'Person', 'name' => 'Noman Rashid', 'jobTitle' => 'Founder'], ['@type' => 'Person', 'name' => 'Furqan Ahmed', 'jobTitle' => 'CEO & Co-founder']]];
}
function smd_website_ld(string $site): array {
    return ['@context' => 'https://schema.org', '@type' => 'WebSite', '@id' => $site . '/#website', 'url' => $site . '/', 'name' => SMD_SITE_NAME,
        'inLanguage' => 'en', 'publisher' => ['@id' => $site . '/#organization']];
}

/** Visible FAQs of each page (same text as src/live/pages-v2.jsx), for FAQPage JSON-LD and the crawlable copy. */
function smd_page_faqs(string $path): array {
    $F = [
        '/services/add-branding' => [
            ['Why is branding important for a business?', 'Branding creates a memorable identity that helps customers recognise, trust and choose your business over competitors. A strong brand builds credibility and loyalty and supports long-term growth.'],
            ['What does a complete branding package include?', 'Brand strategy, logo design, colour palette, typography, visual identity, packaging concepts, stationery, social media branding, marketing collateral and brand guidelines.'],
            ['Can you redesign an existing brand?', 'Yes. We modernise your visual identity while keeping the recognition and trust you have already built with your customers.'],
            ['Will I receive editable source files?', 'Yes. You receive all final brand assets, including AI, EPS, SVG, PDF, PNG, JPG and print-ready files.'],
        ],
        '/services/paid-ads' => [
            ['Which advertising platforms do you manage?', 'Google Ads, Facebook, Instagram, YouTube, TikTok, LinkedIn, Microsoft Ads (Bing), Pinterest, Google Shopping, Performance Max, and Display and Remarketing.'],
            ['How do you measure campaign success?', 'We use Google Analytics 4, Google Tag Manager, Microsoft Clarity, Meta Pixel, the Conversions API and conversion tracking to measure clicks, leads, sales, cost per acquisition and return on ad spend.'],
            ['Do you run ads for online stores too?', 'Yes. We run Shopping ads, dynamic product ads, catalogue sales, Performance Max and remarketing for Shopify and WooCommerce stores, as well as lead generation for service businesses.'],
            ['Will I receive regular reports?', 'Yes. You get clear monthly reports on impressions, clicks, conversions, revenue, ROAS, CPA and audience insights, with recommendations for what to do next.'],
            ['Is ad spend included in your fee?', 'No. Advertising spend is paid by you directly to the ad platforms.'],
        ],
        '/services/ai-automation' => [
            ['What is Business Automation in 60 Minutes?', 'A focused session: you pick one repetitive task, we map it with you and switch on an automation that handles it, using tools such as n8n, Make, Zapier, WhatsApp and your CRM. Typical first automations are WhatsApp auto-replies, website form to CRM alerts, booking reminders and self-updating reports.'],
            ['Which tools do you use?', 'n8n, Make, Zapier, WhatsApp Business, Google Gemini and other AI models, GoHighLevel and custom CRMs, Google Sheets and Excel, Shopify and the tools you already run on.'],
            ['Do you build AI chatbots and assistants?', 'Yes. We build AI assistants and website and WhatsApp chatbots trained on your services. They answer questions, capture lead details, book calls and hand off to your team when a person is needed.'],
            ['Can automation work with my CRM?', 'Yes. We connect forms, chat, WhatsApp, ads and calendars to GoHighLevel or a custom CRM, so every lead is logged, alerted and followed up.'],
            ['Is automation only for e-commerce?', 'No. We automate service businesses, real estate, agencies, online stores and other industries.'],
        ],
    ];
    return $F[$path] ?? [];
}
