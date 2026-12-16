// Tele Paddock system script: the mobile menu. Everything else works without it.
(() => {
  const top = document.querySelector(".top");
  const toggle = document.querySelector(".top__toggle");
  if (!top || !toggle) return;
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
})();
