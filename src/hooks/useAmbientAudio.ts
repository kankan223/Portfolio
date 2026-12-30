import { useCallback, useEffect, useRef, useState } from 'react';
import type { SceneId } from '../data/portfolio';

/**
 * Slow, low chords written in a warm register. Each scene has its own voicing
 * so the sound drifts as the story moves, without any sharp or busy notes.
 */
const CHORDS: Record<SceneId, number[]> = {
  home: [146.83, 220.0, 277.18, 329.63, 369.99], // D major 7
  about: [116.54, 174.61, 220.0, 293.66, 349.23], // B-flat major 7
  city: [174.61, 220.0, 261.63, 329.63, 392.0], // F major 9
  education: [155.56, 196.0, 233.08, 293.66, 349.23], // E-flat major 9
  journey: [110.0, 164.81, 196.0, 261.63, 329.63], // A minor 7
  skills: [98.0, 146.83, 185.0, 220.0, 246.94], // G major 9
  projects: [130.81, 196.0, 246.94, 293.66, 329.63], // C major 9
  research: [73.42, 110.0, 146.83, 174.61, 220.0], // D minor
  lab: [130.81, 196.0, 233.08, 293.66, 311.13], // C minor 9
  contact: [98.0, 146.83, 220.0, 246.94, 293.66], // G add 9
};

const VOICE_GAINS = [0.17, 0.12, 0.095, 0.07, 0.05];
const MASTER_LEVEL = 0.34;
const SILENCE = 0.0001;
const FADE_IN = 1.6;
const FADE_OUT = 0.45;
const GLIDE = 1.9;

interface AudioGraph {
  context: AudioContext;
  master: GainNode;
  padFilter: BiquadFilterNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
  lfoGain: GainNode;
  noiseGain: GainNode;
  delay: DelayNode;
}

function makeNoiseBuffer(context: AudioContext) {
  const length = context.sampleRate * 4;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  return buffer;
}

function buildGraph(scene: SceneId): AudioGraph | null {
  const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  const context = new AudioCtx();
  const master = context.createGain();
  master.gain.value = SILENCE;
  master.connect(context.destination);

  // A low, gentle filter removes every hard edge above the warm mids.
  const padFilter = context.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 560;
  padFilter.Q.value = 0.35;

  // Slow swell makes the whole pad breathe like a distant tide.
  const padSwell = context.createGain();
  padSwell.gain.value = 0.88;
  padFilter.connect(padSwell);
  padSwell.connect(master);

  const swellLfo = context.createOscillator();
  const swellDepth = context.createGain();
  swellLfo.type = 'sine';
  swellLfo.frequency.value = 0.055;
  swellDepth.gain.value = 0.12;
  swellLfo.connect(swellDepth);
  swellDepth.connect(padSwell.gain);
  swellLfo.start();

  // A soft echo gives the notes room and rounds off every change of scene.
  const delay = context.createDelay(1.6);
  delay.delayTime.value = 0.46;
  const feedback = context.createGain();
  feedback.gain.value = 0.3;
  const delayTone = context.createBiquadFilter();
  delayTone.type = 'lowpass';
  delayTone.frequency.value = 620;
  const wet = context.createGain();
  wet.gain.value = 0.32;
  padSwell.connect(delay);
  delay.connect(delayTone);
  delayTone.connect(feedback);
  feedback.connect(delay);
  delayTone.connect(wet);
  wet.connect(master);

  // Pure sine pairs, a few cents apart, so each note glows instead of cutting.
  const chord = CHORDS[scene];
  const oscillators: OscillatorNode[] = [];
  chord.forEach((frequency, index) => {
    const voiceGain = context.createGain();
    voiceGain.gain.value = (VOICE_GAINS[index] ?? 0.05) / 2;
    voiceGain.connect(padFilter);
    [-1, 1].forEach((side) => {
      const osc = context.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = frequency;
      osc.detune.value = side * (3.5 + index * 0.45);
      osc.connect(voiceGain);
      osc.start();
      oscillators.push(osc);
    });
  });

  // Very slow filter drift adds colour without ever sounding like a sweep.
  const lfo = context.createOscillator();
  const lfoGain = context.createGain();
  lfo.type = 'sine';
  lfo.frequency.value = 0.035;
  lfoGain.gain.value = 110;
  lfo.connect(lfoGain);
  lfoGain.connect(padFilter.frequency);
  lfo.start();

  // Quiet, low-passed brown noise reads as soft air rather than wind or hiss.
  const noise = context.createBufferSource();
  noise.buffer = makeNoiseBuffer(context);
  noise.loop = true;
  const noiseFilter = context.createBiquadFilter();
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.value = 420;
  noiseFilter.Q.value = 0.2;
  const noiseGain = context.createGain();
  noiseGain.gain.value = 0.05;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();

  return { context, master, padFilter, oscillators, lfo, lfoGain, noiseGain, delay };
}

