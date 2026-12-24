import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Radio,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface BatSignalChapterProps {
  isStandalonePage?: boolean;
  onTriggerSfx: (text: string, e?: React.MouseEvent) => void;
}

export const BatSignalChapter: React.FC<BatSignalChapterProps> = ({
  isStandalonePage = false,
  onTriggerSfx,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  const copyText = (key: string, value: string, e: React.MouseEvent) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    onTriggerSfx('COPIED!', e);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  return (
    <section aria-label="Contact and Social Media Handles">
      <div className="chapter-header">
        <div>
          <span className="narrator-box">
            CHAPTER 06 • LIGHT UP THE BAT-SIGNAL
          </span>
          <HeadingTag className="chapter-title">
            CONTACT VIBIN &amp; FOLLOW THE MULTIVERSE
          </HeadingTag>
        </div>
        <span className="sfx-burst" style={{ background: '#b8ff00', color: '#0e0e14', textShadow: 'none' }}>
          PING ME!
        </span>
      </div>

      {/* Primary Direct Comms: Email & Phone */}
      <div className="contact-grid">
        <div
          className="comic-panel halftone"
          style={{
            padding: 24,
            background: '#ffe600',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Mail size={28} />
            <span className="font-comic" style={{ fontSize: '1.85rem' }}>
              DIRECT EMAIL CHANNEL
            </span>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono"
            style={{
              fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)',
              fontWeight: 800,
              color: '#0e0e14',
              textDecoration: 'none',
              wordBreak: 'break-all',
            }}
          >
            {PROFILE.email}
          </a>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href={`mailto:${PROFILE.email}`} className="comic-btn dark">
              SEND EMAIL
            </a>
            <button
              type="button"
              className="comic-btn cyan"
              onClick={(e) => copyText('email', PROFILE.email, e)}
            >
              {copiedKey === 'email' ? <Check size={17} /> : <Copy size={17} />}
              {copiedKey === 'email' ? 'COPIED!' : 'COPY EMAIL'}
            </button>
          </div>
        </div>

        <div
          className="comic-panel halftone"
          style={{
            padding: 24,
            background: '#00e5ff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Phone size={28} />
            <span className="font-comic" style={{ fontSize: '1.85rem' }}>
              HOTLINE / PHONE
            </span>
          </div>
          <a
            href={`tel:${PROFILE.phoneRaw}`}
            className="font-mono"
            style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
              fontWeight: 800,
              color: '#0e0e14',
              textDecoration: 'none',
            }}
          >
            {PROFILE.phone}
          </a>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href={`tel:${PROFILE.phoneRaw}`} className="comic-btn dark">
              CALL NOW
            </a>
            <button
              type="button"
              className="comic-btn"
              onClick={(e) => copyText('phone', PROFILE.phoneRaw, e)}
            >
              {copiedKey === 'phone' ? <Check size={17} /> : <Copy size={17} />}
              {copiedKey === 'phone' ? 'COPIED!' : 'COPY NUMBER'}
            </button>
          </div>
        </div>
      </div>

      {/* Location & Consultations Strip */}
      <div
        className="comic-panel"
        style={{
          marginTop: 20,
          padding: 18,
          background: '#141422',
          color: '#ffffff',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <MapPin size={22} color="#ff2e7e" />
          <span className="font-mono" style={{ fontWeight: 800, fontSize: '0.9rem' }}>
            HQ: {PROFILE.location} • Serving Healthcare Teams Globally (EMEA, APAC, US)
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Radio size={18} color="#b8ff00" />
            <span className="font-mono" style={{ color: '#b8ff00', fontWeight: 800, fontSize: '0.82rem' }}>
              
            </span>
          </div>
          <a
            href={PROFILE.resumePdf}
            download={PROFILE.resumeFilename}
            className="comic-btn lime"
            style={{ fontSize: '1rem', padding: '7px 14px' }}
            onClick={(e) => onTriggerSfx('PDF SAVED!', e)}
          >
            <Download size={16} />
            DOWNLOAD RESUME (.PDF)
          </a>
        </div>
      </div>

      {/* Social Handles Grid */}
      <div className="social-grid">
        {PROFILE.socials.map((social) => (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className="comic-panel interactive social-card"
            style={{ borderTop: `8px solid ${social.color}` }}
            onClick={(e) => onTriggerSfx(social.sfx, e)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="font-comic" style={{ fontSize: '1.55rem' }}>
                {social.label}
              </span>
              <ExternalLink size={17} />
            </div>
            <span
              className="font-mono"
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#34344a',
                wordBreak: 'break-all',
              }}
            >
              {social.handle}
            </span>
          </a>
        ))}

        {/* Temple Tracker Links */}
        <a
          href="https://templetracker.info/"
          target="_blank"
          rel="noreferrer"
          className="comic-panel interactive social-card"
          style={{ borderTop: '8px solid #ff7a00' }}
          onClick={(e) => onTriggerSfx('TEMPLE!', e)}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="font-comic" style={{ fontSize: '1.55rem' }}>
              Temple Tracker
              <span className="tm-circle" aria-label="trademark">
                TM
              </span>{' '}
              (.info)
            </span>
            <Globe size={17} />
          </div>
          <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#34344a' }}>
            templetracker.info
          </span>
        </a>

        <a
          href="https://templetracker.com/"
          target="_blank"
          rel="noreferrer"
          className="comic-panel interactive social-card"
          style={{ borderTop: '8px solid #b8ff00' }}
          onClick={(e) => onTriggerSfx('TEMPLE!', e)}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="font-comic" style={{ fontSize: '1.55rem' }}>
              Temple Tracker
              <span className="tm-circle" aria-label="trademark">
                TM
              </span>{' '}
              (.com)
            </span>
            <Globe size={17} />
          </div>
          <span className="font-mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#34344a' }}>
            templetracker.com
          </span>
        </a>
      </div>
    </section>
  );
};
