import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { company } from "./company";
import { isLanguage, languages, loadPage, PRICE, rememberLanguage, type Language, type Page } from "./content";
import { Film } from "./Film";
import en, { type Dictionary } from "./i18n/en";
import { Names } from "./Names";

const DOWNLOAD_URL = "https://github.com/NeroAiAsistant/Nero/releases/latest/download/NeroSetup-1.0.0.exe";
const GITHUB_URL = "https://github.com/NeroAiAsistant/Nero";
const YOUTUBE_URL = "https://youtube.com/@neroaiasistant";
/* What the installer needs and weighs: the same in every language. */
const REQUIREMENTS = "Windows 10/11, 64-bit · Demo 1.0.0 · 736 MB";
/* Where Pro is ordered (the accounts server's /pro page). Empty = the price is shown with "soon". */
const PRO_URL: string = import.meta.env.VITE_PRO_URL ?? "";

/* Nero runs on Windows, so a phone passes the link on instead of downloading a 736 MB file. */
const ON_PHONE = /Android|iPhone|iPod/.test(navigator.userAgent) && "share" in navigator;

const EXAMPLE_PICTURES = ["slides", "fix", "explain"] as const;
const HOW_PICTURES = ["goal", "plan", "approval", "checks"] as const;

type PictureName = (typeof EXAMPLE_PICTURES)[number] | (typeof HOW_PICTURES)[number];

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M5 12h13M12.5 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LanguagePicker({ language, label, onPick }: { language: Language; label: string; onPick: (next: Language) => void }) {
  return (
    <span className="picker">
      <select
        aria-label={label}
        value={language}
        onChange={(event) => {
          if (isLanguage(event.target.value)) onPick(event.target.value);
        }}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code} lang={item.code}>
            {item.name}
          </option>
        ))}
      </select>
    </span>
  );
}

function OutLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Download({ t, className }: { t: Dictionary; className: string }) {
  if (ON_PHONE) {
    const share = () => navigator.share({ title: "Nero", url: window.location.href.split("#")[0] }).catch(() => {}); // closed without sending
    return (
      <button type="button" className={className} onClick={share}>
        {t.actions.send}
      </button>
    );
  }
  return (
    <a className={className} href={DOWNLOAD_URL}>
      <Names>{t.actions.download}</Names>
    </a>
  );
}

/** The Nero window leans a little towards the mouse. Touch screens and "less motion" keep it still. */
function lean(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  event.currentTarget.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
  event.currentTarget.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
}

function straighten(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--rx");
  event.currentTarget.style.removeProperty("--ry");
}

