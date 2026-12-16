// The inner pages. Each folder's index.html says which one to show (data-page on the body).
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REDUCED, startScroll, reveals } from "./base.js";
import { Header, Footer, MailForm } from "./parts.jsx";
import { EMAIL, PHONE, PHONE_HREF, ADDRESS, MAP_HREF } from "./content.js";
import { ABOUT_VALUES, MODEL, BRANDS, LEGAL_DATE, PRIVACY, TERMS } from "./pages-content.js";
import "./style.css";
import "./pages.css";

const Container = ({ orange, ...props }) => <img src={`/img/container${orange ? "-orange" : ""}.webp`} width="1100" height="376" alt="" {...props} />;

/* ---------- about ---------- */
function About() {
  return (
    <>
      <section className="a-hero">
        <img className="a-hero__img" src="/img/about.webp" alt="" fetchPriority="high" data-drift />
        <div className="a-hero__copy">
          <h1>We make the complex simple.</h1>
          <p>Kaema Australia is a young and dynamic import and distribution company, dedicated to helping international brands succeed in the Australian market.</p>
        </div>
      </section>

      <section className="a-intro">
        <p className="a-intro__big" data-reveal>Founded in 2022, with over 20 years of joint experience across the team.</p>
        <div className="a-intro__text">
          <p data-reveal>We know the Australian consumer, the rules and the market trends, and we offer a range of tailored services to help your brand launch here and grow.</p>
          <p data-reveal>If you are thinking about launching in Australia, talk to us first. Our team supports you through the whole process, so every decision you make is a better informed one.</p>
        </div>
      </section>

      <section className="split" aria-labelledby="split-title">
        <div className="split__head">
          <h2 id="split-title" data-reveal>Where Australia shops.</h2>
          <p data-reveal="0.08">Most sales still happen in a store. That is why we build your place on the shelf first, and sell online beside it.</p>
        </div>
        <div className="split__row" data-drop-group aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => <Container key={i} orange={i > 7} data-drop={i * 0.07} />)}
        </div>
        <dl className="split__key">
          <div><dt>Bricks and mortar</dt><dd>80%</dd></div>
          <div><dt>Online sales</dt><dd>20%</dd></div>
        </dl>
      </section>

      <section className="aims" aria-label="Our vision and mission">
        <div className="aims__vision">
          <h2 data-reveal>Our vision</h2>
          <p className="aims__lead" data-reveal>To be the preferred partner for brand owners seeking to establish a successful presence in Australia.</p>
          <p data-reveal>We see a future where international brands enter this market with confidence, knowing our expertise, market insights and distribution are there for them. We want to keep adding to the growth and diversity of what Australians can buy.</p>
        </div>
        <div className="aims__mission">
          <h2 data-reveal>Our mission</h2>
          <p data-reveal>To provide end-to-end support, from regulatory compliance and logistics to marketing and brand positioning, so our clients can connect with Australian consumers.</p>
          <p data-reveal>We take pride in quality, sustainability and ethical business, and in partnerships that last.</p>
        </div>
      </section>

      <section className="a-values" aria-labelledby="a-values-title">
        <h2 id="a-values-title">What we stand by.</h2>
        <dl>
          {ABOUT_VALUES.map((v) => <div key={v.title} data-reveal><dt>{v.title}</dt><dd>{v.body}</dd></div>)}
        </dl>
      </section>

      <Next title="See how we bring a brand to market." href="/our-success-model/" label="View our success model" />
    </>
  );
}

/* ---------- our success model ---------- */
function Model() {
  return (
    <>
      <section className="m-hero">
        <h1>Our Success Model</h1>
        <p>Everything it takes to enter the Australian market, in four stages, with one team responsible for all of it.</p>
        <div className="m-hero__img"><img src="/img/yard.webp" alt="A crane lowers a blue shipping container onto a white truck at a port in the morning sun" fetchPriority="high" data-drift /></div>
      </section>

      <div className="stages">
        <div className="stages__yard" aria-hidden="true">
          <div className="pile">
            {MODEL.map((g, i) => (
              <div key={g.id} className="pile__box"><Container orange={i === 2} /><span>{g.name}</span></div>
            ))}
          </div>
        </div>
        <div className="stages__list">
          {MODEL.map((g) => (
            <section key={g.id} className="stagegroup" aria-labelledby={g.id}>
              <h2 id={g.id}>{g.name}</h2>
              <p className="stagegroup__line">{g.line}</p>
              <dl>
                {g.items.map((it) => <div key={it.title} data-reveal><dt>{it.title}</dt><dd>{it.body}</dd></div>)}
              </dl>
            </section>
          ))}
        </div>
      </div>

      <Next title="Is your brand ready for Australia?" href="/contact-us/" label="Talk to our team" />
    </>
  );
}

