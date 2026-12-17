/* =====================================================================
   SCRIPT.JS — builds the pages from content.js
   You shouldn't need to edit this file. Edit content.js instead.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const projectsById = Object.fromEntries(S.projects.map((p) => [p.id, p]));

  // Old Carrd addresses (e.g. #soloprojects, #curseoffafnir) keep working.
  const pageAliases = { soloprojects: "solo", teamprojects: "team", aboutme: "about" };
  const squash = (s) => s.replace(/-/g, "").toLowerCase();

  const paragraphs = (list) => list.map((t) => `<p>${t}</p>`).join("");
  const img = (src, alt = "") => `<img src="${src}" alt="${alt}" loading="lazy">`;

  /* ---------- Header & footer (built once) ---------- */
  document.title = S.pageTitle;
  $("site-title").innerHTML = S.headerTitle.join("<br>");
  $("contact-icons").innerHTML = S.contacts.map((c) => `
    <li><a href="${c.url}" aria-label="${c.label}" title="${c.label}" style="color:${c.color}"
      ${c.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
      <i class="${c.icon}"></i></a></li>`).join("");
  $("nav-buttons").innerHTML = S.nav.map((n) => `
    <li><a href="#${n.page}" data-page="${n.page}"><i class="${n.icon}"></i>${n.label}</a></li>`).join("");
  $("footer-text").innerHTML = S.footer;

  /* ---------- Pages ---------- */
  let slideTimer = null;

  function homePage() {
    const h = S.home;
    return `
      <section class="home">
        <div class="slides">${h.slideshow.map((s, i) => i === 0 ? `<img src="${s}" alt="" class="show">` : `<img data-src="${s}" alt="">`).join("")}</div>
        <div class="container">
          <h1>${h.title}</h1>
          <p>${h.text}</p>
        </div>
      </section>`;
  }

  function startSlideshow() {
    const slides = document.querySelectorAll(".home .slides img");
    if (slides.length < 2) return;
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

  function listPage(page) {
    const items = page.projects.map((id) => projectsById[id]).filter(Boolean);
    return `
      <section class="band list"><div class="container">
        <hr>
        <h1 class="page-heading">${page.title}</h1>
        ${items.map((p) => `
          <div class="item">
            <h2>${p.name}</h2>
            <a class="cover" href="#${p.id}">${img(p.cover, p.name)}</a>
          </div>
          <hr>`).join("")}
      </div></section>`;
  }

  function projectPage(p) {
    const back = S.teamPage.projects.includes(p.id) ? "team" : "solo";
    return `
      <section class="band bordered"><div class="container">
        <div class="columns">
          <div class="text-col">
            <a class="back" href="#${back}" aria-label="Back"><i class="fa-solid fa-arrow-left"></i></a>
            <p class="project-title"><strong>${p.heading}</strong><br>${p.role}</p>
            <div class="body-text">${paragraphs(p.text)}</div>
          </div>
          <div class="image-col">${p.images.map((s) => img(s, p.name)).join("")}</div>
        </div>
      </div></section>`;
  }

  function aboutPage() {
    const a = S.about;
    return `
      <section class="band"><div class="container">
        <div class="columns about-cols">
          <div class="text-col">
            <p class="about-title">${a.title}</p>
            <div class="body-text">${paragraphs(a.text)}</div>
            <p class="tools-title">${a.toolsTitle}</p>
            <p class="body-text tools">${a.tools.join("<br>")}</p>
          </div>
          <div class="image-col">${a.images.map((s) => img(s)).join("")}</div>
        </div>
      </div></section>`;
  }

  function galleryPage() {
    const g = S.gallery;
    return `
      <section>
        <div class="container gallery-head">
          <h1 class="page-heading"><strong>${g.title}</strong></h1>
          <p>${g.subtitle}</p>
          <hr>
        </div>
        <div class="gallery">
          ${g.images.map((im) => im.link
            ? `<a class="shot" href="#${im.link}">${img(im.src)}</a>`
            : `<span class="shot">${img(im.src)}</span>`).join("")}
        </div>
      </section>`;
  }

  /* ---------- Router: shows one page based on the #address ---------- */
  function render() {
    clearInterval(slideTimer);
    let key = decodeURIComponent(location.hash.slice(1)) || "home";
    key = pageAliases[key] || key;
    const project = projectsById[key] || S.projects.find((p) => squash(p.id) === squash(key));

    let html, navPage = key;
    if (key === "home") html = homePage();
    else if (key === "solo") html = listPage(S.soloPage);
    else if (key === "team") html = listPage(S.teamPage);
    else if (key === "about") html = aboutPage();
    else if (key === "gallery") html = galleryPage();
    else if (project) {
      html = projectPage(project);
      navPage = S.teamPage.projects.includes(project.id) ? "team" : "solo";
    } else { html = homePage(); navPage = "home"; }

    $("page").innerHTML = html;
    document.querySelectorAll(".nav-buttons a").forEach((a) =>
      a.classList.toggle("active", a.dataset.page === navPage));
    if (navPage === "home") startSlideshow();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);
  render();
})();
