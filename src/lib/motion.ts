/**
 * Subtle page motion:
 *  - `.motion-card` elements rise into view (staggered per group) when scrolled to,
 *    and tilt gently toward the pointer with a soft highlight on hover.
 *  - `[data-depth]` elements inside `[data-parallax]` drift with the pointer.
 * Disabled entirely for prefers-reduced-motion; tilt/parallax only on fine pointers.
 */
export function initMotion() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce) return;
  document.documentElement.classList.add("motion-on");

  // Reveal on scroll, staggered by position among sibling cards.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  const watch = () =>
    document.querySelectorAll<HTMLElement>(".motion-card:not([data-motion])").forEach((el) => {
      el.dataset.motion = "1";
      const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("motion-card")) : [];
      el.style.setProperty("--i", String(Math.max(0, sibs.indexOf(el))));
      io.observe(el);
    });
  watch();
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });

  if (!fine) return;

  // Hover tilt + highlight.
  let raf = 0;
  document.addEventListener("pointermove", (ev) => {
    const card = (ev.target as Element | null)?.closest?.<HTMLElement>(".motion-card");
    if (!card) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      card.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.classList.add("is-hover");
    });
  });
  document.addEventListener(
    "pointerout",
    (ev) => {
      const card = (ev.target as Element | null)?.closest?.<HTMLElement>(".motion-card");
      if (!card || card.contains(ev.relatedTarget as Node | null)) return;
      card.classList.remove("is-hover");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    },
    true,
  );

  // Pointer parallax for decorative layers.
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((zone) => {
    zone.addEventListener("pointermove", (ev) => {
      const r = zone.getBoundingClientRect();
      zone.style.setProperty("--px", String((ev.clientX - r.left) / r.width - 0.5));
      zone.style.setProperty("--py", String((ev.clientY - r.top) / r.height - 0.5));
    });
    zone.addEventListener("pointerleave", () => {
      zone.style.setProperty("--px", "0");
      zone.style.setProperty("--py", "0");
    });
  });
}
