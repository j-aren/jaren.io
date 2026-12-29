const PAL = {
  ink: "#07080d",
  night: "#080c16",
  sky0: "#0c1424",
  sky1: "#121c30",
  sky2: "#18263c",
  moon: "#e4d7b4",
  moonDim: "#b7ab90",
  pine0: "#07110e",
  pine1: "#0c1a14",
  pine2: "#13261c",
  pineHi: "#1c3428",
  trunk: "#120e0c",
  grass0: "#10180f",
  grass1: "#162016",
  grass2: "#1c2818",
  dirt0: "#5a4330",
  dirt1: "#6e5238",
  dirt2: "#463424",
  dirtEdge: "#3a2c20",
  stone: "#5a564e",
  stoneHi: "#746e64",
  wood: "#6a4630",
  woodDim: "#3a281c",
  woodHi: "#8a6244",
  roof: "#3e261e",
  slate: "#343c4a",
  slateHi: "#4e5868",
  glow: "#ffb24a",
  fire: "#ff8a2a",
  fireHot: "#ffe2a0",
  cloak: "#3a465c",
  cloakDim: "#262e40",
  cloakHi: "#5a6c88",
  hood: "#2a3448",
  hoodHi: "#4a5c78",
  skin: "#d7b08a",
  eye: "#d6e878",
  mist: "#1a2834",
  sign: "#c4a46a",
  signInk: "#2a1c10",
};

function px(ctx, x, y, color, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(x | 0, y | 0, w, h);
}

function hash(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const GLYPHS = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  a: ["00000", "00000", "01110", "00001", "01111", "10001", "01111"],
  b: ["10000", "10000", "11110", "10001", "10001", "10001", "11110"],
  c: ["00000", "00000", "01110", "10000", "10000", "10001", "01110"],
  d: ["00001", "00001", "01111", "10001", "10001", "10001", "01111"],
  e: ["00000", "00000", "01110", "10001", "11111", "10000", "01110"],
  f: ["00110", "01000", "11100", "01000", "01000", "01000", "01000"],
  g: ["00000", "01111", "10001", "10001", "01111", "00001", "01110"],
  h: ["10000", "10000", "11110", "10001", "10001", "10001", "10001"],
  i: ["00100", "00000", "01100", "00100", "00100", "00100", "01110"],
  j: ["00010", "00000", "00110", "00010", "00010", "10010", "01100"],
  k: ["10000", "10000", "10010", "10100", "11000", "10100", "10010"],
  l: ["01100", "00100", "00100", "00100", "00100", "00100", "01110"],
  m: ["00000", "00000", "11010", "10101", "10101", "10101", "10101"],
  n: ["00000", "00000", "11110", "10001", "10001", "10001", "10001"],
  o: ["00000", "00000", "01110", "10001", "10001", "10001", "01110"],
  p: ["00000", "11110", "10001", "10001", "11110", "10000", "10000"],
  q: ["00000", "01111", "10001", "10001", "01111", "00001", "00001"],
  r: ["00000", "00000", "10110", "11001", "10000", "10000", "10000"],
  s: ["00000", "00000", "01111", "10000", "01110", "00001", "11110"],
  t: ["01000", "01000", "11100", "01000", "01000", "01001", "00110"],
  u: ["00000", "00000", "10001", "10001", "10001", "10011", "01101"],
  v: ["00000", "00000", "10001", "10001", "10001", "01010", "00100"],
  w: ["00000", "00000", "10001", "10001", "10101", "10101", "01010"],
  x: ["00000", "00000", "10001", "01010", "00100", "01010", "10001"],
  y: ["00000", "10001", "10001", "01111", "00001", "00001", "01110"],
  z: ["00000", "00000", "11111", "00010", "00100", "01000", "11111"],
};

