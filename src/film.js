// The film behind the opening story. One interface, two sources:
//   desktop: film.mp4, loaded as a Blob and scrubbed with gated seeks
//   phones:  181 WebP frames drawn to a canvas (phone browsers seek video badly)
export const FRAMES = 361;
const FPS = 24;

export function createFilm({ video, canvas, lite, onProgress }) {
  return lite ? frameFilm(canvas, onProgress) : videoFilm(video, onProgress);
}

function videoFilm(video, onProgress) {
  let busy = false, pending = null, last = -1;
  const api = { ready: false, failed: false, draw };

  function draw(frame) {
    if (!api.ready) return;
    const t = Math.min(video.duration - 0.03, (Math.round(frame) + 0.5) / FPS); // middle of the frame, so rounding never lands on its neighbour
    if (Math.abs(t - last) < 0.01) return;
    if (busy) { pending = t; return; }
    busy = true;
    last = t;
    video.currentTime = t;
  }
  video.addEventListener("seeked", () => {
    busy = false;
    if (pending !== null) { const t = pending; pending = null; seek(t); }
  });
  function seek(t) {
    if (Math.abs(t - last) < 0.01) return;
    busy = true;
    last = t;
    video.currentTime = t;
  }

  api.load = async () => {
    try {
      const res = await fetch("/film.mp4");
      if (!res.ok || !res.body) throw new Error("film missing");
      const total = +res.headers.get("content-length") || 8.2e6;
      const reader = res.body.getReader();
      const parts = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        got += value.length;
        onProgress?.(Math.min(1, got / total));
      }
      video.src = URL.createObjectURL(new Blob(parts, { type: "video/mp4" }));
      await new Promise((ok, no) => {
        video.addEventListener("loadeddata", ok, { once: true });
        video.addEventListener("error", () => no(new Error("film could not be decoded")), { once: true });
        video.load();
      });
      api.ready = true;
    } catch (e) {
      api.failed = true;
      console.warn("Kaema film:", e.message);
    }
    onProgress?.(1);
  };
  return api;
}

function frameFilm(canvas, onProgress) {
  const COUNT = 181, FIRST = 36; // the loader waits for the first scene only; the rest arrives behind it
  const ctx = canvas.getContext("2d", { alpha: false });
  const imgs = new Array(COUNT);
  let shown = -1, want = 0;
  const api = { ready: false, failed: false, draw };

  function draw(frame) {
    want = Math.round(frame / 2);
    let i = want;
    while (i > 0 && !imgs[i]) i--; // nearest frame that has arrived
    if (!imgs[i] || i === shown) return;
    ctx.drawImage(imgs[i], 0, 0, canvas.width, canvas.height);
    shown = i;
  }
  const one = async (i) => {
    const im = new Image();
    im.src = `/frames/${String(i).padStart(3, "0")}.webp`;
    await im.decode();
    imgs[i] = im;
    if (i <= want) draw(want * 2);
  };
  const batch = async (from, to, tick) => {
    let next = from;
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (next < to) { const i = next++; await one(i).catch(() => {}); tick?.(); }
    }));
  };
  api.load = async () => {
    let n = 0;
    await batch(0, FIRST, () => onProgress?.(++n / FIRST));
    if (!imgs[0]) { api.failed = true; onProgress?.(1); return; }
    api.ready = true;
    draw(0);
    onProgress?.(1);
    batch(FIRST, COUNT);
  };
  return api;
}
