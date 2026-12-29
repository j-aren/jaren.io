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
  for (let y = horizon - 4; y < horizon + 22; y++) {
    const fade = 1 - Math.abs(y - (horizon + 8)) / 18;
    for (let x = 0; x < w; x++) {
      const dither = BAYER[y & 3][x & 3] / 16;
      if (dither < fade * 0.55 && hash(x, y) > 0.35) px(ctx, x, y, PAL.mist);
    }
  }
}

function clearingDistance(dirt, w, h, x, y) {
  let best = 18;
  for (let oy = -16; oy <= 16; oy++) {
    const yy = y + oy;
    if (yy < 0 || yy >= h) continue;
    for (let ox = -16; ox <= 16; ox++) {
      const xx = x + ox;
      if (xx < 0 || xx >= w) continue;
      if (dirt[yy * w + xx] !== 1) continue;
      const d = Math.hypot(ox, oy);
      if (d < best) best = d;
    }
  }
  return best;
}

export function drawGround(ctx, w, h, horizon, dirt) {
  for (let y = horizon; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const onDirt = dirt[y * w + x];
      if (onDirt) {
        const edge = (x > 0 && !dirt[y * w + x - 1])
          || (x < w - 1 && !dirt[y * w + x + 1])
          || (y > 0 && !dirt[(y - 1) * w + x])
          || (y < h - 1 && !dirt[(y + 1) * w + x]);
        if (edge && hash(x, y) > 0.78) {
          px(ctx, x, y, hash(x, y + 2) > 0.5 ? PAL.grass1 : PAL.grass0);
          continue;
        }
        const n = hash(x >> 1, y >> 1);
        let col = n > 0.78 ? PAL.dirt1 : n > 0.18 ? PAL.dirt0 : PAL.dirt2;
          if (onDirt === 2) {
          const fade = Math.min(1, clearingDistance(dirt, w, h, x, y) / 8);
          if (fade < 0.35) col = n > 0.7 ? PAL.dirt1 : n > 0.25 ? PAL.dirt0 : PAL.dirt2;
          else col = fade < 0.7 ? "#5a4030" : "#4a3426";
          if (fade > 0.55 && hash(x, y) > 0.94) col = "#3e2c20";
        } else if (hash(x >> 2, y >> 2) > 0.78) col = PAL.dirt1;
        px(ctx, x, y, col);
        if (onDirt === 2 && !edge && hash(x * 5, y * 7) > 0.955 && hash(x, y + 9) > 0.55) {
          px(ctx, x - 1, y, "#5c564c", 7, 3);
          px(ctx, x, y, "#d2c8b4", 5, 1);
          px(ctx, x, y + 1, "#9a9284", 5, 1);
          px(ctx, x + 1, y + 2, "#4a453e", 4, 1);
        }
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
        const beside = (x > 0 && dirt[y * w + x - 1] === 2) || (x < w - 1 && dirt[y * w + x + 1] === 2)
          || (y > 0 && dirt[(y - 1) * w + x] === 2) || (y < h - 1 && dirt[(y + 1) * w + x] === 2);
        if (beside && hash(x, y + 7) > 0.82) {
          px(ctx, x, y - 1, PAL.grass2);
          px(ctx, x + 1, y, PAL.grass1);
        }
      }
    }
  }
}

export function shoreAt(layout, y) {
  const wobble = Math.round(Math.sin(y * 0.05) * 6 + Math.sin(y * 0.013) * 3);
  if (layout.portrait) {
    const along = Math.max(0, y - layout.waterTop);
    const taper = along < 22 ? Math.round((22 - along) * 0.7) : 0;
    return layout.shoreRight + wobble - taper;
  }
  const along = Math.max(0, y - layout.horizon);
  const taper = along < 26 ? Math.round((26 - along) * 0.85) : 0;
  return layout.shoreBase + wobble - taper;
}

export function inWater(layout, x, y) {
  if (y < layout.horizon) return false;
  if (layout.portrait) {
    const along = x;
    const top = layout.waterTop + Math.round(Math.sin(x * 0.06) * 2);
    return y >= top && x <= shoreAt(layout, y);
  }
  return x <= shoreAt(layout, y);
}

