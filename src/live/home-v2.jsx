/** @jsxRuntime classic */
/** @jsx h */
/** @jsxFrag F */
// Sky Mate Digital home page (AI Automation & Digital Marketing Agency), Dec 2026 redesign.
// This file uses the React instance that is inlined in src/live/app.js: app.js calls makeHome(React)
// once, so hooks run on the same React as the rest of the site. No Tailwind here: styles live in home-v2.css.
import "./home-v2.css";
import Lenis from "lenis";

// ---- Easy-to-edit settings -------------------------------------------------------------------------
// Paste an MP4 link, a YouTube link or a Vimeo link here to show the explainer video in the hero.
export const HERO_VIDEO_URL = "";
// Optional poster image for the video (for example "/assets/explainer-poster.webp").
export const HERO_VIDEO_POSTER = "";
// Founder photo. Replace with NR-02.jpg once it is added to public/assets.
export const FOUNDER_PHOTO = "/assets/1-ChfIUF-5.jpeg";

const CALENDLY_URL = "https://calendly.com/smdigital7019/new-meeting";
const WA_URL = "https://wa.me/971588621413";
const waLink = (t) => WA_URL + "?text=" + encodeURIComponent(t || "Hi Sky Mate Digital! I'd like to automate part of my business.");

let h, F, R;
const RM = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const useS = (v) => R.useState(v);
const useE = (f, d) => R.useEffect(f, d);
const useRf = (v) => R.useRef(v);

// ---- Smooth scrolling (Lenis) -----------------------------------------------------------------------
function startLenis() {
  if (typeof window === "undefined" || window.__lenis || RM) return;
  if (window.location.pathname.startsWith("/admin")) return;
  try {
    const l = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1 });
    window.__lenis = l;
    const raf = (t) => { l.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  } catch (_) { /* native scroll */ }
}
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) { if (id === "book") window.location.assign("/contact-us#book"); return; }
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
}
const openChat = (message) => window.dispatchEvent(new CustomEvent("smd:open-chat", { detail: { message } }));

// ---- Small hooks / helpers ------------------------------------------------------------------------
function useInView(ref, { once = true, margin = "0px 0px -12% 0px", threshold = 0 } = {}) {
  const [v, setV] = useS(false);
  useE(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setV(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); if (once) io.disconnect(); } else if (!once) setV(false);
    }, { rootMargin: margin, threshold });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return v;
}

function Reveal({ as = "div", className = "", delay = 0, curtain = false, children, ...rest }) {
  const ref = useRf(null);
  const v = useInView(ref);
  return h(as, {
    ref, ...rest,
    className: `${curtain ? "sm2-curtain" : "sm2-reveal"} ${v ? "sm2-in" : ""} ${className}`,
    style: { ...(rest.style || {}), transitionDelay: `${delay}s` },
  }, children);
}

