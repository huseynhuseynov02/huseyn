// Extra motion layer: inertial scroll, scroll-linked choreography,
// magnetic rail icons and loader glow. Everything here is additive and
// bails out under prefers-reduced-motion.

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* ------------------------------------------------------------------ */
/* Inertial (smooth) scrolling — wheel only, native scroll stays source */
/* ------------------------------------------------------------------ */

export function createSmoothScroll() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !fine) return null;

  const root = document.documentElement;
  root.style.scrollBehavior = "auto";

  let target = window.scrollY;
  let current = window.scrollY;
  let lastSet = Math.round(current);
  let raf = 0;
  let last = 0;
  let tween = null;

  const max = () => Math.max(0, root.scrollHeight - window.innerHeight);

  const frame = (now) => {
    const dt = last ? Math.min(48, now - last) : 16.7;
    last = now;
    const limit = max();
    target = Math.min(limit, Math.max(0, target));

    if (tween) {
      const p = clamp01((now - tween.t0) / tween.dur);
      const e = 1 - Math.pow(1 - p, 3);
      target = tween.from + (tween.to - tween.from) * e;
      if (p >= 1) {
        const done = tween.done;
        tween = null;
        current = target;
        lastSet = Math.round(current);
        window.scrollTo(0, current);
        if (done) done();
        raf = 0;
        last = 0;
        return;
      }
    }

    const k = 1 - Math.pow(1 - 0.095, dt / 16.7);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.3) current = target;
    lastSet = Math.round(current);
    window.scrollTo(0, current);

    if (current === target && !tween) {
      raf = 0;
      last = 0;
      return;
    }
    raf = window.requestAnimationFrame(frame);
  };

  const kick = () => {
    if (!raf) raf = window.requestAnimationFrame(frame);
  };

  const onWheel = (e) => {
    if (e.ctrlKey || e.metaKey) return;
    if (document.body.classList.contains("menu-open")) return;
    if (e.target.closest && e.target.closest("[data-native-scroll]")) return;
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 16;
    else if (e.deltaMode === 2) delta *= window.innerHeight;
    if (!delta) return;
    e.preventDefault();
    tween = null;
    delta = Math.max(-260, Math.min(260, delta));
    target = Math.min(max(), Math.max(0, target + delta * 1.1));
    kick();
  };

  const onScroll = () => {
    const y = window.scrollY;
    if (Math.abs(y - lastSet) > 1.5) {
      // Scrollbar drag, keyboard, find-in-page, hash jump…
      target = current = y;
      lastSet = Math.round(y);
      tween = null;
    }
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    target = Math.min(max(), target);
  });

  return {
    scrollTo(y, done) {
      const to = Math.min(max(), Math.max(0, y));
      const from = target;
      const dist = Math.abs(to - from);
      tween = {
        from,
        to,
        t0: performance.now(),
        dur: Math.min(1100, Math.max(560, dist * 0.42)),
        done,
      };
      kick();
    },
    sync() {
      target = current = window.scrollY;
      lastSet = Math.round(current);
    },
  };
}

/* ------------------------------------------------------------------ */
/* Scroll-linked variables (hero exit, about parallax, career rail)    */
/* ------------------------------------------------------------------ */