export function drawWater(ctx, w, h, layout) {
  for (let y = layout.horizon; y < h; y++) {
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
  for (let y = layout.horizon; y < h; y++) {
    if (layout.portrait && y < layout.waterTop) continue;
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
}

function coveredByScene(layout, x, y) {
  const boat = layout.boat;
  const dock = layout.dock;
  if (boat && x >= boat.x - 4 && x <= boat.x + boat.w + 6 && y >= boat.y - boat.mast && y <= boat.y + boat.h + 4) return true;
  if (dock && x >= dock.x - 2 && x <= dock.x + dock.w + 2 && y >= dock.y - 2 && y <= dock.y + dock.h + 8) return true;
  const signs = layout.signs || {};
  for (const key of ["intro", "projects", "interests"]) {
    const sign = signs[key];
    if (!sign) continue;
    const label = key === "intro" ? "Intro" : key === "projects" ? "Projects" : "Interests";
    const sw = label.length * 6 + 10;
    if (x >= sign.x - sw / 2 - 1 && x <= sign.x + sw / 2 + 1 && y >= sign.y - 1 && y <= sign.y + 15) return true;
  }
  return false;
}

export function drawMoonReflection(ctx, layout, time, reduced) {
  const moon = layout.moon;
  let top = layout.portrait ? layout.waterTop + 10 : layout.horizon + 40;
  while (top < layout.h - 30 && !inWater(layout, moon.x, top)) top += 1;
  const rows = 24;
  for (let row = 0; row < rows; row++) {
    if (row % 3 === 2) continue;
    const stretch = row / rows;
    const y = top + row + Math.round(stretch * 4);
    const srcY = 12 - Math.round((row / rows) * 24);
    const drift = reduced ? 0 : Math.sin(time * 0.9 + row * 0.7);
    const shift = Math.round(drift * (1.2 + stretch * 1.6));
    const wide = 1 + stretch * 0.18;
    for (let x = -16; x <= 16; x++) {
      const sx = x / wide;
      const d = Math.hypot(sx + 1, srcY);
      if (d > 12.2) continue;
      if (Math.hypot(sx - 4, srcY + 0.5) < 9.4) continue;
      const pxX = moon.x + x + shift;
      if (y < 0 || y >= layout.h || !inWater(layout, pxX, y) || coveredByScene(layout, pxX, y)) continue;
      const col = d > 10.6 ? "#3d5564" : "#6d8494";
      px(ctx, pxX, y, col);
    }
  }
}

export function drawDock(ctx, dock) {
  px(ctx, dock.x + 1, dock.y + dock.h + 1, "rgba(4,10,16,0.45)", dock.w - 2, 2);
  for (let x = dock.x; x < dock.x + dock.w; x++) {
    const plank = Math.floor((x - dock.x) / 4);
    for (let y = dock.y; y < dock.y + dock.h; y++) {
      const edge = y === dock.y || y === dock.y + dock.h - 1;
      px(ctx, x, y, edge ? "#3e2a1c" : plank % 2 ? "#7a5438" : "#6a4630");
    }
    if ((x - dock.x) % 4 === 0) px(ctx, x, dock.y + 1, "#8d6844", 1, dock.h - 2);
  }
  const posts = [dock.x + 3, dock.x + Math.floor(dock.w * 0.45), dock.x + dock.w - 6];
  for (const px0 of posts) {
    px(ctx, px0, dock.y + dock.h, "#3a281c", 3, 7);
    px(ctx, px0, dock.y + dock.h, "#5a4030", 1, 7);
    px(ctx, px0 - 1, dock.y + dock.h + 6, "#163044", 5, 1);
  }
}

function boatSheer(boat, col, y) {
  const t = col / Math.max(1, boat.w - 1);
  const smile = Math.sin(Math.min(1, t / 0.9) * Math.PI);
  const bowLift = t > 0.78 ? Math.round(((t - 0.78) / 0.22) * 4) : 0;
  const sternLift = t < 0.14 ? Math.round(((0.14 - t) / 0.14) * 2) : 0;
  return y + 3 + Math.round(smile * 3) - bowLift - sternLift;
}

function boatBottom(boat, col, y) {
  const t = col / Math.max(1, boat.w - 1);
  const sheer = boatSheer(boat, col, y);
  if (t > 0.9) return sheer + Math.max(0, Math.round((1 - t) / 0.1 * 2));
  if (t < 0.07) return sheer + 5;
  const belly = Math.sin(((t - 0.07) / 0.86) * Math.PI);
  return sheer + 4 + Math.round(belly * (boat.h - 6));
}

function paintHull(ctx, boat, y, fromCol, toCol) {
  for (let col = fromCol; col < toCol; col++) {
    const sheer = boatSheer(boat, col, y);
    const bottom = boatBottom(boat, col, y);
    const thick = Math.max(1, bottom - sheer);
    for (let yy = sheer; yy <= bottom; yy++) {
      const along = (yy - sheer) / thick;
      let plank = along < 0.22 ? "#8a5c3a" : along < 0.48 ? "#745034" : along < 0.74 ? "#63442c" : "#4a3224";
      px(ctx, boat.x + col, yy, plank);
    }
    px(ctx, boat.x + col, sheer, "#e0c090");
    for (const seam of [0.32, 0.55, 0.78]) {
      const yy = sheer + Math.round(thick * seam);
      if (yy > sheer && yy < bottom) px(ctx, boat.x + col, yy, "#3a281c");
    }
    px(ctx, boat.x + col, bottom, "#2a1c14");
  }
}

export function drawBoat(ctx, boat, bob = 0) {
  const { w } = boat;
  const y = boat.y + bob;
  for (let col = 3; col < w - 2; col++) {
    const bottom = boatBottom(boat, col, y);
    px(ctx, boat.x + col, bottom + 1, "rgba(4,10,16,0.62)", 1, 2);
    if ((col & 3) === 1) px(ctx, boat.x + col, bottom + 3, "#1a3344", 2, 1);
  }
  paintHull(ctx, boat, y, 0, w);
  const mastCol = Math.round(w * 0.56);
  const mastX = boat.x + mastCol;
  const mastH = boat.mast;
  const hullTop = boatSheer(boat, mastCol, y);
  const hullFoot = boatBottom(boat, mastCol, y) - 1;
  px(ctx, mastX, y - mastH, "#c4a46a", 2, hullFoot - (y - mastH));
  px(ctx, mastX, hullTop, "#8a6840", 2, hullFoot - hullTop);
  const sailTop = y - mastH + 2;
  const boomY = hullTop - 3;
  const sailH = boomY - sailTop;
  for (let row = 0; row <= sailH; row++) {
    const t = row / Math.max(1, sailH);
    const span = 2 + Math.round(Math.sin(Math.min(1, t * 1.05) * Math.PI * 0.5) * w * 0.32);
    px(ctx, mastX + 2, sailTop + row, t < 0.12 ? "#f7f0de" : "#e7d7b6", span, 1);
    px(ctx, mastX + 2 + span - 1, sailTop + row, "#cbb892");
  }
  px(ctx, mastX, boomY, "#8a6840", Math.round(w * 0.32) + 3, 2);
  px(ctx, mastX, y - mastH, "#e6cc96", 2, hullFoot - (y - mastH));
  px(ctx, mastX - 1, y - mastH - 1, "#8a6840", 4, 2);
}

export function drawBoatGunwale(ctx, boat, bob = 0) {
  paintHull(ctx, boat, boat.y + bob, 1, boat.w - 1);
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

export function drawHouse(ctx, house, near) {
  const { x, base } = house;
  px(ctx, x - 4, base - 1, "rgba(0,0,0,0.42)", 46, 3);
  px(ctx, x - 1, base - 2, "#1a2818", 4, 3);
  px(ctx, x + 34, base - 2, "#1c2c1a", 5, 3);
  px(ctx, x + 36, base - 4, "#243820", 3, 3);
  px(ctx, x + 1, base - 34, "#4a3226", 36, 34);
  for (let row = 0; row < 8; row++) px(ctx, x + 2, base - 32 + row * 4, "#3a281e", 34, 1);
  px(ctx, x + 2, base - 33, "#6a4a36", 2, 32);
  px(ctx, x + 34, base - 33, "#2e2018", 2, 32);
  for (let row = 0; row < 7; row++) {
    const yy = base - 34 - row * 2;
    const inset = row;
    px(ctx, x - 3 + inset, yy, row % 2 ? "#3a241c" : "#4a2e22", 42 - inset * 2, 2);
    px(ctx, x - 3 + inset, yy, "#5a3a2a", 42 - inset * 2, 1);
  }
  px(ctx, x + 27, base - 54, "#3a3430", 6, 14);
  px(ctx, x + 26, base - 56, "#524c46", 8, 2);
  const glow = near ? "#ffe7b0" : "#e0b060";
  const pane = near ? "#fff1c8" : "#f0c878";
  for (const wx of [x + 6, x + 24]) {
    px(ctx, wx, base - 26, "#1a100c", 9, 9);
    px(ctx, wx + 1, base - 25, glow, 7, 7);
    px(ctx, wx + 4, base - 25, "#6a4820", 1, 7);
    px(ctx, wx + 1, base - 22, "#6a4820", 7, 1);
    px(ctx, wx + 2, base - 24, pane, 1, 1);
  }
  px(ctx, x + 4, base + 1, "rgba(255, 186, 90, 0.16)", 12, 3);
  px(ctx, x + 22, base + 1, "rgba(255, 186, 90, 0.16)", 12, 3);
  px(ctx, x + 14, base - 18, "#c4a070", 10, 18);
  px(ctx, x + 15, base - 17, near ? "#8a5a34" : "#a87448", 8, 17);
  px(ctx, x + 16, base - 16, near ? "#6a4028" : "#8a5c38", 6, 15);
  px(ctx, x + 20, base - 9, "#f0d8a0", 1, 2);
  px(ctx, x + 13, base, "#6a6258", 12, 2);
  px(ctx, x + 14, base + 2, "#4a453e", 10, 1);
}

export function drawHouseSmoke(ctx, house, time, reduced) {
  const x = house.x + 30;
  const base = house.base - 56;
  const drift = reduced ? 0 : time;
  for (let i = 0; i < 7; i++) {
    const yy = base - i * 3 - (reduced ? 0 : Math.round((drift * 6 + i) % 3));
    const xx = x + Math.round(Math.sin(drift * 1.3 + i * 0.8) * (reduced ? 0 : 1.4)) + (i > 3 ? 1 : 0);
    const shade = i < 3 ? "rgba(168,164,156,0.55)" : "rgba(140,138,132,0.28)";
    px(ctx, xx, yy, shade, i < 4 ? 2 : 1, 2);
  }
}

const FIRE_W = 32;
const FIRE_H = 80;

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
  fire.pokeBoost = poke ? 1 : 0;
  if (reduced) {
    fire.strength += (0.7 - fire.strength) * 0.08;
    return;
  }
  const next = new Uint8Array(w);
  for (let y = h - 2; y >= 0; y--) {
    next.fill(0);
    for (let x = 0; x < w; x++) {
      const src = heat[(y + 1) * w + x];
      const headroom = y < 28 ? Math.floor((28 - y) / 4) : 0;
      const decay = fire.cool[y * w + x] + (fireRand(fire) > 0.58 ? 1 : 0) + headroom + (y < 14 ? 2 : 0) - (fire.pokeBoost && y > 18 ? 1 : 0);
      const lean = fire.lean || 0;
      const windRoll = fireRand(fire);
      let wind = 0;
      if (windRoll < 0.18 + lean * 0.08) wind = -1;
      else if (windRoll > 0.82 + lean * 0.08) wind = 1;
      const dest = x + wind;
      if (dest < 1 || dest > w - 2) next[x] = Math.max(next[x], Math.max(0, src - decay - 1));
      else next[dest] = Math.max(next[dest], Math.max(0, src - decay));
    }
    heat.set(next, y * w);
  }
  fire.lean = Math.sin((fire.phase = (fire.phase || 0) + 0.11));
  const base = poke ? 64 : 38;
  for (let x = 0; x < w; x++) {
    const tongue = x === 11 || x === 16 || x === 21;
    const inBed = x > 6 && x < w - 7;
    heat[(h - 1) * w + x] = inBed ? Math.min(66, base + (tongue ? 3 : 0) + ((fireRand(fire) * 2) | 0)) : 0;
    heat[(h - 2) * w + x] = inBed ? Math.min(62, heat[(h - 1) * w + x] - (tongue ? 0 : 2)) : 0;
    if (poke && inBed) {
      heat[(h - 6) * w + x] = Math.max(heat[(h - 6) * w + x], 50);
      heat[(h - 14) * w + x] = Math.max(heat[(h - 14) * w + x], 36);
    }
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

function flameWave(x, y, t) {
  return Math.sin(x * 0.55 + y * 0.35 + t * 3.1) * 0.55 + Math.sin(x * 0.21 - y * 0.48 - t * 2.2) * 0.45;
}

export function drawFlame(ctx, fire, x, y, time, poke, reduced) {
  const t = reduced ? 0 : time;
  const target = poke ? 1 : 0;
  fire.flare = (fire.flare || 0) + (target - (fire.flare || 0)) * (reduced ? 1 : 0.16);
  const flare = fire.flare || 0;
  const baseW = 24 + Math.round(flare * 10);
  const flameH = Math.round(34 + flare * 24);
  const pulse = reduced ? 0.55 : 0.42 + Math.sin(t * 1.5) * 0.1;
  const embers = [
    [-6, 2], [-4, 3], [-2, 2], [0, 3], [2, 2], [4, 3], [6, 2], [-5, 1], [-1, 1], [3, 1], [5, 1],
  ];
  for (const [dx, dy] of embers) {
    const hot = pulse > 0.5 || ((dx + dy) & 1) === 0;
    px(ctx, x + dx, y + dy, hot ? "#ff7a22" : "#c44a14");
    if (hot && dy < 3) px(ctx, x + dx, y + dy - 1, "#ffb24a");
  }
  for (let i = 0; i < 16; i++) {
    px(ctx, x - 10 + i, y + 3 - Math.round(i * 0.22), i < 2 || i > 13 ? "#1a100c" : "#8a5a38", 2, 2);
    px(ctx, x - 8 + i, y + Math.round(i * 0.16), i < 2 || i > 13 ? "#24140e" : "#6a4630", 2, 2);
  }
  for (let row = 0; row < flameH; row++) {
    const rise = row / Math.max(1, flameH - 1);
    let half = baseW * 0.48;
    if (rise < 0.2) half = baseW * 0.48;
    else if (rise < 0.46) half = baseW * 0.58;
    else half = baseW * 0.58 * Math.max(0.22, 1 - (rise - 0.46) / 0.62);
    const sway = reduced ? 0 : Math.sin(t * 2.1 + rise * 2.4) * (0.25 + rise * 0.8);
    const cx = x + sway;
    const yy = y + 1 - row;
    const span = Math.max(2, Math.round(half));
    for (let dx = -span - 2; dx <= span + 2; dx++) {
      const n = flameWave(dx, row, t);
      const wobble = rise < 0.5 ? Math.max(-0.4, n) * 1.2 : n * 1.1;
      const edgeLimit = span + wobble;
      if (Math.abs(dx) > edgeLimit) continue;
      const edge = Math.abs(dx) / Math.max(1, edgeLimit);
      if (rise >= 0.9) {
        const tongues = [
          { x: Math.sin(t * 3.1) * 0.6, w: 2.6, tip: 1 },
          { x: -2.8 + Math.sin(t * 2.4 + 1.2) * 0.8, w: 1.5, tip: 0.96 + Math.sin(t * 2.6) * 0.03 },
          { x: 2.7 + Math.sin(t * 2.7 + 0.4) * 0.8, w: 1.5, tip: 0.97 + Math.cos(t * 2.3) * 0.02 },
        ];
        let near = false;
        for (const tongue of tongues) {
          if (rise <= tongue.tip && Math.abs(dx - tongue.x) <= tongue.w) near = true;
        }
        if (!near) continue;
      }
      let col = "#7a1c0c";
      if (rise < 0.34 && edge < 0.36) col = edge < 0.16 ? "#fff1c0" : "#ffe2a0";
      else if (rise < 0.52 && edge < 0.6) col = "#ffb24a";
      else if (rise < 0.74 && edge < 0.78) col = "#ff7a22";
      else if (edge < 0.55 && rise < 0.88) col = "#e04a14";
      else col = rise > 0.7 || edge > 0.75 ? "#7a1c0c" : "#b02c10";
      px(ctx, Math.round(cx + dx), yy, col);
    }
  }
  if (!reduced) {
    for (let i = 0; i < 4; i++) {
      const lick = Math.sin(t * 3.1 + i * 1.7);
      if (lick < 0.15) continue;
      const lx = Math.round(x - 6 + i * 4 + lick * 1.4);
      const ly = y - flameH + 1 - Math.round((lick + 1) * 1.5) - (i & 1);
      px(ctx, lx, ly, lick > 0.7 ? "#ff7a22" : "#e04a14");
      if (lick > 0.55) px(ctx, lx, ly + 1, "#b02c10");
    }
    for (const spark of fire.sparks) {
      px(ctx, Math.round(x - fire.w / 2 + spark.x), Math.round(y + 3 - fire.h + spark.y), spark.life > 6 ? "#ffe2a0" : "#ff9a32");
    }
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
