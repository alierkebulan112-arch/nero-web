import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { languages, translations, type Language } from "./content";

const DOWNLOAD_URL =
  "https://github.com/NeroAiAsistant/Nero/releases/latest/download/NeroSetup-1.0.0.exe";
const YOUTUBE_URL = "https://youtube.com/@neroaiasistant";
const LANGUAGE_KEY = "nero-language";
const DEFAULT_LANGUAGE: Language = "en";
const SLIDE_INTERVAL_MS = 4800;

/** Nero Browser installer. Put the file at public/downloads/NeroBrowserSetup.exe, or change this link. */
const BROWSER_DOWNLOAD_URL = "/downloads/NeroBrowserSetup.exe";

type IconName =
  | "arrow"
  | "cursor"
  | "code"
  | "terminal"
  | "cube"
  | "nodes"
  | "sparkle"
  | "layers"
  | "play"
  | "pause"
  | "prev"
  | "next"
  | "close"
  | "menu";

const ICON_PATHS: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  cursor: <path d="M6 4l12 6.5-5.3 1.5L11 18 6 4Z" />,
  code: <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />,
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="m7.5 9.5 2.5 2.5-2.5 2.5M12.5 14.5h4" />
    </>
  ),
  cube: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  nodes: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="m8 7 3 9M16 7l-3 9M8 6h8" />
    </>
  ),
  sparkle: <path d="M12 3l1.9 7.1L21 12l-7.1 1.9L12 21l-1.9-7.1L3 12l7.1-1.9L12 3Z" />,
  layers: (
    <>
      <path d="m12 3-9 5 9 5 9-5-9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  play: <path d="M8 5.5v13l11-6.5L8 5.5Z" />,
  pause: <path d="M9 5.5v13M15 5.5v13" />,
  prev: <path d="m14.5 6-6 6 6 6" />,
  next: <path d="m9.5 6 6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

type PhotoProps = {
  src?: string;
  slot: string;
  alt?: string;
  width?: number;
  height?: number;
  eager?: boolean;
  fallback?: ReactNode;
};

/** Shows the file from /public when it exists; otherwise the fallback or a labelled slot. */
function Photo({ src, slot, alt = "", width, height, eager = false, fallback }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      fallback ?? (
        <div className="photo-slot" aria-hidden="true">
          <span>{slot}</span>
        </div>
      )
    );
  }
  return (
    <img
      className="photo"
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

/** Chromium-style browser window drawn in CSS; shown until a real screenshot is added. */
function BrowserMock() {
  return (
    <div className="bwin" aria-hidden="true">
      <div className="bwin__tabs">
        <span className="bwin__tab is-active">
          <img src="/nero/logo-nero.png" alt="" />
        </span>
        <span className="bwin__tab" />
        <span className="bwin__tab" />
        <span className="bwin__plus">+</span>
      </div>
      <div className="bwin__bar">
        <span className="bwin__nav">
          <i />
          <i />
        </span>
        <span className="bwin__pill">
          <img src="/nero/logo-nero.png" alt="" />
          <span />
        </span>
        <span className="bwin__menu">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="bwin__page">
        <span className="sk sk--xl" />
        <span className="sk" />
        <span className="sk sk--short" />
        <div className="bwin__cards">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    if (saved === "kk" || saved === "ru" || saved === "en") return saved;
  } catch {
    /* storage unavailable: use the default */
  }
  return DEFAULT_LANGUAGE;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const HERO_TILES = [
  { id: "workspace", src: "/nero/shot-workspace.webp", ratio: "wide", slot: "shot-workspace.webp" },
  { id: "hero-01", src: "/nero/hero-01.png", ratio: "tall", slot: "PHOTO · hero-01.png · 490×615" },
  { id: "terminal", src: "/nero/shot-terminal.webp", ratio: "wide", slot: "shot-terminal.webp" },
  { id: "hero-02", src: "/nero/hero-02.png", ratio: "wide", slot: "PHOTO · hero-02.png · 1048×699" },
  { id: "launcher", src: "/nero/shot-launcher.webp", ratio: "tall", slot: "shot-launcher.webp" },
  { id: "hero-03", src: "/nero/hero-03.webp", ratio: "tall", slot: "PHOTO · hero-03.webp · 1200×1500" },
] as const;

const SHOTS = [
  { src: "/nero/shot-workspace.webp", size: "full", width: 1919, height: 1079, slot: "shot-workspace.webp" },
  { src: "/nero/shot-terminal.webp", size: "main", width: 1366, height: 683, slot: "shot-terminal.webp" },
  { src: "/nero/shot-launcher.webp", size: "side", width: 392, height: 535, slot: "shot-launcher.webp" },
] as const;

const BENTO_SIZES = ["a", "b", "c", "c", "c", "d"] as const;
const FEATURE_ICONS: IconName[] = ["cursor", "code", "terminal", "cube", "nodes", "sparkle"];
const MODE_ICONS: IconName[] = ["sparkle", "code", "nodes"];
const BROWSER_ICONS: IconName[] = ["cube", "layers", "sparkle"];

function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const t = translations[language];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legal, setLegal] = useState<"privacy" | "license">("privacy");
  const [autoplay, setAutoplay] = useState(() => !prefersReducedMotion());
  const [hovering, setHovering] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const year = new Date().getFullYear();

  const navItems = [
    { label: t.nav.product, href: "#product" },
    { label: t.nav.capabilities, href: "#capabilities" },
    { label: t.nav.browser, href: "#browser" },
    { label: t.nav.safety, href: "#safety" },
    { label: t.nav.faq, href: "#faq" },
    { label: t.nav.youtube, href: YOUTUBE_URL, external: true },
  ];

  /** Moves to the centre of the next (or previous) slide; loops at both ends. */
  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (direction === 1 && track.scrollLeft >= max - 4) {
      track.scrollTo({ left: 0, behavior: "auto" });
      return;
    }
    if (direction === -1 && track.scrollLeft <= 4) {
      track.scrollTo({ left: max, behavior: "auto" });
      return;
    }
    const tiles = Array.from(track.querySelectorAll<HTMLElement>(".tile"));
    const viewportCentre = track.scrollLeft + track.clientWidth / 2;
    let current = 0;
    let nearest = Infinity;
    tiles.forEach((tile, index) => {
      const distance = Math.abs(tile.offsetLeft + tile.offsetWidth / 2 - viewportCentre);
      if (distance < nearest) {
        nearest = distance;
        current = index;
      }
    });
    const next = Math.min(Math.max(current + direction, 0), tiles.length - 1);
    const target = tiles[next];
    const left = target.offsetLeft + target.offsetWidth / 2 - track.clientWidth / 2;
    track.scrollTo({
      left: Math.min(Math.max(left, 0), max),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      /* storage unavailable: the choice is simply not remembered */
    }
  }, [language]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1081px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay || hovering) return;
    const id = window.setInterval(() => step(1), SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [autoplay, hovering]);

  const onTabKey = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = t.workflow.tabs.length;
    let next = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % count;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next < 0) return;
    event.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  };

  const openLegal = (kind: "privacy" | "license") => {
    setLegal(kind);
    dialogRef.current?.showModal();
  };

  const tab = t.workflow.tabs[activeTab];

  return (
    <div className="site">
      <header className={`nav${scrolled ? " nav--solid" : ""}`}>
        <div className="nav__inner">
          <a className="brand" href="#top">
            <img src="/nero/logo-nero.png" alt="" width={28} height={28} />
            <span>NERO</span>
          </a>

          <nav className="nav__links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <div className="lang" role="group" aria-label={t.ui.language}>
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={language === item.code}
                  onClick={() => setLanguage(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <a className="btn btn--outline btn--sm nav__ghost" href="#workflow">
              {t.actions.seeHow}
            </a>
            <a className="btn btn--dark btn--sm nav__cta" href={DOWNLOAD_URL}>
              {t.actions.download}
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-menu" : undefined}
              aria-label={menuOpen ? t.actions.close : t.actions.menu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={18} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a className="btn btn--dark" href={DOWNLOAD_URL}>
              {t.actions.download}
              <Icon name="arrow" size={18} />
            </a>
          </div>
        )}
      </header>

      <main>
        <section className="hero" id="top">
          <div
            className="carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label={t.ui.carousel}
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            onFocus={() => setHovering(true)}
            onBlur={() => setHovering(false)}
          >
            <div className="carousel__track" ref={trackRef}>
              {HERO_TILES.map((tile, index) => (
                <figure
                  key={tile.id}
                  className={`tile tile--${tile.ratio}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${HERO_TILES.length}`}
                >
                  <Photo src={tile.src} slot={tile.slot} eager={index < 3} />
                </figure>
              ))}
            </div>
          </div>

          <div className="hero-card reveal">
            <span className="hero-sticker">
              <i aria-hidden="true" />
              {t.demo.live}
            </span>
            <span className="chip">{t.hero.badge}</span>
            <h1>
              <span>{t.hero.titleA}</span>
              <span className="soft">{t.hero.titleB}</span>
            </h1>
            <p className="hero-card__body">{t.hero.body}</p>
            <div className="hero-card__actions">
              <a className="btn btn--dark" href={DOWNLOAD_URL}>
                {t.actions.download}
                <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn--outline" href="#workflow">
                {t.actions.seeHow}
              </a>
            </div>
            <p className="hero-card__note">{t.hero.note}</p>
          </div>

          <div className="hero__controls">
            <button type="button" className="ctrl" onClick={() => step(-1)} aria-label={t.ui.prev}>
              <Icon name="prev" size={18} />
            </button>
            <button
              type="button"
              className="ctrl"
              onClick={() => setAutoplay((on) => !on)}
              aria-label={autoplay ? t.ui.pause : t.ui.play}
            >
              <Icon name={autoplay ? "pause" : "play"} size={16} />
            </button>
            <button type="button" className="ctrl" onClick={() => step(1)} aria-label={t.ui.next}>
              <Icon name="next" size={18} />
            </button>
          </div>
        </section>

        <div className="proof">
          {t.proof.map((item, index) => (
            <div key={item}>
              <span>0{index + 1}</span>
              {item}
            </div>
          ))}
        </div>

        <section className="section" id="product">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">{t.intro.eyebrow}</p>
              <h2 className="h2">{t.intro.title}</h2>
              <p className="lead">{t.intro.body}</p>
            </div>

            <div className="bento" id="capabilities">
              {t.features.map((feature, index) => (
                <article
                  key={feature.key}
                  className={`bento__card bento__card--${BENTO_SIZES[index]} reveal`}
                >
                  <div className="bento__top">
                    <span className="icon-box">
                      <Icon name={FEATURE_ICONS[index]} />
                    </span>
                    <span className="mono-label">{feature.label}</span>
                  </div>

                  {index === 0 && (
                    <div className="visual-target" aria-hidden="true">
                      <i />
                      <span>SAVE</span>
                    </div>
                  )}
                  {index === 1 && (
                    <div className="diff" aria-hidden="true">
                      <span className="del">- timeout: 2000</span>
                      <span className="add">+ timeout: 5000</span>
                      <span className="add">+ retry: true</span>
                    </div>
                  )}

                  <div className="bento__body">
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                    {index === 5 ? (
                      <span className="kbd">{feature.meta}</span>
                    ) : (
                      <span className="bento__meta">{feature.meta}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--white" id="workflow">
          <div className="wrap split">
            <div className="reveal">
              <p className="eyebrow">{t.workflow.eyebrow}</p>
              <h2 className="h2">{t.workflow.title}</h2>
              <p className="lead">{t.workflow.body}</p>
              <div className="tabs" role="tablist" aria-label={t.workflow.eyebrow}>
                {t.workflow.tabs.map((item, index) => (
                  <button
                    key={item.title}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`wf-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === index}
                    aria-controls="wf-panel"
                    tabIndex={activeTab === index ? 0 : -1}
                    onClick={() => setActiveTab(index)}
                    onKeyDown={(event) => onTabKey(event, index)}
                  >
                    <span className="mono-label">{item.short}</span>
                    <strong>{item.title}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="panel reveal"
              role="tabpanel"
              id="wf-panel"
              aria-labelledby={`wf-tab-${activeTab}`}
            >
              <div className="panel__content" key={activeTab}>
                <span className="panel__num" aria-hidden="true">
                  0{activeTab + 1}
                </span>
                <h3>{tab.title}</h3>
                <p>{tab.body}</p>
                <div className="prompt">
                  <span>›</span>
                  {tab.prompt}
                </div>
              </div>
              <div className="progress" aria-hidden="true">
                {t.workflow.tabs.map((item, index) => (
                  <i key={item.title} className={index <= activeTab ? "is-on" : ""} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="showcase">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">{t.showcase.eyebrow}</p>
              <h2 className="h2">{t.showcase.title}</h2>
              <p className="lead">{t.showcase.body}</p>
            </div>
            <div className="shots">
              {SHOTS.map((shot, index) => (
                <figure key={shot.src} className={`shot shot--${shot.size} reveal`}>
                  <div className="shot__frame">
                    <div className="shot__bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className={`shot__media shot__media--${shot.size}`}>
                      <Photo
                        src={shot.src}
                        slot={shot.slot}
                        width={shot.width}
                        height={shot.height}
                      />
                    </div>
                  </div>
                  <figcaption>
                    <h3>{t.showcase.items[index][0]}</h3>
                    <p>{t.showcase.items[index][1]}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--white" id="safety">
          <div className="wrap split">
            <div className="reveal">
              <p className="eyebrow">{t.safety.eyebrow}</p>
              <h2 className="h2">{t.safety.title}</h2>
              <p className="lead">{t.safety.body}</p>
              <ol className="safety-list">
                {t.safety.items.map(([title, body], index) => (
                  <li key={title}>
                    <span className="mono-label">0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="approval reveal" aria-hidden="true">
              <div className="approval__card">
                <span className="mono-label">{t.safety.cardLabel}</span>
                <h3>{t.safety.cardTitle}</h3>
                <p>{t.safety.cardBody}</p>
                <code>$ pnpm test</code>
                <div className="approval__btns">
                  <span>{t.demo.deny}</span>
                  <span>{t.demo.allow}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="use-cases">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">{t.useCases.eyebrow}</p>
              <h2 className="h2">{t.useCases.title}</h2>
            </div>
            <div className="modes">
              {t.useCases.cards.map(([title, body], index) => (
                <article key={title} className="mode reveal">
                  <div className="mode__top">
                    <span className="mono-label">0{index + 1}</span>
                    <span className="icon-box">
                      <Icon name={MODE_ICONS[index]} size={20} />
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="browser">
          <div className="wrap">
            <div className="browser reveal">
              <div>
                <p className="eyebrow">{t.browser.eyebrow}</p>
                <h2 className="h2">{t.browser.title}</h2>
                <p className="lead">{t.browser.body}</p>
                <ul className="browser__points">
                  {t.browser.points.map(([title, body], index) => (
                    <li key={title}>
                      <span className="icon-box">
                        <Icon name={BROWSER_ICONS[index]} size={20} />
                      </span>
                      <div>
                        <h3>{title}</h3>
                        <p>{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="browser__actions">
                  <a className="btn btn--dark" href={BROWSER_DOWNLOAD_URL}>
                    {t.browser.cta}
                    <Icon name="arrow" size={18} />
                  </a>
                </div>
                <p className="fine">{t.browser.note}</p>
              </div>
              <div className="browser__visual">
                <Photo
                  src="/nero/browser-shot.png"
                  slot="PHOTO · browser-shot.png · 1684×874"
                  width={1684}
                  height={874}
                  fallback={<BrowserMock />}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--white" id="setup">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">{t.setup.eyebrow}</p>
              <h2 className="h2">{t.setup.title}</h2>
            </div>
            <ol className="steps">
              {t.setup.steps.map(([title, body], index) => (
                <li key={title} className="step reveal">
                  <span className="step__num">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <p className="note">
              <Icon name="layers" size={16} />
              {t.setup.note}
            </p>
          </div>
        </section>

        <section className="section" id="youtube">
          <div className="wrap">
            <div className="band reveal">
              <div>
                <p className="eyebrow">{t.community.eyebrow}</p>
                <h2 className="h2">{t.community.title}</h2>
                <p className="lead">{t.community.body}</p>
                <a
                  className="btn btn--outline"
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.community.cta}
                  <Icon name="arrow" size={18} />
                </a>
              </div>
              <ul className="band__cards">
                {t.community.cards.map(([title, body]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="fine band-note">{t.community.note}</p>
          </div>
        </section>

        <section className="section section--white" id="faq">
          <div className="wrap faq">
            <div className="reveal">
              <p className="eyebrow">{t.faq.eyebrow}</p>
              <h2 className="h2">{t.faq.title}</h2>
            </div>
            <div className="faq__list reveal">
              {t.faq.items.map(([question, answer], index) => {
                const open = openFaq === index;
                return (
                  <div key={question} className={`faq__item${open ? " is-open" : ""}`}>
                    <h3 className="faq__q">
                      <button
                        type="button"
                        id={`faq-q-${index}`}
                        aria-expanded={open}
                        aria-controls={`faq-a-${index}`}
                        onClick={() => setOpenFaq(open ? null : index)}
                      >
                        <span>{question}</span>
                        <span className="faq__icon" aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      className="faq__a"
                      id={`faq-a-${index}`}
                      role="region"
                      aria-labelledby={`faq-q-${index}`}
                    >
                      <div>
                        <p>{answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="final wrap" id="download">
          <div className="final__card reveal">
            <img className="final__orb" src="/nero/logo-nero.png" alt="" width={84} height={84} />
            <p className="eyebrow">{t.final.eyebrow}</p>
            <h2 className="h2">{t.final.title}</h2>
            <p className="lead">{t.final.body}</p>
            <div className="final__actions">
              <a className="btn btn--light" href={DOWNLOAD_URL}>
                {t.actions.download}
                <Icon name="arrow" size={18} />
              </a>
              <a
                className="btn btn--ghost-dark"
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.community.cta}
              </a>
            </div>
            <p className="fine">{t.final.meta}</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__grid">
            <div className="footer__brand">
              <a className="brand" href="#top">
                <img src="/nero/logo-nero.png" alt="" width={28} height={28} />
                <span>NERO</span>
              </a>
              <p>{t.footer.statement}</p>
              <a className="btn btn--dark btn--sm footer__cta" href={DOWNLOAD_URL}>
                {t.actions.download}
              </a>
            </div>

            <div className="footer__col">
              <p className="mono-label">{t.ui.colProduct}</p>
              <ul>
                <li>
                  <a href="#product">{t.nav.product}</a>
                </li>
                <li>
                  <a href="#capabilities">{t.nav.capabilities}</a>
                </li>
                <li>
                  <a href="#browser">{t.nav.browser}</a>
                </li>
                <li>
                  <a href="#safety">{t.nav.safety}</a>
                </li>
                <li>
                  <a href="#faq">{t.nav.faq}</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <p className="mono-label">{t.ui.colResources}</p>
              <ul>
                <li>
                  <a href="#setup">{t.ui.install}</a>
                </li>
                <li>
                  <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                    {t.nav.youtube}
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <p className="mono-label">{t.ui.colLegal}</p>
              <ul>
                <li>
                  <button type="button" onClick={() => openLegal("privacy")}>
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openLegal("license")}>
                    {t.footer.license}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {year} NERO SYSTEMS</span>
            <span>{t.footer.rights}</span>
          </div>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="dialog"
        aria-labelledby="legal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="dialog__close"
          onClick={() => dialogRef.current?.close()}
          aria-label={t.actions.close}
        >
          <Icon name="close" size={16} />
        </button>
        <p className="eyebrow">NERO · LEGAL</p>
        <h2 id="legal-title">{legal === "privacy" ? t.legal.privacyTitle : t.legal.licenseTitle}</h2>
        <p>{legal === "privacy" ? t.legal.privacyBody : t.legal.licenseBody}</p>
        <button
          type="button"
          className="btn btn--outline dialog__ok"
          onClick={() => dialogRef.current?.close()}
        >
          {t.actions.close}
        </button>
      </dialog>
    </div>
  );
}

export default App;
