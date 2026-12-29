import {
  applyFirelight,
  bakeLightMaps,
  drawBoard,
  drawEyes,
  drawFirepit,
  drawFlame,
  drawForest,
  drawGround,
  drawHero,
  drawMoon,
  drawSign,
  drawSky,
  drawTower,
  drawWorkshop,
  makeCanvas,
} from "./art.js";

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function layoutFor(w, h) {
  const portrait = h > w * 1.02;
  const horizon = Math.round(clamp(h * (portrait ? 0.30 : 0.36), 78, h * 0.46));
  const fireX = Math.round(w * 0.5);
  const fireY = Math.round(clamp(h * (portrait ? 0.64 : 0.66), horizon + 70, h - 42));
  const rx = Math.round(clamp(w * (portrait ? 0.30 : 0.18), 58, portrait ? 92 : 150));
  const ry = Math.round(clamp(h * (portrait ? 0.13 : 0.15), 40, portrait ? 78 : 70));

  const tower = {
    x: Math.round(clamp(fireX - rx - (portrait ? 18 : 34), 8, w - 42)),
    base: Math.round(clamp(fireY - (portrait ? 6 : 4), horizon + 96, h - 28)),
  };
  const shop = {
    x: Math.round(clamp(fireX + rx + (portrait ? -18 : 16), 8, w - 58)),
    base: Math.round(clamp(fireY + (portrait ? 8 : 4), horizon + 70, h - 28)),
  };
  const board = {
    x: Math.round(clamp(portrait ? Math.max(8, fireX - 54) : fireX + 46, 8, w - 30)),
    base: Math.round(clamp(fireY + (portrait ? ry * 0.95 : ry * 0.42), fireY + (portrait ? 36 : 20), h - 28)),
  };

  const fronts = {
    projects: { x: tower.x + 15, y: tower.base + 8 },
    interests: { x: shop.x + 34, y: shop.base + 8 },
    intro: { x: board.x + 12, y: board.base + 10 },
    fire: { x: fireX, y: fireY + 16 },
  };

  return {
    portrait,
    horizon,
    clearing: { x: fireX, y: fireY + 4, rx, ry },
    tower,
    shop,
    board,
    fire: { x: fireX, y: fireY },
    spawn: { x: fireX + (portrait ? 24 : -30), y: fireY + (portrait ? 28 : 26) },
    fronts,
    moon: {
      x: Math.round(clamp(w * 0.16, 28, 90)),
      y: Math.round(clamp(horizon * 0.42, 36, 64)),
    },
    eyes: [
      [Math.round(clamp(w * 0.08, 14, 48)), horizon + 8],
      [Math.round(clamp(w * 0.92, w - 48, w - 16)), horizon + 4],
    ],
    lightR: Math.round(clamp(Math.min(w, h) * 0.42, 96, 190)),
  };
}

function stampEllipse(dirt, w, h, cx, cy, rx, ry) {
  const x0 = Math.max(0, Math.floor(cx - rx - 2));
  const x1 = Math.min(w - 1, Math.ceil(cx + rx + 2));
  const y0 = Math.max(0, Math.floor(cy - ry - 2));
  const y1 = Math.min(h - 1, Math.ceil(cy + ry + 2));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const wobble = (Math.sin(x * 0.21 + y * 0.13) + Math.sin(x * 0.07 - y * 0.17)) * 0.02;
      if (dx * dx + dy * dy <= 1 + wobble) dirt[y * w + x] = 1;
    }
  }
}

function stampPath(dirt, w, h, ax, ay, bx, by, radius) {
  const steps = Math.ceil(Math.hypot(bx - ax, by - ay)) + 1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const cx = ax + (bx - ax) * t;
    const cy = ay + (by - ay) * t;
    const wobble = Math.sin(i * 0.35) * 0.6;
    const r = radius + wobble;
    const x0 = Math.max(0, Math.floor(cx - r - 1));
    const x1 = Math.min(w - 1, Math.ceil(cx + r + 1));
    const y0 = Math.max(0, Math.floor(cy - r - 1));
    const y1 = Math.min(h - 1, Math.ceil(cy + r + 1));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        if (Math.hypot(x - cx, y - cy) <= r) dirt[y * w + x] = 1;
      }
    }
  }
}

