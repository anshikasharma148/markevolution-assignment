function observeReveals(root = document) {
  const reveals = root.querySelectorAll
    ? root.querySelectorAll(".reveal:not(.visible)")
    : [];

  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initReveal() {
  observeReveals();
}

window.observeReveals = observeReveals;

function initStatCounter() {
  const el = document.getElementById("stat-counter");
  if (!el) return;

  const target = parseInt(el.dataset.target || "100", 10);
  const duration = 2000;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + "%";
    if (progress < 1) requestAnimationFrame(tick);
  }

  const obs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    },
    { threshold: 0.5 }
  );
  obs.observe(el);
}

function initParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const hero = document.querySelector(".hero");
  const heroBg = document.querySelector(".hero-bg img");
  if (!hero || !heroBg) return;

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const heroHeight = hero.offsetHeight;
      if (y < heroHeight) {
        const offset = Math.min(y * 0.15, heroHeight * 0.12);
        heroBg.style.transform = `translateY(${offset}px) scale(1.03)`;
      } else {
        heroBg.style.transform = "translateY(0) scale(1.03)";
      }
    },
    { passive: true }
  );
}

function initPageTransition() {
  document.body.classList.add("page-transition");
  requestAnimationFrame(() => {
    document.body.classList.add("page-loaded");
    document.body.classList.remove("page-transition");
  });

  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    if (link.hostname !== window.location.hostname && link.origin !== window.location.origin) return;
    if (link.target === "_blank") return;

    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.includes("product.html")) return;
      e.preventDefault();
      document.body.style.opacity = "0";
      document.body.style.transition = "opacity 0.25s ease";
      setTimeout(() => {
        window.location.href = href;
      }, 250);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initStatCounter();
  initParallax();
  initPageTransition();
});
