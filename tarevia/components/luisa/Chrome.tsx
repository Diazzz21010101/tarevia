'use client';

import { Music2, VolumeX } from 'lucide-react';
import HeartSeal from './HeartSeal';
import { ROMAN, SCENE_LABELS } from './content';

type ChromeProps = {
  scene: number;
  maxVisited: number;
  soundEnabled: boolean;
  onNavigate: (scene: number) => void;
  onToggleSound: () => void;
};

export default function Chrome({
  scene,
  maxVisited,
  soundEnabled,
  onNavigate,
  onToggleSound,
}: ChromeProps) {
  return (
    <>
      <a className="lv-skip-link" href="#lv-main">
        Saltar al contenido
      </a>

      <header className="lv-chrome">
        <div className="lv-brand">
          <span className="lv-brand-seal" aria-hidden="true">
            <HeartSeal decorative />
          </span>
          <span className="lv-brand-copy">
            <span className="lv-brand-name">Casa Vesper</span>
            <span className="lv-brand-sub">Correspondencia privada</span>
          </span>
        </div>

        <div className="lv-chrome-actions">
          <span className="lv-mobile-count" aria-hidden="true">
            {String(scene + 1).padStart(2, '0')} <i>/</i> 07
          </span>
          <button
            type="button"
            className={`lv-sound ${soundEnabled ? 'is-on' : ''}`}
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? 'Desactivar música ambiental y efectos de sonido'
                : 'Activar música ambiental y efectos de sonido'
            }
          >
            <span className="lv-sound-icon" aria-hidden="true">
              {soundEnabled ? (
                <span className="lv-equalizer">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                <VolumeX size={17} strokeWidth={1.6} />
              )}
            </span>
            <span className="lv-sound-label">{soundEnabled ? 'Sonido activo' : 'Activar sonido'}</span>
            <Music2 className="lv-sound-note" size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="lv-mobile-progress" aria-hidden="true">
        <span style={{ width: `${((scene + 1) / SCENE_LABELS.length) * 100}%` }} />
      </div>

      <nav className="lv-rail" aria-label="Capítulos de la carta">
        <span className="lv-rail-top" aria-hidden="true">
          <HeartSeal decorative />
        </span>
        {SCENE_LABELS.map((label, index) => {
          const isCurrent = index === scene;
          const isLocked = index > maxVisited;

          return (
            <button
              key={label}
              type="button"
              className={`lv-rail-item ${isCurrent ? 'is-current' : ''} ${isLocked ? 'is-locked' : ''}`}
              onClick={() => onNavigate(index)}
              disabled={isLocked || isCurrent}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`${ROMAN[index]}. ${label}${isLocked ? ' (bloqueado)' : ''}`}
            >
              <span className="lv-rail-mark" aria-hidden="true" />
              <span className="lv-rail-label">
                <i>{ROMAN[index]}</i>
                {label}
              </span>
            </button>
          );
        })}
        <span className="lv-rail-foot" aria-hidden="true">
          <i />
        </span>
      </nav>
    </>
  );
}
