<?php
// SEO / AEO / GEO helpers: homepage JSON-LD @graph, direct-answer FAQ data and crawlable <noscript> summary.
// All facts come from the site's own copy. Included by render.php. Added 2026-12-26.
declare(strict_types=1);
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'seo-geo.php') { http_response_code(404); exit; }

const SMD_CALENDLY = 'https://calendly.com/smdigital7019/new-meeting';

/** Direct-answer Q&A pairs used by FAQPage JSON-LD, the <noscript> block and llms.txt. */
function smd_faq_items(): array {
    return [
    ['What does Sky Mate Digital do?', 'Sky Mate Digital is an AI Automation and Digital Marketing Agency serving clients in Pakistan, the UAE and worldwide. It automates businesses and helps them grow: AI assistants, WhatsApp and chatbot automation, Excel and workflow automation, CRM and lead pipelines, e-commerce automation, performance marketing and paid ads, SEO, AEO and GEO, social media and content strategy, creative and brand systems, and high-converting websites and online stores. It works with businesses in every industry.'],
    ['Where is Sky Mate Digital based?', 'Sky Mate Digital is based in Bahawalpur, Pakistan and serves clients worldwide. Its office is at Office No. 89, Lane 7, Sector D, DHA Bahawalpur, Bahawalpur, Pakistan. You can reach the team on WhatsApp (UAE) at +971 58 862 1413, by phone in Pakistan at +92 300 0968859, or by email at contact@skymatedigital.com.'],
    ['What is Business Automation in 60 Minutes?', 'Business Automation in 60 Minutes is a focused session with Sky Mate Digital: you pick one repetitive task, the team maps it with you and switches on an automation that handles it, using tools such as n8n, Make, Zapier, WhatsApp and your CRM. Typical first automations are WhatsApp auto-replies, website form to CRM alerts, booking reminders and self-updating reports. You can book a free call on Calendly.'],
    ['How does Sky Mate Digital\'s project process work?', 'The process has five steps: a discovery call, scope and strategy, design and wireframes, build and iterate with live previews, and launch and support. On business days the team typically replies to enquiries within 24 hours.'],
    ['Does Sky Mate Digital offer AI and CRM automation?', 'Yes. Sky Mate Digital builds AI assistants, website and WhatsApp chatbots, n8n, Make and Zapier workflows, GoHighLevel and custom CRM pipelines, and automated lead capture, alerts, bookings and follow-ups. One implementation automated customer support for NoblTravel, a high-volume e-commerce store.'],
    ['Does Sky Mate Digital provide SEO, AEO and GEO services?', 'Yes. Sky Mate Digital provides SEO for Google, AEO (Answer Engine Optimization) for featured snippets, People Also Ask and voice search, and GEO (Generative Engine Optimization) for AI citations in tools such as ChatGPT and Perplexity. The work covers technical SEO, on-page optimization, content and FAQ schema, and off-page SEO, and starts with a free SEO audit.'],
    ['Does Sky Mate Digital run paid ads?', 'Yes. Sky Mate Digital runs performance marketing and paid ads across Meta, Google and TikTok, with conversion tracking through Google Tag Manager and GA4 and leads sent straight into your CRM.'],
    ['How can I book a free consultation with Sky Mate Digital?', 'You can book a free strategy call on Calendly at https://calendly.com/smdigital7019/new-meeting, send the contact form at https://skymatedigital.com/contact-us, email contact@skymatedigital.com, or message the team on WhatsApp at +971 58 862 1413. You can also request a free quote through the Sky Mate Digital Assistant chat on the website.'],
    ['Does Sky Mate Digital only work with e-commerce brands?', 'No. Sky Mate Digital works with service businesses, real estate, agencies, online stores and other industries. E-commerce and online store development is one service among many.'],
    ['Who founded Sky Mate Digital?', 'Sky Mate Digital was founded by Noman Rashid, who leads the agency\'s automation, paid media and growth work.'],
    ];
}