/* ---------- brand partners ---------- */
function Brand({ b }) {
  return (
    <article id={b.id} className="brand" data-reveal>
      <div className="brand__plate" style={{ background: b.plate }}>
        <img src={`/img/partners/${b.id}.webp`} alt={`${b.name} logo`} loading="lazy" />
      </div>
      <h2>{b.name}</h2>
      <p>{b.body}</p>
      <details>
        <summary>Read more<span className="sr"> about {b.name}</span></summary>
        {b.more.map((t) => <p key={t}>{t}</p>)}
      </details>
    </article>
  );
}

function Partners() {
  return (
    <>
      <section className="p-hero">
        <img className="p-hero__img" src="/img/aisle.webp" alt="" fetchPriority="high" data-drift />
        <div className="p-hero__copy">
          <h1>Brand Partners</h1>
          <p>Ten brands trust us with Australia. Choose one to read its story.</p>
          <ul>{BRANDS.map((b) => <li key={b.id}><a href={`#${b.id}`}>{b.name}</a></li>)}</ul>
        </div>
      </section>
      <div className="brands">
        {BRANDS.map((b) => <Brand key={b.id} b={b} />)}
        <section className="stockists" aria-label="For shops, cafes and restaurants" data-reveal>
          <h2>Want these on your shelves or your menu?</h2>
          <p>We supply shops, grocers, cafes and restaurants, with local stock and local support.</p>
          <div>
            <a className="btn btn--orange" href="/contact-us/?about=stock">Stock our brands</a>
            <a className="link" href="/contact-us/?about=launch">Add your brand to the list</a>
          </div>
        </section>
      </div>
    </>
  );
}

/* ---------- contact ---------- */
const TOPICS = { launch: "Launching a brand in Australia", stock: "Stocking your partner brands", other: "Something else" };
const CONTACT_FIELDS = [["name", "Name"], ["company", "Company"], ["email", "Email"], ["phone", "Phone"], ["prefer", "Prefers"]];

function Contact() {
  const about = new URLSearchParams(location.search).get("about");
  return (
    <>
      <section className="c-main">
        <div className="c-main__copy">
          <h1>Contact us</h1>
          <p>We love hearing from our customers. Call, write or fill in the form, and the right person on our team will get back to you.</p>
          <a className="c-big" href={PHONE_HREF}>{PHONE}</a>
          <a className="c-big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <address>{ADDRESS[0]}<br />{ADDRESS[1]}<a className="link" href={MAP_HREF} target="_blank" rel="noreferrer">Open in Google Maps</a></address>
        </div>
        <MailForm fields={CONTACT_FIELDS} subject={(f) => `${f.get("topic")}: ${f.get("company") || f.get("name")}`}>
          <label>What is it about?
            <select name="topic" defaultValue={TOPICS[about] || TOPICS.launch}>{Object.values(TOPICS).map((t) => <option key={t}>{t}</option>)}</select>
          </label>
          <div className="form__row">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Company (optional)<input name="company" autoComplete="organization" /></label>
          </div>
          <div className="form__row">
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
          </div>
          <fieldset>
            <legend>How should we reply?</legend>
            <label><input type="radio" name="prefer" value="Email" defaultChecked />Email</label>
            <label><input type="radio" name="prefer" value="Phone" />Phone</label>
          </fieldset>
          <label>Message<textarea name="message" rows="5" required /></label>
          <p className="form__note">This opens your email app with the message filled in. See our <a href="/privacy-policy/">privacy policy</a>.</p>
          <button className="btn btn--orange" type="submit">Send message</button>
        </MailForm>
      </section>
      <div className="c-arrive"><img src="/img/arrival.webp" alt="A cargo plane comes in to land over a harbour and container port at dusk" loading="lazy" data-drift /></div>
    </>
  );
}

/* ---------- privacy and terms ---------- */
const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-");

