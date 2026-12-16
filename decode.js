/* Decode effect: scrambles [data-decode] text, then resolves it left to right.
   Progressive enhancement: the real text is in the HTML and stays readable
   without JS. Screen readers get the real text via a visually hidden copy.
   Skipped entirely under prefers-reduced-motion. */
(() => {
  "use strict";
  // Derive the decorative Base64 suffix from each ASCII path.
  for (const heading of document.querySelectorAll(".sec-head h2")) {
    const hash = document.createElement("span");
    hash.className = "hash";
    hash.setAttribute("aria-hidden", "true");
    hash.textContent = btoa(heading.textContent.slice(2));
    heading.after(hash);
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$@?+=<>/\\█▓▒░";
  const KEEP = /[\s.:~/_\-·]/; // punctuation stays put so the shape reads early
  const rand = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

  const prepare = (el) => {
    const text = el.textContent;
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    const vis = document.createElement("span");
    vis.setAttribute("aria-hidden", "true");
    vis.textContent = text;
    el.replaceChildren(sr, vis);
    return { text, vis };
  };

  const run = ({ text, vis }, delay) => {
    const frames = Math.min(42, 14 + text.length * 2);
    let f = -Math.round(delay / 16);
    const tick = () => {
      f++;
      if (f < 0) { vis.textContent = [...text].map((c) => (KEEP.test(c) ? c : rand())).join(""); }
      else {
        const solved = Math.floor((f / frames) * text.length * 1.3);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          out += i < solved || KEEP.test(c) ? c : rand();
        }
        vis.textContent = out;
        if (f >= frames) { vis.textContent = text; return; }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const els = [...document.querySelectorAll("[data-decode]")];
  const jobs = new Map(els.map((el) => [el, prepare(el)]));
  let order = 0;

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      run(jobs.get(e.target), 120 * order++);
    }
  }, { threshold: 0.5 });
  els.forEach((el) => io.observe(el));
})();