/** Services offered (home page and service pages). */
function smd_service_catalog(string $site): array {
    return [
        ['Business Automation in 60 Minutes', '/', 'A focused session where one repetitive task is mapped and an automation is switched on to handle it.'],
        ['AI Assistants & Chatbot Automation', '/services/ai-automation', 'AI assistants and website chatbots that answer questions, qualify leads and book calls.'],
        ['WhatsApp Automation', '/services/ai-automation', 'Instant replies, lead capture, reminders and follow-ups on WhatsApp Business.'],
        ['Excel & Workflow Automation', '/services/ai-automation', 'Reports, sheets and approvals that update themselves with n8n, Make or Zapier.'],
        ['CRM & Lead Pipelines', '/services/ai-automation', 'Every lead logged, tracked and followed up in GoHighLevel or a custom CRM.'],
        ['E-commerce Automation', '/services/ai-automation', 'Order updates, cart recovery and AI customer support flows for online stores.'],
        ['Performance Marketing & Paid Ads', '/services/paid-ads', 'Meta, Google and TikTok campaigns built around tracked leads and sales.'],
        ['SEO, AEO & GEO', '/services/seo', 'Technical SEO, on-page work, AEO and GEO so more customers find you in Google and AI answers.'],
        ['Social Media & Content Strategy', '/content-creation', 'Content plans and creative made for each platform and audience.'],
        ['Creative & Brand Systems', '/services/add-branding', 'Logos, visual identity and brand guidelines that build trust.'],
        ['High-Converting Website Development', '/services/store-development', 'Fast, mobile-first websites with tracking, forms and chat wired in.'],
        ['E-commerce / Online Store Development', '/services/store-development', 'Shopify and online stores designed to sell, with speed and CRO built in.'],
    ];
}

/** Homepage JSON-LD @graph: Organization/ProfessionalService, WebSite, OfferCatalog, FAQPage. */
function smd_home_graph(string $site, array $org): array {
    $org['@type'] = ['Organization', 'ProfessionalService'];
    $org['description'] = 'Sky Mate Digital is an AI Automation and Digital Marketing Agency serving clients in Pakistan, the UAE and worldwide. It automates businesses and helps them excel with AI assistants, WhatsApp and workflow automation, CRM pipelines, paid ads, SEO, AEO and GEO, content, branding, websites and online stores, for businesses in every industry.';
    $org['areaServed'] = [
        ['@type' => 'Country', 'name' => 'United Arab Emirates'],
        ['@type' => 'City', 'name' => 'Dubai'],
        ['@type' => 'Country', 'name' => 'Pakistan'],
        'Worldwide',
    ];
    $org['knowsAbout'] = ['Business automation', 'AI assistants', 'WhatsApp automation', 'Chatbot automation', 'Workflow automation', 'n8n', 'CRM automation', 'Performance marketing', 'Paid ads', 'SEO', 'Answer Engine Optimization (AEO)', 'Generative Engine Optimization (GEO)', 'Social media marketing', 'Branding', 'Website development', 'E-commerce development'];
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
        . '<h2>Sky Mate Digital: AI Automation &amp; Digital Marketing Agency Serving Pakistan, the UAE &amp; Worldwide</h2>'
        . '<p>Sky Mate Digital automates businesses and helps them excel. Founded by Noman Rashid, the agency serves clients in Pakistan, the UAE and worldwide. It builds AI assistants, WhatsApp and workflow automation and CRM pipelines, and runs paid ads, SEO, AEO, GEO and content, for businesses in every industry worldwide.</p>'
        . '<h3>Services</h3><ul>';
    foreach (smd_service_catalog($site) as [$name, $path, $desc]) $o .= '<li><a href="' . h($path) . '">' . h($name) . '</a>: ' . h($desc) . '</li>';
    $o .= '</ul><h3>Contact</h3><ul>'
        . '<li>Email: <a href="mailto:' . SMD_CONTACT_EMAIL . '">' . SMD_CONTACT_EMAIL . '</a></li>'
        . '<li>WhatsApp (UAE): <a href="tel:+971588621413">+971 58 862 1413</a></li>'
        . '<li>Phone (Pakistan): <a href="tel:+923000968859">+92 300 0968859</a></li>'
        . '<li>Office: Office No. 89, Lane 7, Sector D, DHA Bahawalpur, Bahawalpur, Pakistan</li>'
        . '<li>Book a free consultation: <a href="' . SMD_CALENDLY . '">' . SMD_CALENDLY . '</a></li>'
        . '<li><a href="/contact-us">Contact form</a></li></ul>'
        . '<h3>Frequently asked questions</h3><dl>';
    foreach (smd_faq_items() as [$q, $a]) $o .= '<dt>' . h($q) . '</dt><dd>' . h($a) . '</dd>';
    return $o . '</dl></section></noscript>';
}
