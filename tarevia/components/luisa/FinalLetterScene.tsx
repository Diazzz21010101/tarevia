'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, Feather, RotateCcw } from 'lucide-react';
import HeartSeal from './HeartSeal';
import ProgressiveText from './ProgressiveText';
import { FINAL_PARAGRAPHS, countWords } from './content';
import type { SoundName } from './useSoundscape';

type FinalLetterSceneProps = {
  onRestart: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

const START_DELAY = 520;
const WRITING_STEP = 22;
const SIGNATURE_DELAY = START_DELAY + countWords(FINAL_PARAGRAPHS) * WRITING_STEP + 650;

export default function FinalLetterScene({ onRestart, playSfx, reduced }: FinalLetterSceneProps) {
  const [skip, setSkip] = useState(false);
  const completeRef = useRef<HTMLSpanElement>(null);
  const skippedByUser = useRef(false);
  const letterComplete = skip || reduced;
  const signatureVisible = letterComplete;

  useEffect(() => {
    if (!skip || !skippedByUser.current) return;
    const timer = window.setTimeout(() => completeRef.current?.focus({ preventScroll: true }), 50);
    return () => window.clearTimeout(timer);
  }, [skip]);

  const showEverything = () => {
    if (skip) return;
    playSfx('page');
    skippedByUser.current = true;
    setSkip(true);
  };

  return (
    <section className="lv-scene lv-final-scene" aria-labelledby="lv-final-title">
      <div className="lv-final-wrap">
        <article
          className={`lv-paper lv-final-letter ${signatureVisible ? 'is-signature-visible' : ''}`}
          style={{ '--lv-sign-delay': `${SIGNATURE_DELAY}ms` } as CSSProperties}
        >
          <span className="lv-corner lv-corner--tl" aria-hidden="true" />
          <span className="lv-corner lv-corner--tr" aria-hidden="true" />
          <span className="lv-corner lv-corner--bl" aria-hidden="true" />
          <span className="lv-corner lv-corner--br" aria-hidden="true" />

          <header className="lv-paper-header">
            <span className="lv-paper-brand">Hogwarts</span>
            <span className="lv-paper-rule" aria-hidden="true">
              <i />
              <HeartSeal decorative />
              <i />
            </span>
            <span className="lv-paper-ref">Última carta de admisión · N.º 100</span>
          </header>

          <p className="lv-final-kicker">La última página de esta carta</p>
          <h1 className="lv-final-title" id="lv-final-title" data-autofocus tabIndex={-1}>
            La última carta
          </h1>
          <p className="lv-final-salutation">Para ti, Luisa:</p>

          <ProgressiveText
            paragraphs={FINAL_PARAGRAPHS}
            skip={letterComplete}
            startDelay={START_DELAY}
            step={WRITING_STEP}
            className="lv-final-prose"
          />

          <div className="lv-letter-tools">
            {letterComplete ? (
              <span className="lv-letter-complete" ref={completeRef} tabIndex={-1}>
                <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                Carta completa
              </span>
            ) : (
              <>
                <span className="lv-letter-writing" aria-hidden="true">
                  <Feather size={14} strokeWidth={1.5} />
                  La pluma todavía está escribiendo…
                </span>
                <button type="button" className="lv-text-button" onClick={showEverything}>
                  Mostrar toda la carta
                </button>
              </>
            )}
          </div>

          <footer className="lv-final-signature">
            <div className="lv-signature-block">
              <span className="lv-signature-label">Con todo mi amor,</span>
              <span className="lv-signature-name" aria-hidden="true">
                Duván
              </span>
              <span className="lv-sr-only">Firmado por Duván.</span>
              <svg
                className="lv-signature-flourish"
                viewBox="0 0 330 54"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  pathLength={1}
                  d="M8 39c24-18 47-24 68-17 18 6 10 20-3 18-14-2-12-16 8-23 22-8 47-9 58-2 10 6 2 17-10 15-13-2 3-17 30-18 18-1 34 5 45 3 9-2 16-7 23-13"
                />
                <path
                  pathLength={1}
                  d="M252 38c15-6 31-8 48-4 8 2 14 5 21 10"
                  className="lv-signature-flourish-tail"
                />
              </svg>
              <span className="lv-signature-sub">Quien te elige todos los días.</span>
            </div>

            <span className="lv-signature-seal" aria-hidden="true">
              <HeartSeal decorative />
              <i>Fin</i>
            </span>
          </footer>

          <div className="lv-final-letter-foot" aria-hidden="true">
            <span />
            Hogwarts · Correspondencia privada
            <span />
          </div>
        </article>

        <div className="lv-scene-actions lv-final-actions">
          <button type="button" className="lv-btn lv-btn--gold" onClick={onRestart}>
            <RotateCcw size={16} strokeWidth={1.7} />
            Volver a leer la carta
          </button>
          <p className="lv-hint">Desde el sobre, con la misma emoción del primer día.</p>
        </div>
      </div>
    </section>
  );
}
