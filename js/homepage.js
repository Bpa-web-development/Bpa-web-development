/**
 * Marlowby Homepage Scripts
 * Modular setup for navbar glass effect, accessible dropdowns,
 * hero parallax, scroll-triggered reveals, and mobile navigation.
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initDropdowns();
  initMobileMenu();
  initHeroParallax();
  initScrollReveal();
  initCartFeedback();
});

/**
 * 1. Shrinks and applies frosted-glass styling to the navbar on scroll.
 */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const toggleScrolledState = () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  toggleScrolledState();
  window.addEventListener("scroll", toggleScrolledState, { passive: true });
}

/**
 * 2. Handles hover (desktop) and click/keyboard (all devices) dropdown menus.
 */
function initDropdowns() {
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

  const closeAllDropdowns = (exceptItem = null) => {
    dropdownItems.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        item.querySelector(".nav-link")?.setAttribute("aria-expanded", "false");
      }
    });
  };

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger) return;

    // Click toggle
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      closeAllDropdowns(item);
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    // Smooth hover support on desktop screens
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > 1024) {
        closeAllDropdowns(item);
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });

    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > 1024) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Close menus when clicking outside or pressing Escape
  document.addEventListener("click", () => closeAllDropdowns());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllDropdowns();
  });
}

/**
 * 3. Toggles the mobile navigation drawer.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-active");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/**
 * 4. Subtle parallax motion on the hero background image while scrolling.
 */
function initHeroParallax() {
  const heroImage = document.getElementById("heroImage");
  if (!heroImage) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  let ticking = false;

  const updateParallax = () => {
    const scrollY = window.scrollY;
    if (scrollY <= window.innerHeight) {
      const offset = scrollY * 0.22;
      heroImage.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );
}

/**
 * 5. Triggers smooth fade-up animations as sections enter the viewport.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * 6. Micro-animation on the cart icon for immediate tactile feedback.
 */
function initCartFeedback() {
  const cartBtn = document.getElementById("cartBtn");
  const cartBadge = document.getElementById("cartBadge");
  if (!cartBtn || !cartBadge) return;

  let itemCount = 0;

  cartBtn.addEventListener("click", () => {
    itemCount += 1;
    cartBadge.textContent = itemCount;

    cartBtn.classList.remove("is-bouncing");
    void cartBtn.offsetWidth; // Reflow to restart keyframe animation
    cartBtn.classList.add("is-bouncing");
  });
}