function buildDirt(w, h, layout) {
  const dirt = new Uint8Array(w * h);
  const c = layout.clearing;
  stampEllipse(dirt, w, h, c.x, c.y, c.rx, c.ry);
  stampEllipse(dirt, w, h, c.x, c.y + Math.round(c.ry * 0.28), Math.round(c.rx * 0.96), Math.round(c.ry * 0.92));
  const pathR = Math.max(13, Math.round(Math.min(w, h) * 0.04));
  stampPath(dirt, w, h, c.x - c.rx * 0.55, c.y + 4, layout.fronts.projects.x, layout.fronts.projects.y, pathR);
  stampPath(dirt, w, h, c.x + c.rx * 0.5, c.y + 2, layout.fronts.interests.x, layout.fronts.interests.y, pathR);
  stampPath(dirt, w, h, c.x + c.rx * 0.35, c.y + c.ry * 0.72, layout.fronts.interests.x, layout.fronts.interests.y, pathR + 2);
  stampPath(dirt, w, h, c.x - c.rx * 0.35, c.y + c.ry * 0.72, layout.fronts.projects.x, layout.fronts.projects.y, pathR + 2);
  stampPath(dirt, w, h, c.x, c.y, layout.fronts.intro.x, layout.fronts.intro.y, pathR);
  stampEllipse(dirt, w, h, layout.fronts.projects.x, layout.fronts.projects.y, pathR + 2, pathR);
  stampEllipse(dirt, w, h, layout.fronts.interests.x, layout.fronts.interests.y, pathR + 3, pathR);
  stampEllipse(dirt, w, h, layout.fronts.intro.x, layout.fronts.intro.y, pathR + 2, pathR);
  const wide = dirt.slice();
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      if (!dirt[y * w + x]) continue;
      wide[y * w + x - 1] = 1;
      wide[y * w + x + 1] = 1;
      wide[(y - 1) * w + x] = 1;
      wide[(y + 1) * w + x] = 1;
    }
  }
  clearBehind(wide, w, h, layout.tower.x - 2, layout.tower.base, 34);
  clearBehind(wide, w, h, layout.shop.x - 4, layout.shop.base, 58);
  fillLowerNotches(wide, w, h, layout);
  return wide;
}

function fillLowerNotches(dirt, w, h, layout) {
  const c = layout.clearing;
  const y0 = Math.max(1, Math.floor(c.y));
  const y1 = Math.min(h - 3, Math.ceil(c.y + c.ry + 16));
  const x0 = Math.max(2, Math.floor(c.x - c.rx - 18));
  const x1 = Math.min(w - 3, Math.ceil(c.x + c.rx + 18));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (dirt[y * w + x]) continue;
      const left = dirt[y * w + x - 1] || dirt[y * w + x - 2];
      const right = dirt[y * w + x + 1] || dirt[y * w + x + 2];
      const above = dirt[(y - 1) * w + x];
      if (above && left && right) dirt[y * w + x] = 1;
    }
  }
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (dirt[y * w + x] || !dirt[(y - 1) * w + x]) continue;
      if (dirt[y * w + x - 3] && dirt[y * w + x + 3]) dirt[y * w + x] = 1;
    }
  }
}

function clearBehind(dirt, w, h, x, base, width) {
  const x0 = Math.max(0, Math.floor(x));
  const x1 = Math.min(w - 1, Math.ceil(x + width));
  const y1 = Math.min(h - 1, Math.floor(base - 1));
  for (let y = 0; y <= y1; y++) {
    for (let xx = x0; xx <= x1; xx++) dirt[y * w + xx] = 0;
  }
}

