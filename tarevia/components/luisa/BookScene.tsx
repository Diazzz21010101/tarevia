'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import HeartSeal from './HeartSeal';
import { CONDITIONS, CONDITIONS_WARNING, ROMAN } from './content';
import type { SoundName } from './useSoundscape';

type BookSceneProps = {
  onContinue: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

type BookPhase = 'closed' | 'opening' | 'open';

export default function BookScene({ onContinue, playSfx, reduced }: BookSceneProps) {
  const [phase, setPhase] = useState<BookPhase>('closed');
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase !== 'opening') return;

    const pageTimer = window.setTimeout(() => playSfx('page'), reduced ? 100 : 460);
    const sparkleTimer = window.setTimeout(() => playSfx('sparkle'), reduced ? 160 : 720);
    const openTimer = window.setTimeout(
      () => {
        setPhase('open');
        playSfx('chime');
      },
      reduced ? 360 : 1250,
    );

    return () => {
      window.clearTimeout(pageTimer);
      window.clearTimeout(sparkleTimer);
      window.clearTimeout(openTimer);
    };
  }, [phase, playSfx, reduced]);

  useEffect(() => {
    if (phase !== 'open') return;
    const timer = window.setTimeout(
      () => titleRef.current?.focus({ preventScroll: true }),
      reduced ? 40 : 260,
    );
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  const openBook = () => {
    if (phase !== 'closed') return;
    playSfx('wax');
    setPhase('opening');
  };

  return (
    <section className="lv-scene lv-book-scene" aria-labelledby="lv-book-title">
      <div className="lv-book-scene-inner">
        <header className="lv-scene-head">
          <p className="lv-kicker">
            <span className="lv-kicker-line" aria-hidden="true" />
            Casa Vesper · Capítulo V
            <span className="lv-kicker-line" aria-hidden="true" />
          </p>
          <h1 className="lv-scene-title" id="lv-book-title" data-autofocus tabIndex={-1}>
            El <em>nombramiento</em>
          </h1>
          <p className="lv-scene-lead">
            Ningún nombramiento está completo sin sus condiciones. El libro las guarda todas.
          </p>
        </header>

        {phase !== 'open' ? (
          <div className={`lv-book-stage ${phase === 'opening' ? 'is-opening' : ''}`}>
            <span className="lv-book-aura" aria-hidden="true" />

            <button
              type="button"
              className={`lv-tome ${phase === 'opening' ? 'is-opening' : ''}`}
              onClick={openBook}
              disabled={phase === 'opening'}
              aria-label="Abrir el Libro de Nombramientos"
            >
              <span className="lv-tome-pages" aria-hidden="true" />
              <span className="lv-tome-cover" aria-hidden="true">
                <span className="lv-tome-spine" />
                <span className="lv-tome-frame" />
                <span className="lv-tome-corner lv-tome-corner--tl" />
                <span className="lv-tome-corner lv-tome-corner--tr" />
                <span className="lv-tome-corner lv-tome-corner--bl" />
                <span className="lv-tome-corner lv-tome-corner--br" />
                <span className="lv-tome-kicker">Casa Vesper</span>
                <span className="lv-tome-emblem">
                  <HeartSeal decorative />
                </span>
                <span className="lv-tome-title">
                  Libro de
                  <br />
                  Nombramientos
                </span>
                <span className="lv-tome-rule">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="lv-tome-meta">Acta del corazón · N.º 100</span>
                <span className="lv-tome-year">MMXXVI</span>
                <span className="lv-tome-ribbon" />
              </span>
              <span className="lv-tome-sheen" aria-hidden="true" />
            </button>

            <div className="lv-scene-actions lv-book-actions">
              <button
                type="button"
                className="lv-btn lv-btn--gold"
                onClick={openBook}
                disabled={phase === 'opening'}
              >
                {phase === 'opening' ? 'Abriendo el libro...' : 'Abrir el libro'}
                {phase === 'opening' ? (
                  <Sparkles size={17} strokeWidth={1.6} />
                ) : (
                  <ArrowRight size={17} strokeWidth={1.7} />
                )}
              </button>
              <p className="lv-hint" aria-live="polite">
                {phase === 'opening'
                  ? 'El cuero está cediendo. Las páginas reconocen tu nombre.'
                  : 'Toca el libro. Está cerrado con un sello que solo tú puedes abrir.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="lv-book-open-wrap">
            <article className="lv-book-open">
              <span className="lv-book-gutter" aria-hidden="true" />
              <span className="lv-book-edge" aria-hidden="true" />

              <div className="lv-book-page lv-book-page--left">
                <p className="lv-book-page-kicker">Casa Vesper · Registro del corazón</p>
                <h2 className="lv-book-page-title" ref={titleRef} tabIndex={-1}>
                  Carta de derechos
                  <span>del corazón</span>
                </h2>
                <p className="lv-book-intro">
                  Desde este momento, y sin fecha de caducidad, tu nombramiento incluye los siguientes
                  artículos.
                </p>

                <div className="lv-book-wax" aria-hidden="true">
                  <HeartSeal decorative />
                </div>

                <div className="lv-book-warning">
                  <AlertCircle size={18} strokeWidth={1.7} aria-hidden="true" />
                  <p>{CONDITIONS_WARNING}</p>
                </div>
              </div>

              <div className="lv-book-page lv-book-page--right">
                <div className="lv-book-list-head" aria-hidden="true">
                  <span>Artículos del corazón</span>
                  <span>I — VII</span>
                </div>

                <ol className="lv-book-list">
                  {CONDITIONS.map((condition, index) => (
                    <li key={condition}>
                      <span className="lv-book-list-number" aria-hidden="true">
                        {ROMAN[index]}
                      </span>
                      <p>{condition}</p>
                    </li>
                  ))}
                </ol>

                <footer className="lv-book-page-footer">
                  <span className="lv-book-registered">
                    Registrado en el libro
                    <strong>de los días que todavía nos esperan.</strong>
                  </span>
                  <span className="lv-book-stamp" aria-hidden="true">
                    <HeartSeal decorative />
                    <i>Sello mayor</i>
                  </span>
                </footer>
              </div>
            </article>

            <div className="lv-scene-actions">
              <button type="button" className="lv-btn lv-btn--gold" onClick={onContinue}>
                Continuar a los cien días
                <ArrowRight size={17} strokeWidth={1.7} />
              </button>
              <p className="lv-hint">Hay una fecha que lleva cien días esperando por ti.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