export function makeCanvas(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

export function drawSky(ctx, w, h, horizon) {
  for (let y = 0; y < horizon; y++) {
    const t = y / Math.max(1, horizon - 1);
    for (let x = 0; x < w; x++) {
      const dither = BAYER[y & 3][x & 3] / 16;
      const v = t + (dither - 0.5) * 0.16;
      let col = PAL.night;
      if (v > 0.78) col = PAL.sky2;
      else if (v > 0.48) col = PAL.sky1;
      else if (v > 0.2) col = PAL.sky0;
      px(ctx, x, y, col);
    }
  }
  const stars = Math.round((w * horizon) / 900);
  for (let i = 0; i < stars; i++) {
    const x = (hash(i, 2) * w) | 0;
    const y = (hash(i, 7) * Math.max(8, horizon - 22)) | 0;
    const bright = hash(i, 11);
    px(ctx, x, y, bright > 0.86 ? "#d5deee" : bright > 0.55 ? "#7e8eaa" : "#4e5d78");
  }
}

export function drawMoon(ctx, cx, cy) {
  for (let y = -14; y <= 14; y++) {
    for (let x = -14; x <= 14; x++) {
      const d = Math.hypot(x + 1, y);
      if (d > 12.2) continue;
      if (Math.hypot(x - 4, y + 0.5) < 9.4) continue;
      let col = d > 10.6 ? PAL.moonDim : PAL.moon;
      if (hash(cx + x, cy + y) > 0.94) col = "#cfc3a4";
      px(ctx, cx + x, cy + y, col);
    }
  }
}

function pine(ctx, x, base, h, shade) {
  const trunkH = 4 + ((h / 20) | 0);
  px(ctx, x, base - trunkH, PAL.trunk, 2, trunkH);
  const layers = 3 + ((h / 30) | 0);
  for (let layer = 0; layer < layers; layer++) {
    const top = base - trunkH - h + Math.round((layer * h) / (layers + 0.4));
    const bot = top + Math.round(h / layers) + 3;
    const maxHalf = 2 + layer * 2 + ((h / 24) | 0);
    for (let y = top; y <= bot; y++) {
      const t = (y - top) / Math.max(1, bot - top);
      let half = Math.max(1, Math.round(t * maxHalf));
      if (((y + x) & 3) === 0) half += 1;
      const col = shade === 0 ? PAL.pine0 : shade === 1 ? PAL.pine1 : PAL.pine2;
      px(ctx, x - half + 1, y, col, half * 2, 1);
      if (shade > 1 && half > 3 && (y & 3) === 0) px(ctx, x - half + 2, y, PAL.pineHi, 1, 1);
    }
  }
}

function roundTree(ctx, x, base, h) {
  px(ctx, x, base - 10, PAL.trunk, 2, 10);
  const cy = base - h + 8;
  for (let y = -10; y <= 8; y++) {
    for (let xoff = -12; xoff <= 12; xoff++) {
      if (Math.hypot(xoff * 0.85, y) > 10) continue;
      px(ctx, x + xoff, cy + y, xoff < -3 ? PAL.pineHi : PAL.pine1);
    }
  }
}

export function drawForest(ctx, w, horizon, ground) {
  for (let x = 0; x < w; x++) {
    const hill = horizon - 10 + Math.round(Math.sin(x * 0.025) * 6 + Math.sin(x * 0.06) * 2);
    px(ctx, x, hill, "#0c1622", 1, ground - hill);
  }
  let x = -10;
  while (x < w + 10) {
    const h = 28 + ((hash(x, 3) * 40) | 0);
    pine(ctx, x, horizon + 4 + ((hash(x, 5) * 6) | 0), h, 0);
    x += 5 + ((hash(x, 8) * 7) | 0);
  }
  x = -14;
  while (x < w + 14) {
    const h = 36 + ((hash(x, 4) * 34) | 0);
    pine(ctx, x, horizon + 16 + ((hash(x, 6) * 8) | 0), h, 1);
    x += 8 + ((hash(x, 11) * 10) | 0);
  }
  x = -8;
  while (x < w + 8) {
    const gap = x > w * 0.42 && x < w * 0.58 && hash(x, 2) > 0.4;
    if (!gap) {
      const h = 44 + ((hash(x, 9) * 28) | 0);
      pine(ctx, x, horizon + 28 + ((hash(x, 6) * 6) | 0), h, hash(x, 7) > 0.55 ? 2 : 1);
    }
    x += 11 + ((hash(x, 13) * 10) | 0);
  }
  roundTree(ctx, (w * 0.28) | 0, horizon + 36, 34);
  roundTree(ctx, (w * 0.74) | 0, horizon + 34, 30);

  for (let y = horizon - 4; y < horizon + 22; y++) {
    const fade = 1 - Math.abs(y - (horizon + 8)) / 18;
    for (let x = 0; x < w; x++) {
      const dither = BAYER[y & 3][x & 3] / 16;
      if (dither < fade * 0.55 && hash(x, y) > 0.35) px(ctx, x, y, PAL.mist);
    }
  }
}

export function drawGround(ctx, w, h, horizon, dirt) {
  for (let y = horizon; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const onDirt = dirt[y * w + x];
      if (onDirt) {
        const n = hash(x >> 1, y >> 1);
        let col = n > 0.78 ? PAL.dirt1 : n > 0.18 ? PAL.dirt0 : PAL.dirt2;
        const edge = (x > 0 && !dirt[y * w + x - 1])
          || (x < w - 1 && !dirt[y * w + x + 1])
          || (y > 0 && !dirt[(y - 1) * w + x])
          || (y < h - 1 && !dirt[(y + 1) * w + x]);
        if (edge) col = PAL.dirtEdge;
        else if (hash(x >> 2, y >> 2) > 0.78) col = PAL.dirt1;
        px(ctx, x, y, col);
      } else {
        const clump = hash(x >> 2, y >> 2);
        let col = PAL.grass0;
        if (clump > 0.62) col = PAL.grass1;
        if (clump > 0.86) col = PAL.grass2;
        if (hash(x, y) > 0.992) col = PAL.grass2;
        if (y < horizon + 18 && hash(x >> 1, y) > 0.82) col = "#0c140e";
        px(ctx, x, y, col);
        if (hash(x, y + 3) > 0.985 && y > horizon + 8) {
          px(ctx, x, y - 1, PAL.grass2);
          px(ctx, x + 1, y, PAL.grass1);
        }
      }
    }
  }
}

