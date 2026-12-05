'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight, CalendarHeart, Clock } from 'lucide-react';
import HeartSeal from './HeartSeal';
import ProgressiveText from './ProgressiveText';
import { DAYS_PARAGRAPHS, SPECIAL_DATE, SPECIAL_TIME } from './content';
import type { SoundName } from './useSoundscape';

type AnniversarySceneProps = {
  onContinue: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

const DIAL_TICKS = Array.from({ length: 100 }, (_, index) => index);

const PARAGRAPHS = DAYS_PARAGRAPHS.map((text) => ({ text }));

export default function AnniversaryScene({ onContinue, playSfx, reduced }: AnniversarySceneProps) {
  const [days, setDays] = useState(0);

  useEffect(() => {
    if (reduced) {
      setDays(100);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const duration = 2600;

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDays(Math.round(eased * 100));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reduced]);

  useEffect(() => {
    if (days !== 100) return;
    const timer = window.setTimeout(() => playSfx('chime'), 320);
    return () => window.clearTimeout(timer);
  }, [days, playSfx]);

  return (
    <section className="lv-scene lv-anniversary-scene" aria-labelledby="lv-anniversary-title">
      <div className="lv-anniversary-inner">
        <div className="lv-anniversary-dial-wrap">
          <div className="lv-day-dial" aria-hidden="true">
            <span className="lv-dial-glow" />
            <span className="lv-dial-halo" />
            <span className="lv-dial-ticks">
              {DIAL_TICKS.map((tick) => (
                <i
                  key={tick}
                  className={tick % 25 === 0 ? 'is-quarter' : tick % 5 === 0 ? 'is-major' : ''}
                  style={{ '--tick': tick } as CSSProperties}
                />
              ))}
            </span>
            <span className="lv-dial-orbit">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="lv-dial-core">
              <span className="lv-dial-heart">
                <HeartSeal decorative />
              </span>
              <span className="lv-dial-number">{days}</span>
              <span className="lv-dial-word">días</span>
              <span className="lv-dial-roman">Casa Vesper · MMXXVI</span>
            </span>
          </div>
          <p className="lv-sr-only">Cien días.</p>
          <span className="lv-dial-caption" aria-hidden="true">
            Cien veces elegirte.
          </span>
        </div>

        <div className="lv-anniversary-copy">
          <p className="lv-kicker">
            <span className="lv-kicker-line" aria-hidden="true" />
            Casa Vesper · Capítulo VI
            <span className="lv-kicker-line" aria-hidden="true" />
          </p>

          <h1 className="lv-scene-title" id="lv-anniversary-title" data-autofocus tabIndex={-1}>
            Cien días <em>eligiéndote</em>
          </h1>

          <ProgressiveText
            paragraphs={PARAGRAPHS}
            skip={reduced}
            startDelay={720}
            step={26}
            className="lv-anniversary-text"
          />

          <div className="lv-anniversary-date">
            <span className="lv-date-icon" aria-hidden="true">
              <CalendarHeart size={20} strokeWidth={1.5} />
            </span>
            <span className="lv-date-copy">
              <small>Nuestro día cien</small>
              <strong>{SPECIAL_DATE}</strong>
            </span>
            <span className="lv-date-time">
              <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
              <b>{SPECIAL_TIME}</b>
            </span>
          </div>

          <div className="lv-scene-actions lv-anniversary-actions">
            <button type="button" className="lv-btn lv-btn--gold" onClick={onContinue}>
              Abrir la última carta
              <ArrowRight size={17} strokeWidth={1.7} />
            </button>
            <p className="lv-hint">Todavía queda una página por leer.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
