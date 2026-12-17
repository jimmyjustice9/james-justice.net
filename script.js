/* =====================================================================
   SCRIPT.JS — builds the pages from content.js
   You shouldn't need to edit this file. Edit content.js instead.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const byId = Object.fromEntries(S.projects.map((p) => [p.id, p]));

  // Older addresses keep working (Carrd's #soloprojects, #curseoffafnir, etc.)
  const aliases = {
    projects: "work", games: "work", soloprojects: "indie", teamprojects: "professional",
    solo: "indie", team: "professional", aboutme: "about",
  };
  const squash = (s) => s.replace(/-/g, "").toLowerCase();
  const ext = (url) => (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "");

  /* ---------- Header & footer (built once) ---------- */
  $("brand-name").textContent = S.name;
  $("footer-icons").innerHTML = S.contacts.map((c) => `
    <li><a href="${c.url}" aria-label="${c.label}" title="${c.label}"${ext(c.url)}>
      <i class="${c.icon}" aria-hidden="true"></i></a></li>`).join("");
  $("footer-text").textContent = S.footer.replace("{year}", new Date().getFullYear());

  /* ---------- Building blocks ---------- */
  // In-browser editing (editor.js turns this on while you preview locally).
  // ed() marks text as editable and says where it lives in content.js.
  const editing = () => !!window.SITE_EDITING;
  const ed = (path, value = "") => (editing() && !/[<>]/.test(String(value)) ? ` data-edit="${path}"` : "");
  const edList = (path, label, newItem) => (editing()
    ? ` data-edit-list="${path}" data-edit-add="${label}"${newItem ? ` data-edit-new='${JSON.stringify(newItem)}'` : ""}` : "");
  const metaLine = (p) => [p.role, p.facts && p.facts.Timeframe].filter(Boolean).join(" · ");

  // A project without a cover image gets a plain title block instead.
  const coverImg = (p, alt = "") => p.cover
    ? `<img src="${p.cover}" alt="${alt}" loading="lazy">`
    : `<div class="no-cover"><span>${p.name}</span></div>`;

  function workItem(p) {
    return `
      <a class="work-item" href="#${p.id}">
        <div class="thumb">${coverImg(p)}</div>
        <h3>${p.name}</h3>
        <p class="meta">${metaLine(p)}</p>
      </a>`;
  }

  function workSections(headingTag) {
    return S.categories.map((cat, ci) => {
      const items = S.projects.filter((p) => p.category === cat.id);
      if (!items.length) return "";
      return `
        <section class="work-section" id="${cat.id}">
          <div class="wrap">
            <${headingTag}${ed(`categories.${ci}.title`, cat.title)}>${cat.title}</${headingTag}>
            <div class="work-grid">${items.map(workItem).join("")}</div>
          </div>
        </section>`;
    }).join("");
  }

  const shotButtons = (shots) => shots.map((s, n) => `
    <button class="shot" type="button" data-shot="${n}" aria-label="Enlarge image ${n + 1}">
      <img src="${s.src}" alt="${s.alt || ""}" loading="lazy">
    </button>`).join("");

  /* ---------- Pages ---------- */
  function homePage() {
    const h = S.home;
    return {
      title: S.pageTitle,
      nav: "",
      home: true,
      html: `
        <section class="hero">
          <div class="slides" aria-hidden="true">${h.slideshow.map((s, i) =>
            i === 0 ? `<img src="${s}" alt="" class="show">` : `<img data-src="${s}" alt="">`).join("")}</div>
          <div class="wrap hero-content">
            <h1${ed("name", S.name)}>${S.name}</h1>
            <p class="role"${ed("role", S.role)}>${S.role}</p>
          </div>
        </section>
        ${h.pitch ? `
        <section class="pitch">
          <div class="wrap">
            ${h.pitch.title || editing() ? `<h2${ed("home.pitch.title", h.pitch.title)}>${h.pitch.title}</h2>` : ""}
            <div class="pitch-body">
              <p class="pitch-headline"${ed("home.pitch.headline", h.pitch.headline)}>${h.pitch.headline}</p>
              <p${ed("home.pitch.text", h.pitch.text)}>${h.pitch.text}</p>
            </div>
          </div>
        </section>` : ""}
        ${workSections("h2")}`,
      after: startSlideshow,
    };
  }

  function workPage(scrollTo) {
    return {
      title: `Games — ${S.name}`,
      nav: "work",
      html: `<div class="page"><div class="wrap"><h1 class="page-title">Games</h1></div></div>${workSections("h2")}`,
      after: () => scrollTo && $(scrollTo)?.scrollIntoView({ behavior: "instant" }),
    };
  }

  // "My contributions" list. Visitors only see it once it has items; while you
  // preview on your own computer an empty list shows a reminder instead.
  const isLocalPreview = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  function contributionsHtml(p, i) {
    const items = p.contributions || [];
    if (!items.length && !isLocalPreview) return "";
    const path = `projects.${i}.contributions`;
    const list = items.length || editing()
      ? items.map((c, n) => `<li${ed(`${path}.${n}`, c)}>${c}</li>`).join("")
      : `<li class="contrib-empty">Nothing listed yet. Click "Edit text" at the bottom right to add items. (Only you see this note; it's hidden on the live site.)</li>`;
    return `<h2 class="contrib-title">My contributions</h2><ul class="contributions"${edList(path, "+ Add item")}>${list}</ul>`;
  }

  function projectPage(p) {
    const i = S.projects.indexOf(p);
    const next = S.projects[(i + 1) % S.projects.length];
    const facts = Object.entries(p.facts || {}).filter(([, v]) => v || editing());
    const shots = p.images.map((src, n) => ({ src, alt: `${p.name} screenshot ${n + 1}`, caption: p.name }));
    const catTitle = (S.categories.find((c) => c.id === p.category) || {}).title || "";

    return {
      title: `${p.name} — ${S.name}`,
      nav: "work",
      html: `
        <div class="wrap back-bar"><a class="back" href="#games" data-back>← Back to games</a></div>
        <article class="project">
          <div class="wrap">
            <div class="project-top">
              <div>
                ${p.cover ? `<div class="banner"><img src="${p.cover}" alt="${p.name}"></div>` : ""}
                <h1${ed(`projects.${i}.name`, p.name)}>${p.name}</h1>
                ${p.summary || editing() ? `<p class="summary"${ed(`projects.${i}.summary`, p.summary)}>${p.summary}</p>` : ""}
                <div class="prose"${edList(`projects.${i}.text`, "+ Add paragraph")}>${p.text.map((t, n) => `<p${ed(`projects.${i}.text.${n}`, t)}>${t}</p>`).join("")}</div>
                ${contributionsHtml(p, i)}
              </div>
              <aside>
                <dl class="details">
                  ${catTitle ? `<div><dt>Category</dt><dd>${catTitle}</dd></div>` : ""}
                  ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd${ed(`projects.${i}.facts.${k}`, v)}>${v}</dd></div>`).join("")}
                </dl>
                ${[...(p.playUrl ? [{ label: "View on itch.io", url: p.playUrl }] : []), ...(p.links || [])]
                  .map((l) => `<a class="play" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}
              </aside>
            </div>

            ${shots.length ? `<h2 class="shots-title">Screenshots</h2><div class="shots">${shotButtons(shots)}</div>` : ""}

            <a class="next-project" href="#${next.id}"><span>Next project</span><strong>${next.name} →</strong></a>
          </div>
        </article>`,
      after: () => bindShots(shots),
    };
  }

  // About page columns. (Older content.js files had a single "text" list.)
  const aboutSections = (a) => a.sections || [{ title: "", text: a.text || [] }];

  function aboutPage() {
    const a = S.about;
    const shots = a.images.map((src) => ({ src, alt: "", caption: "" }));
    return {
      title: `About — ${S.name}`,
      nav: "about",
      html: `
        <div class="page">
          <div class="wrap">
            <h1 class="page-title"${ed("about.title", a.title)}>${a.title}</h1>
            <div class="about-columns">${aboutSections(a).map((sec, si) => {
              const path = `about.sections.${si}`;
              const empty = !sec.text.length && !editing();
              if (empty && !isLocalPreview) return "";
              return `
              <section class="about-col">
                <h2${ed(`${path}.title`, sec.title)}>${sec.title}</h2>
                <div class="prose"${edList(`${path}.text`, "+ Add paragraph")}>${empty
                  ? `<p class="contrib-empty">Nothing here yet. Click "Edit text" at the bottom right to write this. (Only you see this note.)</p>`
                  : sec.text.map((t, n) => `<p${ed(`${path}.text.${n}`, t)}>${t}</p>`).join("")}</div>
              </section>`;
            }).join("")}</div>
            ${shots.length ? `<div class="shots about-shots">${shotButtons(shots)}</div>` : ""}

            <h2 class="columns-title">Tools</h2>
            <div class="tool-groups"${edList("about.toolGroups", "+ Add group", { title: "New group", tools: [] })}>${a.toolGroups.map((g, gi) => `
              <div><h3${ed(`about.toolGroups.${gi}.title`, g.title)}>${g.title}</h3><ul${edList(`about.toolGroups.${gi}.tools`, "+ Add tool")}>${g.tools.map((t, ti) => `<li${ed(`about.toolGroups.${gi}.tools.${ti}`, t)}>${t}</li>`).join("")}</ul></div>`).join("")}
            </div>

            <h2 class="columns-title" id="contact">Contact</h2>
            <ul class="contact-list">${S.contacts.map((c) => `
              <li><a href="${c.url}"${ext(c.url)}><i class="${c.icon}" aria-hidden="true"></i>${c.label}</a></li>`).join("")}
            </ul>
          </div>
        </div>`,
      after: () => bindShots(shots),
    };
  }

  function galleryPage() {
    const g = S.gallery;
    const shots = g.images.map((im) => ({
      src: im.src,
      alt: byId[im.link] ? `Screenshot from ${byId[im.link].name}` : "Game screenshot",
      caption: byId[im.link] ? `<a href="#${im.link}">${byId[im.link].name}</a>` : "",
    }));
    return {
      title: `Gallery — ${S.name}`,
      nav: "gallery",
      html: `
        <div class="page">
          <div class="wrap">
            <h1 class="page-title"${ed("gallery.title", g.title)}>${g.title}</h1>
            <p class="gallery-intro"${ed("gallery.subtitle", g.subtitle)}>${g.subtitle}</p>
            <div class="masonry">${shotButtons(shots)}</div>
          </div>
        </div>`,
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
    markTallShots();
  }

  // Phone screenshots (taller than wide) get tall tiles so they aren't cropped;
  // a row made only of phone shots uses narrower columns.
  function markTallShots() {
    document.querySelectorAll(".shots").forEach((grid) => {
      const imgs = [...grid.querySelectorAll(".shot img")];
      let pending = imgs.length;
      const done = () => {
        if (--pending > 0) return;
        const tall = grid.querySelectorAll(".shot.tall").length;
        grid.classList.toggle("all-tall", tall > 0 && tall === imgs.length);
      };
      imgs.forEach((img) => {
        const check = () => {
          const shot = img.closest(".shot"), tall = img.naturalHeight > img.naturalWidth * 1.2;
          shot.classList.toggle("tall", tall);
          shot.style.aspectRatio = tall ? `${img.naturalWidth} / ${img.naturalHeight}` : "";
          done();
        };
        if (img.complete && img.naturalWidth) check();
        else { img.loading = "eager"; img.addEventListener("load", check, { once: true }); img.addEventListener("error", done, { once: true }); }
      });
    });
  }
  function showLightbox() {
    const item = lbItems[lbIndex];
    $("lb-img").src = item.src;
    $("lb-img").alt = item.alt || "";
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

  /* ---------- Router: shows one page based on the #address ---------- */
  let firstRender = true;
  let clickedInSite = false; // was this page opened by a link on this site?

  // Each page remembers its scroll position, so Back returns to the same spot
  // and a newly opened page always starts at the top (no sliding).
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const saveScroll = () => history.replaceState({ ...(history.state || {}), y: window.scrollY }, "");
  let saveTimer;
  window.addEventListener("scroll", () => { clearTimeout(saveTimer); saveTimer = setTimeout(saveScroll, 100); }, { passive: true });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    saveScroll();
    // "Back to games" acts like the browser's Back button when the visitor came from this site
    if (a.hasAttribute("data-back") && history.state && history.state.fromSite) { e.preventDefault(); history.back(); return; }
    clickedInSite = true;
  }, true);
  function render() {
    clearInterval(slideTimer);
    if (!lb.hidden) closeLightbox();
    let key = decodeURIComponent(location.hash.slice(1)) || "home";
    key = aliases[key] || key;
    const project = byId[key] || S.projects.find((p) => squash(p.id) === squash(key));
    const isCategory = S.categories.some((c) => c.id === key);

    let page;
    if (key === "work") page = workPage();
    else if (isCategory) page = workPage(key);
    else if (key === "about" || key === "contact") page = aboutPage();
    else if (key === "gallery") page = galleryPage();
    else if (project) page = projectPage(project);
    else page = homePage();

    document.body.classList.toggle("is-home", !!page.home);
    $("page").innerHTML = page.html;
    document.title = page.title;
    document.querySelectorAll(".main-nav a").forEach((a) =>
      a.dataset.page === page.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (!history.state || !("fromSite" in history.state)) history.replaceState({ fromSite: clickedInSite }, "");
    clickedInSite = false;
    const savedY = typeof history.state.y === "number" ? history.state.y : null;
    window.scrollTo({ top: savedY || 0, behavior: "instant" });
    if (page.after) page.after();
    if (savedY === null && key === "contact") $("contact")?.scrollIntoView({ behavior: "instant" });
    if (!firstRender) $("page").focus({ preventScroll: true });
    firstRender = false;
    document.dispatchEvent(new Event("site:rendered"));
  }

  window.addEventListener("hashchange", render);
  window.siteRender = render;
  render();
})();
