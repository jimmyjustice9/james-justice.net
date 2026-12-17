/* =====================================================================
   SCRIPT.JS — builds the pages from content.js
   You shouldn't need to edit this file. Edit content.js instead.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(S.projects.map((p) => [p.id, p]));

  // Old Carrd addresses (e.g. #soloprojects, #curseoffafnir) keep working.
  const aliases = { soloprojects: "solo", teamprojects: "team", aboutme: "about" };
  const squash = (s) => s.replace(/-/g, "").toLowerCase();
  const isExternal = (url) => /^https?:/.test(url);
  const ext = (url) => (isExternal(url) ? ' target="_blank" rel="noopener"' : "");

  /* ---------- Header & footer (built once) ---------- */
  $("brand-name").textContent = S.name;
  $("brand-role").textContent = S.role;
  const iconLinks = S.contacts.map((c) => `
    <li><a href="${c.url}" aria-label="${c.label}" title="${c.label}" style="color:${c.color}"${ext(c.url)}>
      <i class="${c.icon}" aria-hidden="true"></i></a></li>`).join("");
  $("header-icons").innerHTML = iconLinks;
  $("footer-icons").innerHTML = iconLinks;
  $("footer-text").textContent = S.footer.replace("{year}", new Date().getFullYear());

  /* ---------- Building blocks ---------- */
  const tags = (list = []) => list.length
    ? `<ul class="tags">${list.map((t) => `<li class="tag">${t}</li>`).join("")}</ul>` : "";

  function card(p) {
    return `
      <a class="card" href="#${p.id}" data-type="${p.type}">
        <div class="card-media">
          <img src="${p.cover}" alt="" loading="lazy">
          <span class="badge ${p.type}">${p.type === "team" ? "Team" : "Solo"}</span>
          ${p.playUrl ? '<span class="play-flag">Playable</span>' : ""}
        </div>
        <div class="card-body">
          <h3 class="card-title">${p.name}</h3>
          <p class="card-role">${p.role}</p>
          <p class="card-summary">${p.summary || ""}</p>
          ${tags(p.tags)}
        </div>
      </a>`;
  }

  function projectsSection(filter, headingTag) {
    const btn = (value, label) =>
      `<button type="button" data-filter="${value}" aria-pressed="${filter === value}">${label}</button>`;
    return `
      <section class="section" id="projects-section">
        <div class="wrap">
          <div class="section-head">
            <div>
              <p class="kicker">Portfolio</p>
              <${headingTag}>Projects</${headingTag}>
            </div>
            <div class="filters" role="group" aria-label="Filter projects">
              ${btn("all", "All")}${btn("solo", "Solo")}${btn("team", "Team")}
            </div>
          </div>
          <div class="grid" id="project-grid">${S.projects.map(card).join("")}</div>
        </div>
      </section>`;
  }

  function applyFilter(filter) {
    document.querySelectorAll("#project-grid .card").forEach((c) => {
      c.hidden = filter !== "all" && c.dataset.type !== filter;
    });
    document.querySelectorAll(".filters button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === filter)));
  }

  /* ---------- Pages ---------- */
  function homePage() {
    const h = S.home;
    return {
      title: `${S.name} — ${S.role}`,
      nav: "",
      html: `
        <section class="hero">
          <div class="slides" aria-hidden="true">${h.slideshow.map((s, i) =>
            i === 0 ? `<img src="${s}" alt="" class="show">` : `<img data-src="${s}" alt="">`).join("")}</div>
          <div class="wrap hero-content">
            <p class="kicker">${h.kicker}</p>
            <h1>${S.name}</h1>
            <p class="hero-role">${S.role}</p>
            <p class="hero-intro">${h.intro}</p>
            <div class="actions">
              <a class="btn primary" href="#projects"><i class="fa-solid fa-gamepad" aria-hidden="true"></i>${h.primaryButton}</a>
              ${h.secondaryButton ? `<a class="btn" href="${h.secondaryButton.url}"${ext(h.secondaryButton.url)}><i class="fa-brands fa-itch-io" aria-hidden="true"></i>${h.secondaryButton.label}</a>` : ""}
            </div>
            ${h.stats && h.stats.length ? `<dl class="stats">${h.stats.map((s) =>
              `<div><dt class="stat-label">${s.label}</dt><dd class="stat-value" style="margin:0;order:-1">${s.value}</dd></div>`).join("")}</dl>` : ""}
          </div>
        </section>
        ${projectsSection("all", "h2")}`,
      after: startSlideshow,
    };
  }

  function projectsPage(filter) {
    return {
      title: `Projects — ${S.name}`,
      nav: "projects",
      html: projectsSection(filter, "h1"),
      after: () => applyFilter(filter),
    };
  }

  function projectPage(p) {
    const i = S.projects.indexOf(p);
    const prev = S.projects[(i - 1 + S.projects.length) % S.projects.length];
    const next = S.projects[(i + 1) % S.projects.length];
    const facts = Object.entries(p.facts || {}).filter(([, v]) => v);
    const shots = p.images.map((src, n) => ({ src, caption: `${p.name} — ${n + 1} of ${p.images.length}` }));

    return {
      title: `${p.name} — ${S.name}`,
      nav: "projects",
      html: `
        <article class="section">
          <div class="wrap">
            <a class="back-link" href="#projects"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i>All projects</a>
            <header class="project-hero">
              <div>
                <p class="kicker">${p.type === "team" ? "Team project" : "Solo project"} · ${p.role}</p>
                <h1>${p.name}</h1>
                <p class="summary">${p.summary || ""}</p>
                <div class="actions">
                  ${p.playUrl ? `<a class="btn primary" href="${p.playUrl}" target="_blank" rel="noopener"><i class="fa-solid fa-play" aria-hidden="true"></i>Play on itch.io</a>` : ""}
                  ${p.images.length ? `<a class="btn" href="#screenshots" data-scroll="screenshots"><i class="fa-regular fa-images" aria-hidden="true"></i>Screenshots</a>` : ""}
                </div>
              </div>
              <div class="cover"><img src="${p.cover}" alt="${p.name} key art"></div>
            </header>

            <div class="project-body">
              <div class="prose">
                <h2>Overview</h2>
                ${p.text.map((t) => `<p>${t}</p>`).join("")}
              </div>
              <aside class="facts" aria-label="Quick facts">
                <h2>Quick facts</h2>
                <dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
                ${tags(p.tags)}
              </aside>
            </div>

            ${p.images.length ? `
            <section class="media" id="screenshots">
              <h2>Screenshots</h2>
              <div class="shots">${shots.map((s, n) => `
                <button class="shot" type="button" data-shot="${n}" aria-label="Enlarge ${s.caption}">
                  <img src="${s.src}" alt="${s.caption}" loading="lazy">
                </button>`).join("")}</div>
            </section>` : ""}

            <nav class="pager" aria-label="More projects">
              <a class="prev" href="#${prev.id}"><span>← Previous</span><strong>${prev.name}</strong></a>
              <a class="next" href="#${next.id}"><span>Next →</span><strong>${next.name}</strong></a>
            </nav>
          </div>
        </article>`,
      after: () => bindShots(shots),
    };
  }

  function aboutPage() {
    const a = S.about;
    const shots = a.images.map((src) => ({ src, caption: "" }));
    return {
      title: `About — ${S.name}`,
      nav: "about",
      html: `
        <section class="section">
          <div class="wrap">
            <div class="about-grid">
              <div class="prose">
                <p class="kicker">${S.role}</p>
                <h1 style="font-size:clamp(1.9rem,4vw,2.6rem);margin:0.35rem 0 1.25rem">${a.title}</h1>
                ${a.text.map((t) => `<p>${t}</p>`).join("")}
              </div>
              <div class="shots">${shots.map((s, n) => `
                <button class="shot" type="button" data-shot="${n}" aria-label="Enlarge image">
                  <img src="${s.src}" alt="" loading="lazy">
                </button>`).join("")}</div>
            </div>

            <div class="tool-groups">${a.toolGroups.map((g) => `
              <div class="tool-group"><h3>${g.title}</h3>${tags(g.tools)}</div>`).join("")}
            </div>

            <div class="contact-box" id="contact">
              <h2>Let's work together</h2>
              <p>Open to game design and level design roles. The fastest way to reach me is email.</p>
              <ul class="contact-list">${S.contacts.map((c) => `
                <li><a href="${c.url}"${ext(c.url)} style="color:${c.color}"><i class="${c.icon}" aria-hidden="true"></i><span style="color:var(--text)">${c.label}</span></a></li>`).join("")}
              </ul>
            </div>
          </div>
        </section>`,
      after: () => bindShots(shots),
    };
  }

  function galleryPage() {
    const g = S.gallery;
    const shots = g.images.map((im) => ({
      src: im.src,
      caption: byId[im.link] ? `From <a href="#${im.link}">${byId[im.link].name}</a>` : "",
      alt: byId[im.link] ? `Screenshot from ${byId[im.link].name}` : "Game screenshot",
    }));
    return {
      title: `Gallery — ${S.name}`,
      nav: "gallery",
      html: `
        <section class="section">
          <div class="wrap">
            <div class="section-head">
              <div>
                <p class="kicker">Screenshots</p>
                <h1>${g.title}</h1>
                <p>${g.subtitle}</p>
              </div>
            </div>
            <div class="masonry">${shots.map((s, n) => `
              <button class="shot" type="button" data-shot="${n}" aria-label="Enlarge: ${s.alt}">
                <img src="${s.src}" alt="${s.alt}" loading="lazy">
              </button>`).join("")}</div>
          </div>
        </section>`,
      after: () => bindShots(shots),
    };
  }

  /* ---------- Home slideshow ---------- */
  let slideTimer = null;
  function startSlideshow() {
    const slides = document.querySelectorAll(".hero .slides img");
    if (slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    // Big GIFs: only download a slide just before it is needed.
    const load = (n) => { const el = slides[n]; if (el.dataset.src) { el.src = el.dataset.src; delete el.dataset.src; } };
    load(1);
    slideTimer = setInterval(() => {
      slides[i].classList.remove("show");
      i = (i + 1) % slides.length;
      slides[i].classList.add("show");
      load((i + 1) % slides.length);
    }, (S.home.slideshowSeconds || 5) * 1000);
  }

  /* ---------- Lightbox ---------- */
  const lb = $("lightbox");
  let lbItems = [], lbIndex = 0, lbReturnFocus = null;

  function bindShots(items) {
    lbItems = items;
    document.querySelectorAll("[data-shot]").forEach((btn) =>
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.shot), btn)));
  }
  function showLightbox() {
    const item = lbItems[lbIndex];
    $("lb-img").src = item.src;
    $("lb-img").alt = item.alt || item.caption.replace(/<[^>]+>/g, "") || "";
    $("lb-caption").innerHTML = item.caption || "";
  }
  function openLightbox(n, from) {
    lbIndex = n; lbReturnFocus = from;
    showLightbox();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lbReturnFocus) lbReturnFocus.focus();
  }
  function step(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLightbox(); }

  lb.addEventListener("click", (e) => {
    const action = e.target.closest("[data-lb]")?.dataset.lb;
    if (action === "close" || e.target === lb) closeLightbox();
    else if (action === "prev") step(-1);
    else if (action === "next") step(1);
    else if (e.target.closest("figcaption a")) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Filters (event delegation) ---------- */
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filter]");
    if (f) applyFilter(f.dataset.filter);
    const s = e.target.closest("[data-scroll]");
    if (s) { e.preventDefault(); $(s.dataset.scroll).scrollIntoView(); }
  });

  /* ---------- Router: shows one page based on the #address ---------- */
  let firstRender = true;
  function render() {
    clearInterval(slideTimer);
    if (!lb.hidden) closeLightbox();
    let key = decodeURIComponent(location.hash.slice(1)) || "home";
    key = aliases[key] || key;
    const project = byId[key] || S.projects.find((p) => squash(p.id) === squash(key));

    let page;
    if (key === "projects" || key === "solo" || key === "team") page = projectsPage(key === "projects" ? "all" : key);
    else if (key === "about" || key === "contact") page = aboutPage();
    else if (key === "gallery") page = galleryPage();
    else if (project) page = projectPage(project);
    else page = homePage();

    $("page").innerHTML = page.html;
    document.title = page.title;
    document.querySelectorAll(".main-nav a").forEach((a) =>
      a.dataset.page === page.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (page.after) page.after();

    window.scrollTo(0, 0);
    if (key === "contact") $("contact")?.scrollIntoView();
    if (!firstRender) $("page").focus({ preventScroll: true });
    firstRender = false;
  }

  window.addEventListener("hashchange", render);
  render();
})();
