import {
  applyFirelight,
  bakeLightMaps,
  drawBeam,
  drawBoat,
  drawDock,
  drawEyes,
  drawHouse,
  drawMoonReflection,
  createFire,
  drawFirepit,
  drawFlame,
  updateFire,
  drawForest,
  drawGround,
  drawHero,
  drawLighthouse,
  drawMoon,
  drawRipples,
  drawSign,
  drawSky,
  drawWater,
  inWater,
  makeCanvas,
  shoreAt,
} from "./art.js";

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function layoutFor(w, h) {
  const portrait = h > w * 1.02;
  const horizon = Math.round(clamp(h * (portrait ? 0.22 : 0.34), 64, h * 0.42));
  const fireX = Math.round(portrait ? w * 0.58 : w * 0.58);
  const fireY = Math.round(clamp(h * (portrait ? 0.58 : 0.64), horizon + 78, h - (portrait ? 150 : 48)));
  const rx = Math.round(clamp(w * (portrait ? 0.28 : 0.16), 46, portrait ? 78 : 120));
  const ry = Math.round(clamp(h * (portrait ? 0.08 : 0.14), 32, portrait ? 52 : 64));

  const house = {
    x: Math.round(clamp(portrait ? w * 0.70 : w * 0.76, 8, w - 44)),
    base: Math.round(clamp(portrait ? fireY + 18 : fireY + 4, horizon + 56, h - 36)),
  };

  const shoreBase = Math.round(w * 0.36);
  const shoreRight = Math.round(w * 0.46);
  const waterTop = Math.round(h * 0.72);
  const layout = {
    portrait,
    w,
    h,
    horizon,
    shoreBase,
    shoreRight,
    waterTop,
    clearing: { x: fireX, y: fireY + 4, rx, ry },
    fire: { x: fireX, y: fireY },
    house,
    moon: {
      x: Math.round(clamp(portrait ? w * 0.22 : w * 0.18, 24, 80)),
      y: Math.round(clamp(horizon * 0.42, 28, 58)),
    },
    eyes: [
      [Math.round(clamp(w * 0.62, 40, w - 60)), horizon + 8],
      [Math.round(clamp(w * 0.88, w - 48, w - 16)), horizon + 6],
    ],
    lightR: Math.round(clamp(Math.min(w, h) * 0.4, 88, 180)),
    beamReach: Math.round(clamp(Math.min(w, h) * 0.55, 90, 220)),
  };

  const boatY = portrait ? Math.round(h * 0.86) : fireY + 36;
  const shore = shoreAt(layout, boatY);
  const dock = {
    x: Math.max(8, shore - 34),
    y: boatY - 2,
    w: 40,
    h: 8,
  };
  const boat = {
    x: dock.x + 2,
    y: dock.y + dock.h + 2,
    w: 44,
    h: 16,
  };
  layout.dock = dock;
  layout.boat = boat;
  const lightY = portrait ? Math.round(layout.waterTop - 18) : Math.round(horizon + 112);
  const lightShore = shoreAt(layout, lightY);
  layout.lighthouse = {
    x: Math.round(clamp(portrait ? 10 : lightShore + 2, 6, w - 42)),
    base: Math.round(clamp(portrait ? layout.waterTop - 6 : lightY, horizon + 100, h - 28)),
  };
  const shoreLanding = shore + 14;
  layout.shoreLanding = { x: shoreLanding, y: dock.y + 4 };
  layout.lamp = { x: layout.lighthouse.x + 16, y: layout.lighthouse.base - 82 };
  layout.spawn = { x: boat.x + 16, y: boat.y + 10 };
  layout.fronts = {
    projects: { x: layout.lighthouse.x + 16, y: layout.lighthouse.base + 8 },
    interests: { x: house.x + 18, y: house.base + 10 },
    intro: { x: boat.x + 18, y: boat.y + 10 },
    fire: { x: fireX, y: fireY + 28 },
  };
  layout.signs = {
    intro: { x: boat.x + 14, y: Math.max(10, boat.y - 52) },
    projects: { x: layout.lighthouse.x + (portrait ? 28 : 16), y: Math.max(36, layout.lighthouse.base - 114) },
    interests: { x: house.x + 18, y: Math.max(36, house.base - 68) },
  };
  return layout;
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
      if (dx * dx + dy * dy <= 1.02) dirt[y * w + x] = 1;
    }
  }
}

