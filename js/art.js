const PAL = {
  ink: "#07080d",
  night: "#0c1220",
  sky0: "#10182a",
  sky1: "#17233a",
  sky2: "#1d2c48",
  moon: "#efe4c4",
  moonDim: "#cfc3a4",
  pine0: "#0a1412",
  pine1: "#12241c",
  pine2: "#1b3428",
  pineHi: "#2a4a38",
  trunk: "#1a120e",
  grass0: "#142016",
  grass1: "#1b2c1c",
  grass2: "#243824",
  dirt0: "#3a2e22",
  dirt1: "#4a3a28",
  dirt2: "#2c241c",
  stone: "#5c5852",
  stoneHi: "#7a756c",
  wood: "#6a4630",
  woodDim: "#3e2a1e",
  roof: "#4a2c24",
  slate: "#3c4452",
  slateHi: "#5a6474",
  glow: "#ffb24a",
  fire: "#ff8a2a",
  fireHot: "#ffe2a0",
  cloak: "#3d4a62",
  cloakDim: "#2a3348",
  hood: "#2c384c",
  skin: "#d7b08a",
  eye: "#d6e878",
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
      const v = t + (dither - 0.5) * 0.18;
      let col = PAL.night;
      if (v > 0.72) col = PAL.sky2;
      else if (v > 0.42) col = PAL.sky1;
      else if (v > 0.18) col = PAL.sky0;
      px(ctx, x, y, col);
    }
  }
  for (let i = 0; i < 70; i++) {
    const x = (hash(i, 2) * w) | 0;
    const y = (hash(i, 7) * (horizon - 18)) | 0;
    const bright = hash(i, 11);
    px(ctx, x, y, bright > 0.82 ? "#e7eefc" : bright > 0.5 ? "#9aabc8" : "#6d7f9c");
  }
}

export function drawMoon(ctx, cx, cy) {
  for (let y = -16; y <= 16; y++) {
    for (let x = -16; x <= 16; x++) {
      const d = Math.hypot(x, y);
      if (d > 14.2) continue;
      if (Math.hypot(x - 5, y + 1) < 11.4) continue;
      let col = PAL.moon;
      if (d > 12.6) col = PAL.moonDim;
      if (hash(cx + x, cy + y) > 0.92) col = "#e2d6b4";
      px(ctx, cx + x, cy + y, col);
    }
  }
}

function pine(ctx, x, base, h, shade) {
  const trunkH = 5 + ((h / 18) | 0);
  px(ctx, x, base - trunkH, PAL.trunk, 2, trunkH);
  const layers = 3 + ((h / 28) | 0);
  for (let layer = 0; layer < layers; layer++) {
    const top = base - trunkH - h + Math.round((layer * h) / (layers + 0.4));
    const bot = top + Math.round(h / layers) + 3;
    const maxHalf = 2 + layer * 2 + ((h / 22) | 0);
    for (let y = top; y <= bot; y++) {
      const t = (y - top) / Math.max(1, bot - top);
      let half = Math.max(1, Math.round(t * maxHalf));
      if (((y + x) & 3) === 0) half += 1;
      const col = shade === 0 ? PAL.pine0 : shade === 1 ? PAL.pine1 : PAL.pine2;
      px(ctx, x - half + 1, y, col, half * 2, 1);
      if (shade > 0 && half > 2) px(ctx, x - half + 1, y, PAL.pineHi, Math.max(1, half - 2), 1);
    }
  }
}

function roundTree(ctx, x, base, h) {
  px(ctx, x, base - 10, PAL.trunk, 2, 10);
  const cy = base - h + 8;
  for (let y = -10; y <= 8; y++) {
    for (let xoff = -12; xoff <= 12; xoff++) {
      if (Math.hypot(xoff * 0.85, y) > 10) continue;
      const col = xoff < -2 ? PAL.pineHi : PAL.pine2;
      px(ctx, x + xoff, cy + y, col);
    }
  }
}

export function drawForest(ctx, w, horizon, ground) {
  for (let x = 0; x < w; x++) {
    const hill = horizon - 8 + Math.round(Math.sin(x * 0.03) * 5 + Math.sin(x * 0.07) * 2);
    px(ctx, x, hill, "#132033", 1, ground - hill);
  }
  let x = -8;
  while (x < w + 8) {
    const h = 24 + ((hash(x, 3) * 34) | 0);
    const base = horizon + 8 + ((hash(x, 5) * 8) | 0);
    pine(ctx, x, base, h, 0);
    x += 6 + ((hash(x, 8) * 9) | 0);
  }
  x = -12;
  while (x < w + 12) {
    const open = x > w * 0.38 && x < w * 0.62 && hash(x, 2) > 0.35;
    if (!open) {
      const h = 40 + ((hash(x, 4) * 36) | 0);
      pine(ctx, x, horizon + 26 + ((hash(x, 6) * 6) | 0), h, hash(x, 7) > 0.5 ? 1 : 2);
    }
    x += 9 + ((hash(x, 11) * 12) | 0);
  }
  roundTree(ctx, (w * 0.3) | 0, horizon + 34, 36);
  roundTree(ctx, (w * 0.7) | 0, horizon + 32, 32);
}

