// Smooth scroll, the opening story, and the motion in the sections below it.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initStory } from "./story.js";
import { LITE, REDUCED, startScroll, reveals } from "./base.js";

export function initSite() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  const { lenis, stop } = startScroll();

  const stopStory = initStory({ lenis, lite: LITE, reduced: REDUCED });

  // links glide to their section (a long way past the story, so keep it brisk)
  const onLink = (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    const el = a && document.querySelector(a.getAttribute("href"));
    if (!el) return;
    e.preventDefault();
    const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 4;
    lenis.scrollTo(el, far ? { immediate: true } : { duration: 1.2 });
    if (far && !REDUCED) gsap.fromTo("main", { opacity: 0 }, { opacity: 1, duration: 0.6, clearProps: "opacity" });
  };
  document.addEventListener("click", onLink);

  const ctx = gsap.context(() => {
    ScrollTrigger.create({ trigger: "#services", start: "top 80px", end: "max", toggleClass: { targets: "body", className: "past-story" } });

    reveals();
    if (!REDUCED) {
      gsap.fromTo(".values figure img", { yPercent: -9 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".values figure", start: "top bottom", end: "bottom top", scrub: true } });
      // the plane crosses the port from bottom to top
      gsap.fromTo(".plane", { yPercent: 0 }, {
        y: () => -(innerHeight + document.querySelector(".plane").offsetHeight * 1.35), ease: "none",
        scrollTrigger: { trigger: ".market", start: "top 35%", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      });
      gsap.fromTo(".market__bg", { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".market", start: "top bottom", end: "bottom bottom", scrub: true } });
    }

    // shop lights come on, bay by bay
    const lit = document.querySelector(".shelf__lit");
    ScrollTrigger.create({
      trigger: ".shelf", start: "top 45%", end: "top -55%",
      onUpdate: ({ progress: p }) => [0, 1, 2].forEach((i) => lit.style.setProperty(`--l${i}`, `${gsap.utils.clamp(0, 1, p * 1.9 - i * 0.42) * 95}%`)),
    });

    document.querySelectorAll("[data-count]").forEach((el) => {
      const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length, o = { v: 0 };
      if (REDUCED) return;
      el.textContent = (0).toFixed(dec);
      gsap.to(o, { v: end, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true }, onUpdate: () => { el.textContent = o.v.toFixed(dec); } });
    });
  });

  const refresh = () => ScrollTrigger.refresh();
  addEventListener("load", refresh);
  // opening a container changes the page height below it
  const ro = new ResizeObserver(debounce(refresh, 250));
  ro.observe(document.querySelector(".stack"));

  return () => {
    stopStory();
    ro.disconnect();
    removeEventListener("load", refresh);
    document.removeEventListener("click", onLink);
    ctx.revert();
    stop();
  };
}

function debounce(fn, ms) {
  let t;
  return () => { clearTimeout(t); t = setTimeout(fn, ms); };
}
