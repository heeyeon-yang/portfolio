// Home intro: Toss Face emoji stage, green cross glow, resume button label, and live site metrics.
(function () {
  // ---- Emoji (PNG files in assets/emoji/, taken from the Toss Face font) ----
  // Five per theme; the middle one is a person or face and stays still.
  // Others are [file, motion]. Motions: hop, drift, bob, spin, flash, glow, type, tilt, launch, grow, pulse,
  // run, scan, crawl, shake, write.
  const THEMES = [
    // hobbies
    { center: "running-t1", around: [["coffee", "tilt"], ["otter", "bob"], ["books", "hop"], ["shamrock", "spin"]] },
    // cloud work (+ a night sky for color)
    { center: "woman-office-t1", around: [["laptop", "type"], ["cloud", "drift"], ["night-sky", "bob"], ["globe", "spin"]] },
    // monitoring & debugging
    { center: "monocle", around: [["bar-chart", "grow"], ["search", "scan"], ["bug", "crawl"], ["key-lock", "shake"]] },
    // learning & growth
    { center: "woman-grad-t1", around: [["memo", "write"], ["bulb", "glow"], ["target", "pulse"], ["sprout", "grow"]] },
  ];
  const THEME_EVERY = 6500;
  const FX_EVERY = 2200; // two emoji move together this often
  const SWAP_STEP = 80;

  const RESUME = { en: "Resume", ko: "이력서" };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = (name) => `url('assets/emoji/${name}.png')`;

  function play(el, motion, hopHeight) {
    if (!motion || el.dataset.playing) return;
    el.dataset.playing = "1";
    if (hopHeight) el.style.setProperty("--hop", hopHeight + "px");
    el.classList.add("fx-" + motion);
    el.addEventListener(
      "animationend",
      () => {
        el.classList.remove("fx-" + motion);
        delete el.dataset.playing;
      },
      { once: true }
    );
  }

  function renderStage() {
    const stage = document.getElementById("emoji-stage");
    if (!stage) return;
    stage.innerHTML = [0, 1, 2, 3, 4]
      .map((k) => `<span class="emoji-slot${k === 2 ? " center" : ""}"><span class="toss"></span></span>`)
      .join("");
    const slots = [...stage.querySelectorAll(".toss")];
    let current = 0;

    function show(index, first) {
      const t = THEMES[index];
      const items = [t.around[0], t.around[1], [t.center, null], t.around[2], t.around[3]];
      slots.forEach((el, k) => {
        const [name, motion] = items[k];
        const swap = () => {
          el.className = "toss pop";
          el.style.backgroundImage = img(name);
          el.dataset.motion = motion || "";
          delete el.dataset.playing;
          el.addEventListener("animationend", () => el.classList.remove("pop"), { once: true });
        };
        if (first || reduce) return swap();
        setTimeout(() => {
          el.className = "toss out";
          setTimeout(swap, 260);
        }, k * SWAP_STEP);
      });
    }

    show(0, true);
    if (reduce) return;

    let visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(stage);
    }
    const active = () => visible && !document.hidden;

    setInterval(() => {
      if (!active()) return;
      current = (current + 1) % THEMES.length;
      show(current);
    }, THEME_EVERY);

    setInterval(() => {
      if (!active()) return;
      const ready = slots.filter((el) => el.dataset.motion && !/\b(out|pop)\b/.test(el.className));
      ready.sort(() => Math.random() - 0.5).slice(0, 2).forEach((el) => play(el, el.dataset.motion));
    }, FX_EVERY);

    stage.addEventListener("pointerover", (e) => {
      const el = e.target.closest(".toss");
      if (el && el.dataset.motion && !el.classList.contains("pop")) play(el, el.dataset.motion, -16);
    });
  }

  // ---- Green cross glow under the pointer (same look as the old landing) ----
  function crossGlow() {
    const intro = document.querySelector(".intro");
    const grid = intro && intro.querySelector(".intro-grid");
    if (!grid || !document.documentElement.classList.contains("fx-crossGlow")) return;
    intro.addEventListener("pointermove", (e) => {
      const r = grid.getBoundingClientRect();
      grid.style.setProperty("--hx", e.clientX - r.left + "px");
      grid.style.setProperty("--hy", e.clientY - r.top + "px");
      grid.classList.add("glow");
    });
    intro.addEventListener("pointerleave", () => grid.classList.remove("glow"));
  }

  // Intro heading in the current language.
  const HEADING = {
    en: { greet: "Hello, I'm", name: "Heeyeon Yang", title: "Cloud &amp; Infrastructure Engineer" },
    // Korean reads "안녕하세요 / 클라우드 & 인프라 엔지니어 / 양희연입니다" (title above the name, order set in CSS)
    ko: { greet: "안녕하세요", name: '<span class="intro-name-accent">양희연</span>입니다', title: "클라우드 &amp; 인프라 엔지니어" },
  };
  function setHeading() {
    const h = HEADING[getLang()] || HEADING.en;
    const set = (sel, html) => document.querySelectorAll(sel).forEach((el) => (el.innerHTML = html));
    set(".intro-greet", h.greet);
    set(".intro-name", h.name);
    set(".intro-title", h.title);
  }

  function setResumeLabel() {
    document.querySelectorAll("[data-intro-resume]").forEach((el) => {
      el.textContent = RESUME[getLang()] || RESUME.en;
    });
  }

  function showStats() {
    document.querySelectorAll("[data-intro-stat]").forEach((el) => {
      el.textContent = formatStat(stats[el.dataset.introStat]);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setHeading();
    renderStage();
    crossGlow();
    setResumeLabel();
    fetchVisitors("GET").catch(() => {}).finally(showStats);
  });
  document.addEventListener("langchange", setResumeLabel);
  document.addEventListener("langchange", setHeading);
  // The resume button updates stats.downloads after a download.
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-resume-download]")) setTimeout(showStats, 1500);
  });
})();
