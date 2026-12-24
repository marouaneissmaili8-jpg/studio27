/* ==========================================================================
   Studio 27 — rendu dynamique à partir de assets/config.js
   ========================================================================== */
(function () {
  "use strict";
  const S = window.SITE || {};
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);

  const isPlaceholder = (u) =>
    !u || u === "#" || /TON-|REMPLACE|exemple\.com|^https?:\/\/(www\.)?(payhip|linkvertise)\.com\/?$/i.test(String(u));

  /* ---------------------------------- toast */
  let toastTimer = null;
  function toast(msg) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }
  function guardClick(e) {
    const a = e.target.closest ? e.target.closest("[data-placeholder]") : null;
    if (a) {
      e.preventDefault();
      toast("Bientôt disponible 🙌");
    }
  }
  document.addEventListener("click", guardClick);

  function setLink(el, url) {
    if (isPlaceholder(url)) {
      el.setAttribute("href", "#");
      el.setAttribute("data-placeholder", "1");
    } else {
      el.setAttribute("href", url);
      if (/^https?:/i.test(url)) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      }
      el.removeAttribute("data-placeholder");
    }
  }

  /* ---------------------------------- icônes */
  const ICONS = {
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.83-2.48V9.77a5.72 5.72 0 1 0 4.92 5.66V8.9a7.35 7.35 0 0 0 4.3 1.38V7.19a4.28 4.28 0 0 1-3.24-1.37z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.43 0-4.1 1.48-4.1 4.2v2.23H7.4V13h2.75v8h3.35z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z"/></svg>',
    puzzle: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M20 22h11a4 4 0 0 1 7 0h7v10a4 4 0 0 1 0 7v6H34a4 4 0 0 0-7 0H18V37a4 4 0 0 0 0-7v-8z" transform="rotate(-8 32 32)"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1.2 11.2a1.5 1.5 0 0 1-1.5 1.8H6.3a1.5 1.5 0 0 1-1.5-1.8L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>'
  };
  const socialIcon = (name) => ICONS[String(name || "").toLowerCase()] || ICONS.puzzle;

  /* ---------------------------------- liens simples */
  function applyStaticLinks() {
    $$("[data-store-link]").forEach((el) => setLink(el, S.storeUrl));
    $$("[data-guide-direct]").forEach((el) => setLink(el, S.guideUrl));
    const mail = S.email && !isPlaceholder(S.email) ? "mailto:" + S.email : "";
    $$("[data-email-link]").forEach((el) => {
      if (mail) { el.setAttribute("href", mail); el.textContent = S.email; }
      else { el.setAttribute("href", "#"); el.setAttribute("data-placeholder", "1"); }
    });
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------------------------------- produits */
  function productCard(p) {
    const accent = ["sage", "terra", "ochre"].includes(p.accent) ? p.accent : "sage";
    const letter = (p.title || "?").trim().charAt(0).toUpperCase();
    const tag = p.tag ? `<span class="product-tag">${esc(p.tag)}</span>` : "";
    const compare = p.comparePrice && p.comparePrice !== p.price
      ? `<span class="compare">${esc(p.comparePrice)}</span>` : "";
    const soon = isPlaceholder(p.url);
    const cta = soon
      ? `<span class="btn btn-outline" style="cursor:default;opacity:.75"><span>Bientôt disponible</span></span>`
      : `<a class="btn btn-dark" href="${esc(p.url)}" target="_blank" rel="noopener"><span>Voir sur Payhip</span><span class="arr">→</span></a>`;
    return `
      <article class="product-card" data-reveal>
        <div class="product-visual ${accent}">
          ${tag}
          <span class="p-letter">${esc(letter)}</span>
          <span class="p-glyph">${ICONS.puzzle}</span>
        </div>
        <div class="product-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.subtitle || "")}</p>
          ${(p.price || p.comparePrice) ? `<div class="price-row"><span class="price">${esc(p.price || "")}</span>${compare}</div>` : ""}
          ${cta}
        </div>
      </article>`;
  }
  function renderProducts() {
    const wrap = $("#products");
    if (!wrap) return;
    const list = Array.isArray(S.products) ? S.products : [];
    if (!list.length) {
      wrap.innerHTML = `<p style="color:var(--muted)">Ta boutique arrive bientôt — ajoute tes produits dans <code>assets/config.js</code>.</p>`;
      return;
    }
    wrap.innerHTML = list.map(productCard).join("");
  }

  /* ---------------------------------- ressources (CPA / partenaires) */
  function renderDeals() {
    const section = $("#ressources");
    const wrap = $("#deals");
    if (!section || !wrap) return;
    const list = Array.isArray(S.deals) ? S.deals.filter((d) => d && d.title) : [];
    if (!list.length) {
      section.hidden = true;
      $$('[data-deals-nav]').forEach((el) => { el.style.display = "none"; });
      return;
    }
    section.hidden = false;
    wrap.innerHTML = list.map((d) => {
      const ph = isPlaceholder(d.url) ? ' href="#" data-placeholder="1"' : ` href="${esc(d.url)}" target="_blank" rel="noopener sponsored"`;
      return `
        <article class="deal-card" data-reveal>
          <div class="d-top">
            <span class="d-tag">${esc(d.tag || "Ressource")}</span>
            <span class="d-price">${esc(d.price || "")}</span>
          </div>
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.text || "")}</p>
          <a class="link-arrow"${ph} style="margin-top:8px">${esc(d.cta || "Découvrir")} <span class="arr">→</span></a>
        </article>`;
    }).join("");
    $$("[data-deals-nav]").forEach((el) => { el.style.display = ""; });
  }

  /* ---------------------------------- réseaux */
  function socialList() {
    return (Array.isArray(S.socials) ? S.socials : []).filter(
      (s) => s && s.url && !isPlaceholder(s.url)
    );
  }

  function renderSocialCards() {
    const wrap = $("#social-cards");
    if (!wrap) return;
    const list = socialList();
    if (!list.length) {
      wrap.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:15px">Les réseaux arrivent bientôt ✨</p>`;
      return;
    }
    wrap.innerHTML = list.map((s) => `
      <a class="social-card" href="${esc(s.url)}" target="_blank" rel="noopener" data-reveal>
        <span class="s-icon">${socialIcon(s.icon || s.label)}</span>
        <span><b>${esc(s.label)}</b><span>${esc(s.handle || "Suivre")}</span></span>
      </a>`).join("");
  }

  function renderFooterSocials() {
    const wrap = $("#footer-socials");
    if (!wrap) return;
    const list = socialList();
    if (!list.length) {
      wrap.innerHTML = `<a href="#" data-placeholder="1">TikTok — bientôt</a><a href="#" data-placeholder="1">Facebook — bientôt</a>`;
      return;
    }
    wrap.innerHTML = list.map((s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
  }

  /* ---------------------------------- page liens (bio) */
  function renderBio() {
    const wrap = $("#bio-links");
    if (!wrap) return;
    const avatar = $("#bio-avatar");
    if (avatar) {
      const b = String(S.brand || "S27").trim();
      avatar.textContent = /\d/.test(b) ? (b.match(/\d+/)[0] || "27") : b.charAt(0).toUpperCase();
    }
    const nameEl = $("#bio-name");
    if (nameEl) nameEl.textContent = S.brand || "Studio 27";
    const tagEl = $("#bio-tag");
    if (tagEl) tagEl.textContent = S.tagline || "";

    const items = [];
    items.push({
      cls: "primary", emoji: "🎁", title: "Guide gratuit 2027",
      sub: "Le plan clair pour bien démarrer — PDF", href: "index.html", ext: false
    });
    items.push({
      cls: "", emoji: "📚", title: "5 guides PDF gratuits",
      sub: "Overthinking, focus, confiance, dark fantasy, argent", href: "offers/", ext: false
    });
    items.push({
      cls: "", emoji: "🎮", title: "Roblox Script Hub [NO KEY]",
      sub: "4 jeux · menu flottant · sans clé", href: "https://link-hub.net/11241753/V18PO6TTdOzM", ext: true
    });
    items.push({
      cls: "", emoji: "🛍️", title: "La boutique",
      sub: "Guides, packs et outils — Payhip", href: S.storeUrl, ext: true
    });
    socialList().forEach((s) => items.push({
      cls: "", emoji: s.icon === "tiktok" ? "🎵" : s.icon === "facebook" ? "📘" : s.icon === "instagram" ? "📸" : s.icon === "youtube" ? "▶️" : "🌐",
      title: s.label, sub: s.handle || "Suivre", href: s.url, ext: true
    }));
    if (S.email && !isPlaceholder(S.email)) {
      items.push({ cls: "", emoji: "✉️", title: "Me contacter", sub: S.email, href: "mailto:" + S.email, ext: false });
    }
    wrap.innerHTML = items.map((it) => {
      const ph = isPlaceholder(it.href) ? ' href="#" data-placeholder="1"' : ` href="${esc(it.href)}"${it.ext ? ' target="_blank" rel="noopener"' : ""}`;
      return `<a class="bio-link ${it.cls}"${ph}>
        <span class="bio-left"><span class="bio-emoji">${it.emoji}</span>
        <span><b>${esc(it.title)}</b><span class="bio-sub">${esc(it.sub)}</span></span></span>
        <span class="bio-arrow">→</span></a>`;
    }).join("");
  }

  /* ---------------------------------- menu mobile */
  function initMenu() {
    const btn = $(".menu-btn"), nav = $("#nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------------------------------- reveal au scroll */
  function initReveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("revealed"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("revealed");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------------------------- init */
  function init() {
    applyStaticLinks();
    renderProducts();
    renderDeals();
    renderSocialCards();
    renderFooterSocials();
    renderBio();
    initMenu();
    initReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