export function createWorld(w, h) {
  w = Math.max(160, w | 0);
  h = Math.max(140, h | 0);
  const layout = layoutFor(w, h);
  const dirt = buildDirt(w, h, layout);

  const bg = makeCanvas(w, h);
  const ctx = bg.getContext("2d");
  drawSky(ctx, w, h, layout.horizon);
  drawForest(ctx, w, layout.horizon, layout.horizon + 10);
  drawGround(ctx, w, h, layout.horizon + 8, dirt);
  drawTower(ctx, layout.tower.x, layout.tower.base, layout.fire.x);
  drawWorkshop(ctx, layout.shop.x, layout.shop.base, layout.fire.x);
  drawBoard(ctx, layout.board.x, layout.board.base);
  drawFirepit(ctx, layout.fire.x, layout.fire.y);

  const solids = [
    { x: layout.tower.x - 1, y: layout.tower.base - 88, w: 32, h: 90 },
    { x: layout.shop.x - 6, y: layout.shop.base - 60, w: 62, h: 62 },
    { x: layout.board.x, y: layout.board.base - 34, w: 24, h: 32 },
    { x: layout.fire.x - 13, y: layout.fire.y - 6, w: 26, h: 16 },
  ];

  const lights = [
    { x: layout.fire.x, y: layout.fire.y - 6, r: layout.lightR + 18, s: 1 },
    { x: layout.tower.x + 15, y: layout.tower.base - 46, r: 26, s: 0.55 },
    { x: layout.shop.x + 16, y: layout.shop.base - 20, r: 28, s: 0.6 },
  ];
  const baked = bakeLightMaps(w, h, lights);
  const world = { w, h, layout, bg, solids, dirt, portrait: layout.portrait, baked, lights };
  if (!canStand(world, layout.spawn.x, layout.spawn.y)) {
    const open = nearestOpen(world, layout.spawn.x, layout.spawn.y);
    layout.spawn.x = open.x;
    layout.spawn.y = open.y;
  }
  return world;
}

function onDirt(world, x, y) {
  const ix = x | 0;
  const iy = y | 0;
  if (ix < 1 || iy < 1 || ix >= world.w - 1 || iy >= world.h - 1) return false;
  return world.dirt[iy * world.w + ix] === 1;
}

function inSolid(world, x, y) {
  for (const box of world.solids) {
    if (x > box.x - 2 && x < box.x + box.w + 2 && y > box.y + 4 && y < box.y + box.h + 2) return true;
  }
  return false;
}

export function canStand(world, x, y) {
  if (!onDirt(world, x, y)) return false;
  if (inSolid(world, x, y)) return false;
  return true;
}

export function blocked(world, x, y) {
  return !canStand(world, x, y);
}

export function nearestOpen(world, x, y) {
  let best = null;
  let bestD = Infinity;
  const step = 3;
  for (let yy = 2; yy < world.h - 2; yy += step) {
    for (let xx = 2; xx < world.w - 2; xx += step) {
      if (!canStand(world, xx, yy)) continue;
      const d = (xx - x) ** 2 + (yy - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = { x: xx, y: yy };
      }
    }
  }
  return best || { x: world.layout.spawn.x, y: world.layout.spawn.y };
}

function standCell(world, x, y, cell, avoidFire = false) {
  const base = { x: Math.round(x / cell), y: Math.round(y / cell) };
  if (canPath(world, base.x * cell, base.y * cell, avoidFire)) return base;
  let best = base;
  let bestD = Infinity;
  for (let oy = -2; oy <= 2; oy++) {
    for (let ox = -2; ox <= 2; ox++) {
      const next = { x: base.x + ox, y: base.y + oy };
      if (!canPath(world, next.x * cell, next.y * cell, avoidFire)) continue;
      const d = ox * ox + oy * oy;
      if (d < bestD) {
        bestD = d;
        best = next;
      }
    }
  }
  return best;
}

function canPath(world, x, y, avoidFire) {
  if (!canStand(world, x, y)) return false;
  if (!avoidFire) return true;
  const box = world.solids[3];
  return !(x > box.x - 14 && x < box.x + box.w + 14 && y > box.y - 10 && y < box.y + box.h + 14);
}

