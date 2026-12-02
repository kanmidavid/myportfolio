(function () {
  const S = window.SITE, C = window.CATS, P = window.PROJECTS, A = window.ADS || {};
  const body = document.body;
  const page = body.dataset.page || "home"; // home | ads | workflow | aiugc | ugc | dtc | motion | ai | talking | events
  const AD_CATS = ["aiugc", "ugc", "dtc"];
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ratioCSS = (r) => (r || "16:9").replace(":", " / ");
  const isTall = (r) => { const [w, h] = (r || "16:9").split(":").map(Number); return h > w; };
  const $ = (id) => document.getElementById(id);

  /* availability: only show videos whose file really exists (a missing file never shows a placeholder) */
  const probe = (src) => {
    if (!src) return Promise.resolve(false);
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), 8000);
    return fetch(src, { method: "HEAD", cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then((r) => { clearTimeout(timer); return r.ok && !/text\/html/i.test(r.headers.get("content-type") || ""); })
      .catch(() => { clearTimeout(timer); return true; }); // offline / local preview: don't hide anything
  };
  let _avail = null;
  const AVAIL = () => _avail || (_avail = Promise.all(P.map((p) => probe(p.video).then((ok) => [p, ok]))).then((rs) => {
    const by = {}; Object.keys(C).forEach((k) => (by[k] = []));
    const ok = new Set();
    rs.forEach(([p, good]) => { if (good) { by[p.cat].push(p); ok.add(p.title); } });
    return { by, ok };
  }));
  /* theme: light by default, dark on request, remembered per visitor */
  const root = document.documentElement;
  const KEY = "kd-theme";
  const readTheme = () => { try { const t = localStorage.getItem(KEY); if (t === "dark" || t === "light") return t; } catch (e) {} return "light"; };
  const setTheme = (t, save) => {
    root.dataset.theme = t;
    if (save) { try { localStorage.setItem(KEY, t); } catch (e) {} }
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#0a0a0a" : "#ffffff");
    const b = $("theme-toggle");
    if (b) {
      b.setAttribute("aria-pressed", String(t === "dark"));
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
      b.title = t === "dark" ? "Light mode" : "Dark mode";
    }
  };
  setTheme(readTheme(), false);

  /* cursor glow (visible in dark mode only) */
  const glow = document.createElement("div");
  glow.className = "glow";
  glow.setAttribute("aria-hidden", "true");
  body.prepend(glow);
  window.addEventListener("pointermove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

  /* nav: the ad work first, then how I work, then everything else under "More work" */
  const NAV = [
    ["Ad work", "ads.html", "ads"],
    ["AI UGC", "ai-ugc.html", "aiugc"],
    ["UGC", "ugc.html", "ugc"],
    ["DTC", "dtc.html", "dtc"],
    ["How I work", "workflow.html", "workflow"],
    ["More work", "index.html#more", "more"]
  ];
  const nav = $("nav");
  if (nav) {
    const links = NAV.map(([t, href, key]) => `<li><a href="${href}" ${page === key ? 'class="on" aria-current="page"' : ""}>${t}</a></li>`).join("");
    nav.innerHTML = `<div class="wrap">
      <a class="logo" href="index.html" aria-label="Kanmi David, home">Kanmi David<b>.</b></a>
      <ul id="nav-list">${links}<li><a class="cta" href="#contact">Contact</a></li></ul>
      <button class="theme-toggle" id="theme-toggle" type="button" aria-pressed="false" aria-label="Switch to dark mode">
        <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>
        <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
    </div>`;
    $("theme-toggle").addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
    setTheme(root.dataset.theme, false);
    /* Results page: shown in the nav only if results.html exists on the site */
    fetch("results.html", { method: "HEAD", cache: "no-store" }).then((r) => {
      if (!r.ok) return;
      const li = document.createElement("li");
      li.innerHTML = `<a href="results.html" ${page === "results" ? 'class="on" aria-current="page"' : ""}>Results</a>`;
      const list = $("nav-list");
      list.insertBefore(li, list.lastElementChild);
    }).catch(() => {});
  }

  /* floating photo, bottom right, on every page */
  const fl = document.createElement("a");
  fl.className = "float-me";
  fl.href = "#contact";
  fl.setAttribute("aria-label", "Hi, I'm Kanmi. Get in touch");
  fl.innerHTML = `<span class="bubble mono">Hi, I'm Kanmi 👋</span><img src="assets/images/kanmi.jpg" alt="Kanmi David smiling, wearing a white tee" onerror="this.parentNode.hidden=true"><i class="dot" aria-hidden="true"></i>`;
  body.appendChild(fl);
  if (window.innerWidth > 620) setTimeout(() => fl.classList.add("show"), 1400);
  setTimeout(() => fl.classList.remove("show"), 5600);

  /* footer */
  const foot = $("contact");
  if (foot) {
    const L = S.links || {};
    const btns = [];
    if (S.email) btns.push(`<a class="btn solid" href="mailto:${esc(S.email)}">Email me ↗</a>`);
    [["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["tiktok", "TikTok"], ["x", "X"], ["website", S.studio]].forEach(([k, n]) => {
      if (L[k]) btns.push(`<a class="btn" href="${esc(L[k])}" target="_blank" rel="noopener">${n} ↗</a>`);
    });
    foot.innerHTML = `<div class="wrap">
      <div class="big">Need video ads<br>that <em>sell?</em></div>
      <div class="row">${btns.join("") || '<span class="mono" style="color:var(--dim)">Contact details coming soon</span>'}</div>
      <small>© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(S.studio)} · AI-native. Human-directed.</small>
    </div>`;
  }

  /* ---------- shared pieces ---------- */
  let list = []; // the videos the modal steps through

  const proofHTML = (big) => {
    const v = A.views || {}, t = A.thirtyDay || {};
    return `<div class="promise">
      <div class="p-main"><b>${esc(v.big)}</b><span>${esc(v.label)}</span></div>
      ${t.on ? `<div class="p-main alt"><b>${esc(t.big)}</b><span>${esc(t.label)}</span></div>` : ""}
    </div>`;
  };

  const trustedHTML = () => {
    const T = A.trusted || [];
    if (!T.length) return "";
    const items = T.map((t) => {
      const n = esc(t.name);
      const inner = `<img src="${esc(t.logo)}" alt="${n}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'wm',textContent:this.alt}))">`;
      return t.url ? `<a class="tb-logo" href="${esc(t.url)}" target="_blank" rel="noopener">${inner}</a>` : `<span class="tb-logo">${inner}</span>`;
    }).join("");
    return `<div class="trust-badge"><span class="mono">Trusted by</span>${items}</div>`;
  };

  const cardHTML = (p, i, chip) => `
    <button class="card" data-i="${i}" aria-label="Play ${esc(p.title)}">
      <div class="thumb" style="aspect-ratio:${ratioCSS(p.ratio)}">
        ${p.poster ? `<img src="${esc(p.poster)}" alt="" loading="lazy">` : ""}
        <video muted loop playsinline preload="metadata" src="${esc(p.video)}#t=0.5" aria-hidden="true" tabindex="-1"></video>
        ${chip ? `<span class="chip-cat mono">${esc(chip)}</span>` : ""}
        <span class="play" aria-hidden="true">▶</span>
      </div>
      <div class="meta"><h3>${esc(p.title)}</h3>
      <div class="sub">${esc([p.client, p.year].filter(Boolean).join(" · "))}</div></div>
    </button>`;

  const wireCards = (scope, uniform) => {
    scope.querySelectorAll(".card").forEach((card) => {
      const thumb = card.querySelector(".thumb");
      const v = thumb.querySelector("video");
      if (!uniform) v.addEventListener("loadedmetadata", () => {
        if (v.videoWidth && v.videoHeight) thumb.style.aspectRatio = v.videoWidth + " / " + v.videoHeight;
      });
      card.addEventListener("mouseenter", () => v.play().catch(() => {}));
      card.addEventListener("mouseleave", () => { v.pause(); v.currentTime = 0.5; });
      card.addEventListener("click", () => openModal(+card.dataset.i, card));
    });
  };

  /* showreel: autoplay muted loop, only while on screen. Hidden if the file is missing. */
  function initReel(src) {
    const reel = $("reel");
    if (!reel || !src) return;
    const v = reel.querySelector("video");
    v.muted = true; v.loop = true; v.autoplay = true;
    v.addEventListener("loadeddata", () => {
      reel.classList.add("ok");
      v.play().catch(() => {});
    });
    v.src = src;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      }, { threshold: 0.25 }).observe(reel);
    }
  }
  if (page === "motion") initReel(S.motionShowreel);

  /* ---------- HOME ---------- */
  if (page === "home") {
    const track = $("track");
    if (track) {
      const words = ["AI UGC", "UGC Edits", "DTC Ads", "Hooks that convert", "Cut every 2-3 seconds", "Motion Design", "Talking Heads", "Event Recaps"];
      const run = words.concat(words).map((w) => `<span>${w}</span><span aria-hidden="true">✦</span>`).join("");
      track.innerHTML = run + run;
    }

    const bar = $("statbar");
    if (bar) {
      const stats = (A.stats || []).slice();
      if ((A.thirtyDay || {}).on) stats.splice(1, 0, { n: A.thirtyDay.big, l: A.thirtyDay.label });
      bar.innerHTML = stats.slice(0, 4).map((s) => `<div class="s ${s.hero ? "hero-stat" : ""}"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join("");
      const note = $("statnote");
      if (note && A.views) note.textContent = A.views.note || "";
    }

    /* trusted by (optional: shows only if window.TRUSTED exists in data.js) */
    const trusted = $("trusted"), logos = $("logos");
    if (trusted && logos && Array.isArray(window.TRUSTED) && window.TRUSTED.length) {
      const items = window.TRUSTED.map((t) => {
        const name = esc(t.name);
        const inner = t.logo
          ? `<img src="${esc(t.logo)}" alt="${name}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'wm',textContent:this.alt}))">`
          : `<span class="wm">${name}</span>`;
        return t.url ? `<a class="logo-item" href="${esc(t.url)}" target="_blank" rel="noopener" title="${name}">${inner}</a>` : `<div class="logo-item" title="${name}">${inner}</div>`;
      }).join("");
      const half = items + items;
      logos.innerHTML = `<div class="logos-track">${half}${half.replace(/<img /g, "<img aria-hidden=\"true\" ")}</div>`;
      trusted.hidden = false;
    }

    initReel(S.showreel);

    /* the collage: every ad video (AI UGC, UGC, DTC) mixed at random on each visit.
       The ElevenLabs videos are always in it. */
    const feat = $("featured");
    if (feat) {
      AVAIL().then(({ by }) => {
        const shuffle = (arr) => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
        const pool = AD_CATS.reduce((acc, k) => acc.concat(by[k]), []);
        const must = pool.filter((p) => /^ElevenLabs/i.test(p.title));
        const rest = shuffle(pool.filter((p) => must.indexOf(p) < 0));
        const items = shuffle(must.concat(rest.slice(0, Math.max(0, 11 - must.length))));
        list = items;
        feat.innerHTML = items.length
          ? items.map((p, i) => cardHTML(p, i, C[p.cat].title)).join("") + `<a class="tile-cta" href="ads.html"><span class="mono">All ad work</span><b>See every ad →</b></a>`
          : `<div class="empty">New ads are being added. Check back soon.</div>`;
        wireCards(feat, true);
      });
    }

    /* why me (short) */
    const why = $("why");
    if (why) why.innerHTML = (A.principles || []).slice(0, 4).map((p) => `<div class="w"><span class="n mono">${esc(p.n)}</span><h3>${esc(p.t)}</h3><p>${esc(p.short)}</p></div>`).join("");

    /* more work: everything that is not an ad category */
    const tiles = $("tiles");
    if (tiles) {
      AVAIL().then(({ by }) => {
        const keys = Object.keys(C).filter((k) => AD_CATS.indexOf(k) < 0);
        tiles.innerHTML = keys.map((k, idx) => {
          const c = C[k], first = by[k][0], n = by[k].length;
          return `<a class="tile" href="${c.page}" data-cat="${k}">
            <div class="bg"></div>
            ${first ? `<video muted loop playsinline preload="metadata" src="${esc(first.video)}#t=0.5" aria-hidden="true" tabindex="-1" onerror="this.remove()"></video>` : ""}
            <span class="num mono">${String(idx + 1).padStart(2, "0")}</span>
            ${n ? `<span class="count mono">${n} ${n === 1 ? "video" : "videos"}</span>` : ""}
            <h3>${c.title}</h3><p>${c.blurb}</p><span class="go">Watch the work →</span>
          </a>`;
        }).join("");
        tiles.querySelectorAll(".tile").forEach((t) => {
          const v = t.querySelector("video");
          if (!v) return;
          t.addEventListener("mouseenter", () => v.play().catch(() => {}));
          t.addEventListener("mouseleave", () => { v.pause(); });
        });
      });
    }

    const chips = $("tools");
    if (chips) chips.innerHTML = S.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("");
    const stats = $("stats");
    if (stats) stats.innerHTML = S.stats.map((s) => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join("");
  }

  /* ---------- AD WORK PAGE: AI UGC + UGC + DTC on one page ---------- */
  if (page === "ads") {
    const hp = $("ads-proof");
    const tb = $("ads-trusted");
    if (tb) tb.innerHTML = trustedHTML();
    if (hp) hp.innerHTML = proofHTML() + `<p class="statnote">${esc((A.views || {}).note || "")}</p>`;
    const host = $("ad-sections"), jump = $("jump");
    AVAIL().then(({ by }) => {
      list = [];
      let html = "", chips = "";
      AD_CATS.forEach((k) => {
        const items = by[k];
        if (!items.length) return;
        const c = C[k], start = list.length;
        list = list.concat(items);
        chips += `<a class="btn" href="#sec-${k}">${c.title} <span class="mono">${items.length}</span></a>`;
        html += `<section class="ad-sec" id="sec-${k}" aria-labelledby="h-${k}">
          <div class="wrap">
            <div class="sec-head">
              <div><div class="eyebrow mono">${items.length} ${items.length === 1 ? "video" : "videos"}</div>
              <h2 class="big" id="h-${k}">${c.title}</h2>
              <p class="lead">${c.blurb}</p></div>
              <a class="btn" href="${c.page}" target="_blank" rel="noopener">Open ${c.title} page ↗<span class="sr"> (opens in a new tab)</span></a>
            </div>
            <div class="grid">${items.map((p, j) => cardHTML(p, start + j)).join("")}</div>
          </div>
        </section>`;
      });
      host.innerHTML = html || `<div class="wrap"><div class="empty">New ads are being added. Check back soon.</div></div>`;
      if (jump) jump.innerHTML = chips;
      wireCards(host);
    });
  }

  /* ---------- WORKFLOW PAGE ---------- */
  if (page === "workflow") {
    const pr = $("principles");
    if (pr) pr.innerHTML = (A.principles || []).map((p) => `<div class="pc"><span class="n mono">${esc(p.n)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>`).join("");
    const st = $("steps");
    if (st) st.innerHTML = (A.process || []).map((s, i) => `<li><span class="dot mono">${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join("");
    const ck = $("checks");
    if (ck) ck.innerHTML = (A.checks || []).map((c) => `<div class="pc"><span class="n mono">${esc(c.n)}</span><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></div>`).join("");
    const cl = $("checks-line");
    if (cl) cl.textContent = A.checksLine || "";
    const hp = $("wf-proof");
    if (hp) hp.innerHTML = proofHTML();
  }

  /* ---------- CATEGORY PAGE ---------- */
  if (C[page]) {
    const c = C[page];
    const isAd = AD_CATS.indexOf(page) >= 0;
    $("head").innerHTML = `<div class="wrap">${page === "aiugc" ? trustedHTML() : ""}<span class="num mono">${c.num}</span><h1>${c.title}</h1>
      ${isAd ? proofHTML() : ""}
      <p>${c.blurb}</p>
      ${isAd ? `<div class="head-links"><a class="btn solid" href="ads.html">See all ad work →</a><a class="btn" href="workflow.html">How I make them</a></div>` : ""}
    </div>`;
    const grid = $("grid");
    AVAIL().then(({ by }) => {
      list = by[page];
      grid.innerHTML = list.length ? list.map((p, i) => cardHTML(p, i)).join("") : `<div class="empty">New work is being added to this page. Check back soon.</div>`;
      wireCards(grid);
      const other = $("other");
      if (other) other.innerHTML = [["Ad work", "ads.html"]].concat(Object.entries(C).filter(([k]) => k !== page).map(([, o]) => [o.title, o.page]))
        .map(([t, h]) => `<a class="btn" href="${h}">${t} →</a>`).join("");
    });
  }

  /* ---------- MODAL ---------- */
  const modal = $("modal");
  let cur = 0, lastFocus = null;
  function openModal(i, trigger) {
    if (!modal || !list.length) return;
    if (trigger) lastFocus = trigger;
    cur = (i + list.length) % list.length;
    const p = list[cur];
    const row = (k, v) => v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : "";
    modal.innerHTML = `<div class="sheet ${isTall(p.ratio) ? "tall" : ""}" role="dialog" aria-modal="true" aria-label="${esc(p.title)}">
      <div class="player">
        <video controls autoplay playsinline preload="auto" ${p.poster ? `poster="${esc(p.poster)}"` : ""} src="${esc(p.video)}"></video>
      </div>
      <div class="info">
        <span class="mono how">${C[p.cat].title}</span>
        <h2>${esc(p.title)}</h2>
        <dl>${row("Client", p.client)}${row("Year", p.year)}${row("Role", p.role)}${row("Tools", (p.tools || []).join(", "))}</dl>
        <p>${esc(p.brief)}</p>
        <div class="modal-bar">
          <button class="sq" id="prev" aria-label="Previous video">←</button>
          <button class="sq" id="next" aria-label="Next video">→</button>
          <button class="sq close" id="close" aria-label="Close">✕</button>
        </div>
      </div></div>`;
    const mv = modal.querySelector("video");
    mv.addEventListener("loadedmetadata", () => {
      modal.querySelector(".sheet").classList.toggle("tall", mv.videoHeight > mv.videoWidth);
    });
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    modal.querySelector("#prev").onclick = () => openModal(cur - 1);
    modal.querySelector("#next").onclick = () => openModal(cur + 1);
    modal.querySelector("#close").onclick = closeModal;
    modal.querySelector("#close").focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (modal) {
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    window.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") openModal(cur + 1);
      if (e.key === "ArrowLeft") openModal(cur - 1);
      if (e.key === "Tab") { /* keep focus inside the dialog */
        const f = modal.querySelectorAll("button, video");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
})();