export function drawGround(ctx, w, h, horizon, clearing) {
  for (let y = horizon; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const n = hash(x, y);
      let col = n > 0.66 ? PAL.grass2 : n > 0.33 ? PAL.grass1 : PAL.grass0;
      const dx = (x - clearing.x) / clearing.rx;
      const dy = (y - clearing.y) / clearing.ry;
      const d = dx * dx + dy * dy + (hash(x * 0.35, y * 0.45) - 0.5) * 0.55;
      if (d < 1) {
        col = n > 0.82 ? PAL.dirt1 : n > 0.2 ? PAL.dirt0 : PAL.dirt2;
        if (d > 0.78) col = n > 0.5 ? PAL.grass1 : PAL.dirt2;
      }
      px(ctx, x, y, col);
    }
  }
  for (let i = 0; i < 18; i++) {
    const x = clearing.x - clearing.rx + 10 + i * 8;
    const y = clearing.y + 10 + Math.round(Math.sin(i * 0.6) * 2);
    px(ctx, x, y, PAL.dirt1, 4, 2);
  }
}

export function drawTower(ctx, x, base) {
  px(ctx, x - 2, base - 1, "#0c120e", 34, 3);
  px(ctx, x, base - 78, PAL.slate, 30, 78);
  px(ctx, x, base - 78, PAL.slateHi, 3, 78);
  px(ctx, x + 27, base - 78, "#2a303a", 3, 78);
  for (let y = base - 74; y < base - 4; y += 6) {
    px(ctx, x + 3, y, "#323844", 24, 1);
  }
  px(ctx, x - 2, base - 86, PAL.slateHi, 8, 10);
  px(ctx, x + 8, base - 82, PAL.slate, 7, 6);
  px(ctx, x + 16, base - 88, "#6a7484", 8, 12);
  px(ctx, x + 25, base - 83, PAL.slate, 7, 7);
  px(ctx, x + 10, base - 50, "#1a100a", 10, 14);
  px(ctx, x + 12, base - 48, PAL.glow, 6, 10);
  px(ctx, x + 14, base - 46, "#fff1c4", 2, 3);
  px(ctx, x + 9, base - 20, "#120c0a", 12, 20);
  px(ctx, x + 11, base - 18, PAL.woodDim, 8, 18);
  px(ctx, x + 16, base - 10, "#d7b57a", 1, 2);
  px(ctx, x + 2, base - 8, "#243828", 3, 6);
}

export function drawWorkshop(ctx, x, base) {
  px(ctx, x - 4, base - 1, "#0c120e", 58, 3);
  px(ctx, x, base - 34, PAL.wood, 50, 34);
  px(ctx, x, base - 34, "#7a5640", 3, 34);
  for (let i = 1; i < 6; i++) px(ctx, x + i * 8, base - 32, PAL.woodDim, 1, 30);
  for (let i = 0; i < 18; i++) {
    px(ctx, x - 6 + i, base - 34 - i, i % 2 ? PAL.roof : "#5a3428", 62 - i * 2, 1);
  }
  px(ctx, x + 36, base - 58, "#4a4440", 8, 18);
  px(ctx, x + 35, base - 60, "#5c564e", 10, 3);
  px(ctx, x + 7, base - 24, "#1a1008", 14, 12);
  px(ctx, x + 9, base - 22, PAL.glow, 10, 8);
  px(ctx, x + 28, base - 20, "#1a100c", 12, 20);
  px(ctx, x + 30, base - 18, PAL.woodDim, 8, 18);
  px(ctx, x - 10, base - 6, PAL.wood, 10, 2);
  px(ctx, x - 9, base - 9, "#5a3a28", 8, 2);
}

export function drawBoard(ctx, x, base) {
  px(ctx, x + 3, base - 14, PAL.woodDim, 2, 14);
  px(ctx, x + 16, base - 14, PAL.woodDim, 2, 14);
  px(ctx, x, base - 26, PAL.wood, 22, 14);
  px(ctx, x + 2, base - 23, "#e6d7b4", 6, 8);
  px(ctx, x + 10, base - 22, "#dccba8", 5, 7);
  px(ctx, x + 16, base - 23, "#efe2c4", 4, 6);
}

export function drawFirepit(ctx, x, y) {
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
  const f = Math.floor(time * (poke ? 14 : 8)) % 4;
  const sway = [0, 1, 0, -1][f];
  const h = (poke ? 18 : 13) + [0, 2, -1, 1][f];
  for (let i = 0; i < h; i++) {
    const t = i / h;
    const half = Math.max(0, Math.round((1 - t) * (poke ? 6 : 5)));
    const col = t > 0.72 ? PAL.fireHot : t > 0.4 ? PAL.fire : "#d24a16";
    px(ctx, x - half + (t > 0.4 ? sway : 0), y - 2 - i, col, half * 2 + 1, 1);
  }
}

