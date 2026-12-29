import { useCallback, useEffect, useRef, useState } from 'react';
import type { SceneId } from '../data/portfolio';

const CHORDS: Record<SceneId, number[]> = {
  home: [130.81, 196.0, 261.63, 329.63, 392.0],
  about: [146.83, 220.0, 261.63, 369.99, 440.0],
  city: [164.81, 246.94, 329.63, 415.3, 493.88],
  education: [146.83, 220.0, 329.63, 369.99, 440.0],
  journey: [110.0, 164.81, 220.0, 261.63, 329.63],
  skills: [98.0, 146.83, 196.0, 246.94, 329.63],
  projects: [123.47, 185.0, 246.94, 311.13, 369.99],
  research: [73.42, 110.0, 146.83, 220.0, 293.66],
  lab: [130.81, 196.0, 233.08, 293.66, 349.23],
  contact: [98.0, 196.0, 293.66, 392.0, 440.0],
};

const VOICE_TYPES: OscillatorType[] = ['sine', 'triangle', 'sine', 'triangle', 'sine'];
const VOICE_GAINS = [0.2, 0.09, 0.13, 0.06, 0.08];

interface AudioGraph {
  context: AudioContext;
  master: GainNode;
  padFilter: BiquadFilterNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
  lfoGain: GainNode;
  noiseGain: GainNode;
}

function makeNoiseBuffer(context: AudioContext) {
  const length = context.sampleRate * 3;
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
  master.gain.value = 0.0001;
  master.connect(context.destination);

  const padFilter = context.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 820;
  padFilter.Q.value = 0.6;
  padFilter.connect(master);

  const chord = CHORDS[scene];
  const oscillators = chord.map((frequency, index) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = VOICE_TYPES[index] ?? 'sine';
    osc.frequency.value = frequency;
    osc.detune.value = (index - 2) * 3.5;
    gain.gain.value = VOICE_GAINS[index] ?? 0.08;
    osc.connect(gain);
    gain.connect(padFilter);
    osc.start();
    return osc;
  });

  // Slow filter sweep gives the pad a breathing quality.
  const lfo = context.createOscillator();
  const lfoGain = context.createGain();
  lfo.type = 'sine';
  lfo.frequency.value = 0.055;
  lfoGain.gain.value = 260;
  lfo.connect(lfoGain);
  lfoGain.connect(padFilter.frequency);
  lfo.start();

  // Soft, filtered noise behaves like distant wind without any audio files.
  const noise = context.createBufferSource();
  noise.buffer = makeNoiseBuffer(context);
  noise.loop = true;
  const noiseFilter = context.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 460;
  noiseFilter.Q.value = 0.55;
  const noiseGain = context.createGain();
  noiseGain.gain.value = 0.0001;
  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();

  return { context, master, padFilter, oscillators, lfo, lfoGain, noiseGain };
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

  useEffect(() => {
    volumeRef.current = volume;
    const graph = graphRef.current;
    if (graph && enabledRef.current) {
      graph.master.gain.setTargetAtTime(volume * 0.34, graph.context.currentTime, 0.12);
      graph.noiseGain.gain.setTargetAtTime(volume * 0.07, graph.context.currentTime, 0.2);
    }
  }, [volume]);

  useEffect(() => {
    sceneRef.current = scene;
    const graph = graphRef.current;
    if (!graph || !enabledRef.current) return;
    const chord = CHORDS[scene];
    graph.oscillators.forEach((osc, index) => {
      const next = chord[index] ?? chord[chord.length - 1];
      osc.frequency.setTargetAtTime(next, graph.context.currentTime, 0.9);
    });
    graph.padFilter.frequency.setTargetAtTime(scene === 'research' || scene === 'skills' ? 680 : 880, graph.context.currentTime, 1.4);
  }, [scene]);

  useEffect(
    () => () => {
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
      if (!graphRef.current) {
        graphRef.current = buildGraph(sceneRef.current);
      }
      const graph = graphRef.current;
      if (!graph) return;
      void graph.context.resume();
      const now = graph.context.currentTime;
      graph.master.gain.cancelScheduledValues(now);
      graph.master.gain.setTargetAtTime(volumeRef.current * 0.34, now, 0.5);
      graph.noiseGain.gain.setTargetAtTime(volumeRef.current * 0.07, now, 1.2);
      enabledRef.current = true;
      setEnabled(true);
    } else {
      const graph = graphRef.current;
      enabledRef.current = false;
      setEnabled(false);
      if (graph) {
        const now = graph.context.currentTime;
        graph.master.gain.cancelScheduledValues(now);
        graph.master.gain.setTargetAtTime(0.0001, now, 0.18);
        graph.noiseGain.gain.setTargetAtTime(0.0001, now, 0.2);
        window.setTimeout(() => {
          if (!enabledRef.current && graphRef.current) void graph.context.suspend();
        }, 700);
      }
    }
  }, []);

  return { enabled, volume, setVolume, toggle };
}