export function shoreAt(layout, y) {
  if (layout.portrait) return layout.shoreRight + Math.round(Math.sin(y * 0.045) * 4 + Math.sin(y * 0.11) * 2);
  return layout.shoreBase + Math.round(Math.sin(y * 0.05) * 7 + Math.sin(y * 0.013) * 4);
}

export function inWater(layout, x, y) {
  if (y < layout.horizon + 4) return false;
  if (layout.portrait) {
    const top = layout.waterTop + Math.round(Math.sin(x * 0.06) * 3);
    return y >= top && x <= shoreAt(layout, y);
  }
  return x <= shoreAt(layout, y);
}

export function drawWater(ctx, w, h, layout) {
  for (let y = layout.horizon + 2; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!inWater(layout, x, y)) continue;
      const n = hash(x >> 1, y >> 1);
      const band = Math.sin(x * 0.11 + y * 0.07) + Math.sin(y * 0.2);
      let col = "#0b1724";
      if (band > 0.7 || n > 0.78) col = "#13283a";
      else if (band < -0.8 || n < 0.2) col = "#08121c";
      if (hash(x, y) > 0.985) col = "#1c3a4c";
      const wave = Math.sin(x * 0.09 + y * 0.33) + Math.sin(y * 0.17 - x * 0.04);
      if (wave > 1.15) col = "#1a3c50";
      else if (wave < -1.2) col = "#071018";
      px(ctx, x, y, col);
    }
  }
  for (let y = layout.horizon + 4; y < h; y++) {
    if (layout.portrait && y < layout.waterTop - 4) continue;
    const edge = shoreAt(layout, y);
    px(ctx, edge - 2, y, "#1a3040");
    px(ctx, edge - 1, y, "#2c4654");
    px(ctx, edge, y, "#3d5560");
    px(ctx, edge + 1, y, "#2a3a32");
    px(ctx, edge + 2, y, "#3a3228");
    if ((y & 2) === 0) px(ctx, edge - 3, y, "#4a6270");
  }
  if (layout.portrait) {
    for (let x = 0; x < w; x++) {
      const top = layout.waterTop + Math.round(Math.sin(x * 0.06) * 3);
      if (x > shoreAt(layout, top) + 2) continue;
      px(ctx, x, top - 1, "#3a3228");
      px(ctx, x, top, "#3d5560");
      if ((x & 2) === 0) px(ctx, x, top + 1, "#2c4654");
    }
  }
}

export function drawRipples(ctx, world, time, reduced) {
  const { w, h, layout } = world;
  const t = reduced ? 0 : time;
  for (let i = 0; i < 28; i++) {
    const y = layout.horizon + 10 + ((i * 17) % Math.max(12, h - layout.horizon - 16));
    const drift = reduced ? 0 : Math.round(Math.sin(t * 0.9 + i) * 3);
    const x = 6 + ((i * 29 + drift * 4) % Math.max(20, Math.floor(w * 0.42)));
    if (!inWater(layout, x, y)) continue;
    px(ctx, x, y, i % 2 ? "#1e4258" : "#163448", 5 + (i % 3), 1);
    if (i % 3 === 0) px(ctx, x + 2, y + 1, "#0c1c28", 3, 1);
  }
  const moon = layout.moon;
  const fire = layout.fire;
  for (let i = 0; i < 10; i++) {
    const my = layout.horizon + 16 + i * 5 + Math.round(Math.sin(t * 1.3 + i) * (reduced ? 0 : 1));
    const mx = moon.x + Math.round(Math.sin(t * 0.7 + i * 0.8) * 3) + (i % 3);
    if (inWater(layout, mx, my)) {
      px(ctx, mx, my, i % 2 ? "#b7ab84" : "#efe2b8", 3, 1);
    }
    const fy = fire.y - 8 + i * 3 + Math.round(Math.cos(t * 1.6 + i) * (reduced ? 0 : 1));
    const fx = fire.x - 28 - i * 2 + Math.round(Math.sin(t + i) * 2);
    if (inWater(layout, fx, fy)) px(ctx, fx, fy, i % 2 ? "#c47a38" : "#f0b45a", 3, 1);
  }
}

