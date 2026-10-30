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

  const markHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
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
  const roleWord = document.querySelector("[data-role-word]");
  const rolePlace = document.querySelector("[data-role-place]");
  if (roleWord && rolePlace && !reduce) {
    let index = 0;
    window.setInterval(() => {
      roleWord.classList.add("is-out");
      rolePlace.classList.add("is-out");
      window.setTimeout(() => {
        index = (index + 1) % roles.length;
        roleWord.textContent = roles[index].word;
        rolePlace.textContent = roles[index].place;
        roleWord.classList.remove("is-out");
        rolePlace.classList.remove("is-out");
      }, 280);
    }, 2600);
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
    let suppressClick = false;
    const dragThreshold = 12;

    row.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") {
        startScroll = row.scrollLeft;
        suppressClick = false;
        return;
      }
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      suppressClick = false;
      startX = e.clientX;
      startScroll = row.scrollLeft;
      // Do not capture yet — capturing on every mousedown breaks <a> activation.
    });
    row.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > dragThreshold) {
        moved = true;
        row.classList.add("is-dragging");
        try {
          row.setPointerCapture(e.pointerId);
        } catch (_) {
          /* ignore */
        }
      }
      if (moved) row.scrollLeft = startScroll - dx;
    });
    const endDrag = (e) => {
      if (e && e.pointerType && e.pointerType !== "mouse") {
        suppressClick = Math.abs(row.scrollLeft - startScroll) > 8;
        return;
      }
      if (moved) suppressClick = true;
      dragging = false;
      moved = false;
      row.classList.remove("is-dragging");
      if (e && typeof row.hasPointerCapture === "function" && row.hasPointerCapture(e.pointerId)) {
        row.releasePointerCapture(e.pointerId);
      }
    };
    row.addEventListener("pointerup", endDrag);
    row.addEventListener("pointercancel", endDrag);
    row.addEventListener("click", (e) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }, true);
    row.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") row.scrollBy({ left: 420, behavior: reduce ? "auto" : "smooth" });
      if (e.key === "ArrowLeft") row.scrollBy({ left: -420, behavior: reduce ? "auto" : "smooth" });
    });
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
