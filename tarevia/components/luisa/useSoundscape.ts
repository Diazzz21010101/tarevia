'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type SoundName = 'paper' | 'wax' | 'chime' | 'stamp' | 'page' | 'sparkle';

type AudioRefs = {
  context: AudioContext;
  music: GainNode;
  effects: GainNode;
  noise: AudioBuffer;
};

const BELL_NOTES = [523.25, 659.25, 783.99, 880];

function makeNoise(context: AudioContext) {
  const length = Math.floor(context.sampleRate * 0.9);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const channel = buffer.getChannelData(0);

  for (let index = 0; index < length; index += 1) {
    channel[index] = Math.random() * 2 - 1;
  }

  return buffer;
}

function fadeTo(context: AudioContext, gain: GainNode, value: number, duration: number) {
  const now = context.currentTime;
  const safeValue = Math.max(value, 0.0001);
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
  gain.gain.exponentialRampToValueAtTime(safeValue, now + duration);
}

export function useSoundscape() {
  const [enabled, setEnabled] = useState(false);
  const audioRef = useRef<AudioRefs | null>(null);
  const enabledRef = useRef(false);
  const bellTimerRef = useRef<number | null>(null);

  const ensureAudio = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (audioRef.current) return audioRef.current;

    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return null;

    const context = new AudioContextClass();
    const master = context.createGain();
    master.gain.value = 0.82;
    master.connect(context.destination);

    const music = context.createGain();
    music.gain.value = 0.0001;
    music.connect(master);

    const effects = context.createGain();
    effects.gain.value = 0.72;
    effects.connect(master);

    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 940;
    filter.Q.value = 0.8;

    const padGain = context.createGain();
    padGain.gain.value = 0.58;
    filter.connect(padGain);
    padGain.connect(music);

    const delay = context.createDelay(2);
    delay.delayTime.value = 0.46;
    const feedback = context.createGain();
    feedback.gain.value = 0.3;
    const wet = context.createGain();
    wet.gain.value = 0.28;
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(music);

    const lfo = context.createOscillator();
    lfo.frequency.value = 0.045;
    const lfoDepth = context.createGain();
    lfoDepth.gain.value = 165;
    lfo.connect(lfoDepth);
    lfoDepth.connect(filter.frequency);
    lfo.start();

    [110, 164.81, 220, 329.63].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = index % 2 === 0 ? 'sine' : 'triangle';
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index % 2 === 0 ? -4 : 4;

      const voice = context.createGain();
      voice.gain.value = index === 0 ? 0.085 : 0.038;
      oscillator.connect(voice);
      voice.connect(filter);
      oscillator.start();
    });

    const audio: AudioRefs = {
      context,
      music,
      effects,
      noise: makeNoise(context),
    };

    audioRef.current = audio;
    return audio;
  }, []);

  const ringBell = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !enabledRef.current || audio.context.state !== 'running') return;

    const { context, music } = audio;
    const now = context.currentTime;
    const note = BELL_NOTES[Math.floor(Math.random() * BELL_NOTES.length)];

    [1, 2.01].forEach((ratio, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = note * ratio;

      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.055 : 0.018, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (index === 0 ? 3.8 : 2.6));

      const filter = context.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1800;

      oscillator.connect(gain);
      gain.connect(filter);
      filter.connect(music);
      oscillator.start(now);
      oscillator.stop(now + 4);
    });
  }, []);

  const toggle = useCallback(() => {
    const audio = ensureAudio();
    if (!audio) return;

    void audio.context.resume();
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);

    fadeTo(audio.context, audio.music, next ? 0.34 : 0.0001, next ? 1.7 : 0.9);

    if (next) {
      window.setTimeout(() => ringBell(), 900);
      if (bellTimerRef.current) window.clearInterval(bellTimerRef.current);
      bellTimerRef.current = window.setInterval(() => ringBell(), 13500);
    } else if (bellTimerRef.current) {
      window.clearInterval(bellTimerRef.current);
      bellTimerRef.current = null;
    }
  }, [ensureAudio, ringBell]);

  const playSfx = useCallback((name: SoundName) => {
    const audio = audioRef.current;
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

    const playTone = (
      frequency: number,
      endFrequency: number,
      duration: number,
      volume: number,
      type: OscillatorType = 'sine',
      delay = 0,
    ) => {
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
        playTone(659.25, 659.25, 2.6, 0.075, 'sine');
        playTone(987.77, 987.77, 2.1, 0.036, 'sine', 0.13);
        playTone(1318.5, 1318.5, 1.7, 0.018, 'sine', 0.24);
        break;
      case 'stamp':
        playTone(105, 42, 0.32, 0.21, 'sine');
        playNoise(0.14, 400, 0.14, 'lowpass');
        break;
      case 'page':
        playNoise(0.55, 1100, 0.1);
        playNoise(0.32, 2600, 0.04, 'highpass');
        break;
      case 'sparkle':
        playTone(783.99, 783.99, 1.9, 0.045, 'sine');
        playTone(1046.5, 1046.5, 1.6, 0.03, 'sine', 0.1);
        playTone(1318.5, 1318.5, 1.3, 0.02, 'sine', 0.2);
        playNoise(0.3, 3200, 0.035, 'highpass');
        break;
      default:
        break;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (bellTimerRef.current) {
        window.clearInterval(bellTimerRef.current);
        bellTimerRef.current = null;
      }

      if (audioRef.current) {
        void audioRef.current.context.close();
        audioRef.current = null;
      }
    };
  }, []);

  return { enabled, toggle, playSfx };
}