export function drawHero(ctx, x, y, face, frame, moving) {
  const ox = Math.round(x) - 8;
  const oy = Math.round(y) - 24;
  const step = moving ? frame % 4 : 0;
  const bob = moving && (step === 1 || step === 3) ? 1 : 0;
  px(ctx, ox + 3, oy + 19, "rgba(0,0,0,0.35)", 9, 2);

  const leftLeg = step === 1 ? 1 : 0;
  const rightLeg = step === 3 ? 1 : 0;
  px(ctx, ox + 4, oy + 15 - bob, "#241c22", 3, 5 - leftLeg);
  px(ctx, ox + 8, oy + 15 - bob, "#241c22", 3, 5 - rightLeg);
  px(ctx, ox + 4, oy + 19 - leftLeg - bob, "#1a1418", 3, 1);
  px(ctx, ox + 8, oy + 19 - rightLeg - bob, "#1a1418", 3, 1);

  px(ctx, ox + 2, oy + 11 - bob, PAL.cloak, 13, 10);
  px(ctx, ox + 1, oy + 13 - bob, PAL.cloakDim, 2, 7);
  px(ctx, ox + 14, oy + 13 - bob, PAL.cloakDim, 2, 7);
  px(ctx, ox + 3, oy + 19 - bob, "#8a6844", 11, 1);
  if (moving) px(ctx, ox + (step < 2 ? 2 : 12), oy + 16 - bob, PAL.cloakDim, 2, 4);
  px(ctx, ox + 4, oy + 12 - bob, "#6d7f9c", 3, 6);

  px(ctx, ox + 4, oy + 1 - bob, PAL.hood, 9, 3);
  px(ctx, ox + 3, oy + 4 - bob, PAL.hood, 11, 7);
  px(ctx, ox + 2, oy + 6 - bob, PAL.hood, 13, 5);
  px(ctx, ox + 5, oy + 2 - bob, "#5c6e8c", 5, 1);
  px(ctx, ox + 5, oy + 6 - bob, "#120e12", 7, 5);

  if (face === "up") {
    px(ctx, ox + 4, oy + 4 - bob, PAL.hood, 7, 5);
  } else if (face === "left") {
    px(ctx, ox + 4, oy + 6 - bob, PAL.skin, 3, 2);
    px(ctx, ox + 4, oy + 6 - bob, "#201410", 1, 1);
  } else if (face === "right") {
    px(ctx, ox + 8, oy + 6 - bob, PAL.skin, 3, 2);
    px(ctx, ox + 10, oy + 6 - bob, "#201410", 1, 1);
  } else {
    px(ctx, ox + 5, oy + 6 - bob, PAL.skin, 5, 3);
    px(ctx, ox + 6, oy + 6 - bob, "#201410", 1, 1);
    px(ctx, ox + 9, oy + 6 - bob, "#201410", 1, 1);
  }
  px(ctx, ox + 6, oy + 10 - bob, "#e0c080", 2, 2);
}

export function drawEyes(ctx, pairs, time, watch) {
  const blink = Math.floor(time * 0.7) % 7 === 0;
  for (const [ex, ey] of pairs) {
    const shift = watch ? 1 : 0;
    if (blink) {
      px(ctx, ex, ey + 1, PAL.eye, 3, 1);
      px(ctx, ex + 5, ey + 1, PAL.eye, 3, 1);
    } else {
      px(ctx, ex + shift, ey, PAL.eye, 3, 2);
      px(ctx, ex + 5 + shift, ey, PAL.eye, 3, 2);
      px(ctx, ex + 1 + shift, ey, "#f7ffd0", 1, 1);
      px(ctx, ex + 6 + shift, ey, "#f7ffd0", 1, 1);
    }
  }
}

export function applyFirelight(ctx, w, h, lights, time, reduced) {
  const image = ctx.getImageData(0, 0, w, h);
  const data = image.data;
  const flick = reduced ? 1 : 1 + Math.sin(time * 7) * 0.04;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let light = 0.34;
      for (const lamp of lights) {
        const dx = x - lamp.x;
        const dy = (y - lamp.y) * 1.15;
        const d = Math.hypot(dx, dy) / (lamp.r * flick);
        const dither = BAYER[y & 3][x & 3] / 15;
        const stepped = d + (dither - 0.5) * 0.12;
        const level = stepped < 0.32 ? 1 : stepped < 0.55 ? 0.78 : stepped < 0.78 ? 0.52 : stepped < 1 ? 0.3 : 0;
        light = Math.max(light, level * lamp.s);
      }
      const i = (y * w + x) * 4;
      data[i] = Math.min(255, data[i] * (0.55 + light * 0.7) + 28 * light);
      data[i + 1] = Math.min(255, data[i + 1] * (0.5 + light * 0.65) + 12 * light);
      data[i + 2] = Math.min(255, data[i + 2] * (0.62 + light * 0.4));
    }
  }
  ctx.putImageData(image, 0, 0);
}

export { PAL };
