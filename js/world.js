import {
  applyFirelight,
  drawBoard,
  drawEyes,
  drawFirepit,
  drawFlame,
  drawForest,
  drawGround,
  drawHero,
  drawMoon,
  drawSky,
  drawTower,
  drawWorkshop,
  makeCanvas,
} from "./art.js";

export function createWorld(portrait) {
  const w = portrait ? 195 : 480;
  const h = portrait ? 360 : 270;
  const layout = portrait
    ? {
        horizon: 128,
        clearing: { x: 98, y: 248, rx: 78, ry: 70 },
        tower: { x: 16, base: 214 },
        shop: { x: 128, base: 220 },
        board: { x: 122, base: 300 },
        fire: { x: 92, y: 252 },
        spawn: { x: 78, y: 278 },
        eyes: [
          [12, 112],
          [172, 118],
        ],
      }
    : {
        horizon: 118,
        clearing: { x: 240, y: 196, rx: 150, ry: 58 },
        tower: { x: 78, base: 188 },
        shop: { x: 352, base: 196 },
        board: { x: 292, base: 236 },
        fire: { x: 228, y: 198 },
        spawn: { x: 206, y: 214 },
        eyes: [
          [22, 108],
          [446, 102],
        ],
      };

  const bg = makeCanvas(w, h);
  const ctx = bg.getContext("2d");
  drawSky(ctx, w, h, layout.horizon);
  drawMoon(ctx, portrait ? 54 : 72, portrait ? 46 : 38);
  drawForest(ctx, w, layout.horizon, layout.horizon + 8);
  drawGround(ctx, w, h, layout.horizon + 6, layout.clearing);
  drawTower(ctx, layout.tower.x, layout.tower.base);
  drawWorkshop(ctx, layout.shop.x, layout.shop.base);
  drawBoard(ctx, layout.board.x, layout.board.base);
  drawFirepit(ctx, layout.fire.x, layout.fire.y);

  const solids = [
    { x: layout.tower.x, y: layout.tower.base - 78, w: 30, h: 78 },
    { x: layout.shop.x, y: layout.shop.base - 52, w: 50, h: 52 },
    { x: layout.board.x, y: layout.board.base - 26, w: 22, h: 26 },
    { x: layout.fire.x - 12, y: layout.fire.y - 6, w: 26, h: 14 },
  ];

  return { w, h, layout, bg, solids, portrait };
}

export function blocked(world, x, y) {
  const { w, h, layout, solids } = world;
  if (x < 16 || y < layout.horizon + 18 || x > w - 16 || y > h - 14) return true;
  for (const box of solids) {
    if (x > box.x - 4 && x < box.x + box.w + 4 && y > box.y + box.h - 10 && y < box.y + box.h + 6) {
      return true;
    }
  }
  return false;
}

export function findPath(world, sx, sy, tx, ty) {
  const cell = 6;
  const start = { x: Math.round(sx / cell), y: Math.round(sy / cell) };
  const goal = nearestOpen(world, tx, ty, cell);
  const key = (p) => p.x + "," + p.y;
  const queue = [start];
  const came = new Map([[key(start), null]]);
  const dirs = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [1, -1], [-1, 1], [-1, -1],
  ];
  while (queue.length) {
    const cur = queue.shift();
    if (cur.x === goal.x && cur.y === goal.y) break;
    for (const [dx, dy] of dirs) {
      const next = { x: cur.x + dx, y: cur.y + dy };
      const id = key(next);
      if (came.has(id)) continue;
      if (blocked(world, next.x * cell, next.y * cell)) continue;
      came.set(id, cur);
      queue.push(next);
    }
  }
  if (!came.has(key(goal))) return [{ x: tx, y: ty }];
  const path = [];
  let cur = goal;
  while (cur) {
    path.push({ x: cur.x * cell, y: cur.y * cell });
    cur = came.get(key(cur));
  }
  return path.reverse();
}

function nearestOpen(world, x, y, cell) {
  let best = { x: Math.round(x / cell), y: Math.round(y / cell) };
  let bestD = Infinity;
  for (let yy = 0; yy < world.h; yy += cell) {
    for (let xx = 0; xx < world.w; xx += cell) {
      if (blocked(world, xx, yy)) continue;
      const d = (xx - x) ** 2 + (yy - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = { x: Math.round(xx / cell), y: Math.round(yy / cell) };
      }
    }
  }
  return best;
}

export function drawFrame(ctx, world, state) {
  const { w, h, layout } = world;
  ctx.drawImage(world.bg, 0, 0);
  const sprites = [
    { y: layout.tower.base, draw: () => {} },
    { y: state.player.y, draw: () => drawHero(ctx, state.player.x, state.player.y, state.player.face, state.player.frame, state.player.moving) },
    { y: layout.board.base, draw: () => drawBoard(ctx, layout.board.x, layout.board.base) },
    { y: layout.fire.y + 8, draw: () => drawFlame(ctx, layout.fire.x, layout.fire.y, state.time, state.poke > 0) },
  ];
  sprites.sort((a, b) => a.y - b.y);
  for (const sprite of sprites) sprite.draw();

  const lights = [
    { x: layout.fire.x, y: layout.fire.y - 4, r: state.poke > 0 ? 92 : 74, s: 1 },
    { x: layout.tower.x + 15, y: layout.tower.base - 46, r: 28, s: 0.7 },
    { x: layout.shop.x + 16, y: layout.shop.base - 20, r: 30, s: 0.75 },
  ];
  applyFirelight(ctx, w, h, lights, state.time, state.reduced);

  const watch = Math.hypot(state.player.x - layout.eyes[0][0], state.player.y - layout.eyes[0][1]) < 70
    || Math.hypot(state.player.x - layout.eyes[1][0], state.player.y - layout.eyes[1][1]) < 70;
  drawEyes(ctx, layout.eyes, state.reduced ? 0 : state.time, watch);

  if (!state.reduced) {
    for (let i = 0; i < 10; i++) {
      const fx = layout.clearing.x - 60 + ((i * 19) % 120) + Math.sin(state.time * 0.7 + i) * 6;
      const fy = layout.clearing.y - 20 + ((i * 13) % 40) + Math.cos(state.time + i) * 4;
      if (Math.sin(state.time * 2 + i) > 0.1) {
        ctx.fillStyle = "rgba(226,242,140,0.85)";
        ctx.fillRect(fx | 0, fy | 0, 1, 1);
      }
    }
  }
}