export function drawBoat(ctx, boat, bob = 0) {
  const { x, w, h } = boat;
  const y = boat.y + bob;
  const hull = [
    [10, 2], [7, 4], [4, 6], [2, 8], [1, 10], [0, h - 6], [1, h - 4], [3, h - 2], [6, h - 1],
  ];
  px(ctx, x + 8, y + h, "#0a1824", w - 12, 2);
  for (let row = 0; row < h; row++) {
    let inset = 1;
    if (row === 0) inset = 12;
    else if (row === 1) inset = 8;
    else if (row === 2) inset = 5;
    else if (row === 3) inset = 3;
    else if (row > h - 3) inset = 3;
    else if (row > h - 5) inset = 2;
    const left = x + inset;
    const width = w - inset - (row > h - 5 ? 2 : 1);
    const yy = y + row;
    px(ctx, left, yy, row === 0 ? "#c4a070" : "#6a4630", width, 1);
    px(ctx, left, yy, "#3a281c", 1, 1);
    px(ctx, left + width - 1, yy, "#2a1c14", 1, 1);
    if (row >= 3 && row <= h - 4) {
      px(ctx, left + 2, yy, "#4a3224", width - 4, 1);
      px(ctx, left + 3, yy, "#2c2018", width - 6, 1);
    }
  }
  px(ctx, x + 8, y + 3, "#8a6244", w - 14, 1);
  px(ctx, x + 14, y + 8, "#7a5438", 12, 2);
  px(ctx, x + 15, y + 8, "#5a3c28", 10, 1);
  px(ctx, x + 6, y + 5, "#d7b57a", 1, 6);
  px(ctx, x + 3, y + 10, "#8a6840", 8, 1);
  px(ctx, x + w - 12, y + 4, "#d7b57a", 1, 7);
  px(ctx, x + w - 16, y + 10, "#8a6840", 9, 1);
  px(ctx, x + 4, y + h - 3, "#163044", w - 8, 1);
  px(ctx, x + 6, y + h - 2, "#1e4258", w - 12, 1);
  px(ctx, x + w - 1, y + 7, "#c4a46a", 9, 1);
  px(ctx, x + w + 7, y + 4, "#5a4030", 2, 9);
  void hull;
}

export function drawLighthouse(ctx, x, base) {
  px(ctx, x - 8, base - 1, "#080a0c", 46, 3);
  px(ctx, x - 7, base - 6, "#3a3834", 8, 5);
  px(ctx, x - 2, base - 8, "#5a564e", 9, 6);
  px(ctx, x + 8, base - 7, "#6a665c", 7, 4);
  px(ctx, x + 16, base - 9, "#4a4842", 8, 6);
  px(ctx, x + 24, base - 6, "#3a3834", 10, 5);
  px(ctx, x + 4, base - 11, "#2e2c28", 22, 3);
  px(ctx, x + 6, base - 12, "#6a665c", 4, 1);
  for (let row = 0; row < 58; row++) {
    const taper = Math.floor(row / 16);
    const left = x + 7 + taper;
    const width = 18 - taper * 2;
    const yy = base - 12 - row;
    const band = Math.floor(row / 8) % 2 === 0;
    px(ctx, left, yy, band ? "#8a3834" : "#e4d8c4", width, 1);
    px(ctx, left, yy, band ? "#a84840" : "#f2ead8", 2, 1);
    px(ctx, left + width - 2, yy, band ? "#5a2424" : "#b8aa96", 2, 1);
  }
  px(ctx, x + 13, base - 22, "#2a2018", 6, 12);
  px(ctx, x + 14, base - 20, "#1a1410", 4, 10);
  px(ctx, x + 17, base - 16, "#d7b57a", 1, 2);
  px(ctx, x + 12, base - 36, "#1a2430", 3, 5);
  px(ctx, x + 13, base - 35, "#f0d090", 1, 2);
  px(ctx, x + 17, base - 48, "#1a2430", 3, 4);
  px(ctx, x + 4, base - 72, "#3a3834", 24, 3);
  px(ctx, x + 5, base - 74, "#6a665c", 22, 2);
  for (let i = 0; i < 6; i++) px(ctx, x + 6 + i * 4, base - 76, "#8a8478", 1, 3);
  px(ctx, x + 8, base - 88, "#24303a", 16, 12);
  px(ctx, x + 9, base - 86, "#ffe2a0", 6, 8);
  px(ctx, x + 16, base - 86, "#fff1c4", 6, 8);
  px(ctx, x + 14, base - 84, "#fff8dc", 2, 4);
  px(ctx, x + 8, base - 88, "#1a2228", 1, 12);
  px(ctx, x + 23, base - 88, "#1a2228", 1, 12);
  px(ctx, x + 7, base - 91, "#3a3030", 18, 3);
  px(ctx, x + 10, base - 95, "#2a2428", 12, 4);
  px(ctx, x + 14, base - 98, "#c4a46a", 3, 3);
}

export function drawBeam(ctx, layout, time, reduced) {
  const lamp = layout.lamp;
  const sweep = reduced ? Math.PI * 0.95 : time * 0.22;
  const reach = layout.beamReach;
  ctx.save();
  for (let i = 6; i < reach; i += 1) {
    const half = 3 + Math.floor(i / 6);
    const fade = 1 - i / reach;
    const cx = lamp.x + Math.cos(sweep) * i;
    const cy = lamp.y + Math.sin(sweep) * i * 0.48;
    for (let s = -half; s <= half; s++) {
      const edge = Math.abs(s) / half;
      const x = Math.round(cx + Math.cos(sweep + Math.PI / 2) * s);
      const y = Math.round(cy + Math.sin(sweep + Math.PI / 2) * s * 0.7);
      if (x < 0 || y < 0 || x >= layout.w || y >= layout.h) continue;
      if (edge > 0.55 && ((x + y) & 1) === 0) continue;
      const alpha = (edge < 0.35 ? 0.22 : edge < 0.7 ? 0.12 : 0.05) * fade;
      if (alpha < 0.02) continue;
      ctx.fillStyle = "rgba(255, 226, 176," + alpha.toFixed(3) + ")";
      ctx.fillRect(x, y, 1, 1);
    }
  }
  ctx.restore();
}

