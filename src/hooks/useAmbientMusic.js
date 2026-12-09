import { useCallback, useEffect, useRef, useState } from 'react';

// Personal research feature: soft lo-fi music generated live with the Web Audio API.
// Day = bright major chords, night = slower and mellower minor-ish chords.
const toFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

const SONGS = {
  light: {
    step: 0.45,
    chords: [
      [60, 64, 67, 71],
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 64],
    ],
    cutoff: 2400,
    volume: 0.1,
  },
  dark: {
    step: 0.62,
    chords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [48, 55, 59, 64],
      [52, 55, 59, 62],
    ],
    cutoff: 1100,
    volume: 0.09,
  },
};

const PATTERN = [0, 1, 2, 3, 2, 1, 2, 3];

const useAmbientMusic = (mode) => {
  const [playing, setPlaying] = useState(false);
  const modeRef = useRef(mode);
  const audio = useRef(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const playNote = (nodes, midi, when, length, level, type) => {
    const { ctx, filter } = nodes;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = toFreq(midi);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(level, when + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(when);
    osc.stop(when + length + 0.05);
  };

  const schedule = useCallback(() => {
    const nodes = audio.current;
    if (!nodes) return;
    const { ctx } = nodes;
    while (nodes.nextTime < ctx.currentTime + 0.6) {
      const song = SONGS[modeRef.current];
      const chord = song.chords[nodes.chordIndex % song.chords.length];
      const when = nodes.nextTime;
      nodes.filter.frequency.setTargetAtTime(song.cutoff, when, 0.5);
      if (nodes.stepIndex === 0) {
        playNote(nodes, chord[0] - 12, when, song.step * 7, song.volume * 0.9, 'sine');
        playNote(nodes, chord[2], when, song.step * 7, song.volume * 0.35, 'sine');
      }
      playNote(nodes, chord[PATTERN[nodes.stepIndex]] + 12, when, 1.6, song.volume * 0.8, 'triangle');
      nodes.nextTime += song.step;
      nodes.stepIndex += 1;
      if (nodes.stepIndex >= PATTERN.length) {
        nodes.stepIndex = 0;
        nodes.chordIndex += 1;
      }
    }
  }, []);

  const start = useCallback(() => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2000;
    // a gentle echo gives the notes some room
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.32;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;
    filter.connect(master);
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(master);
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.5);
    audio.current = {
      ctx,
      master,
      filter,
      nextTime: ctx.currentTime + 0.1,
      stepIndex: 0,
      chordIndex: 0,
      timer: setInterval(schedule, 200),
    };
    setPlaying(true);
  }, [schedule]);

  const stop = useCallback(() => {
    const nodes = audio.current;
    if (!nodes) return;
    clearInterval(nodes.timer);
    nodes.master.gain.cancelScheduledValues(nodes.ctx.currentTime);
    nodes.master.gain.setTargetAtTime(0.0001, nodes.ctx.currentTime, 0.2);
    setTimeout(() => nodes.ctx.close(), 800);
    audio.current = null;
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (audio.current) stop();
    else start();
  }, [start, stop]);

  // stop the music if the component is removed
  useEffect(() => () => stop(), [stop]);

  return { playing, toggle };
};

export default useAmbientMusic;
