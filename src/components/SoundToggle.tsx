import React, { useEffect, useRef, useState } from 'react';

/**
 * Calm ambience that follows the theme: birdsong over a breeze by day (public-domain recording, see
 * public/audio/CREDITS.txt), wind and crickets by night (generated here, no file). Off by default; the
 * choice is remembered, but browsers only allow audio after a click, so a saved "on" resumes on the
 * visitor's first interaction with the page.
 */

const STORAGE_KEY = 'portfolio-sound';
const VOLUME = 0.35;
const FADE_S = 1.5;

type Scene = { stop: () => void };

function isDark() {
  return document.body.classList.contains('dark');
}

let dayBuffer: Promise<AudioBuffer> | null = null;

function playDay(ctx: AudioContext, out: AudioNode): Scene {
  let source: AudioBufferSourceNode | null = null;
  let stopped = false;
  dayBuffer ??= fetch('/audio/day.mp3')
    .then((r) => r.arrayBuffer())
    .then((data) => ctx.decodeAudioData(data));
  dayBuffer.then((buffer) => {
    if (stopped) return;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true; // Web Audio loops sample-accurately, unlike <audio loop>, which clicks at the seam
    source.loopStart = 0.05;
    source.loopEnd = buffer.duration - 0.05;
    // The field recording is very quiet (~-45 dBFS at our volume: inaudible on laptop speakers) with a few loud
    // transients, so normalise by average loudness (RMS), and let a compressor catch the spikes. Result: day and
    // night ambience play at a similar, quiet-but-audible level.
    let sumSquares = 0;
    let count = 0;
    for (let c = 0; c < buffer.numberOfChannels; c++) {
      const data = buffer.getChannelData(c);
      for (let i = 0; i < data.length; i++) sumSquares += data[i] * data[i];
      count += data.length;
    }
    const rms = Math.sqrt(sumSquares / Math.max(count, 1));
    const normalise = ctx.createGain();
    normalise.gain.value = rms > 0 ? Math.min(40, 0.22 / rms) : 1;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.ratio.value = 12;
    source.connect(normalise).connect(limiter).connect(out);
    source.start();
  });
  return {
    stop: () => {
      stopped = true;
      source?.stop();
    },
  };
}

function playNight(ctx: AudioContext, out: AudioNode): Scene {
  // Wind: brown noise through a low-pass filter, with a very slow swell.
  const seconds = 4;
  const noise = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = noise.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  const wind = ctx.createBufferSource();
  wind.buffer = noise;
  wind.loop = true;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 420;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.55;
  const swell = ctx.createOscillator();
  swell.frequency.value = 0.07;
  const swellDepth = ctx.createGain();
  swellDepth.gain.value = 0.25;
  swell.connect(swellDepth).connect(windGain.gain);
  wind.connect(lowpass).connect(windGain).connect(out);
  wind.start();
  swell.start();

  // Crickets: two quiet high tones, each pulsed in short chirps at its own rhythm and position.
  const crickets = [
    { freq: 4300, every: 0.95, pan: -0.5 },
    { freq: 4650, every: 1.3, pan: 0.45 },
  ].map(({ freq, every, pan }) => {
    const osc = ctx.createOscillator();
    osc.frequency.value = freq;
    const gate = ctx.createGain();
    gate.gain.value = 0;
    const panner = ctx.createStereoPanner();
    panner.pan.value = pan;
    osc.connect(gate).connect(panner).connect(out);
    osc.start();
    const chirp = () => {
      const t = ctx.currentTime + 0.05;
      for (let k = 0; k < 3; k++) {
        const s = t + k * 0.055;
        gate.gain.setValueAtTime(0, s);
        gate.gain.linearRampToValueAtTime(0.035, s + 0.012);
        gate.gain.linearRampToValueAtTime(0, s + 0.035);
      }
    };
    const timer = window.setInterval(chirp, every * 1000 * (0.9 + Math.random() * 0.2));
    return { osc, timer };
  });

  return {
    stop: () => {
      wind.stop();
      swell.stop();
      crickets.forEach(({ osc, timer }) => {
        window.clearInterval(timer);
        osc.stop();
      });
    },
  };
}

const SoundToggle: React.FC = () => {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const sceneRef = useRef<{ scene: Scene; gain: GainNode } | null>(null);

  // Crossfade into the scene for the current theme.
  const startScene = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    const previous = sceneRef.current;
    if (previous) {
      previous.gain.gain.setTargetAtTime(0, ctx.currentTime, FADE_S / 3);
      window.setTimeout(() => previous.scene.stop(), FADE_S * 1000 + 200);
    }
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(master);
    gain.gain.setTargetAtTime(1, ctx.currentTime, FADE_S / 3);
    sceneRef.current = { scene: isDark() ? playNight(ctx, gain) : playDay(ctx, gain), gain };
  };

  const enable = () => {
    if (!ctxRef.current) {
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = VOLUME;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
    }
    void ctxRef.current.resume();
    startScene();
    setOn(true);
  };

  const disable = () => {
    const ctx = ctxRef.current;
    const current = sceneRef.current;
    if (ctx && current) {
      current.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      window.setTimeout(() => {
        current.scene.stop();
        void ctx.suspend();
      }, 900);
    }
    sceneRef.current = null;
    setOn(false);
  };

  const toggle = () => {
    const next = !on;
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
    } catch {
      /* private mode: just don't remember */
    }
    if (next) enable();
    else disable();
  };

  // A saved "on" waits for the first click/tap/key (autoplay rules), then starts.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (saved !== 'on') return;
    const resume = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest('.sound-toggle')) return; // the button handles itself
      enable();
    };
    window.addEventListener('pointerdown', resume, { once: true });
    window.addEventListener('keydown', resume, { once: true });
    return () => {
      window.removeEventListener('pointerdown', resume);
      window.removeEventListener('keydown', resume);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch day/night ambience when the theme changes.
  useEffect(() => {
    if (!on) return;
    let dark = isDark();
    const observer = new MutationObserver(() => {
      if (isDark() !== dark) {
        dark = isDark();
        startScene();
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [on]);

  useEffect(() => () => void ctxRef.current?.close(), []);

  return (
    <button
      className={`sound-toggle${on ? ' is-on' : ''}`}
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Turn ambient sound off' : 'Turn ambient sound on'}
      title={on ? 'Sound on' : 'Sound off'}
    >
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="sound-label">Sound</span>
    </button>
  );
};

export default SoundToggle;