function Magnetic({ href, onClick, className = "", children, target, rel, ariaLabel }) {
  const ref = useRf(null);
  const move = (e) => {
    if (RM || e.pointerType === "touch") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  const click = (e) => {
    if (href && href.startsWith("#")) { e.preventDefault(); scrollToId(href.slice(1)); }
    if (onClick) onClick(e);
  };
  return (
    <a ref={ref} href={href || "#"} target={target} rel={rel} aria-label={ariaLabel}
      className={`sm2-btn ${className}`} onPointerMove={move} onPointerLeave={leave} onClick={click}>
      {children}
    </a>
  );
}

// Card with 3D tilt + cursor-following spotlight border.
function TiltCard({ className = "", children, as = "div", ...rest }) {
  const ref = useRf(null);
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (!RM && e.pointerType !== "touch") {
      el.style.setProperty("--rx", `${(0.5 - py) * 9}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * 11}deg`);
    }
  };
  const leave = () => { const el = ref.current; if (!el) return; el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  return h(as, { ref, ...rest, className: `sm2-tilt ${className}`, onPointerMove: move, onPointerLeave: leave }, children);
}

function Counter({ value, className = "" }) {
  // value like "250+" or "4.7+": counts up the number, keeps the suffix.
  const m = String(value).match(/^([\d.]+)(.*)$/);
  const ref = useRf(null);
  const v = useInView(ref);
  const target = m ? parseFloat(m[1]) : 0;
  const dec = m && m[1].includes(".") ? m[1].split(".")[1].length : 0;
  const [n, setN] = useS(RM || !m ? target : 0);
  useE(() => {
    if (!v || RM || !m) return;
    let raf, t0;
    const step = (t) => {
      t0 = t0 || t;
      const p = Math.min(1, (t - t0) / 1600);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [v]);
  if (!m) return <span ref={ref} className={className}>{value}</span>;
  return <span ref={ref} className={className}>{n.toFixed(dec)}{m[2]}</span>;
}

// ---- Icons (inline, lightweight) --------------------------------------------------------------------
const P = {
  bolt: "M13 2 4 14h7l-1 8 9-12h-7l1-8z",
  bot: "M12 8V4H8M4 12a8 8 0 0 1 8-4 8 8 0 0 1 8 4v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5zM9 13v2M15 13v2",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z",
  wa: "M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 1 0 20.5 3.5zM8.5 7.5c.3-.6.6-.6 1-.6h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .7.5.9 1.2 1.7 2.1 2.3.3.2.5.2.7 0l.7-.8c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .5-.2 1.3-.8 1.7-.6.5-1.6.7-2.8.3a11 11 0 0 1-5.6-5c-.6-1.1-.8-2.2-.4-3.6z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  flow: "M4 6h6v4H4zM14 14h6v4h-6zM7 10v4h10",
  cart: "M3 4h2l2.4 11h11.2L21 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  ads: "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  social: "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  brand: "M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z",
  web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  store: "M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  play: "M8 5v14l11-7z",
  check: "M5 12l5 5L20 7",
  star: "M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
};
const Icon = ({ n, size = 22, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={P[n]} /></svg>
);

// ---- Content (real Sky Mate Digital services; no invented prices or numbers) ------------------------
const ORBIT_SERVICES = [
  { key: "auto60", label: "AI Automation (60 Min)", icon: "bolt", outcomes: ["One repetitive task mapped and switched on in a focused session", "Works with the tools you already use", "A clear list of what to automate next"] },
  { key: "ads", label: "Paid Ads & Growth", icon: "ads", outcomes: ["Meta, Google and TikTok campaigns", "Conversion tracking with GTM and GA4", "Leads sent straight into your CRM"] },
  { key: "seo", label: "SEO & AEO", icon: "search", outcomes: ["Technical and on-page SEO", "Answers built for featured snippets and AI search", "Schema, FAQs and content that gets cited"] },
  { key: "wa", label: "WhatsApp & Chatbots", icon: "wa", outcomes: ["Instant replies on WhatsApp and your website", "Lead details captured in the chat", "Handoff to your team when a human is needed"] },
  { key: "assist", label: "AI Assistants", icon: "bot", outcomes: ["Trained on your services and FAQs", "Qualifies leads before your team steps in", "Available day and night"] },
  { key: "web", label: "Websites & Stores", icon: "web", outcomes: ["Fast, conversion-focused websites", "Shopify and online store builds", "Mobile-first design with analytics set up"] },
  { key: "excel", label: "Excel & Workflows", icon: "grid", outcomes: ["Spreadsheets and reports that update themselves", "n8n, Make and Zapier workflows", "Approvals and alerts without copy-paste"] },
  { key: "social", label: "Social & Content", icon: "social", outcomes: ["Content strategy and calendars", "Creative made for each platform", "Posting and reporting you can automate"] },
];

const INDUSTRIES = {
  "Service Business": {
    nodes: [["Lead In", "Web, Ads & WhatsApp", "flow"], ["AI Assistant Replies", "Answers and qualifies in seconds", "bot"], ["CRM", "Contact, source and notes logged", "db"], ["Calendar Booking", "The lead picks a slot", "cal"], ["Auto Follow-Up", "Reminders and review requests", "repeat"]],
    sixty: ["WhatsApp auto-reply with your FAQs", "Website form to CRM with an instant alert", "Booking link with automatic reminders"],
  },
  "E-commerce": {
    nodes: [["Shopper In", "Store chat, Meta Ads & WhatsApp", "cart"], ["AI Order Assistant", "Order, size and delivery answers", "bot"], ["CRM & Store Sync", "Customer and order history in one place", "db"], ["Cart Recovery", "Abandoned carts followed up", "repeat"], ["Post-Purchase Follow-Up", "Updates, reviews and repeat offers", "chat"]],
    sixty: ["Order-status replies on WhatsApp", "Abandoned-cart reminder flow", "New orders logged to a sheet or CRM"],
  },
  "Real Estate": {
    nodes: [["Lead In", "Portals, Ads & WhatsApp", "flow"], ["AI Qualifies", "Budget, area and timeline", "bot"], ["CRM Pipeline", "Every enquiry tracked by stage", "db"], ["Viewing Booked", "Slots sent to the buyer", "cal"], ["Auto Follow-Up", "New listings and reminders", "repeat"]],
    sixty: ["Portal and ad leads into one CRM", "Instant WhatsApp reply to new enquiries", "Viewing reminders sent automatically"],
  },
  Agency: {
    nodes: [["Client Brief In", "Website, email & WhatsApp", "flow"], ["AI Drafts Replies", "Scope questions answered fast", "bot"], ["CRM & Projects", "Deals and tasks created for you", "db"], ["Kick-off Booked", "Call scheduled without back-and-forth", "cal"], ["Auto Reports", "Weekly updates and follow-ups", "repeat"]],
    sixty: ["Brief form to CRM and project board", "Auto-reply with your next steps", "Weekly client report from your data"],
  },
};

const SERVICE_GROUPS = [
  {
    title: "Automation", tag: "We automate the busywork",
    items: [
      { t: "Business Automation in 60 Minutes", d: "Pick one repetitive task. In a focused 60-minute session we map it and switch on an automation that handles it.", i: "bolt", href: "#book" },
      { t: "AI Assistants", d: "Assistants trained on your services that answer questions, qualify leads and hand off to your team.", i: "bot", href: "/services/ai-automation" },
      { t: "WhatsApp Automation", d: "Instant replies, lead capture, reminders and follow-ups on WhatsApp Business.", i: "wa", href: "/services/ai-automation" },
      { t: "Chatbot Automation", d: "Website chatbots that answer, capture details and book calls around the clock.", i: "chat", href: "/services/ai-automation" },
      { t: "Excel & Workflow Automation", d: "Reports, sheets and approvals that update themselves with n8n, Make or Zapier.", i: "grid", href: "/services/ai-automation" },
      { t: "CRM & Lead Pipelines", d: "Every lead logged, tracked and followed up in GoHighLevel or a custom CRM.", i: "db", href: "/services/ai-automation" },
      { t: "E-commerce Automation", d: "Order updates, cart recovery and support flows for online stores.", i: "cart", href: "/services/ai-automation" },
    ],
  },
  {
    title: "Marketing & Growth", tag: "We help you excel",
    items: [
      { t: "Performance Marketing & Paid Ads", d: "Meta, Google and TikTok campaigns built around tracked leads and sales.", i: "ads", href: "/services/paid-ads" },
      { t: "SEO / AEO / GEO", d: "Show up in Google, featured answers and AI tools such as ChatGPT and Perplexity.", i: "search", href: "/services/seo" },
      { t: "Social Media & Content Strategy", d: "Content plans and creative made for each platform and your audience.", i: "social", href: "/content-creation" },
      { t: "Creative & Brand Systems", d: "Logos, visual identity and brand guidelines that build trust.", i: "brand", href: "/services/add-branding" },
    ],
  },
  {
    title: "Web & E-commerce", tag: "We build what converts",
    items: [
      { t: "High-Converting Website Development", d: "Fast, mobile-first websites with tracking, forms and chat wired in.", i: "web", href: "/services/store-development" },
      { t: "E-commerce / Online Store Development", d: "Shopify and online stores designed to sell, with speed and CRO built in.", i: "store", href: "/services/store-development" },
    ],
  },
];

const TOOLS = ["n8n", "Make", "Zapier", "WhatsApp", "Google Gemini", "Shopify", "Meta Ads", "Google Ads"];

// ---- 1. Hero --------------------------------------------------------------------------------------
const HEAD_WORDS = "We automate businesses and help them".split(" ");
const PHRASES = ["excel.", "capture every lead.", "reply in seconds.", "rank in AI search.", "grow with paid ads."];

function parseVideo(url) {
  if (!url) return null;
  let m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1` };
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return { kind: "iframe", src: `https://player.vimeo.com/video/${m[1]}?autoplay=1&title=0&byline=0` };
  return { kind: "video", src: url };
}

function HeroVideo() {
  const [playing, setPlaying] = useS(false);
  const [note, setNote] = useS(false);
  const vid = parseVideo(HERO_VIDEO_URL);
  const play = () => { if (vid) setPlaying(true); else { setNote(true); setTimeout(() => setNote(false), 3800); } };
  return (
    <div className="sm2-video">
      <div className="sm2-video-inner">
        {playing && vid ? (
          vid.kind === "iframe"
            ? <iframe src={vid.src} title="Sky Mate Digital explainer video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            : <video src={vid.src} poster={HERO_VIDEO_POSTER || undefined} controls autoPlay playsInline />
        ) : (
          <>
            {HERO_VIDEO_POSTER ? <img src={HERO_VIDEO_POSTER} alt="" className="sm2-video-poster" /> : <VideoPreview />}
            <button type="button" className="sm2-play" onClick={play} aria-label="Play the Sky Mate Digital explainer video">
              <span className="sm2-play-ring" /><span className="sm2-play-ring sm2-d2" />
              <Icon n="play" size={26} />
            </button>
            <div className="sm2-video-caption"><span className="sm2-live-dot" /> Watch: how we automate a business in 60 minutes</div>
            {note ? <div className="sm2-video-note" role="status">The explainer video is on its way. Book a free call and we'll show you a live demo.</div> : null}
          </>
        )}
      </div>
    </div>
  );
}

// Animated preview shown until a video is attached.
function VideoPreview() {
  const steps = [["Lead from Meta Ads", "flow"], ["AI replied on WhatsApp", "wa"], ["Saved to CRM", "db"], ["Call booked", "cal"]];
  return (
    <div className="sm2-vp" aria-hidden="true">
      <div className="sm2-vp-grid" />
      <div className="sm2-vp-top"><span /><span /><span /><b>skymate · automation run</b></div>
      <div className="sm2-vp-steps">
        {steps.map(([t, i], k) => (
          <div key={t} className="sm2-vp-step" style={{ animationDelay: `${k * 0.9}s` }}>
            <span className="sm2-vp-ic"><Icon n={i} size={16} /></span>{t}<span className="sm2-vp-ok"><Icon n="check" size={14} /></span>
          </div>
        ))}
      </div>
      <div className="sm2-vp-wave">{Array.from({ length: 28 }).map((_, k) => <i key={k} style={{ animationDelay: `${(k % 7) * 0.12}s` }} />)}</div>
    </div>
  );
}

function Hero({ stats }) {
  const [pi, setPi] = useS(0);
  const [ready, setReady] = useS(false);
  useE(() => {
    const t0 = setTimeout(() => setReady(true), 60);
    if (RM) return () => clearTimeout(t0);
    const id = setInterval(() => setPi((p) => (p + 1) % PHRASES.length), 2600);
    return () => { clearTimeout(t0); clearInterval(id); };
  }, []);
  return (
    <section className={`sm2-hero ${ready ? "sm2-ready" : ""}`} id="top">
      <div className="sm2-hero-bg" aria-hidden="true"><div className="sm2-glow sm2-g1" data-parallax="0.18" /><div className="sm2-glow sm2-g2" data-parallax="-0.12" /><div className="sm2-hero-grid" /></div>
      <div className="sm2-wrap sm2-hero-in">
        <div className="sm2-hero-copy">
          <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> AI Automation &amp; Digital Marketing Agency · Pakistan, UAE &amp; Worldwide</p>
          <h1 className="sm2-h1">
            <span className="sm2-sr">We automate businesses and help them excel.</span>
            <span aria-hidden="true">
              {HEAD_WORDS.map((w, i) => <span key={i} className="sm2-word" style={{ transitionDelay: `${0.08 + i * 0.07}s` }}>{w}&nbsp;</span>)}
              <span className="sm2-morph" style={{ transitionDelay: `${0.1 + HEAD_WORDS.length * 0.07}s` }}>
                {PHRASES.map((p, i) => <span key={p} className={`sm2-phrase ${i === pi ? "sm2-on" : ""}`}>{p}</span>)}
              </span>
            </span>
          </h1>
          <p className="sm2-lead sm2-on-dark">AI assistants, WhatsApp and workflow automation, paid ads, SEO and websites from one team, for businesses in every industry.</p>
          <div className="sm2-cta-row">
            <Magnetic href="#book" className="sm2-btn-primary">Book a Free Strategy Call <Icon n="arrow" size={18} /></Magnetic>
            <Magnetic href={waLink()} target="_blank" rel="noopener noreferrer" className="sm2-btn-ghost"><Icon n="wa" size={18} /> WhatsApp Us</Magnetic>
          </div>
          <div className="sm2-hero-stats">
            {(stats || []).slice(0, 3).map((s) => (
              <div key={s.subtitle}><Counter value={s.value} className="sm2-stat-n" /><span className="sm2-stat-l">{s.subtitle}</span></div>
            ))}
          </div>
        </div>
        <div className="sm2-hero-media"><HeroVideo /></div>
      </div>
    </section>
  );
}

function ToolMarquee() {
  const list = [...TOOLS, ...TOOLS];
  return (
    <section className="sm2-marquee" aria-label="Tools we automate with">
      <div className="sm2-marquee-track">
        {list.map((t, i) => <span key={i} className="sm2-tool" aria-hidden={i >= TOOLS.length ? "true" : undefined}><i />{t}</span>)}
      </div>
    </section>
  );
}

// ---- 2. Revolving 3D wireframe globe with orbiting services ----------------------------------------
const ORBITS = [
  { r: 1.32, inc: 0.42, node: 0.0, speed: 0.16 },
  { r: 1.55, inc: -0.62, node: 1.1, speed: -0.12 },
  { r: 1.78, inc: 1.05, node: -0.5, speed: 0.1 },
];

function OrbitGlobe() {
  const wrapRef = useRf(null), canvasRef = useRf(null), nodeRefs = useRf([]);
  const [active, setActive] = useS(null);
  const activeRef = useRf(null);
  const hoverRef = useRf(false);
  const cardHoverRef = useRf(false);
  useE(() => { activeRef.current = active; }, [active]);

  useE(() => {
    const wrap = wrapRef.current, cv = canvasRef.current;
    if (!wrap || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let W = 0, H = 0, dpr = 1, raf = 0, visible = false, rot = 0, speedK = 1, last = 0;
    const tilt = -0.38;
    // Wireframe model points.
    const lines = [];
    for (let lat = -60; lat <= 60; lat += 20) {
      const pts = [], phi = (lat * Math.PI) / 180;
      for (let i = 0; i <= 72; i++) { const th = (i / 72) * Math.PI * 2; pts.push([Math.cos(phi) * Math.cos(th), Math.sin(phi), Math.cos(phi) * Math.sin(th)]); }
      lines.push(pts);
    }
    for (let lon = 0; lon < 180; lon += 15) {
      const pts = [], th = (lon * Math.PI) / 180;
      for (let i = 0; i <= 64; i++) { const phi = (i / 64) * Math.PI * 2; pts.push([Math.cos(phi) * Math.cos(th), Math.sin(phi), Math.cos(phi) * Math.sin(th)]); }
      lines.push(pts);
    }
    const nodes = ORBIT_SERVICES.map((s, i) => ({ orbit: ORBITS[i % 3], phase: (i / ORBIT_SERVICES.length) * Math.PI * 2 + (i % 3) * 0.7 }));

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const rotY = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
    const rotX = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];

    const draw = (t) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t;
      const target = hoverRef.current || activeRef.current != null ? 0 : 1;
      speedK += (target - speedK) * 0.06;
      if (!RM) rot += dt * 0.22 * speedK;
      const R0 = Math.min(W, H) * (W < 640 ? 0.27 : 0.25), cx = W / 2, cy = H / 2, f = R0 * 5;
      const proj = (p) => { const s = f / (f - p[2] * R0); return [cx + p[0] * R0 * s, cy - p[1] * R0 * s, s, p[2]]; };
      ctx.clearRect(0, 0, W, H);
      // core glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R0 * 1.25);
      g.addColorStop(0, "rgba(56,189,248,0.55)"); g.addColorStop(0.35, "rgba(37,99,235,0.28)"); g.addColorStop(1, "rgba(6,13,31,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R0 * 1.25, 0, Math.PI * 2); ctx.fill();
      // wireframe
      // Segments are batched into depth buckets so each frame needs only a few stroke calls.
      ctx.lineWidth = 1;
      const NB = 8, buckets = Array.from({ length: NB }, () => new Path2D());
      for (const pts of lines) {
        let px = 0, py = 0, pz = 0, has = false;
        for (const p0 of pts) {
          const p = rotX(rotY(p0, rot), tilt), q = proj(p);
          if (has) {
            const z = (p[2] + pz) / 2, b = Math.min(NB - 1, Math.max(0, Math.floor(((z + 1) / 2) * NB)));
            buckets[b].moveTo(px, py); buckets[b].lineTo(q[0], q[1]);
          }
          px = q[0]; py = q[1]; pz = p[2]; has = true;
        }
      }
      buckets.forEach((path, b) => {
        const z = ((b + 0.5) / NB) * 2 - 1;
        ctx.strokeStyle = z > 0 ? `rgba(125,211,252,${(0.18 + z * 0.5).toFixed(3)})` : `rgba(59,130,246,${(0.08 + (1 + z) * 0.06).toFixed(3)})`;
        ctx.stroke(path);
      });
      // orbits (dashed)
      ctx.setLineDash([4, 7]);
      for (const o of ORBITS) {
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * Math.PI * 2;
          let p = [Math.cos(a) * o.r, 0, Math.sin(a) * o.r];
          p = rotY(rotX(p, o.inc), o.node); p = rotX(p, tilt);
          const q = proj(p);
          i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
        }
        ctx.strokeStyle = "rgba(147,197,253,0.28)"; ctx.stroke();
      }
      ctx.setLineDash([]);
      // nodes (DOM)
      const tt = RM ? 0 : t / 1000;
      nodes.forEach((n, i) => {
        const el = nodeRefs.current[i]; if (!el) return;
        if (!RM) n.phase += dt * n.orbit.speed * speedK * 2.2;
        const a = n.phase;
        let p = [Math.cos(a) * n.orbit.r, Math.sin(tt * 0.6 + i) * 0.05, Math.sin(a) * n.orbit.r];
        p = rotY(rotX(p, n.orbit.inc), n.orbit.node); p = rotX(p, tilt);
        const q = proj(p);
        const behind = p[2] < 0 && Math.hypot(q[0] - cx, q[1] - cy) < R0 * 1.05;
        const depth = (p[2] + 2) / 4; // 0..1
        const isA = activeRef.current === i;
        const sc = (0.72 + depth * 0.45) * (isA ? 1.12 : 1);
        el.style.transform = `translate3d(${q[0]}px, ${q[1]}px, 0) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
        el.style.opacity = String(isA ? 1 : behind ? 0.28 : 0.45 + depth * 0.55);
        el.style.zIndex = String(isA ? 50 : Math.round(depth * 40));
        el.style.filter = behind && !isA ? "blur(1.2px)" : "none";
        el.dataset.front = p[2] > 0.2 ? "1" : "0";
      });
      if (visible) raf = requestAnimationFrame(draw);
    };
    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro ? ro.observe(wrap) : window.addEventListener("resize", resize);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf); last = 0;
      if (visible) raf = requestAnimationFrame(draw); else draw(performance.now());
    }, { rootMargin: "100px" });
    io.observe(wrap);
    const vis = () => { const was = visible; visible = !document.hidden && was; if (!document.hidden && !was) { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(draw); visible = true; } };
    document.addEventListener("visibilitychange", vis);
    draw(performance.now());
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro && ro.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const svc = active != null ? ORBIT_SERVICES[active] : null;
  return (
    <section className="sm2-globe-sec sm2-dark" id="services-orbit">
      <div className="sm2-wrap">
        <Reveal className="sm2-sec-head sm2-center">
          <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> Everything in one orbit</p>
          <h2 className="sm2-h2 sm2-on-dark">Automation and marketing, <span className="sm2-grad">working as one system</span></h2>
          <p className="sm2-sub sm2-on-dark">Hover or tap a service to pause the orbit and see what it does for your business.</p>
        </Reveal>
      </div>
      <div className="sm2-globe" ref={wrapRef} onPointerLeave={() => { hoverRef.current = false; }}>
        <canvas ref={canvasRef} aria-hidden="true" />
        {ORBIT_SERVICES.map((s, i) => (
          <button key={s.key} type="button" ref={(el) => (nodeRefs.current[i] = el)}
            className={`sm2-onode ${active === i ? "sm2-on" : ""}`}
            onPointerEnter={(e) => { if (e.pointerType !== "touch" && !cardHoverRef.current) { hoverRef.current = true; setActive(i); } }}
            onFocus={() => setActive(i)}
            onClick={() => setActive((a) => (a === i ? null : i))}
            aria-pressed={active === i}>
            <span className="sm2-onode-ic"><Icon n={s.icon} size={16} /></span>{s.label}
          </button>
        ))}
        <div className={`sm2-gcard ${svc ? "sm2-show" : ""}`} onPointerEnter={() => (cardHoverRef.current = true)} onPointerLeave={() => (cardHoverRef.current = false)} role="region" aria-live="polite" aria-label="Service details">
          {svc ? (
            <>
              <button type="button" className="sm2-gcard-x" onClick={() => { setActive(null); hoverRef.current = false; }} aria-label="Close details">×</button>
              <p className="sm2-gcard-k"><Icon n={svc.icon} size={16} /> {svc.label}</p>
              <ul>{svc.outcomes.map((o) => <li key={o}><Icon n="check" size={15} />{o}</li>)}</ul>
              <div className="sm2-gcard-cta">
                <button type="button" className="sm2-btn sm2-btn-primary sm2-sm" onClick={() => openChat(`I'd like to automate this: ${svc.label}`)}>Automate This <Icon n="arrow" size={16} /></button>
                <a className="sm2-link" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">or book a call</a>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}

// ---- 3. Scroll-choreographed automation flowchart + industry switcher -----------------------------
function useScrollProgress(ref) {
  const [p, setP] = useS(RM ? 1 : 0);
  useE(() => {
    if (RM) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const v = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : (r.top < window.innerHeight * 0.6 ? 1 : 0);
      setP(v);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return p;
}

function AutomationFlow() {
  const ref = useRf(null);
  const p = useScrollProgress(ref);
  const [ind, setInd] = useS("Service Business");
  const data = INDUSTRIES[ind];
  const prog = Math.min(1, p * 1.25); // finish a bit before the end of the pin
  return (
    <section className="sm2-flow-sec" ref={ref} id="automation-flow">
      <div className="sm2-flow-pin">
        <div className="sm2-wrap">
          <div className="sm2-sec-head sm2-center">
            <p className="sm2-eyebrow"><span className="sm2-dot" /> Live automation flow</p>
            <h2 className="sm2-h2">From first message to booked call, <span className="sm2-grad">on autopilot</span></h2>
          </div>
          <div className="sm2-tabs" role="tablist" aria-label="See it for your business">
            <span className="sm2-tabs-l">See it for your business:</span>
            {Object.keys(INDUSTRIES).map((k) => (
              <button key={k} role="tab" type="button" aria-selected={ind === k} className={`sm2-tab ${ind === k ? "sm2-on" : ""}`} onClick={() => setInd(k)}>{k}</button>
            ))}
          </div>
          <div className="sm2-flow" key={ind}>
            {data.nodes.map(([t, d, i], k) => {
              const start = k / data.nodes.length;
              const on = prog >= start + 0.02;
              const link = Math.min(1, Math.max(0, (prog - start - 0.06) / (1 / data.nodes.length - 0.06)));
              return (
                <F key={t}>
                  <div className={`sm2-fnode ${on ? "sm2-on" : ""}`} style={{ transitionDelay: "0s" }}>
                    <span className="sm2-fnode-n">{String(k + 1).padStart(2, "0")}</span>
                    <span className="sm2-fnode-ic"><Icon n={i} size={22} /></span>
                    <b>{t}</b><small>{d}</small>
                  </div>
                  {k < data.nodes.length - 1 ? (
                    <div className="sm2-flink" aria-hidden="true"><span style={{ "--k": link.toFixed(3) }} className={link >= 1 ? "sm2-full" : ""} /><i className={link >= 1 ? "sm2-pulse" : ""} /></div>
                  ) : null}
                </F>
              );
            })}
          </div>
          <div className={`sm2-sixty ${prog > 0.85 ? "sm2-on" : ""}`}>
            <p><Icon n="bolt" size={18} /> What we can automate for a {ind.toLowerCase()} in 60 minutes:</p>
            <ul>{data.sixty.map((s) => <li key={s}><Icon n="check" size={15} />{s}</li>)}</ul>
            <Magnetic href="#book" className="sm2-btn-primary sm2-sm">Book Free 60-Min Automation Call</Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- 3b. How we work (the existing 5-step process, restyled) ---------------------------------------
function HowWeWork({ steps }) {
  const list = steps && steps.length ? steps : [];
  const [i, setI] = useS(0);
  const [paused, setPaused] = useS(false);
  const ref = useRf(null);
  const v = useInView(ref, { once: false });
  const C = 2 * Math.PI * 120;
  useE(() => {
    if (RM || paused || !v || !list.length) return;
    const id = setTimeout(() => setI((x) => (x + 1) % list.length), 5200);
    return () => clearTimeout(id);
  }, [i, paused, v]);
  if (!list.length) return null;
  const s = list[i];
  return (
    <section className="sm2-how" ref={ref} id="how-we-work" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="sm2-wrap">
        <Reveal className="sm2-sec-head">
          <p className="sm2-eyebrow"><span className="sm2-dot" /> How we work</p>
          <h2 className="sm2-h2">Five clear steps, <span className="sm2-grad">from first call to launch</span></h2>
        </Reveal>
        <div className="sm2-how-grid">
          <div className="sm2-ring-wrap">
            <svg viewBox="0 0 280 280" className="sm2-ring" aria-hidden="true">
              <circle cx="140" cy="140" r="120" className="sm2-ring-bg" />
              <circle cx="140" cy="140" r="120" className="sm2-ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - (i + 1) / list.length)} />
              {list.map((_, k) => {
                const a = (k / list.length) * Math.PI * 2 - Math.PI / 2;
                return <circle key={k} cx={140 + Math.cos(a) * 120} cy={140 + Math.sin(a) * 120} r={k <= i ? 7 : 5} className={k <= i ? "sm2-ring-dot sm2-on" : "sm2-ring-dot"} />;
              })}
            </svg>
            <div className="sm2-ring-c" key={i}><span>{s.n}</span><b>{s.title}</b></div>
          </div>
          <ol className="sm2-steps">
            {list.map((st, k) => (
              <li key={st.n}>
                <button type="button" className={`sm2-step ${k === i ? "sm2-on" : ""} ${k < i ? "sm2-done" : ""}`} onClick={() => setI(k)} aria-current={k === i ? "step" : undefined}>
                  <span className="sm2-step-n">{st.n}</span>
                  <span className="sm2-step-t"><b>{st.title}</b><small>{st.desc}</small></span>
                  {k === i && !paused && !RM ? <span className="sm2-step-bar" key={`b${i}`} /> : null}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ---- 4. Split-screen before / after ----------------------------------------------------------------
function BeforeAfter() {
  const [pos, setPos] = useS(50);
  const ref = useRf(null), drag = useRf(false), swept = useRf(false);
  const v = useInView(ref, { margin: "0px 0px -30% 0px" });
  const move = (x) => { const r = ref.current.getBoundingClientRect(); setPos(Math.min(97, Math.max(3, ((x - r.left) / r.width) * 100))); };
  useE(() => {
    if (!v || swept.current || RM) return;
    swept.current = true;
    let raf, t0;
    const kf = (t) => {
      t0 = t0 || t; const k = Math.min(1, (t - t0) / 2400);
      // 50 -> 12 -> 88 -> 50
      const seg = k < 0.3 ? 50 - 38 * ease(k / 0.3) : k < 0.75 ? 12 + 76 * ease((k - 0.3) / 0.45) : 88 - 38 * ease((k - 0.75) / 0.25);
      if (!drag.current) setPos(seg);
      if (k < 1 && !drag.current) raf = requestAnimationFrame(kf);
    };
    const ease = (x) => 0.5 - Math.cos(Math.PI * x) / 2;
    raf = requestAnimationFrame(kf);
    return () => cancelAnimationFrame(raf);
  }, [v]);
  return (
    <section className="sm2-ba-sec sm2-dark" id="before-after">
      <div className="sm2-wrap">
        <Reveal className="sm2-sec-head sm2-center">
          <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> Drag to compare</p>
          <h2 className="sm2-h2 sm2-on-dark">Your business, <span className="sm2-grad">before and after Sky Mate</span></h2>
        </Reveal>
        <div className="sm2-ba" ref={ref}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
          onPointerMove={(e) => drag.current && move(e.clientX)}
          onPointerUp={() => (drag.current = false)} onPointerCancel={() => (drag.current = false)}>
          <AfterPanel />
          <div className="sm2-ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><BeforePanel /></div>
          <span className="sm2-ba-tag sm2-l">Before — Manual</span>
          <span className="sm2-ba-tag sm2-r">After — Sky Mate Automated</span>
          <div className="sm2-ba-line" style={{ left: `${pos}%` }} aria-hidden="true" />
          <button type="button" role="slider" className="sm2-ba-handle" style={{ left: `${pos}%` }}
            aria-label="Compare before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); setPos((p) => Math.max(3, p - 5)); }
              if (e.key === "ArrowRight") { e.preventDefault(); setPos((p) => Math.min(97, p + 5)); }
              if (e.key === "Home") setPos(3); if (e.key === "End") setPos(97);
            }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function BeforePanel() {
  return (
    <div className="sm2-bp" aria-hidden="true">
      <div className="sm2-note sm2-n1">Call back the lead from Tuesday??</div>
      <div className="sm2-note sm2-n2">Copy form leads into the sheet</div>
      <div className="sm2-note sm2-n3">Did anyone reply on WhatsApp?</div>
      <div className="sm2-sheet">
        <div className="sm2-sheet-h"><span>Lead</span><span>Source</span><span>Status</span></div>
        {[["Lead 1", "Instagram", "No reply"], ["Lead 2", "Website", "Lost?"], ["Lead 3", "WhatsApp", "Follow up"], ["Lead 4", "Email", "—"], ["Lead 5", "Ads", "No reply"]].map((r, i) => (
          <div className="sm2-sheet-r" key={i}>{r.map((c, k) => <span key={k}>{c}</span>)}</div>
        ))}
      </div>
      <div className="sm2-chips-loose">
        {["Email", "Excel", "WhatsApp", "Notes app", "Calendar", "Ads manager"].map((t, i) => <span key={t} className={`sm2-loose sm2-l${i}`}>{t}</span>)}
      </div>
      <div className="sm2-slow"><span className="sm2-clock" /> Replies sent hours later, by hand</div>
    </div>
  );
}

function AfterPanel() {
  return (
    <div className="sm2-ap" aria-hidden="true">
      <img src="/assets/logo-Bhtw3nnM.webp" alt="" className="sm2-ap-logo" />
      <div className="sm2-ap-flow">
        {[["Lead in", "flow"], ["AI reply", "bot"], ["CRM", "db"], ["Booked", "cal"], ["Follow-up", "repeat"]].map(([t, i], k) => (
          <F key={t}><span className="sm2-ap-node"><Icon n={i} size={18} />{t}</span>{k < 4 ? <span className="sm2-ap-link" /> : null}</F>
        ))}
      </div>
      <div className="sm2-ap-cards">
        <div><Icon n="wa" size={16} /> New enquiry answered instantly</div>
        <div><Icon n="cal" size={16} /> Strategy call booked automatically</div>
        <div><Icon n="ads" size={16} /> Ads, SEO and content running together</div>
        <div><Icon n="db" size={16} /> Every lead in one CRM</div>
      </div>
    </div>
  );
}

// ---- 5. Services showcase ------------------------------------------------------------------------
function Services() {
  const go = (e, href) => { if (href.startsWith("#")) { e.preventDefault(); scrollToId(href.slice(1)); } };
  return (
    <section className="sm2-svc-sec" id="services">
      <div className="sm2-wrap">
        <Reveal className="sm2-sec-head">
          <p className="sm2-eyebrow"><span className="sm2-dot" /> Services</p>
          <h2 className="sm2-h2">We automate businesses <span className="sm2-grad">and help them excel</span></h2>
          <p className="sm2-sub">For service businesses, online stores, real estate, agencies and more. One team, every channel.</p>
        </Reveal>
        {SERVICE_GROUPS.map((g, gi) => (
          <div className="sm2-svc-group" key={g.title}>
            <Reveal className="sm2-svc-gh"><h3>{g.title}</h3><span>{g.tag}</span></Reveal>
            <div className="sm2-svc-grid">
              {g.items.map((s, i) => (
                <Reveal key={s.t} delay={Math.min(i, 5) * 0.06}>
                  <TiltCard as="a" href={s.href} onClick={(e) => go(e, s.href)} className={`sm2-svc ${gi === 0 && i === 0 ? "sm2-feature" : ""}`}>
                    <span className="sm2-svc-ic"><Icon n={s.i} size={22} /></span>
                    <b>{s.t}</b><p>{s.d}</p>
                    <span className="sm2-svc-more">{s.href === "#book" ? "Book the session" : "Learn more"} <Icon n="arrow" size={16} /></span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---- 6. Founder ----------------------------------------------------------------------------------
function Founder() {
  return (
    <section className="sm2-founder-sec" id="founder">
      <div className="sm2-wrap sm2-founder">
        <Reveal curtain className="sm2-founder-photo">
          <img src={FOUNDER_PHOTO} alt="Noman Rashid, Founder of Sky Mate Digital" loading="lazy" decoding="async" />
          <span className="sm2-founder-badge">Founder</span>
        </Reveal>
        <Reveal className="sm2-founder-copy" delay={0.1}>
          <p className="sm2-eyebrow"><span className="sm2-dot" /> Meet the founder</p>
          <h2 className="sm2-h2">Noman Rashid</h2>
          <p className="sm2-founder-role">Founder, Sky Mate Digital</p>
          <p className="sm2-sub">Noman founded Sky Mate Digital to help businesses take repetitive work off their team and grow with marketing they can measure. He brings more than a decade of banking, sales and marketing leadership to every project, and builds the automations, ad funnels and CRM pipelines that clients run on.</p>
          <div className="sm2-cta-row">
            <Magnetic href="#book" className="sm2-btn-primary">Book a call with Noman <Icon n="arrow" size={18} /></Magnetic>
            <Magnetic href={waLink("Hi Noman! I found Sky Mate Digital and would like to talk about my business.")} target="_blank" rel="noopener noreferrer" className="sm2-btn-outline"><Icon n="wa" size={18} /> WhatsApp</Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---- 7. Proof: stats, NoblTravel case study, portfolio, testimonials -------------------------------
function Proof({ stats, portfolio, testimonials }) {
  const top = (testimonials || []).filter((t) => ["Mellany Nelson", "Rehman Majeed", "Ahsan Riaz"].includes(t.name));
  const work = (portfolio || []).slice(0, 8);
  return (
    <section className="sm2-proof-sec" id="case-studies">
      <div className="sm2-wrap">
        <Reveal className="sm2-sec-head">
          <p className="sm2-eyebrow"><span className="sm2-dot" /> Case studies &amp; proof</p>
          <h2 className="sm2-h2">Work our clients <span className="sm2-grad">rely on</span></h2>
        </Reveal>
        <div className="sm2-stats">
          {(stats || []).slice(0, 3).map((s, i) => (
            <Reveal key={s.subtitle} delay={i * 0.08} className="sm2-statcard">
              <Counter value={s.value} className="sm2-statcard-n" /><b>{s.subtitle}</b><p>{s.description}</p>
            </Reveal>
          ))}
        </div>
        <Reveal curtain className="sm2-case">
          <div className="sm2-case-copy">
            <p className="sm2-eyebrow sm2-on-dark"><span className="sm2-dot" /> Automation case study</p>
            <h3>NoblTravel: AI customer service automation</h3>
            <p>NoblTravel is a high-volume e-commerce store that receives thousands of customer enquiries about orders, returns, products and post-purchase support. Handling that volume by hand meant pressure on the team, higher costs and slower replies.</p>
            <p>We designed and deployed a fully automated, AI-driven customer service system that handles large volumes of support requests in real time.</p>
            <a className="sm2-btn sm2-btn-primary sm2-sm" href="/services/ai-automation">Read the case study <Icon n="arrow" size={16} /></a>
          </div>
          <div className="sm2-case-vis" aria-hidden="true">
            {[["Customer asks about an order", "chat"], ["AI reads the request", "bot"], ["Answer sent in real time", "check"], ["Complex cases to the team", "repeat"]].map(([t, i], k) => (
              <div key={t} className="sm2-case-step" style={{ animationDelay: `${k * 0.6}s` }}><Icon n={i} size={16} />{t}</div>
            ))}
          </div>
        </Reveal>
        {work.length ? (
          <>
            <Reveal className="sm2-svc-gh sm2-mt"><h3>Recent websites</h3><a href="/portfolio" className="sm2-link">See the full portfolio →</a></Reveal>
            <div className="sm2-work">
              {work.map((w, i) => (
                <Reveal key={w.id} delay={(i % 4) * 0.06}>
                  <TiltCard as="a" href={w.href} target="_blank" rel="noopener noreferrer" className="sm2-workcard">
                    <img src={w.image} alt={`${w.alt} website by Sky Mate Digital`} loading="lazy" decoding="async" />
                    <span>{w.alt}</span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </>
        ) : null}
        {top.length ? (
          <div className="sm2-quotes">
            {top.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <TiltCard className="sm2-quote">
                  <div className="sm2-stars" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating || 5 }).map((_, k) => <Icon key={k} n="star" size={16} />)}</div>
                  <p>“{t.text}”</p>
                  <b>{t.name}</b><small>{t.role}{t.company ? ` · ${t.company}` : ""}</small>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

// ---- 8/9. Booking (reuses the site's existing Calendly + Web3Forms block) --------------------------
function Booking({ ContactBlock }) {
  return (
    <section className="sm2-book-sec" id="book">
      <div className="sm2-wrap">
        <Reveal className="sm2-sec-head sm2-center">
          <p className="sm2-eyebrow"><span className="sm2-dot" /> Free strategy call</p>
          <h2 className="sm2-h2">Book your free <span className="sm2-grad">60-minute automation call</span></h2>
          <p className="sm2-sub">Pick a time on the calendar or send us a message. Prefer WhatsApp? <a className="sm2-link" href={waLink()} target="_blank" rel="noopener noreferrer">Chat on +971 58 862 1413</a>.</p>
        </Reveal>
      </div>
      {ContactBlock ? h(ContactBlock, {}) : null}
      <div className="sm2-wrap">
        <div className="sm2-contact-strip">
          <a href="mailto:contact@skymatedigital.com"><Icon n="chat" size={18} /> contact@skymatedigital.com</a>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"><Icon n="wa" size={18} /> +971 58 862 1413 (UAE)</a>
          <a href="tel:+923000968859"><Icon n="phone" size={18} /> +92 300 0968859 (Pakistan)</a>
          <span><Icon n="store" size={18} /> Office No. 89, Lane 7, Sector D, DHA Bahawalpur, Bahawalpur, Pakistan</span>
          <a href="/blog"><Icon n="web" size={18} /> Read our blog</a>
        </div>
      </div>
    </section>
  );
}

// ---- Floating pill + parallax driver ---------------------------------------------------------------
function FloatingPill() {
  const [show, setShow] = useS(false);
  useE(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const book = document.getElementById("book");
      const past = window.scrollY > window.innerHeight * 0.8;
      const atBook = book ? book.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
      setShow(past && !atBook);
      // parallax layers
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const k = parseFloat(el.getAttribute("data-parallax")) || 0;
        el.style.transform = RM ? "" : `translate3d(0, ${(window.scrollY * k).toFixed(1)}px, 0)`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <a href="#book" className={`sm2-pill ${show ? "sm2-show" : ""}`} onClick={(e) => { e.preventDefault(); scrollToId("book"); }} tabIndex={show ? 0 : -1} aria-hidden={show ? undefined : "true"}>
      <span className="sm2-live-dot" /> <span className="sm2-pill-long">Book Free 60-Min Automation Call</span><span className="sm2-pill-short">Free 60-Min Call</span>
    </a>
  );
}

// One failing section must never blank the whole page. ?sm2debug=1 shows any error on screen.
let Safe = ({ children }) => children;
const DEBUG = typeof location !== "undefined" && /[?&]sm2debug=1/.test(location.search);
function showDebug(msg) {
  if (!DEBUG || typeof document === "undefined") return;
  let el = document.getElementById("sm2-debug");
  if (!el) { el = document.createElement("pre"); el.id = "sm2-debug"; el.setAttribute("role", "alert"); el.style.cssText = "position:fixed;left:8px;top:90px;z-index:2147483647;max-width:90vw;max-height:60vh;overflow:auto;background:#7f1d1d;color:#fff;font:12px/1.4 monospace;padding:10px;border-radius:8px;white-space:pre-wrap"; document.body.appendChild(el); }
  el.textContent += msg + "\n";
}
if (typeof window !== "undefined" && DEBUG) {
  window.addEventListener("error", (e) => showDebug("error: " + (e.error && e.error.stack ? e.error.stack.split("\n").slice(0, 4).join(" | ") : e.message)));
  window.addEventListener("unhandledrejection", (e) => showDebug("rejection: " + String(e.reason)));
}
function makeSafe() {
  class SafeSection extends R.Component {
    constructor(p) { super(p); this.state = { err: null }; }
    static getDerivedStateFromError(err) { return { err }; }
    componentDidCatch(err) { try { console.error("[sm2] section failed:", this.props.name, err); showDebug(`section ${this.props.name}: ${err && err.stack ? err.stack.split("\n").slice(0, 4).join(" | ") : err}`); } catch (_) {} }
    render() { return this.state.err ? null : this.props.children; }
  }
  Safe = SafeSection;
}

function HomeV2({ data = {} }) {
  useE(() => { startLenis(); document.documentElement.classList.add("sm2-home"); return () => document.documentElement.classList.remove("sm2-home"); }, []);
  return (
    <div className="sm2">
      <Safe name="hero"><Hero stats={data.stats} /></Safe>
      <Safe name="marquee"><ToolMarquee /></Safe>
      <Safe name="globe"><OrbitGlobe /></Safe>
      <Safe name="flow"><AutomationFlow /></Safe>
      <Safe name="how"><HowWeWork steps={data.steps} /></Safe>
      <Safe name="beforeafter"><BeforeAfter /></Safe>
      <Safe name="services"><Services /></Safe>
      <Safe name="founder"><Founder /></Safe>
      <Safe name="proof"><Proof stats={data.stats} portfolio={data.portfolio} testimonials={dedupe(data.testimonials)} /></Safe>
      <Safe name="book"><Booking ContactBlock={data.ContactBlock} /></Safe>
      <Safe name="pill"><FloatingPill /></Safe>
    </div>
  );
}

const dedupe = (list) => { const seen = new Set(); return (list || []).filter((t) => (seen.has(t.name) ? false : (seen.add(t.name), true))); };

// Error boundary for other parts of the site (app.js wraps the fluid cursor in it).
export function makeBoundary(React) {
  if (!R) { R = React; h = React.createElement; F = React.Fragment; }
  if (Safe.prototype === undefined || !(Safe.prototype instanceof React.Component)) makeSafe();
  return Safe;
}

export function makeHome(React) {
  R = React; h = React.createElement; F = React.Fragment;
  makeSafe();
  return HomeV2;
}

// Shared pieces for the inner pages (pages-v2.jsx). initShared runs even when the visitor lands on an inner page first.
export function initShared(React) {
  if (!R) { R = React; h = React.createElement; F = React.Fragment; }
  if (Safe.prototype === undefined || !(Safe.prototype instanceof React.Component)) makeSafe();
}
export const getSafe = () => Safe;
export { startLenis, Reveal, Magnetic, TiltCard, Counter, Icon, SERVICE_GROUPS, Founder, Booking, HowWeWork, ToolMarquee, waLink, WA_URL, CALENDLY_URL, openChat, dedupe };
