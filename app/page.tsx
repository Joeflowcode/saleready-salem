"use client";

import { FormEvent, useState } from "react";

const PHONE_DISPLAY = "541-425-2008";
const PHONE_TEL = "tel:5414252008";
const EMAIL = "joeymcveigh150@gmail.com";

const trades = [
  "Flooring",
  "HVAC",
  "Fence",
  "Paint",
  "Landscape",
  "Windows",
  "Other",
] as const;

function HouseMark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 32 32"
      width="28"
      height="28"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="4" fill="currentColor" />
      <path
        d="M7 16.5 16 8.5l9 8"
        fill="none"
        stroke="#f4f1ea"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M10 15.8V24h12v-8.2"
        fill="none"
        stroke="#f4f1ea"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14.5 20h3v4h-3z" fill="#f4f1ea" />
    </svg>
  );
}

function SignupForm() {
  const [name, setName] = useState("");
  const [trade, setTrade] = useState("Flooring");
  const [contact, setContact] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      `Name: ${name.trim()}`,
      `Trade: ${trade}`,
      `Email or phone: ${contact.trim()}`,
    ].join("\n");
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent("PERMIT LIST")}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  return (
    <form className="signup" onSubmit={onSubmit}>
      <label>
        Name
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Trade
        <select
          name="trade"
          value={trade}
          onChange={(e) => setTrade(e.target.value)}
        >
          {trades.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label>
        Email or phone
        <input
          name="contact"
          type="text"
          autoComplete="email"
          inputMode="email"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </label>
      <button className="btn btn-primary" type="submit">
        Get the first week free
      </button>
    </form>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top">
            <HouseMark />
            <span>Salem Permit List</span>
          </a>
          <nav className="nav-links" aria-label="Page">
            <a href="#how-it-works">How it works</a>
            <a href="#who-its-for">Who it&apos;s for</a>
            <a href="#price">Price</a>
            <a href="#get-list">Get the first week</a>
          </nav>
          <a className="header-call" href={PHONE_TEL}>
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap">
            <h1>New Salem remodel and demo permits, every Monday.</h1>
            <p className="lede">
              Address. What they pulled. Who applied. Sent to your inbox. First
              week free.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#get-list">
                Get the first week free
              </a>
              <a className="btn btn-secondary" href={PHONE_TEL}>
                Call Joey
              </a>
            </div>
            <p className="towns">Salem · Keizer · Stayton · Lyons · Albany</p>
          </div>
        </section>

        <section className="section" id="what-you-get">
          <div className="wrap">
            <h2>What you get</h2>
            <div className="cards">
              <article className="card">
                <h3>The address</h3>
                <p>
                  Street, city, and the permit type (demo, interior alteration,
                  addition, pool).
                </p>
              </article>
              <article className="card">
                <h3>What they pulled</h3>
                <p>
                  So you know if it is a kitchen gut, a new build, or a pool
                  barrier job.
                </p>
              </article>
              <article className="card">
                <h3>Who applied</h3>
                <p>Name on the permit when the city published it.</p>
              </article>
            </div>
            <p className="foot-note">
              You get the list Monday morning. You call who you want. No portal.
              No app.
            </p>
          </div>
        </section>

        <section className="section band" id="who-its-for">
          <div className="wrap">
            <h2>Who it&apos;s for</h2>
            <div className="tiles">
              <article className="tile">
                <h3>Flooring</h3>
                <p>Interior alterations and kitchen/bath guts.</p>
              </article>
              <article className="tile">
                <h3>HVAC</h3>
                <p>New construction and additions. Not other HVAC permits.</p>
              </article>
              <article className="tile">
                <h3>Fence</h3>
                <p>Pool permits and additions (barrier jobs).</p>
              </article>
              <article className="tile">
                <h3>Paint</h3>
                <p>Interior remodels after the tear-out.</p>
              </article>
              <article className="tile">
                <h3>Landscape</h3>
                <p>Additions, pools, new builds.</p>
              </article>
              <article className="tile">
                <h3>Windows</h3>
                <p>Additions and full-house remodels.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="wrap">
            <h2>How it works</h2>
            <ol className="steps">
              <li>
                <span className="num">1</span>
                <p>You text or email Joey.</p>
              </li>
              <li>
                <span className="num">2</span>
                <p>You get the first week free.</p>
              </li>
              <li>
                <span className="num">3</span>
                <p>If it is useful, it is $99 a month. Cancel by text.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section band" id="price">
          <div className="wrap">
            <h2>Price</h2>
            <div className="prices">
              <article className="price-box">
                <h3>Weekly list</h3>
                <p className="amount">
                  $99 <span>/ month</span>
                </p>
                <p>
                  Every new remodel, demo, addition, and pool permit we pull for
                  Salem.
                </p>
                <p className="free">First week free.</p>
              </article>
              <article className="price-box">
                <h3>One address</h3>
                <p className="amount">$35</p>
                <p>If you only want one job this month.</p>
              </article>
            </div>
            <p className="foot-note">
              Pay Pal, Venmo, or Cash App to {EMAIL}. No card form on this site.
            </p>
          </div>
        </section>

        <section className="section" id="sample">
          <div className="wrap">
            <h2>Sample row</h2>
            <p className="example-flag">Example, not this week&apos;s list</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Address</th>
                    <th>Permit</th>
                    <th>Pulled</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2324 47th Ave NE</td>
                    <td>Demolition</td>
                    <td>Aug 4</td>
                  </tr>
                  <tr>
                    <td>1955 Beach Ave NE</td>
                    <td>Interior alteration</td>
                    <td>Jul 30</td>
                  </tr>
                  <tr>
                    <td>2080 Manorview Cir NW</td>
                    <td>Addition</td>
                    <td>Jul 22</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="caption">
              Real Salem permits. The Monday email looks like this, with the
              applicant name added when the city has it.
            </p>
          </div>
        </section>

        <section className="section band" id="faq">
          <div className="wrap">
            <h2>FAQ</h2>
            <div className="faq">
              <details>
                <summary>Is this Angi?</summary>
                <p>
                  No. No bid requests. No shared leads. You get the public
                  permit. You call the owner or the contractor on it.
                </p>
              </details>
              <details>
                <summary>Do other junk companies get this?</summary>
                <p>
                  No. Dump and demo stay with Northwest Estate Cleanouts. This
                  list is for the trades that come after the tear-out.
                </p>
              </details>
              <details>
                <summary>What cities?</summary>
                <p>
                  Salem city permits first. Keizer and Marion County when they
                  are public the same way.
                </p>
              </details>
              <details>
                <summary>When do I get it?</summary>
                <p>
                  Monday morning by email. Text{" "}
                  <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> if you want it as a
                  text instead.
                </p>
              </details>
              <details>
                <summary>Can I cancel?</summary>
                <p>Yes. Text stop. No contract.</p>
              </details>
              <details>
                <summary>Is this legal?</summary>
                <p>
                  Yes. These are public building permits. We do not sell moving
                  jobs or real-estate listing packs.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="section get-list" id="get-list">
          <div className="wrap narrow">
            <h2>Get next Monday&apos;s list free.</h2>
            <SignupForm />
            <p className="or-text">
              Or just text <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> and say what
              you do.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>Northwest Estate Cleanouts · Salem, Oregon</p>
          <p>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            {" · "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p className="footer-tag">
            Not a lead mill. Public permits, one town.
          </p>
        </div>
      </footer>
    </>
  );
}