function stampPath(dirt, w, h, ax, ay, bx, by, radius) {
  const steps = Math.ceil(Math.hypot(bx - ax, by - ay)) + 1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const cx = ax + (bx - ax) * t;
    const cy = ay + (by - ay) * t;
    const r = radius;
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

function stampRect(dirt, w, h, x, y, rw, rh) {
  const x0 = Math.max(0, Math.floor(x));
  const y0 = Math.max(0, Math.floor(y));
  const x1 = Math.min(w - 1, Math.ceil(x + rw));
  const y1 = Math.min(h - 1, Math.ceil(y + rh));
  for (let yy = y0; yy <= y1; yy++) {
    for (let xx = x0; xx <= x1; xx++) dirt[yy * w + xx] = 1;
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

function buildDirt(w, h, layout) {
  const dirt = new Uint8Array(w * h);
  const c = layout.clearing;
  stampEllipse(dirt, w, h, c.x, c.y, c.rx, c.ry);
  stampEllipse(dirt, w, h, c.x, c.y + Math.round(c.ry * 0.3), Math.round(c.rx * 0.95), Math.round(c.ry * 0.9));
  const pathR = Math.max(12, Math.round(Math.min(w, h) * 0.045));
  const shore = layout.shoreLanding;
  stampPath(dirt, w, h, c.x, c.y, shore.x, shore.y, pathR + 2);
  stampPath(dirt, w, h, c.x - c.rx * 0.3, c.y - 6, layout.fronts.projects.x, layout.fronts.projects.y, Math.max(8, pathR - 2));
  stampPath(dirt, w, h, c.x + c.rx * 0.45, c.y - 2, layout.fronts.interests.x, layout.fronts.interests.y, pathR);
  stampEllipse(dirt, w, h, layout.fronts.projects.x, layout.fronts.projects.y, 11, 7);
  stampEllipse(dirt, w, h, layout.fronts.interests.x, layout.fronts.interests.y, pathR + 2, pathR);
  stampEllipse(dirt, w, h, shore.x, shore.y, pathR + 4, pathR + 2);
  stampRect(dirt, w, h, layout.boat.x + 4, layout.boat.y + 3, layout.boat.w - 10, layout.boat.h - 5);
  stampRect(dirt, w, h, layout.dock.x, layout.dock.y, layout.dock.w, layout.dock.h);
  stampPath(dirt, w, h, layout.dock.x + layout.dock.w - 2, layout.dock.y + 3, shore.x, shore.y, 7);
  stampPath(dirt, w, h, layout.boat.x + layout.boat.w * 0.5, layout.boat.y + 4, layout.dock.x + 8, layout.dock.y + 4, 5);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!inWater(layout, x, y)) continue;
      const onBoat = x >= layout.boat.x + 3 && x <= layout.boat.x + layout.boat.w - 4
        && y >= layout.boat.y + 3 && y <= layout.boat.y + layout.boat.h - 2;
      const onDock = x >= layout.dock.x && x <= layout.dock.x + layout.dock.w
        && y >= layout.dock.y && y <= layout.dock.y + layout.dock.h;
      if (!onBoat && !onDock) dirt[y * w + x] = 0;
    }
  }
  stampRect(dirt, w, h, layout.boat.x + 4, layout.boat.y + 3, layout.boat.w - 10, layout.boat.h - 5);
  stampRect(dirt, w, h, layout.dock.x, layout.dock.y, layout.dock.w, layout.dock.h);
  stampEllipse(dirt, w, h, layout.shoreLanding.x, layout.shoreLanding.y, 14, 10);

  clearBehind(dirt, w, h, layout.lighthouse.x - 2, layout.lighthouse.base, 34);
  clearBehind(dirt, w, h, layout.house.x, layout.house.base, 36);
  stampEllipse(dirt, w, h, layout.fronts.projects.x, layout.lighthouse.base + 2, 12, 5);
  stampEllipse(dirt, w, h, layout.fronts.interests.x, layout.house.base + 2, 14, 6);
  return dirt;
}

