const STORE = "jaren-sound";

function readPref() {
  try {
    return localStorage.getItem(STORE) !== "off";
  } catch {
    return true;
  }
}

function writePref(on) {
  try {
    localStorage.setItem(STORE, on ? "on" : "off");
  } catch {
    /* private mode can block storage */
  }
}

function noiseBuffer(ctx, seconds) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.96 + white * 0.04;
    data[i] = last;
  }
  return buffer;
}

export function createSound() {
  const sound = {
    enabled: readPref(),
    unlocked: false,
    ctx: null,
    master: null,
    ambient: null,
    analyser: null,
    fireGain: null,
    waterGain: null,
    windGain: null,
    firePan: null,
    waterPan: null,
    hidden: false,
    stepAt: 0,
    blipAt: 0,
    voices: 0,
    fade: 0,
  };

  function ensure() {
    if (sound.ctx || typeof window === "undefined") return sound.ctx;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    try {
      sound.ctx = new Ctor();
    } catch {
      sound.ctx = null;
      return null;
    }
    const ctx = sound.ctx;
    sound.master = ctx.createGain();
    sound.master.gain.value = 0;
    sound.ambient = ctx.createGain();
    sound.ambient.gain.value = 0.22;
    sound.analyser = ctx.createAnalyser();
    sound.analyser.fftSize = 2048;
    sound.master.connect(sound.analyser);
    sound.analyser.connect(ctx.destination);
    sound.ambient.connect(sound.master);

    const noise = noiseBuffer(ctx, 3.7);
    sound.fireGain = startBed(ctx, noise, 420, 0.0001, sound.ambient, true);
    sound.waterGain = startBed(ctx, noise, 280, 0.0001, sound.ambient, true);
    sound.windGain = startBed(ctx, noise, 180, 0.012, sound.ambient, false);
    sound.firePan = sound.fireGain.pan;
    sound.waterPan = sound.waterGain.pan;
    return ctx;
  }

  function startBed(ctx, buffer, cutoff, gainValue, dest, stereo) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    gain.gain.value = gainValue;
    src.connect(filter);
    filter.connect(gain);
    let pan = null;
    if (stereo && ctx.createStereoPanner) {
      pan = ctx.createStereoPanner();
      gain.connect(pan);
      pan.connect(dest);
    } else {
      gain.connect(dest);
    }
    src.start();
    gain.pan = pan;
    return gain;
  }

  function targetGain() {
    if (!sound.enabled || !sound.unlocked || sound.hidden) return 0;
    return 0.55;
  }

  function ramp(param, value, seconds) {
    if (!sound.ctx) return;
    const now = sound.ctx.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(value, now + seconds);
  }

  function unlock() {
    const ctx = ensure();
    if (!ctx) return;
    sound.unlocked = true;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    ramp(sound.master.gain, targetGain(), 1);
  }

  function setEnabled(on) {
    sound.enabled = on;
    writePref(on);
    if (on) unlock();
    else if (sound.master) ramp(sound.master.gain, 0, 0.2);
  }

  function setHidden(hidden) {
    sound.hidden = hidden;
    if (!sound.master) return;
    ramp(sound.master.gain, targetGain(), hidden ? 0.45 : 0.8);
  }

  function canPlay() {
    return sound.enabled && sound.unlocked && !sound.hidden && sound.ctx && sound.voices < 4;
  }

  function blipTone(freq, dur, gainValue, type) {
    if (!canPlay()) return;
    const ctx = sound.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(sound.master);
    sound.voices += 1;
    osc.start(now);
    osc.stop(now + dur + 0.02);
    osc.onended = () => {
      sound.voices = Math.max(0, sound.voices - 1);
    };
  }

  function noiseBurst(dur, gainValue, cutoff) {
    if (!canPlay()) return;
    const ctx = sound.ctx;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, dur + 0.05);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = cutoff;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(sound.master);
    sound.voices += 1;
    src.start(now);
    src.stop(now + dur + 0.02);
    src.onended = () => {
      sound.voices = Math.max(0, sound.voices - 1);
    };
  }

  function update(player, layout, moving, onBoat) {
    if (!sound.ctx || !sound.fireGain) return;
    const fireD = Math.hypot(player.x - layout.fire.x, player.y - layout.fire.y);
    const waterX = layout.boat.x + layout.boat.w * 0.5;
    const waterY = layout.boat.y;
    const waterD = Math.hypot(player.x - waterX, player.y - waterY);
    const fireAmt = Math.max(0.04, Math.min(0.16, 0.18 - fireD / 900));
    const waterAmt = Math.max(0.03, Math.min(0.14, 0.16 - waterD / 800));
    const now = sound.ctx.currentTime;
    sound.fireGain.gain.setTargetAtTime(fireAmt, now, 0.25);
    sound.waterGain.gain.setTargetAtTime(waterAmt, now, 0.3);
    if (sound.firePan) sound.firePan.pan.setTargetAtTime(Math.max(-0.7, Math.min(0.7, (layout.fire.x - player.x) / 180)), now, 0.2);
    if (sound.waterPan) sound.waterPan.pan.setTargetAtTime(Math.max(-0.7, Math.min(0.7, (waterX - player.x) / 180)), now, 0.2);
    if (moving && sound.ctx.currentTime - sound.stepAt > 0.34) {
      sound.stepAt = sound.ctx.currentTime;
      if (onBoat) noiseBurst(0.08, 0.11, 520);
      else noiseBurst(0.07, 0.09, 240);
    }
  }

  function levels() {
    if (!sound.analyser) return { peak: 0, avg: 0, unlocked: sound.unlocked, enabled: sound.enabled };
    const data = new Float32Array(sound.analyser.fftSize);
    sound.analyser.getFloatTimeDomainData(data);
    let peak = 0;
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      const v = Math.abs(data[i]);
      if (v > peak) peak = v;
      sum += v;
    }
    return { peak, avg: sum / data.length, unlocked: sound.unlocked, enabled: sound.enabled, state: sound.ctx ? sound.ctx.state : "none" };
  }

  function capture(ms) {
    if (!sound.ctx || !sound.master) return Promise.resolve(null);
    const ctx = sound.ctx;
    const frames = Math.floor(ctx.sampleRate * (ms / 1000));
    const chunks = [];
    const proc = ctx.createScriptProcessor(4096, 1, 1);
    const mute = ctx.createGain();
    mute.gain.value = 0;
    let got = 0;
    return new Promise((resolve) => {
      proc.onaudioprocess = (event) => {
        const input = event.inputBuffer.getChannelData(0);
        chunks.push(new Float32Array(input));
        got += input.length;
        if (got >= frames) {
          proc.disconnect();
          mute.disconnect();
          const out = new Array(got);
          let offset = 0;
          for (const chunk of chunks) {
            for (let i = 0; i < chunk.length; i++) out[offset + i] = chunk[i];
            offset += chunk.length;
          }
          resolve({ sampleRate: ctx.sampleRate, samples: out });
        }
      };
      sound.master.connect(proc);
      proc.connect(mute);
      mute.connect(ctx.destination);
    });
  }

  return {
    get enabled() { return sound.enabled; },
    get unlocked() { return sound.unlocked; },
    unlock,
    setEnabled,
    setHidden,
    update,
    levels,
    capture,
    step() {},
    poke() { noiseBurst(0.16, 0.14, 700); },
    burn() { noiseBurst(0.22, 0.16, 1400); },
    cabinet() {
      blipTone(92, 0.28, 0.07, "sine");
      noiseBurst(0.05, 0.08, 900);
    },
    menu() {
      if (!sound.ctx) return;
      if (sound.ctx.currentTime - sound.blipAt < 0.08) return;
      sound.blipAt = sound.ctx.currentTime;
      blipTone(640, 0.05, 0.06, "square");
    },
  };
}
