(function () {
  "use strict";
  const D = window.BB_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rp = (n) => "Rp" + n.toLocaleString("id-ID");
  const num = (n) => n.toLocaleString("id-ID");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- icons ---------------- */
  const S = (p, vb = "0 0 24 24") => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const F = (p, vb = "0 0 24 24") => `<svg viewBox="${vb}" fill="currentColor">${p}</svg>`;
  const IC = {
    megaphone: F('<path d="M3 10v4a1 1 0 0 0 1 1h2l4 4h2V5h-2L6 9H4a1 1 0 0 0-1 1zm12.5-3.6v11.2A6 6 0 0 0 15.5 6.4zM19 3.5l1.4 1.4-1.8 1.8-1.4-1.4zM20 11h2.5v2H20zm-2.2 6.7 1.4-1.4 1.8 1.8-1.4 1.4z"/>'),
    trophy: S('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
    gear: F('<path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1L11 21h4l.4-2.9c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/>'),
    help: F('<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 16h-2v-2h2zm2.1-7.7-.9.9c-.7.7-1.2 1.3-1.2 2.8h-2v-.5c0-1.1.4-2.1 1.2-2.8l1.2-1.3a1.9 1.9 0 0 0 .6-1.4 2 2 0 0 0-4 0H8a4 4 0 0 1 8 0c0 .9-.4 1.7-.9 2.3z"/>'),
    headset: S('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19a3 3 0 0 1-3 3h-3"/>'),
    discord: F('<path d="M19.5 5.4A16 16 0 0 0 15.6 4l-.5 1a15 15 0 0 0-6.2 0l-.5-1a16 16 0 0 0-3.9 1.4C2 9.2 1.3 13 1.7 16.6a16 16 0 0 0 4.8 2.4l1-1.6c-.6-.2-1.1-.5-1.6-.8l.4-.3a11.4 11.4 0 0 0 11.4 0l.4.3c-.5.3-1 .6-1.6.8l1 1.6a16 16 0 0 0 4.8-2.4c.5-4.2-.6-7.9-2.9-11.2zM8.7 14.4c-.9 0-1.7-.9-1.7-1.9s.7-1.9 1.7-1.9 1.7.9 1.7 1.9-.8 1.9-1.7 1.9zm6.6 0c-.9 0-1.7-.9-1.7-1.9s.7-1.9 1.7-1.9 1.7.9 1.7 1.9-.7 1.9-1.7 1.9z"/>'),
    search: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    users: F('<path d="M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.3 0-7 1.7-7 4v2h14v-2c0-2.3-3.7-4-7-4zm7.5-2a3.5 3.5 0 1 0-1-6.9 6 6 0 0 1 0 6.8c.3.1.7.1 1 .1zm1.4 2.1c1.3.9 2.1 2.1 2.1 3.9v2h3v-2c0-2-2.6-3.4-5.1-3.9z"/>'),
    sort: S('<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>'),
    tiktok: F('<path d="M16.6 2h-3.4v13.4a3 3 0 1 1-2.1-2.9V9a6.5 6.5 0 1 0 5.5 6.4V8.6a8 8 0 0 0 4.6 1.5V6.7a4.7 4.7 0 0 1-4.6-4.7z"/>'),
    instagram: S('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    facebook: F('<path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2z"/>'),
    threads: F('<path d="M16.8 11.1c-.1 0-.2-.1-.3-.1-.2-3.2-1.9-5-4.8-5-1.8 0-3.2.7-4.1 2.1l1.6 1.1c.7-1 1.7-1.2 2.5-1.2 1 0 1.7.3 2.2.9.3.4.6 1 .7 1.7a12 12 0 0 0-2.7-.1c-2.7.2-4.4 1.7-4.3 3.9.1 1.1.6 2 1.5 2.6.8.5 1.8.8 2.8.7 1.4-.1 2.5-.6 3.2-1.6.6-.7.9-1.7 1-2.9.7.4 1.2.9 1.4 1.6.5 1.1.5 3-1 4.5-1.3 1.3-2.9 1.9-5.3 1.9-2.6 0-4.6-.9-5.9-2.5C6 17 5.4 14.9 5.4 12s.6-5 1.9-6.6C8.6 3.8 10.6 3 13.2 3c2.7 0 4.7.8 6 2.5.7.8 1.2 1.8 1.5 3l1.9-.5c-.4-1.5-1-2.7-1.9-3.8C19 2 16.5 1 13.2 1h-.1C9.9 1 7.4 2 5.8 4.1 4.3 6 3.5 8.6 3.5 12s.8 6 2.3 7.9c1.6 2.1 4.1 3.1 7.3 3.1h.1c2.9 0 4.9-.8 6.6-2.4 2.2-2.2 2.1-4.9 1.4-6.6-.6-1.3-1.6-2.3-3-2.9zm-4.9 4.8c-1.2.1-2.4-.5-2.4-1.5-.1-.8.5-1.6 2.3-1.7h.6c.6 0 1.2.1 1.8.2-.2 2.5-1.4 3-2.3 3z"/>'),
    shorts: F('<path d="M17.8 9.8 15.6 8.6l1.2-.6a4 4 0 0 0-3.7-7.1l-7.1 3.7a4 4 0 0 0 .2 7.1l2.2 1.2-1.2.6a4 4 0 0 0 3.7 7.1l7.1-3.7a4 4 0 0 0-.2-7.1zM10 15V9l5 3z"/>'),
    back: S('<path d="m15 18-6-6 6-6"/>'),
    down: S('<path d="m6 9 6 6 6-6"/>'),
    lock: S('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
    zoom: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6M11 8v6"/>'),
    file: S('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
    film: S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'),
    image: S('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>'),
    logout: S('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
    google: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.3 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4z"/></svg>',
  };
  const ic = (n) => `<i data-ic="${n}">${IC[n] || ""}</i>`;
  const hydrateIcons = (root = document) => $$("i[data-ic]", root).forEach((el) => { if (!el.innerHTML) el.innerHTML = IC[el.dataset.ic] || ""; });

  /* ---------------- state ---------------- */
  const store = {
    get user() { try { return JSON.parse(localStorage.getItem("bb_user")); } catch { return null; } },
    set user(v) { v ? localStorage.setItem("bb_user", JSON.stringify(v)) : localStorage.removeItem("bb_user"); },
    get joined() { try { return JSON.parse(localStorage.getItem("bb_joined")) || []; } catch { return []; } },
    set joined(v) { localStorage.setItem("bb_joined", JSON.stringify(v)); },
  };
  const filter = { q: "", plat: null, cat: "", sort: 0 };
  let heroTimer = null;

  /* ---------------- toast ---------------- */
  let tt;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2400); }

  /* ---------------- poster (generated thumbnail art) ---------------- */
  function poster(c, big) {
    if (c.image) return `<div class="poster"><img class="poster-img" src="${esc(c.image)}" alt="" loading="lazy"></div>`;
    const p = c.poster;
    const textSide = big ? "right" : p.align;
    const personSide = textSide === "left" ? "right:4%" : textSide === "right" ? "left:4%" : "left:27%";
    const fs = (p.size / 300) * 100 * (big ? 0.62 : 1); // cqw relative to a ~300px card
    const font = p.script ? "font-family:Georgia,serif;font-style:italic;text-transform:none;font-weight:700" : p.serif ? "font-family:Georgia,serif;font-weight:600;letter-spacing:1px" : "";
    const ta = textSide === "right" ? "text-align:right;align-items:flex-end;margin-left:auto" : textSide === "center" ? "text-align:center;align-items:center;margin:0 auto" : "";
    let deco = "";
    if (p.horror) deco = `<div class="p-deco" style="inset:auto auto -20% -10%;width:70%;aspect-ratio:1;background:radial-gradient(circle,rgba(140,0,0,.35),transparent 65%)"></div>`;
    if (p.phone) deco = `<div style="position:absolute;right:6%;top:8%;width:22%;aspect-ratio:9/18;border-radius:10%/5%;background:linear-gradient(160deg,#3ab7ff,#0b3c66);border:2px solid #9bd8ff55;transform:rotate(12deg);box-shadow:0 0 30px #1fa5ff66"></div>`;
    if (p.heart) deco = `<div style="position:absolute;left:50%;top:50%;width:58%;aspect-ratio:1;transform:translate(-50%,-50%) rotate(-45deg);"><div style="position:absolute;inset:18% 0 0 18%;background:linear-gradient(135deg,#e04bb0,#8d1670);border-radius:0 0 8% 0"></div><div style="position:absolute;left:18%;top:-23%;width:82%;height:82%;border-radius:50%;background:#d03fa3"></div><div style="position:absolute;left:59%;top:18%;width:82%;height:82%;border-radius:50%;background:#c13695"></div></div>`;
    const person = p.person ? `<div class="p-person" style="${personSide};background:linear-gradient(180deg,${p.person},rgba(0,0,0,.6))"></div>` : "";
    const lines = esc(p.text).replace(/\n/g, "<br>");
    return `<div class="poster ${big ? "big" : ""}" style="background:${p.bg};container-type:inline-size">
      ${deco}${person}
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;max-width:${big ? 60 : p.align === "center" ? 100 : 62}%;${ta}">
        <div class="p-text" style="color:${p.color};font-size:${fs}cqw;${font};text-shadow:0 3px 18px rgba(0,0,0,.35)">${lines}</div>
        ${p.sub ? `<div class="p-sub" style="color:${p.color};font-size:${fs * 0.32}cqw">${esc(p.sub)}</div>` : ""}
      </div>
    </div>`;
  }
  const brandAv = (c, size = 24) => c.own
    ? `<span class="logo-mark" style="width:${size}px;height:${size}px;border-radius:50%"></span>`
    : `<span class="brand-av" style="width:${size}px;height:${size}px;background:${c.brandColor}">${esc(c.brand[0])}</span>`;
  const plats = (list, boxed) => `<span class="plats ${boxed ? "boxed" : ""}">${list.map((p) => ic(p)).join("")}</span>`;
  const catChip = (c) => `<span class="chip">${c.category === "Creator" ? "👤" : c.category === "Film" ? "🎬" : c.category === "Podcast" ? "🎙" : "📦"} ${esc(c.category)}</span>`;

  /* ---------------- ticker ---------------- */
  function renderTicker() {
    const item = (t) => `<span class="tick-item"><span class="av" style="background:${t.color}"></span>${t.clip ? "Klip " : ""}${esc(t.name)} ${t.verb} <b>${rp(t.amount)}</b></span>`;
    const html = D.ticker.map(item).join("");
    $("#ticker").innerHTML = html + html;
  }

  /* ---------------- topbar ---------------- */
  function renderTopbar() {
    const u = store.user;
    $("#topbarRight").innerHTML = u
      ? `<div class="user-pill" id="userPill" title="Keluar"><span>Saldo <span class="bal">${rp(u.balance || 0)}</span></span><span class="av">${esc(u.name[0].toUpperCase())}</span></div>`
      : `<button class="btn btn-primary" data-open="login">Masuk</button>`;
    const pill = $("#userPill");
    if (pill) pill.onclick = () => { if (confirm("Keluar dari akun?")) { store.user = null; renderTopbar(); route(); toast("Kamu sudah keluar"); } };
  }

  /* ---------------- views ---------------- */
  function viewCampaigns() {
    const heroes = D.campaigns.filter((c) => c.hot).slice(0, 8);
    return `<div class="fade-in">
      <section class="hero">
        <div class="hero-viewport"><div class="hero-track" id="heroTrack">
          ${heroes.map((c, i) => `
            <div class="hero-slide ${i === 0 ? "active" : ""}" data-go="${c.id}">
              ${poster(c, true)}<div class="shade"></div>
              <div class="hero-info">
                <div class="brand-row">${brandAv(c, 26)} ${esc(c.brand)}</div>
                <div class="chips"><span class="chip chip-hot">Diminati</span>${catChip(c)}${plats(c.platforms)}</div>
                <h2>${esc(c.title)}</h2>
                <div class="hero-cta"><a class="btn btn-primary" href="#/campaigns/${c.id}">Lihat Detail</a><span class="rate">${rp(c.rate)} <small>/ ${c.unit}</small></span></div>
              </div>
            </div>`).join("")}
        </div></div>
        <div class="dots" id="heroDots">${heroes.map((_, i) => `<button class="${i === 0 ? "on" : ""}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}</div>
      </section>

      <section class="section">
        <h2 class="section-title">Naik level di Begalbaik</h2>
        <div class="levelup">
          <div class="lv-main" data-video>
            <div class="tut">
              <div>
                <div class="mini"><span class="logo-mark" style="width:20px;height:20px;border-radius:6px"></span> Begalbaik</div>
                <div class="t1">TUTORIAL<br>DASAR</div>
                <div class="t2">2 MENIT, LANGSUNG JALAN</div>
              </div>
            </div>
            <span class="pill-float" style="left:7%;top:12%;transform:rotate(-8deg)">Tautkan akun</span>
            <span class="pill-float" style="right:5%;top:22%;transform:rotate(6deg)">Submit clip</span>
            <span class="pill-float" style="right:6%;bottom:9%;transform:rotate(-4deg)">Tarik saldo</span>
            <button class="zoom-btn" aria-label="Perbesar">${ic("zoom")}</button>
          </div>
          <div class="lv-side">
            <div class="lv-card" data-action="live">
              <span class="tag tag-live">LIVE</span>
              <div><h4>Live bareng tim Begalbaik</h4><p>Senin, Rabu, Jumat · 18.00 WIB</p></div>
              <div class="lv-art"><div class="mic"><span class="ring" style="width:170px;height:170px"></span><span class="ring" style="width:130px;height:130px"></span><span class="ribbon"></span><span class="head"></span></div></div>
            </div>
            <div class="lv-card video" data-video>
              <span class="tag tag-video">VIDEO</span>
              <div><h4>Tutorial edit biar FYP</h4><p>Hook, views, dan teknik pilih klip</p></div>
              <div class="lv-art"><div class="playcube"></div></div>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="all">
        <h2 class="section-title">Semua Campaign</h2>
        <div class="filters">
          <label class="search">${ic("search")}<input id="q" placeholder="Cari campaign" value="${esc(filter.q)}"></label>
          <button class="circle-btn ${filter.sort ? "on" : ""}" id="sortBtn" title="Urutkan rate tertinggi">${ic("sort")}</button>
          ${["tiktok", "instagram", "facebook", "threads", "shorts"].map((p) => `<button class="circle-btn ${filter.plat === p ? "on" : ""}" data-plat="${p}" title="${p}">${ic(p)}</button>`).join("")}
          <div class="select"><select id="cat"><option value="">Kategori</option>${[...new Set(D.campaigns.map((c) => c.category))].map((k) => `<option ${filter.cat === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
        </div>
        <div class="grid" id="grid"></div>
      </section>
    </div>`;
  }

  function cardHTML(c) {
    const low = c.budget < 15;
    return `<article class="card ${c.hot ? "hot" : ""}" data-go="${c.id}">
      <div class="thumb">${c.yellow ? `<span class="chip chip-yellow">🛒 Keranjang kuning</span>` : c.hot ? `<span class="chip chip-hot">Diminati</span>` : ""}${poster(c)}</div>
      <div class="card-body">
        <div class="brand-row" style="font-size:12px">${brandAv(c, 20)} ${esc(c.brand)}</div>
        <div class="card-title">${esc(c.title)}</div>
        <div class="rate">${rp(c.rate)} <small>/ ${c.unit}</small></div>
        <div class="meta"><span class="users">${ic("users")} ${num(c.joined)}</span>${plats(c.platforms, true)}</div>
        <div class="budget"><div class="budget-row"><span>Sisa Budget</span><b>${c.budget}%</b></div><div class="bar ${low ? "low" : ""}"><span style="width:${c.budget}%"></span></div></div>
        <div class="hover-cta"><a class="btn btn-primary" href="#/campaigns/${c.id}">Lihat Detail</a></div>
      </div>
    </article>`;
  }

  function renderGrid() {
    let list = D.campaigns.filter((c) =>
      (!filter.q || (c.title + c.brand).toLowerCase().includes(filter.q.toLowerCase())) &&
      (!filter.plat || c.platforms.includes(filter.plat)) &&
      (!filter.cat || c.category === filter.cat));
    if (filter.sort) list = [...list].sort((a, b) => b.rate - a.rate);
    const g = $("#grid");
    g.innerHTML = list.length ? list.map(cardHTML).join("") : `<div class="empty">Campaign tidak ditemukan. Coba kata kunci lain.</div>`;
    hydrateIcons(g);
  }

  function bindCampaigns() {
    renderGrid();
    $("#q").oninput = (e) => { filter.q = e.target.value; renderGrid(); };
    $("#cat").onchange = (e) => { filter.cat = e.target.value; renderGrid(); };
    $("#sortBtn").onclick = (e) => { filter.sort ^= 1; e.currentTarget.classList.toggle("on", !!filter.sort); renderGrid(); };
    $$("[data-plat]").forEach((b) => b.onclick = () => {
      filter.plat = filter.plat === b.dataset.plat ? null : b.dataset.plat;
      $$("[data-plat]").forEach((x) => x.classList.toggle("on", x.dataset.plat === filter.plat));
      renderGrid();
    });
    // hero carousel
    const track = $("#heroTrack"), slides = $$(".hero-slide", track), dots = $$("#heroDots button");
    let idx = 0;
    const go = (i) => {
      idx = (i + slides.length) % slides.length;
      const sw = slides[0].getBoundingClientRect().width;
      const pad = (track.parentElement.clientWidth - sw) / 2;
      track.style.transform = `translateX(${pad - idx * (sw + 18)}px)`;
      slides.forEach((s, k) => s.classList.toggle("active", k === idx));
      dots.forEach((d, k) => d.classList.toggle("on", k === idx));
    };
    dots.forEach((d) => d.onclick = () => { go(+d.dataset.i); restart(); });
    slides.forEach((s, k) => s.addEventListener("click", (e) => { if (k !== idx) { e.stopPropagation(); go(k); restart(); } }, true));
    let sx = null;
    track.addEventListener("touchstart", (e) => sx = e.touches[0].clientX, { passive: true });
    track.addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); } sx = null; });
    const restart = () => { clearInterval(heroTimer); heroTimer = setInterval(() => go(idx + 1), 5500); };
    window.onresize = () => go(idx);
    restart();
  }

  function viewDetail(c) {
    const u = store.user, joined = store.joined.includes(c.id);
    const low = c.budget < 15;
    const cta = !u ? `<button class="btn btn-primary" data-open="login">Masuk untuk Join</button>`
      : joined ? `<button class="btn btn-ghost" id="submitClip">Submit Klip</button>`
      : `<button class="btn btn-primary" id="joinBtn">Join Campaign</button>`;
    const desc = `Campaign Details 🚀
Kategori : ${c.title}
Platforms: ${c.platforms.map((p) => ({ tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook", threads: "Threads", shorts: "YouTube Shorts" }[p])).join(", ")}
Rate: ${rp(c.rate)} / ${c.unit}

Brief:
Buat klip pendek (15–60 detik) dari materi resmi ${c.brand}. Ambil momen paling menarik, tambahkan hook kuat di 3 detik pertama, dan pastikan subtitle terbaca jelas.

Caption wajib menyertakan:
• Tag akun resmi ${c.brand}
• Hashtag #${c.brand.replace(/\W/g, "")} #begalbaik
• Sebut brand secara lisan atau teks di video

Pembayaran dihitung dari views valid dalam 7 hari setelah upload. Klip dengan views tidak wajar (bot/beli views) akan didiskualifikasi.`;
    return `<div class="fade-in">
      <div class="detail-hero">${poster(c, true)}<a class="back-btn" href="#/campaigns" aria-label="Kembali">${ic("back")}</a></div>
      <div class="detail-head">
        <div>
          <div class="brand-row" style="font-size:14px">${brandAv(c, 26)} ${esc(c.brand)}</div>
          <div class="chips">${catChip(c)}</div>
          <h1>${esc(c.title)}</h1>
          <div class="rate" style="margin-bottom:18px">${rp(c.rate)} <small>/ ${c.unit}</small></div>
          ${cta}
        </div>
        <div class="detail-thumb">${poster(c)}</div>
      </div>

      <div class="detail-grid">
        <div>
          <div class="block">
            <h3>Deskripsi</h3>
            <div class="desc" id="desc">${esc(desc)}</div>
            <button class="link-btn" id="more">Selengkapnya <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg></button>
          </div>
          <div class="block">
            <h3>Panduan Campaign</h3>
            <p class="sub">Tonton dulu sebelum mulai clipping</p>
            <div class="video-box"><div class="vt">Video Tutorial</div><div class="video" data-video>${poster(D.campaigns[1])}<span class="play"></span></div></div>
          </div>
          <div class="block">
            <h3>Aturan</h3>
            <p class="sub">Klip yang tidak sesuai aturan akan ditolak</p>
            <div class="rules">
              <div class="rule"><span class="n">1</span><div>Durasi klip minimal 15 detik, rasio 9:16.</div></div>
              <div class="rule"><span class="n">2</span><div>Wajib menyebut / menampilkan brand <b>${esc(c.brand)}</b>.</div></div>
              <div class="rule"><span class="n">3</span><div>Upload dari akun yang sudah ditautkan ke Begalbaik.</div></div>
              <div class="rule no"><span class="n">✕</span><div>Dilarang re-upload video utuh tanpa editing.</div></div>
              <div class="rule no"><span class="n">✕</span><div>Dilarang memakai bot atau membeli views.</div></div>
            </div>
          </div>
          <div class="block">
            <h3>Materi</h3>
            <p class="sub">Download materi resmi untuk diedit</p>
            <div class="assets">
              <a class="asset" data-need-login><span class="ic">${ic("film")}</span><div>Video mentah<small>12 file · 2,4 GB</small></div></a>
              <a class="asset" data-need-login><span class="ic">${ic("image")}</span><div>Logo & aset<small>6 file · 18 MB</small></div></a>
              <a class="asset" data-need-login><span class="ic">${ic("file")}</span><div>Brief PDF<small>1 file · 1 MB</small></div></a>
            </div>
          </div>
        </div>
        <aside>
          <div class="stat-card">
            <div class="stat-top">
              <div class="budget-row"><span>Sisa Budget</span><b class="${low ? "" : "ok"}">${c.budget}%</b></div>
              <div class="bar ${low ? "low" : ""}"><span style="width:${c.budget}%"></span></div>
            </div>
            <div class="stat-grid">
              <div><div class="k">Platform</div><div class="v">${plats(c.platforms)}</div></div>
              <div><div class="k">Klaim Maksimal</div><div class="v">${c.maxClaim}</div></div>
              <div><div class="k">Tanggal Mulai</div><div class="v">${c.start}</div></div>
            </div>
            <div class="stat-more">
              <div><div class="k">Peserta</div><div class="v">${num(c.joined)}</div></div>
              <div><div class="k">Rate</div><div class="v" style="color:var(--accent)">${rp(c.rate)}</div></div>
            </div>
          </div>
        </aside>
      </div>
    </div>`;
  }

  function bindDetail(c) {
    const d = $("#desc"), m = $("#more");
    m.onclick = () => { d.classList.toggle("open"); m.classList.toggle("open"); m.firstChild.textContent = d.classList.contains("open") ? "Sembunyikan " : "Selengkapnya "; };
    const j = $("#joinBtn");
    if (j) j.onclick = () => { store.joined = [...store.joined, c.id]; toast("Berhasil join campaign 🎉"); route(); };
    const s = $("#submitClip");
    if (s) s.onclick = () => openSubmit(c);
  }

  function viewLeaderboard() {
    const L = D.leaders, colors = ["#f5b940", "#cbd5e1", "#d08b4a"];
    const av = (n, i) => `<span class="av" style="background:hsl(${(i * 47) % 360} 60% 45%);color:#fff">${esc(n.split(" ").map((x) => x[0]).join(""))}</span>`;
    const pod = (i, cls) => `<div class="pod ${cls}"><span class="rank">${i + 1}</span>${av(L[i].name, i).replace('class="av"', `class="av" `).replace("background:", `border:3px solid ${colors[i]};background:`)}<div class="name">${esc(L[i].name)}</div><div class="earn">${rp(L[i].earn)}</div><div class="views">${L[i].views} jt views</div></div>`;
    return `<div class="fade-in">
      <div class="page-head"><h1>Peringkat Clipper</h1><p>Clipper dengan penghasilan tertinggi bulan ini. Update setiap jam.</p></div>
      <div class="tabs" id="lbTabs"><button class="on">Bulan ini</button><button>Minggu ini</button><button>Sepanjang waktu</button></div>
      <div class="podium">${pod(1, "")}${pod(0, "first")}${pod(2, "")}</div>
      <div class="table">
        <div class="trow th"><span>#</span><span>Clipper</span><span class="vw" style="text-align:right">Views</span><span style="text-align:right">Penghasilan</span></div>
        ${L.slice(3).map((l, k) => `<div class="trow"><span>${k + 4}</span><span class="u">${av(l.name, k + 3)}${esc(l.name)}</span><span class="vw">${l.views} jt</span><span class="e">${rp(l.earn)}</span></div>`).join("")}
      </div>
    </div>`;
  }

  const viewFaq = () => `<div class="fade-in"><div class="page-head"><h1>FAQ</h1><p>Pertanyaan yang sering ditanyakan seputar Begalbaik.</p></div>
    <div class="faq">${D.faq.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div>`;

  const viewSettings = () => {
    const u = store.user;
    if (!u) return `<div class="locked fade-in"><div class="ic">${ic("lock")}</div><h3>Masuk dulu, ya</h3><p>Kamu perlu masuk untuk mengatur profil, akun sosial media, dan rekening penarikan.</p><button class="btn btn-primary" data-open="login">Masuk</button></div>`;
    return `<div class="fade-in"><div class="page-head"><h1>Pengaturan</h1><p>Kelola profil dan akun yang ditautkan.</p></div>
      <div class="form" style="max-width:520px">
        <div class="field"><label>Email</label><input class="input" readonly value="${esc(u.email)}"></div>
        <div class="field"><label>Nama Lengkap</label><input class="input" id="setName" value="${esc(u.name)}"></div>
        <div class="field"><label>Kota Domisili</label><input class="input" readonly value="${esc(u.city || "-")}"></div>
        <button class="btn btn-primary btn-lg" id="saveSet">Simpan</button>
        <button class="btn btn-ghost btn-lg" id="logoutBtn">${ic("logout")} Keluar</button>
      </div></div>`;
  };

  const viewRegisterPage = () => `<div class="auth-page fade-in">
    <h2>Beritahu Sedikit Tentang Kamu</h2>
    <div id="regHost"></div></div>`;

  const viewLegal = (t) => `<div class="fade-in"><div class="page-head"><h1>${t === "terms" ? "Syarat dan Ketentuan" : "Kebijakan Privasi"}</h1><p>Terakhir diperbarui ${new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p></div>
    <div class="legal">${t === "terms"
      ? `<p>Dengan menggunakan Begalbaik, kamu setuju dengan ketentuan berikut. (Isi teks ini dengan ketentuan resmi Begalbaik.)</p><h3>1. Akun</h3><p>Kamu bertanggung jawab atas keamanan akun dan akun sosial media yang ditautkan.</p><h3>2. Konten</h3><p>Klip harus mengikuti aturan tiap campaign. Views tidak wajar akan didiskualifikasi.</p><h3>3. Pembayaran</h3><p>Penghasilan dihitung dari views valid dan dibayarkan sesuai jadwal penarikan.</p>`
      : `<p>Kami menghormati privasimu. (Isi teks ini dengan kebijakan privasi resmi Begalbaik.)</p><h3>Data yang dikumpulkan</h3><p>Email, nama, nomor telepon, tanggal lahir, jenis kelamin, kota, dan akun sosial media yang kamu tautkan.</p><h3>Penggunaan data</h3><p>Untuk verifikasi klip, perhitungan views, dan pembayaran.</p>`}</div></div>`;

  /* ---------------- promo popup ---------------- */
  function maybePromo() {
    if (sessionStorage.getItem("bb_promo")) return;
    const c = D.campaigns.find((x) => x.isNew) || D.campaigns[0];
    sessionStorage.setItem("bb_promo", "1");
    $("#promoWrap").innerHTML = `
      <div class="promo-arch">
        <span class="promo-mega">📣</span><span class="promo-coins"></span>
        <div class="promo-badge"><small>CAMPAIGN</small><b>BARU!</b></div>
        <div class="promo-sub">DAPAT CUAN</div>
        <div class="promo-rate">${rp(c.rate)}</div>
        <div class="promo-unit">per ${c.unit}</div>
        <div class="promo-thumb">${poster(c)}</div>
        <div class="promo-title">${esc(c.title)}</div>
      </div>
      <div class="promo-base"></div>
      <button class="promo-cta" data-promo-go="${c.id}">LIHAT CAMPAIGN</button>
      <button class="promo-x" data-promo-close aria-label="Tutup"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
    setTimeout(() => {
      const h = location.hash.replace(/^#\/?/, "");
      if (h === "" || h === "campaigns") $("#promo").classList.add("open");
    }, 700);
  }
  $("#promo").addEventListener("click", (e) => {
    const g = e.target.closest("[data-promo-go]");
    if (g || e.target.closest("[data-promo-close]")) $("#promo").classList.remove("open");
    if (g) location.hash = `#/campaigns/${g.dataset.promoGo}`;
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#promo").classList.remove("open"); });

  /* ---------------- router ---------------- */
  function route() {
    clearInterval(heroTimer); window.onresize = null;
    const h = location.hash.replace(/^#\/?/, "") || "campaigns";
    const [a, b, c2] = h.split("/");
    let key = a, html;
    if (a === "campaigns" && b) {
      const c = D.campaigns.find((x) => x.id === b);
      html = c ? viewDetail(c) : `<div class="empty">Campaign tidak ditemukan. <a class="link-btn" href="#/campaigns">Kembali</a></div>`;
      $("#view").innerHTML = html; hydrateIcons($("#view"));
      if (c) bindDetail(c);
      document.title = c ? `${c.title} — Begalbaik` : "Begalbaik";
    } else if (a === "leaderboard") { $("#view").innerHTML = viewLeaderboard(); bindTabs(); document.title = "Peringkat — Begalbaik"; }
    else if (a === "terms" || a === "privacy") { $("#view").innerHTML = viewLegal(a); key = ""; document.title = (a === "terms" ? "Syarat dan Ketentuan" : "Kebijakan Privasi") + " — Begalbaik"; }
    else if (a === "faq") { $("#view").innerHTML = viewFaq(); document.title = "FAQ — Begalbaik"; }
    else if (a === "settings") { $("#view").innerHTML = viewSettings(); bindSettings(); document.title = "Pengaturan — Begalbaik"; }
    else if (a === "auth" && b === "register") { $("#view").innerHTML = viewRegisterPage(); $("#regHost").innerHTML = registerForm({ email: sessionStorage.getItem("bb_email") || "" }); bindRegister($("#regHost")); key = ""; document.title = "Daftar — Begalbaik"; }
    else { key = "campaigns"; $("#view").innerHTML = viewCampaigns(); bindCampaigns(); document.title = "Begalbaik — Campaign Clipping"; }
    if (!(a === "auth")) $("#view").insertAdjacentHTML("beforeend", `<footer class="site-foot"><span>© ${new Date().getFullYear()} Begalbaik</span><nav><a href="#/terms">Syarat dan Ketentuan</a><a href="#/privacy">Kebijakan Privasi</a></nav></footer>`);
    hydrateIcons($("#view"));
    if (key === "campaigns" && !b) maybePromo();
    $$(".sidebar [data-nav]").forEach((n) => n.classList.toggle("active", n.dataset.nav === key));
    $("#layout").classList.remove("sb-open");
    if (!(a === "campaigns" && !b && c2)) window.scrollTo({ top: 0 });
  }

  function bindTabs() { $$("#lbTabs button").forEach((b) => b.onclick = () => { $$("#lbTabs button").forEach((x) => x.classList.toggle("on", x === b)); }); }
  function bindSettings() {
    const s = $("#saveSet"); if (!s) return;
    s.onclick = () => { const u = store.user; u.name = $("#setName").value.trim() || u.name; store.user = u; renderTopbar(); toast("Profil disimpan"); };
    $("#logoutBtn").onclick = () => { store.user = null; renderTopbar(); route(); toast("Kamu sudah keluar"); };
  }

  /* ---------------- auth ---------------- */
  const modal = $("#modal"), mBody = $("#modalBody");
  function openModal(html, title) {
    mBody.innerHTML = html; hydrateIcons(mBody);
    $("#modalArtTitle").textContent = title || "Ikuti banyak campaign, raih lebih banyak cuan";
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
  }
  function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function openLogin() {
    openModal(`<h3>Masuk ke Begalbaik</h3><p class="lead">Masuk atau daftar dengan email untuk mulai join campaign.</p>
      <div class="form" id="loginForm">
        <button class="google-btn" type="button" id="gBtn">${IC.google.replace("<svg", '<svg width="20" height="20"')} Lanjut dengan Google</button>
        <div class="divider">atau</div>
        <div class="field"><label>Email</label><input class="input" id="lEmail" type="email" placeholder="Masukkan email kamu disini" autocomplete="email"></div>
        <button class="btn btn-primary btn-lg btn-block" id="lNext" disabled>Lanjutkan</button>
        <p class="form-foot">Belum punya akun? <a id="toReg">Daftar</a></p>
      </div>`);
    const e = $("#lEmail"), n = $("#lNext");
    const ok = () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.value.trim());
    e.oninput = () => n.disabled = !ok();
    e.onkeydown = (ev) => { if (ev.key === "Enter" && ok()) n.click(); };
    n.onclick = () => openOtp(e.value.trim());
    $("#gBtn").onclick = () => toast("Login Google belum dihubungkan ke backend");
    $("#toReg").onclick = () => openRegister({ email: e.value.trim() });
    setTimeout(() => e.focus(), 50);
  }

  function openOtp(email) {
    openModal(`<h3>Cek email kamu</h3><p class="lead">Kami mengirim kode 6 digit ke <b>${esc(email)}</b>. (Demo: isi kode apa saja)</p>
      <div class="form"><div class="otp">${"<input inputmode=numeric maxlength=1>".repeat(6)}</div>
      <button class="btn btn-primary btn-lg btn-block" id="oBtn" disabled>Verifikasi</button>
      <p class="form-foot">Salah email? <a id="oBack">Ganti email</a></p></div>`);
    const ins = $$(".otp input", mBody), b = $("#oBtn");
    ins.forEach((inp, i) => {
      inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ""); if (inp.value && ins[i + 1]) ins[i + 1].focus(); b.disabled = ins.some((x) => !x.value); };
      inp.onkeydown = (e) => { if (e.key === "Backspace" && !inp.value && ins[i - 1]) ins[i - 1].focus(); };
      inp.onpaste = (e) => { const t = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6); if (t) { e.preventDefault(); t.split("").forEach((ch, k) => ins[k] && (ins[k].value = ch)); b.disabled = t.length < 6; } };
    });
    ins[0].focus();
    $("#oBack").onclick = openLogin;
    b.onclick = () => {
      const users = JSON.parse(localStorage.getItem("bb_users") || "{}");
      if (users[email]) { store.user = users[email]; closeModal(); renderTopbar(); route(); toast(`Selamat datang kembali, ${users[email].name}!`); }
      else openRegister({ email });
    };
  }

  function registerForm(pre = {}) {
    return `<div class="form" id="regForm">
      <div class="field"><label>Email</label><input class="input" name="email" type="email" placeholder="Masukkan email kamu disini" value="${esc(pre.email || "")}" ${pre.email ? "readonly" : ""}></div>
      <div class="field"><label>Nama Lengkap</label><input class="input" name="name" placeholder="Masukkan nama lengkap kamu disini" autocomplete="name"></div>
      <div class="field"><label>Nomor Telepon</label><div class="phone-in"><span class="cc"><span class="flag"></span>+62</span><input name="phone" inputmode="tel" placeholder="Masukkan nomor telepon kamu"></div></div>
      <div class="field"><label>Tanggal Lahir</label><input class="input" name="dob" type="date" max="${new Date(Date.now() - 13 * 365.25 * 864e5).toISOString().slice(0, 10)}"></div>
      <div class="field"><label>Jenis Kelamin</label><div class="seg" data-name="gender"><button type="button" data-v="P">Perempuan</button><button type="button" data-v="L">Laki-laki</button></div></div>
      <div class="field"><label>Kota Domisili</label>${combo("city", "Cari kota kamu", D.cities, true)}</div>
      <div class="field"><label>Dari mana kamu mendengar tentang Begalbaik?</label>${combo("ref", "Pilih referensi", D.refs, false)}</div>
      <button class="btn btn-primary btn-lg btn-block" id="regBtn" disabled>${pre.page ? "Daftar" : "Buat Akun"}</button>
      <p class="form-foot">Sudah punya akun? <a data-open="login">Masuk</a></p>
    </div>`;
  }
  function combo(name, ph, items, searchable) {
    return `<div class="combo" data-combo="${name}"><input class="input" placeholder="${ph}" ${searchable ? "" : "readonly"} autocomplete="off"><input type="hidden" name="${name}">
      <div class="combo-list">${items.map((x) => `<div data-v="${esc(x)}">${esc(x)}</div>`).join("")}</div></div>`;
  }
  function bindRegister(root) {
    const f = $("#regForm", root), btn = $("#regBtn", root);
    const val = {};
    const phone = $("[name=phone]", f);
    phone.oninput = () => { phone.value = phone.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 13); check(); };
    $$("input.input[name]", f).forEach((i) => i.addEventListener("input", check));
    $(".seg", f).onclick = (e) => { const b = e.target.closest("button"); if (!b) return; $$(".seg button", f).forEach((x) => x.classList.toggle("on", x === b)); val.gender = b.dataset.v; check(); };
    $$(".combo", f).forEach((cb) => {
      const inp = cb.querySelector(".input"), hid = cb.querySelector("[type=hidden]"), list = cb.querySelector(".combo-list");
      const items = $$("[data-v]", list);
      const filterList = () => { const q = inp.readOnly ? "" : inp.value.toLowerCase(); let n = 0; items.forEach((it) => { const show = it.dataset.v.toLowerCase().includes(q); it.style.display = show ? "" : "none"; n += show; }); let none = list.querySelector(".none"); if (!n && !none) list.insertAdjacentHTML("beforeend", `<div class="none">Kota tidak ditemukan</div>`); if (n && none) none.remove(); };
      inp.onfocus = () => { $$(".combo.open").forEach((o) => o !== cb && o.classList.remove("open")); cb.classList.add("open"); filterList(); };
      inp.onclick = () => cb.classList.add("open");
      inp.oninput = () => { hid.value = ""; cb.classList.add("open"); filterList(); check(); };
      list.onmousedown = (e) => { const it = e.target.closest("[data-v]"); if (!it) return; e.preventDefault(); inp.value = hid.value = it.dataset.v; cb.classList.remove("open"); check(); };
      inp.onblur = () => setTimeout(() => cb.classList.remove("open"), 120);
    });
    function data() {
      const g = (n) => (f.querySelector(`[name=${n}]`).value || "").trim();
      return { email: g("email"), name: g("name"), phone: g("phone"), dob: g("dob"), gender: val.gender, city: g("city"), ref: g("ref") };
    }
    function check() {
      const d = data();
      btn.disabled = !(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) && d.name.length >= 3 && d.phone.length >= 9 && d.dob && d.gender && d.city && d.ref);
    }
    btn.onclick = () => {
      const d = data();
      const user = { ...d, balance: 0, created: Date.now() };
      const users = JSON.parse(localStorage.getItem("bb_users") || "{}"); users[d.email] = user; localStorage.setItem("bb_users", JSON.stringify(users));
      store.user = user; closeModal(); renderTopbar();
      if (location.hash.startsWith("#/auth")) location.hash = "#/campaigns"; else route();
      toast(`Akun dibuat. Selamat datang, ${d.name.split(" ")[0]}! 🎉`);
    };
  }
  function openRegister(pre) { openModal(registerForm(pre), "Ikuti banyak campaign, raih lebih banyak cuan"); bindRegister(mBody); }

  function openSubmit(c) {
    openModal(`<h3>Submit Klip</h3><p class="lead">${esc(c.title)}</p>
      <div class="form"><div class="field"><label>Link video</label><input class="input" id="sLink" placeholder="https://www.tiktok.com/@kamu/video/..."></div>
      <button class="btn btn-primary btn-lg btn-block" id="sBtn" disabled>Kirim</button></div>`, "Upload klip, kumpulkan views, tarik cuan");
    const l = $("#sLink"), b = $("#sBtn");
    l.oninput = () => b.disabled = !/^https?:\/\/(www\.|vm\.|vt\.)?(tiktok|instagram|facebook|threads|youtube|youtu)\.(com|be|net)\//i.test(l.value.trim());
    b.onclick = () => { closeModal(); toast("Klip terkirim, menunggu verifikasi ✅"); };
  }

  /* ---------------- global events ---------------- */
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); if (o.dataset.open === "login") openLogin(); return; }
    const go = e.target.closest("[data-go]");
    if (go && !e.target.closest("a,button")) { location.hash = `#/campaigns/${go.dataset.go}`; return; }
    if (e.target.closest("[data-video]")) { toast("▶ Video tutorial akan diputar di sini"); return; }
    if (e.target.closest("[data-need-login]")) { store.user ? toast("Download dimulai…") : openLogin(); return; }
    const act = e.target.closest("[data-action]");
    if (act) {
      e.preventDefault();
      const a = act.dataset.action;
      if (a === "admin") toast("Hubungi admin via WhatsApp (atur nomor di app.js)");
      if (a === "join") toast("Gabung komunitas Begalbaik (atur link di app.js)");
      if (a === "live") toast("Live berikutnya: Rabu, 18.00 WIB");
    }
  });
  $("#fab").onclick = () => toast("Butuh bantuan? Hubungi admin Begalbaik");
  $("#sbToggle").onclick = () => { $("#layout").classList.toggle("collapsed"); localStorage.setItem("bb_sb", $("#layout").classList.contains("collapsed") ? 1 : 0); };
  $("#sbOpen").onclick = () => $("#layout").classList.add("sb-open");
  $("#sbBackdrop").onclick = () => $("#layout").classList.remove("sb-open");
  if (localStorage.getItem("bb_sb") === "1") $("#layout").classList.add("collapsed");

  window.addEventListener("hashchange", route);
  hydrateIcons();
  renderTicker();
  renderTopbar();
  route();
})();