export function findPath(world, sx, sy, tx, ty, avoidFire = true) {
  const cell = 4;
  const goalPoint = canStand(world, tx, ty) ? { x: tx, y: ty } : nearestOpen(world, tx, ty);
  const start = standCell(world, sx, sy, cell, avoidFire);
  const goal = standCell(world, goalPoint.x, goalPoint.y, cell, avoidFire);
  const key = (p) => p.x + "," + p.y;
  const queue = [start];
  const came = new Map([[key(start), null]]);
  const dirs = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [1, -1], [-1, 1], [-1, -1],
  ];
  let guard = 0;
  const limit = Math.ceil(world.w / cell) * Math.ceil(world.h / cell) + 8;
  while (queue.length && guard < limit) {
    guard += 1;
    const cur = queue.shift();
    if (cur.x === goal.x && cur.y === goal.y) break;
    for (const [dx, dy] of dirs) {
      const next = { x: cur.x + dx, y: cur.y + dy };
      const id = key(next);
      if (came.has(id)) continue;
      if (!canPath(world, next.x * cell, next.y * cell, avoidFire)) continue;
      came.set(id, cur);
      queue.push(next);
    }
  }
  if (!came.has(key(goal))) return [goalPoint];
  const path = [];
  let cur = goal;
  while (cur) {
    path.push({ x: cur.x * cell, y: cur.y * cell });
    cur = came.get(key(cur));
  }
  path.reverse();
  path.push(goalPoint);
  return path;
}

export function drawFrame(ctx, world, state) {
  const { w, h, layout } = world;
  ctx.drawImage(world.bg, 0, 0);
  const sprites = [
    { y: state.player.y, draw: () => drawHero(ctx, state.player.x, state.player.y - (state.player.hop || 0), state.player.face, state.player.frame, state.player.moving, state.time, state.player.burn || 0) },
    { y: layout.board.base, draw: () => drawBoard(ctx, layout.board.x, layout.board.base) },
    { y: layout.fire.y + 8, draw: () => drawFlame(ctx, layout.fire.x, layout.fire.y, state.time, state.poke > 0) },
  ];
  sprites.sort((a, b) => a.y - b.y);
  for (const sprite of sprites) sprite.draw();

  applyFirelight(ctx, world.baked, state.time, state.reduced);
  drawMoon(ctx, layout.moon.x, layout.moon.y);

  drawSign(ctx, layout.tower.x + 15, Math.max(4, layout.tower.base - 104), "Projects");
  drawSign(ctx, layout.shop.x + 25, Math.max(4, layout.shop.base - 74), "Interests");
  drawSign(ctx, layout.board.x + 12, Math.max(4, layout.board.base - 54), "Intro");

  const edge = layout.clearing;
  const watch = Math.hypot(state.player.x - edge.x, state.player.y - edge.y) < Math.max(edge.rx, edge.ry) + 8
    && (Math.abs(state.player.x - layout.eyes[0][0]) < w * 0.42 || Math.abs(state.player.x - layout.eyes[1][0]) < w * 0.42);
  drawEyes(ctx, layout.eyes, state.reduced ? 0 : state.time, watch);

  if (state.player.smoke > 0) {
    const puff = state.reduced ? 1 : Math.floor(state.time * 8) % 3;
    const sx = Math.round(state.player.x);
    const sy = Math.round(state.player.y - 28 - (state.player.hop || 0));
    ctx.fillStyle = "rgba(180,176,168,0.85)";
    ctx.fillRect(sx - 1, sy - puff, 2, 2);
    ctx.fillRect(sx + 2, sy - 3 - puff, 2, 2);
    ctx.fillStyle = "rgba(120,116,110,0.7)";
    ctx.fillRect(sx, sy - 6 - puff, 2, 1);
  }

  if (!state.reduced) {
    for (let i = 0; i < 12; i++) {
      const fx = layout.clearing.x - 50 + ((i * 17) % 100) + Math.sin(state.time * 0.7 + i) * 6;
      const fy = layout.clearing.y - 16 + ((i * 11) % 36) + Math.cos(state.time + i) * 4;
      if (Math.sin(state.time * 2 + i) > 0.15) {
        ctx.fillStyle = "rgba(226,242,140,0.8)";
        ctx.fillRect(fx | 0, fy | 0, 1, 1);
      }
    }
  }
}
