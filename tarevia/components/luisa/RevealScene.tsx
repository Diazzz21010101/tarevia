'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import HeartSeal from './HeartSeal';
import { CONCEPT, REVEAL_NOTE } from './content';
import type { SoundName } from './useSoundscape';

type RevealSceneProps = {
  onContinue: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

type Phase = 'sealed' | 'opening' | 'revealed';

const SPARKS = Array.from({ length: 14 }, (_, index) => ({
  angle: (index / 14) * 360,
  distance: 84 + (index % 4) * 26,
  delay: (index % 5) * 0.06,
  size: 2 + (index % 3),
}));

export default function RevealScene({ onContinue, playSfx, reduced }: RevealSceneProps) {
  const [phase, setPhase] = useState<Phase>('sealed');
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase !== 'opening') return;

    const revealTimer = window.setTimeout(
      () => {
        setPhase('revealed');
        playSfx('chime');
      },
      reduced ? 380 : 1350,
    );
    const sparkTimer = window.setTimeout(() => playSfx('sparkle'), reduced ? 100 : 520);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(sparkTimer);
    };
  }, [phase, playSfx, reduced]);

  useEffect(() => {
    if (phase !== 'revealed') return;
    const timer = window.setTimeout(() => resultRef.current?.focus({ preventScroll: true }), 90);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const breakSeal = () => {
    if (phase !== 'sealed') return;
    playSfx('wax');
    setPhase('opening');
  };

  return (
    <section
      className="lv-scene lv-reveal-scene"
      aria-labelledby={phase === 'revealed' ? 'lv-result-title' : 'lv-reveal-title'}
    >
      <div className={`lv-reveal-stage ${phase === 'revealed' ? 'is-revealed' : ''}`}>
        {phase !== 'revealed' ? (
          <div className="lv-reveal-awaiting">
            <p className="lv-kicker">
              <span className="lv-kicker-line" aria-hidden="true" />
              Casa Vesper · Acta del corazón · N.º 100
              <span className="lv-kicker-line" aria-hidden="true" />
            </p>

            <h1 className="lv-reveal-intro" id="lv-reveal-title" data-autofocus tabIndex={-1}>
              El resultado de tu selección es
              <span className="lv-suspense" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </h1>

            <div className={`lv-reveal-seal ${phase === 'opening' ? 'is-opening' : ''}`}>
              <span className="lv-reveal-seal-halo" aria-hidden="true" />
              <span className="lv-reveal-seal-half lv-reveal-seal-half--left">
                <HeartSeal decorative />
              </span>
              <span className="lv-reveal-seal-half lv-reveal-seal-half--right">
                <HeartSeal decorative />
              </span>
              <span className="lv-reveal-seal-crack" aria-hidden="true" />
            </div>

            <button
              type="button"
              className="lv-btn lv-btn--gold lv-reveal-button"
              onClick={breakSeal}
              disabled={phase === 'opening'}
            >
              {phase === 'opening' ? 'El sello está cediendo...' : 'Romper el sello'}
              {phase === 'opening' ? <Sparkles size={17} strokeWidth={1.6} /> : <ArrowRight size={17} strokeWidth={1.7} />}
            </button>

            <p className="lv-hint">Respira. Lo que sigue ya lo sabía el corazón.</p>
          </div>
        ) : (
          <div className="lv-reveal-result" role="status" aria-live="assertive">
            <div className="lv-reveal-flash" aria-hidden="true" />
            {!reduced && (
              <div className="lv-reveal-sparks" aria-hidden="true">
                {SPARKS.map((spark, index) => (
                  <span
                    key={index}
                    style={{
                      '--angle': `${spark.angle}deg`,
                      '--distance': `${spark.distance}px`,
                      '--delay': `${spark.delay}s`,
                      '--spark-size': `${spark.size}px`,
                    } as React.CSSProperties}
                  />
                ))}
              </div>
            )}

            <p className="lv-kicker lv-result-kicker">
              <span className="lv-kicker-line" aria-hidden="true" />
              Casa Vesper · Acta del corazón · N.º 100
              <span className="lv-kicker-line" aria-hidden="true" />
            </p>

            <span className="lv-result-stamp" aria-hidden="true">
              <HeartSeal decorative />
            </span>

            <h2 className="lv-result-title" id="lv-result-title" ref={resultRef} tabIndex={-1}>
              ¡Has sido
              <span>seleccionada!</span>
            </h2>

            <span className="lv-result-rule" aria-hidden="true">
              <i />
              <HeartSeal decorative />
              <i />
            </span>

            <blockquote className="lv-result-quote">{CONCEPT}</blockquote>
            <p className="lv-result-note">{REVEAL_NOTE}</p>

            <button type="button" className="lv-btn lv-btn--gold" onClick={onContinue}>
              Leer las razones de tu selección
              <ArrowRight size={17} strokeWidth={1.7} />
            </button>

            <p className="lv-result-foot" aria-hidden="true">
              Decretado por un corazón que no necesita segunda opinión.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
