'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type SoundName = 'paper' | 'wax' | 'chime' | 'stamp' | 'page' | 'sparkle';

type AudioRefs = {
  context: AudioContext;
  effects: GainNode;
  noise: AudioBuffer;
};

function makeNoise(context: AudioContext) {
  const length = Math.floor(context.sampleRate * 0.9);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const channel = buffer.getChannelData(0);

  for (let index = 0; index < length; index += 1) {
    channel[index] = Math.random() * 2 - 1;
  }

  return buffer;
}

export function useSoundscape() {
  const [enabled, setEnabled] = useState(false);
  const audioRef = useRef<AudioRefs | null>(null);
  const enabledRef = useRef(false);
  const musicRef = useRef<HTMLAudioElement | null>(null);

  const ensureAudio = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (audioRef.current) return audioRef.current;

    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return null;

    const context = new AudioContextClass();
    const master = context.createGain();
    master.gain.value = 0.82;
    master.connect(context.destination);
    const effects = context.createGain();
    effects.gain.value = 0.72;
    effects.connect(master);

    const audio: AudioRefs = { context, effects, noise: makeNoise(context) };
    audioRef.current = audio;
    return audio;
  }, []);

  const ensureMusic = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (musicRef.current) return musicRef.current;

    const music = new Audio('/audio/hedwigs-theme.mp3');
    music.loop = true;
    music.preload = 'metadata';
    music.volume = 0.28;
    musicRef.current = music;
    return music;
  }, []);

  const startMusic = useCallback(() => {
    const music = ensureMusic();
    if (!music) return;
    enabledRef.current = true;
    setEnabled(true);
    void music.play().catch(() => {
      enabledRef.current = false;
      setEnabled(false);
    });
  }, [ensureMusic]);

  const toggle = useCallback(() => {
    const music = ensureMusic();
    if (!music) return;

    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    if (next) {
      void music.play().catch(() => {
        enabledRef.current = false;
        setEnabled(false);
      });
    } else {
      music.pause();
    }
  }, [ensureMusic]);

  const playSfx = useCallback((name: SoundName) => {
    const audio = ensureAudio();
    if (!audio || !enabledRef.current) return;

    void audio.context.resume();
    const { context, effects, noise } = audio;
    const now = context.currentTime;

    const playNoise = (duration: number, frequency: number, volume: number, type: BiquadFilterType = 'bandpass') => {
      const source = context.createBufferSource();
      source.buffer = noise;
      const filter = context.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      filter.Q.value = 0.7;
      const gain = context.createGain();
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(effects);
      source.start(now);
      source.stop(now + duration + 0.05);
    };

    const playTone = (frequency: number, endFrequency: number, duration: number, volume: number, type: OscillatorType = 'sine', delay = 0) => {
      const oscillator = context.createOscillator();
      oscillator.type = type;
      const start = now + delay;
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(endFrequency, 1), start + duration * 0.7);
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain);
      gain.connect(effects);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.05);
    };

    switch (name) {
      case 'paper':
        playNoise(0.45, 1450, 0.16);
        playNoise(0.22, 2400, 0.08, 'highpass');
        break;
      case 'wax':
        playNoise(0.11, 2100, 0.23, 'highpass');
        playTone(170, 55, 0.22, 0.17, 'triangle');
        playTone(820, 300, 0.12, 0.06, 'sine', 0.02);
        break;
      case 'chime':
        playTone(659.25, 659.25, 2.6, 0.075);
        playTone(987.77, 987.77, 2.1, 0.036, 'sine', 0.13);
        playTone(1318.5, 1318.5, 1.7, 0.018, 'sine', 0.24);
        break;
      case 'stamp':
        playTone(105, 42, 0.32, 0.21);
        playNoise(0.14, 400, 0.14, 'lowpass');
        break;
      case 'page':
        playNoise(0.55, 1100, 0.1);
        playNoise(0.32, 2600, 0.04, 'highpass');
        break;
      case 'sparkle':
        playTone(783.99, 783.99, 1.9, 0.045);
        playTone(1046.5, 1046.5, 1.6, 0.03, 'sine', 0.1);
        playTone(1318.5, 1318.5, 1.3, 0.02, 'sine', 0.2);
        playNoise(0.3, 3200, 0.035, 'highpass');
        break;
      default:
        break;
    }
  }, [ensureAudio]);

  useEffect(() => {
    return () => {
      musicRef.current?.pause();
      musicRef.current = null;
      if (audioRef.current) {
        void audioRef.current.context.close();
        audioRef.current = null;
      }
    };
  }, []);

  return { enabled, toggle, startMusic, playSfx };
}
