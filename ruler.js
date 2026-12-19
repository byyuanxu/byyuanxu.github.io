// Let the browser handle anchors and history. Reserve separate landing positions
// for the last sections even when both fit on the screen at the same time.
(() => {
  const root = document.documentElement;
  const links = [...document.querySelectorAll(".ruler a")];
  const sections = links.map(link => document.querySelector(link.hash));
  let current = links[0];
  let thresholds = [];

  // A brief label on touch gives the same feedback as hovering, without
  // requiring a second tap or leaving a note over the page after the jump.
  let tapped;
  let timer;
  for (const link of links) {
    link.addEventListener("focus", () => link.classList.add("focused"));
    link.addEventListener("blur", () => link.classList.remove("focused"));
    link.addEventListener("pointerdown", event => {
      if (event.pointerType !== "touch") return;
      clearTimeout(timer);
      tapped?.classList.remove("tapped");
      tapped = link;
      link.classList.add("tapped");
      timer = setTimeout(() => link.classList.remove("tapped"), 950);
    });
  }

  function highlight() {
    const y = Math.max(0, window.scrollY);
    const active = links[thresholds.findLastIndex(start => y >= start)] || links[0];
    if (active === current) return;
    current.removeAttribute("aria-current");
    active.setAttribute("aria-current", "location");
    current = active;
  }

  function measure() {
    const max = Math.max(0, root.scrollHeight - root.clientHeight);
    const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const gap = Math.min(root.clientHeight * .2, max / sections.length);
    const tops = sections.map(section => section.getBoundingClientRect().top + window.scrollY);
    const stops = [];
    let limit = max;
    for (let i = sections.length - 1; i >= 0; --i) {
      const desired = tops[i] - pad;
      stops[i] = Math.max(0, Math.min(desired, limit));
      if (i && i < sections.length - 1) {
        sections[i].style.scrollMarginTop = Math.max(0, desired - stops[i]) + "px";
      }
      limit = stops[i] - gap;
    }
    thresholds = stops.map((stop, i) =>
      i ? stop - Math.min(root.clientHeight * .28, (stop - stops[i - 1]) * .4) : 0
    );
    highlight();
  }

  measure();
  window.addEventListener("scroll", highlight, { passive: true });
  window.addEventListener("resize", measure);
  new ResizeObserver(measure).observe(document.body);
})();
