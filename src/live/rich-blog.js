/* Sky Mate Digital — Rich Blog Reader, Interactive Charts/Media Engine & Admin Visual Block Composer */
(function () {
  if (typeof window === "undefined" || window.__SMD_RICH_BLOG__) return;

  var PALETTE = ["#3B82F6", "#10B981", "#F59E0B", "#A855F7", "#EC4899", "#06B6D4", "#F97316"];
  var WHATSAPP_URL = "https://wa.me/971588621413";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(s) {
    return String(s || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 64) || "section";
  }

  function safeUrl(u) {
    var s = String(u || "").trim();
    if (!s) return "";
    if (/^(https?:\/\/|\/(?!\/)|#|mailto:)/i.test(s)) return s;
    return "";
  }

  function fmtVal(v, prefix, unit) {
    var n = Number(v);
    var numStr = Number.isFinite(n)
      ? Math.abs(n) >= 1000
        ? n.toLocaleString("en-US", { maximumFractionDigits: 1 })
        : String(Math.round(n * 100) / 100)
      : String(v);
    return (prefix || "") + numStr + (unit || "");
  }

  function injectStyles() {
    if (document.getElementById("smd-rich-blog-styles")) return;
    var st = document.createElement("style");
    st.id = "smd-rich-blog-styles";
    st.textContent = [
      "html { scroll-behavior: smooth; }",
      ".smd-reading-progress { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 9998; background: linear-gradient(90deg,#2A62EB,#38BDF8,#34D399); transform-origin: left center; transform: scaleX(0); pointer-events: none; transition: transform 60ms linear; box-shadow: 0 0 12px rgba(59,130,246,0.6); }",
      ".smd-toc-card { margin: 1.75rem 0 2.25rem; border-radius: 1rem; border: 1px solid rgba(255,255,255,0.1); background: linear-gradient(180deg,rgba(16,22,38,0.92),rgba(11,16,30,0.95)); overflow: hidden; box-shadow: 0 10px 30px -15px rgba(0,0,0,0.6); }",
      ".smd-toc-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0.9rem 1.25rem; background: transparent; border: 0; color: #fff; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; cursor: pointer; }",
      ".smd-toc-toggle svg { transition: transform 0.2s ease; color: #60A5FA; }",
      ".smd-toc-card[data-open='true'] .smd-toc-toggle svg { transform: rotate(180deg); }",
      ".smd-toc-body { padding: 0 1.25rem 1.1rem; border-top: 1px solid rgba(255,255,255,0.06); }",
      ".smd-toc-card[data-open='false'] .smd-toc-body { display: none; }",
      ".smd-toc-list { list-style: none; margin: 0.75rem 0 0; padding: 0; display: grid; gap: 0.35rem; }",
      ".smd-toc-link { display: block; border-left: 2px solid rgba(255,255,255,0.12); padding: 0.3rem 0.75rem; font-size: 0.88rem; color: rgba(255,255,255,0.68); text-decoration: none; transition: all 0.15s ease; border-radius: 0 0.4rem 0.4rem 0; }",
      ".smd-toc-link.depth-3 { padding-left: 1.5rem; font-size: 0.82rem; }",
      ".smd-toc-link:hover { color: #fff; background: rgba(255,255,255,0.04); border-left-color: rgba(96,165,250,0.6); }",
      ".smd-toc-link.active { color: #60A5FA; font-weight: 600; border-left-color: #3B82F6; background: rgba(42,98,235,0.12); }",
      ".smd-rich-enhanced h2, .smd-rich-enhanced h3, .smd-rich-enhanced h4 { scroll-margin-top: 100px; }",
      ".smd-rich-enhanced img { cursor: zoom-in; transition: transform 0.25s ease, box-shadow 0.25s ease; }",
      ".smd-rich-enhanced img:hover { transform: scale(1.008); box-shadow: 0 16px 40px -15px rgba(42,98,235,0.35); }",
      ".smd-chart-card { position: relative; margin: 2rem 0; padding: 1.5rem; border-radius: 1.25rem; border: 1px solid rgba(255,255,255,0.11); background: linear-gradient(160deg,#11182c 0%,#0b1020 100%); box-shadow: 0 18px 45px -24px rgba(0,0,0,0.85); }",
      ".smd-chart-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.1rem; }",
      ".smd-chart-title { margin: 0 !important; font-size: 1.15rem !important; font-weight: 700 !important; color: #fff !important; line-height: 1.3 !important; }",
      ".smd-chart-sub { margin: 0.25rem 0 0 !important; font-size: 0.84rem !important; color: rgba(255,255,255,0.58) !important; }",
      ".smd-chart-legend { display: flex; flex-wrap: wrap; gap: 0.75rem; font-size: 0.78rem; color: rgba(255,255,255,0.75); }",
      ".smd-chart-legend-item { display: inline-flex; align-items: center; gap: 0.4rem; }",
      ".smd-chart-dot { width: 9px; height: 9px; border-radius: 999px; display: inline-block; }",
      ".smd-chart-svg-wrap { position: relative; width: 100%; overflow-x: auto; }",
      ".smd-chart-svg { display: block; width: 100%; height: auto; overflow: visible; }",
      ".smd-chart-bar, .smd-chart-point, .smd-chart-slice { transition: opacity 0.15s ease, filter 0.15s ease; cursor: pointer; }",
      ".smd-chart-bar:hover, .smd-chart-point:hover, .smd-chart-slice:hover { filter: brightness(1.18); }",
      ".smd-chart-tooltip { position: absolute; pointer-events: none; z-index: 20; padding: 0.45rem 0.7rem; border-radius: 0.6rem; background: rgba(7,11,22,0.96); border: 1px solid rgba(96,165,250,0.45); color: #fff; font-size: 0.78rem; line-height: 1.35; box-shadow: 0 10px 25px rgba(0,0,0,0.6); opacity: 0; transform: translate(-50%,-110%); transition: opacity 0.12s ease; white-space: nowrap; }",
      ".smd-chart-source { margin: 0.9rem 0 0 !important; font-size: 0.75rem !important; color: rgba(255,255,255,0.45) !important; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 0.6rem; }",
      ".smd-kpi-wrap { margin: 2rem 0; }",
      ".smd-kpi-heading { margin: 0 0 0.85rem !important; font-size: 0.8rem !important; font-weight: 700 !important; text-transform: uppercase; letter-spacing: 0.12em; color: #60A5FA !important; }",
      ".smd-kpi-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(170px,1fr)); gap: 0.9rem; }",
      ".smd-kpi-card { padding: 1.15rem 1.25rem; border-radius: 1rem; border: 1px solid rgba(255,255,255,0.1); background: linear-gradient(155deg,rgba(42,98,235,0.12),rgba(16,22,38,0.92)); }",
      ".smd-kpi-val { font-size: 1.75rem; font-weight: 800; color: #fff; letter-spacing: -0.02em; line-height: 1.15; }",
      ".smd-kpi-label { margin-top: 0.35rem; font-size: 0.82rem; font-weight: 500; color: rgba(255,255,255,0.72); }",
      ".smd-kpi-delta { display: inline-block; margin-top: 0.5rem; padding: 0.15rem 0.55rem; border-radius: 999px; font-size: 0.72rem; font-weight: 700; background: rgba(16,185,129,0.16); color: #34D399; }",
      ".smd-kpi-delta.neg { background: rgba(239,68,68,0.16); color: #F87171; }",
      ".smd-kpi-note { margin-top: 0.4rem; font-size: 0.75rem; color: rgba(255,255,255,0.48); }",
      ".smd-takeaways { margin: 2rem 0; padding: 1.4rem 1.5rem; border-radius: 1.15rem; border: 1px solid rgba(52,211,153,0.28); border-left: 4px solid #10B981; background: linear-gradient(160deg,rgba(16,185,129,0.1),rgba(16,22,38,0.92)); }",
      ".smd-takeaways-title { display: flex; align-items: center; gap: 0.5rem; margin: 0 0 0.85rem !important; font-size: 0.95rem !important; font-weight: 700 !important; text-transform: uppercase; letter-spacing: 0.08em; color: #34D399 !important; }",
      ".smd-takeaways ul { list-style: none !important; margin: 0 !important; padding: 0 !important; display: grid; gap: 0.55rem; }",
      ".smd-takeaways li { position: relative; padding-left: 1.5rem !important; margin: 0 !important; font-size: 0.96rem; color: rgba(255,255,255,0.88); line-height: 1.55; }",
      ".smd-takeaways li::before { content: '✓'; position: absolute; left: 0; top: 0; color: #34D399; font-weight: 800; }",
      ".smd-callout { margin: 1.75rem 0; padding: 1.15rem 1.35rem; border-radius: 1rem; border: 1px solid rgba(255,255,255,0.1); border-left-width: 4px; background: rgba(255,255,255,0.03); }",
      ".smd-callout-head { display: flex; align-items: center; gap: 0.45rem; font-size: 0.78rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.45rem; }",
      ".smd-callout-body { margin: 0 !important; font-size: 0.96rem; line-height: 1.65; color: rgba(255,255,255,0.86); }",
      ".smd-callout-tip { border-left-color: #10B981; background: rgba(16,185,129,0.08); } .smd-callout-tip .smd-callout-head { color: #34D399; }",
      ".smd-callout-note { border-left-color: #3B82F6; background: rgba(59,130,246,0.08); } .smd-callout-note .smd-callout-head { color: #60A5FA; }",
      ".smd-callout-important { border-left-color: #A855F7; background: rgba(168,85,247,0.09); } .smd-callout-important .smd-callout-head { color: #C084FC; }",
      ".smd-callout-warning { border-left-color: #F59E0B; background: rgba(245,158,11,0.09); } .smd-callout-warning .smd-callout-head { color: #FBBF24; }",
      ".smd-callout-case-study { border-left-color: #06B6D4; background: rgba(6,182,212,0.09); } .smd-callout-case-study .smd-callout-head { color: #22D3EE; }",
      ".smd-table-wrap { margin: 1.85rem 0; overflow-x: auto; border-radius: 1rem; border: 1px solid rgba(255,255,255,0.1); background: #0e1424; box-shadow: 0 12px 30px -18px rgba(0,0,0,0.75); }",
      ".smd-table-caption { padding: 0.85rem 1.15rem; font-size: 0.92rem; font-weight: 700; color: #fff; border-bottom: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.02); }",
      ".smd-table-wrap table { width: 100%; border-collapse: collapse; margin: 0 !important; font-size: 0.9rem; }",
      ".smd-table-wrap thead { background: rgba(42,98,235,0.14); }",
      ".smd-table-wrap th { padding: 0.8rem 1rem !important; text-align: left; font-weight: 700; color: #fff !important; white-space: nowrap; border-bottom: 1px solid rgba(255,255,255,0.12); }",
      ".smd-table-wrap td { padding: 0.78rem 1rem !important; border-top: 1px solid rgba(255,255,255,0.07); color: rgba(255,255,255,0.82); vertical-align: top; }",
      ".smd-table-wrap tbody tr:hover { background: rgba(255,255,255,0.03); }",
      ".smd-faq { margin: 2.25rem 0; }",
      ".smd-faq-title { margin: 0 0 1rem !important; font-size: 1.45rem !important; font-weight: 700 !important; color: #fff !important; }",
      ".smd-faq-list { border-radius: 1.1rem; border: 1px solid rgba(255,255,255,0.1); background: #0e1424; overflow: hidden; }",
      ".smd-faq-item { border-bottom: 1px solid rgba(255,255,255,0.08); }",
      ".smd-faq-item:last-child { border-bottom: 0; }",
      ".smd-faq-item summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.05rem 1.25rem; font-weight: 600; font-size: 0.98rem; color: #fff; user-select: none; }",
      ".smd-faq-item summary::-webkit-details-marker { display: none; }",
      ".smd-faq-item summary::after { content: '+'; font-size: 1.25rem; font-weight: 400; color: #60A5FA; transition: transform 0.2s ease; flex-shrink: 0; }",
      ".smd-faq-item[open] summary::after { content: '−'; }",
      ".smd-faq-ans { padding: 0 1.25rem 1.1rem; margin: 0 !important; font-size: 0.93rem; line-height: 1.65; color: rgba(255,255,255,0.75); }",
      ".smd-gallery { margin: 2rem 0; display: grid; gap: 1rem; }",
      ".smd-gallery.cols-1 { grid-template-columns: 1fr; }",
      ".smd-gallery.cols-2 { grid-template-columns: repeat(auto-fit,minmax(260px,1fr)); }",
      ".smd-gallery.cols-3 { grid-template-columns: repeat(auto-fit,minmax(200px,1fr)); }",
      ".smd-figure { margin: 0 !important; border-radius: 1rem; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); background: #0e1424; }",
      ".smd-figure img { width: 100%; height: auto; display: block; margin: 0 !important; border: 0 !important; border-radius: 0 !important; }",
      ".smd-figure figcaption { padding: 0.65rem 0.9rem; font-size: 0.8rem; color: rgba(255,255,255,0.62); text-align: center; border-top: 1px solid rgba(255,255,255,0.06); }",
      ".smd-cta-card { margin: 2.25rem 0; padding: 1.6rem 1.75rem; border-radius: 1.25rem; border: 1px solid rgba(42,98,235,0.45); background: linear-gradient(135deg,rgba(42,98,235,0.18),rgba(14,20,36,0.96)); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.25rem; }",
      ".smd-cta-card h4 { margin: 0 0 0.35rem !important; font-size: 1.2rem !important; font-weight: 700 !important; color: #fff !important; }",
      ".smd-cta-card p { margin: 0 !important; font-size: 0.9rem !important; color: rgba(255,255,255,0.74) !important; max-width: 520px; }",
      ".smd-cta-actions { display: flex; flex-wrap: wrap; gap: 0.65rem; }",
      ".smd-cta-btn { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.65rem 1.2rem; border-radius: 999px; font-size: 0.85rem; font-weight: 600; text-decoration: none !important; transition: transform 0.15s ease, filter 0.15s ease; }",
      ".smd-cta-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }",
      ".smd-cta-btn.primary { background: #2A62EB; color: #fff !important; }",
      ".smd-cta-btn.whatsapp { background: rgba(16,185,129,0.16); color: #34D399 !important; border: 1px solid rgba(16,185,129,0.35); }",
      ".smd-lightbox { position: fixed; inset: 0; z-index: 10050; background: rgba(5,8,18,0.92); backdrop-filter: blur(8px); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.5rem; animation: smdFadeIn 0.18s ease; }",
      ".smd-lightbox img { max-width: 92vw; max-height: 82vh; border-radius: 0.85rem; border: 1px solid rgba(255,255,255,0.15); box-shadow: 0 25px 60px rgba(0,0,0,0.85); object-fit: contain; }",
      ".smd-lightbox-cap { margin-top: 0.85rem; font-size: 0.88rem; color: rgba(255,255,255,0.8); text-align: center; max-width: 720px; }",
      ".smd-lightbox-close { position: fixed; top: 1rem; right: 1.25rem; width: 40px; height: 40px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.2); background: rgba(15,20,36,0.9); color: #fff; font-size: 1.35rem; cursor: pointer; display: flex; align-items: center; justify-content: center; }",
      ".smd-modal-backdrop { position: fixed; inset: 0; z-index: 10060; background: rgba(5,8,18,0.82); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 1rem; }",
      ".smd-modal { width: 100%; max-width: 680px; max-height: 90vh; overflow-y: auto; border-radius: 1.25rem; border: 1px solid rgba(255,255,255,0.14); background: #0f1526; color: #fff; box-shadow: 0 25px 70px rgba(0,0,0,0.85); font-family: Inter,system-ui,sans-serif; }",
      ".smd-modal-head { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.35rem; border-bottom: 1px solid rgba(255,255,255,0.09); }",
      ".smd-modal-head h3 { margin: 0; font-size: 1.05rem; font-weight: 700; }",
      ".smd-modal-body { padding: 1.25rem 1.35rem; display: grid; gap: 0.9rem; }",
      ".smd-modal-foot { display: flex; justify-content: flex-end; gap: 0.65rem; padding: 0.95rem 1.35rem; border-top: 1px solid rgba(255,255,255,0.09); background: rgba(255,255,255,0.02); }",
      ".smd-field label { display: block; font-size: 0.75rem; font-weight: 600; color: rgba(255,255,255,0.68); margin-bottom: 0.35rem; }",
      ".smd-input, .smd-select, .smd-textarea { width: 100%; box-sizing: border-box; background: #161d33; border: 1px solid rgba(255,255,255,0.12); border-radius: 0.65rem; padding: 0.55rem 0.75rem; color: #fff; font-size: 0.85rem; outline: none; }",
      ".smd-input:focus, .smd-select:focus, .smd-textarea:focus { border-color: #3B82F6; }",
      ".smd-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }",
      ".smd-btn { padding: 0.55rem 1rem; border-radius: 0.65rem; font-size: 0.82rem; font-weight: 600; cursor: pointer; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.06); color: #fff; }",
      ".smd-btn:hover { background: rgba(255,255,255,0.12); }",
      ".smd-btn.primary { background: #2A62EB; border-color: #2A62EB; }",
      ".smd-btn.primary:hover { background: #2151c9; }",
      ".smd-btn.danger { color: #F87171; border-color: rgba(248,113,113,0.3); background: rgba(248,113,113,0.08); }",
      "@keyframes smdFadeIn { from { opacity: 0; } to { opacity: 1; } }",
    ].join("\n");
    document.head.appendChild(st);
  }

  function openLightbox(src, caption) {
    var old = document.querySelector(".smd-lightbox");
    if (old) old.remove();
    var box = document.createElement("div");
    box.className = "smd-lightbox";
    box.innerHTML =
      '<button type="button" class="smd-lightbox-close" aria-label="Close">&times;</button>' +
      '<img src="' + esc(src) + '" alt="' + esc(caption || "") + '" />' +
      (caption ? '<div class="smd-lightbox-cap">' + esc(caption) + "</div>" : "");
    function close() {
      box.remove();
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) {
      if (e.key === "Escape") close();
    }
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target.classList.contains("smd-lightbox-close")) close();
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(box);
  }

  function buildChartEl(cfg) {
    var type = String(cfg.type || "bar").toLowerCase();
    var title = cfg.title || "";
    var subtitle = cfg.subtitle || "";
    var source = cfg.source || "";
    var unit = cfg.unit || "";
    var prefix = cfg.prefix || "";
    var labels = Array.isArray(cfg.labels) ? cfg.labels : [];
    var series = Array.isArray(cfg.series) && cfg.series.length
      ? cfg.series
      : [{ name: cfg.seriesName || "Value", values: Array.isArray(cfg.values) ? cfg.values : [], color: cfg.color || PALETTE[0] }];

    series = series.map(function (s, idx) {
      return {
        name: s.name || "Series " + (idx + 1),
        values: (s.values || []).map(function (v) { return Number(v) || 0; }),
        color: s.color || PALETTE[idx % PALETTE.length],
      };
    });

    var card = document.createElement("div");
    card.className = "smd-chart-card";

    var headHtml = '<div class="smd-chart-head"><div>' +
      (title ? '<h4 class="smd-chart-title">' + esc(title) + "</h4>" : "") +
      (subtitle ? '<p class="smd-chart-sub">' + esc(subtitle) + "</p>" : "") +
      "</div>";
    if (series.length > 1 || type === "donut" || type === "pie") {
      headHtml += '<div class="smd-chart-legend">';
      if (type === "donut" || type === "pie") {
        labels.forEach(function (lbl, i) {
          headHtml += '<span class="smd-chart-legend-item"><span class="smd-chart-dot" style="background:' + PALETTE[i % PALETTE.length] + '"></span>' + esc(lbl) + "</span>";
        });
      } else {
        series.forEach(function (s) {
          headHtml += '<span class="smd-chart-legend-item"><span class="smd-chart-dot" style="background:' + esc(s.color) + '"></span>' + esc(s.name) + "</span>";
        });
      }
      headHtml += "</div>";
    }
    headHtml += "</div>";

    var svgWrap = document.createElement("div");
    svgWrap.className = "smd-chart-svg-wrap";
    var tooltip = document.createElement("div");
    tooltip.className = "smd-chart-tooltip";

    var allVals = [];
    series.forEach(function (s) { s.values.forEach(function (v) { allVals.push(v); }); });
    var maxVal = Math.max(1, Math.max.apply(null, allVals.length ? allVals : [1]));
    var mag = Math.pow(10, Math.floor(Math.log10(maxVal)) - 1);
    var niceMax = maxVal <= 10 ? Math.ceil(maxVal) : Math.ceil(maxVal / mag) * mag;
    if (niceMax < maxVal) niceMax = maxVal;

    var svgMarkup = "";

    if (type === "donut" || type === "pie") {
      var vals = series[0].values;
      var total = vals.reduce(function (a, b) { return a + Math.max(0, b); }, 0) || 1;
      var cx = 160, cy = 125, r = 92, inner = type === "pie" ? 0 : 54;
      var angle = -Math.PI / 2;
      var paths = "";
      vals.forEach(function (v, i) {
        var frac = Math.max(0, v) / total;
        var sweep = frac * Math.PI * 2;
        if (sweep >= Math.PI * 1.9999) sweep = Math.PI * 1.9999;
        var x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
        var x2 = cx + r * Math.cos(angle + sweep), y2 = cy + r * Math.sin(angle + sweep);
        var large = sweep > Math.PI ? 1 : 0;
        var d;
        if (inner > 0) {
          var ix1 = cx + inner * Math.cos(angle + sweep), iy1 = cy + inner * Math.sin(angle + sweep);
          var ix2 = cx + inner * Math.cos(angle), iy2 = cy + inner * Math.sin(angle);
          d = "M " + x1 + " " + y1 + " A " + r + " " + r + " 0 " + large + " 1 " + x2 + " " + y2 +
              " L " + ix1 + " " + iy1 + " A " + inner + " " + inner + " 0 " + large + " 0 " + ix2 + " " + iy2 + " Z";
        } else {
          d = "M " + cx + " " + cy + " L " + x1 + " " + y1 + " A " + r + " " + r + " 0 " + large + " 1 " + x2 + " " + y2 + " Z";
        }
        var pct = Math.round(frac * 1000) / 10;
        var tip = esc((labels[i] || "Slice " + (i + 1)) + ": " + fmtVal(v, prefix, unit) + " (" + pct + "%)");
        paths += '<path class="smd-chart-slice" d="' + d + '" fill="' + PALETTE[i % PALETTE.length] + '" data-tip="' + tip + '" />';
        angle += sweep;
      });
      var centerText = type === "donut"
        ? '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">' + esc(fmtVal(total, prefix, unit)) + '</text>' +
          '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-size="11">Total</text>'
        : "";
      var rightList = "";
      vals.forEach(function (v, i) {
        var ry = 38 + i * 30;
        var pct = Math.round((Math.max(0, v) / total) * 1000) / 10;
        rightList += '<rect x="295" y="' + (ry - 10) + '" width="10" height="10" rx="3" fill="' + PALETTE[i % PALETTE.length] + '" />' +
          '<text x="313" y="' + ry + '" fill="rgba(255,255,255,0.85)" font-size="12" font-weight="600">' + esc(labels[i] || "") + '</text>' +
          '<text x="580" y="' + ry + '" text-anchor="end" fill="#60A5FA" font-size="12" font-weight="700">' + esc(fmtVal(v, prefix, unit)) + ' (' + pct + '%)</text>';
      });
      svgMarkup = '<svg class="smd-chart-svg" viewBox="0 0 600 ' + Math.max(250, 48 + vals.length * 30) + '" role="img" aria-label="' + esc(title || "Donut chart") + '">' + paths + centerText + rightList + "</svg>";
    } else if (type === "hbar") {
      var rowH = 38;
      var padL = 155, padR = 72, padT = 14, padB = 18;
      var W = 640, H = padT + padB + Math.max(1, labels.length) * rowH;
      var plotW = W - padL - padR;
      var body = "";
      labels.forEach(function (lbl, i) {
        var y = padT + i * rowH;
        body += '<text x="' + (padL - 12) + '" y="' + (y + 21) + '" text-anchor="end" fill="rgba(255,255,255,0.8)" font-size="12">' + esc(String(lbl).slice(0, 24)) + "</text>";
        body += '<rect x="' + padL + '" y="' + (y + 6) + '" width="' + plotW + '" height="20" rx="6" fill="rgba(255,255,255,0.05)" />';
        var v = series[0].values[i] || 0;
        var bw = Math.max(3, (v / niceMax) * plotW);
        var col = series.length === 1 && cfg.multicolor ? PALETTE[i % PALETTE.length] : series[0].color;
        var tip = esc(lbl + ": " + fmtVal(v, prefix, unit));
        body += '<rect class="smd-chart-bar" x="' + padL + '" y="' + (y + 6) + '" width="' + bw + '" height="20" rx="6" fill="' + esc(col) + '" data-tip="' + tip + '" />';
        body += '<text x="' + (padL + bw + 8) + '" y="' + (y + 21) + '" fill="#fff" font-size="12" font-weight="700">' + esc(fmtVal(v, prefix, unit)) + "</text>";
      });
      svgMarkup = '<svg class="smd-chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(title || "Horizontal bar chart") + '">' + body + "</svg>";
    } else if (type === "line" || type === "area") {
      var W = 640, H = 260, padL = 56, padR = 24, padT = 22, padB = 42;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var grid = "";
      for (var g = 0; g <= 4; g++) {
        var gy = padT + (plotH * g) / 4;
        var gv = niceMax * (1 - g / 4);
        grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,4" />';
        grid += '<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" fill="rgba(255,255,255,0.5)" font-size="11">' + esc(fmtVal(gv, prefix, unit)) + "</text>";
      }
      var xStep = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
      var xLabels = "";
      labels.forEach(function (lbl, i) {
        var lx = labels.length > 1 ? padL + i * xStep : padL + plotW / 2;
        xLabels += '<text x="' + lx + '" y="' + (H - 14) + '" text-anchor="middle" fill="rgba(255,255,255,0.62)" font-size="11">' + esc(String(lbl).slice(0, 14)) + "</text>";
      });
      var defs = "<defs>";
      var lines = "";
      series.forEach(function (s, si) {
        var pts = labels.map(function (_, i) {
          var x = labels.length > 1 ? padL + i * xStep : padL + plotW / 2;
          var y = padT + plotH - ((s.values[i] || 0) / niceMax) * plotH;
          return { x: x, y: y, v: s.values[i] || 0, lbl: labels[i] };
        });
        var d = pts.map(function (p, i) { return (i === 0 ? "M " : "L ") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ");
        if (type === "area" && pts.length) {
          var gid = "smd-grad-" + Math.random().toString(36).slice(2, 8) + "-" + si;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + esc(s.color) + '" stop-opacity="0.35" /><stop offset="100%" stop-color="' + esc(s.color) + '" stop-opacity="0.02" /></linearGradient>';
          var areaD = d + " L " + pts[pts.length - 1].x.toFixed(1) + " " + (padT + plotH) + " L " + pts[0].x.toFixed(1) + " " + (padT + plotH) + " Z";
          lines += '<path d="' + areaD + '" fill="url(#' + gid + ')" />';
        }
        lines += '<path d="' + d + '" fill="none" stroke="' + esc(s.color) + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />';
        pts.forEach(function (p) {
          var tip = esc((series.length > 1 ? s.name + " · " : "") + p.lbl + ": " + fmtVal(p.v, prefix, unit));
          lines += '<circle class="smd-chart-point" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="#0b1020" stroke="' + esc(s.color) + '" stroke-width="2.5" data-tip="' + tip + '" />';
        });
      });
      defs += "</defs>";
      svgMarkup = '<svg class="smd-chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(title || "Line chart") + '">' + defs + grid + lines + xLabels + "</svg>";
    } else {
      var W = 640, H = 265, padL = 56, padR = 20, padT = 26, padB = 42;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var grid = "";
      for (var g = 0; g <= 4; g++) {
        var gy = padT + (plotH * g) / 4;
        var gv = niceMax * (1 - g / 4);
        grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3,4" />';
        grid += '<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" fill="rgba(255,255,255,0.5)" font-size="11">' + esc(fmtVal(gv, prefix, unit)) + "</text>";
      }
      var groupW = plotW / Math.max(1, labels.length);
      var innerW = Math.min(groupW * 0.72, 84 * series.length);
      var barW = Math.max(10, (innerW - (series.length - 1) * 4) / series.length);
      var bars = "";
      labels.forEach(function (lbl, i) {
        var gx = padL + i * groupW + (groupW - innerW) / 2;
        series.forEach(function (s, si) {
          var v = s.values[i] || 0;
          var bh = Math.max(2, (v / niceMax) * plotH);
          var bx = gx + si * (barW + 4);
          var by = padT + plotH - bh;
          var col = series.length === 1 && cfg.multicolor ? PALETTE[i % PALETTE.length] : s.color;
          var tip = esc((series.length > 1 ? s.name + " · " : "") + lbl + ": " + fmtVal(v, prefix, unit));
          bars += '<rect class="smd-chart-bar" x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="5" fill="' + esc(col) + '" data-tip="' + tip + '" />';
          if (series.length === 1 && labels.length <= 8) {
            bars += '<text x="' + (bx + barW / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-size="11" font-weight="600">' + esc(fmtVal(v, prefix, unit)) + "</text>";
          }
        });
        bars += '<text x="' + (padL + i * groupW + groupW / 2).toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="rgba(255,255,255,0.68)" font-size="11">' + esc(String(lbl).slice(0, 14)) + "</text>";
      });
      svgMarkup = '<svg class="smd-chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(title || "Bar chart") + '">' + grid + bars + "</svg>";
    }

    card.innerHTML = headHtml;
    svgWrap.innerHTML = svgMarkup;
    svgWrap.appendChild(tooltip);
    card.appendChild(svgWrap);
    if (source) {
      var srcP = document.createElement("p");
      srcP.className = "smd-chart-source";
      srcP.textContent = "Source: " + source;
      card.appendChild(srcP);
    }

    svgWrap.addEventListener("mousemove", function (e) {
      var t = e.target.closest("[data-tip]");
      if (!t) { tooltip.style.opacity = "0"; return; }
      var rect = svgWrap.getBoundingClientRect();
      tooltip.textContent = t.getAttribute("data-tip") || "";
      tooltip.style.left = Math.max(60, Math.min(rect.width - 60, e.clientX - rect.left)) + "px";
      tooltip.style.top = Math.max(28, e.clientY - rect.top - 8) + "px";
      tooltip.style.opacity = "1";
    });
    svgWrap.addEventListener("mouseleave", function () { tooltip.style.opacity = "0"; });
    return card;
  }

  function buildKpiEl(cfg) {
    var items = Array.isArray(cfg.items) ? cfg.items : Array.isArray(cfg) ? cfg : [];
    var wrap = document.createElement("div");
    wrap.className = "smd-kpi-wrap";
    var html = cfg.title ? '<p class="smd-kpi-heading">' + esc(cfg.title) + "</p>" : "";
    html += '<div class="smd-kpi-grid">';
    items.forEach(function (it) {
      var isNeg = String(it.delta || "").trim().startsWith("-");
      html += '<div class="smd-kpi-card">' +
        '<div class="smd-kpi-val">' + esc(it.value || "") + "</div>" +
        '<div class="smd-kpi-label">' + esc(it.label || "") + "</div>" +
        (it.delta ? '<span class="smd-kpi-delta' + (isNeg ? " neg" : "") + '">' + esc(it.delta) + "</span>" : "") +
        (it.note ? '<div class="smd-kpi-note">' + esc(it.note) + "</div>" : "") +
        "</div>";
    });
    html += "</div>";
    wrap.innerHTML = html;
    return wrap;
  }

  function buildTakeawaysEl(cfg) {
    var items = Array.isArray(cfg.items) ? cfg.items : [];
    var box = document.createElement("section");
    box.className = "smd-takeaways";
    box.innerHTML =
      '<h4 class="smd-takeaways-title">&#9733; ' + esc(cfg.title || "Key Takeaways") + "</h4>" +
      "<ul>" + items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul>";
    return box;
  }

  function buildCalloutEl(cfg) {
    var v = String(cfg.variant || "tip").toLowerCase();
    var icons = { tip: "&#128161;", note: "&#8505;&#65039;", important: "&#10024;", warning: "&#9888;&#65039;", "case-study": "&#128200;" };
    var labels = { tip: "Pro Tip", note: "Note", important: "Important", warning: "Watch Out", "case-study": "Case Study" };
    var box = document.createElement("aside");
    box.className = "smd-callout smd-callout-" + (icons[v] ? v : "note");
    box.innerHTML =
      '<div class="smd-callout-head"><span>' + (icons[v] || icons.note) + "</span><span>" + esc(cfg.title || labels[v] || "Note") + "</span></div>" +
      '<p class="smd-callout-body">' + esc(cfg.body || "") + "</p>";
    return box;
  }

  function buildTableEl(cfg) {
    var headers = Array.isArray(cfg.headers) ? cfg.headers : [];
    var rows = Array.isArray(cfg.rows) ? cfg.rows : [];
    var wrap = document.createElement("div");
    wrap.className = "smd-table-wrap";
    var html = cfg.title ? '<div class="smd-table-caption">' + esc(cfg.title) + "</div>" : "";
    html += "<table>";
    if (headers.length) {
      html += "<thead><tr>" + headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead>";
    }
    html += "<tbody>" + rows.map(function (r) {
      return "<tr>" + (Array.isArray(r) ? r : []).map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
    wrap.innerHTML = html;
    return wrap;
  }

  function buildFaqEl(cfg) {
    var items = Array.isArray(cfg.items) ? cfg.items : [];
    var sec = document.createElement("section");
    sec.className = "smd-faq";
    sec.innerHTML =
      '<h3 class="smd-faq-title">' + esc(cfg.title || "Frequently Asked Questions") + "</h3>" +
      '<div class="smd-faq-list">' +
      items.map(function (it, i) {
        return '<details class="smd-faq-item"' + (i === 0 ? " open" : "") + ">" +
          "<summary>" + esc(it.q || it.question || "") + "</summary>" +
          '<p class="smd-faq-ans">' + esc(it.a || it.answer || "") + "</p>" +
          "</details>";
      }).join("") +
      "</div>";
    return sec;
  }

  function buildGalleryEl(cfg) {
    var items = Array.isArray(cfg.items) ? cfg.items : [];
    var cols = Math.min(3, Math.max(1, Number(cfg.columns) || (items.length === 1 ? 1 : items.length === 2 ? 2 : 3)));
    var wrap = document.createElement("div");
    wrap.className = "smd-gallery cols-" + cols;
    items.forEach(function (it) {
      var src = safeUrl(it.src);
      if (!src) return;
      var fig = document.createElement("figure");
      fig.className = "smd-figure";
      fig.innerHTML =
        '<img src="' + esc(src) + '" alt="' + esc(it.alt || it.caption || "") + '" loading="lazy" decoding="async" />' +
        (it.caption ? "<figcaption>" + esc(it.caption) + "</figcaption>" : "");
      wrap.appendChild(fig);
    });
    return wrap;
  }

  function buildCtaEl(cfg) {
    var href = safeUrl(cfg.href || "/contact-us") || "/contact-us";
    var card = document.createElement("aside");
    card.className = "smd-cta-card";
    var waHtml = cfg.showWhatsApp !== false
      ? '<a class="smd-cta-btn whatsapp" href="' + WHATSAPP_URL + "?text=" + encodeURIComponent(cfg.whatsappText || "Hi Sky Mate Digital, I just read your blog post and would like to discuss my store.") + '" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>'
      : "";
    card.innerHTML =
      "<div><h4>" + esc(cfg.title || "Want these results for your brand?") + "</h4>" +
      "<p>" + esc(cfg.body || "Book a free 30-minute strategy audit with Sky Mate Digital's Shopify, SEO & AI automation specialists.") + "</p></div>" +
      '<div class="smd-cta-actions"><a class="smd-cta-btn primary" href="' + esc(href) + '">' + esc(cfg.buttonText || "Book Free Audit") + " &rarr;</a>" + waHtml + "</div>";
    return card;
  }

  function tryParseJson(raw) {
    try { return JSON.parse(String(raw || "").trim()); } catch (_) { return null; }
  }

  function enhanceArticle(articleEl, opts) {
    if (!articleEl) return;
    opts = opts || {};
    injectStyles();
    articleEl.classList.add("smd-rich-enhanced");

    var fenceRe = new RegExp("^\x60\x60\x60(chart|kpi|takeaways|callout|table|faq|gallery|cta)\s*\n([\s\S]*?)\n\x60\x60\x60$", "i");

    var pres = Array.prototype.slice.call(articleEl.querySelectorAll("pre"));
    pres.forEach(function (pre) {
      var code = pre.querySelector("code");
      if (!code) return;
      var cls = code.className || "";
      var txt = (code.textContent || "").trim();
      var m = cls.match(/language-smd-(chart|kpi|takeaways|callout|table|faq|gallery|cta)/i);
      var kind = m ? m[1].toLowerCase() : null;

      if (!kind) {
        var fm = txt.match(fenceRe);
        if (fm) { kind = fm[1].toLowerCase(); txt = fm[2].trim(); }
      }
      if (!kind) return;
      var data = tryParseJson(txt);
      if (!data) return;

      var node = null;
      if (kind === "chart") node = buildChartEl(data);
      else if (kind === "kpi") node = buildKpiEl(data);
      else if (kind === "takeaways") node = buildTakeawaysEl(data);
      else if (kind === "callout") node = buildCalloutEl(data);
      else if (kind === "table") node = buildTableEl(data);
      else if (kind === "faq") node = buildFaqEl(data);
      else if (kind === "gallery") node = buildGalleryEl(data);
      else if (kind === "cta") node = buildCtaEl(data);
      if (node) pre.replaceWith(node);
    });

    Array.prototype.slice.call(articleEl.querySelectorAll("[data-chart],[data-kpi]")).forEach(function (el) {
      if (el.hasAttribute("data-chart")) {
        var d = tryParseJson(el.getAttribute("data-chart"));
        if (d) el.replaceWith(buildChartEl(d));
      } else if (el.hasAttribute("data-kpi")) {
        var k = tryParseJson(el.getAttribute("data-kpi"));
        if (k) el.replaceWith(buildKpiEl(k));
      }
    });

    Array.prototype.slice.call(articleEl.querySelectorAll("blockquote")).forEach(function (bq) {
      var firstP = bq.querySelector("p");
      if (!firstP) return;
      var t = (firstP.textContent || "").trim();
      var am = t.match(/^\[!(TIP|NOTE|IMPORTANT|WARNING|CAUTION|CASE-STUDY)\]\s*/i);
      if (!am) return;
      var v = am[1].toLowerCase() === "caution" ? "warning" : am[1].toLowerCase();
      var allText = t.slice(am[0].length);
      var siblings = Array.prototype.slice.call(bq.querySelectorAll("p")).slice(1);
      if (siblings.length) allText += " " + siblings.map(function (p) { return p.textContent; }).join(" ");
      bq.replaceWith(buildCalloutEl({ variant: v, body: allText.trim() }));
    });

    Array.prototype.slice.call(articleEl.querySelectorAll("table")).forEach(function (tbl) {
      if (tbl.closest(".smd-table-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "smd-table-wrap";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });

    Array.prototype.slice.call(articleEl.querySelectorAll("img")).forEach(function (img) {
      if (img.dataset.smdLightbox) return;
      img.dataset.smdLightbox = "1";
      img.addEventListener("click", function () {
        var fig = img.closest("figure");
        var cap = fig && fig.querySelector("figcaption") ? fig.querySelector("figcaption").textContent : img.alt;
        openLightbox(img.currentSrc || img.src, cap || "");
      });
    });

    if (!opts.skipToc) {
      var oldToc = articleEl.parentElement && articleEl.parentElement.querySelector(".smd-toc-card");
      if (oldToc) oldToc.remove();
      var headings = Array.prototype.slice.call(articleEl.querySelectorAll("h2, h3")).filter(function (h) {
        return !h.closest(".smd-chart-card,.smd-faq,.smd-cta-card,.smd-takeaways") && (h.textContent || "").trim().length > 1;
      });
      if (headings.length >= 2) {
        var used = {};
        var tocItems = headings.map(function (h) {
          var base = slugify(h.textContent);
          var id = base;
          var n = 2;
          while (used[id]) { id = base + "-" + (n++); }
          used[id] = true;
          h.id = id;
          return { id: id, text: h.textContent.trim(), depth: h.tagName === "H3" ? 3 : 2, el: h };
        });

        var toc = document.createElement("nav");
        toc.className = "smd-toc-card";
        toc.setAttribute("aria-label", "Table of contents");
        toc.setAttribute("data-open", window.innerWidth >= 768 ? "true" : "false");
        toc.innerHTML =
          '<button type="button" class="smd-toc-toggle" aria-expanded="' + (window.innerWidth >= 768 ? "true" : "false") + '">' +
          '<span>&#9776;&nbsp;&nbsp;On this page (' + tocItems.length + ' sections)</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>' +
          "</button>" +
          '<div class="smd-toc-body"><ul class="smd-toc-list">' +
          tocItems.map(function (it, idx) {
            return '<li><a href="#' + esc(it.id) + '" class="smd-toc-link depth-' + it.depth + (idx === 0 ? " active" : "") + '" data-toc-id="' + esc(it.id) + '">' + esc(it.text) + "</a></li>";
          }).join("") +
          "</ul></div>";

        toc.querySelector(".smd-toc-toggle").addEventListener("click", function () {
          var open = toc.getAttribute("data-open") === "true";
          toc.setAttribute("data-open", open ? "false" : "true");
          this.setAttribute("aria-expanded", open ? "false" : "true");
        });

        articleEl.parentNode.insertBefore(toc, articleEl);

        if ("IntersectionObserver" in window) {
          var linksById = {};
          Array.prototype.slice.call(toc.querySelectorAll("[data-toc-id]")).forEach(function (a) {
            linksById[a.getAttribute("data-toc-id")] = a;
          });
          var obs = new IntersectionObserver(function (entries) {
            var vis = entries.filter(function (e) { return e.isIntersecting; }).sort(function (a, b) {
              return a.boundingClientRect.top - b.boundingClientRect.top;
            });
            if (vis[0]) {
              Object.keys(linksById).forEach(function (k) { linksById[k].classList.remove("active"); });
              if (linksById[vis[0].target.id]) linksById[vis[0].target.id].classList.add("active");
            }
          }, { rootMargin: "-95px 0px -65% 0px" });
          tocItems.forEach(function (it) { obs.observe(it.el); });
        }
      }
    }
  }

  var progressBar = null;
  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    var p = Math.min(1, Math.max(0, (window.scrollY || doc.scrollTop || 0) / max));
    progressBar.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }
  function setProgressVisible(show) {
    injectStyles();
    if (show) {
      if (!progressBar) {
        progressBar = document.createElement("div");
        progressBar.className = "smd-reading-progress";
        document.body.appendChild(progressBar);
        window.addEventListener("scroll", updateProgress, { passive: true });
      }
      updateProgress();
    } else if (progressBar) {
      window.removeEventListener("scroll", updateProgress);
      progressBar.remove();
      progressBar = null;
    }
  }

  function scanPage() {
    var path = window.location.pathname || "/";
    var isBlogPost = /^\/blog\/[^/]+\/?$/.test(path);
    setProgressVisible(isBlogPost);
    if (!isBlogPost) return;

    var article = document.querySelector("#root article.prose");
    if (!article) return;
    var sig = path + "::" + article.innerHTML.length;
    if (article.dataset.smdEnhanced === sig) return;
    article.dataset.smdEnhanced = sig;
    enhanceArticle(article);

    var prev = article.previousElementSibling;
    if (prev && prev.classList.contains("smd-toc-card")) prev = prev.previousElementSibling;
    var heroImg = prev && prev.querySelector && prev.querySelector("img");
    if (heroImg && !heroImg.dataset.smdLightbox) {
      heroImg.dataset.smdLightbox = "1";
      heroImg.style.cursor = "zoom-in";
      heroImg.addEventListener("click", function () {
        openLightbox(heroImg.currentSrc || heroImg.src, heroImg.alt || "");
      });
    }
  }

  var scanTimer = null;
  function scheduleScan() {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scanPage, 60);
  }

  function hookHistory() {
    ["pushState", "replaceState"].forEach(function (fn) {
      var orig = history[fn];
      history[fn] = function () {
        var ret = orig.apply(this, arguments);
        scheduleScan();
        return ret;
      };
    });
    window.addEventListener("popstate", scheduleScan);
    var obs = new MutationObserver(scheduleScan);
    obs.observe(document.documentElement, { childList: true, subtree: true });
    scheduleScan();
  }

  function wrapBlock(kind, obj) {
    return '<pre><code class="language-smd-' + kind + '">' + esc(JSON.stringify(obj, null, 2)) + "</code></pre><p></p>";
  }

  function openBlockModal(kind, opts) {
    injectStyles();
    opts = opts || {};
    var onInsert = opts.onInsert || function () {};
    var uploadImage = opts.uploadImage || null;

    var titles = {
      chart: "Insert Interactive Chart / Graph",
      kpi: "Insert KPI Metric Cards",
      gallery: "Insert Image / Side-by-Side Gallery",
      table: "Insert Comparison Table",
      callout: "Insert Callout Box",
      takeaways: "Insert Key Takeaways (TL;DR)",
      faq: "Insert FAQ Accordion (SEO + AEO)",
      cta: "Insert Call-to-Action Card",
    };

    var backdrop = document.createElement("div");
    backdrop.className = "smd-modal-backdrop";
    var modal = document.createElement("div");
    modal.className = "smd-modal";
    modal.innerHTML =
      '<div class="smd-modal-head"><h3>' + esc(titles[kind] || "Insert Rich Block") + '</h3>' +
      '<button type="button" class="smd-btn" data-close="1">&times;</button></div>' +
      '<div class="smd-modal-body" id="smd-modal-body"></div>' +
      '<div class="smd-modal-foot"><button type="button" class="smd-btn" data-close="1">Cancel</button>' +
      '<button type="button" class="smd-btn primary" id="smd-modal-insert">Insert into Post</button></div>';
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    function close() { backdrop.remove(); }
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop || e.target.getAttribute("data-close") === "1") close();
    });

    var body = modal.querySelector("#smd-modal-body");
    var getPayload = function () { return null; };

    if (kind === "chart") {
      body.innerHTML =
        '<div class="smd-row-2">' +
          '<div class="smd-field"><label>Chart Type</label><select class="smd-select" id="c-type">' +
            '<option value="bar">Bar Chart</option><option value="hbar">Horizontal Bar</option>' +
            '<option value="line">Line Chart</option><option value="area">Area Chart</option><option value="donut">Donut / Pie Chart</option>' +
          "</select></div>" +
          '<div class="smd-field"><label>Unit / Suffix (e.g. %, x, AED)</label><input class="smd-input" id="c-unit" value="%" placeholder="%, $, AED, x" /></div>' +
        "</div>" +
        '<div class="smd-field"><label>Chart Title</label><input class="smd-input" id="c-title" value="Shopify Conversion Lift After Speed & CRO" /></div>' +
        '<div class="smd-row-2">' +
          '<div class="smd-field"><label>Subtitle (optional)</label><input class="smd-input" id="c-sub" placeholder="Measured across 90 days" /></div>' +
          '<div class="smd-field"><label>Source Caption (optional)</label><input class="smd-input" id="c-src" placeholder="Sky Mate Digital client benchmarks" /></div>' +
        "</div>" +
        '<div class="smd-field"><label>Data Rows (Label & Value)</label><div id="c-rows" style="display:grid;gap:0.45rem;"></div>' +
        '<button type="button" class="smd-btn" id="c-add-row" style="margin-top:0.5rem;">+ Add Data Point</button></div>' +
        '<div class="smd-field"><label>Live Preview</label><div id="c-preview"></div></div>';

      var rowsEl = body.querySelector("#c-rows");
      var previewEl = body.querySelector("#c-preview");
      var defaults = [["Month 1", 2.1], ["Month 2", 2.8], ["Month 3", 3.6], ["Month 4", 4.4]];

      function addRow(lbl, val) {
        var row = document.createElement("div");
        row.style.cssText = "display:grid;grid-template-columns:1.4fr 1fr auto;gap:0.5rem;align-items:center;";
        row.innerHTML =
          '<input class="smd-input c-lbl" placeholder="Label" value="' + esc(lbl || "") + '" />' +
          '<input class="smd-input c-val" type="number" step="any" placeholder="Value" value="' + esc(val != null ? val : "") + '" />' +
          '<button type="button" class="smd-btn danger" title="Remove">&times;</button>';
        row.querySelector("button").addEventListener("click", function () { row.remove(); renderPreview(); });
        row.addEventListener("input", renderPreview);
        rowsEl.appendChild(row);
      }
      defaults.forEach(function (d) { addRow(d[0], d[1]); });
      body.querySelector("#c-add-row").addEventListener("click", function () { addRow("New Item", 10); renderPreview(); });

      getPayload = function () {
        var labels = [], values = [];
        Array.prototype.slice.call(rowsEl.children).forEach(function (r) {
          var l = r.querySelector(".c-lbl").value.trim();
          var v = Number(r.querySelector(".c-val").value);
          if (l) { labels.push(l); values.push(Number.isFinite(v) ? v : 0); }
        });
        return {
          type: body.querySelector("#c-type").value,
          title: body.querySelector("#c-title").value.trim() || "Chart",
          subtitle: body.querySelector("#c-sub").value.trim(),
          unit: body.querySelector("#c-unit").value.trim(),
          source: body.querySelector("#c-src").value.trim(),
          labels: labels,
          values: values,
        };
      };
      function renderPreview() {
        previewEl.innerHTML = "";
        var cfg = getPayload();
        if (cfg.labels.length) {
          var el = buildChartEl(cfg);
          el.style.margin = "0";
          previewEl.appendChild(el);
        }
      }
      ["#c-type", "#c-title", "#c-sub", "#c-unit", "#c-src"].forEach(function (sel) {
        body.querySelector(sel).addEventListener("input", renderPreview);
        body.querySelector(sel).addEventListener("change", renderPreview);
      });
      renderPreview();
    } else if (kind === "kpi") {
      body.innerHTML =
        '<div class="smd-field"><label>Section Heading (optional)</label><input class="smd-input" id="k-title" value="Key Performance Highlights" /></div>' +
        '<div id="k-rows" style="display:grid;gap:0.55rem;"></div>' +
        '<button type="button" class="smd-btn" id="k-add">+ Add Stat Card</button>';
      var kRows = body.querySelector("#k-rows");
      function addKpi(v, l, d) {
        var r = document.createElement("div");
        r.style.cssText = "display:grid;grid-template-columns:1fr 1.3fr 0.8fr auto;gap:0.45rem;align-items:center;";
        r.innerHTML =
          '<input class="smd-input k-v" placeholder="3.8x" value="' + esc(v || "") + '" />' +
          '<input class="smd-input k-l" placeholder="Label" value="' + esc(l || "") + '" />' +
          '<input class="smd-input k-d" placeholder="+42%" value="' + esc(d || "") + '" />' +
          '<button type="button" class="smd-btn danger">&times;</button>';
        r.querySelector("button").addEventListener("click", function () { r.remove(); });
        kRows.appendChild(r);
      }
      addKpi("3.8x", "Average ROAS", "+64%");
      addKpi("1.1s", "Mobile Load Speed", "-58%");
      addKpi("+42%", "Checkout Conversion", "+42%");
      body.querySelector("#k-add").addEventListener("click", function () { addKpi("99%", "Metric", "+15%"); });
      getPayload = function () {
        var items = Array.prototype.slice.call(kRows.children).map(function (r) {
          return { value: r.querySelector(".k-v").value.trim(), label: r.querySelector(".k-l").value.trim(), delta: r.querySelector(".k-d").value.trim() };
        }).filter(function (x) { return x.value && x.label; });
        return { title: body.querySelector("#k-title").value.trim(), items: items };
      };
    } else if (kind === "gallery") {
      body.innerHTML =
        '<div class="smd-field"><label>Layout Columns</label><select class="smd-select" id="g-cols">' +
          '<option value="1">1 Column (Full-width Figure + Caption)</option>' +
          '<option value="2" selected>2 Columns (Side-by-Side)</option>' +
          '<option value="3">3 Columns (Gallery Grid)</option>' +
        "</select></div>" +
        '<div id="g-rows" style="display:grid;gap:0.65rem;"></div>' +
        '<button type="button" class="smd-btn" id="g-add">+ Add Image</button>';
      var gRows = body.querySelector("#g-rows");
      function addImgRow(src, cap) {
        var r = document.createElement("div");
        r.style.cssText = "display:grid;grid-template-columns:1.3fr 1fr auto auto;gap:0.45rem;align-items:center;";
        r.innerHTML =
          '<input class="smd-input g-src" placeholder="Image URL or upload..." value="' + esc(src || "") + '" />' +
          '<input class="smd-input g-cap" placeholder="Caption / Alt text" value="' + esc(cap || "") + '" />' +
          (uploadImage ? '<label class="smd-btn" style="margin:0;text-align:center;">Upload<input type="file" accept="image/*" style="display:none;" /></label>' : "<span></span>") +
          '<button type="button" class="smd-btn danger">&times;</button>';
        r.querySelector("button").addEventListener("click", function () { r.remove(); });
        var fileIn = r.querySelector('input[type="file"]');
        if (fileIn && uploadImage) {
          fileIn.addEventListener("change", async function () {
            if (!fileIn.files || !fileIn.files[0]) return;
            var lbl = fileIn.parentElement;
            lbl.firstChild.textContent = "...";
            try {
              var url = await uploadImage(fileIn.files[0]);
              r.querySelector(".g-src").value = url;
            } catch (e) {
              alert("Upload failed: " + (e && e.message ? e.message : "error"));
            } finally {
              lbl.firstChild.textContent = "Upload";
            }
          });
        }
        gRows.appendChild(r);
      }
      addImgRow("", "Before optimization");
      addImgRow("", "After optimization");
      body.querySelector("#g-add").addEventListener("click", function () { addImgRow("", ""); });
      getPayload = function () {
        var items = Array.prototype.slice.call(gRows.children).map(function (r) {
          var cap = r.querySelector(".g-cap").value.trim();
          return { src: r.querySelector(".g-src").value.trim(), alt: cap, caption: cap };
        }).filter(function (x) { return x.src; });
        return { columns: Number(body.querySelector("#g-cols").value) || 2, items: items };
      };
    } else if (kind === "table") {
      body.innerHTML =
        '<div class="smd-field"><label>Table Title (optional)</label><input class="smd-input" id="t-title" value="Plan Comparison" /></div>' +
        '<div class="smd-field"><label>Column Headers (comma-separated)</label><input class="smd-input" id="t-head" value="Feature, Standard Store, Sky Mate Optimized" /></div>' +
        '<div class="smd-field"><label>Rows (one row per line, columns separated by | )</label>' +
        '<textarea class="smd-textarea" id="t-rows" rows="5">Mobile Speed | 4.8s | 1.1s\nConversion Rate | 1.4% | 3.2%\nSEO & AI Search Ready | Basic | Full SEO + AEO + GEO</textarea></div>';
      getPayload = function () {
        var headers = body.querySelector("#t-head").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
        var rows = body.querySelector("#t-rows").value.split("\n").map(function (line) {
          return line.split("|").map(function (c) { return c.trim(); });
        }).filter(function (r) { return r.some(Boolean); });
        return { title: body.querySelector("#t-title").value.trim(), headers: headers, rows: rows };
      };
    } else if (kind === "callout") {
      body.innerHTML =
        '<div class="smd-row-2">' +
          '<div class="smd-field"><label>Callout Style</label><select class="smd-select" id="co-var">' +
            '<option value="tip">Pro Tip (Emerald)</option><option value="important">Important (Purple)</option>' +
            '<option value="warning">Warning (Amber)</option><option value="case-study">Case Study (Cyan)</option><option value="note">Note (Blue)</option>' +
          "</select></div>" +
          '<div class="smd-field"><label>Title</label><input class="smd-input" id="co-title" value="Pro Tip" /></div>' +
        "</div>" +
        '<div class="smd-field"><label>Callout Message</label><textarea class="smd-textarea" id="co-body" rows="4" placeholder="Write your key insight, tip, or warning..."></textarea></div>';
      getPayload = function () {
        return { variant: body.querySelector("#co-var").value, title: body.querySelector("#co-title").value.trim(), body: body.querySelector("#co-body").value.trim() };
      };
    } else if (kind === "takeaways") {
      body.innerHTML =
        '<div class="smd-field"><label>Box Title</label><input class="smd-input" id="tk-title" value="Key Takeaways" /></div>' +
        '<div class="smd-field"><label>Bullet Points (one per line)</label>' +
        '<textarea class="smd-textarea" id="tk-items" rows="5">Sub-2s mobile load times lift Shopify conversions by 25-45%.\nStructured JSON-LD and llms.txt make your brand citeable in AI answers.\nAutomating follow-ups via CRM & WhatsApp recovers lost leads within 60 seconds.</textarea></div>';
      getPayload = function () {
        return {
          title: body.querySelector("#tk-title").value.trim() || "Key Takeaways",
          items: body.querySelector("#tk-items").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean),
        };
      };
    } else if (kind === "faq") {
      body.innerHTML =
        '<div class="smd-field"><label>FAQ Section Title</label><input class="smd-input" id="f-title" value="Frequently Asked Questions" /></div>' +
        '<div id="f-rows" style="display:grid;gap:0.7rem;"></div>' +
        '<button type="button" class="smd-btn" id="f-add">+ Add Question</button>';
      var fRows = body.querySelector("#f-rows");
      function addFaq(q, a) {
        var r = document.createElement("div");
        r.style.cssText = "display:grid;gap:0.4rem;padding:0.75rem;border:1px solid rgba(255,255,255,0.1);border-radius:0.75rem;background:rgba(255,255,255,0.02);";
        r.innerHTML =
          '<div style="display:flex;gap:0.45rem;"><input class="smd-input f-q" placeholder="Question" value="' + esc(q || "") + '" /><button type="button" class="smd-btn danger">&times;</button></div>' +
          '<textarea class="smd-textarea f-a" rows="2" placeholder="Answer...">' + esc(a || "") + "</textarea>";
        r.querySelector("button").addEventListener("click", function () { r.remove(); });
        fRows.appendChild(r);
      }
      addFaq("How fast can we see results?", "Most stores see measurable speed and conversion lifts within the first 21 days.");
      body.querySelector("#f-add").addEventListener("click", function () { addFaq("", ""); });
      getPayload = function () {
        var items = Array.prototype.slice.call(fRows.children).map(function (r) {
          return { q: r.querySelector(".f-q").value.trim(), a: r.querySelector(".f-a").value.trim() };
        }).filter(function (x) { return x.q && x.a; });
        return { title: body.querySelector("#f-title").value.trim() || "Frequently Asked Questions", items: items };
      };
    } else if (kind === "cta") {
      body.innerHTML =
        '<div class="smd-field"><label>Headline</label><input class="smd-input" id="cta-t" value="Want a Free Shopify & SEO Growth Audit?" /></div>' +
        '<div class="smd-field"><label>Description</label><textarea class="smd-textarea" id="cta-b" rows="2">Get a personalized 15-minute teardown of your store speed, CRO, and AI search visibility.</textarea></div>' +
        '<div class="smd-row-2">' +
          '<div class="smd-field"><label>Primary Button Label</label><input class="smd-input" id="cta-btn" value="Book Free Strategy Call" /></div>' +
          '<div class="smd-field"><label>Primary Button URL</label><input class="smd-input" id="cta-href" value="/contact-us" /></div>' +
        "</div>";
      getPayload = function () {
        return {
          title: body.querySelector("#cta-t").value.trim(),
          body: body.querySelector("#cta-b").value.trim(),
          buttonText: body.querySelector("#cta-btn").value.trim() || "Book Free Audit",
          href: body.querySelector("#cta-href").value.trim() || "/contact-us",
          showWhatsApp: true,
        };
      };
    }

    modal.querySelector("#smd-modal-insert").addEventListener("click", function () {
      var payload = getPayload();
      if (!payload) return;
      onInsert(wrapBlock(kind, payload));
      close();
    });
  }

  window.__SMD_RICH_BLOG__ = {
    enhanceArticle: enhanceArticle,
    openBlockModal: openBlockModal,
    buildChartEl: buildChartEl,
    openLightbox: openLightbox,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hookHistory);
  } else {
    hookHistory();
  }
})();
