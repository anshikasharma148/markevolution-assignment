function initCarousel(containerSelector) {
  const wrap = document.querySelector(containerSelector);
  if (!wrap) return;

  const track = wrap.querySelector(".carousel-track");
  const prev = wrap.querySelector(".carousel-nav.prev");
  const next = wrap.querySelector(".carousel-nav.next");
  if (!track) return;

  const card = track.querySelector(".product-card, .category-carousel-card");
  const gap = 20;
  const scrollAmount = card ? card.offsetWidth + gap : 300;

  if (prev) {
    prev.addEventListener("click", () => {
      track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
  }
  if (next) {
    next.addEventListener("click", () => {
      track.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  }

  let isDown = false;
  let startX;
  let scrollLeft;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    track.style.cursor = "grabbing";
  });

  track.addEventListener("mouseleave", () => {
    isDown = false;
    track.style.cursor = "grab";
  });

  track.addEventListener("mouseup", () => {
    isDown = false;
    track.style.cursor = "grab";
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });

  track.style.cursor = "grab";
  track.style.overflowX = "auto";
  track.style.scrollbarWidth = "none";
  track.style.msOverflowStyle = "none";
}

function initGalleryScroll() {
  const strip = document.getElementById("gallery-strip");
  const prev = document.getElementById("gallery-prev");
  const next = document.getElementById("gallery-next");
  if (!strip) return;

  const scrollAmount = 234;

  if (prev) {
    prev.addEventListener("click", () => {
      strip.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
  }
  if (next) {
    next.addEventListener("click", () => {
      strip.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  }

  let isDown = false;
  let startX;
  let scrollLeft;

  strip.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
    strip.style.cursor = "grabbing";
  });

  strip.addEventListener("mouseleave", () => {
    isDown = false;
    strip.style.cursor = "grab";
  });

  strip.addEventListener("mouseup", () => {
    isDown = false;
    strip.style.cursor = "grab";
  });

  strip.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - strip.offsetLeft;
    strip.scrollLeft = scrollLeft - (x - startX) * 1.2;
  });
}

function initReviewsCarousel() {
  const track = document.getElementById("testimonials-track");
  if (!track) return;

  const originals = [...track.querySelectorAll(".testimonial-card")];
  const count = originals.length;
  if (!count) return;

  originals.forEach((card) => {
    const cloneEnd = card.cloneNode(true);
    cloneEnd.classList.remove("testimonial-card--active");
    cloneEnd.setAttribute("aria-hidden", "true");
    cloneEnd.dataset.clone = "true";
    track.appendChild(cloneEnd);
  });

  for (let i = originals.length - 1; i >= 0; i--) {
    const cloneStart = originals[i].cloneNode(true);
    cloneStart.classList.remove("testimonial-card--active");
    cloneStart.setAttribute("aria-hidden", "true");
    cloneStart.dataset.clone = "true";
    track.insertBefore(cloneStart, track.firstChild);
  }

  const allCards = [...track.querySelectorAll(".testimonial-card")];
  const middleStart = count;
  let activeRealIndex = 0;
  let autoplayTimer = null;
  let userInteracting = false;
  let isJumping = false;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const autoplayDelay = 3800;

  function cardLeft(index) {
    return allCards[index].offsetLeft - track.offsetLeft;
  }

  function getSetWidth() {
    return cardLeft(middleStart + count) - cardLeft(middleStart);
  }

  function scrollToCardIndex(index, smooth = true) {
    const card = allCards[index];
    if (!card) return;

    const targetLeft =
      cardLeft(index) - (track.clientWidth - card.offsetWidth) / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth && !prefersReducedMotion ? "smooth" : "auto"
    });
  }

  function scrollToRealIndex(realIndex, smooth = true) {
    scrollToCardIndex(middleStart + realIndex, smooth);
  }

  function setActiveVisual(closestIndex) {
    allCards.forEach((card, idx) => {
      card.classList.toggle("testimonial-card--active", idx === closestIndex);
    });
    activeRealIndex = Number(allCards[closestIndex].dataset.realIndex);
  }

  function normalizeInfinite() {
    if (isJumping) return;

    const setWidth = getSetWidth();
    if (setWidth <= 0) return;

    const leftBound = cardLeft(middleStart) - 20;
    const rightBound = cardLeft(middleStart + count) - 20;

    if (track.scrollLeft < leftBound) {
      isJumping = true;
      track.scrollLeft += setWidth;
      requestAnimationFrame(() => {
        isJumping = false;
        updateActiveFromScroll();
      });
    } else if (track.scrollLeft >= rightBound) {
      isJumping = true;
      track.scrollLeft -= setWidth;
      requestAnimationFrame(() => {
        isJumping = false;
        updateActiveFromScroll();
      });
    }
  }

  function updateActiveFromScroll() {
    if (isJumping) return;

    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = middleStart;
    let minDist = Infinity;

    allCards.forEach((card, idx) => {
      const cardCenter = cardLeft(idx) + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closestIndex = idx;
      }
    });

    setActiveVisual(closestIndex);
    normalizeInfinite();
  }

  function goToNext() {
    const prev = activeRealIndex;
    const next = (prev + 1) % count;

    if (next === 0 && prev === count - 1) {
      scrollToCardIndex(middleStart + count, true);
      const wait = prefersReducedMotion ? 0 : 480;
      setTimeout(() => {
        isJumping = true;
        track.scrollLeft -= getSetWidth();
        requestAnimationFrame(() => {
          isJumping = false;
          setActiveVisual(middleStart);
        });
      }, wait);
      return;
    }

    setActiveVisual(middleStart + next);
    scrollToRealIndex(next);
  }

  function startAutoplay() {
    if (prefersReducedMotion || autoplayTimer) return;
    autoplayTimer = setInterval(() => {
      if (!userInteracting && !isJumping) goToNext();
    }, autoplayDelay);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function pauseInteraction() {
    userInteracting = true;
    stopAutoplay();
  }

  function resumeInteraction() {
    userInteracting = false;
    startAutoplay();
  }

  setActiveVisual(middleStart);

  requestAnimationFrame(() => {
    scrollToRealIndex(0, false);
    normalizeInfinite();
  });

  startAutoplay();

  track.addEventListener(
    "scroll",
    () => {
      requestAnimationFrame(updateActiveFromScroll);
    },
    { passive: true }
  );

  track.addEventListener("mouseenter", pauseInteraction);
  track.addEventListener("mouseleave", resumeInteraction);
  track.addEventListener("touchstart", pauseInteraction, { passive: true });
  track.addEventListener("touchend", () => {
    setTimeout(resumeInteraction, 2500);
  });

  let isDown = false;
  let startX;
  let scrollLeftStart;

  track.addEventListener("mousedown", (e) => {
    pauseInteraction();
    isDown = true;
    startX = e.pageX - track.offsetLeft;
    scrollLeftStart = track.scrollLeft;
    track.style.cursor = "grabbing";
  });

  track.addEventListener("mouseup", () => {
    isDown = false;
    track.style.cursor = "grab";
    normalizeInfinite();
    resumeInteraction();
  });

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeftStart - (x - startX) * 1.2;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCarousel("#bestsellers-carousel");
  initCarousel("#category-carousel");
});
