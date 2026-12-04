// About page: replay the original physics landing animation in a full-screen layer.
// matter.js and landing.js load only when the button is pressed.
(function () {
  const TEXT = {
    open: { en: "Replay the original landing animation", ko: "예전 랜딩 애니메이션 다시 보기" },
    close: { en: "Close", ko: "닫기" },
  };
  const say = (k) => TEXT[k][getLang()] || TEXT[k].en;

  let scripts = null;
  let current = null;
  let trigger = null;

  const load = (src) =>
    new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  const ensureScripts = () =>
    (scripts = scripts || load("js/vendor/matter.min.js").then(() => load("js/landing.js")));

  function open() {
    ensureScripts().then(() => {
      close();
      const el = document.createElement("section");
      el.className = "hero hero-replay";
      el.dataset.intro = "physics";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-label", say("open"));
      el.innerHTML = `
        <div id="hero-stage" aria-hidden="true"></div>
        <div class="hero-card">
          <div class="hero-text">
            <p class="hero-greet">Hello, I'm</p>
            <p class="hero-name">Heeyeon Yang</p>
            <p class="hero-title">Cloud &amp; Infrastructure Engineer</p>
          </div>
          <button class="btn btn-primary btn-fill hero-cta" type="button" data-replay-close>
            <span class="cta-label">${say("close")}</span>
          </button>
        </div>
        <button class="icon-btn hero-replay-x" type="button" data-replay-close aria-label="${say("close")}">${ICONS.close}</button>
      `;
      document.body.appendChild(el);
      document.documentElement.classList.add("replay-open");
      current = { el, ctl: window.initLanding() };
      el.querySelector(".hero-replay-x").focus();
    });
  }

  function close() {
    if (!current) return;
    if (current.ctl) current.ctl.destroy();
    current.el.remove();
    current = null;
    document.documentElement.classList.remove("replay-open");
    if (trigger) trigger.focus();
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-replay-open]")) open();
    else if (e.target.closest("[data-replay-close]")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const head = document.querySelector(".page-head");
    if (!head) return;
    trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "replay-btn";
    trigger.dataset.replayOpen = "";
    trigger.innerHTML = `<span class="replay-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="replay-label">${say("open")}</span>`;
    head.appendChild(trigger);
    document.addEventListener("langchange", () => {
      trigger.querySelector(".replay-label").textContent = say("open");
    });
  });
})();
