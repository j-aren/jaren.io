const STORE = "jaren-sound";
const PEAK_CAP = 0.28; // about -11 dBFS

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

function makeNoise(ctx, seconds, brown) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    if (brown) {
      last = last * 0.98 + white * 0.02;
      data[i] = last * 3.2;
    } else {
      data[i] = white;
    }
  }
  return buffer;
}

export function createSound() {
  const sound = {
    enabled: readPref(),
    unlocked: false,
    ctx: null,
    master: null,
    limiter: null,
    analyser: null,
    fireGain: null,
    waterGain: null,
    windGain: null,
    firePan: null,
    waterPan: null,
    waterSwell: null,
    humGain: null,
    humOsc: null,
    hidden: false,
    stepAt: 0,
    blipAt: 0,
    crackleAt: 0,
    swellAt: 0,
    voices: 0,
    cabinetNear: false,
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
    sound.limiter = ctx.createDynamicsCompressor();
    sound.limiter.threshold.value = -14;
    sound.limiter.knee.value = 2;
    sound.limiter.ratio.value = 12;
    sound.limiter.attack.value = 0.003;
    sound.limiter.release.value = 0.12;
    sound.analyser = ctx.createAnalyser();
    sound.analyser.fftSize = 2048;
    sound.master.connect(sound.limiter);
    sound.limiter.connect(sound.analyser);
    sound.analyser.connect(ctx.destination);

    const roar = makeNoise(ctx, 4.3, true);
    const lap = makeNoise(ctx, 5.1, false);
    sound.fireGain = startBed(ctx, roar, "lowpass", 240, 0.0001, true);
    sound.waterGain = startBed(ctx, lap, "bandpass", 520, 0.0001, true);
    sound.windGain = startBed(ctx, roar, "lowpass", 160, 0.012, false);
    sound.firePan = sound.fireGain.pan;
    sound.waterPan = sound.waterGain.pan;
    sound.waterSwell = sound.waterGain;

    const hum = ctx.createOscillator();
    hum.type = "sine";
    hum.frequency.value = 98;
    const humGain = ctx.createGain();
    humGain.gain.value = 0;
    hum.connect(humGain);
    humGain.connect(sound.master);
    hum.start();
    sound.humOsc = hum;
    sound.humGain = humGain;
    return ctx;
  }

  function startBed(ctx, buffer, type, freq, gainValue, stereo) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    if (type === "bandpass") filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = gainValue;
    src.connect(filter);
    filter.connect(gain);
    let pan = null;
    if (stereo && ctx.createStereoPanner) {
      pan = ctx.createStereoPanner();
      gain.connect(pan);
      pan.connect(sound.master);
    } else {
      gain.connect(sound.master);
    }
    src.start();
    gain.pan = pan;
    return gain;
  }

  function targetGain() {
    if (!sound.enabled || !sound.unlocked || sound.hidden) return 0;
    return 0.72;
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
    if (!on) setCabinetNear(false);
  }

  function setHidden(hidden) {
    sound.hidden = hidden;
    if (!sound.master) return;
    ramp(sound.master.gain, targetGain(), hidden ? 0.45 : 0.8);
  }

  function canPlay() {
    return sound.enabled && sound.unlocked && !sound.hidden && sound.ctx && sound.voices < 5;
  }

  function tone(freq, dur, peak, type, delay) {
    if (!canPlay()) return;
    const ctx = sound.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    const now = ctx.currentTime + (delay || 0);
    const level = Math.min(PEAK_CAP, peak);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.01);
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

  function burst(dur, peak, freq, type) {
    if (!canPlay()) return;
    const ctx = sound.ctx;
    const src = ctx.createBufferSource();
    src.buffer = makeNoise(ctx, dur + 0.04, false);
    const filter = ctx.createBiquadFilter();
    filter.type = type || "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = 0.8;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    const level = Math.min(PEAK_CAP, peak);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.008);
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

  function setCabinetNear(near) {
    sound.cabinetNear = near;
    if (!sound.humGain || !sound.ctx) return;
    const now = sound.ctx.currentTime;
    const target = near && sound.enabled && sound.unlocked && !sound.hidden ? 0.022 : 0;
    sound.humGain.gain.cancelScheduledValues(now);
    sound.humGain.gain.setTargetAtTime(target, now, near ? 0.18 : 0.12);
  }

  function update(player, layout, moving, onBoat) {
    if (!sound.ctx || !sound.fireGain) return;
    const fireD = Math.hypot(player.x - layout.fire.x, player.y - layout.fire.y);
    const waterX = layout.boat.x + layout.boat.w * 0.5;
    const waterY = layout.boat.y + layout.boat.h * 0.5;
    const waterD = Math.hypot(player.x - waterX, player.y - waterY);
    const nearFire = Math.max(0, 1 - fireD / 160);
    const nearWater = Math.max(0, 1 - waterD / 150);
    const fireAmt = 0.028 + nearFire * 0.075;
    const waterAmt = 0.024 + nearWater * 0.08;
    const now = sound.ctx.currentTime;
    sound.fireGain.gain.setTargetAtTime(fireAmt, now, 0.28);
    if (sound.firePan) sound.firePan.pan.setTargetAtTime(Math.max(-0.75, Math.min(0.75, (layout.fire.x - player.x) / 160)), now, 0.2);
    if (sound.waterPan) sound.waterPan.pan.setTargetAtTime(Math.max(-0.75, Math.min(0.75, (waterX - player.x) / 160)), now, 0.2);

    if (now >= sound.swellAt) {
      const len = 1.4 + Math.random() * 2.6;
      const crest = waterAmt * (0.55 + Math.random() * 0.7);
      sound.waterGain.gain.cancelScheduledValues(now);
      sound.waterGain.gain.setTargetAtTime(crest, now, len * 0.28);
      sound.waterGain.gain.setTargetAtTime(waterAmt * 0.35, now + len * 0.55, len * 0.3);
      sound.swellAt = now + len;
    }

    if (now >= sound.crackleAt && sound.enabled && sound.unlocked && !sound.hidden) {
      const loud = 0.008 + nearFire * 0.016;
      burst(0.03 + Math.random() * 0.04, loud, 900 + Math.random() * 1400, "highpass");
      sound.crackleAt = now + 0.08 + Math.random() * 0.38;
    }

    if (moving && now - sound.stepAt > 0.34) {
      sound.stepAt = now;
      if (onBoat) burst(0.07, 0.045, 480, "bandpass");
      else burst(0.06, 0.042, 220, "lowpass");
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
    if (!sound.ctx || !sound.limiter) return Promise.resolve(null);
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
      sound.limiter.connect(proc);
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
    setCabinetNear,
    levels,
    capture,
    poke() {
      burst(0.18, 0.11, 700, "bandpass");
      burst(0.08, 0.08, 1800, "highpass");
    },
    burn() {
      burst(0.52, 0.062, 2400, "highpass");
      burst(0.28, 0.035, 900, "bandpass");
    },
    cabinet() {
      burst(0.04, 0.1, 1200, "bandpass");
      tone(140, 0.08, 0.06, "square", 0.03);
    },
    menu() {
      if (!sound.ctx) return;
      if (sound.ctx.currentTime - sound.blipAt < 0.08) return;
      sound.blipAt = sound.ctx.currentTime;
      tone(720, 0.06, 0.07, "square");
    },
  };
}