export function createWorld(w, h) {
  w = Math.max(160, w | 0);
  h = Math.max(140, h | 0);
  const layout = layoutFor(w, h);
  const dirt = buildDirt(w, h, layout);

  const bg = makeCanvas(w, h);
  const ctx = bg.getContext("2d");
  drawSky(ctx, w, h, layout.horizon);
  drawGround(ctx, w, h, layout.horizon, dirt);
  drawWater(ctx, w, h, layout);
  drawForest(ctx, w, layout.horizon, layout.horizon + 10);
  drawDock(ctx, layout.dock);
  drawLighthouse(ctx, layout.lighthouse.x, layout.lighthouse.base);
  drawHouse(ctx, layout.house, false);
  drawFirepit(ctx, layout.fire.x, layout.fire.y);

  const solids = [
    { x: layout.lighthouse.x + 4, y: layout.lighthouse.base - 64, w: 20, h: 66 },
    { x: layout.house.x + 2, y: layout.house.base - 40, w: 32, h: 40 },
    { x: layout.fire.x - 15, y: layout.fire.y - 7, w: 30, h: 18 },
  ];

  const lights = [
    { x: layout.fire.x, y: layout.fire.y - 6, r: layout.lightR + 18, s: 1 },
    { x: layout.lamp.x, y: layout.lamp.y, r: 28, s: 0.5 },
    { x: layout.moon.x, y: layout.moon.y + 40, r: Math.round(Math.min(w, h) * 0.42), s: 0.38 },
    { x: layout.boat.x + 16, y: layout.boat.y, r: 36, s: 0.34 },
  ];
  const baked = bakeLightMaps(w, h, lights);
  const fire = createFire();
  const world = { w, h, layout, bg, solids, dirt, portrait: layout.portrait, baked, lights, fire };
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
  for (let oy = -4; oy <= 4; oy++) {
    for (let ox = -4; ox <= 4; ox++) {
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
  const box = world.solids[2];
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
  updateFire(world.fire, state.dt || 0.016, state.poke > 0, state.reduced);
  drawRipples(ctx, world, state.time, state.reduced);
  drawMoonReflection(ctx, layout, state.time, state.reduced);
  drawDock(ctx, layout.dock);
  const bob = state.reduced ? 0 : Math.round(Math.sin(state.time * 1.4));
  drawBoat(ctx, layout.boat, bob);

  const nearHouse = Math.hypot(state.player.x - layout.fronts.interests.x, state.player.y - layout.fronts.interests.y) < 30;
  if (nearHouse) drawHouse(ctx, layout.house, true);
  const sprites = [
    { y: state.player.y, draw: () => drawHero(ctx, state.player.x, state.player.y - (state.player.hop || 0), state.player.face, state.player.frame, state.player.moving, state.time, state.player.burn || 0) },
    { y: layout.fire.y + 8, draw: () => drawFlame(ctx, world.fire, layout.fire.x, layout.fire.y, state.time, state.poke > 0, state.reduced) },
  ];
  sprites.sort((a, b) => a.y - b.y);
  for (const sprite of sprites) sprite.draw();

  applyFirelight(ctx, world.baked, state.time, state.reduced, world.fire.strength);
  drawBeam(ctx, layout, state.time, state.reduced);
  drawMoon(ctx, layout.moon.x, layout.moon.y);
  drawSign(ctx, layout.signs.projects.x, layout.signs.projects.y, "Projects");
  drawSign(ctx, layout.signs.interests.x, layout.signs.interests.y, "Interests");
  drawSign(ctx, layout.signs.intro.x, layout.signs.intro.y, "Intro");

  const edge = layout.clearing;
  const watch = Math.hypot(state.player.x - edge.x, state.player.y - edge.y) < Math.max(edge.rx, edge.ry) + 18;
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
  void w;
  void h;
}
