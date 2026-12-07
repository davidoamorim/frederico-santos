/* ============================================================
   PAGE TRANSITIONS — a calm fade. Loaded in <head> on every page (not deferred).
   Leaving: the page content fades out (the header stays on Editorial/project pages).
   Arriving: the new content fades in, rising 12px.
   ============================================================ */
(function () {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const html = document.documentElement;

  let arrival = null;
  try { arrival = JSON.parse(sessionStorage.getItem("pt:arrive")); sessionStorage.removeItem("pt:arrive"); } catch (e) {}
  const arrived = !!arrival && !reduced && Date.now() - arrival.t < 8000;

  const style = document.createElement("style");
  style.textContent = `
    /* "content" = every top-level element except the header */
    html.pt-hide body > :not(.header) { opacity: 0; }
    html.pt-hide-all body > * { opacity: 0; }
    html.pt-leaving body > :not(.header),
    html.pt-leaving-all body > * { opacity: 0; transition: opacity .3s ease; }
    html.pt-entering body > :not(.header) { animation: pt-rise .55s cubic-bezier(.22, .61, .36, 1) both; }
    html.pt-entering body > .bar, html.pt-entering body > .bg { animation-name: pt-fade; }  /* positioned with transforms */
    @keyframes pt-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
    @keyframes pt-fade { from { opacity: 0; } to { opacity: 1; } }
  `;
  document.head.appendChild(style);

  // before first paint: hide what will fade in
  if (arrived) html.classList.add(arrival.fromHome ? "pt-hide-all" : "pt-hide");

  const isHome = () => !!document.getElementById("bg");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // two animation frames, with a timeout fallback (frames pause in background tabs — never leave a page hidden)
  const frame = () => new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(r)); setTimeout(r, 120); });

  /* ---------- leaving ---------- */
  let leaving = false;
  async function go(url) {
    if (leaving) return;
    if (reduced) { location.href = url; return; }
    leaving = true;
    try { sessionStorage.setItem("pt:arrive", JSON.stringify({ t: Date.now(), fromHome: isHome() })); } catch (e) {}
    html.classList.add(isHome() ? "pt-leaving-all" : "pt-leaving");
    await wait(300);
    location.href = url;
  }

  /* ---------- arriving ---------- */
  async function enter() {
    if (!arrived) return;
    await frame();
    html.classList.remove("pt-hide", "pt-hide-all");
    html.classList.add("pt-entering");
    await wait(600);
    html.classList.remove("pt-entering");
  }

  /* ---------- internal links ---------- */
  function internal(a) {
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return false;
    const raw = a.getAttribute("href") || "";
    if (!raw || raw.startsWith("#") || /^(mailto|tel|javascript):/i.test(raw)) return false;
    const u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.host !== location.host) return false;
    if (u.pathname === location.pathname && u.search === location.search) return false;   // same page, hash only
    return /\.html$/.test(u.pathname) || u.pathname.endsWith("/");
  }
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!internal(a)) return;
    e.preventDefault();
    go(a.href);
  });

  // back/forward cache: restore a page we faded out
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    leaving = false;
    html.classList.remove("pt-leaving", "pt-leaving-all", "pt-hide", "pt-hide-all");
  });

  window.PT = { go, arrived };
  document.addEventListener("DOMContentLoaded", enter);
})();