export default function App({ first }: { first: Page }) {
  const [{ language, t }, setPage] = useState(first);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastPick = useRef(language);
  const privacy = useRef<HTMLDialogElement>(null);

  const paid = PRO_URL ? (t.paid ?? en.paid) : null;
  const media = language === "kk" ? "kk" : "en"; // the film and the pictures exist in these two languages

  const pick = (next: Language) => {
    lastPick.current = next;
    loadPage(next).then((page) => {
      if (lastPick.current !== next) return;
      setPage(page);
      rememberLanguage(page.language);
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = languages.find((item) => item.code === language)?.rtl ? "rtl" : "ltr";
    document.title = `Nero — ${t.tagline}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.hero.body);
  }, [language, t]);

  /* the page is drawn after its language file arrives, so a link to a section has to be followed here */
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1240px)");
    const onWide = () => setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const picture = (name: PictureName) => (
    <img src={`/media/${media}/${name}.webp`} alt={t.alt[name]} width={960} height={540} loading="lazy" decoding="async" />
  );

  const menu = [
    { label: t.nav.how, href: "#how" },
    { label: "Nero Code", href: "#nero-code" },
    { label: "Nero Browser", href: "#nero-browser" },
    { label: t.nav.safety, href: "#safety" },
    { label: t.nav.pricing, href: "#pricing" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.faq, href: "#faq" },
  ];

  const questions: string[][] = [
    [t.faq.free, paid ? paid.freeAnswer : t.pricing.soonAnswer],
    ...t.faq.items,
    [t.faq.terminal[0], paid ? paid.cliAnswer : t.faq.terminal[1]],
  ];

  return (
    <>
      <a className="skip" href="#main">
        {t.ui.skip}
      </a>

      <header className={scrolled || menuOpen ? "head is-raised" : "head"}>
        <a className="mark" href="#top">
          <img src="/media/logo.webp" alt="" width={32} height={32} />
          <span className="name">Nero</span>
        </a>
        <nav className="head__links">
          {menu.map((item) => (
            <a key={item.href} href={item.href}>
              <Names>{item.label}</Names>
            </a>
          ))}
        </nav>
        <LanguagePicker language={language} label={t.ui.language} onPick={pick} />
        <Download t={t} className="btn btn--dark btn--small head__download" />
        <button
          type="button"
          className="head__menu"
          aria-expanded={menuOpen}
          aria-controls="menu"
          aria-label={menuOpen ? t.ui.close : t.ui.menu}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <nav className="sheet" id="menu" hidden={!menuOpen}>
          {menu.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <Names>{item.label}</Names>
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <Film folder={media} label={t.alt.film} pause={t.ui.pause} play={t.ui.play} />
          <p className="hero__film">{t.hero.film}</p>
          <div className="hero__text">
            <h1>
              <Names>{t.hero.titleA}</Names> <br />
              <Names>{t.hero.titleB}</Names>
            </h1>
            <p className="hero__body">
              <Names>{t.hero.body}</Names>
            </p>
            <div className="actions">
              <Download t={t} className="btn btn--dark" />
              <a className="btn btn--line" href="#how">
                <Names>{t.actions.seeHow}</Names>
              </a>
            </div>
            <p className="small">
              <bdi dir="ltr">{REQUIREMENTS}</bdi>
            </p>
          </div>
        </section>

        <section className="block block--examples" id="examples">
          <div className="wrap">
            <h2 className="label">
              <Names>{t.examples.label}</Names>
            </h2>
            <div className="cards">
              {t.examples.items.map(([title, body], index) => (
                <article className="card" key={title}>
                  {picture(EXAMPLE_PICTURES[index])}
                  <h3>{title}</h3>
                  <p>
                    <Names>{body}</Names>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="block block--soft" id="how">
          <div className="wrap">
            <p className="label">{t.how.label}</p>
            <h2 className="big">
              <Names>{t.how.title}</Names>
            </h2>
            <ol className="rows">
              {t.how.items.map(([title, body], index) => (
                <li className="row" key={title}>
                  {picture(HOW_PICTURES[index])}
                  <div>
                    <h3>{title}</h3>
                    <p>
                      <Names>{body}</Names>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="block block--dark" id="nero-code">
          <div className="wrap">
            <p className="product">
              <span className="name">Nero Code</span>
            </p>
            <h2 className="big">{t.code.title}</h2>
            <p className="lead">
              <Names>{t.code.body}</Names>
            </p>
            <div className="window" onPointerMove={lean} onPointerLeave={straighten}>
              <img
                src={`/media/${media}/window.webp`}
                srcSet={`/media/${media}/window-small.webp 1080w, /media/${media}/window.webp 1920w`}
                sizes="(max-width: 1300px) 94vw, 1180px"
                alt={t.alt.window}
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
              />
            </div>
            <ul className="points">
              {t.code.points.map(([title, body]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>
                    <Names>{body}</Names>
                  </p>
                </li>
              ))}
            </ul>
            <div className="extras">
              <article className="extra extra--cli">
                <div>
                  <h3>{t.code.cli[0]}</h3>
                  <p>
                    <Names>{t.code.cli[1]}</Names>
                  </p>
                </div>
                <img src="/media/cli.webp" alt={t.alt.cli} width={780} height={336} loading="lazy" decoding="async" />
              </article>
              <article className="extra">
                <h3>{t.code.connect[0]}</h3>
                <p>
                  <Names>{t.code.connect[1]}</Names>
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="block" id="nero-browser">
          <div className="wrap split">
            <div>
              <p className="product">
                <span className="name">Nero Browser</span>
              </p>
              <h2 className="mid">{t.browser.title}</h2>
              <p className="lead">
                <Names>{t.browser.body}</Names>
              </p>
            </div>
            <img className="shot" src="/media/browser.webp" alt={t.alt.browser} width={1440} height={634} loading="lazy" decoding="async" />
          </div>
        </section>

        <section className="block block--soft" id="safety">
          <div className="wrap split split--top">
            <h2 className="mid">{t.safety.title}</h2>
            <dl className="facts">
              {t.safety.items.map(([title, body]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>
                    <Names>{body}</Names>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="block" id="setup">
          <div className="wrap">
            <h2 className="big">{t.setup.title}</h2>
            <ol className="steps">
              {t.setup.steps.map(([title, body]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>
                    <Names>{body}</Names>
                  </p>
                </li>
              ))}
            </ol>
            <p className="small">{t.setup.note}</p>
            <div className="actions">
              <Download t={t} className="btn btn--dark" />
              <OutLink className="btn btn--line" href={YOUTUBE_URL}>
                <Names>{t.setup.youtube}</Names>
              </OutLink>
            </div>
          </div>
        </section>

        <section className="block block--soft" id="pricing">
          <div className="wrap">
            <h2 className="big">{t.pricing.title}</h2>
            <p className="lead">
              <Names>{paid ? paid.body : t.pricing.soonBody}</Names>
            </p>
            <div className="plans">
              <article className="plan">
                <h3>Free</h3>
                <p className="plan__price">0 ₸</p>
                <ul>
                  {t.pricing.freePoints.map((point) => (
                    <li key={point}>
                      <Names>{point}</Names>
                    </li>
                  ))}
                </ul>
                <Download t={t} className="btn btn--line" />
              </article>
              <article className="plan">
                <h3>Pro</h3>
                <p className="plan__price">
                  {PRICE} <small>{t.pricing.per}</small>
                </p>
                <ul>
                  {t.pricing.proPoints.map((point) => (
                    <li key={point}>
                      <Names>{point}</Names>
                    </li>
                  ))}
                </ul>
                {paid ? (
                  <a className="btn btn--dark" href={`${PRO_URL}?lang=${language}`}>
                    {paid.buy}
                    <Arrow />
                  </a>
                ) : (
                  <p className="plan__soon">{t.pricing.soon}</p>
                )}
              </article>
            </div>
            <p className="small">{paid ? paid.note : t.pricing.soonNote}</p>
          </div>
        </section>

        <section className="block" id="about">
          <div className="wrap split split--top">
            <div>
              <h2 className="mid">{t.about.title}</h2>
              <p className="lead">
                <Names>{t.about.body}</Names>
              </p>
            </div>
            <dl className="facts">
              {t.about.cards.map(([title, body]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>
                    <Names>{body}</Names>
                  </dd>
                </div>
              ))}
              {company.founder && (
                <div>
                  <dt>{t.about.team}</dt>
                  <dd>
                    {t.about.founder}: {company.founder}
                    {company.city && ` · ${company.city}`}
                  </dd>
                </div>
              )}
              {company.email && (
                <div>
                  <dt>{t.about.contact}</dt>
                  <dd>
                    <a href={`mailto:${company.email}`}>{company.email}</a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </section>

        <section className="block block--soft" id="faq">
          <div className="wrap">
            <h2 className="big">{t.faq.title}</h2>
            <div className="faq">
              {questions.map(([question, answer]) => (
                <details key={question} name="faq">
                  <summary>
                    <h3>
                      <Names>{question}</Names>
                    </h3>
                  </summary>
                  <p>
                    <Names>{answer}</Names>
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="block block--dark block--final" id="download">
          <div className="wrap">
            <h2 className="big">
              <Names>{t.final}</Names>
            </h2>
            <div className="actions">
              <Download t={t} className="btn btn--light" />
            </div>
            <p className="small">
              <bdi dir="ltr">{REQUIREMENTS}</bdi>
            </p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot__row">
            <span className="foot__quiet">{t.footer.follow}</span>
            <OutLink className="foot__icon" href={YOUTUBE_URL}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" role="img" aria-label="YouTube">
                <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3z" />
              </svg>
            </OutLink>
            <OutLink className="foot__icon" href={GITHUB_URL}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" role="img" aria-label="GitHub">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
              </svg>
            </OutLink>
          </div>

          <div className="foot__links">
            <ul>
              {menu.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <Names>{item.label}</Names>
                  </a>
                </li>
              ))}
            </ul>
            <ul>
              {menu.slice(4).map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <div>
              <Download t={t} className="foot__download" />
              <p className="foot__quiet">
                <bdi dir="ltr">{REQUIREMENTS}</bdi>
              </p>
            </div>
          </div>

          <div className="foot__row foot__row--last">
            <span className="foot__company" dir="ltr">
              © {new Date().getFullYear()} <span className="name">NERO SYSTEMS</span>
            </span>
            <button type="button" onClick={() => privacy.current?.showModal()}>
              {t.footer.privacy}
            </button>
            <LanguagePicker language={language} label={t.ui.language} onPick={pick} />
          </div>
        </div>
      </footer>

      <dialog
        ref={privacy}
        className="dialog"
        aria-labelledby="privacy-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="dialog__body">
          <h2 id="privacy-title">{t.footer.privacy}</h2>
          <p>
            <Names>{t.privacy.app}</Names>
          </p>
          <p>
            <Names>{t.privacy.site}</Names>
          </p>
          {paid && (
            <p>
              <Names>{paid.privacy}</Names>
            </p>
          )}
          <button type="button" className="btn btn--dark" onClick={() => privacy.current?.close()}>
            {t.ui.close}
          </button>
        </div>
      </dialog>
    </>
  );
}
