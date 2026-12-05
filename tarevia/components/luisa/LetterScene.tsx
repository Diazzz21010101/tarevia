'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Feather } from 'lucide-react';
import HeartSeal from './HeartSeal';
import ProgressiveText from './ProgressiveText';
import { LETTER_PARAGRAPHS } from './content';
import type { SoundName } from './useSoundscape';

type LetterSceneProps = {
  onContinue: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

export default function LetterScene({ onContinue, playSfx, reduced }: LetterSceneProps) {
  const [skip, setSkip] = useState(false);
  const completeRef = useRef<HTMLSpanElement>(null);
  const skippedByUser = useRef(false);
  const letterComplete = skip || reduced;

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
    <section className="lv-scene lv-letter-scene" aria-labelledby="lv-letter-title">
      <div className="lv-letter-wrap">
        <article className="lv-paper lv-letter">
          <span className="lv-corner lv-corner--tl" aria-hidden="true" />
          <span className="lv-corner lv-corner--tr" aria-hidden="true" />
          <span className="lv-corner lv-corner--bl" aria-hidden="true" />
          <span className="lv-corner lv-corner--br" aria-hidden="true" />

          <header className="lv-paper-header">
            <span className="lv-paper-brand">Casa Vesper</span>
            <span className="lv-paper-rule" aria-hidden="true">
              <i />
              <HeartSeal decorative />
              <i />
            </span>
            <span className="lv-paper-ref">Acta de selección · N.º 100</span>
          </header>

          <h1 className="lv-letter-greeting" id="lv-letter-title" data-autofocus tabIndex={-1}>
            Querida Luisa:
          </h1>

          <ProgressiveText
            paragraphs={LETTER_PARAGRAPHS}
            skip={letterComplete}
            startDelay={620}
            step={27}
            className="lv-letter-prose"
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

          <footer className="lv-letter-footer">
            <span className="lv-letter-signoff">Con la tinta de un corazón que ya eligió.</span>
            <span className="lv-letter-mark" aria-hidden="true">
              <HeartSeal decorative />
            </span>
          </footer>
        </article>

        <div className="lv-scene-actions">
          <button type="button" className="lv-btn lv-btn--gold" onClick={onContinue}>
            Continuar
            <ArrowRight size={17} strokeWidth={1.7} />
          </button>
          <p className="lv-hint">Falta que el corazón pronuncie su veredicto.</p>
        </div>
      </div>
    </section>
  );
}