export function bindScrub() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const hero = document.querySelector(".hero");
  const about = document.getElementById("about");
  const career = document.getElementById("career");
  const timeline = career ? career.querySelector(".timeline") : null;
  const jobs = timeline ? [...timeline.querySelectorAll(".job")] : [];
  if (timeline) timeline.classList.add("has-rail");

  let lastHp = -1;
  let lastAp = -1;
  let lastTp = -1;

  const update = () => {
    const vh = window.innerHeight;
    const y = window.scrollY;

    if (hero) {
      const hp = clamp01(y / (vh * 0.9));
      if (hp !== lastHp) {
        hero.style.setProperty("--hp", hp.toFixed(4));
        hero.classList.toggle("is-gone", hp >= 0.999);
        lastHp = hp;
      }
    }

    if (about) {
      const r = about.getBoundingClientRect();
      const ap = clamp01((vh - r.top) / (vh * 0.75));
      if (ap !== lastAp) {
        about.style.setProperty("--ap", ap.toFixed(4));
        lastAp = ap;
      }
    }

    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const start = vh * 0.78;
      const end = vh * 0.42;
      const tp = clamp01((start - r.top) / Math.max(1, r.height + start - end));
      if (tp !== lastTp) {
        timeline.style.setProperty("--tp", tp.toFixed(4));
        jobs.forEach((job, i) => {
          const gate = (i + 0.1) / jobs.length;
          // data attribute: the <li> className is React-managed (is-open etc.)
          if (tp >= gate) job.dataset.lit = "1";
          else delete job.dataset.lit;
        });
        lastTp = tp;
      }
    }
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("portfolio:layout", update);
  // Fonts and lazy images shift layout a bit after load.
  window.setTimeout(update, 600);
}

/* ------------------------------------------------------------------ */
/* Magnetic rail icons                                                 */
/* ------------------------------------------------------------------ */

export function bindMagnetic() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !fine) return;

  const items = [...document.querySelectorAll(".rail a, .social-links a")];
  if (!items.length) return;

  const state = items.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }));
  let px = -1e4;
  let py = -1e4;
  let raf = 0;

  const tick = () => {
    let moving = false;
    items.forEach((el, i) => {
      const s = state[i];
      s.x += (s.tx - s.x) * 0.16;
      s.y += (s.ty - s.y) * 0.16;
      if (Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05 && !s.tx && !s.ty) {
        if (s.x || s.y) {
          s.x = s.y = 0;
          el.style.transform = "";
        }
        return;
      }
      moving = true;
      el.style.transform = "translate3d(" + s.x.toFixed(2) + "px," + s.y.toFixed(2) + "px,0)";
    });
    raf = moving ? window.requestAnimationFrame(tick) : 0;
  };

  const aim = () => {
    items.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = px - cx;
      const dy = py - cy;
      const d = Math.hypot(dx, dy);
      const reach = Math.max(r.width, r.height) * 1.6;
      const s = state[i];
      if (d < reach) {
        const pull = (1 - d / reach) * 0.55;
        s.tx = dx * pull;
        s.ty = dy * pull;
      } else {
        s.tx = 0;
        s.ty = 0;
      }
    });
    if (!raf) raf = window.requestAnimationFrame(tick);
  };

  window.addEventListener("pointermove", (e) => {
    px = e.clientX;
    py = e.clientY;
    aim();
  }, { passive: true });
  window.addEventListener("scroll", () => {
    px = -1e4;
    py = -1e4;
    aim();
  }, { passive: true });
}

/* ------------------------------------------------------------------ */
/* Loader pill: glow that follows the pointer                          */
/* ------------------------------------------------------------------ */

export function bindLoaderGlow(pill) {
  if (!pill) return;
  const onMove = (e) => {
    const r = pill.getBoundingClientRect();
    pill.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
    pill.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
  };
  pill.addEventListener("pointermove", onMove);
  pill.addEventListener("pointerenter", onMove);
}

/* ------------------------------------------------------------------ */
/* "What I do" cards: draw-in when they enter the viewport              */
/* ------------------------------------------------------------------ */

export function bindWhatCards() {
  const cards = document.querySelector(".what-cards");
  if (!cards) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A data attribute, not a class: React owns this element's className and
  // rewrites it on hover/tap, which would wipe an imperatively added class.
  if (reduce || !("IntersectionObserver" in window)) {
    cards.dataset.drawn = "1";
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      cards.dataset.drawn = "1";
      io.disconnect();
    });
  }, { rootMargin: "0px 0px -18% 0px", threshold: 0.05 });
  io.observe(cards);
}
