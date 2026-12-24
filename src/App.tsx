import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  Menu,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { HL7_TICKER_MESSAGES, PROFILE } from './data/portfolioData';
import {
  NAV_ROUTES,
  ROUTES_SEO,
  buildJsonLd,
  resolveRouteKey,
  type RouteKey,
} from './seo/seoConfig';
import { CoverChapter } from './components/CoverChapter';
import { SuperpowersChapter } from './components/SuperpowersChapter';
import { TimeWarpChapter } from './components/TimeWarpChapter';
import { ProjectsChapter } from './components/ProjectsChapter';
import { SideQuestChapter } from './components/SideQuestChapter';
import { WitnessesChapter } from './components/WitnessesChapter';
import { Hl7InspectorChapter } from './components/Hl7InspectorChapter';
import { BatSignalChapter } from './components/BatSignalChapter';
import { NotFoundChapter } from './components/NotFoundChapter';
import { MarvelIntro } from './components/MarvelIntro';
import { TrippyAtmosphere } from './components/TrippyAtmosphere';

interface SfxPop {
  id: number;
  text: string;
  x: number;
  y: number;
}

interface AppProps {
  initialRoute?: RouteKey;
}

function syncHeadSeo(routeKey: RouteKey) {
  if (typeof document === 'undefined') return;
  const seo = ROUTES_SEO[routeKey];
  document.title = seo.title;

  const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('name', 'description', seo.description);
  setMeta('name', 'robots', seo.robots);
  setMeta('name', 'keywords', seo.keywords);
  setMeta('property', 'og:type', seo.ogType);
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', seo.canonical);
  setMeta('property', 'og:image', seo.ogImage);
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:image', seo.ogImage);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', seo.canonical);

  let ldScript = document.getElementById('schema-jsonld');
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'schema-jsonld';
    ldScript.setAttribute('type', 'application/ld+json');
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(buildJsonLd(routeKey));
}

