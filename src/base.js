// Shared by every page: smooth scroll and the simple reveals.
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const LITE = matchMedia("(max-width: 768px), (hover: none)").matches; // phones and tablets: frames instead of video
export const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

export function startScroll() {
  const lenis = new Lenis({ lerp: REDUCED ? 1 : 0.1, smoothWheel: !REDUCED });
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  // the phone menu holds the page still while it is open
  const onMenu = (e) => (e.detail ? lenis.stop() : lenis.start());
  addEventListener("kaema-menu", onMenu);
  if (import.meta.env.DEV) { window.__lenis = lenis; window.__ST = ScrollTrigger; }
  return { lenis, stop() { removeEventListener("kaema-menu", onMenu); gsap.ticker.remove(raf); lenis.destroy(); } };
}

// call inside a gsap.context
export function reveals() {
  if (REDUCED) return;
  gsap.utils.toArray("[data-reveal]").forEach((el) => gsap.from(el, {
    opacity: 0, y: 44, duration: 1, ease: "power3.out", delay: parseFloat(el.dataset.reveal) || 0,
    scrollTrigger: { trigger: el, start: "top 90%", once: true },
  }));
  // lands like the container did
  gsap.utils.toArray("[data-drop]").forEach((el) => gsap.from(el, {
    y: -90, opacity: 0, duration: 0.75, ease: "bounce.out", delay: parseFloat(el.dataset.drop) || 0,
    scrollTrigger: { trigger: el.closest("[data-drop-group]") || el, start: "top 92%", once: true },
  }));
}
