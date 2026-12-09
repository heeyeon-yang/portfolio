const projectId = new URLSearchParams(location.search).get("id");
const LIST = PROJECTS.filter((p) => !p.draft);

document.addEventListener("click", (e) => {
  const back = e.target.closest("[data-back]");
  if (!back) return;
  const ref = document.referrer;
  if (ref && new URL(ref).origin === location.origin && history.length > 1) {
    e.preventDefault();
    history.back();
  }
});

// A section can carry its own image; it is dropped if the file is missing.
function sectionFigure(src, alt) {
  return `<figure class="project-figure"><button class="figure-open" type="button" data-zoom="${src}" aria-label="${alt}"><img src="${src}" alt="${alt}" loading="lazy" onerror="this.closest('figure').remove()"></button></figure>`;
}

function renderPage() {
  const root = document.getElementById("project-root");
  const i = LIST.findIndex((p) => p.id === projectId);
  const p = LIST[i];

  const back = `<a class="back-link" href="projects.html" data-back>&larr; ${t("project.back")}</a>`;

  if (!p) {
    root.innerHTML = `${back}<p class="empty-note">${t("project.notFound")}</p>`;
    return;
  }
  document.title = `${pick(p.title)} — Heeyeon Yang`;

  const points = pick(p.points) || [];
  const allSections = p.sections || [];
  const intro = allSections.filter((s) => s.intro);
  const sections = allSections.filter((s) => !s.intro);
  const figure = p.figure
    ? `<figure class="project-figure${p.figureSize === "narrow" ? " is-narrow" : ""}"><button class="figure-open" type="button" data-zoom="${p.figure}" aria-label="${pick(p.title)} architecture"><img src="${p.figure}" alt="${pick(p.title)} architecture"></button></figure>`
    : "";
  // Show the diagram right after the Architecture section; fall back to the top.
  const figureAfter = sections.find((s) => s.heading.en === "Architecture");
  const figureAtTop = figure && !figureAfter;
  const links = [];
  if (p.links && p.links.github) {
    links.push(`<a class="btn btn-outline" href="${p.links.github}" target="_blank" rel="noopener">${ICONS.github}<span>${t("projects.github")}</span></a>`);
  }
  if (p.slides && p.slides.count) {
    links.push(`<button class="btn btn-outline" type="button" data-slides>${ICONS.slides}<span>${t("projects.slides")}</span></button>`);
  }
  if (p.links && p.links.reference) {
    links.push(`<a class="btn btn-outline" href="${p.links.reference.url}" target="_blank" rel="noopener">${ICONS.globe}<span>${typeof p.links.reference.label === "object" ? pick(p.links.reference.label) : p.links.reference.label}</span></a>`);
  }

  const prev = LIST[i - 1];
  const next = LIST[i + 1];
  const navLink = (q, dir) =>
    q
      ? `<a class="pager-link ${dir}" href="${projectURL(q)}"><span class="pager-label">${t("project." + dir)}</span><span class="pager-title">${pick(q.title)}</span></a>`
      : "<span></span>";

  root.innerHTML = `
    ${back}
    <header class="project-head">
      <p class="detail-kind">${t(p.type === "main" ? "kind.main" : "kind.side")}${p.label ? `<span class="kind-label">${pick(p.label)}</span>` : ""}</p>
      <h1 class="project-title">${pick(p.title)}</h1>
      <div class="detail-meta">
        <span>${p.meta.period}</span>
        <span>${pick(p.meta.team)}</span>
        ${pick(p.meta.role) ? `<span>${pick(p.meta.role)}</span>` : ""}
      </div>
      <p class="project-summary">${pick(p.summary)}</p>
      ${tagsHTML(p.tags)}
      ${links.length ? `<div class="detail-links">${links.join("")}</div>` : ""}
    </header>

    ${intro.map((s) => `<section class="project-intro"><h2>${pick(s.heading)}</h2>${pick(s.body).split("\n\n").map((t) => `<p>${t}</p>`).join("")}</section>`).join("")}

    ${p.id === HOW_I_BUILT_ID ? opsPanelHTML() : ""}

    <div class="project-body">
      ${points.length ? `<section><h2>${t("project.highlights")}</h2><ul class="detail-points">${points.map((x) => `<li>${x}</li>`).join("")}</ul></section>` : ""}
      ${figureAtTop ? `<section>${figure}</section>` : ""}
      ${sections
        .map((s) => `<section><h2>${pick(s.heading)}</h2>${pick(s.body) ? pick(s.body).split("\n\n").map((t) => `<p>${t}</p>`).join("") : ""}${s.list ? `<ul class="detail-points">${pick(s.list).map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${s.figure ? sectionFigure(s.figure, pick(s.heading)) : ""}${s === figureAfter ? figure : ""}</section>`)
        .join("")}
      ${allSections.length ? "" : `<p class="empty-note">${t("project.writeup")}</p>`}
    </div>

    <nav class="pager">${navLink(prev, "prev")}${navLink(next, "next")}</nav>
  `;
  if (p.id === HOW_I_BUILT_ID) refreshOpsPanel();
}

/* ---------- Diagram lightbox ---------- */

function ensureLightbox() {
  let box = document.getElementById("lightbox");
  if (box) return box;
  box = document.createElement("dialog");
  box.id = "lightbox";
  box.className = "lightbox";
  box.innerHTML = `
    <button class="icon-btn lightbox-close" type="button" data-close aria-label="${t("modal.close")}">${ICONS.close}</button>
    <div class="lightbox-body"><img alt=""></div>
  `;
  document.body.appendChild(box);
  box.querySelector("[data-close]").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.classList.contains("lightbox-body")) box.close();
  });
  return box;
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-zoom]");
  if (!trigger) return;
  const box = ensureLightbox();
  const img = box.querySelector("img");
  const src = trigger.querySelector("img");
  img.src = trigger.dataset.zoom;
  img.alt = src ? src.alt : "";
  if (src && src.naturalWidth) box.style.setProperty("--ar", src.naturalWidth / src.naturalHeight);
  box.showModal();
  box.querySelector(".lightbox-body").scrollTo(0, 0);
});

/* ---------- Slide viewer ----------
   Data: slides: { dir: "assets/slides/<id>/", count: 24, ext: "jpg", pdf: "assets/slides/<id>.pdf" }
   Pages are dir + 01.jpg, 02.jpg, ... (made from the PDF with scripts/pdf-to-slides.sh). */

function slideSrc(sl, n) {
  return `${sl.dir}${String(n).padStart(2, "0")}.${sl.ext || "jpg"}`;
}

function openSlides(p) {
  const sl = p.slides;
  let box = document.getElementById("slides-viewer");
  if (box) box.remove();
  box = document.createElement("dialog");
  box.id = "slides-viewer";
  box.className = "slides-viewer";
  box.innerHTML = `
    <div class="slides-bar">
      <span class="slides-title">${pick(p.title)}</span>
      <span class="slides-count" aria-live="polite"></span>
      <div class="slides-actions">
        ${sl.pdf ? `<a class="btn btn-outline slides-download" href="${sl.pdf}" download>${ICONS.download}<span>${t("slides.download")}</span></a>` : ""}
        <button class="icon-btn" type="button" data-close aria-label="${t("modal.close")}">${ICONS.close}</button>
      </div>
    </div>
    <div class="slides-stage">
      <button class="slides-nav prev" type="button" aria-label="${t("slides.prev")}">${ICONS.chevronLeft}</button>
      <img alt="">
      <button class="slides-nav next" type="button" aria-label="${t("slides.next")}">${ICONS.chevronRight}</button>
    </div>
  `;
  document.body.appendChild(box);

  const img = box.querySelector(".slides-stage img");
  const count = box.querySelector(".slides-count");
  const prevBtn = box.querySelector(".slides-nav.prev");
  const nextBtn = box.querySelector(".slides-nav.next");
  let n = 1;
  const show = (k) => {
    n = Math.min(Math.max(k, 1), sl.count);
    img.src = slideSrc(sl, n);
    img.alt = `${pick(p.title)} ${n} / ${sl.count}`;
    count.textContent = `${n} / ${sl.count}`;
    prevBtn.disabled = n === 1;
    nextBtn.disabled = n === sl.count;
    if (n < sl.count) new Image().src = slideSrc(sl, n + 1);
  };
  prevBtn.addEventListener("click", () => show(n - 1));
  nextBtn.addEventListener("click", () => show(n + 1));
  box.querySelector("[data-close]").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("slides-stage")) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(n - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(n + 1); }
  });
  let x0 = null;
  img.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(dx < 0 ? n + 1 : n - 1);
    x0 = null;
  });
  box.addEventListener("close", () => box.remove());
  show(1);
  box.tabIndex = -1;
  box.showModal();
  box.focus();
}

document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-slides]")) return;
  const p = LIST.find((q) => q.id === projectId);
  if (p && p.slides) openSlides(p);
});
