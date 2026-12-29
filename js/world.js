import {
  applyFirelight,
  bakeLightMaps,
  drawBeam,
  drawBoatRig,
  drawBoatHull,
  boatContains,
  clipToBoat,
  drawDock,
  drawEyes,
  drawHouse,
  drawHouseSmoke,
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
  const rx = Math.round(clamp(w * (portrait ? 0.14 : 0.16), portrait ? 24 : 46, portrait ? 26 : 120));
  const ry = Math.round(clamp(h * (portrait ? 0.08 : 0.14), 32, portrait ? 52 : 64));

  const house = {
    x: Math.round(clamp(portrait ? fireX + rx + 16 : w * 0.83, 8, w - 42)),
    base: Math.round(clamp(portrait ? fireY + 34 : fireY + 16, horizon + 62, h - 36)),
  };

  const shoreBase = Math.round(w * 0.36);
  const shoreRight = Math.round(w * 0.46);
  const waterTop = Math.round(h * (portrait ? 0.66 : 0.72));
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
      x: Math.round(clamp(portrait ? w * 0.16 : w * 0.16, 22, 72)),
      y: Math.round(clamp(horizon * 0.42, 28, 58)),
    },
    eyes: [
      [Math.round(clamp(w * 0.62, 40, w - 60)), horizon + 8],
      [Math.round(clamp(w * 0.88, w - 48, w - 16)), horizon + 6],
    ],
    lightR: Math.round(clamp(Math.min(w, h) * 0.4, 88, 180)),
    beamReach: Math.round(clamp(Math.min(w, h) * 0.55, 90, 220)),
  };

  const boatY = portrait ? Math.round(h * 0.78) : fireY + 48;
  const shore = shoreAt(layout, boatY);
  const dock = {
    x: Math.max(6, shore - (portrait ? 40 : 54)),
    y: boatY - 16,
    w: portrait ? 48 : 64,
    h: 8,
  };
  const boat = {
    x: Math.max(8, dock.x - 20),
    y: dock.y + dock.h + 12,
    w: portrait ? 52 : 66,
    h: portrait ? 18 : 20,
    mast: portrait ? 34 : 42,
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
  layout.spawn = { x: fireX + 26, y: fireY + 24 };
  layout.fronts = {
    projects: { x: layout.lighthouse.x + 16, y: layout.lighthouse.base + 8 },
    interests: { x: house.x + 19, y: house.base + 5 },
    intro: { x: boat.x + 18, y: boat.y + 12 },
    fire: { x: fireX, y: fireY + 28 },
  };
  layout.signs = {
    intro: { x: boat.x + 18, y: Math.max(10, boat.y - boat.mast - 18) },
    projects: { x: layout.lighthouse.x + (portrait ? 28 : 16), y: Math.max(36, layout.lighthouse.base - 114) },
    interests: { x: Math.min(house.x + 18, w - 36), y: Math.max(36, house.base - (portrait ? 98 : 76)) },
  };
  return layout;
}

function stampEllipse(dirt, w, h, cx, cy, rx, ry) {
  const x0 = Math.max(0, Math.floor(cx - rx - 4));
  const x1 = Math.min(w - 1, Math.ceil(cx + rx + 4));
  const y0 = Math.max(0, Math.floor(cy - ry - 4));
  const y1 = Math.min(h - 1, Math.ceil(cy + ry + 4));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const wobble = 0.84 + hashLite(x >> 1, y >> 1) * 0.24;
      const dx = (x - cx) / (rx * wobble);
      const dy = (y - cy) / (ry * wobble);
      if (dx * dx + dy * dy <= 1) dirt[y * w + x] = 1;
    }
  }
}