function Legal({ doc, contact }) {
  const parts = [...doc.parts, ["Contact us", null]];
  return (
    <article className="legal">
      <header>
        <h1>{doc.title}</h1>
        <p>{doc.intro}</p>
        <p className="legal__date">Last updated {LEGAL_DATE}</p>
      </header>
      <nav aria-label="On this page"><ul>{parts.map(([t]) => <li key={t}><a href={`#${slug(t)}`}>{t}</a></li>)}</ul></nav>
      <div className="legal__text">
        {parts.map(([t, body]) => (
          <section key={t} id={slug(t)}>
            <h2>{t}</h2>
            {body
              ? body.map((b, i) => (Array.isArray(b) ? <ul key={i}>{b.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{b}</p>))
              : <p>{contact}<br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href={PHONE_HREF}>{PHONE}</a><br />{ADDRESS.join(", ")}</p>}
          </section>
        ))}
      </div>
    </article>
  );
}

function Next({ title, href, label }) {
  return (
    <section className="next">
      <h2 data-reveal>{title}</h2>
      <a className="btn btn--white" href={href} data-reveal="0.08">{label}</a>
    </section>
  );
}

function NotFound() {
  return <section className="legal"><header><h1>This page has sailed.</h1><p>We could not find what you were looking for.</p><a className="btn btn--orange" href="/">Go to the home page</a></header></section>;
}

const VIEWS = {
  about: About, model: Model, partners: Partners, contact: Contact, missing: NotFound,
  privacy: () => <Legal doc={PRIVACY} contact="For privacy questions, contact Kaema Australia:" />,
  terms: () => <Legal doc={TERMS} contact="For questions about these terms, contact Kaema Australia:" />,
};

function initPage() {
  const { lenis, stop } = startScroll();
  const onScroll = () => document.body.classList.toggle("past-story", scrollY > 30); // solid header once the page moves
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const goTo = (hash, opts) => {
    const el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) lenis.scrollTo(el, { offset: -140, ...opts });
    return el;
  };
  const onLink = (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    const el = a && goTo(a.getAttribute("href"), { duration: 1.1 });
    if (!el) return;
    e.preventDefault();
    history.replaceState(null, "", a.getAttribute("href"));
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
  };
  document.addEventListener("click", onLink);

  const ctx = gsap.context(() => {
    reveals();
    const boxes = [...document.querySelectorAll(".pile__box")];
    document.querySelectorAll(".stagegroup").forEach((g, i) => {
      // stage i lands on the pile when its section arrives, and lifts off again on the way back up
      const moves = i > 0 && !REDUCED;
      if (moves) gsap.set(boxes[i], { y: -260, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: g, start: "top 62%", end: "bottom 62%",
        onToggle: ({ isActive }) => boxes[i].classList.toggle("is-on", isActive),
        onEnter: () => moves && gsap.to(boxes[i], { y: 0, autoAlpha: 1, duration: 0.8, ease: "bounce.out", overwrite: true }),
        onLeaveBack: () => moves && gsap.to(boxes[i], { y: -260, autoAlpha: 0, duration: 0.45, ease: "power2.in", overwrite: true }),
      });
    });
    if (!REDUCED) gsap.utils.toArray("[data-drift]").forEach((el) => gsap.fromTo(el, { yPercent: -5 }, {
      yPercent: 5, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    }));
  });
  const refresh = () => ScrollTrigger.refresh();
  addEventListener("load", refresh);
  document.fonts?.ready.then(() => { refresh(); goTo(location.hash, { immediate: true }); });
  document.addEventListener("toggle", refresh, true); // "Read more" changes the page height
  return () => {
    removeEventListener("scroll", onScroll);
    removeEventListener("load", refresh);
    document.removeEventListener("click", onLink);
    document.removeEventListener("toggle", refresh, true);
    ctx.revert();
    stop();
  };
}

function Page() {
  const id = document.body.dataset.page, View = VIEWS[id];
  useEffect(() => initPage(), []);
  return (
    <>
      <Header page={id} />
      <main id="top"><View /></main>
      <Footer />
      <div className="enter" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => <i key={i} style={{ "--d": `${(i % 8) * 45 + (((i % 8) * 7 + Math.floor(i / 8) * 5) % 4) * 50}ms` }} />)}
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Page />);
