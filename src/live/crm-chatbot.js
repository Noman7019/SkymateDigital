(function () {
  if (typeof window === "undefined" || window.__SMD_CRM_CHATBOT_INIT__) return;
  window.__SMD_CRM_CHATBOT_INIT__ = true;

  var FORM_ENDPOINT = "https://portal.throttlelabs.tech/api/v1/leads?source=ls_pub_YcGDHQXq4tQjvs6B-Rc-HUlh";
  var CALENDLY_ENDPOINT = "https://portal.throttlelabs.tech/api/v1/leads?source=ls_pub_wggqy-ha7aaNYMOm706WN976";
  var CALENDLY_URL = "https://calendly.com/smdigital7019/new-meeting";
  var WHATSAPP_BASE = "https://wa.me/971588621413";
  var WHATSAPP_DISPLAY = "+971 58 862 1413";

  function getUtm() {
    var params = new URLSearchParams(window.location.search || "");
    var out = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(function (k) {
      var v = params.get(k);
      if (v) out[k] = v;
    });
    return out;
  }

  function waLink(text) {
    return WHATSAPP_BASE + "?text=" + encodeURIComponent(text || "Hi Sky Mate Digital! I would like to discuss a project.");
  }

  function postToCrm(endpoint, payload) {
    var body = Object.assign(
      {
        page_url: window.location.href,
        referrer: document.referrer || undefined,
      },
      getUtm(),
      payload
    );
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    });
  }

  // 1. Toast confirmation with direct WhatsApp handoff
  function showToast(title, subtitle, waText) {
    var existing = document.getElementById("smd-crm-toast");
    if (existing) existing.remove();
    var toast = document.createElement("div");
    toast.id = "smd-crm-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML =
      '<div class="smd-toast-head">' +
        '<strong>' + title + '</strong>' +
        '<button type="button" class="smd-toast-close" aria-label="Close">&times;</button>' +
      '</div>' +
      '<p class="smd-toast-sub">' + subtitle + '</p>' +
      '<div class="smd-toast-actions">' +
        '<a href="' + waLink(waText) + '" target="_blank" rel="noopener noreferrer" class="smd-wa-btn">Chat on WhatsApp (' + WHATSAPP_DISPLAY + ')</a>' +
      '</div>';
    document.body.appendChild(toast);
    var closeBtn = toast.querySelector(".smd-toast-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { toast.remove(); });
    window.setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 12000);
  }

  // 2. Mirror existing Web3Forms submissions directly into Throttle Labs CRM
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    var p = origFetch(input, init);
    if (url.indexOf("api.web3forms.com/submit") !== -1 && init && init.body) {
      try {
        var parsed = typeof init.body === "string" ? JSON.parse(init.body) : null;
        if (parsed && typeof parsed === "object") {
          var leadPayload = {
            full_name: parsed.name || parsed.full_name || "Website Inquiry",
            email: parsed.email || undefined,
            phone: parsed.phone || parsed.whatsapp || undefined,
            company: parsed.company || undefined,
            message: parsed.message || "",
            fields: {
              channel: "website_form",
              category: parsed.category || parsed.subject || "General Inquiry",
            },
          };
          postToCrm(FORM_ENDPOINT, leadPayload).catch(function () {});
          p.then(function (res) {
            if (res && res.ok) {
              showToast(
                "Inquiry received — check your inbox!",
                "We sent an automatic confirmation email and alerted Noman's team. Want an even faster reply?",
                "Hi Sky Mate Digital! I just submitted an inquiry on skymatedigital.com" + (parsed.name ? " (" + parsed.name + ")" : "") + "."
              );
            }
          }).catch(function () {});
        }
      } catch (_) {}
    }
    return p;
  };

  // 3. Official Calendly booking listener (works on Calendly Free & Paid)
  window.addEventListener("message", function (e) {
    if (!e || !e.data || e.data.event !== "calendly.event_scheduled") return;
    var payload = e.data.payload || {};
    var invitee = payload.invitee || {};
    var ev = payload.event || {};
    postToCrm(CALENDLY_ENDPOINT, {
      full_name: invitee.name || "Calendly Booking",
      email: invitee.email || undefined,
      phone: invitee.text_reminder_number || undefined,
      message: "Booked a Sky Mate Digital strategy call via Calendly.",
      fields: {
        channel: "calendly_booking",
        calendly_event_uri: ev.uri || "",
        calendly_invitee_uri: invitee.uri || "",
      },
    }).catch(function () {});
    showToast(
      "Strategy call booked!",
      "Your booking is logged with Sky Mate Digital. Need to share project notes before we meet?",
      "Hi Sky Mate Digital! I just booked a strategy call on Calendly and wanted to share a quick note."
    );
  });


  // 4. Conversational chatbot widget (Dec 2026): floating launcher, rise/scale panel, quick-reply chips,
  //    typing dots, inline lead form and WhatsApp handoff. Answers come from /api/chat.php (Google Gemini,
  //    server-side key); if that is unavailable the built-in answers below are used.
  var CHAT_API = "/api/chat.php";
  var LOGO = "/assets/logo-Bhtw3nnM.webp";
  var styles = [
    "#smd-chat-launcher{position:fixed;right:18px;bottom:18px;z-index:2147483000;display:flex;align-items:center;gap:11px;padding:6px 18px 6px 6px;border:1px solid rgba(125,211,252,.45);border-radius:999px;background:rgba(6,13,31,.94);color:#fff;font-family:Inter,system-ui,-apple-system,sans-serif;cursor:pointer;box-shadow:0 14px 40px -10px rgba(6,13,31,.75),0 0 0 4px rgba(37,99,235,.12);backdrop-filter:blur(10px);transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .3s,box-shadow .3s;animation:smdRise .6s .6s cubic-bezier(.22,1,.36,1) both;}",
    "#smd-chat-launcher:hover{transform:translateY(-3px);box-shadow:0 18px 44px -10px rgba(37,99,235,.7),0 0 0 4px rgba(56,189,248,.2);}",
    "#smd-chat-launcher.smd-hide{opacity:0;transform:translateY(16px) scale(.96);pointer-events:none;}",
    ".smd-av{position:relative;flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#0b1d44,#122b63);border:1px solid rgba(125,211,252,.4);}",
    ".smd-av img{width:30px;height:auto;}",
    ".smd-av .smd-chat-dot{position:absolute;right:-1px;top:-1px;border:2px solid #060D1F;}",
    ".smd-l-t{display:block;text-align:left;font-size:10.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#7dd3fc;}",
    ".smd-l-s{display:block;text-align:left;font-size:12.5px;color:rgba(255,255,255,.78);margin-top:1px;}",
    ".smd-chat-dot{width:9px;height:9px;border-radius:50%;background:#34D399;box-shadow:0 0 0 3px rgba(52,211,153,.28);display:inline-block;}",
    "@keyframes smdRise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}",
    "#smd-chat-panel{position:fixed;right:18px;bottom:18px;z-index:2147483001;width:400px;max-width:calc(100vw - 24px);height:620px;max-height:calc(100svh - 36px);background:#0A1630;color:#F8FAFC;border:1px solid rgba(125,211,252,.35);border-radius:22px;box-shadow:0 30px 80px -20px rgba(2,6,23,.85);display:flex;flex-direction:column;overflow:hidden;font-family:Inter,system-ui,-apple-system,sans-serif;opacity:0;transform:translateY(24px) scale(.96);transform-origin:bottom right;pointer-events:none;visibility:hidden;transition:opacity .35s cubic-bezier(.22,1,.36,1),transform .45s cubic-bezier(.22,1,.36,1),visibility 0s .45s;}",
    "#smd-chat-panel.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .35s cubic-bezier(.22,1,.36,1),transform .45s cubic-bezier(.22,1,.36,1),visibility 0s;}",
    "@media (max-width:520px){#smd-chat-panel{right:8px;left:8px;bottom:8px;width:auto;max-width:none;height:calc(100svh - 16px);max-height:none;border-radius:20px;}#smd-chat-launcher{right:12px;bottom:14px;padding:5px 14px 5px 5px;}.smd-av{width:38px;height:38px;}}",
    ".smd-chat-hairline{height:2px;background:linear-gradient(90deg,transparent,#38BDF8,#2563EB,transparent);}",
    ".smd-chat-header{padding:14px 16px;background:linear-gradient(135deg,#0B1D44 0%,#122B63 100%);display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(255,255,255,.08);}",
    ".smd-chat-id{display:flex;align-items:center;gap:11px;min-width:0;}",
    ".smd-chat-title{font-size:15px;font-weight:700;line-height:1.25;color:#fff;}",
    ".smd-chat-status{font-size:11px;color:#BFDBFE;display:flex;align-items:center;gap:6px;margin-top:3px;letter-spacing:.04em;}",
    ".smd-chat-status .smd-chat-dot{width:7px;height:7px;}",
    ".smd-chat-header-actions{display:flex;align-items:center;gap:8px;flex:none;}",
    ".smd-wa-pill{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;background:#16A34A;color:#fff;font-size:11.5px;font-weight:700;text-decoration:none;white-space:nowrap;}",
    ".smd-wa-pill:hover{background:#15803D;}",
    ".smd-icon-btn{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);color:#fff;width:32px;height:32px;border-radius:10px;cursor:pointer;font-size:19px;line-height:1;display:inline-flex;align-items:center;justify-content:center;}",
    ".smd-icon-btn:hover{background:rgba(255,255,255,.2);}",
    ".smd-chat-messages{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:radial-gradient(90% 50% at 100% 0%,rgba(37,99,235,.16),transparent 60%),#0A1630;overscroll-behavior:contain;}",
    ".smd-row{display:flex;flex-direction:column;align-items:flex-start;animation:smdMsg .35s cubic-bezier(.22,1,.36,1);}",
    ".smd-row.user{align-items:flex-end;}",
    "@keyframes smdMsg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
    ".smd-msg{max-width:88%;padding:11px 14px;border-radius:16px;font-size:13.5px;line-height:1.55;white-space:pre-line;word-break:break-word;}",
    ".smd-msg.bot{background:#13254A;color:#F1F5F9;border:1px solid rgba(125,211,252,.16);border-bottom-left-radius:5px;}",
    ".smd-msg.user{background:linear-gradient(135deg,#2563EB,#1D4ED8);color:#fff;border-bottom-right-radius:5px;}",
    ".smd-msg a{color:#93C5FD;text-decoration:underline;}",
    ".smd-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;max-width:100%;}",
    ".smd-chip{padding:7px 11px;border-radius:999px;border:1px solid rgba(96,165,250,.4);background:rgba(37,99,235,.14);color:#DBEAFE;font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;transition:background .2s,color .2s;}",
    ".smd-chip:hover{background:#2563EB;color:#fff;}",
    ".smd-typing{display:inline-flex;gap:4px;padding:13px 15px;border-radius:16px;border-bottom-left-radius:5px;background:#13254A;border:1px solid rgba(125,211,252,.16);}",
    ".smd-typing i{width:7px;height:7px;border-radius:50%;background:#7dd3fc;animation:smdDot 1.1s infinite ease-in-out;}",
    ".smd-typing i:nth-child(2){animation-delay:.18s}.smd-typing i:nth-child(3){animation-delay:.36s}",
    "@keyframes smdDot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}",
    ".smd-chat-input-row{display:flex;gap:8px;padding:11px 12px;background:#081226;border-top:1px solid rgba(148,163,184,.14);}",
    ".smd-chat-input{flex:1;min-width:0;background:#13254A;border:1px solid rgba(148,163,184,.25);border-radius:12px;padding:10px 12px;color:#fff;font-size:14px;outline:none;font-family:inherit;}",
    ".smd-chat-input:focus{border-color:#60A5FA;}",
    ".smd-send-btn{flex:none;width:42px;border:none;border-radius:12px;background:linear-gradient(135deg,#2563EB,#1D4ED8);color:#fff;cursor:pointer;display:grid;place-items:center;}",
    ".smd-send-btn:disabled{opacity:.45;cursor:default;}",
    ".smd-msg.bot.smd-wide{max-width:100%;width:100%;}",
    ".smd-lead-form{display:flex;flex-direction:column;gap:8px;margin-top:10px;padding:12px;background:#081226;border:1px solid rgba(96,165,250,.3);border-radius:12px;}",
    ".smd-lead-form input,.smd-lead-form select,.smd-lead-form textarea{width:100%;box-sizing:border-box;background:#13254A;border:1px solid rgba(148,163,184,.25);border-radius:9px;padding:9px 10px;color:#fff;font-size:13px;font-family:inherit;outline:none;}",
    ".smd-lead-form button[type=submit]{padding:10px 12px;border:none;border-radius:9px;background:#2563EB;color:#fff;font-size:13px;font-weight:600;cursor:pointer;}",
    ".smd-lead-form button[type=submit]:disabled{opacity:.6;cursor:not-allowed;}",
    ".smd-inline-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;}",
    ".smd-inline-btn{display:inline-flex;align-items:center;padding:7px 11px;border-radius:9px;font-size:12px;font-weight:600;text-decoration:none;cursor:pointer;border:none;font-family:inherit;}",
    ".smd-inline-btn.primary{background:#2563EB;color:#fff;}",
    ".smd-inline-btn.wa{background:#16A34A;color:#fff;}",
    ".smd-inline-btn.ghost{background:rgba(255,255,255,.1);color:#E2E8F0;}",
    ".smd-chat-foot{font-size:10.5px;color:#7186ad;text-align:center;padding:0 12px 9px;background:#081226;}",
    "#smd-crm-toast{position:fixed;left:20px;bottom:20px;z-index:2147483002;width:340px;max-width:calc(100vw - 40px);background:#0B1220;color:#F8FAFC;border:1px solid rgba(52,211,153,.4);border-radius:14px;padding:14px 16px;box-shadow:0 18px 44px rgba(2,6,23,.5);font-family:Inter,system-ui,-apple-system,sans-serif;}",
    ".smd-toast-head{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px;color:#34D399;}",
    ".smd-toast-close{background:none;border:none;color:#94A3B8;font-size:18px;cursor:pointer;padding:0 4px;}",
    ".smd-toast-sub{margin:6px 0 10px;font-size:12.5px;line-height:1.45;color:#CBD5E1;}",
    ".smd-wa-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:9px;background:#16A34A;color:#fff;font-size:12.5px;font-weight:600;text-decoration:none;}",
    ".smd-wa-btn:hover{background:#15803D;}",
    "@media (prefers-reduced-motion:reduce){#smd-chat-launcher,#smd-chat-panel,.smd-row,.smd-typing i{animation:none!important;transition:none!important;}}",
  ].join("");

  var QUICK = ["What can you automate?", "Automate my WhatsApp", "Paid ads & SEO", "Get a free quote"];

  // Built-in answers, used when the Gemini endpoint is unavailable. No prices are ever quoted.
  function replyFor(input) {
    var q = (input || "").toLowerCase();
    if (/price|cost|quote|budget|package|how much|proposal|estimate|charge|fee/.test(q)) {
      return { text: "Every Sky Mate Digital project is scoped to your business, so we don't publish fixed prices.\n\nShare a few details below and we'll send a tailored quote, or book a free strategy call.", showForm: true, actions: ["calendly", "whatsapp"] };
    }
    if (/60|minute|quick|fast/.test(q) && /autom/.test(q)) {
      return { text: "Business Automation in 60 Minutes is a focused session: we pick one repetitive task, map it with you and switch on an automation that handles it.\n\nGood first picks: WhatsApp auto-replies, form-to-CRM alerts, booking reminders or a self-updating report.", actions: ["calendly", "quote", "whatsapp"], chips: ["What else can you automate?", "Book the 60-minute call"] };
    }
    if (/whatsapp|wa |chatbot|chat bot|assistant|ai agent/.test(q)) {
      return { text: "We set up AI assistants and chatbots on WhatsApp and your website:\n• Instant answers from your own FAQs and services\n• Lead details captured in the chat\n• Bookings and reminders sent automatically\n• Handoff to your team when a person is needed", actions: ["quote", "calendly", "whatsapp"], chips: ["How long does setup take?", "Get a free quote"] };
    }
    if (/seo|aeo|geo|market|ads|meta|google|tiktok|social|content|brand|traffic/.test(q)) {
      return { text: "Our marketing and growth team covers:\n• Performance marketing and paid ads (Meta, Google, TikTok)\n• SEO, AEO and GEO for Google and AI search\n• Social media and content strategy\n• Creative and brand systems\n\nWould you like a free audit or a quote?", actions: ["quote", "calendly", "whatsapp"] };
    }
    if (/autom|n8n|zapier|make\.com|workflow|excel|sheet|crm|ghl|gohighlevel|pipeline|lead/.test(q)) {
      return { text: "We automate the busywork for businesses in any industry:\n• AI assistants, WhatsApp and website chatbots\n• Excel and workflow automation (n8n, Make, Zapier)\n• CRM and lead pipelines (GoHighLevel or custom)\n• E-commerce automation\n\nTell us one task that eats your team's time and we'll show you how to automate it.", actions: ["quote", "calendly", "whatsapp"], chips: ["Automation in 60 minutes", "See the NoblTravel case study"] };
    }
    if (/noblt|case stud|result|portfolio|example|client/.test(q)) {
      return { text: "One example: for NoblTravel, a high-volume e-commerce store, we built a fully automated AI customer service system that handles large volumes of support requests in real time.\n\nYou can read it on our AI Automation page, or see our websites in the portfolio.", actions: ["calendly", "whatsapp"], chips: ["What can you automate?", "Get a free quote"] };
    }
    if (/web|site|store|shop|shopify|ecommerce|e-commerce|landing/.test(q)) {
      return { text: "We build high-converting websites and online stores (including Shopify), with speed, tracking, forms and chat wired in from day one.\n\nTell us what you're building or book a free call.", actions: ["quote", "calendly", "whatsapp"] };
    }
    if (/book|call|meeting|calendly|schedule|consult/.test(q)) {
      return { text: "You can book a free strategy call on our Calendly, or message the team on WhatsApp right now.", actions: ["calendly", "whatsapp"] };
    }
    if (/contact|phone|email|office|dubai|location|address|human|person|noman|founder/.test(q)) {
      return { text: "Here's how to reach Sky Mate Digital:\n• WhatsApp (UAE): +971 58 862 1413\n• Phone (Pakistan): +92 300 0968859\n• Email: contact@skymatedigital.com\n• Office: Office No. 89, Lane 7, Sector D, DHA Bahawalpur, Bahawalpur, Pakistan\n\nOur founder, Noman Rashid, and the team usually reply on WhatsApp fastest.", actions: ["whatsapp", "quote", "calendly"] };
    }
    return { text: "Sky Mate Digital is an AI Automation & Digital Marketing Agency. We help businesses with:\n• AI assistants, WhatsApp and workflow automation\n• Paid ads, SEO, AEO and GEO\n• Social media, content and branding\n• Websites and online stores\n\nAsk me anything, get a free quote here, or jump to WhatsApp.", actions: ["quote", "calendly", "whatsapp"] };
  }

  function mountWidget() {
    if (document.getElementById("smd-chat-launcher")) return;

    var styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);

    var launcher = document.createElement("button");
    launcher.id = "smd-chat-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open the Sky Mate Digital Assistant");
    launcher.innerHTML =
      '<span class="smd-av"><img src="' + LOGO + '" alt="" /><span class="smd-chat-dot"></span></span>' +
      '<span><span class="smd-l-t">Sky Mate Assistant</span><span class="smd-l-s">Automate your business</span></span>';

    var panel = document.createElement("section");
    panel.id = "smd-chat-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Sky Mate Digital Assistant");
    panel.setAttribute("aria-hidden", "true");
    panel.innerHTML =
      '<div class="smd-chat-hairline"></div>' +
      '<div class="smd-chat-header">' +
        '<div class="smd-chat-id">' +
          '<span class="smd-av"><img src="' + LOGO + '" alt="" /></span>' +
          '<div><div class="smd-chat-title">Sky Mate Digital Assistant</div>' +
          '<div class="smd-chat-status"><span class="smd-chat-dot"></span>Online &bull; AI assistant</div></div>' +
        '</div>' +
        '<div class="smd-chat-header-actions">' +
          '<a class="smd-wa-pill" href="' + waLink("Hi Sky Mate Digital! I have a quick question.") + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
          '<button type="button" class="smd-icon-btn" id="smd-chat-close" aria-label="Close chat">&times;</button>' +
        '</div>' +
      '</div>' +
      '<div class="smd-chat-messages" id="smd-chat-messages" aria-live="polite" data-lenis-prevent></div>' +
      '<form class="smd-chat-input-row" id="smd-chat-form">' +
        '<input class="smd-chat-input" id="smd-chat-input" type="text" maxlength="1000" placeholder="Ask about automation, ads, SEO..." autocomplete="off" aria-label="Your message" />' +
        '<button type="submit" class="smd-send-btn" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>' +
      '</form>' +
      '<div class="smd-chat-foot">AI answers can be wrong. For anything important, our team will confirm on WhatsApp or a call.</div>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    var msgs = panel.querySelector("#smd-chat-messages");
    var inputEl = panel.querySelector("#smd-chat-input");
    var formEl = panel.querySelector("#smd-chat-form");
    var closeEl = panel.querySelector("#smd-chat-close");
    var sendBtn = panel.querySelector(".smd-send-btn");
    var openedOnce = false;
    var busy = false;
    var history = [];

    function scrollBottom() {
      msgs.scrollTop = msgs.scrollHeight;
    }

    function clearChips() {
      Array.prototype.forEach.call(msgs.querySelectorAll(".smd-chips"), function (c) { c.remove(); });
    }

    function addLeadForm() {
      var wrap = document.createElement("div");
      wrap.className = "smd-row";
      var inner = document.createElement("div");
      inner.className = "smd-msg bot smd-wide";
      inner.innerHTML =
        '<strong>Quick Project Request</strong>' +
        '<form class="smd-lead-form">' +
          '<input name="full_name" type="text" placeholder="Your name *" required autocomplete="name" />' +
          '<input name="email" type="email" placeholder="Work email *" required autocomplete="email" />' +
          '<input name="phone" type="tel" placeholder="WhatsApp / Phone (e.g. +971...)" autocomplete="tel" />' +
          '<select name="service">' +
            '<option value="AI & Workflow Automation">AI &amp; Workflow Automation</option>' +
            '<option value="WhatsApp & Chatbot Automation">WhatsApp &amp; Chatbot Automation</option>' +
            '<option value="Business Automation in 60 Minutes">Business Automation in 60 Minutes</option>' +
            '<option value="Digital Marketing & SEO">Paid Ads, SEO, AEO &amp; GEO</option>' +
            '<option value="Social Media & Content">Social Media &amp; Content</option>' +
            '<option value="Website / Web App">Website / Online Store</option>' +
          '</select>' +
          '<textarea name="message" rows="2" placeholder="Briefly describe your project or goal..."></textarea>' +
          '<button type="submit">Send my details</button>' +
        '</form>';
      wrap.appendChild(inner);
      msgs.appendChild(wrap);
      scrollBottom();

      var lf = inner.querySelector("form");
      lf.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var btn = lf.querySelector("button[type=submit]");
        var fd = new FormData(lf);
        var fullName = String(fd.get("full_name") || "").trim();
        var email = String(fd.get("email") || "").trim();
        var phone = String(fd.get("phone") || "").trim();
        var service = String(fd.get("service") || "").trim();
        var message = String(fd.get("message") || "").trim();
        if (!fullName || !email) return;
        btn.disabled = true;
        btn.textContent = "Sending...";

        postToCrm(FORM_ENDPOINT, {
          full_name: fullName,
          email: email,
          phone: phone || undefined,
          message: message || ("Requested a quote for " + service),
          fields: {
            channel: "website_chatbot",
            service: service,
          },
        })
          .then(function (r) {
            if (!r.ok) throw new Error("CRM status " + r.status);
            inner.innerHTML =
              '<strong>Thanks, ' + fullName.replace(/</g, "&lt;") + '!</strong>\n' +
              'Your request is in our CRM, an automatic confirmation email is on its way to ' + email.replace(/</g, "&lt;") + ', and Noman\'s team has been alerted.\n\n' +
              'Want to speak immediately?' +
              '<div class="smd-inline-actions">' +
                '<a class="smd-inline-btn wa" href="' + waLink("Hi Sky Mate Digital! I'm " + fullName + " — I just sent a request about " + service + ".") + '" target="_blank" rel="noopener noreferrer">WhatsApp Now</a>' +
                '<a class="smd-inline-btn primary" href="' + CALENDLY_URL + '" target="_blank" rel="noopener noreferrer">Book a Free Call</a>' +
              '</div>';
            scrollBottom();
          })
          .catch(function () {
            btn.disabled = false;
            btn.textContent = "Retry Send";
          });
      });
    }

    function addChips(list) {
      if (!list || !list.length) return;
      clearChips();
      var row = document.createElement("div");
      row.className = "smd-chips";
      list.slice(0, 4).forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "smd-chip";
        b.textContent = c;
        b.addEventListener("click", function () { handleQuery(c); });
        row.appendChild(b);
      });
      msgs.lastElementChild && msgs.lastElementChild.appendChild(row);
      scrollBottom();
    }

    function addBotMessage(text, opts) {
      var wrap = document.createElement("div");
      wrap.className = "smd-row";
      var el = document.createElement("div");
      el.className = "smd-msg bot";
      el.textContent = text;
      if (opts && opts.actions && opts.actions.length) {
        var row = document.createElement("div");
        row.className = "smd-inline-actions";
        opts.actions.forEach(function (act) {
          if (act === "quote") {
            var b = document.createElement("button");
            b.type = "button";
            b.className = "smd-inline-btn primary";
            b.textContent = "Get a Free Quote";
            b.addEventListener("click", addLeadForm);
            row.appendChild(b);
          } else if (act === "calendly") {
            var a = document.createElement("a");
            a.className = "smd-inline-btn ghost";
            a.href = CALENDLY_URL;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = "Book a Call";
            row.appendChild(a);
          } else if (act === "whatsapp") {
            var w = document.createElement("a");
            w.className = "smd-inline-btn wa";
            w.href = waLink("Hi Sky Mate Digital! I'm chatting on skymatedigital.com and would like to connect.");
            w.target = "_blank";
            w.rel = "noopener noreferrer";
            w.textContent = "WhatsApp " + WHATSAPP_DISPLAY;
            row.appendChild(w);
          }
        });
        el.appendChild(row);
      }
      wrap.appendChild(el);
      msgs.appendChild(wrap);
      history.push({ role: "assistant", content: text });
      if (opts && opts.chips) addChips(opts.chips);
      scrollBottom();
      if (opts && opts.showForm) addLeadForm();
    }

    function addUserMessage(text) {
      clearChips();
      var wrap = document.createElement("div");
      wrap.className = "smd-row user";
      var el = document.createElement("div");
      el.className = "smd-msg user";
      el.textContent = text;
      wrap.appendChild(el);
      msgs.appendChild(wrap);
      history.push({ role: "user", content: text });
      scrollBottom();
    }

    function showTyping() {
      var t = document.createElement("div");
      t.className = "smd-row smd-typing-row";
      t.innerHTML = '<div class="smd-typing" aria-label="Assistant is typing"><i></i><i></i><i></i></div>';
      msgs.appendChild(t);
      scrollBottom();
      return t;
    }

    function askServer() {
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 16000) : 0;
      return origFetch(CHAT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ messages: history.slice(-12) }),
        signal: ctrl ? ctrl.signal : undefined,
      }).then(function (r) {
        window.clearTimeout(timer);
        return r.json().then(function (d) {
          if (!r.ok || !d || !d.ok || !d.reply) throw new Error("fallback");
          return d;
        });
      });
    }

    function handleQuery(text) {
      var clean = (text || "").trim();
      if (!clean || busy) return;
      var lower = clean.toLowerCase();
      if (lower === "get a free quote") {
        addUserMessage(clean);
        addBotMessage("Happy to. Share a few details and we'll send a tailored quote, usually within one business day.", { actions: ["calendly", "whatsapp"] });
        addLeadForm();
        return;
      }
      if (lower === "book the 60-minute call" || lower === "book a free strategy call") {
        addUserMessage(clean);
        addBotMessage("Pick any free slot on our calendar and we'll confirm by email.", { actions: ["calendly", "whatsapp"] });
        return;
      }
      addUserMessage(clean);
      busy = true;
      sendBtn.disabled = true;
      var typing = showTyping();
      var started = Date.now();
      askServer()
        .then(function (d) {
          return { text: d.reply, actions: d.actions || [], chips: d.chips || [], showForm: false };
        })
        .catch(function () { return replyFor(clean); })
        .then(function (r) {
          var wait = Math.max(0, 450 - (Date.now() - started));
          window.setTimeout(function () {
            typing.remove();
            busy = false;
            sendBtn.disabled = false;
            addBotMessage(r.text, r);
          }, wait);
        });
    }

    function toggle(open) {
      var next = typeof open === "boolean" ? open : !panel.classList.contains("open");
      panel.classList.toggle("open", next);
      panel.setAttribute("aria-hidden", next ? "false" : "true");
      launcher.classList.toggle("smd-hide", next);
      if (next && !openedOnce) {
        openedOnce = true;
        addBotMessage(
          "Hi! I'm the Sky Mate Digital Assistant. We automate businesses and help them excel: AI assistants, WhatsApp and workflow automation, paid ads, SEO and websites.\n\nWhat would you like to automate or grow?",
          { actions: ["quote", "calendly", "whatsapp"], chips: QUICK }
        );
      }
      if (next) window.setTimeout(function () { inputEl.focus(); }, 250);
      else launcher.focus();
    }

    launcher.addEventListener("click", function () { toggle(true); });
    closeEl.addEventListener("click", function () { toggle(false); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && panel.classList.contains("open")) toggle(false);
    });
    // Other parts of the site (e.g. "Automate This" on the services globe) can open the chat with a message.
    window.addEventListener("smd:open-chat", function (ev) {
      var m = ev && ev.detail && ev.detail.message;
      toggle(true);
      if (m) window.setTimeout(function () { handleQuery(m); }, 350);
    });
    formEl.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = inputEl.value;
      inputEl.value = "";
      handleQuery(val);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountWidget);
  } else {
    mountWidget();
  }
})();
