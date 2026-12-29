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

export function drawTower(ctx, x, base, fireX) {
  const face = fireX >= x + 15 ? 1 : -1;
  px(ctx, x - 3, base - 1, "#080c0a", 36, 3);
  px(ctx, x, base - 78, PAL.slate, 30, 78);
  px(ctx, x, base - 78, face < 0 ? "#6a5848" : PAL.slateHi, 3, 78);
  px(ctx, x + 27, base - 78, face > 0 ? "#6a4a32" : "#242a34", 3, 78);
  for (let y = base - 74; y < base - 4; y += 6) {
    px(ctx, x + 3, y, "#2a3140", 24, 1);
  }
  px(ctx, x - 2, base - 86, PAL.slateHi, 8, 10);
  px(ctx, x + 8, base - 82, PAL.slate, 7, 6);
  px(ctx, x + 16, base - 88, "#5a6474", 8, 12);
  px(ctx, x + 25, base - 83, PAL.slate, 7, 7);
  px(ctx, x + 10, base - 50, "#1a100a", 10, 14);
  px(ctx, x + 12, base - 48, PAL.glow, 6, 10);
  px(ctx, x + 14, base - 46, "#fff1c4", 2, 3);
  px(ctx, x + 9, base - 20, "#120c0a", 12, 20);
  px(ctx, x + 11, base - 18, PAL.woodDim, 8, 18);
  px(ctx, x + 16, base - 10, "#d7b57a", 1, 2);
  px(ctx, x + 2, base - 8, "#1a281c", 3, 6);
}

export function drawWorkshop(ctx, x, base, fireX) {
  const face = fireX <= x + 25 ? -1 : 1;
  px(ctx, x - 5, base - 1, "#080c0a", 60, 3);
  px(ctx, x, base - 34, PAL.wood, 50, 34);
  px(ctx, x, base - 34, face < 0 ? "#8a6240" : "#7a5640", 3, 34);
  px(ctx, x + 47, base - 34, face > 0 ? "#8a5a38" : PAL.woodDim, 3, 34);
  for (let i = 1; i < 6; i++) px(ctx, x + i * 8, base - 32, PAL.woodDim, 1, 30);
  for (let i = 0; i < 18; i++) {
    px(ctx, x - 6 + i, base - 34 - i, i % 2 ? PAL.roof : "#4a2a22", 62 - i * 2, 1);
  }
  px(ctx, x + 36, base - 58, "#3e3a36", 8, 18);
  px(ctx, x + 35, base - 60, "#524c46", 10, 3);
  px(ctx, x + 7, base - 24, "#1a1008", 14, 12);
  px(ctx, x + 9, base - 22, PAL.glow, 10, 8);
  px(ctx, x + 28, base - 20, "#1a100c", 12, 20);
  px(ctx, x + 30, base - 18, PAL.woodDim, 8, 18);
  px(ctx, x - 10, base - 6, PAL.wood, 10, 2);
  px(ctx, x - 9, base - 9, "#5a3a28", 8, 2);
}

export function drawBoard(ctx, x, base) {
  px(ctx, x - 2, base - 1, "rgba(0,0,0,0.45)", 28, 3);
  px(ctx, x + 2, base, "#0a0c0a", 20, 2);
  px(ctx, x + 4, base - 18, PAL.woodDim, 3, 18);
  px(ctx, x + 17, base - 18, PAL.woodDim, 3, 18);
  px(ctx, x + 4, base - 18, PAL.woodHi, 1, 18);
  px(ctx, x, base - 30, PAL.wood, 24, 14);
  px(ctx, x, base - 30, PAL.woodHi, 24, 1);
  px(ctx, x, base - 17, PAL.woodDim, 24, 1);
  px(ctx, x - 2, base - 34, PAL.roof, 28, 4);
  px(ctx, x - 1, base - 36, "#5a3428", 26, 2);
  px(ctx, x + 2, base - 27, "#e6d7b4", 6, 8);
  px(ctx, x + 10, base - 26, "#dccba8", 5, 7);
  px(ctx, x + 16, base - 27, "#efe2c4", 5, 6);
  px(ctx, x + 3, base - 25, "#8a4030", 1, 1);
  px(ctx, x + 12, base - 24, "#8a4030", 1, 1);
}

export function drawFirepit(ctx, x, y) {
  px(ctx, x - 14, y + 8, "rgba(0,0,0,0.35)", 28, 3);
  const stones = [
    [-12, 2], [-8, 6], [-2, 8], [4, 7], [10, 4], [12, -1], [7, -4], [0, -5], [-7, -4],
  ];
  for (const [dx, dy] of stones) {
    px(ctx, x + dx, y + dy, PAL.stone, 4, 3);
    px(ctx, x + dx + 1, y + dy, PAL.stoneHi, 2, 1);
  }
  px(ctx, x - 8, y, PAL.woodDim, 16, 3);
  px(ctx, x - 6, y - 2, "#3e2818", 12, 2);
  px(ctx, x - 1, y - 3, PAL.wood, 3, 6);
}

export function drawFlame(ctx, x, y, time, poke) {
  const f = Math.floor(time * (poke ? 12 : 7)) % 4;
  const sway = [0, 1, 0, -1][f];
  const h = (poke ? 20 : 15) + [0, 3, -1, 2][f];
  for (let i = 0; i < h; i++) {
    const t = i / h;
    const half = Math.max(0, Math.round((1 - t) * (poke ? 7 : 5)));
    const col = t > 0.72 ? PAL.fireHot : t > 0.38 ? PAL.fire : "#c44414";
    px(ctx, x - half + (t > 0.4 ? sway : 0), y - 2 - i, col, half * 2 + 1, 1);
  }
  if (Math.floor(time * 9) % 3 === 0) px(ctx, x + sway, y - h - 2, "#ffd089");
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

export function applyFirelight(ctx, maps, time, reduced) {
  const flick = reduced ? 1 : Math.floor(time * 3.2) % maps.length;
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.drawImage(maps[reduced ? 1 : flick], 0, 0);
  ctx.restore();
}

export { PAL };