export function useAmbientAudio(scene: SceneId) {
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    if (typeof window === 'undefined') return 0.55;
    const stored = Number(window.sessionStorage.getItem('kk-audio-volume'));
    return Number.isFinite(stored) && stored > 0 && stored <= 1 ? stored : 0.55;
  });
  const graphRef = useRef<AudioGraph | null>(null);
  const enabledRef = useRef(false);
  const volumeRef = useRef(volume);
  const sceneRef = useRef(scene);
  const suspendTimerRef = useRef<number | null>(null);

  useEffect(() => {
    volumeRef.current = volume;
    const graph = graphRef.current;
    if (graph && enabledRef.current) {
      graph.master.gain.setTargetAtTime(volume * MASTER_LEVEL, graph.context.currentTime, 0.25);
    }
  }, [volume]);

  // Glide to the next chord slowly, so moving between scenes melts rather than cuts.
  useEffect(() => {
    sceneRef.current = scene;
    const graph = graphRef.current;
    if (!graph || !enabledRef.current) return;
    const chord = CHORDS[scene];
    graph.oscillators.forEach((osc, index) => {
      const next = chord[Math.floor(index / 2)] ?? chord[chord.length - 1];
      osc.frequency.setTargetAtTime(next, graph.context.currentTime, GLIDE);
    });
    graph.padFilter.frequency.setTargetAtTime(
      scene === 'research' || scene === 'skills' ? 480 : 560,
      graph.context.currentTime,
      2.2,
    );
  }, [scene]);

  useEffect(
    () => () => {
      if (suspendTimerRef.current !== null) window.clearTimeout(suspendTimerRef.current);
      const graph = graphRef.current;
      if (graph) {
        graph.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            /* already stopped */
          }
        });
        void graph.context.close();
        graphRef.current = null;
      }
    },
    [],
  );

  const setVolume = useCallback((next: number) => {
    const clamped = Math.min(1, Math.max(0.05, next));
    setVolumeState(clamped);
    try {
      window.sessionStorage.setItem('kk-audio-volume', String(clamped));
    } catch {
      /* session storage may be unavailable */
    }
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;

    if (next) {
      if (suspendTimerRef.current !== null) {
        window.clearTimeout(suspendTimerRef.current);
        suspendTimerRef.current = null;
      }
      if (!graphRef.current) {
        graphRef.current = buildGraph(sceneRef.current);
      }
      const graph = graphRef.current;
      if (!graph) return;
      enabledRef.current = true;
      setEnabled(true);
      void graph.context.resume();
      const now = graph.context.currentTime;
      graph.master.gain.cancelScheduledValues(now);
      graph.master.gain.setTargetAtTime(volumeRef.current * MASTER_LEVEL, now, FADE_IN);
    } else {
      const graph = graphRef.current;
      enabledRef.current = false;
      setEnabled(false);
      if (graph) {
        const now = graph.context.currentTime;
        graph.master.gain.cancelScheduledValues(now);
        graph.master.gain.setTargetAtTime(SILENCE, now, FADE_OUT);
        suspendTimerRef.current = window.setTimeout(() => {
          suspendTimerRef.current = null;
          if (!enabledRef.current && graphRef.current === graph) void graph.context.suspend();
        }, 2600);
      }
    }
  }, []);

  return { enabled, volume, setVolume, toggle };
}
