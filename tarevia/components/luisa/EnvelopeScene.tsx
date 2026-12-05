'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import HeartSeal from './HeartSeal';
import type { SoundName } from './useSoundscape';

type EnvelopeSceneProps = {
  onOpened: () => void;
  onInteraction: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

export default function EnvelopeScene({ onOpened, onInteraction, playSfx, reduced }: EnvelopeSceneProps) {
  const [opening, setOpening] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const onOpenedRef = useRef(onOpened);

  useEffect(() => {
    onOpenedRef.current = onOpened;
  }, [onOpened]);

  useEffect(() => {
    if (!opening) return;

    const timers = [
      window.setTimeout(() => playSfx('wax'), reduced ? 80 : 440),
      window.setTimeout(() => playSfx('paper'), reduced ? 110 : 760),
      window.setTimeout(() => playSfx('sparkle'), reduced ? 130 : 1580),
      window.setTimeout(() => {
        setHasOpened(true);
        onOpenedRef.current();
      }, reduced ? 620 : 2700),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [opening, playSfx, reduced]);

  const openLetter = () => {
    if (opening) return;
    onInteraction();
    playSfx('paper');
    setOpening(true);
  };

  return (
    <section className="lv-scene lv-arrival" aria-labelledby="lv-arrival-title">
      <div className="lv-arrival-inner">
        <span className="lv-candle lv-candle--left" aria-hidden="true">
          <i className="lv-candle-flame" />
          <i className="lv-candle-wax" />
        </span>
        <span className="lv-candle lv-candle--right" aria-hidden="true">
          <i className="lv-candle-flame" />
          <i className="lv-candle-wax" />
        </span>

        <div className="lv-arrival-heading">
          <p className="lv-kicker">
            <span className="lv-kicker-line" aria-hidden="true" />
            Hogwarts · Correspondencia privada
            <span className="lv-kicker-line" aria-hidden="true" />
          </p>

          <h1 className="lv-arrival-title" id="lv-arrival-title" data-autofocus tabIndex={-1}>
            Una carta ha llegado
            <br />
            para ti, <span className="lv-arrival-name">Luisa</span>
            <span className="lv-arrival-dots" aria-hidden="true">...</span>
          </h1>

          <p className="lv-arrival-sub">Hay algo que quiero que descubras.</p>
        </div>

        <div className="lv-envelope-float">
          <div className="lv-envelope-stage">
            <button
              type="button"
              className={`lv-envelope ${opening ? 'is-open' : ''}`}
              onClick={openLetter}
              disabled={opening}
              aria-label="Abrir el sobre dirigido a Luisa"
            >
              <span className="lv-envelope-inner" aria-hidden="true">
                <span className="lv-env-back" />

                <span className="lv-env-letter">
                  <span className="lv-env-letter-crest">
                    <HeartSeal decorative />
                  </span>
                  <span className="lv-env-letter-brand">Hogwarts</span>
                  <span className="lv-env-letter-name">Luisa</span>
                  <span className="lv-env-letter-flourish">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="lv-env-letter-note">Para la persona que lo es todo.</span>
                </span>

                <span className="lv-env-front">
                  <span className="lv-env-fold lv-env-fold--left" />
                  <span className="lv-env-fold lv-env-fold--right" />
                  <span className="lv-env-fold lv-env-fold--bottom" />
                  <span className="lv-env-address">
                    <span className="lv-env-to">Para</span>
                    <span className="lv-env-name">Luisa</span>
                    <span className="lv-env-from">de quien te elige cada día · Duván</span>
                  </span>
                  <span className="lv-env-stamp">
                    <span className="lv-env-stamp-inner">
                      <HeartSeal decorative />
                      <span>27 · VIII<br />MMXXVI</span>
                    </span>
                  </span>
                  <span className="lv-env-postmark">HOGWARTS · N.º 100</span>
                </span>

                <span className="lv-env-flap">
                  <span className="lv-env-flap-shadow" />
                </span>

                <span className="lv-env-seal">
                  <span className="lv-seal-half lv-seal-half--left">
                    <HeartSeal decorative />
                  </span>
                  <span className="lv-seal-half lv-seal-half--right">
                    <HeartSeal decorative />
                  </span>
                  <span className="lv-seal-crack" />
                </span>
              </span>
            </button>
          </div>
        </div>

        <div className="lv-arrival-actions">
          <button
            type="button"
            className="lv-btn lv-btn--gold"
            onClick={hasOpened ? onOpened : openLetter}
            disabled={opening && !hasOpened}
          >
            {hasOpened ? 'Volver a la carta' : opening ? 'Abriendo la carta...' : 'Abrir mi carta'}
            {opening && !hasOpened ? (
              <ChevronDown size={17} strokeWidth={1.7} />
            ) : (
              <ArrowRight size={17} strokeWidth={1.7} />
            )}
          </button>

          <p className="lv-hint" role="status">
            {hasOpened
              ? 'La carta ya está abierta. Puedes volver a leerla cuando quieras.'
              : opening
                ? 'La cera está cediendo. La carta está saliendo del sobre.'
                : 'Toca el sobre o el botón. La carta se abrirá despacio.'}
          </p>
        </div>

        <p className="lv-arrival-foot" aria-hidden="true">
          <span />
          Solo para Luisa
          <span />
        </p>
      </div>
    </section>
  );
}