function hashLite(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function stampTrail(dirt, w, h, ax, ay, bx, by, bend, radius) {
  const mx = (ax + bx) * 0.5 + bend;
  const my = (ay + by) * 0.5 - Math.abs(bend) * 0.25;
  const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * 1.6) + 2;
  let prev = null;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const cx = u * u * ax + 2 * u * t * mx + t * t * bx;
    const cy = u * u * ay + 2 * u * t * my + t * t * by;
    const tx = prev ? cx - prev.x : bx - ax;
    const ty = prev ? cy - prev.y : by - ay;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const half = radius + (hashLite(Math.round(cx), Math.round(cy)) > 0.7 ? 1 : 0);
    for (let s = -half; s <= half; s++) {
      const edge = Math.abs(s) >= half - 1;
      if (edge && hashLite(Math.round(cx + s), Math.round(cy)) > 0.62) continue;
      const x = Math.round(cx + nx * s);
      const y = Math.round(cy + ny * s);
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      if (dirt[y * w + x] !== 1) dirt[y * w + x] = 2;
    }
    prev = { x: cx, y: cy };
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
  const trailR = 10;
  const shore = layout.shoreLanding;
  const dockEnd = { x: layout.dock.x + layout.dock.w - 2, y: layout.dock.y + 3 };
  const exit = (tx, ty) => {
    const ang = Math.atan2(ty - c.y, tx - c.x);
    return { x: c.x + Math.cos(ang) * c.rx * 0.72, y: c.y + Math.sin(ang) * c.ry * 0.72 };
  };
  const dockExit = exit(dockEnd.x, dockEnd.y);
  const lightExit = exit(layout.fronts.projects.x, layout.lighthouse.base);
  stampTrail(dirt, w, h, dockExit.x, dockExit.y, dockEnd.x, dockEnd.y, layout.portrait ? 7 : -5, trailR);
  stampTrail(dirt, w, h, layout.lighthouse.x - 4, layout.dock.y - 2, layout.dock.x + 10, layout.dock.y + 3, 0, trailR);
  stampTrail(dirt, w, h, lightExit.x, lightExit.y, layout.fronts.projects.x, layout.lighthouse.base + 1, -6, trailR);
  stampRect(dirt, w, h, layout.boat.x + 6, layout.boat.y + 4, layout.boat.w - 12, layout.boat.h - 6);
  stampRect(dirt, w, h, layout.dock.x, layout.dock.y, layout.dock.w, layout.dock.h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!inWater(layout, x, y)) continue;
      const onBoat = x >= layout.boat.x + 6 && x <= layout.boat.x + layout.boat.w - 6
        && y >= layout.boat.y + 4 && y <= layout.boat.y + layout.boat.h - 3;
      const onDock = x >= layout.dock.x && x <= layout.dock.x + layout.dock.w
        && y >= layout.dock.y && y <= layout.dock.y + layout.dock.h;
      if (!onBoat && !onDock) dirt[y * w + x] = 0;
    }
  }
  stampRect(dirt, w, h, layout.boat.x + 6, layout.boat.y + 4, layout.boat.w - 12, layout.boat.h - 6);
  stampRect(dirt, w, h, layout.dock.x, layout.dock.y, layout.dock.w, layout.dock.h);
  stampRect(dirt, w, h, layout.boat.x + 12, layout.dock.y + 2, 10, layout.boat.y - layout.dock.y + 4);
  stampTrail(dirt, w, h, layout.lighthouse.x + 2, layout.dock.y - 4, layout.dock.x + layout.dock.w - 4, layout.dock.y + 3, 0, trailR);

  clearBehind(dirt, w, h, layout.lighthouse.x - 2, layout.lighthouse.base, 34);
  clearBehind(dirt, w, h, layout.house.x, layout.house.base, 36);
  stampTrail(dirt, w, h, layout.fronts.projects.x, layout.lighthouse.base - 1, layout.fronts.projects.x, layout.lighthouse.base + 2, 0, 8);
  const doorX = layout.house.x + 19;
  const doorY = layout.house.base + 4;
  const houseR = layout.portrait ? 8 : 7;
  const startX = c.x + c.rx - 1;
  const startY = c.y + c.ry * (layout.portrait ? 0.42 : 0.34);
  stampTrail(dirt, w, h, startX, startY, doorX, doorY, layout.portrait ? 5 : 12, houseR);
  for (let y = layout.house.base + 2; y <= layout.house.base + 6; y++) {
    for (let x = layout.house.x - 4; x <= doorX + 5; x++) {
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      if (dirt[y * w + x] !== 1) dirt[y * w + x] = 2;
    }
  }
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
    { x: layout.house.x + 1, y: layout.house.base - 48, w: 36, h: 48 },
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
  if (world.dirt[iy * world.w + ix]) return true;
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      if (world.dirt[(iy + oy) * world.w + ix + ox]) return true;
    }
  }
  return false;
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
  const boat = layout.boat;
  const aboard = boatContains(boat, state.player.x, state.player.y, bob);
  const dock = layout.dock;
  const onDock = !aboard
    && state.player.x >= dock.x - 1 && state.player.x <= dock.x + dock.w + 1
    && state.player.y >= dock.y - 2 && state.player.y <= dock.y + dock.h;
  const boarding = !aboard && !onDock
    && state.player.x >= boat.x && state.player.x <= boat.x + boat.w
    && state.player.y > dock.y + dock.h && state.player.y < boat.y + boat.h + bob;
  const drawPlayer = (hideShadow, seatY) => {
    const y = seatY == null ? state.player.y - (state.player.hop || 0) : seatY;
    drawHero(ctx, state.player.x, y, state.player.face, state.player.frame, state.player.moving, state.time, state.player.burn || 0, hideShadow);
  };

  const nearHouse = Math.hypot(state.player.x - layout.fronts.interests.x, state.player.y - layout.fronts.interests.y) < 30;
  if (nearHouse) drawHouse(ctx, layout.house, true);
  drawHouseSmoke(ctx, layout.house, state.time, state.reduced);

  if (onDock) drawPlayer(false);
  drawBoatRig(ctx, boat, bob);
  if (aboard || boarding) {
    ctx.save();
    clipToBoat(ctx, boat, bob);
    drawPlayer(true, boat.y + bob + 11);
    ctx.restore();
  }
  drawBoatHull(ctx, boat, bob);
  if (!aboard && !onDock && !boarding) {
    const sprites = [
      { y: state.player.y, draw: () => drawPlayer(false) },
      { y: layout.fire.y + 8, draw: () => drawFlame(ctx, world.fire, layout.fire.x, layout.fire.y, state.time, state.poke > 0, state.reduced) },
    ];
    sprites.sort((a, b) => a.y - b.y);
    for (const sprite of sprites) sprite.draw();
  } else {
    drawFlame(ctx, world.fire, layout.fire.x, layout.fire.y, state.time, state.poke > 0, state.reduced);
  }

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