export function drawCabinet(ctx, cab) {
  const { x, base } = cab;
  px(ctx, x - 3, base - 1, "rgba(0,0,0,0.45)", 32, 3);
  px(ctx, x + 1, base - 52, "#2a1814", 26, 50);
  px(ctx, x + 2, base - 51, "#6a4030", 3, 48);
  px(ctx, x + 23, base - 51, "#3a241c", 3, 48);
  px(ctx, x + 4, base - 50, "#4a2c22", 20, 48);
  px(ctx, x + 3, base - 54, "#3a241c", 22, 5);
  px(ctx, x + 5, base - 53, "#c4a46a", 18, 2);
  px(ctx, x + 7, base - 52, "#2a1c10", 2, 1);
  px(ctx, x + 12, base - 52, "#2a1c10", 2, 1);
  px(ctx, x + 17, base - 52, "#2a1c10", 2, 1);
  px(ctx, x + 4, base - 46, "#1a1210", 20, 18);
  px(ctx, x + 6, base - 44, "#0a100c", 16, 14);
  px(ctx, x + 5, base - 45, "#8a8478", 18, 1);
  px(ctx, x + 3, base - 26, "#5a3828", 22, 10);
  px(ctx, x + 4, base - 25, "#7a4c34", 20, 1);
  px(ctx, x + 8, base - 23, "#1a1410", 2, 5);
  px(ctx, x + 7, base - 24, "#2a2018", 4, 2);
  px(ctx, x + 14, base - 22, "#a33a32", 3, 3);
  px(ctx, x + 18, base - 22, "#d7b57a", 3, 3);
  px(ctx, x + 12, base - 14, "#2a1c14", 6, 4);
  px(ctx, x + 13, base - 13, "#1a100c", 4, 2);
  px(ctx, x + 5, base - 8, "#3a241c", 5, 6);
  px(ctx, x + 18, base - 8, "#3a241c", 5, 6);
  px(ctx, x + 6, base - 3, "#1a100c", 3, 2);
  px(ctx, x + 19, base - 3, "#1a100c", 3, 2);
}

export function drawCabinetScreen(ctx, cab, time, on, reduced) {
  const { x, base } = cab;
  const sx = x + 6;
  const sy = base - 44;
  if (!on) {
    px(ctx, sx, sy, "#070c09", 16, 14);
    const rare = !reduced && Math.floor(time * 2) % 11 === 0;
    if (rare) px(ctx, sx + 3, sy + 5, "#163024", 8, 1);
    return;
  }
  px(ctx, x + 5, base - 53, "#f0d090", 18, 2);
  px(ctx, sx, sy, "#1d6a38", 16, 14);
  px(ctx, sx + 1, sy + 1, "#7dff9a", 14, 12);
  const scan = reduced ? 4 : Math.floor(time * 8) % 12;
  px(ctx, sx + 2, sy + 2 + scan, "#d8ffe0", 12, 1);
  px(ctx, sx + 3, sy + 8, "#143820", 10, 1);
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = -10; gx < 34; gx++) {
      const fall = Math.hypot((gx - 12) / 18, gy / 6);
      if (fall > 1) continue;
      if (((gx + gy) & 1) === 0 && fall > 0.45) continue;
      ctx.fillStyle = "rgba(110, 210, 130," + (0.16 * (1 - fall)).toFixed(3) + ")";
      ctx.fillRect(x + gx, base + gy, 1, 1);
    }
  }
}

const FIRE_W = 26;
const FIRE_H = 42;
const FIRE_PAL = [
  null,
  "#4a140c",
  "#7a1c0c",
  "#b02c10",
  "#e04a14",
  "#ff7a22",
  "#ffb24a",
  "#ffe2a0",
  "#fff6d2",
];

export function createFire() {
  const fire = {
    w: FIRE_W,
    h: FIRE_H,
    heat: new Uint8Array(FIRE_W * FIRE_H),
    cool: new Uint8Array(FIRE_W * FIRE_H),
    acc: 0,
    strength: 0.72,
    sparks: [],
    smoke: [],
    seed: 1,
  };
  for (let i = 0; i < fire.cool.length; i++) fire.cool[i] = (hash(i, 3) * 3) | 0;
  for (let n = 0; n < 18; n++) stepFire(fire, 1, false);
  return fire;
}

function fireRand(fire) {
  fire.seed = (fire.seed * 1664525 + 1013904223) >>> 0;
  return fire.seed / 4294967296;
}

