// The opening story. Everything on the stage is a pure function of scroll:
// u = how many hundredths of a screen the visitor has scrolled into #story.
import gsap from "gsap";
import { createFilm } from "./film.js";

export const STORY_LENGTH = 1010; // keep in step with --story in style.css

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (u, a, b) => clamp((u - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const easeIn = (t) => t * t;
const mix = (a, b, t) => a + (b - a) * t;

// scroll position -> film frame
const FRAME_KEYS = [[0, 0], [55, 0], [165, 64], [195, 74], [470, 79], [615, 170], [715, 232], [835, 352], [870, 360]];
function frameAt(u) {
  for (let i = 1; i < FRAME_KEYS.length; i++) {
    const [u0, f0] = FRAME_KEYS[i - 1], [u1, f1] = FRAME_KEYS[i];
    if (u <= u1) return mix(f0, f1, span(u, u0, u1));
  }
  return 360;
}

// points in film pixels (1920 x 1080)
const CONTAINER = { x: 803, y: 521 };
const PORT = { x: 0.5023 * 1920, y: 0.511 * 1080, w: 0.436 * 1920, h: 0.608 * 1080 };

// where each logo piece goes when the logo separates (film pixels). The "e" never moves.
const PIECES = { k: [-250, -70], a1: [-130, -150], m: [130, -150], a2: [250, -70], dot: [330, -10], bar: [-230, 110], australia: [260, 110] };

export function initStory({ lenis, lite, reduced }) {
  const $ = (s) => document.querySelector(s);
  const story = $("#story"), stage = $(".stage");
  const filmCam = $(".film-cam"), logoCam = $(".logo-cam"), hero = $(".film-hero"), port = $(".film-port");
  const band = $(".band"), track = $(".band__track"), strip = $(".strip__row");
  const heroCopy = $(".hero-copy"), wordL = $(".word--l"), wordR = $(".word--r"), portCopy = $(".port-copy"), cue = $(".cue");
  const pieces = Object.entries(PIECES).map(([n, v]) => [$(`[data-piece="${n}"]`), v]);
  const counts = [...document.querySelectorAll("[data-band-count]")];
  const film = createFilm({ video: $("#film"), canvas: $("#film-frames"), lite, onProgress: (p) => { real = p; } });
  let real = 0, W = 1, H = 1, portrait = false, cams = [], trackRun = 0, groundAt = 0.56, opened = false, lastU = -1;

  // ---- camera: film scale k, and which film point sits at which screen point ----
  function measure() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    portrait = W / H < 1.4; // phones, tablets and squarish windows; keep in step with the 7/5 media query
    const cover = Math.max(W / 1920, H / 1080);
    const at = (k, fx, fy, sx, sy) => ({ k, x: sx * W - fx * k, y: sy * H - fy * k });
    const full = portrait ? at((W * 1.14) / 1920, 905, 700, 0.5, 0.55) : at(cover, 960, 540, 0.5, 0.5);
    const drop = portrait ? at((W * 1.72) / 1920, 815, 640, 0.5, 0.57) : full; // phones stay close while the container comes down
    const heroCam = portrait ? at((W * 0.96) / 877, CONTAINER.x, CONTAINER.y, 0.5, 0.36) : at(cover * 1.6, CONTAINER.x, CONTAINER.y, 0.5, 0.45);
    const ground = (groundAt = portrait ? 0.36 : 0.56);
    const bandCam = portrait ? at((W * 1.14) / 1920, 905, 893, 0.5, ground) : at(cover, 960, 893, 0.5, ground);
    const doors = portrait ? at(Math.max(W / 1920, Math.min((W * 0.98) / 1010, (H * 0.56) / 760)), 960, 560, 0.5, 0.5) : full;
    const inside = at(cover, 960, 540, 0.5, 0.5);
    stage.style.setProperty("--band-top", `${ground * 100}%`);
    cams = [[0, heroCam], [62, drop], [130, drop], [190, bandCam], [470, bandCam], [540, full], [625, doors], [718, doors], [portrait ? 766 : 790, inside], [2000, inside]];
    trackRun = Math.max(0, track.scrollWidth - W);
    lastU = -1;
  }
  function camAt(u) {
    for (let i = 1; i < cams.length; i++) {
      const [u0, a] = cams[i - 1], [u1, b] = cams[i];
      if (u <= u1) {
        const t = smooth(span(u, u0, u1));
        const k = a.k * Math.pow(b.k / a.k, t);
        const s = a.k === b.k ? t : (k - a.k) / (b.k - a.k); // keeps the zoom centred on one point
        return { k, x: mix(a.x, b.x, s), y: mix(a.y, b.y, s) };
      }
    }
    return cams[cams.length - 1][1];
  }
  const show = (el, o, transform = "") => {
    el.style.opacity = o.toFixed(3);
    el.style.visibility = o < 0.004 ? "hidden" : "visible";
    el.style.transform = transform;
  };

  // ---- the whole stage for one scroll position ----
  function render(u, force) {
    if (!force && Math.abs(u - lastU) < 0.01) return;
    lastU = u;
    const c = camAt(u), f = frameAt(u);
    const tf = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) scale(${c.k.toFixed(5)})`;
    filmCam.style.transform = tf;
    logoCam.style.transform = tf;
    film.draw(f);

    // portrait screens: the sky and the asphalt carry on past the film's edges
    const groundY = c.y + mix(893, 776, span(f, 78, 160)) * c.k;
    stage.style.setProperty("--ground", `${groundY.toFixed(1)}px`);

    stage.style.setProperty("--fade", (1 - span(u, 746, 766)).toFixed(3)); // portrait: the soft film edges firm up as we go in

    stage.style.setProperty("--dark", span(u, 716, 742).toFixed(3));

    // logo pieces lift away, the "e" stays with the container
    const t = film.failed ? 0 : span(u, 4, 48), e = smooth(t);
    for (const [el, [dx, dy]] of pieces) {
      el.style.transform = `translate3d(${dx * e}px, ${dy * e}px, 0)`;
      el.style.opacity = 1 - easeIn(t);
    }
    const onFilm = u > 53 && film.ready;
    logoCam.style.visibility = onFilm ? "hidden" : "visible";
    logoCam.style.opacity = film.failed ? 1 - span(u, 700, 740) : 1; // without the film the painted logo simply stays whole
    hero.style.opacity = onFilm ? 0 : 1;

    if (opened) {
      show(heroCopy, 1 - span(u, 2, 26), `translate3d(0, ${-span(u, 2, 26) * 40}px, 0)`);
      show(cue, 1 - span(u, 1, 12));
    }

    // the band: rises under the truck, runs sideways, drops away
    const up = smooth(span(u, 158, 200)), away = smooth(span(u, 468, 520));
    band.style.visibility = u > 156 && u < 522 ? "visible" : "hidden";
    const rest = H * groundAt, top = Math.min(mix(H * 1.01, rest, up) + away * (H * 1.01 - rest), c.y + 1078 * c.k); // never lets a gap open under the film
    band.style.transform = `translate3d(0, ${(top - rest).toFixed(1)}px, 0)`;
    const run = span(u, 212, 442);
    track.style.transform = `translate3d(${(-trackRun * run).toFixed(1)}px, 0, 0)`;
    strip.style.transform = `translate3d(${(-W * 0.35 * run - W * 0.1 * (1 - up)).toFixed(1)}px, 0, 0)`;
    const n = smooth(span(u, 312, 385));
    for (const el of counts) {
      const v = String(Math.round(mix(+el.dataset.from || 0, +el.dataset.bandCount, n)));
      if (el.textContent !== v) el.textContent = v;
    }

    // either side of the doors
    const out = film.failed ? 1 : span(u, 735, 775), l = smooth(span(u, 592, 628)), r = smooth(span(u, 668, 706)), far = portrait ? 0 : W * 0.2;
    show(wordL, l * (1 - out), `translate3d(${-60 * (1 - l) - far * easeIn(out)}px, 0, 0)`);
    show(wordR, r * (1 - out), `translate3d(${60 * (1 - r) + far * easeIn(out)}px, 0, 0)`);

    // out of the container and into the port
    const k = c.k, need = Math.max(W / (PORT.w * k), H / (PORT.h * k)) * 1.09;
    const z = Math.pow(Math.max(1, need), smooth(span(u, 846, 940)));
    port.style.opacity = film.ready ? span(u, 834, 846) : span(u, 700, 800);
    port.style.transform = `scale(${z.toFixed(4)})`;
    const p = smooth(span(u, 925, 965));
    show(portCopy, p, `translate3d(0, ${(1 - p) * 40}px, 0)`);
    stage.style.setProperty("--shade", (0.75 * p).toFixed(3));

    document.body.classList.toggle("past-logo", u > 40);
  }

  const U = () => clamp((window.scrollY - story.offsetTop) / (window.innerHeight / 100), 0, STORY_LENGTH);
  const tick = () => render(U());
  measure();
  render(U(), true);
  lenis.on("scroll", tick);
  const onResize = () => { measure(); render(U(), true); };
  addEventListener("resize", onResize);
  document.fonts?.ready.then(onResize);

  // ---- loader: the logo hangs on a cable, the count climbs, then blocks break away ----
  const cells = [...document.querySelectorAll(".wipe i")];
  const open = () => {
    opened = true;
    document.body.classList.add("is-open");
    lenis.start();
    render(U(), true);
  };
  async function intro() {
    const count = $(".loader__n"), bar = $(".loader__bar i"), hang = $(".hang"), cable = $(".cable");
    film.load();
    if (reduced) {
      $(".wipe").remove(); $(".loader").remove(); cable.remove();
      open();
      return;
    }
    lenis.stop();
    let seen = false; // coming back from another page: keep the loader short
    try { seen = !!sessionStorage.getItem("kaema-seen"); sessionStorage.setItem("kaema-seen", "1"); } catch { /* private mode */ }
    const t0 = performance.now(), MIN = seen ? 600 : 1700, MAX = 5200; // never hold a slow connection longer than this
    const swing = gsap.fromTo(hang, { rotation: -1.1 }, { rotation: 1.1, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.from(hang, { y: -520, duration: 1.1, ease: "power3.out" });
    await new Promise((done) => {
      const step = () => {
        const dt = performance.now() - t0;
        const p = dt > MAX ? 1 : Math.min(dt / MIN, Math.max(real, (dt / MAX) * 0.9), 1);
        count.textContent = Math.round(p * 100);
        bar.style.transform = `scaleX(${p})`;
        if (p >= 1) { gsap.ticker.remove(step); done(); }
      };
      gsap.ticker.add(step);
    });
    swing.kill();
    await gsap.to(hang, { rotation: 0, duration: 0.45, ease: "power2.out" });
    const cols = +getComputedStyle($(".wipe")).getPropertyValue("--cols");
    gsap.to(".loader", { autoAlpha: 0, duration: 0.3 });
    gsap.to(cable, { autoAlpha: 0, duration: 0.6, delay: 0.5 });
    await gsap.to(cells, {
      scaleY: 0, duration: 0.42, ease: "power3.inOut",
      delay: (i) => { const x = i % cols, y = Math.floor(i / cols); return x * 0.07 + ((x * 7 + y * 5) % 4) * 0.07; },
    });
    $(".wipe").remove();
    $(".loader").remove();
    gsap.from(".hero-copy > *", { y: 34, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.09 });
    open();
  }
  intro();

  const api = { film, render, U, get opened() { return opened; } };
  if (import.meta.env.DEV) window.__story = api;
  return () => { removeEventListener("resize", onResize); };
}
