import React, { useEffect, useState } from 'react';
import { FastForward } from 'lucide-react';
import { HERO_GALLERY } from '../data/portfolioData';

interface MarvelIntroProps {
  visible: boolean;
  onFinish: () => void;
}

export const MarvelIntro: React.FC<MarvelIntroProps> = ({ visible, onFinish }) => {
  const [frameIdx, setFrameIdx] = useState<number>(0);
  const [phase, setPhase] = useState<'flip' | 'logo' | 'exit'>('flip');

  useEffect(() => {
    if (!visible) return;
    setFrameIdx(0);
    setPhase('flip');

    const flipTimer = window.setInterval(() => {
      setFrameIdx((i) => (i + 1) % HERO_GALLERY.length);
    }, 155);

    const logoTimer = window.setTimeout(() => {
      setPhase('logo');
    }, 1050);

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, 2150);

    const doneTimer = window.setTimeout(() => {
      onFinish();
    }, 2550);

    return () => {
      window.clearInterval(flipTimer);
      window.clearTimeout(logoTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, onFinish]);

  if (!visible) return null;

  const activeFrame = HERO_GALLERY[frameIdx];

  return (
    <div
      className={`marvel-intro-overlay ${phase === 'exit' ? 'exiting' : ''}`}
      role="dialog"
      aria-label="Marvel-style opening animation"
    >
      {/* Rapid-fire flipping comic pages backdrop */}
      <div className="marvel-flip-backdrop">
        <img
          src={activeFrame.src.replace(/\.(png|jpe?g)$/i, '.webp')}
          alt=""
          className="marvel-flip-img"
        />
        <div className="marvel-red-wash" />
        <div className="marvel-speedlines" />
      </div>

      {/* Center Marvel Studios Logo Slam */}
      <div className={`marvel-logo-stage ${phase !== 'flip' ? 'revealed' : ''}`}>
        <div className="marvel-kicker">HEALTHCARE INTEROPERABILITY STUDIOS</div>
        <div className="marvel-red-box">
          <span className="marvel-title-text">VIBIN GUEVARA</span>
        </div>
        <div className="marvel-subline">
          THE HEALTHCARE INTEROPERABILITY ARCHITECT • ISSUE #01
        </div>
      </div>

      <button
        type="button"
        className="marvel-skip-btn"
        onClick={onFinish}
      >
        SKIP INTRO <FastForward size={14} />
      </button>
    </div>
  );
};
