import { useEffect, useState } from "react";
import { initSite } from "./site.js";
import { LITE } from "./base.js";
import { Header, Footer, MailForm } from "./parts.jsx";
import { EMAIL, PHONE, PHONE_HREF, ADDRESS, STRIP, STEPS, PARTNERS, VALUES, MARKET } from "./content.js";

const PIECES = ["k", "a1", "e", "m", "a2", "dot", "bar", "australia"];
const portrait = innerWidth / innerHeight < 1.4;
const COLS = portrait ? 5 : 11, ROWS = portrait ? 9 : 6;

function Box() {
  return (
    <svg className="box" viewBox="0 0 44 26" aria-hidden="true">
      <path d="M2 2h40v22H2zM9 7v12M15 7v12M21 7v12M27 7v12M33 7v12" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

function Story() {
  return (
    <section id="story" aria-label="Kaema Australia">
      <span id="top" />
      <div className="stage">
        <div className="cam film-cam" aria-hidden="true">
          {LITE ? <canvas id="film-frames" width="1280" height="720" /> : <video id="film" muted playsInline preload="none" tabIndex={-1} />}
          <img className="film-hero" src={LITE ? "/img/hero-m.webp" : "/img/hero.webp"} alt="" fetchPriority="high" />
          <img className="film-port" src="/img/port.webp" alt="" />
        </div>
        <div className="stage__shade" aria-hidden="true" />

        <div className="wipe" aria-hidden="true" style={{ "--cols": COLS, "--rows": ROWS }}>
          {Array.from({ length: COLS * ROWS }, (_, i) => <i key={i} />)}
        </div>

        <div className="cam logo-cam" role="img" aria-label="Kaema Australia">
          <div className="hang">
            <svg className="cable" viewBox="0 0 60 1200" aria-hidden="true">
              <path d="M30 0V1128" stroke="#98a1ba" strokeWidth="2.4" />
              <path d="M21 1122h18v22H21z" fill="#ff6b35" />
              <path d="M30 1144v12c10 2 14 9 14 16 0 10-7 16-15 16-7 0-12-4-13-11" fill="none" stroke="#ff6b35" strokeWidth="5.5" strokeLinecap="round" />
            </svg>
            {PIECES.map((p) => <img key={p} data-piece={p} src={`/img/logo/${p}.png`} alt="" />)}
          </div>
        </div>

        <div className="loader" role="status" aria-label="Loading">
          <p className="loader__count"><span className="loader__n">0</span><small>%</small></p>
          <div className="loader__bar"><i /></div>
        </div>

        <div className="hero-copy">
          <h1>Your partners into the Australian market.</h1>
          <div className="hero-copy__side">
            <p>We help international food, drink and lifestyle brands land in Australia, and stay on the shelf.</p>
            <a className="btn btn--orange" href="#contact">Start your launch</a>
          </div>
        </div>
        <p className="cue" aria-hidden="true">Scroll to lower the load</p>

        <div className="band">
          <div className="band__track">
            <div className="panel panel--lead">
              <h2>We clear it, ship it, shelve it and sell it.</h2>
              <p>Kaema is the Sydney team behind international brands in Australia. One point of contact, from your warehouse to the checkout.</p>
            </div>
            <div className="panel panel--cards">
              <h2>One partner. Every step.</h2>
              <div className="cards">
                <article className="card card--light">
                  <h3>Before it ships</h3>
                  <p>Labels, permits and food standards checked up front, so nothing gets stuck at the border.</p>
                </article>
                <article className="card card--line">
                  <h3>On the water</h3>
                  <p>Freight, customs clearance and warehousing.</p>
                </article>
                <article className="card card--orange">
                  <h3>On the shelf</h3>
                  <p>Retailers, grocers and hospitality buyers we already work with.</p>
                </article>
              </div>
            </div>
            <div className="panel panel--counts">
              <h2>Built by people who have done this before.</h2>
              <dl>
                <div><dt>partner brands</dt><dd data-band-count="10">10</dd></div>
                <div><dt>years of combined experience</dt><dd><span data-band-count="20">20</span>+</dd></div>
                <div><dt>founded in Sydney</dt><dd data-band-count="2022" data-from="1990">2022</dd></div>
              </dl>
            </div>
            <div className="panel panel--ask">
              <h2>Got a brand to land?</h2>
              <a className="btn btn--orange" href="#contact">Talk to our team</a>
            </div>
          </div>
          <div className="strip" aria-hidden="true">
            <div className="strip__row">
              {[0, 1, 2].flatMap((n) => STRIP.map((s, i) => (
                <span key={`${n}${s}`} className={i % 2 ? "is-outline" : ""}>{s}<Box /></span>
              )))}
            </div>
          </div>
        </div>

        <p className="word word--l">Packed at origin.</p>
        <p className="word word--r">Opened in Australia.</p>

        <div className="port-copy">
          <h2>Landed in Australia.</h2>
          <p>Past the border, off the wharf and on its way to the shops your customers already use.</p>
          <a className="btn btn--orange" href="#services">See how we do it</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services__head">
        <h2 id="services-title" data-reveal>Five loads. One team carries them all.</h2>
        <p data-reveal="0.1">You hand over the product. We hand back an Australian launch. Open a container to see what is inside.</p>
      </div>
      <ol className="stack">
        {STEPS.map((s, i) => (
          <li key={s.name} className={`load load--${s.tone}${open === i ? " is-open" : ""}`} data-drop>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`load-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="load__name">{s.name}</span>
                <span className="load__line">{s.line}</span>
                <span className="load__bars" aria-hidden="true"><i /><i /></span>
              </button>
            </h3>
            <div className="load__body" id={`load-${i}`} inert={open !== i}>
              <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      <a className="link link--after" href="/our-success-model/">See our full success model</a>
    </section>
  );
}

function Shelf() {
  return (
    <section id="partners" className="shelf" aria-labelledby="partners-title">
      <div className="shelf__bg" aria-hidden="true">
        <img className="shelf__dark" src="/img/aisle.webp" alt="" loading="lazy" />
        <img className="shelf__lit" src="/img/aisle.webp" alt="" loading="lazy" />
      </div>
      <div className="shelf__open">
        <h2 id="partners-title">Already on the shelf.</h2>
        <p>Ten partner brands, from Ceylon tea to sturgeon caviar, reach Australian customers through Kaema.</p>
        <a className="btn btn--white" href="/brand-partners/">Meet our brand partners</a>
      </div>
      <ul className="names">
        {PARTNERS.map((p) => (
          <li key={p.name} data-reveal><span>{p.name}</span><small>{p.line}</small></li>
        ))}
      </ul>
    </section>
  );
}

function Market() {
  return (
    <section id="market" className="market" aria-labelledby="market-title">
      <div className="market__view">
        <img className="market__bg" src="/img/port-above.webp" alt="" loading="lazy" />
        <div className="market__copy">
          <h2 id="market-title">A market worth the trip.</h2>
          <dl>
            {MARKET.map((m) => (
              <div key={m.label}><dt>{m.label}</dt><dd>{m.pre}<span data-count={m.n}>{m.n}</span>{m.post}</dd></div>
            ))}
          </dl>
          <p className="footnote">Approximate figures, Australian Bureau of Statistics, 2024.</p>
        </div>
        <img className="plane plane--shadow" src="/img/plane.webp" alt="" aria-hidden="true" loading="lazy" />
        <img className="plane" src="/img/plane.webp" alt="" aria-hidden="true" loading="lazy" />
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="values" aria-labelledby="values-title">
      <figure data-reveal><img src="/img/origin.webp" alt="Timber export crates beside misty tea hills at sunrise" loading="lazy" /></figure>
      <div className="values__text">
        <h2 id="values-title" data-reveal>Good trade is good at both ends.</h2>
        <dl>
          {VALUES.map((v) => (
            <div key={v.title} data-reveal><dt>{v.title}</dt><dd>{v.body}</dd></div>
          ))}
        </dl>
        <a className="link link--after" href="/about/">More about Kaema</a>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="audience" aria-label="Who we work with">
      <div className="audience__brands">
        <h2 data-reveal>You have a proven product. We have the team on the ground.</h2>
        <p data-reveal="0.08">For export managers and brand owners who want one accountable partner in Australia, not six vendors.</p>
        <a className="btn btn--white" href="#contact" data-reveal="0.14">Plan my launch</a>
      </div>
      <div className="audience__shops">
        <h3 data-reveal>Run a shop, cafe or restaurant?</h3>
        <p data-reveal="0.08">Order from our partner range with local supply and local support.</p>
        <a className="link" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Stocking enquiry")}`} data-reveal="0.14">Stock our brands</a>
      </div>
    </section>
  );
}

const ENQUIRY_FIELDS = [["name", "Name"], ["company", "Company"], ["country", "Country"], ["category", "Category"], ["email", "Email"]];

function Enquiry() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__copy">
        <h2 id="contact-title" data-reveal>Ready to land in Australia?</h2>
        <p data-reveal="0.08">Tell us about your brand and we will come back with an honest view of your path to market.</p>
        <ul data-reveal="0.14">
          <li><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><span>Phone</span><a href={PHONE_HREF}>{PHONE}</a></li>
          <li><span>Office</span>{ADDRESS.join(", ")}</li>
        </ul>
      </div>
      <MailForm fields={ENQUIRY_FIELDS} subject={(f) => `Market entry enquiry: ${f.get("company") || f.get("name")}`}>
          <div className="form__row">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Company<input name="company" required autoComplete="organization" /></label>
          </div>
          <div className="form__row">
            <label>Country<input name="country" required autoComplete="country-name" placeholder="Where your brand is based" /></label>
            <label>Category
              <select name="category" defaultValue="Food and drink">
                <option>Food and drink</option><option>Tea and coffee</option><option>Seafood and meat</option>
                <option>Health and personal care</option><option>Home and lifestyle</option><option>Something else</option>
              </select>
            </label>
          </div>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>About your brand<textarea name="message" rows="4" placeholder="What you make, where you sell today, and your timing for Australia." /></label>
          <button className="btn btn--orange" type="submit">Send enquiry</button>
      </MailForm>
    </section>
  );
}

export default function App() {
  useEffect(() => initSite(), []);
  return (
    <>
      <Header page="home" />
      <main>
        <Story />
        <Services />
        <Shelf />
        <Market />
        <Values />
        <Audience />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
