/** @jsxRuntime classic */
/** @jsx h */
/** @jsxFrag F */
// Sky Mate Digital inner pages (Dec 2026 redesign): About, Services, service pages, AI automation,
// Portfolio and Contact. Same blue & white system as home-v2.jsx (classes sm2-*), plus page parts (sm3-*).
// Content is the site's own: nothing here invents clients, numbers or testimonials.
import "./pages-v2.css";
import {
  initShared, getSafe, startLenis, scrollToId, Reveal, Magnetic, TiltCard, Counter, Icon, SERVICE_GROUPS,
  Founder, Booking, HowWeWork, ToolMarquee, waLink, CALENDLY_URL, openChat,
} from "./home-v2.jsx";

let h, F, R, Link;
const useS = (v) => R.useState(v);
const useE = (f, d) => R.useEffect(f, d);

// Internal links use the router's Link when app.js passes it, so pages switch without a reload.
function A({ to, className, children, ...rest }) {
  if (Link && to && to.startsWith("/") && !to.startsWith("//")) return h(Link, { to, className, ...rest }, children);
  return <a href={to} className={className} {...rest}>{children}</a>;
}

// Browser-tab titles, kept in step with public/api/render.php (which serves them to crawlers).
const TITLES = {
  "/about": "About Sky Mate Digital | AI Automation & Marketing Agency",
  "/services": "Services | AI Automation, Paid Ads, SEO & Websites | Sky Mate Digital",
  "/contact-us": "Contact Sky Mate Digital | Book a Free 60-Min Automation Call",
  "/portfolio": "Portfolio | Websites, Automation & Content | Sky Mate Digital",
  "/services/store-development": "Website & Online Store Development | Sky Mate Digital",
  "/services/add-branding": "Branding & Brand Identity | Sky Mate Digital",
  "/services/ai-automation": "AI & Business Automation Services for Clients Worldwide | Sky Mate Digital",
  "/services/paid-ads": "Paid Ads & Performance Marketing | Sky Mate Digital",
  "/services/seo": "SEO, AEO & GEO Services | Sky Mate Digital",
  "/services/speed-optimization": "Website Speed Optimization | Sky Mate Digital",
  "/services/cro": "Conversion Rate Optimization (CRO) | Sky Mate Digital",
};
function usePageSetup() {
  useE(() => {
    const ttl = TITLES[window.location.pathname.replace(/\/+$/, "")];
    if (ttl) document.title = ttl;
    if (!window.location.hash) window.scrollTo(0, 0);
    startLenis();
    const hash = window.location.hash && window.location.hash.slice(1);
    const t = setTimeout(() => { if (hash) scrollToId(hash); }, 350);
    return () => clearTimeout(t);
  }, []);
}

// ---- Shared page parts ---------------------------------------------------------------------------
function PageHero({ eyebrow, title, accent, lead, kind = "auto", chips, primary, secondary, images }) {
  const [ready, setReady] = useS(false);
  useE(() => { const r = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(r); }, []);
  const p = primary || { label: "Book Free 60-Min Automation Call", href: "/contact-us#book" };
  const s = secondary || { label: "WhatsApp Us", href: waLink(), wa: true };
  return (
    <section className={`sm2-hero sm3-hero ${ready ? "sm2-ready sm3-ready" : ""}`}>
      <div className="sm2-hero-bg" aria-hidden="true">
        <div className="sm2-glow sm2-g1" data-parallax="0.12" />
        <div className="sm2-glow sm2-g2" data-parallax="-0.08" />
        <div className="sm2-hero-grid" />
      </div>
      <div className="sm2-wrap sm2-hero-in">
        <div className="sm3-hero-copy">
          <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> {eyebrow}</p>
          <h1 className="sm2-h1 sm3-h1">{title} {accent ? <span className="sm2-grad">{accent}</span> : null}</h1>
          {lead ? <p className="sm2-lead">{lead}</p> : null}
          <div className="sm2-cta-row">
            <Magnetic href={p.href} className="sm2-btn-primary">{p.label} <Icon n="arrow" size={18} /></Magnetic>
            <Magnetic href={s.href} target={s.wa ? "_blank" : undefined} rel={s.wa ? "noopener noreferrer" : undefined} className="sm2-btn-ghost">
              {s.wa ? <Icon n="wa" size={18} /> : null} {s.label}
            </Magnetic>
          </div>
        </div>
        <HeroVisual kind={kind} chips={chips} images={images} />
      </div>
    </section>
  );
}

