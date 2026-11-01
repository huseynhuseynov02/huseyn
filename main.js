(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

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
    const grow = (on) => {
      cursor.style.width = on ? "46px" : "18px";
      cursor.style.height = on ? "46px" : "18px";
      cursor.style.margin = on ? "-23px 0 0 -23px" : "-9px 0 0 -9px";
    };
    document.addEventListener("pointerover", (e) => {
      grow(Boolean(e.target.closest("a, button")));
    });
    const follow = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cursor.style.transform = "translate(" + cx + "px," + cy + "px)";
      window.requestAnimationFrame(follow);
    };
    follow();
  }

  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".menu");
  const header = document.querySelector(".header");
  const main = document.querySelector("main");
  const footer = document.querySelector("footer");

  const setMenu = (open) => {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    [header, main, footer].forEach((el) => {
      if (el) el.inert = open;
    });
    if (open) {
      const first = menu.querySelector(".menu-nav a");
      if (first) first.focus();
    } else {
      menuBtn.focus();
    }
  };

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

  menuBtn?.addEventListener("click", () => setMenu(menu.hidden));
  menu?.querySelectorAll(".menu-close, .menu-nav a").forEach((el) => {
    el.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && !menu.hidden) setMenu(false);
  });

  const tabs = [...document.querySelectorAll(".switch [role='tab']")];
  const selectTab = (tab) => {
    tabs.forEach((item) => {
      const on = item === tab;
      item.setAttribute("aria-selected", on ? "true" : "false");
      item.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") selectTab(tab);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const next = tabs[(index + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  const roles = [
    { word: "Co-founder", place: "of DevJoint" },
    { word: "Developer", place: "at Stage17" },
    { word: "GRC trainee", place: "at MilliSec" },
  ];
  const roleWords = [...document.querySelectorAll("[data-role-word]")];
  const rolePlace = document.querySelector("[data-role-place]");
  if (roleWords.length > 1 && rolePlace && !reduce) {
    let index = 0;
    const paint = (i) => {
      roleWords[0].textContent = roles[i].word;
      roleWords[1].textContent = roles[(i + 1) % roles.length].word;
      rolePlace.textContent = roles[i].place;
    };
    window.setInterval(() => {
      roleWords.forEach((word) => word.classList.add("is-out"));
      rolePlace.classList.add("is-out");
      window.setTimeout(() => {
        index = (index + 1) % roles.length;
        paint(index);
        roleWords.forEach((word) => word.classList.remove("is-out"));
        rolePlace.classList.remove("is-out");
      }, 280);
    }, 2600);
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
  if (row && bleed) {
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

  const revealAll = () => {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
    document.querySelector(".work-section")?.classList.add("is-in");
  };

  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    const work = document.querySelector(".work-section");
    if (work) {
      const workObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        work.classList.add("is-in");
        workObserver.disconnect();
      }, { threshold: 0.18 });
      workObserver.observe(work);
    }
    window.setTimeout(revealAll, 4000);
  } else {
    revealAll();
  }

  const loader = document.querySelector(".loader");
  const label = document.querySelector("[data-load-label]");
  const pct = document.querySelector("[data-load-pct]");
  const bar = document.querySelector("[data-load-bar]");
  const ready = () => root.classList.add("is-ready");

  if (reduce || !loader) {
    loader?.remove();
    ready();
    return;
  }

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
    window.setTimeout(() => {
      ready();
      loader.classList.add("is-leave");
      window.setTimeout(() => loader.remove(), 950);
    }, 380);
  };
  window.requestAnimationFrame(step);
})();