export function stepFire(fire, poke, reduced) {
  const { w, h, heat } = fire;
  if (reduced) {
    fire.strength += (0.7 - fire.strength) * 0.08;
    return;
  }
  for (let y = 0; y < h - 1; y++) {
    for (let x = 0; x < w; x++) {
      const src = heat[(y + 1) * w + x];
      const decay = fire.cool[y * w + x] + (fireRand(fire) > 0.5 ? 1 : 0) + (y < 12 ? 1 : 0);
      const lean = fire.lean || 0;
      const windRoll = fireRand(fire);
      const wind = windRoll < 0.28 + lean * 0.12 ? -1 : windRoll > 0.72 + lean * 0.12 ? 1 : 0;
      const dx = Math.max(0, Math.min(w - 1, x + wind));
      heat[y * w + dx] = Math.max(0, src - decay);
    }
  }
  fire.lean = Math.sin((fire.phase = (fire.phase || 0) + 0.07)) ;
  const base = poke ? 52 : 38;
  for (let x = 0; x < w; x++) {
    const tongue = x === 8 || x === 12 || x === 16;
    const inBed = x > 6 && x < w - 7;
    heat[(h - 1) * w + x] = inBed ? Math.min(56, base + (tongue ? 6 : 0) + ((fireRand(fire) * 5) | 0)) : 0;
    heat[(h - 2) * w + x] = inBed ? Math.min(52, heat[(h - 1) * w + x] - (tongue ? 0 : 3)) : 0;
    if (poke && inBed) heat[(h - 4) * w + x] = Math.max(heat[(h - 4) * w + x], 28);
  }
  let sum = 0;
  for (let x = 4; x < w - 4; x++) sum += heat[(h - 3) * w + x];
  const target = Math.min(1.08, sum / ((w - 8) * 36));
  fire.strength += (target - fire.strength) * 0.18;

  if (fireRand(fire) < (poke ? 0.8 : 0.18) && fire.sparks.length < 7) {
    fire.sparks.push({
      x: 10 + fireRand(fire) * 8,
      y: h - 8 - fireRand(fire) * 6,
      vx: (fireRand(fire) - 0.5) * 0.6,
      vy: -0.45 - fireRand(fire) * 0.5,
      life: 8 + fireRand(fire) * 8,
    });
  }
  if (fireRand(fire) < 0.22 && fire.smoke.length < 4) {
    fire.smoke.push({
      x: 12 + fireRand(fire) * 5,
      y: 8 + fireRand(fire) * 4,
      life: 10 + fireRand(fire) * 8,
    });
  }
  for (const spark of fire.sparks) {
    spark.x += spark.vx;
    spark.y += spark.vy;
    spark.vy -= 0.01;
    spark.life -= 1;
  }
  fire.sparks = fire.sparks.filter((spark) => spark.life > 0);
  for (const puff of fire.smoke) {
    puff.y -= 0.35;
    puff.x += fireRand(fire) < 0.5 ? -0.15 : 0.15;
    puff.life -= 1;
  }
  fire.smoke = fire.smoke.filter((puff) => puff.life > 0);
}

export function updateFire(fire, dt, poke, reduced) {
  if (reduced) {
    stepFire(fire, 0, true);
    return;
  }
  fire.acc += dt;
  const step = 1 / 14;
  let guard = 0;
  while (fire.acc >= step && guard < 3) {
    fire.acc -= step;
    stepFire(fire, poke, false);
    guard += 1;
  }
}

export function drawFirepit(ctx, x, y) {
  px(ctx, x - 17, y + 10, "rgba(0,0,0,0.4)", 34, 3);
  const stones = [
    [-15, 4, 5, 3], [-10, 8, 5, 3], [-4, 10, 5, 3], [2, 10, 5, 3], [8, 8, 5, 3],
    [13, 4, 5, 3], [14, -1, 4, 3], [10, -5, 5, 3], [3, -7, 5, 3], [-4, -7, 5, 3],
    [-11, -5, 5, 3], [-16, -1, 4, 3],
  ];
  for (const [dx, dy, sw, sh] of stones) {
    px(ctx, x + dx, y + dy, PAL.stone, sw, sh);
    px(ctx, x + dx + 1, y + dy, PAL.stoneHi, 2, 1);
    px(ctx, x + dx + 1, y + dy + sh - 1, "#8a5a38", sw - 2, 1);
  }
}

