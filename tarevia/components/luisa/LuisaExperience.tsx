'use client';

import { useEffect, useRef, useState } from 'react';
import AmbientParticles from './AmbientParticles';
import AnniversaryScene from './AnniversaryScene';
import BookScene from './BookScene';
import Chrome from './Chrome';
import FinalLetterScene from './FinalLetterScene';
import HeartSeal from './HeartSeal';
import LetterScene from './LetterScene';
import ReasonsScene from './ReasonsScene';
import RevealScene from './RevealScene';
import EnvelopeScene from './EnvelopeScene';
import { SCENE_LABELS } from './content';
import { useReducedMotion } from './useReducedMotion';
import { useSoundscape } from './useSoundscape';

const makeInitialVisited = () => SCENE_LABELS.map((_, index) => index === 0);

export default function LuisaExperience() {
  const [scene, setScene] = useState(0);
  const [maxVisited, setMaxVisited] = useState(0);
  const [visited, setVisited] = useState<boolean[]>(makeInitialVisited);
  const [veil, setVeil] = useState(false);
  const [changing, setChanging] = useState(false);
  const [generation, setGeneration] = useState(0);
  const reduced = useReducedMotion();
  const { enabled: soundEnabled, toggle: toggleSound, startMusic, playSfx } = useSoundscape();

  const mainRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const firstRender = useRef(true);

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
    };
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const timer = window.setTimeout(
      () => {
        const activeScene = mainRef.current?.querySelector<HTMLElement>(
          '.lv-scene-slot:not([hidden]) [data-autofocus]',
        );
        activeScene?.focus({ preventScroll: true });
      },
      reduced ? 80 : 680,
    );

    return () => window.clearTimeout(timer);
  }, [scene, generation, reduced]);

  const schedule = (action: () => void, delay: number) => {
    const timer = window.setTimeout(() => {
      timers.current = timers.current.filter((stored) => stored !== timer);
      action();
    }, delay);
    timers.current.push(timer);
  };

  const swapTo = (next: number, reset = false) => {
    setScene(next);
    setMaxVisited((current) => Math.max(reset ? 0 : current, next));
    setVisited((current) => {
      if (reset) return makeInitialVisited();
      if (current[next]) return current;
      const copy = [...current];
      copy[next] = true;
      return copy;
    });
    if (reset) setGeneration((current) => current + 1);
    setVeil(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const navigate = (next: number) => {
    if (changing || next === scene || next < 0 || next >= SCENE_LABELS.length) return;

    playSfx(next > scene ? 'page' : 'paper');
    setChanging(true);
    setVeil(true);
    schedule(() => swapTo(next), reduced ? 90 : 430);
    schedule(() => setChanging(false), reduced ? 220 : 1180);
  };

  const restart = () => {
    if (changing) return;

    playSfx('page');
    setChanging(true);
    setVeil(true);
    schedule(() => swapTo(0, true), reduced ? 90 : 430);
    schedule(() => setChanging(false), reduced ? 220 : 1180);
  };

  const renderScene = (index: number) => {
    switch (index) {
      case 0:
        return <EnvelopeScene onOpened={() => navigate(1)} onInteraction={startMusic} playSfx={playSfx} reduced={reduced} />;
      case 1:
        return <LetterScene onContinue={() => navigate(2)} playSfx={playSfx} reduced={reduced} />;
      case 2:
        return <RevealScene onContinue={() => navigate(3)} playSfx={playSfx} reduced={reduced} />;
      case 3:
        return <ReasonsScene onContinue={() => navigate(4)} playSfx={playSfx} reduced={reduced} />;
      case 4:
        return <BookScene onContinue={() => navigate(5)} playSfx={playSfx} reduced={reduced} />;
      case 5:
        return <AnniversaryScene onContinue={() => navigate(6)} playSfx={playSfx} reduced={reduced} />;
      case 6:
        return <FinalLetterScene onRestart={restart} playSfx={playSfx} reduced={reduced} />;
      default:
        return null;
    }
  };

  return (
    <div className={`lv-experience ${reduced ? 'is-reduced-motion' : ''}`}>
      <div className="lv-backdrop" aria-hidden="true">
        <span className="lv-backdrop-glow lv-backdrop-glow--warm" />
        <span className="lv-backdrop-glow lv-backdrop-glow--wine" />
        <span className="lv-backdrop-arch" />
        <span className="lv-backdrop-rule lv-backdrop-rule--left" />
        <span className="lv-backdrop-rule lv-backdrop-rule--right" />
      </div>

      <AmbientParticles />

      <Chrome
        scene={scene}
        maxVisited={maxVisited}
        soundEnabled={soundEnabled}
        onNavigate={navigate}
        onToggleSound={toggleSound}
      />

      <p className="lv-sr-only" role="status" aria-live="polite">
        Capítulo {scene + 1} de {SCENE_LABELS.length}: {SCENE_LABELS[scene]}.
      </p>

      <main className="lv-main" id="lv-main" ref={mainRef} tabIndex={-1} aria-busy={changing}>
        <div className="lv-scenes">
          {SCENE_LABELS.map((label, index) =>
            visited[index] ? (
              <div
                key={`${generation}-${label}`}
                className="lv-scene-slot"
                hidden={index !== scene}
                data-scene-slot={index}
              >
                {renderScene(index)}
              </div>
            ) : null,
          )}
        </div>
      </main>

      <div className="lv-footnote" aria-hidden="true">
        <span />
        Hogwarts · Para Luisa · N.º 100
        <span />
      </div>

      <div className={`lv-veil ${veil ? 'is-active' : ''}`} aria-hidden="true">
        <span className="lv-veil-glow" />
        <span className="lv-veil-seal">
          <HeartSeal decorative />
        </span>
        <span className="lv-veil-line" />
      </div>
    </div>
  );
}