export const App: React.FC<AppProps> = ({ initialRoute }) => {
  const [routeKey, setRouteKey] = useState<RouteKey>(() => {
    if (initialRoute) return initialRoute;
    if (typeof window !== 'undefined') {
      return resolveRouteKey(window.location.pathname);
    }
    return 'home';
  });
  const [scrollAll, setScrollAll] = useState<boolean>(false);
  const [trippyMode, setTrippyMode] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [sfxList, setSfxList] = useState<SfxPop[]>([]);

  // Play Marvel-style opening intro once per session on the landing page (client-only so SSR stays clean)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isHome = resolveRouteKey(window.location.pathname) === 'home';
    const seen = window.sessionStorage.getItem('vg_marvel_intro_seen');
    if (isHome && !seen) {
      window.sessionStorage.setItem('vg_marvel_intro_seen', '1');
      setShowIntro(true);
    }
  }, []);

  // Close slide-out menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const activeNavIndex = NAV_ROUTES.findIndex((r) => r.key === routeKey);

  const triggerSfx = useCallback((text: string, e?: React.MouseEvent) => {
    const x = e ? e.clientX : window.innerWidth / 2;
    const y = e ? e.clientY : window.innerHeight * 0.35;
    const id = Date.now() + Math.random();
    setSfxList((prev) => [...prev.slice(-6), { id, text, x, y }]);
    window.setTimeout(() => {
      setSfxList((prev) => prev.filter((item) => item.id !== id));
    }, 760);
  }, []);

  const navigateRoute = useCallback((nextRoute: RouteKey) => {
    setScrollAll(false);
    setMenuOpen(false);
    setRouteKey(nextRoute);
    if (typeof window !== 'undefined') {
      const targetPath = ROUTES_SEO[nextRoute].path;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ routeKey: nextRoute }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRouteKey(resolveRouteKey(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync <head> SEO metadata & JSON-LD on route change
  useEffect(() => {
    syncHeadSeo(routeKey);
  }, [routeKey]);

  // Keyboard Left/Right comic page-turner navigation in Book Mode
  useEffect(() => {
    if (scrollAll || activeNavIndex < 0 || menuOpen) return;
    const handleKey = (ev: KeyboardEvent) => {
      if (
        ev.target instanceof HTMLInputElement ||
        ev.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (ev.key === 'ArrowRight') {
        const next = NAV_ROUTES[(activeNavIndex + 1) % NAV_ROUTES.length];
        navigateRoute(next.key);
      } else if (ev.key === 'ArrowLeft') {
        const prev =
          NAV_ROUTES[(activeNavIndex - 1 + NAV_ROUTES.length) % NAV_ROUTES.length];
        navigateRoute(prev.key);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [scrollAll, activeNavIndex, menuOpen, navigateRoute]);

  const renderChapter = (key: RouteKey, isStandalonePage: boolean) => {
    switch (key) {
      case 'home':
        return (
          <CoverChapter
            onNavigateRoute={navigateRoute}
            onTriggerSfx={triggerSfx}
            onReplayIntro={() => setShowIntro(true)}
          />
        );
      case 'skills':
        return (
          <SuperpowersChapter
            isStandalonePage={isStandalonePage}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'experience':
        return (
          <TimeWarpChapter
            isStandalonePage={isStandalonePage}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'projects':
        return (
          <ProjectsChapter
            isStandalonePage={isStandalonePage}
            onNavigateRoute={navigateRoute}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'temple-tracker':
        return (
          <SideQuestChapter
            isStandalonePage={isStandalonePage}
            onNavigateRoute={navigateRoute}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'about':
        return (
          <WitnessesChapter
            isStandalonePage={isStandalonePage}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'hl7-inspector':
        return (
          <Hl7InspectorChapter
            isStandalonePage={isStandalonePage}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'contact':
        return (
          <BatSignalChapter
            isStandalonePage={isStandalonePage}
            onTriggerSfx={triggerSfx}
          />
        );
      case 'not-found':
      default:
        return (
          <NotFoundChapter
            onNavigateRoute={navigateRoute}
            onTriggerSfx={triggerSfx}
          />
        );
    }
  };

  return (
    <div className={`comic-canvas ${trippyMode ? 'trippy' : ''}`}>
      {/* Marvel Studios Flip-Book Opening Animation */}
      <MarvelIntro visible={showIntro} onFinish={() => setShowIntro(false)} />

      {/* Dynamic Trippy Mode Atmosphere: Smoke, Leaves & Bubbles */}
      <TrippyAtmosphere active={trippyMode} />

      {/* Sticky Comic Masthead */}
      <header className="comic-masthead">
        <div className="masthead-inner">
          <a
            href="/"
            className="issue-brand"
            style={{ textDecoration: 'none' }}
            onClick={(e) => {
              e.preventDefault();
              navigateRoute('home');
              triggerSfx('ISSUE #01!', e);
            }}
          >
            <span className="issue-stamp">VG#01</span>
            <span className="brand-text">
              <span className="brand-name">VIBIN GUEVARA</span>
              <span className="brand-sub">INTEROP ARCHITECT // BLR</span>
            </span>
          </a>

          <nav className="chapter-nav" aria-label="Primary Portfolio Navigation">
            {NAV_ROUTES.map((item) => (
              <a
                key={item.key}
                href={item.path}
                aria-current={!scrollAll && routeKey === item.key ? 'page' : undefined}
                className={`chapter-pill ${!scrollAll && routeKey === item.key ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateRoute(item.key);
                  triggerSfx('FLIP!', e);
                }}
              >
                <span style={{ opacity: 0.7 }}>{item.chapterCode}</span>
                {item.navLabel}
              </a>
            ))}
          </nav>

          {/* Unmissable Slide-Out Hamburger Tools & Menu Trigger */}
          <div className="hud-controls">
            <button
              type="button"
              className={`hamburger-trigger ${trippyMode ? 'trippy-active' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="comic-slide-menu"
              onClick={(e) => {
                setMenuOpen((v) => !v);
                triggerSfx(menuOpen ? 'CLOSED!' : 'TOOLS!', e);
              }}
              title="Open Tools & Extras (HL7 Inspector, Resume PDF, Unroll All, Trippy Mode)"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              <span>TOOLS &amp; MENU</span>
              <span className="hamburger-badge">4</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Comic Hamburger Menu Drawer */}
      {menuOpen && (
        <div
          className="slide-menu-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Tools and Navigation Menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <aside id="comic-slide-menu" className="slide-menu-drawer">
            <div className="slide-menu-header">
              <div>
                <div className="font-comic" style={{ fontSize: '1.65rem', color: '#ffe600', lineHeight: 1 }}>
                  COMIC ACTION MENU
                </div>
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#00e5ff' }}>
                  HL7® INSPECTOR • RESUME • MODES
                </div>
              </div>
              <button
                type="button"
                className="belt-close-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="slide-menu-body">
              <div className="slide-menu-section-label">POWER TOOLS &amp; MODES</div>

              <a
                href="/hl7-inspector"
                className={`slide-menu-item yellow ${routeKey === 'hl7-inspector' ? 'current' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateRoute('hl7-inspector');
                  triggerSfx('HL7® INSPECTOR!', e);
                }}
              >
                <Wrench size={20} />
                <div>
                  <div className="slide-menu-item-title">HL7® INSPECTOR</div>
                  <div className="slide-menu-item-sub">
                    Browser-local HL7v2 parser, PHI masker &amp; FHIR® preview
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.resumePdf}
                download={PROFILE.resumeFilename}
                className="slide-menu-item lime"
                onClick={(e) => {
                  triggerSfx('PDF SAVED!', e);
                  setMenuOpen(false);
                }}
              >
                <Download size={20} />
                <div>
                  <div className="slide-menu-item-title">RESUME PDF</div>
                  <div className="slide-menu-item-sub">
                    Download Vibin&apos;s full resume (.pdf)
                  </div>
                </div>
              </a>

              <button
                type="button"
                className="slide-menu-item cyan"
                onClick={(e) => {
                  setScrollAll((v) => !v);
                  triggerSfx(scrollAll ? 'BOOK MODE!' : 'FULL COMIC!', e);
                  setMenuOpen(false);
                }}
              >
                {scrollAll ? <BookOpen size={20} /> : <Layers size={20} />}
                <div>
                  <div className="slide-menu-item-title">
                    {scrollAll ? 'SWITCH TO BOOK MODE' : 'UNROLL ALL CHAPTERS'}
                  </div>
                  <div className="slide-menu-item-sub">
                    {scrollAll
                      ? 'Flip one comic page at a time'
                      : 'View every chapter in one continuous scroll'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                className={`slide-menu-item magenta ${trippyMode ? 'trippy-active' : ''}`}
                onClick={(e) => {
                  setTrippyMode((v) => !v);
                  triggerSfx(trippyMode ? 'NORMAL!' : 'TRIPPY OVERDRIVE!', e);
                  setMenuOpen(false);
                }}
              >
                <Sparkles size={20} />
                <div>
                  <div className="slide-menu-item-title">
                    {trippyMode ? 'TRIPPY MODE: ON (TURN OFF)' : 'ACTIVATE TRIPPY MODE'}
                  </div>
                  <div className="slide-menu-item-sub">
                    Neon smoke, leaves, bubbles &amp; shaking comic fonts
                  </div>
                </div>
              </button>

              {/* Mobile-Friendly Full Chapter Directory */}
              <div className="slide-menu-section-label" style={{ marginTop: 14 }}>
                JUMP TO CHAPTER
              </div>
              <div className="slide-menu-chapters">
                {NAV_ROUTES.map((item) => (
                  <a
                    key={item.key}
                    href={item.path}
                    className={`slide-chapter-link ${!scrollAll && routeKey === item.key ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateRoute(item.key);
                      triggerSfx('FLIP!', e);
                    }}
                  >
                    <span>{item.chapterCode}</span>
                    <strong>{item.navLabel}</strong>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Live HL7 / FHIR Signal Ticker */}
      <div className="hl7-ticker-wrap" aria-hidden="true">
        <div className="hl7-ticker-track">
          {[...HL7_TICKER_MESSAGES, ...HL7_TICKER_MESSAGES].map((msg, i) => (
            <span key={`${msg}-${i}`}>⚡ {msg}</span>
          ))}
        </div>
      </div>

      {/* Main Comic Stage */}
      <main className="comic-stage">
        {!scrollAll ? (
          <div key={`page-${routeKey}`} className="comic-page-enter">
            {renderChapter(routeKey, true)}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
            {NAV_ROUTES.map((item) => (
              <div key={item.key}>
                {renderChapter(item.key, item.key === 'home')}
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Semantic Comic Footer with Crawlable Site Links */}
      <footer className="comic-footer">
        <div className="comic-footer-inner">
          <div>
            <div className="font-comic" style={{ fontSize: '1.3rem', color: '#ffe600' }}>
              VIBINCHANDAR VENKATASUBRAMANIAN (A.K.A. VIBIN GUEVARA)
            </div>
            <div className="font-mono" style={{ fontSize: '0.74rem', color: '#c8d0ff', marginTop: 4 }}>
              Healthcare Interoperability Architect (HL7®v2 • FHIR® • CCDA • Mirth • AWS) • Bengaluru, India
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer Navigation">
            {NAV_ROUTES.map((item) => (
              <a
                key={item.key}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateRoute(item.key);
                  triggerSfx('FLIP!', e);
                }}
              >
                {item.navLabel}
              </a>
            ))}
            <a
              href="/hl7-inspector"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute('hl7-inspector');
                triggerSfx('HL7® INSPECTOR!', e);
              }}
            >
              HL7® INSPECTOR
            </a>
            <a href="/sitemap.xml">SITEMAP</a>
            <a href={PROFILE.resumePdf} download={PROFILE.resumeFilename}>
              RESUME PDF
            </a>
          </nav>
        </div>

        {/* Official HL7 / FHIR Trademark Attribution & Temple Tracker TM Notice */}
        <div className="footer-trademark">
          HL7® and FHIR® are registered trademarks of Health Level Seven International,
          registered with the United States Patent and Trademark Office. Use of these
          trademarks does not constitute endorsement by HL7. Temple Tracker
          <span className="tm-circle" aria-label="trademark">
            TM
          </span>{' '}
          is a trademark of Vibinchandar Venkatasubramanian (trademark application under review).
        </div>
      </footer>

      {/* Floating WhatsApp Direct Chat Corner Icon */}
      <a
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with Vibin on WhatsApp"
        title="Chat with Vibin on WhatsApp"
        onClick={(e) => triggerSfx('WHATSAPP!', e)}
      >
        <svg
          viewBox="0 0 32 32"
          width="26"
          height="26"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.6 4.46 1.74 6.4L3.1 28.9l6.67-1.75A12.74 12.74 0 0 0 16.01 28.8c7.07 0 12.8-5.74 12.8-12.8 0-7.06-5.73-12.8-12.8-12.8zm0 23.38c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.96 1.04 1.06-3.86-.27-.44a10.56 10.56 0 0 1-1.62-5.46c0-5.84 4.75-10.58 10.6-10.58 5.83 0 10.58 4.74 10.58 10.58 0 5.84-4.75 10.58-10.6 10.58zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.56 1.14 3.07 1.3 3.29.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
        <span className="whatsapp-fab-label">CHAT</span>
      </a>

      {/* Bottom Floating Page-Turner Dock (Book Mode) */}
      {!scrollAll && activeNavIndex >= 0 && (
        <div className="page-turner-dock" role="navigation" aria-label="Page turner">
          <button
            type="button"
            className="dock-btn"
            onClick={(e) => {
              const prev =
                NAV_ROUTES[(activeNavIndex - 1 + NAV_ROUTES.length) % NAV_ROUTES.length];
              navigateRoute(prev.key);
              triggerSfx('FLIP-BACK!', e);
            }}
          >
            <ChevronLeft size={16} />
            PREV PAGE
          </button>

          <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 800 }}>
            PAGE {activeNavIndex + 1} / {NAV_ROUTES.length} • {NAV_ROUTES[activeNavIndex].navLabel}
          </span>

          <button
            type="button"
            className="dock-btn"
            onClick={(e) => {
              const next = NAV_ROUTES[(activeNavIndex + 1) % NAV_ROUTES.length];
              navigateRoute(next.key);
              triggerSfx('WHOOSH!', e);
            }}
          >
            NEXT PAGE
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Floating Comic SFX Popups */}
      {sfxList.map((pop) => (
        <span
          key={pop.id}
          className="sfx-popup"
          style={{ left: pop.x, top: pop.y }}
          aria-hidden="true"
        >
          {pop.text}
        </span>
      ))}
    </div>
  );
};

export default App;
