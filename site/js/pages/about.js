// About page: intro, hobby card rail, writing list. Content lives in js/data/about.js.
(function () {
  const TEXT = {
    empty: { en: "First posts are on the way.", ko: "첫 글을 준비하고 있습니다." },
    all: { en: "All", ko: "전체" },
    close: { en: "Close", ko: "닫기" },
  };
  const say = (k) => pick(TEXT[k]);
  const isTodo = (s) => /^\[.*\]$/.test(s);
  const txt = (v) => {
    const s = pick(v);
    return isTodo(s) ? `<span class="todo">${s}</span>` : s;
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let openKey = null;

  /* ---------- intro ---------- */
  const introHTML = () => `<div class="about-lede">${ABOUT.intro.map((p) => `<p>${txt(p)}</p>`).join("")}</div>`;

  /* ---------- hobby cards ---------- */
  const photos = (h) => h.images || (h.image ? [h.image] : []);
  const photoAt = {}; // key -> index of the photo showing

  function cardHTML(h, clone) {
    const imgs = photos(h);
    const cur = photoAt[h.key] || 0;
    const bg = `--tone:${h.tone || "#55555a"}`;
    const layers = imgs
      .map((src, i) => `<span class="hobby-photo${i === cur ? " is-on" : ""}" style="background-image:url('${src}')"></span>`)
      .join("");
    const dots = imgs.length > 1
      ? `<span class="hobby-dots">${imgs.map((_, i) => `<i${i === cur ? ' class="is-on"' : ""}></i>`).join("")}</span>`
      : "";
    const attrs = clone ? 'tabindex="-1" aria-hidden="true" data-clone' : `aria-expanded="${openKey === h.key}" aria-controls="hobby-panel"`;
    return `
      <button type="button" draggable="false" class="hobby-card${imgs.length ? " has-image" : ""}${openKey === h.key ? " is-open" : ""}" data-hobby="${h.key}" ${attrs}>
        <span class="hobby-sheet" aria-hidden="true"></span>
        <span class="hobby-face" style="${bg}">${layers}<span class="hobby-title">${pick(h.title)}</span>${dots}</span>
      </button>`;
  }

  function panelHTML(h) {
    const stat = h.stat
      ? `<p class="hobby-stat"><span class="hobby-stat-value">${txt({ en: h.stat.value, ko: h.stat.value })}</span><span class="hobby-stat-label">${pick(h.stat.label)}</span></p>`
      : "";
    const list = h.list ? `<ul class="hobby-list">${h.list.map((x) => `<li>${txt(x)}</li>`).join("")}</ul>` : "";
    return `
      <div class="hobby-panel-inner">
        <div class="hobby-panel-body">
          <h3 class="hobby-panel-title">${pick(h.title)}</h3>
          <p>${txt(h.body)}</p>
          ${stat}${list}
        </div>
        <button type="button" class="icon-btn hobby-panel-close" data-hobby-close aria-label="${say("close")}">${ICONS.close}</button>
      </div>`;
  }

  function renderHobbies() {
    const track = document.getElementById("hobby-track");
    rail.setup();
    renderPanel();
  }

  function renderPanel() {
    const panel = document.getElementById("hobby-panel");
    const h = ABOUT.hobbies.find((x) => x.key === openKey);
    if (h) panel.innerHTML = panelHTML(h);
    panel.classList.toggle("is-open", !!h);
    panel.setAttribute("aria-hidden", h ? "false" : "true");
    rail.paused.open = !!h;
    document.querySelectorAll(".hobby-card[data-hobby]").forEach((c) => {
      const on = c.dataset.hobby === openKey;
      c.classList.toggle("is-open", on);
      if (!c.hasAttribute("data-clone")) c.setAttribute("aria-expanded", on);
    });
  }

  // Cards with several photos: each click shows the next one (clones included).
  function nextPhoto(key) {
    const h = ABOUT.hobbies.find((x) => x.key === key);
    const n = photos(h).length;
    if (n < 2) return false;
    const cur = ((photoAt[key] || 0) + 1) % n;
    photoAt[key] = cur;
    document.querySelectorAll(`.hobby-card[data-hobby="${key}"]`).forEach((c) => {
      c.querySelectorAll(".hobby-photo").forEach((el, i) => el.classList.toggle("is-on", i === cur));
      c.querySelectorAll(".hobby-dots i").forEach((el, i) => el.classList.toggle("is-on", i === cur));
    });
    return true;
  }

  function toggle(key) {
    openKey = openKey === key ? null : key;
    renderPanel();
  }

  // Card rail: loops (one clone set on each side) and drifts slowly. Drag, trackpad and the
  // arrow buttons all still work. Drift pauses on hover, focus, while a card is open, and for
  // a moment after any manual scroll.
  const rail = {
    el: null,
    W: 0, // width of one card set
    pos: 0,
    target: null,
    last: 0,
    raf: 0,
    written: -1,
    paused: {},
    resumeAt: 0,
    speed: 22, // px per second
    setup() {
      this.el = document.getElementById("hobby-rail");
      const track = document.getElementById("hobby-track");
      const set = ABOUT.hobbies.map((h) => cardHTML(h)).join("");
      const clones = ABOUT.hobbies.map((h) => cardHTML(h, true)).join("");
      track.innerHTML = set;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const W = track.scrollWidth + gap;
      this.looping = W > this.el.clientWidth;
      if (this.looping) {
        track.innerHTML = clones + set + clones;
        this.W = W;
        this.pos = W + (this.pos % W || 0);
        this.write();
      }
      this.target = null;
      if (!this.raf) this.raf = requestAnimationFrame((t) => this.tick(t));
    },
    wrap(delta) {
      this.pos += delta;
      if (this.target != null) this.target += delta;
      if (drag) drag.left += delta;
    },
    write() {
      this.el.scrollLeft = this.pos;
      this.written = this.el.scrollLeft;
    },
    onScroll() {
      // Anything that moved the rail other than our own write is the user.
      if (Math.abs(this.el.scrollLeft - this.written) > 1) {
        this.pos = this.el.scrollLeft;
        this.target = null;
        this.resumeAt = performance.now() + 2500;
      }
    },
    step(dir) {
      const card = this.el.querySelector(".hobby-card");
      const gap = parseFloat(getComputedStyle(this.el.firstElementChild).columnGap) || 0;
      const base = this.target != null ? this.target : this.pos;
      this.target = base + dir * (card.offsetWidth + gap);
      if (!this.looping) this.target = Math.max(0, Math.min(this.target, this.el.scrollWidth - this.el.clientWidth));
      this.resumeAt = performance.now() + 2500;
    },
    tick(t) {
      const dt = this.last ? Math.min(t - this.last, 64) : 0;
      this.last = t;
      if (this.target != null) {
        const d = this.target - this.pos;
        this.pos += reduce ? d : d * Math.min(1, dt / 90);
        if (Math.abs(d) < 0.5) {
          this.pos = this.target;
          this.target = null;
        }
        this.write();
      } else if (this.looping && !reduce && !drag && t > this.resumeAt && !Object.values(this.paused).some(Boolean)) {
        this.pos += (this.speed * dt) / 1000;
        this.write();
      }
      if (this.looping) {
        if (this.pos >= 2 * this.W) { this.wrap(-this.W); this.write(); }
        else if (this.pos <= 1) { this.wrap(this.W); this.write(); }
      }
      this.raf = requestAnimationFrame((n) => this.tick(n));
    },
  };

  let drag = null;
  let dragged = false;
  function bindDrag(el) {
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft };
      dragged = false;
    });
    addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5) {
        dragged = true;
        el.classList.add("is-dragging");
      }
      if (dragged) {
        rail.pos = drag.left - dx;
        rail.target = null;
        rail.write();
      }
    });
    addEventListener("pointerup", () => {
      if (drag && dragged) rail.resumeAt = performance.now() + 2500;
      drag = null;
      el.classList.remove("is-dragging");
    });
    el.addEventListener("scroll", () => rail.onScroll(), { passive: true });
    el.addEventListener("mouseenter", () => (rail.paused.hover = true));
    el.addEventListener("mouseleave", () => (rail.paused.hover = false));
    el.addEventListener("focusin", (e) => (rail.paused.focus = e.target.matches(":focus-visible")));
    el.addEventListener("focusout", () => (rail.paused.focus = false));
  }

  /* ---------- writing ---------- */
  const tagChip = (key) => `<span class="post-tag" data-tag="${key}">${pick(POST_TAGS[key])}</span>`;

  // Filter chips: "All" is selected by default; chips are gray until selected (then tiffany).
  let postFilter = "all";

  function writingHTML() {
    // Same pill buttons as the Projects filter: "All", a divider, then the tags.
    const btn = (k, label) =>
      `<button type="button" class="filter-btn post-filter" data-filter="${k}" aria-pressed="${k === postFilter}">${label}</button>`;
    const chips =
      btn("all", say("all")) +
      `<span class="filter-divider" aria-hidden="true"></span>` +
      `<div class="filter-group" role="group">${Object.keys(POST_TAGS).map((k) => btn(k, pick(POST_TAGS[k]))).join("")}</div>`;
    const shown = POSTS.filter((p) => postFilter === "all" || p.tag === postFilter);
    const items = shown.length
      ? shown.map(
          (p) => `
        <li class="post-item">
          <a href="${p.url || "#"}">
            ${tagChip(p.tag)}
            <span class="post-title">${pick(p.title)}</span>
            <time class="post-date" datetime="${p.date}">${p.date.replaceAll("-", ".")}</time>
          </a>
        </li>`
        ).join("")
      : `<li class="post-empty">${say("empty")}</li>`;
    return `<div class="filter-bar post-filters">${chips}</div><ul class="post-list">${items}</ul>`;
  }

  /* ---------- wiring ---------- */
  function render() {
    document.getElementById("about-intro").innerHTML = introHTML();
    document.getElementById("hobbies-title").textContent = pick(ABOUT.hobbiesTitle);
    renderHobbies();
    document.getElementById("writing-title").textContent = pick(ABOUT.writingTitle);
    document.getElementById("writing").innerHTML = writingHTML();
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    bindDrag(document.getElementById("hobby-rail"));
    let rt;
    addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => rail.setup(), 200);
    });
  });
  document.addEventListener("langchange", render);
  document.addEventListener("click", (e) => {
    const filter = e.target.closest("[data-filter]");
    if (filter) {
      postFilter = filter.dataset.filter;
      document.getElementById("writing").innerHTML = writingHTML();
      return;
    }
    const arrow = e.target.closest("[data-rail]");
    if (arrow) return rail.step(arrow.dataset.rail === "next" ? 1 : -1);
    const card = e.target.closest(".hobby-card");
    if (card) {
      if (dragged) return (dragged = false);
      const key = card.dataset.hobby;
      // Multi-photo card: click flips to the next photo and keeps its panel open.
      if (nextPhoto(key)) {
        if (openKey !== key) toggle(key);
        return;
      }
      return toggle(key);
    }
    if (e.target.closest("[data-hobby-close]")) {
      const key = openKey;
      toggle(key);
      const c = document.querySelector(`.hobby-card[data-hobby="${key}"]:not([data-clone])`);
      if (c) c.focus();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openKey) toggle(openKey);
  });
  // Hobby photos: no right-click menu or drag-out, so they aren't saved in one click.
  for (const type of ["contextmenu", "dragstart"]) {
    document.addEventListener(type, (e) => {
      if (e.target.closest(".hobby-card")) e.preventDefault();
    });
  }
})();