export function drawFlame(ctx, fire, x, y, time, poke, reduced) {
  const pulse = reduced ? 0.55 : 0.42 + Math.sin(time * 1.5) * 0.1;
  const embers = [
    [-5, 2], [-3, 3], [-1, 2], [1, 3], [3, 2], [5, 3], [-4, 1], [0, 1], [4, 1], [-2, 4], [2, 4],
  ];
  for (const [dx, dy] of embers) {
    const hot = pulse > 0.5 || ((dx + dy) & 1) === 0;
    px(ctx, x + dx, y + dy, hot ? "#ff7a22" : "#c44a14");
    if (hot && dy < 3) px(ctx, x + dx, y + dy - 1, "#ffb24a");
  }
  const ox = Math.round(x - fire.w / 2);
  const oy = Math.round(y + 3 - fire.h);
  for (let row = 0; row < fire.h; row++) {
    for (let col = 0; col < fire.w; col++) {
      const heat = fire.heat[row * fire.w + col];
      if (heat < 10) continue;
      const left = col > 0 ? fire.heat[row * fire.w + col - 1] : 0;
      const right = col < fire.w - 1 ? fire.heat[row * fire.w + col + 1] : 0;
      if (heat < 16 && left < 10 && right < 10) continue;
      const height = (fire.h - 1 - row) / fire.h;
      let colr = "#7a1c0c";
      if (height < 0.28 && heat > 28) colr = heat > 40 ? "#fff1c0" : "#ffe2a0";
      else if (height < 0.5) colr = heat > 30 ? "#ffb24a" : "#ff7a22";
      else if (height < 0.74) colr = heat > 22 ? "#e04a14" : "#b02c10";
      else colr = heat > 18 ? "#b02c10" : "#7a1c0c";
      px(ctx, ox + col, oy + row, colr);
    }
  }
  if (!reduced) {
    for (const spark of fire.sparks) {
      px(ctx, Math.round(ox + spark.x), Math.round(oy + spark.y), spark.life > 6 ? "#ffe2a0" : "#ff9a32");
    }
    for (const puff of fire.smoke) {
      if (puff.life < 3) continue;
      ctx.fillStyle = "rgba(150,146,140,0.32)";
      ctx.fillRect(Math.round(ox + puff.x), Math.round(oy + puff.y), 1, 2);
    }
  }
  for (let i = 0; i < 16; i++) {
    px(ctx, x - 10 + i, y + 3 - Math.round(i * 0.22), i < 2 || i > 13 ? "#1a100c" : "#8a5a38", 2, 2);
    px(ctx, x - 8 + i, y + Math.round(i * 0.16), i < 2 || i > 13 ? "#24140e" : "#6a4630", 2, 2);
  }
}

function textWidth(text, scale) {
  return text.length * 6 * scale - scale;
}

export function drawSign(ctx, cx, top, text) {
  const scale = 1;
  const tw = textWidth(text, scale);
  const w = tw + 10;
  const h = 13;
  const x = Math.round(cx - w / 2);
  px(ctx, x + 1, top + h, "rgba(0,0,0,0.35)", w, 2);
  px(ctx, x, top, "#2a1c12", w, h);
  px(ctx, x + 1, top + 1, PAL.sign, w - 2, h - 2);
  px(ctx, x + 1, top + 1, "#e6d3a4", w - 2, 1);
  px(ctx, x + 2, top + h - 2, "#8a6840", w - 4, 1);
  let tx = x + 5;
  for (const ch of text) {
    const glyph = GLYPHS[ch];
    if (glyph) {
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 5; col++) {
          if (glyph[row][col] === "1") px(ctx, tx + col, top + 3 + row, PAL.signInk);
        }
      }
    }
    tx += 6;
  }
  return { x, y: top, w, h };
}

export function drawHero(ctx, x, y, face, frame, moving, time, burn = 0) {
  const ox = Math.round(x) - 8;
  const oy = Math.round(y) - 26;
  const step = moving ? Math.floor(frame) % 4 : 0;
  const idle = !moving && Math.sin(time * 2.2) > 0.35 ? 1 : 0;
  const bob = moving && (step === 1 || step === 3) ? 1 : idle;
  px(ctx, ox + 2, oy + 24, "rgba(0,0,0,0.4)", 12, 2);

  const leftLift = moving && (step === 1 || (face !== "down" && face !== "up" && step === 2)) ? 1 : 0;
  const rightLift = moving && (step === 3 || (face !== "down" && face !== "up" && step === 0)) ? 1 : 0;
  const stride = face === "left" ? -1 : face === "right" ? 1 : 0;

  px(ctx, ox + 4 + stride, oy + 18 - bob, "#1c161c", 3, 6 - leftLift);
  px(ctx, ox + 9 - stride, oy + 18 - bob, "#1c161c", 3, 6 - rightLift);
  px(ctx, ox + 4 + stride, oy + 23 - leftLift - bob, "#120e12", 3, 1);
  px(ctx, ox + 9 - stride, oy + 23 - rightLift - bob, "#120e12", 3, 1);

  const sway = moving ? (step < 2 ? -1 : 1) : 0;
  px(ctx, ox + 2 + sway, oy + 12 - bob, PAL.cloak, 13, 11);
  px(ctx, ox + 1 + sway, oy + 14 - bob, PAL.cloakDim, 2, 8);
  px(ctx, ox + 14 + sway, oy + 14 - bob, PAL.cloakDim, 2, 8);
  px(ctx, ox + 4, oy + 13 - bob, PAL.cloakHi, 2, 7);
  px(ctx, ox + 3 + sway, oy + 22 - bob, "#6a5034", 11, 1);
  if (face === "left") px(ctx, ox + 13, oy + 15 - bob, PAL.cloakDim, 3, 6);
  if (face === "right") px(ctx, ox + 1, oy + 15 - bob, PAL.cloakDim, 3, 6);

  px(ctx, ox + 5, oy + 1 - bob, PAL.hood, 7, 2);
  px(ctx, ox + 3, oy + 3 - bob, PAL.hood, 11, 4);
  px(ctx, ox + 2, oy + 6 - bob, PAL.hood, 13, 6);
  px(ctx, ox + 4, oy + 2 - bob, PAL.hoodHi, 4, 1);
  px(ctx, ox + 3, oy + 5 - bob, "#1a2230", 2, 5);
  px(ctx, ox + 5, oy + 7 - bob, "#100c10", 7, 5);

  if (face === "up") {
    px(ctx, ox + 4, oy + 4 - bob, PAL.hood, 9, 6);
    px(ctx, ox + 6, oy + 3 - bob, PAL.hoodHi, 3, 1);
  } else if (face === "left") {
    px(ctx, ox + 4, oy + 7 - bob, PAL.skin, 3, 3);
    px(ctx, ox + 4, oy + 7 - bob, "#201410", 1, 1);
  } else if (face === "right") {
    px(ctx, ox + 9, oy + 7 - bob, PAL.skin, 3, 3);
    px(ctx, ox + 11, oy + 7 - bob, "#201410", 1, 1);
  } else {
    px(ctx, ox + 6, oy + 8 - bob, PAL.skin, 5, 2);
    px(ctx, ox + 6, oy + 8 - bob, "#201410", 1, 1);
    px(ctx, ox + 9, oy + 8 - bob, "#201410", 1, 1);
  }
  px(ctx, ox + 7, oy + 12 - bob, "#e0c080", 2, 2);
  if (burn > 0) {
    ctx.fillStyle = "rgba(196, 48, 36," + Math.min(0.55, 0.28 + burn * 0.3) + ")";
    ctx.fillRect(ox + 1, oy + 1 - bob, 15, 24);
  }
}

