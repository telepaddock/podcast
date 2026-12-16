// Tele Paddock system script: marks the page as scripted, reveals sections as they enter,
// and runs the mobile menu. Content is visible without this file; the fail-safe below shows it anyway.
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  const reveal = (el) => el.classList.add("is-in");
  const items = document.querySelectorAll("[data-reveal], .statement");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach(reveal);
  }

  // fail-safe: nothing stays hidden if the observer never fires
  setTimeout(() => items.forEach(reveal), 3000);

  const top = document.querySelector(".top");
  const toggle = document.querySelector(".top__toggle");
  if (top && toggle) {
    toggle.addEventListener("click", () => {
      const open = top.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    top.querySelectorAll(".top__nav a").forEach((a) =>
      a.addEventListener("click", () => {
        top.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }
})();
