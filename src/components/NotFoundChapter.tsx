import React from 'react';
import { ArrowLeft, Compass, Home, Mail } from 'lucide-react';
import type { RouteKey } from '../seo/seoConfig';

interface NotFoundChapterProps {
  onNavigateRoute: (route: RouteKey) => void;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

export const NotFoundChapter: React.FC<NotFoundChapterProps> = ({
  onNavigateRoute,
  onTriggerSfx,
}) => {
  return (
    <section aria-label="404 Page Not Found">
      <div
        className="comic-panel halftone"
        style={{
          padding: 36,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #fffdf4 0%, #ffe6ef 100%)',
          maxWidth: 760,
          margin: '24px auto',
        }}
      >
        <span className="sfx-burst" style={{ background: '#ff2e7e', fontSize: '1.8rem' }}>
          404 NAK!
        </span>

        <h1
          className="font-comic"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
            margin: '18px 0 10px',
            lineHeight: 0.98,
          }}
        >
          LOST IN THE INTEROP MULTIVERSE!
        </h1>

        <p
          className="font-mono"
          style={{
            background: '#0e0e14',
            color: '#00e5ff',
            padding: '10px 16px',
            fontSize: '0.84rem',
            display: 'inline-block',
            margin: '8px 0 18px',
          }}
        >
          MSA|AE|404|Route segment not found in Vibin&apos;s Portfolio!
        </p>

        <p style={{ fontSize: '1.05rem', lineHeight: 1.6, maxWidth: 560, margin: '0 auto 24px' }}>
          Looks like this comic panel got swallowed by a rogue Mirth channel. Jump back
          into the main issue below!
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <a
            href="/"
            className="comic-btn"
            onClick={(e) => {
              e.preventDefault();
              onTriggerSfx('HOME!', e);
              onNavigateRoute('home');
            }}
          >
            <Home size={18} />
            BACK TO COVER
          </a>
          <a
            href="/experience"
            className="comic-btn cyan"
            onClick={(e) => {
              e.preventDefault();
              onTriggerSfx('TIME-WARP!', e);
              onNavigateRoute('experience');
            }}
          >
            <ArrowLeft size={18} />
            CAREER TIMELINE
          </a>
          <a
            href="/projects/temple-tracker"
            className="comic-btn lime"
            onClick={(e) => {
              e.preventDefault();
              onTriggerSfx('TEMPLE!', e);
              onNavigateRoute('temple-tracker');
            }}
          >
            <Compass size={18} />
            TEMPLE TRACKER
          </a>
          <a
            href="/contact"
            className="comic-btn magenta"
            onClick={(e) => {
              e.preventDefault();
              onTriggerSfx('PING!', e);
              onNavigateRoute('contact');
            }}
          >
            <Mail size={18} />
            CONTACT VIBIN
          </a>
        </div>
      </div>
    </section>
  );
};
