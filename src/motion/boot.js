import { bindLoaderGlow, bindMagnetic, bindScrub, bindWhatCards, createSmoothScroll } from "./fx.js";

export function boot() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const smoother = createSmoothScroll();
  if (smoother) root.classList.add("has-smooth");

  const clock = document.querySelector("[data-clock]");
  const tick = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Baku",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date());
  };
  tick();
  window.setInterval(tick, 10000);

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const cursor = document.querySelector(".cursor");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (cursor && fine && !reduce && window.innerWidth >= 980) {
    document.body.classList.add("has-cursor");
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    window.addEventListener("pointermove", (e) => {
      x = e.clientX;
      y = e.clientY;
      cursor.style.opacity = "1";
    });
    let dock = null;
    const grow = (on) => {
      cursor.style.width = on ? "46px" : "18px";
      cursor.style.height = on ? "46px" : "18px";
      cursor.style.margin = on ? "-23px 0 0 -23px" : "-9px 0 0 -9px";
    };
    document.addEventListener("pointerover", (e) => {
      const el = e.target;
      const dockHost = el.closest("[data-cursor='dock']");
      const off = el.closest("[data-cursor='disable']");
      cursor.classList.toggle("is-off", Boolean(off));
      if (dockHost) {
        // Cursor stretches into a soft pill behind the icon rail
        // (moncy.dev "icons" cursor).
        dock = dockHost;
        cursor.classList.add("is-dock");
        const r = dockHost.getBoundingClientRect();
        cursor.style.width = r.width + 16 + "px";
        cursor.style.height = r.height + 16 + "px";
        cursor.style.margin = "0";
        cursor.style.setProperty("--dock-x", r.left - 8 + "px");
        cursor.style.setProperty("--dock-y", r.top - 8 + "px");
        return;
      }
      if (dock) {
        dock = null;
        cursor.classList.remove("is-dock");
      }
      grow(Boolean(el.closest("a, button")) && !off);
    });
    const follow = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      if (dock) {
        const r = dock.getBoundingClientRect();
        cursor.style.transform = "translate(" + (r.left - 8) + "px," + (r.top - 8) + "px)";
      } else {
        cursor.style.transform = "translate(" + cx + "px," + cy + "px)";
      }
      window.requestAnimationFrame(follow);
    };
    follow();
  }

  const header = document.querySelector(".header");

  const line = document.querySelector(".scroll-line");
  const markHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    if (!line || reduce) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    line.style.transform = "scaleX(" + progress.toFixed(4) + ")";
  };
  markHeader();
  window.addEventListener("scroll", markHeader, { passive: true });

  const roles = [
    { word: "Co-founder", place: "of DevJoint" },
    { word: "Developer", place: "at Stage17" },
    { word: "GRC trainee", place: "at MilliSec" },
  ];
  const roleSlot = document.querySelector(".role-slot");
  const rolePlace = document.querySelector("[data-role-place]");
  // Split a role word into letters and lay one continuous gradient across
  // them (background-clip: text per letter, offset by its position).
  const letterize = (p, text) => {
    p.textContent = "";
    Array.from(text).forEach((char, i) => {
      const span = document.createElement("span");
      span.className = "ch";
      span.style.setProperty("--i", String(i));
      span.textContent = char === " " ? " " : char;
      p.appendChild(span);
    });
    const width = Math.max(1, p.scrollWidth);
    p.querySelectorAll(".ch").forEach((span) => {
      span.style.backgroundSize = width + "px 100%";
      span.style.backgroundPosition = -span.offsetLeft + "px 0";
    });
  };

  if (roleSlot && rolePlace && !reduce && roleSlot.dataset.bound !== "1") {
    roleSlot.dataset.bound = "1";
    roleSlot.classList.add("is-letters");
    const first = roleSlot.querySelector(".role-word");
    if (first) letterize(first, first.textContent);
    let index = 0;
    let busy = false;
    window.setInterval(() => {
      if (busy) return;
      const current = roleSlot.querySelector(".role-word");
      if (!current) return;
      busy = true;
      const next = document.createElement("p");
      next.className = "role-word is-enter";
      roleSlot.appendChild(next);
      letterize(next, roles[(index + 1) % roles.length].word);
      rolePlace.classList.add("is-out");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          current.classList.add("is-leave");
          next.classList.remove("is-enter");
        });
      });
      window.setTimeout(() => {
        current.remove();
        index = (index + 1) % roles.length;
        rolePlace.textContent = roles[index].place;
        rolePlace.classList.remove("is-out");
        busy = false;
      }, 1250);
    }, 3400);
  }

  const stack = document.querySelector("[data-stack]");
  if (stack && !reduce) {
    stack.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = stack.getBoundingClientRect();
      stack.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
      stack.style.setProperty("--my", ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
    });
    stack.addEventListener("pointerleave", () => {
      stack.style.removeProperty("--mx");
      stack.style.removeProperty("--my");
    });
  }

  const row = document.querySelector(".work-row");
  const bleed = document.querySelector(".work-bleed");
  const workSection = document.querySelector(".work-section");
  if (row && bleed && workSection && !reduce) {
    if (!workSection.querySelector(":scope > .work-sticky")) {
      const sticky = document.createElement("div");
      sticky.className = "work-sticky";
      while (workSection.firstChild) sticky.appendChild(workSection.firstChild);
      workSection.appendChild(sticky);
    }
    workSection.classList.add("is-pinned");
    row.classList.add("is-track");
    const pin = () => {
      const last = row.lastElementChild;
      row.style.transform = "none";
      const inset = 16;
      const distance = last
        ? Math.max(0, last.getBoundingClientRect().right - (window.innerWidth - inset))
        : 0;
      workSection.style.setProperty("--pin-extra", distance + "px");
      const start = workSection.offsetTop;
      const progress = distance <= 0 ? 1 : Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      row.style.transform = "translate3d(" + (-distance * progress).toFixed(2) + "px,0,0)";
      bleed.classList.toggle("is-end", progress > 0.98);
    };
    pin();
    if (workSection.dataset.pinBound !== "1") {
      workSection.dataset.pinBound = "1";
      window.addEventListener("resize", pin);
      window.addEventListener("scroll", pin, { passive: true });
      window.addEventListener("portfolio:layout", pin);
    }
  } else if (row && bleed) {
    const edge = () => {
      bleed.classList.toggle("is-end", row.scrollLeft + row.clientWidth >= row.scrollWidth - 8);
    };
    edge();
    row.addEventListener("scroll", edge, { passive: true });
    window.addEventListener("resize", edge);

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;

    let ignoreClick = false;

    row.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") {
        startScroll = row.scrollLeft;
        ignoreClick = false;
        return;
      }
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScroll = row.scrollLeft;
      row.setPointerCapture(e.pointerId);
    });
    row.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) {
        moved = true;
        row.classList.add("is-dragging");
      }
      if (moved) row.scrollLeft = startScroll - dx;
    });
    const endDrag = (e) => {
      if (e && e.pointerType && e.pointerType !== "mouse") {
        ignoreClick = Math.abs(row.scrollLeft - startScroll) > 8;
        return;
      }
      dragging = false;
      row.classList.remove("is-dragging");
    };
    row.addEventListener("pointerup", endDrag);
    row.addEventListener("pointercancel", endDrag);
    row.addEventListener("click", (e) => {
      if (!moved && !ignoreClick) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
      ignoreClick = false;
    }, true);
    row.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") row.scrollBy({ left: 420, behavior: reduce ? "auto" : "smooth" });
      if (e.key === "ArrowLeft") row.scrollBy({ left: -420, behavior: reduce ? "auto" : "smooth" });
    });

    if (!reduce) {
      let wheelTimer = 0;
      row.addEventListener("wheel", (e) => {
        if (e.ctrlKey || window.innerWidth < 980) return;
        const max = row.scrollWidth - row.clientWidth;
        if (max < 8) return;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (!delta) return;
        const atStart = row.scrollLeft <= 0;
        const atEnd = row.scrollLeft >= max - 2;
        if ((delta > 0 && atEnd) || (delta < 0 && atStart)) return;
        e.preventDefault();
        row.style.scrollSnapType = "none";
        row.scrollLeft += delta;
        window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(() => {
          row.style.scrollSnapType = "";
        }, 160);
      }, { passive: false });
    }
  }

  const links = [...document.querySelectorAll(".nav a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const on = link.getAttribute("href") === "#" + entry.target.id;
            if (on) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  function split(el, kind) {
    if (!el || el.dataset.split === "1") return;
    el.dataset.split = "1";
    const texts = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) texts.push(node);
    let index = 0;
    texts.forEach((textNode) => {
      const value = textNode.textContent;
      const parent = textNode.parentElement;
      if (!value || !parent) return;
      const grad = parent.classList.contains("grad");
      if (grad) parent.classList.remove("grad");
      const parts = value.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (part === "") return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        if (kind === "word") {
          const span = document.createElement("span");
          span.className = "piece piece-word" + (grad ? " grad" : "");
          span.style.setProperty("--i", String(Math.min(index, 36)));
          index += 1;
          span.textContent = part;
          frag.appendChild(span);
          return;
        }
        const wrap = document.createElement("span");
        wrap.className = "piece-wordwrap";
        Array.from(part).forEach((char) => {
          const span = document.createElement("span");
          span.className = "piece piece-char" + (grad ? " grad" : "");
          span.style.setProperty("--i", String(Math.min(index, 36)));
          index += 1;
          span.textContent = char;
          wrap.appendChild(span);
        });
        frag.appendChild(wrap);
      });
      parent.replaceChild(frag, textNode);
    });
    el.classList.add("has-split");
    const revealHost = el.closest("[data-reveal]");
    if (revealHost) revealHost.classList.add("has-split");
    el.querySelectorAll(".hero-anim").forEach((span) => {
      if (span.querySelector(".piece")) span.classList.add("has-split");
    });
  }

  if (!reduce) {
    document.querySelectorAll("h1, h2, .job h3, .hello, .role-kicker").forEach((el) => {
      if (el.closest("[data-motion]")) return;
      split(el, "char");
    });
    document.querySelectorAll(".prose p, .job-copy, .panel [role='tabpanel'] > p:not(.panel-kicker)").forEach((el) => {
      if (el.closest("[data-motion]")) return;
      split(el, "word");
    });
    document.querySelectorAll(".has-split").forEach((el) => {
      if (!el.closest("h1")) el.classList.remove("has-split");
    });
    document.querySelectorAll("[data-reveal]").forEach((el) => el.removeAttribute("data-reveal"));
  }

  const units = [...document.querySelectorAll("h2, .prose p, .facts > div, .job, .block .row, .contact-list > div, .panel")].filter((el) => !el.closest(".card") && !el.closest("[data-motion]"));
  units.forEach((el, index) => {
    el.style.setProperty("--enter", String(index % 10));
    if (el.querySelector(".piece")) el.classList.add("has-split");
    else el.classList.add("rise");
  });

  const scrub = () => {
    if (!root.classList.contains("is-ready")) return;
    const vh = window.innerHeight;
    const start = vh;
    const end = vh * 0.62;
    const atBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
    units.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      let progress = Math.min(1, Math.max(0, (start - top) / (start - end)));
      if (atBottom && top < vh) progress = 1;
      const pieces = el.querySelectorAll(".piece");
      // Scrolling back up past the start line plays the reveal in reverse
      // (GSAP's "play pause resume reverse"), so sections re-enter later.
      if (progress <= 0 && top > vh + 40) {
        if (el.classList.contains("in")) {
          el.classList.remove("in");
          pieces.forEach((piece) => piece.classList.remove("show"));
        }
        return;
      }
      if (!pieces.length) {
        if (progress > 0.08) el.classList.add("in");
        return;
      }
      const span = pieces.length + 2;
      pieces.forEach((piece, index) => {
        if (progress * span > index + 0.15) piece.classList.add("show");
      });
      if (progress > 0.02) el.classList.add("in");
    });
  };

  if (reduce) {
    units.forEach((el) => el.classList.add("in"));
    document.querySelectorAll(".piece").forEach((el) => el.classList.add("show"));
    document.querySelector(".work-section")?.classList.add("is-in");
  } else {
    window.addEventListener("scroll", scrub, { passive: true });
    window.addEventListener("resize", scrub);
  }

  let scrollToken = 0;
  const smoothScrollTo = (top, done) => {
    const token = ++scrollToken;
    if (reduce) {
      window.scrollTo(0, top);
      if (done) done();
      return;
    }
    if (smoother) {
      smoother.scrollTo(top, () => {
        scrub();
        if (done) done();
      });
      return;
    }
    const start = window.scrollY;
    const dist = top - start;
    const dur = Math.min(980, Math.max(520, Math.abs(dist) * 0.38));
    const t0 = performance.now();
    root.style.scrollBehavior = "auto";
    const step = (now) => {
      if (token !== scrollToken) return;
      const p = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, start + dist * (1 - Math.pow(1 - p, 3)));
      if (p < 1) window.requestAnimationFrame(step);
      else {
        root.style.scrollBehavior = "";
        scrub();
        if (done) done();
      }
    };
    window.requestAnimationFrame(step);
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href^='#']");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = href === "#top" ? document.body : document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const run = () => {
      const top = href === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 16);
      if (!reduce) {
        document.body.classList.add("is-jump");
        window.setTimeout(() => document.body.classList.remove("is-jump"), 820);
      }
      smoothScrollTo(top, () => {
        if (reduce || href === "#top" || !target.querySelector) return;
        const head = target.querySelector("[data-reveal]");
        if (!head) return;
        head.classList.remove("in");
        void head.offsetWidth;
        head.classList.add("in");
      });
    };
    if (document.body.classList.contains("menu-open")) {
      window.dispatchEvent(new Event("portfolio:close-menu"));
      window.setTimeout(run, reduce ? 0 : 280);
    } else run();
  });

  if ("IntersectionObserver" in window) {
    const enterWatch = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-shown");
        enterWatch.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.01 });
    document.querySelectorAll(".eyebrow, .tags li, .block-title, .switch button, .panel-kicker, .hint").forEach((el, index) => {
      if (el.closest("[data-motion]")) return;
      el.classList.add("blur-enter");
      el.style.setProperty("--enter", String(index % 12));
      if (el.matches(".tags li") && !el.dataset.tip) el.dataset.tip = el.textContent.trim();
      enterWatch.observe(el);
    });
    document.querySelectorAll(".stack-field span").forEach((el, index) => {
      el.classList.add("fade-in");
      el.style.setProperty("--enter", String(index % 12));
      if (!el.dataset.tip) el.dataset.tip = el.textContent.trim();
      enterWatch.observe(el);
    });
    document.querySelectorAll(".pills li").forEach((el) => {
      if (!el.dataset.tip) el.dataset.tip = el.textContent.trim();
    });
  }

  bindScrub();
  bindMagnetic();
  bindWhatCards();

  const loader = document.querySelector(".loader");
  const pill = document.querySelector("[data-load-pill]");
  const label = document.querySelector("[data-load-label]");
  const pct = document.querySelector("[data-load-pct]");
  const bar = document.querySelector("[data-load-bar]");
  const ready = () => {
    root.classList.add("is-ready");
    if (smoother) smoother.sync();
    scrub();
  };

  if (reduce || !loader) {
    loader?.remove();
    ready();
    return;
  }

  bindLoaderGlow(pill);
  document.body.classList.add("is-loading");

  const started = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - started) / 1200);
    const value = Math.round(t * 100);
    if (pct) pct.textContent = value + "%";
    if (bar) bar.style.backgroundImage = "linear-gradient(to top, #fff " + value + "%, transparent " + value + "%)";
    if (t < 1) {
      window.requestAnimationFrame(step);
      return;
    }
    if (label) label.textContent = "Welcome";
    if (pct) pct.hidden = true;
    loader.classList.add("is-done");
    window.setTimeout(() => {
      // The pill swells into a circle that swallows the screen, then the
      // loader fades to reveal the page underneath.
      loader.classList.add("is-open");
      window.setTimeout(ready, 420);
      window.setTimeout(() => loader.classList.add("is-leave"), 760);
      window.setTimeout(() => {
        loader.remove();
        document.body.classList.remove("is-loading");
      }, 1400);
    }, 520);
  };
  window.requestAnimationFrame(step);
}