// Code-drawn hero visuals: one per kind of page, no stock photos.
function HeroVisual({ kind, chips, images }) {
  return (
    <div className={`sm3-vis sm3-vis-${kind}`} aria-hidden="true">
      <div className="sm3-vis-card">
        <div className="sm3-vis-top"><span /><span /><span /><b>{VIS_TITLE[kind] || "skymate · live"}</b></div>
        <div className="sm3-vis-body">{renderVis(kind, images)}</div>
        {chips && chips.length ? (
          <div className="sm3-chips">
            {chips.map((c, i) => (
              <span key={c} className="sm3-chip" style={{ animationDelay: `${0.5 + i * 0.7}s` }}><Icon n="check" size={14} /> {c}</span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
const VIS_TITLE = {
  auto: "automation run", web: "site preview", brand: "brand system", seo: "search & AI answers",
  speed: "page speed", cro: "conversion funnel", ads: "campaign dashboard", about: "sky mate digital",
  work: "recent launches", contact: "new conversation", services: "your growth stack",
};
function renderVis(kind, images) {
  switch (kind) {
    case "web":
      return (
        <div className="sm3-web">
          <div className="sm3-web-nav"><i /><i /><i /><em /></div>
          <div className="sm3-web-hero"><i className="sm3-w70" /><i className="sm3-w50" /><em>Shop now</em></div>
          <div className="sm3-web-grid">{[0, 1, 2].map((k) => <div key={k} style={{ animationDelay: `${k * 0.25}s` }}><span /><i /><i className="sm3-w50" /></div>)}</div>
        </div>
      );
    case "brand":
      return (
        <div className="sm3-brand">
          <div className="sm3-brand-mark">S</div>
          <div className="sm3-brand-sw">{["#060D1F", "#1D4ED8", "#2563EB", "#38BDF8", "#F8FAFC"].map((c, k) => <span key={c} style={{ background: c, animationDelay: `${k * 0.15}s` }} />)}</div>
          <div className="sm3-brand-type"><b>Aa</b><span><i className="sm3-w70" /><i className="sm3-w50" /></span></div>
        </div>
      );
    case "seo":
      return (
        <div className="sm3-seo">
          <div className="sm3-seo-bar"><Icon n="search" size={14} /> <span>best automation agency in dubai</span></div>
          <div className="sm3-seo-ai"><b><Icon n="bot" size={14} /> AI answer</b><i /><i className="sm3-w70" /><small>Cited: your website</small></div>
          {[1, 2].map((k) => <div key={k} className="sm3-seo-res" style={{ animationDelay: `${k * 0.3}s` }}><em>#{k}</em><span><i className="sm3-w70" /><i /></span></div>)}
        </div>
      );
    case "speed":
      return (
        <div className="sm3-speed">
          <svg viewBox="0 0 120 70" className="sm3-gauge"><path d="M10 64a50 50 0 0 1 100 0" className="sm3-g-bg" /><path d="M10 64a50 50 0 0 1 100 0" className="sm3-g-fg" /></svg>
          <div className="sm3-speed-n">Fast<small>goal</small></div>
          <div className="sm3-speed-m"><span>LCP <b>&lt; 2.5s</b></span><span>CLS <b>&lt; 0.1</b></span><span>INP <b>&lt; 200ms</b></span></div>
        </div>
      );
    case "cro":
      return (
        <div className="sm3-cro">
          {[["Visitors", 100], ["Product views", 72], ["Add to cart", 44], ["Checkout", 30]].map(([l, w], k) => (
            <div key={l} className="sm3-cro-row"><span>{l}</span><i style={{ "--w": `${w}%`, animationDelay: `${k * 0.2}s` }} /></div>
          ))}
        </div>
      );
    case "ads":
      return (
        <div className="sm3-ads">
          <div className="sm3-ads-bars">{[30, 45, 40, 62, 58, 78, 90].map((v, k) => <i key={k} style={{ "--v": `${v}%`, animationDelay: `${k * 0.12}s` }} />)}</div>
          <div className="sm3-ads-leg"><span><em className="sm3-c1" /> Meta</span><span><em className="sm3-c2" /> Google</span><span><em className="sm3-c3" /> TikTok</span></div>
        </div>
      );
    case "work":
      return (
        <div className="sm3-workvis">{[0, 1, 2, 3].map((k) => (
          <div key={k} style={{ animationDelay: `${k * 0.3}s` }}>
            {images && images[k] ? <img src={images[k].image} alt="" loading="eager" decoding="async" /> : <><i className="sm3-w70" /><i className="sm3-w50" /></>}
          </div>
        ))}</div>
      );
    case "contact":
      return (
        <div className="sm3-chat">
          <p className="sm3-bub sm3-them">Hi! Can you automate our WhatsApp replies?</p>
          <p className="sm3-bub sm3-us">Yes. Book a free 60-minute call and we will map it with you.</p>
          <p className="sm3-bub sm3-them sm3-typing"><i /><i /><i /></p>
        </div>
      );
    default:
      return (
        <div className="sm3-flow">
          {[["Lead in", "chat"], ["AI reply", "bot"], ["CRM", "db"], ["Booked", "cal"]].map(([t, i], k) => (
            <span key={t} className="sm3-node" style={{ animationDelay: `${k * 0.45}s` }}><Icon n={i} size={16} /> {t}</span>
          ))}
        </div>
      );
  }
}

function Head({ eyebrow, title, accent, sub, center, dark }) {
  return (
    <Reveal className={`sm2-sec-head ${center ? "sm2-center" : ""}`}>
      <p className={`sm2-eyebrow ${dark ? "sm2-on-dark" : ""}`}><span className="sm2-dot" /> {eyebrow}</p>
      <h2 className={`sm2-h2 ${dark ? "sm2-on-dark" : ""}`}>{title} {accent ? <span className="sm2-grad">{accent}</span> : null}</h2>
      {sub ? <p className={`sm2-sub ${dark ? "sm2-on-dark" : ""}`}>{sub}</p> : null}
    </Reveal>
  );
}

function Checklist({ items }) {
  return (
    <div className="sm3-checks">
      {items.map((t, i) => (
        <Reveal key={t} delay={Math.min(i, 8) * 0.04} className="sm3-check"><span><Icon n="check" size={15} /></span>{t}</Reveal>
      ))}
    </div>
  );
}

function Steps({ steps }) {
  return (
    <div className="sm3-steps">
      {steps.map((s, i) => (
        <Reveal key={s.t} delay={i * 0.08}>
          <TiltCard className="sm3-step">
            <em>{String(i + 1).padStart(2, "0")}</em><b>{s.t}</b><p>{s.d}</p>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

function Faq({ items }) {
  const [open, setOpen] = useS(0);
  return (
    <div className="sm3-faq">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={Math.min(i, 6) * 0.05} className={`sm3-faq-i ${open === i ? "sm3-open" : ""}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span><i aria-hidden="true">+</i>
          </button>
          <div className="sm3-faq-a"><p>{f.a}</p></div>
        </Reveal>
      ))}
    </div>
  );
}

function CtaBand({ title = "Ready to automate part of your business?", text = "Book a free 60-minute call. We will pick one task, map it with you and show you what to automate next." }) {
  return (
    <section className="sm3-cta-sec">
      <div className="sm2-wrap">
        <Reveal curtain className="sm3-cta">
          <div className="sm2-hero-grid" aria-hidden="true" />
          <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> Free strategy call</p>
          <h2 className="sm2-h2 sm2-on-dark">{title}</h2>
          <p className="sm2-sub sm2-on-dark">{text}</p>
          <div className="sm2-cta-row">
            <Magnetic href="/contact-us#book" className="sm2-btn-primary">Book Free 60-Min Automation Call <Icon n="arrow" size={18} /></Magnetic>
            <Magnetic href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="sm2-btn-ghost"><Icon n="cal" size={18} /> Open Calendly</Magnetic>
            <Magnetic href={waLink()} target="_blank" rel="noopener noreferrer" className="sm2-btn-ghost"><Icon n="wa" size={18} /> WhatsApp</Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const EXTRA_LINKS = [
  { t: "AI & Business Automation", d: "AI assistants, WhatsApp and chatbot automation, workflows and CRM pipelines.", i: "bolt", href: "/services/ai-automation" },
  { t: "Speed Optimisation", d: "Faster pages that pass Core Web Vitals and keep more visitors.", i: "bolt", href: "/services/speed-optimization" },
  { t: "Conversion Rate Optimisation", d: "Audits, A/B tests and UX fixes that turn more visitors into customers.", i: "flow", href: "/services/cro" },
];
function Related({ slugs }) {
  const all = [...EXTRA_LINKS, ...SERVICE_GROUPS.flatMap((g) => g.items)];
  const pick = slugs.map((s) => all.find((x) => x.href === s)).filter(Boolean);
  if (!pick.length) return null;
  return (
    <div className="sm2-svc-grid sm3-related">
      {pick.map((s, i) => (
        <Reveal key={s.t} delay={i * 0.06}>
          <TiltCard as="a" href={s.href} className="sm2-svc">
            <span className="sm2-svc-ic"><Icon n={s.i} size={22} /></span>
            <b>{s.t}</b><p>{s.d}</p>
            <span className="sm2-svc-more">Learn more <Icon n="arrow" size={16} /></span>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

function WorkGrid({ items, limit }) {
  const list = (items || []).slice(0, limit || 999);
  return (
    <div className="sm2-work sm3-work">
      {list.map((w, i) => (
        <Reveal key={w.id || w.alt} delay={(i % 4) * 0.06}>
          <TiltCard as="a" href={w.href} target="_blank" rel="noopener noreferrer" className="sm2-workcard">
            <img src={w.image} alt={`${w.alt} website by Sky Mate Digital`} loading="lazy" decoding="async" />
            <span>{w.alt} <small>View live site ↗</small></span>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

function Shell({ children }) {
  usePageSetup();
  const Safe = getSafe();
  return <div className="sm2 sm3">{R.Children.map(children, (c, i) => (c ? <Safe name={`page-${i}`}>{c}</Safe> : null))}</div>;
}

// ---- Service pages (real content from the existing pages, broadened from Shopify-only wording) ------
const SERVICE_PAGES = {
  "store-development": {
    eyebrow: "Web & E-commerce", kind: "web", title: "Websites and online stores", accent: "built to convert",
    lead: "Fast, mobile-first websites and Shopify stores with tracking, forms, chat and automation wired in from day one.",
    chips: ["Design approved", "Store built and tested", "GA4, GTM and Meta Pixel live", "Forms and chat sent to your CRM"],
    introTitle: "More than a good-looking site",
    intro: [
      "A website should do more than look good. We build business websites and Shopify stores for performance, conversions and growth, with custom design, integrations, marketing tools and automation that cut manual work.",
      "Every build ships with Google Analytics 4, Microsoft Clarity, Google Tag Manager, Meta Pixel and Google Search Console set up. We handle technical SEO and Core Web Vitals, and connect forms and chat to your CRM so no lead is missed.",
    ],
    includes: ["Business websites and landing pages", "Custom Shopify store development", "Premium theme customisation", "Conversion-focused UI/UX design", "Mobile-first responsive design", "GA4, GTM and Meta Pixel setup", "Technical SEO and Core Web Vitals", "App, CRM and automation integration", "Performance and security optimisation"],
    steps: [
      { t: "Discover", d: "We learn your business, customers and goals, and agree the pages, features and integrations you need." },
      { t: "Design", d: "Wireframes and designs for your approval before we build, so structure and look are settled early." },
      { t: "Build and launch", d: "We build, connect tracking, forms, chat and CRM, test on every device and launch." },
    ],
    showWork: true,
    related: ["/services/seo", "/services/speed-optimization", "/services/cro"],
    ctaTitle: "Build a site that sells, not just one that looks good.",
  },
  "add-branding": {
    eyebrow: "Creative & Brand", kind: "brand", title: "Brand identity", accent: "people remember",
    lead: "Brand strategy, logo, colour, typography and guidelines that build trust and stay consistent everywhere your customers see you.",
    chips: ["Brand discovery", "Logo and colour system", "Typography and guidelines", "Launch-ready assets"],
    introTitle: "Your brand is more than a logo",
    intro: [
      "Your brand is how customers see, remember and connect with your business. We create complete brand identities that communicate your values, set you apart from competitors and stay consistent across every touchpoint.",
      "Whether you are launching a new business or refreshing an existing one, we deliver logo design, colour palettes, typography, packaging, stationery, social media assets, marketing collateral and brand guidelines, ready for your website, online store, campaigns and print.",
    ],
    includes: ["Brand discovery and strategy", "Brand positioning", "Logo design", "Colour palette development", "Typography selection", "Visual identity system", "Packaging and label design", "Brand guidelines", "Social media branding kit"],
    steps: [
      { t: "Brand discovery", d: "We study your business, customers, competitors and market to build a strong foundation." },
      { t: "Strategy and identity", d: "Positioning, messaging, logo, colour palette, typography and the full visual identity system." },
      { t: "Brand launch", d: "Complete brand assets, guidelines and marketing materials, ready for print, digital and online stores." },
    ],
    tools: [["Adobe Illustrator", "Vector design for scalable logos, brand assets, icons and identity systems."], ["Adobe Photoshop", "Image editing and mockups for brand presentations, packaging visuals and marketing materials."]],
    faqs: [
      { q: "Why is branding important for a business?", a: "Branding creates a memorable identity that helps customers recognise, trust and choose your business over competitors. A strong brand builds credibility and loyalty and supports long-term growth." },
      { q: "What does a complete branding package include?", a: "Brand strategy, logo design, colour palette, typography, visual identity, packaging concepts, stationery, social media branding, marketing collateral and brand guidelines." },
      { q: "Can you redesign an existing brand?", a: "Yes. We modernise your visual identity while keeping the recognition and trust you have already built with your customers." },
      { q: "Will I receive editable source files?", a: "Yes. You receive all final brand assets, including AI, EPS, SVG, PDF, PNG, JPG and print-ready files." },
    ],
    extraLink: { to: "/content-creation", label: "See our content and design work" },
    related: ["/content-creation", "/services/store-development", "/services/paid-ads"],
    ctaTitle: "Build a brand customers trust, remember and recommend.",
  },
  seo: {
    eyebrow: "SEO / AEO / GEO", kind: "seo", title: "Get found in Google", accent: "and in AI answers",
    lead: "Technical SEO, on-page work, content and AEO, and off-page SEO, so customers find you in Google, featured answers and tools like ChatGPT and Perplexity.",
    chips: ["Technical SEO fixed", "Pages optimised", "FAQ and schema added", "Cited in AI answers"],
    introTitle: "Search has changed. We cover all three.",
    intro: [
      "SEO is traditional Google optimisation. AEO, Answer Engine Optimisation, is about featured snippets, People Also Ask and voice search. GEO, Generative Engine Optimisation, is about being cited by AI tools such as ChatGPT and Perplexity. Sky Mate Digital handles all three, for service businesses, online stores and every other kind of business.",
      "We work on technical SEO (site speed and Core Web Vitals, schema markup, crawl budget, mobile-first indexing and XML sitemaps), on-page SEO (service, product and category pages, meta titles and descriptions, URL structure and internal linking), content and AEO (blog content for featured snippets, FAQ schema and voice search) and off-page SEO (link building, digital PR and local SEO).",
    ],
    pillars: [
      ["SEO", "Rank in Google with a fast, well-structured site and pages that match what people search for."],
      ["AEO", "Win featured snippets, People Also Ask boxes and voice answers with clear, structured answers."],
      ["GEO", "Get cited by AI tools such as ChatGPT and Perplexity with entity-rich content and schema."],
    ],
    includes: ["Site speed and Core Web Vitals", "Schema markup", "Crawl budget optimisation", "Mobile-first indexing", "XML sitemap management", "Service, product and category pages", "Meta titles and descriptions", "Internal linking strategy", "FAQ schema and People Also Ask", "Link building and local SEO"],
    steps: [
      { t: "Free SEO audit", d: "We find your biggest opportunities across technical, on-page, content and off-page SEO." },
      { t: "Fix and optimise", d: "Technical fixes, page optimisation, schema and FAQs, in the order that moves results first." },
      { t: "Grow and report", d: "Content and links that build authority, with clear reporting on rankings, traffic and leads." },
    ],
    related: ["/services/speed-optimization", "/services/store-development", "/services/paid-ads"],
    ctaTitle: "Find out where your site is losing search traffic.",
    ctaText: "Book a free call and we will start with a free SEO audit of your site.",
  },
  "speed-optimization": {
    eyebrow: "Speed optimisation", kind: "speed", title: "Faster pages", accent: "that keep visitors",
    lead: "Slow websites and stores lose visitors and sales. We find what is slowing your site down and fix it.",
    chips: ["Speed audit done", "Images and code optimised", "Caching and CDN set", "Core Web Vitals passed"],
    introTitle: "Every second costs you",
    intro: [
      "Google's research found that 53% of mobile visitors leave a page that takes longer than 3 seconds to load, and Google uses Core Web Vitals as a ranking factor. Faster pages keep more of the traffic you already paid for.",
      "The usual causes are unoptimised images, too many apps or plugins, render-blocking CSS and JavaScript, slow theme code, no CDN and no caching. We audit with PageSpeed Insights, GTmetrix, WebPageTest and Core Web Vitals data, then fix what we find: image optimisation, CSS and JS minification and deferral, critical CSS, a CDN, browser and server caching, font loading and app cleanup.",
    ],
    pillars: [["LCP under 2.5s", "The main content loads fast."], ["CLS under 0.1", "Nothing jumps around while the page loads."], ["INP under 200ms", "The page reacts quickly when people tap or click."]],
    includes: ["PageSpeed Insights analysis", "GTmetrix and WebPageTest testing", "Core Web Vitals assessment", "Image optimisation (WebP, lazy loading, compression)", "CSS and JS minification and deferral", "Critical CSS inlining", "CDN and browser caching setup", "Font optimisation and app cleanup"],
    steps: [
      { t: "Free speed audit", d: "We measure your pages and show you exactly what is slowing them down." },
      { t: "Fix", d: "We optimise images, code, fonts, apps and caching, starting with the biggest wins." },
      { t: "Verify", d: "We re-test against Core Web Vitals so you can see the difference." },
    ],
    related: ["/services/cro", "/services/seo", "/services/store-development"],
    ctaTitle: "Get a clear roadmap to a faster site.",
    ctaText: "Book a free call and we will start with a free speed audit.",
  },
  cro: {
    eyebrow: "Conversion rate optimisation", kind: "cro", title: "Turn more visitors", accent: "into customers",
    lead: "CRO raises the share of visitors who enquire, book or buy, without needing more traffic.",
    chips: ["Heatmaps reviewed", "Drop-off points found", "A/B tests running", "Pages improved"],
    introTitle: "Fix the leaks before you buy more traffic",
    intro: [
      "Most online stores convert only 1 to 3% of their visitors, which leaves the rest of the traffic you paid for on the table. CRO compounds over time and is driven by heatmaps, session recordings and A/B testing, not guesswork.",
      "We run a CRO audit (Microsoft Clarity or Hotjar heatmaps, session recordings, funnel analysis, competitor benchmarking and a mobile UX review), A/B test landing pages, product pages, checkout, CTAs and pricing, and improve UX with trust signals, social proof, a better mobile experience and cart abandonment fixes.",
    ],
    includes: ["Heatmap analysis (Microsoft Clarity, Hotjar)", "Session recording review", "Funnel analysis", "A/B testing of landing pages and checkout", "Trust signals and social proof", "Mobile UX optimisation", "Cart abandonment reduction", "Landing page testing"],
    steps: [
      { t: "Free CRO audit", d: "We find where visitors drop off and why, using real behaviour data." },
      { t: "Test", d: "We design and run A/B tests on the pages that already get traffic." },
      { t: "Improve", d: "We roll out the winners and keep testing the next biggest leak." },
    ],
    related: ["/services/speed-optimization", "/services/paid-ads", "/services/store-development"],
    ctaTitle: "Find your biggest conversion leaks.",
    ctaText: "Book a free call and we will start with a free CRO audit.",
  },
  "paid-ads": {
    eyebrow: "Performance marketing", kind: "ads", title: "Paid ads built around", accent: "leads and sales",
    lead: "Meta, Google, TikTok and LinkedIn campaigns with proper tracking, so every lead lands in your CRM and you see what your budget returns.",
    chips: ["Tracking set up", "Campaigns launched", "Leads sent to your CRM", "Weekly optimisation"],
    introTitle: "Invest smarter, not just more",
    intro: [
      "Good advertising is about reaching the right audience with the right message, not spending more. We plan, launch and scale campaigns across Google, Meta, LinkedIn, TikTok and Microsoft Ads, built to raise conversions and lower your cost per lead or sale.",
      "Every campaign includes conversion tracking with Google Analytics 4, Google Tag Manager, Microsoft Clarity, Meta Pixel and the Conversions API. With A/B testing, landing page work and clear reporting, you can see which campaigns bring leads and sales.",
    ],
    includes: ["Digital marketing strategy", "Google Ads management", "Meta Ads management", "TikTok and LinkedIn advertising", "Audience research and targeting", "Conversion tracking setup", "Landing page optimisation", "Campaign optimisation and scaling"],
    steps: [
      { t: "Strategy and research", d: "We study your business, competitors, audience and goals to build the plan." },
      { t: "Campaign launch", d: "We set up tracking, build campaigns and creatives, and launch on the right platforms." },
      { t: "Optimise and scale", d: "Audience refinement, A/B tests and bid changes to improve results over time." },
    ],
    platforms: "Google Ads · Facebook Ads · Instagram Ads · YouTube Ads · TikTok Ads · LinkedIn Ads · Microsoft Ads (Bing) · Pinterest Ads · Google Shopping · Performance Max · Display & Remarketing",
    faqs: [
      { q: "Which advertising platforms do you manage?", a: "Google Ads, Facebook, Instagram, YouTube, TikTok, LinkedIn, Microsoft Ads (Bing), Pinterest, Google Shopping, Performance Max, and Display and Remarketing." },
      { q: "How do you measure campaign success?", a: "We use Google Analytics 4, Google Tag Manager, Microsoft Clarity, Meta Pixel, the Conversions API and conversion tracking to measure clicks, leads, sales, cost per acquisition and return on ad spend." },
      { q: "Do you run ads for online stores too?", a: "Yes. We run Shopping ads, dynamic product ads, catalogue sales, Performance Max and remarketing for Shopify and WooCommerce stores, as well as lead generation for service businesses." },
      { q: "Will I receive regular reports?", a: "Yes. You get clear monthly reports on impressions, clicks, conversions, revenue, ROAS, CPA and audience insights, with recommendations for what to do next." },
      { q: "Is ad spend included in your fee?", a: "No. Advertising spend is paid by you directly to the ad platforms." },
    ],
    related: ["/services/cro", "/services/seo", "/services/ai-automation"],
    ctaTitle: "Turn your ad budget into tracked leads.",
  },
};

function ServicePage({ slug, portfolio }) {
  const d = SERVICE_PAGES[slug];
  if (!d) return null;
  return (
    <Shell>
      <PageHero eyebrow={d.eyebrow} title={d.title} accent={d.accent} lead={d.lead} kind={d.kind} chips={d.chips} />
      <section className="sm3-sec">
        <div className="sm2-wrap sm3-split">
          <Reveal className="sm3-intro">
            <p className="sm2-eyebrow"><span className="sm2-dot" /> Overview</p>
            <h2 className="sm2-h2">{d.introTitle}</h2>
            {d.intro.map((p) => <p key={p} className="sm2-sub">{p}</p>)}
            {d.extraLink ? <p className="sm3-more"><A to={d.extraLink.to} className="sm2-link">{d.extraLink.label} →</A></p> : null}
          </Reveal>
          <div className="sm3-inc">
            <Reveal><h3 className="sm3-h3">What is included</h3></Reveal>
            <Checklist items={d.includes} />
          </div>
        </div>
      </section>
      {d.pillars ? (
        <section className="sm3-sec sm3-alab">
          <div className="sm2-wrap">
            <div className="sm3-pillars">
              {d.pillars.map(([t, x], i) => (
                <Reveal key={t} delay={i * 0.08}><TiltCard className="sm3-pillar"><b>{t}</b><p>{x}</p></TiltCard></Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="sm3-sec sm3-dark">
        <div className="sm2-wrap">
          <Head eyebrow="How it works" title="Three clear steps" dark />
          <Steps steps={d.steps} />
          {d.platforms ? <Reveal className="sm3-platforms"><b>Platforms we manage</b><p>{d.platforms}</p></Reveal> : null}
        </div>
      </section>
      {d.tools ? (
        <section className="sm3-sec">
          <div className="sm2-wrap">
            <Head eyebrow="Tools" title="Tools we design with" />
            <div className="sm3-pillars">{d.tools.map(([t, x], i) => <Reveal key={t} delay={i * 0.08}><TiltCard className="sm3-pillar"><b>{t}</b><p>{x}</p></TiltCard></Reveal>)}</div>
          </div>
        </section>
      ) : null}
      {d.showWork && portfolio && portfolio.length ? (
        <section className="sm3-sec sm3-alab">
          <div className="sm2-wrap">
            <Head eyebrow="Recent work" title="Websites we have launched" />
            <WorkGrid items={portfolio} limit={8} />
            <Reveal className="sm3-more"><A to="/portfolio" className="sm2-link">See the full portfolio →</A></Reveal>
          </div>
        </section>
      ) : null}
      {d.faqs ? (
        <section className="sm3-sec">
          <div className="sm2-wrap sm3-narrow">
            <Head eyebrow="FAQ" title="Questions people ask" center />
            <Faq items={d.faqs} />
          </div>
        </section>
      ) : null}
      <section className="sm3-sec sm3-alab">
        <div className="sm2-wrap">
          <Head eyebrow="Related" title="Works well with" />
          <Related slugs={d.related} />
        </div>
      </section>
      <CtaBand title={d.ctaTitle} text={d.ctaText} />
    </Shell>
  );
}

// ---- AI & business automation (includes the NoblTravel case study from the old page) --------------
const AUTOMATION_FAQ = [
  { q: "What is Business Automation in 60 Minutes?", a: "A focused session: you pick one repetitive task, we map it with you and switch on an automation that handles it, using tools such as n8n, Make, Zapier, WhatsApp and your CRM. Typical first automations are WhatsApp auto-replies, website form to CRM alerts, booking reminders and self-updating reports." },
  { q: "Which tools do you use?", a: "n8n, Make, Zapier, WhatsApp Business, Google Gemini and other AI models, GoHighLevel and custom CRMs, Google Sheets and Excel, Shopify and the tools you already run on." },
  { q: "Do you build AI chatbots and assistants?", a: "Yes. We build AI assistants and website and WhatsApp chatbots trained on your services. They answer questions, capture lead details, book calls and hand off to your team when a person is needed." },
  { q: "Can automation work with my CRM?", a: "Yes. We connect forms, chat, WhatsApp, ads and calendars to GoHighLevel or a custom CRM, so every lead is logged, alerted and followed up." },
  { q: "Is automation only for e-commerce?", a: "No. We automate service businesses, real estate, agencies, online stores and other industries." },
];

function AutomationPage() {
  const items = SERVICE_GROUPS[0].items;
  return (
    <Shell>
      <PageHero eyebrow="AI & business automation" kind="auto" title="Automate the busywork" accent="and reply in seconds"
        lead="AI assistants, WhatsApp and chatbot automation, workflows and CRM pipelines that take repetitive work off your team."
        chips={["Lead captured", "AI replied on WhatsApp", "Saved to CRM", "Call booked"]} />
      <Safe0><ToolMarquee /></Safe0>
      <section className="sm3-sec">
        <div className="sm2-wrap">
          <Head eyebrow="What we automate" title="One team for every" accent="automation you need" sub="Start with one task in a 60-minute session, then automate the next one." />
          <div className="sm2-svc-grid">
            {items.map((s, i) => (
              <Reveal key={s.t} delay={Math.min(i, 5) * 0.06}>
                <TiltCard as="a" href={s.href === "#book" ? "/contact-us#book" : "#how"} onClick={(e) => { if (s.href !== "#book") { e.preventDefault(); scrollToId("how"); } }} className={`sm2-svc ${i === 0 ? "sm2-feature" : ""}`}>
                  <span className="sm2-svc-ic"><Icon n={s.i} size={22} /></span><b>{s.t}</b><p>{s.d}</p>
                  <span className="sm2-svc-more">{i === 0 ? "Book the session" : "How it works"} <Icon n="arrow" size={16} /></span>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="sm3-sec sm3-dark" id="how">
        <div className="sm2-wrap">
          <Head eyebrow="Business automation in 60 minutes" title="Pick one task." accent="We switch it on." dark sub="A focused session with our team, on the tools you already use." />
          <Steps steps={[
            { t: "Pick one task", d: "Choose the repetitive job that costs your team the most time, like replying to enquiries or copying leads into a sheet." },
            { t: "We map it with you", d: "Together we map the steps, the tools involved and what should happen at each step." },
            { t: "We switch it on", d: "We build and switch on the automation, then give you a clear list of what to automate next." },
          ]} />
          <Reveal className="sm3-center-cta">
            <Magnetic href="/contact-us#book" className="sm2-btn-primary">Book Free 60-Min Automation Call <Icon n="arrow" size={18} /></Magnetic>
            <Magnetic href="#" onClick={(e) => { e.preventDefault(); openChat("I'd like to automate part of my business."); }} className="sm2-btn-ghost"><Icon n="chat" size={18} /> Ask the assistant</Magnetic>
          </Reveal>
        </div>
      </section>
      <section className="sm3-sec" id="case-study">
        <div className="sm2-wrap">
          <Head eyebrow="Case study" title="Customer support automation" accent="for NoblTravel" sub="Client: nobltravel.com, a global e-commerce platform. Service: AI customer service automation." />
          <div className="sm3-case">
            <Reveal className="sm3-case-b">
              <h3 className="sm3-h3">The challenge</h3>
              <p>NoblTravel operates at a large scale, generating significant daily sales and receiving thousands of customer enquiries at the same time about orders, returns, product questions and post-purchase support.</p>
              <p>Managing this volume by hand created operational pressure, higher costs and slower response times.</p>
            </Reveal>
            <Reveal className="sm3-case-b sm3-case-solution" delay={0.08}>
              <h3 className="sm3-h3">Our solution</h3>
              <p>Our team designed and deployed a fully automated, AI-driven customer service system that handles large volumes of support requests in real time. It was built to:</p>
              <ul className="sm3-ul">
                <li>Manage 1 million+ customer interactions</li>
                <li>Handle live conversations with up to 4,000 customers at the same time</li>
                <li>Automate returns, order enquiries and support tickets</li>
                <li>Give instant answers to product and order questions</li>
                <li>Add upselling and product recommendations to support conversations</li>
              </ul>
            </Reveal>
            <Reveal className="sm3-case-b" delay={0.16}>
              <h3 className="sm3-h3">The results</h3>
              <ul className="sm3-ul">
                <li>Lower operational costs</li>
                <li>Faster responses and happier customers</li>
                <li>Fewer human errors</li>
                <li>Support that scales for peak traffic</li>
                <li>Smooth customer service during high-demand periods</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="sm3-sec sm3-alab">
        <div className="sm2-wrap sm3-narrow">
          <Head eyebrow="FAQ" title="Automation questions" center />
          <Faq items={AUTOMATION_FAQ} />
        </div>
      </section>
      <CtaBand />
    </Shell>
  );
}
const Safe0 = ({ children }) => h(getSafe(), { name: "marquee" }, children);

// ---- Services overview ------------------------------------------------------------------------------
function ServicesPage({ steps }) {
  return (
    <Shell>
      <PageHero eyebrow="Services" kind="services" title="Automation, marketing and websites" accent="from one team"
        lead="Automation, marketing and websites from one team, for service businesses, online stores, real estate, agencies and more."
        chips={["Automation", "Paid ads", "SEO, AEO and GEO", "Websites and stores"]} />
      <section className="sm3-sec">
        <div className="sm2-wrap">
          {SERVICE_GROUPS.map((g, gi) => (
            <div className="sm2-svc-group" key={g.title}>
              <Reveal className="sm2-svc-gh"><h3>{g.title}</h3><span>{g.tag}</span></Reveal>
              <div className="sm2-svc-grid">
                {g.items.map((s, i) => (
                  <Reveal key={s.t} delay={Math.min(i, 5) * 0.06}>
                    <TiltCard as="a" href={s.href === "#book" ? "/contact-us#book" : s.href} className={`sm2-svc ${gi === 0 && i === 0 ? "sm2-feature" : ""}`}>
                      <span className="sm2-svc-ic"><Icon n={s.i} size={22} /></span><b>{s.t}</b><p>{s.d}</p>
                      <span className="sm2-svc-more">{s.href === "#book" ? "Book the session" : "Learn more"} <Icon n="arrow" size={16} /></span>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      {steps && steps.length ? <HowWeWork steps={steps} /> : null}
      <Safe0><ToolMarquee /></Safe0>
      <CtaBand />
    </Shell>
  );
}

// ---- About -----------------------------------------------------------------------------------------
const VALUES = [
  ["Innovation", "We keep up with platform, AI and algorithm changes and bring fresh thinking to every automation and campaign."],
  ["Integrity", "Transparent ad spend, honest reporting and real numbers, always."],
  ["Collaboration", "Your team and ours work as one, with shared goals and open conversation."],
  ["Excellence", "We hold every automation, campaign, site and brand we build to a high standard."],
];
const STACK = ["n8n", "Make", "Zapier", "WhatsApp Business", "Google Gemini", "GoHighLevel", "Shopify", "WooCommerce", "Meta Ads", "Google Ads", "TikTok Ads", "GA4", "Google Tag Manager", "Microsoft Clarity", "Figma", "Illustrator", "Photoshop", "Canva", "Mailchimp"];

function AboutPage({ stats, team, steps }) {
  return (
    <Shell>
      <PageHero eyebrow="About Sky Mate Digital" kind="about" title="We take the busywork off" accent="and help you grow"
        lead="An AI automation and digital marketing agency based in Bahawalpur, Pakistan, serving clients in Pakistan, the UAE and worldwide."
        chips={["Bahawalpur, Pakistan", "Serving Pakistan and the UAE", "Clients worldwide", "One accountable team"]} />
      <section className="sm3-sec">
        <div className="sm2-wrap sm3-split">
          <Reveal className="sm3-intro">
            <p className="sm2-eyebrow"><span className="sm2-dot" /> Our story</p>
            <h2 className="sm2-h2">From e-commerce roots to <span className="sm2-grad">automation partner</span></h2>
            <p className="sm2-sub">Sky Mate Digital started with e-commerce: online stores, paid media and branding. Along the way we saw the same problem in every business: good teams losing hours to repetitive work and leads waiting too long for a reply.</p>
            <p className="sm2-sub">Today we automate businesses in every industry and grow them with marketing they can measure, from WhatsApp and chatbot automation and CRM pipelines to paid ads, SEO, content, branding and websites. One accountable team, end to end.</p>
          </Reveal>
          <div className="sm3-mv">
            <Reveal><TiltCard className="sm3-pillar"><b>Vision</b><p>To be the partner businesses trust to automate their busywork and grow with confidence.</p></TiltCard></Reveal>
            <Reveal delay={0.08}><TiltCard className="sm3-pillar"><b>Mission</b><p>To take repetitive work off teams with practical automation, and to turn marketing spend into tracked leads and sales.</p></TiltCard></Reveal>
          </div>
        </div>
      </section>
      {stats && stats.length ? (
        <section className="sm3-sec sm3-alab">
          <div className="sm2-wrap">
            <div className="sm2-stats">
              {stats.slice(0, 3).map((s, i) => (
                <Reveal key={s.subtitle} delay={i * 0.08} className="sm2-statcard"><Counter value={s.value} className="sm2-statcard-n" /><b>{s.subtitle}</b><p>{s.description}</p></Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <Founder />
      <section className="sm3-sec">
        <div className="sm2-wrap">
          <Head eyebrow="Core values" title="What drives us" />
          <div className="sm3-values">
            {VALUES.map(([t, x], i) => <Reveal key={t} delay={i * 0.06}><TiltCard className="sm3-pillar"><em>{String(i + 1).padStart(2, "0")}</em><b>{t}</b><p>{x}</p></TiltCard></Reveal>)}
          </div>
        </div>
      </section>
      {team && team.length ? (
        <section className="sm3-sec sm3-alab">
          <div className="sm2-wrap">
            <Head eyebrow="Our team" title="The people behind" accent="Sky Mate Digital" />
            <div className="sm3-team">
              {team.map((m, i) => (
                <Reveal key={m.name} delay={(i % 4) * 0.06}>
                  <TiltCard className="sm3-member">
                    <div className="sm3-member-img"><img src={m.image} alt={m.name.trim()} loading="lazy" decoding="async" /></div>
                    <b>{m.name.trim()}</b><span>{m.role}</span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="sm3-sec sm3-dark">
        <div className="sm2-wrap">
          <Head eyebrow="Our stack" title="Tools we build and grow with" dark />
          <Reveal className="sm3-stack">{STACK.map((t) => <span key={t}>{t}</span>)}</Reveal>
        </div>
      </section>
      {steps && steps.length ? <HowWeWork steps={steps} /> : null}
      <CtaBand />
    </Shell>
  );
}

// ---- Portfolio -------------------------------------------------------------------------------------
function PortfolioPage({ portfolio }) {
  return (
    <Shell>
      <PageHero eyebrow="Portfolio" kind="work" title="Work we have" accent="launched"
        lead="Websites, online stores, automations and content we have shipped with clients across the globe."
        chips={["Websites and stores", "AI automation", "Branding and content"]}
        secondary={{ label: "See content work", href: "/content-creation" }} images={(portfolio || []).slice(0, 4)} />
      <section className="sm3-sec">
        <div className="sm2-wrap">
          <div className="sm3-feat">
            <Reveal curtain>
              <A to="/services/ai-automation" className="sm3-featcard sm3-featcard-dark">
                <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> Automation case study</p>
                <h3>NoblTravel: AI customer service automation</h3>
                <p>An AI-driven support system that handles orders, returns and product questions in real time for a high-volume e-commerce store.</p>
                <span className="sm2-svc-more">Read the case study <Icon n="arrow" size={16} /></span>
              </A>
            </Reveal>
            <Reveal curtain delay={0.08}>
              <A to="/content-creation" className="sm3-featcard">
                <p className="sm2-eyebrow"><span className="sm2-dot" /> Content &amp; design</p>
                <h3>Brand content, ads and social creative</h3>
                <p>Logos, presentations, social media posts and ad creatives made for brands we work with.</p>
                <span className="sm2-svc-more">See the content portfolio <Icon n="arrow" size={16} /></span>
              </A>
            </Reveal>
          </div>
          <Reveal className="sm2-svc-gh sm2-mt"><h3>Websites and online stores</h3><span>{(portfolio || []).length} live projects</span></Reveal>
          <WorkGrid items={portfolio} />
        </div>
      </section>
      <CtaBand title="Want a website like these?" text="Book a free call. We will plan your site and show you how forms, chat and your CRM can work together." />
    </Shell>
  );
}

// ---- Contact (reuses the site's Calendly + Web3Forms block, so CRM posting stays exactly as before) --
function ContactPage({ ContactBlock }) {
  return (
    <Shell>
      <PageHero eyebrow="Contact" kind="contact" title="Let's automate" accent="your business"
        lead="Tell us what you want to automate or grow. Book a free call, send a message or chat with us on WhatsApp."
        primary={{ label: "Pick a time", href: "#book" }} chips={["Reply in 24 hours on business days", "NDA-friendly", "Clear milestones"]} />
      <Booking ContactBlock={ContactBlock} />
      <section className="sm3-sec sm3-alab">
        <div className="sm2-wrap">
          <div className="sm3-values">
            {[["Response in 24h", "On business days, we typically reply within 24 hours."], ["NDA-friendly", "We can sign an NDA before you share sensitive details."], ["Clear milestones", "Weekly updates, transparent scope and measurable progress."], ["Our office", "Office No. 89, Lane 7, Sector D, DHA Bahawalpur, Bahawalpur, Pakistan"]].map(([t, x], i) => (
              <Reveal key={t} delay={i * 0.06}><TiltCard className="sm3-pillar"><b>{t}</b><p>{x}</p></TiltCard></Reveal>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function makePages(React, deps = {}) {
  initShared(React);
  R = React; h = React.createElement; F = React.Fragment; Link = deps.Link || null;
  return { ServicePage, AutomationPage, ServicesPage, AboutPage, PortfolioPage, ContactPage, CtaBand, SERVICE_PAGES };
}
