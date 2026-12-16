import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  Sparkles,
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
    if (scrollAll || activeNavIndex < 0) return;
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
  }, [scrollAll, activeNavIndex, navigateRoute]);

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

          <div className="hud-controls">
            <a
              href={PROFILE.resumePdf}
              download={PROFILE.resumeFilename}
              className="hud-btn"
              style={{
                background: '#b8ff00',
                color: '#0e0e14',
                borderColor: '#0e0e14',
                textDecoration: 'none',
                boxShadow: '3px 3px 0 #ff2e7e',
              }}
              onClick={(e) => triggerSfx('PDF SAVED!', e)}
              title="Download Vibin's Resume PDF"
            >
              <Download size={14} />
              RESUME PDF
            </a>

            <button
              type="button"
              className="hud-btn secondary"
              onClick={(e) => {
                setScrollAll((v) => !v);
                triggerSfx(scrollAll ? 'BOOK MODE!' : 'FULL COMIC!', e);
              }}
              title="Toggle between Page-Turner Book Mode and Full Comic Scroll"
            >
              {scrollAll ? <BookOpen size={14} /> : <Layers size={14} />}
              {scrollAll ? 'BOOK MODE' : 'UNROLL ALL'}
            </button>

            <button
              type="button"
              className={`hud-btn ${trippyMode ? 'trippy-active' : ''}`}
              onClick={(e) => {
                setTrippyMode((v) => !v);
                triggerSfx(trippyMode ? 'NORMAL!' : 'TRIPPY OVERDRIVE!', e);
              }}
              title="Toggle Psychedelic Spider-Verse Overdrive"
            >
              <Sparkles size={14} />
              {trippyMode ? 'TRIPPY: ON' : 'TRIPPY MODE'}
            </button>
          </div>
        </div>
      </header>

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
              Healthcare Interoperability Architect (HL7v2 • FHIR • CCDA • Mirth • AWS) • Bengaluru, India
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
            <a href="/sitemap.xml">SITEMAP</a>
            <a href={PROFILE.resumePdf} download={PROFILE.resumeFilename}>
              RESUME PDF
            </a>
          </nav>
        </div>
      </footer>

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
