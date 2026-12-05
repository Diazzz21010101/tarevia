'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Lock, Plus } from 'lucide-react';
import HeartSeal from './HeartSeal';
import { REASONS, ROMAN } from './content';
import type { SoundName } from './useSoundscape';

type ReasonsSceneProps = {
  onContinue: () => void;
  playSfx: (sound: SoundName) => void;
  reduced: boolean;
};

export default function ReasonsScene({ onContinue, playSfx, reduced }: ReasonsSceneProps) {
  const [opened, setOpened] = useState<boolean[]>(() => REASONS.map(() => false));
  const celebrated = useRef(false);
  const openedCount = opened.filter(Boolean).length;
  const allOpened = openedCount === REASONS.length;

  useEffect(() => {
    if (!allOpened || celebrated.current) return;
    celebrated.current = true;
    playSfx('chime');
  }, [allOpened, playSfx]);

  const openCard = (index: number) => {
    if (opened[index]) return;
    playSfx('paper');
    setOpened((current) => current.map((value, cardIndex) => (cardIndex === index ? true : value)));
  };

  const openAll = () => {
    if (allOpened) return;
    playSfx('page');
    setOpened(REASONS.map(() => true));
  };

  return (
    <section className="lv-scene lv-reasons-scene" aria-labelledby="lv-reasons-title">
      <div className="lv-reasons-inner">
        <header className="lv-scene-head">
          <p className="lv-kicker">
            <span className="lv-kicker-line" aria-hidden="true" />
            Casa Vesper · Anexo del corazón
            <span className="lv-kicker-line" aria-hidden="true" />
          </p>
          <h1 className="lv-scene-title" id="lv-reasons-title" data-autofocus tabIndex={-1}>
            Las razones de <em>tu selección</em>
          </h1>
          <p className="lv-scene-lead">
            Siete cartas, siete razones. Ábrelas una a una y quédate con la que más se parezca a lo que sientes.
          </p>
        </header>

        <div className="lv-reasons-toolbar">
          <p className="lv-reasons-count" aria-live="polite">
            <span>{String(openedCount).padStart(2, '0')}</span>
            de 07 razones descubiertas
          </p>

          <div className="lv-reason-dots" aria-hidden="true">
            {REASONS.map((_, index) => (
              <i key={index} className={opened[index] ? 'is-open' : ''} />
            ))}
          </div>

          <button type="button" className="lv-text-button" onClick={openAll} disabled={allOpened}>
            {allOpened ? 'Todas abiertas' : 'Abrir todas'}
          </button>
        </div>

        <ol className={`lv-reasons-grid ${reduced ? 'is-reduced' : ''}`}>
          {REASONS.map((reason, index) => {
            const isOpen = opened[index];

            return (
              <li key={reason} className={`lv-reason-card ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="lv-reason-toggle"
                  onClick={() => openCard(index)}
                  aria-expanded={isOpen}
                  aria-controls={`lv-reason-body-${index}`}
                >
                  <span className="lv-reason-top" aria-hidden="true">
                    <span className="lv-reason-numeral">{ROMAN[index]}</span>
                    <span className="lv-reason-mark">
                      <HeartSeal decorative />
                    </span>
                  </span>
                  <span className="lv-reason-name">
                    {isOpen ? 'Razón descubierta' : 'Una razón para ti'}
                  </span>
                  <span className="lv-reason-action">
                    {isOpen ? (
                      <>
                        <Check size={12} strokeWidth={2} aria-hidden="true" />
                        Abierta
                      </>
                    ) : (
                      <>
                        <Plus size={12} strokeWidth={2} aria-hidden="true" />
                        Abrir
                      </>
                    )}
                  </span>
                </button>

                <div
                  className="lv-reason-body"
                  id={`lv-reason-body-${index}`}
                  aria-hidden={!isOpen}
                >
                  <div className="lv-reason-body-inner">
                    <span className="lv-reason-quote" aria-hidden="true">
                      “
                    </span>
                    <p>{reason}</p>
                    <span className="lv-reason-flourish" aria-hidden="true">
                      <i />
                      <HeartSeal decorative />
                      <i />
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="lv-scene-actions lv-reasons-actions">
          <button
            type="button"
            className="lv-btn lv-btn--gold"
            onClick={onContinue}
            disabled={!allOpened}
          >
            {allOpened ? 'Continuar al nombramiento' : `Faltan ${REASONS.length - openedCount} razones`}
            {allOpened ? (
              <ArrowRight size={17} strokeWidth={1.7} />
            ) : (
              <Lock size={15} strokeWidth={1.7} />
            )}
          </button>
          <p className="lv-hint" aria-live="polite">
            {allOpened
              ? 'El libro ya está esperando tu nombre.'
              : 'Abre las siete cartas para descubrir el siguiente capítulo.'}
          </p>
        </div>
      </div>
    </section>
  );
}