export function drawEyes(ctx, pairs, time, watch) {
  const blink = Math.floor(time * 0.55) % 8 === 0;
  for (const [ex, ey] of pairs) {
    const shift = watch ? 1 : 0;
    if (blink) {
      px(ctx, ex, ey + 1, PAL.eye, 3, 1);
      px(ctx, ex + 5, ey + 1, PAL.eye, 3, 1);
    } else {
      px(ctx, ex + shift, ey, PAL.eye, 3, 2);
      px(ctx, ex + 5 + shift, ey, PAL.eye, 3, 2);
      px(ctx, ex + 1 + shift, ey, "#f4ffd0", 1, 1);
      px(ctx, ex + 6 + shift, ey, "#f4ffd0", 1, 1);
    }
  }
}

function lampLevel(x, y, lamp) {
  const dx = x - lamp.x;
  const dy = (y - lamp.y) * 1.12;
  const d = Math.hypot(dx, dy) / lamp.r;
  const dither = BAYER[y & 3][x & 3] / 15;
  const stepped = d + (dither - 0.5) * 0.06;
  const level = stepped < 0.28 ? 1 : stepped < 0.48 ? 0.82 : stepped < 0.68 ? 0.58 : stepped < 0.88 ? 0.34 : stepped < 1.05 ? 0.16 : 0;
  return level * lamp.s;
}

export function bakeLights(w, h, lights) {
  const fire = new Float32Array(w * h);
  const rest = new Float32Array(w * h);
  const flame = lights[0];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      fire[i] = lampLevel(x, y, flame);
      let light = 0.16;
      for (let n = 1; n < lights.length; n++) light = Math.max(light, lampLevel(x, y, lights[n]));
      const edge = Math.hypot((x - flame.x) / (w * 0.62), (y - flame.y) / (h * 0.7));
      const vignette = Math.max(0, edge - 0.55) * 0.55;
      rest[i] = Math.max(0.05, light - vignette);
    }
  }
  return { fire, rest };
}

function paintLightMap(w, h, fire, rest, flick) {
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(w, h);
  const data = image.data;
  for (let i = 0, p = 0; i < fire.length; i++, p += 4) {
    const lit = fire[i] * flick;
    const light = lit > rest[i] ? lit : rest[i];
    data[p] = Math.min(255, (0.42 + light * 0.85) * 255 + 36 * light);
    data[p + 1] = Math.min(255, (0.4 + light * 0.7) * 255 + 14 * light);
    data[p + 2] = Math.min(255, (0.5 + light * 0.38) * 255);
    data[p + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export function bakeLightMaps(w, h, lights) {
  const baked = bakeLights(w, h, lights);
  const flickers = [0.94, 1, 1.05, 0.98];
  return flickers.map((flick) => paintLightMap(w, h, baked.fire, baked.rest, flick));
}

export function applyFirelight(ctx, maps, time, reduced, strength = 1) {
  let flick = 1;
  if (!reduced) {
    if (strength < 0.62) flick = 0;
    else if (strength < 0.74) flick = 3;
    else if (strength < 0.88) flick = 1;
    else flick = 2;
  }
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.drawImage(maps[flick], 0, 0);
  ctx.restore();
}

export { PAL };
