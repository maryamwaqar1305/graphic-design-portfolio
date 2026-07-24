/* ============================================================
   MARYAM — Portfolio scripts (vanilla JS)
   Loader · custom cursor · mobile nav · scroll reveals ·
   parallax · line-splitting · nav hide-on-scroll
============================================================ */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ---------------------------------------------------------
     1. LOADER — animated count + reveal
  --------------------------------------------------------- */
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loaderBar");
  const count = document.getElementById("loaderCount");

  function runLoader() {
    let p = 0;
    const total = prefersReduced ? 1 : 1100;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / total, 1);
      p = Math.floor(t * 100);
      if (count) count.textContent = String(p).padStart(2, "0");
      if (bar) bar.style.width = p + "%";
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        if(loader){
    loader.classList.add("done");
    setTimeout(() => (loader.style.display = "none"), 900);
}
        document.body.classList.add("loaded");
        setTimeout(() => (loader.style.display = "none"), 900);
        startHero();
      }
    }
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------
     2. HERO entrance
  --------------------------------------------------------- */
  function startHero() {
    const hero = document.getElementById("hero");
    if (hero) requestAnimationFrame(() => hero.classList.add("in"));
    revealNow(); // trigger any in-view reveals immediately
  }

  /* ---------------------------------------------------------
     3. CUSTOM CURSOR (desktop only)
  --------------------------------------------------------- */
  if (isFinePointer) {
    const cursor = document.getElementById("cursor");
    const dot = document.getElementById("cursorDot");
    const label = document.createElement("span");
    label.className = "cursor__label";
    cursor.appendChild(label);

    let cx = 0, cy = 0, dx = 0, dy = 0;
    window.addEventListener("mousemove", (e) => {
      dx = e.clientX; dy = e.clientY;
      dot.style.transform = `translate(${dx}px,${dy}px) translate(-50%,-50%)`;
    });
    (function follow() {
      cx += (dx - cx) * 0.18;
      cy += (dy - cy) * 0.18;
      cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(follow);
    })();

    // Interactive targets
    document.querySelectorAll("[data-cursor]").forEach((el) => {
      const type = el.getAttribute("data-cursor");
      el.addEventListener("mouseenter", () => {
        cursor.classList.add(type === "view" ? "is-view" : "is-hover");
        label.textContent = type === "view" ? "View" : "";
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-view", "is-hover");
        label.textContent = "";
      });
    });
  }

  /* ---------------------------------------------------------
     4. MOBILE NAV
  --------------------------------------------------------- */
  /* ---------------------------------------------------------
   4. MOBILE NAV
--------------------------------------------------------- */

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {

    function toggleMenu(open) {

        const isOpen = open ?? !document.body.classList.contains("menu-open");

        document.body.classList.toggle("menu-open", isOpen);

        burger.setAttribute("aria-expanded", String(isOpen));

        menu.setAttribute("aria-hidden", String(!isOpen));

    }

    burger.addEventListener("click", () => toggleMenu());

    menu.querySelectorAll("a").forEach((a) => {

        a.addEventListener("click", () => toggleMenu(false));

    });

}

  /* ---------------------------------------------------------
     5. NAV hide on scroll down / show on scroll up
  --------------------------------------------------------- */
  const nav = document.getElementById("nav");

if (nav) {

    let lastY = 0;

    window.addEventListener("scroll", () => {

        const y = window.scrollY;

        if (y > lastY && y > 400 && !document.body.classList.contains("menu-open")) {

            nav.classList.add("hide");

        } else {

            nav.classList.remove("hide");

        }

        lastY = y;

    }, { passive: true });

}

  /* ---------------------------------------------------------
     6. LINE SPLITTING for headline reveals
  --------------------------------------------------------- */
  document.querySelectorAll(".reveal-lines").forEach((el) => {
    // wrap each <br>-delimited line's text nodes into .rl spans
    const html = el.innerHTML;
    const parts = html.split(/<br\s*\/?>/i);
    el.innerHTML = parts
      .map((p) => `<span class="rl-line"><span class="rl">${p}</span></span>`)
      .join("<br/>");
  });

  /* ---------------------------------------------------------
     7. SCROLL REVEALS via IntersectionObserver
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-lines");
  let io;
  function setupObserver() {
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
      return;
    }
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.getAttribute("data-delay") || "0", 10) * 40;
            setTimeout(() => el.classList.add("in"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }
  function revealNow() {
    // Immediately reveal anything already in viewport (e.g., hero copy)
    revealEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) el.classList.add("in");
    });
  }
  setupObserver();

  /* ---------------------------------------------------------
     8. PARALLAX (scroll-linked, rAF-throttled)
  --------------------------------------------------------- */
  const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
  let ticking = false;
  function parallax() {
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.getAttribute("data-parallax")) || 0.1;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
    ticking = false;
  }
  if (!prefersReduced && parallaxEls.length) {
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
    parallax();
  }

  /* ---------------------------------------------------------
     9. BACK TO TOP
  --------------------------------------------------------- */
  const toTop = document.getElementById("toTop");
  if (toTop) {
    toTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" })
    );
  }

  /* ---------------------------------------------------------
     10. Photography strip — drag to scroll (desktop)
  --------------------------------------------------------- */
  const strip = document.getElementById("photoStrip");
  if (strip && isFinePointer) {
    let down = false, startX = 0, scrollLeft = 0;
    strip.addEventListener("mousedown", (e) => {
      down = true; startX = e.pageX; scrollLeft = strip.scrollLeft;
    });
    ["mouseup", "mouseleave"].forEach((ev) =>
      strip.addEventListener(ev, () => (down = false))
    );
    strip.addEventListener("mousemove", (e) => {
      if (!down) return;
      e.preventDefault();
      strip.scrollLeft = scrollLeft - (e.pageX - startX) * 1.4;
    });
  }

  /* ---------------------------------------------------------
     Kick off
  --------------------------------------------------------- */
  if (document.readyState === "complete") runLoader();
  else window.addEventListener("load", runLoader);

  // Safety: if load event is slow, don't trap the user
  setTimeout(() => {
    if (!document.body.classList.contains("loaded")) runLoader();
  }, 3500);
})();
/* ---------- Static posts lightbox (mobile) ---------- */
(function(){
  var lb    = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightboxImg");
  var close = document.getElementById("lightboxClose");
  if(!lb || !lbImg) return;

  // Only wire up on smaller screens
  var isMobile = window.matchMedia("(max-width:759px)").matches;
  if(!isMobile) return;

  document.querySelectorAll(".static__item img").forEach(function(img){
    img.parentElement.addEventListener("click", function(){
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      lb.classList.add("open");
      lb.setAttribute("aria-hidden","false");
      document.body.style.overflow = "hidden";   // stop background scroll
    });
  });

  function hide(){
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }
  close.addEventListener("click", hide);
  lb.addEventListener("click", function(e){ if(e.target === lb) hide(); }); // tap backdrop
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") hide(); });
})();
/* ============================
   Portfolio Filter
============================ */

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if(filter === "all"){

                item.style.display = "block";

            }

            else if(item.classList.contains(filter)){

                item.style.display = "block";

            }

            else{

                item.style.display = "none";

            }

        });

    });

});



/* ============================
   Portfolio Lightbox
============================ */

const lightbox = document.getElementById("portfolioLightbox");
const lightboxImg = document.getElementById("lightboxImage");
const closeBtn = document.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-item img").forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImg.src=img.src;

    });

});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});
