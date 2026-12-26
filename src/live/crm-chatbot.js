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

  // 4. Conversational Chatbot Widget (grounded in Sky Mate Digital services)
  var styles = [
    "#smd-chat-launcher{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border:none;border-radius:999px;background:linear-gradient(135deg,#2A62EB 0%,#1B44B8 100%);color:#fff;font-family:Inter,system-ui,-apple-system,sans-serif;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 12px 30px rgba(42,98,235,.38);transition:transform .18s ease,box-shadow .18s ease;}",
    "#smd-chat-launcher:hover{transform:translateY(-2px);box-shadow:0 16px 36px rgba(42,98,235,.48);}",
    ".smd-chat-dot{width:9px;height:9px;border-radius:50%;background:#34D399;box-shadow:0 0 0 3px rgba(52,211,153,.28);}",
    "#smd-chat-panel{position:fixed;right:20px;bottom:80px;z-index:2147483001;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 104px);background:#0B1220;color:#F8FAFC;border:1px solid rgba(148,163,184,.22);border-radius:18px;box-shadow:0 24px 60px rgba(2,6,23,.55);display:none;flex-direction:column;overflow:hidden;font-family:Inter,system-ui,-apple-system,sans-serif;}",
    "#smd-chat-panel.open{display:flex;}",
    ".smd-chat-header{padding:14px 16px;background:linear-gradient(135deg,#172554 0%,#1E3A8A 100%);display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(255,255,255,.1);}",
    ".smd-chat-title{font-size:14px;font-weight:700;line-height:1.25;color:#fff;}",
    ".smd-chat-status{font-size:11px;color:#BFDBFE;display:flex;align-items:center;gap:6px;margin-top:2px;}",
    ".smd-chat-header-actions{display:flex;align-items:center;gap:8px;}",
    ".smd-wa-pill{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;background:#16A34A;color:#fff;font-size:11px;font-weight:600;text-decoration:none;white-space:nowrap;}",
    ".smd-wa-pill:hover{background:#15803D;}",
    ".smd-icon-btn{background:rgba(255,255,255,.12);border:none;color:#fff;width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:18px;line-height:1;display:inline-flex;align-items:center;justify-content:center;}",
    ".smd-icon-btn:hover{background:rgba(255,255,255,.22);}",
    ".smd-chat-messages{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#0F172A;}",
    ".smd-msg{max-width:86%;padding:10px 13px;border-radius:14px;font-size:13px;line-height:1.5;white-space:pre-line;word-break:break-word;}",
    ".smd-msg.bot{align-self:flex-start;background:#1E293B;color:#F1F5F9;border:1px solid rgba(148,163,184,.16);border-bottom-left-radius:4px;}",
    ".smd-msg.user{align-self:flex-end;background:#2A62EB;color:#fff;border-bottom-right-radius:4px;}",
    ".smd-msg a{color:#93C5FD;text-decoration:underline;}",
    ".smd-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px;background:#0B1220;border-top:1px solid rgba(148,163,184,.14);}",
    ".smd-chip{padding:6px 10px;border-radius:999px;border:1px solid rgba(96,165,250,.35);background:rgba(42,98,235,.14);color:#DBEAFE;font-size:11.5px;font-weight:500;cursor:pointer;}",
    ".smd-chip:hover{background:rgba(42,98,235,.3);}",
    ".smd-chat-input-row{display:flex;gap:8px;padding:10px 12px;background:#0B1220;border-top:1px solid rgba(148,163,184,.16);}",
    ".smd-chat-input{flex:1;background:#1E293B;border:1px solid rgba(148,163,184,.25);border-radius:10px;padding:9px 12px;color:#fff;font-size:13px;outline:none;}",
    ".smd-chat-input:focus{border-color:#60A5FA;}",
    ".smd-send-btn{padding:0 14px;border:none;border-radius:10px;background:#2A62EB;color:#fff;font-size:13px;font-weight:600;cursor:pointer;}",
    ".smd-send-btn:hover{background:#1D4ED8;}",
    ".smd-lead-form{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding:12px;background:#0B1220;border:1px solid rgba(96,165,250,.3);border-radius:12px;}",
    ".smd-lead-form input,.smd-lead-form select,.smd-lead-form textarea{width:100%;box-sizing:border-box;background:#1E293B;border:1px solid rgba(148,163,184,.25);border-radius:8px;padding:8px 10px;color:#fff;font-size:12.5px;font-family:inherit;outline:none;}",
    ".smd-lead-form button[type=submit]{padding:9px 12px;border:none;border-radius:8px;background:#2A62EB;color:#fff;font-size:13px;font-weight:600;cursor:pointer;}",
    ".smd-lead-form button[type=submit]:disabled{opacity:.6;cursor:not-allowed;}",
    ".smd-inline-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}",
    ".smd-inline-btn{display:inline-flex;align-items:center;padding:6px 10px;border-radius:8px;font-size:12px;font-weight:600;text-decoration:none;cursor:pointer;border:none;}",
    ".smd-inline-btn.primary{background:#2A62EB;color:#fff;}",
    ".smd-inline-btn.wa{background:#16A34A;color:#fff;}",
    ".smd-inline-btn.ghost{background:rgba(255,255,255,.1);color:#E2E8F0;}",
    "#smd-crm-toast{position:fixed;left:20px;bottom:20px;z-index:2147483002;width:340px;max-width:calc(100vw - 40px);background:#0B1220;color:#F8FAFC;border:1px solid rgba(52,211,153,.4);border-radius:14px;padding:14px 16px;box-shadow:0 18px 44px rgba(2,6,23,.5);font-family:Inter,system-ui,-apple-system,sans-serif;}",
    ".smd-toast-head{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px;color:#34D399;}",
    ".smd-toast-close{background:none;border:none;color:#94A3B8;font-size:18px;cursor:pointer;padding:0 4px;}",
    ".smd-toast-sub{margin:6px 0 10px;font-size:12.5px;line-height:1.45;color:#CBD5E1;}",
    ".smd-wa-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:9px;background:#16A34A;color:#fff;font-size:12.5px;font-weight:600;text-decoration:none;}",
    ".smd-wa-btn:hover{background:#15803D;}",
  ].join("");

  function replyFor(input) {
    var q = (input || "").toLowerCase();
    if (/price|cost|quote|budget|package|how much|proposal|estimate/.test(q)) {
      return {
        text:
          "Every Sky Mate Digital project is scoped to your exact goals — whether it's a high-converting website, mobile app, paid ads funnel, or AI/n8n/GoHighLevel automation.\n\nShare a few quick details below and we'll send a tailored quote (plus an automatic confirmation email right away):",
        showForm: true,
        actions: ["calendly", "whatsapp"],
      };
    }
    if (/ai|automation|n8n|ghl|gohighlevel|crm|chatbot|voice|workflow/.test(q)) {
      return {
        text:
          "We build end-to-end AI & workflow automation systems:\n• n8n & Zapier multi-step automations\n• GoHighLevel & custom CRM pipelines\n• Website AI chatbots & WhatsApp / voice receptionists\n• Automated lead capture, instant alerts & follow-ups\n\nWant us to map out an automation for your business?",
        actions: ["quote", "calendly", "whatsapp"],
      };
    }
    if (/web|site|app|mobile|ecommerce|shopify|wordpress|next|react|develop/.test(q)) {
      return {
        text:
          "Our engineering team builds fast, conversion-focused digital products:\n• Custom websites & landing pages (React, Next.js, WordPress)\n• E-commerce stores & web portals\n• iOS & Android mobile apps\n• Ongoing maintenance, speed & security optimization\n\nTell us what you're building or book a free 15-min discovery call.",
        actions: ["quote", "calendly", "whatsapp"],
      };
    }
    if (/seo|market|ads|meta|google|social|lead|media buy|traffic/.test(q)) {
      return {
        text:
          "Our performance marketing & SEO team helps brands scale predictable leads:\n• Meta, Google & LinkedIn paid media buying\n• Technical & local SEO (UAE, GCC & global)\n• Conversion tracking (GTM, GA4, CRM attribution)\n\nWould you like a free audit or quote for your campaigns?",
        actions: ["quote", "calendly", "whatsapp"],
      };
    }
    if (/book|call|meeting|calendly|schedule|consult/.test(q)) {
      return {
        text:
          "You can book a free 15-minute strategy call directly on our Calendly — or message Noman's team on WhatsApp right now.",
        actions: ["calendly", "whatsapp"],
      };
    }
    if (/contact|whatsapp|phone|email|office|dubai|location|address|human|noman/.test(q)) {
      return {
        text:
          "Here's how to reach Sky Mate Digital directly:\n• WhatsApp (UAE): +971 58 862 1413\n• Phone (Pakistan): +92 300 0968859\n• Email: contact@skymatedigitals.com\n• Dubai Office: RAG Tower Business Center, Al Barsha, Dubai\n\nTap below to chat on WhatsApp immediately or leave your details here.",
        actions: ["whatsapp", "quote", "calendly"],
      };
    }
    return {
      text:
        "Welcome to Sky Mate Digital! We help businesses worldwide with:\n• Custom Websites & Mobile Apps\n• AI, n8n & CRM Automation\n• Performance Marketing, Media Buying & SEO\n• Website Maintenance & Support\n\nAsk me anything about our services, request a free quote right here, or jump straight to WhatsApp.",
      actions: ["quote", "calendly", "whatsapp"],
    };
  }

  function mountWidget() {
    if (document.getElementById("smd-chat-launcher")) return;

    var styleEl = document.createElement("style");
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);

    var launcher = document.createElement("button");
    launcher.id = "smd-chat-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Chat with Sky Mate Digital");
    launcher.innerHTML = '<span class="smd-chat-dot"></span><span>Chat with Sky Mate</span>';

    var panel = document.createElement("div");
    panel.id = "smd-chat-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Sky Mate Digital Assistant");
    panel.innerHTML =
      '<div class="smd-chat-header">' +
        '<div>' +
          '<div class="smd-chat-title">Sky Mate Digital Assistant</div>' +
          '<div class="smd-chat-status"><span class="smd-chat-dot"></span>Instant replies &bull; Dubai &amp; Global</div>' +
        '</div>' +
        '<div class="smd-chat-header-actions">' +
          '<a class="smd-wa-pill" href="' + waLink("Hi Sky Mate Digital! I have a quick question.") + '" target="_blank" rel="noopener noreferrer">WhatsApp</a>' +
          '<button type="button" class="smd-icon-btn" id="smd-chat-close" aria-label="Close chat">&times;</button>' +
        '</div>' +
      '</div>' +
      '<div class="smd-chat-messages" id="smd-chat-messages"></div>' +
      '<div class="smd-chips" id="smd-chat-chips">' +
        '<button type="button" class="smd-chip" data-q="What services do you offer?">Services</button>' +
        '<button type="button" class="smd-chip" data-q="Tell me about AI & CRM automation">AI &amp; Automation</button>' +
        '<button type="button" class="smd-chip" data-q="I want a free quote">Get a Quote</button>' +
        '<button type="button" class="smd-chip" data-q="Book a free strategy call">Book a Call</button>' +
      '</div>' +
      '<form class="smd-chat-input-row" id="smd-chat-form">' +
        '<input class="smd-chat-input" id="smd-chat-input" type="text" placeholder="Ask about websites, AI, SEO, or pricing..." autocomplete="off" />' +
        '<button type="submit" class="smd-send-btn">Send</button>' +
      '</form>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    var msgs = panel.querySelector("#smd-chat-messages");
    var inputEl = panel.querySelector("#smd-chat-input");
    var formEl = panel.querySelector("#smd-chat-form");
    var closeEl = panel.querySelector("#smd-chat-close");
    var chipsEl = panel.querySelector("#smd-chat-chips");
    var openedOnce = false;

    function scrollBottom() {
      msgs.scrollTop = msgs.scrollHeight;
    }

    function addLeadForm() {
      var wrap = document.createElement("div");
      wrap.className = "smd-msg bot";
      wrap.innerHTML =
        '<strong>Quick Project Request</strong>' +
        '<form class="smd-lead-form">' +
          '<input name="full_name" type="text" placeholder="Your name *" required />' +
          '<input name="email" type="email" placeholder="Work email *" required />' +
          '<input name="phone" type="tel" placeholder="WhatsApp / Phone (e.g. +971...)" />' +
          '<select name="service">' +
            '<option value="Website / Web App">Website / Web App</option>' +
            '<option value="AI & Workflow Automation">AI &amp; Workflow Automation (n8n / CRM)</option>' +
            '<option value="Digital Marketing & SEO">Digital Marketing, Ads &amp; SEO</option>' +
            '<option value="Mobile App Development">Mobile App Development</option>' +
            '<option value="Website Maintenance">Website Maintenance</option>' +
          '</select>' +
          '<textarea name="message" rows="2" placeholder="Briefly describe your project or goal..."></textarea>' +
          '<button type="submit">Send &amp; Get Instant Reply</button>' +
        '</form>';
      msgs.appendChild(wrap);
      scrollBottom();

      var lf = wrap.querySelector("form");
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
            wrap.innerHTML =
              '<strong>Thanks, ' + fullName.replace(/</g, "&lt;") + '!</strong>\n' +
              'Your request is in our CRM, an automatic confirmation email is on its way to ' + email.replace(/</g, "&lt;") + ', and Noman\'s team has been alerted.\n\n' +
              'Want to speak immediately?' +
              '<div class="smd-inline-actions">' +
                '<a class="smd-inline-btn wa" href="' + waLink("Hi Sky Mate Digital! I'm " + fullName + " — I just sent a request about " + service + ".") + '" target="_blank" rel="noopener noreferrer">WhatsApp Now</a>' +
                '<a class="smd-inline-btn primary" href="' + CALENDLY_URL + '" target="_blank" rel="noopener noreferrer">Book 15-Min Call</a>' +
              '</div>';
            scrollBottom();
          })
          .catch(function () {
            btn.disabled = false;
            btn.textContent = "Retry Send";
          });
      });
    }

    function addBotMessage(text, opts) {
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
      msgs.appendChild(el);
      scrollBottom();
      if (opts && opts.showForm) addLeadForm();
    }

    function addUserMessage(text) {
      var el = document.createElement("div");
      el.className = "smd-msg user";
      el.textContent = text;
      msgs.appendChild(el);
      scrollBottom();
    }

    function handleQuery(text) {
      var clean = (text || "").trim();
      if (!clean) return;
      addUserMessage(clean);
      var r = replyFor(clean);
      window.setTimeout(function () {
        addBotMessage(r.text, r);
      }, 220);
    }

    function toggle(open) {
      var next = typeof open === "boolean" ? open : !panel.classList.contains("open");
      panel.classList.toggle("open", next);
      if (next && !openedOnce) {
        openedOnce = true;
        addBotMessage(
          "Hi! I'm the Sky Mate Digital Assistant. Ask me about our websites, mobile apps, AI & CRM automation, or SEO/ads — or grab a free quote right here.",
          { actions: ["quote", "calendly", "whatsapp"] }
        );
      }
      if (next) inputEl.focus();
    }

    launcher.addEventListener("click", function () { toggle(); });
    closeEl.addEventListener("click", function () { toggle(false); });
    chipsEl.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest(".smd-chip") : null;
      if (!btn) return;
      var q = btn.getAttribute("data-q");
      if (q) handleQuery(q);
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
