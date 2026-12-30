const STAND = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk........kkk..kkk...",
    "............kfc........kfc..kmc...",
    "............kfc........kfc..kmc...",
    "............kfd........kfd..kmc...",
    "............kfk........kfk..kmk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const WAG = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "......kkkk................keebccck",
    ".....kgwwwkkkkkkkkkkkkkkkbbbpccck.",
    "....kgwwwwkmhhhhhhhhhhhhccclllllk.",
    ".....kwwwwccccccccccccccclllllllk.",
    "......kkkkcccccccccccccddlllllllk.",
    "..........cccccccccccccddddllllk..",
    "..........ccccccccccccddddkkkkk...",
    "..........cccccccccccckkkk........",
    "..................................",
    "............kkk........kkk..kkk...",
    "............kfc........kfc..kmc...",
    "............kfc........kfc..kmc...",
    "............kfd........kfd..kmc...",
    "............kfk........kfk..kmk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const SIT = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "........................kbbbpcccck",
    ".......................kmccclllllk",
    "......................kmcccllllllk",
    ".....................kgccccllllllk",
    "....................kgwccddlllllk.",
    "...................kgwwcddddllllk.",
    "..................kgwwwddddkkkkk..",
    ".....kkkkkkkkkkkkkgwwwwkkkk.......",
    "....kgwwwwwwwwwwwwkkkk.kmc........",
    ".....kkkkkkkkkkkkkk....kmc........",
    ".......................kmc........",
    ".......................kmk........",
    ".......................kkk........",
    "......................kkkk........",
    "..................................",
];

const PANT = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    "........................keeecuuttk",
    "..........................keebcttk",
    "........................kbbbpccssk",
    ".......................kmccclllllk",
    "......................kmcccllllllk",
    ".....................kgccccllllllk",
    "....................kgwccddlllllk.",
    "...................kgwwcddddllllk.",
    "..................kgwwwddddkkkkk..",
    ".....kkkkkkkkkkkkkgwwwwkkkk.......",
    "....kgwwwwwwwwwwwwkkkk.kmc........",
    ".....kkkkkkkkkkkkkk....kmc........",
    ".......................kmc........",
    ".......................kmk........",
    ".......................kkk........",
    "......................kkkk........",
    "..................................",
];

const GALLOP0 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk......kkk....kkk...",
    "............kfc......kfc....kmc...",
    "............kfc......kfc....kmc...",
    "............kfd......kfd....kmc...",
    "............kfk......kfk....kmk...",
    "............kkk......kkk....kkk...",
    "...........kkkk.....kkkk...kkkk...",
];

const GALLOP1 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk..........kkk..kkk.",
    "............kfc..........kfc..kmc.",
    "...........kfc............kfc.kmc.",
    "..........kfd..............kfd.kmc",
    "..........kfk..............kfk.kmk",
    "..........kkk..............kkk.kkk",
    ".........kkkk.............kkkk.kkk",
];

const GALLOP2 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kk...............kk...",
    "...........kfc...............kmc..",
    "..........kfc.................kmc.",
    ".........kfd...................kmc",
    ".........kfk...................kmk",
    ".........kkk...................kkk",
    "........kkkk..................kkkk",
];

const GALLOP3 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk.........kkk..kkk..",
    "............kfc.........kfc..kmc..",
    "............kfc.........kfc..kmc..",
    "............kfd.........kfd..kmc..",
    "............kfk.........kfk..kmk..",
    "............kkk.........kkk..kkk..",
    "...........kkkk........kkkk.kkkk..",
];

const GALLOP4 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk.......kkk...kkk...",
    "............kfc.......kfc...kmc...",
    "............kfc.......kfc...kmc...",
    "............kfd.......kfd...kmc...",
    "............kfk.......kfk...kmk...",
    "............kkk.......kkk...kkk...",
    "...........kkkk......kkkk..kkkk...",
];

const GALLOP5 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk........kkk..kkk...",
    "............kfc........kfc..kmc...",
    "............kfc........kfc..kmc...",
    "............kfd........kfd..kmc...",
    "............kfk........kfk..kmk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const TROT0 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk........kkk..kkk...",
    "............kfc........kmc..kfc...",
    "............kfc........kmc..kfc...",
    "............kfd........kmc..kfd...",
    "............kfk........kmk..kfk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const TROT2 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk........kkk..kkk...",
    "............kfc........kmc..kfc...",
    "............kfc........kmc..kfc...",
    "............kfd........kmc..kfd...",
    "............kfk........kmk..kfk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const TROT1 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk........kkk..kkk...",
    "............kmc........kfc..kmc...",
    "............kmc........kfc..kmc...",
    "............kmc........kfd..kmc...",
    "............kmk........kfk..kmk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const TROT3 = [
    "..................................",
    "............................kkk...",
    "...........................khhhk..",
    "..........................khccmk..",
    ".........................khccccmk.",
    "........................kkeeccyymk",
    "........................keecccuunn",
    ".........................keeecuuuk",
    "..........................keebccck",
    "..............kkkkkkkkkkkbbbpccck.",
    "............kkmhhhhhhhhhccclllllk.",
    "..........kkmcccccccccccclllllllk.",
    ".........kgccccccccccccddlllllllk.",
    "........kgwccccccccccccddddllllk..",
    ".......kgwwkccccccccccddddkkkkk...",
    "......kgwwwkcccccccccckkkk........",
    ".....kgwwwwk......................",
    "......kkkkk.kkk........kkk..kkk...",
    "............kmc........kfc..kmc...",
    "............kmc........kfc..kmc...",
    "............kmc........kfd..kmc...",
    "............kmk........kfk..kmk...",
    "............kkk........kkk..kkk...",
    "...........kkkk.......kkkk.kkkk...",
];

const INK = {
  k: "#2a140c",
  d: "#5c2414",
  c: "#8e3a1c",
  m: "#a84822",
  h: "#d08040",
  g: "#e0a060",
  l: "#efc890",
  w: "#f4dcb0",
  e: "#4a2010",
  u: "#c88858",
  n: "#1c100c",
  y: "#140c08",
  i: "#f0e0c8",
  b: "#d42c70",
  p: "#f06298",
  o: "#f4e2d0",
  t: "#e56a7c",
  s: "#c44c60",
  f: "#6a3018",
};

function px(ctx, x, y, color, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(x | 0, y | 0, w, h);
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function clearingPoint(layout, x, y, inset) {
  const c = layout.clearing;
  const dx = (x - c.x) / Math.max(1, c.rx - inset);
  const dy = (y - c.y) / Math.max(1, c.ry - inset);
  return dx * dx + dy * dy <= 1;
}

function inBurn(layout, x, y) {
  const fire = layout.fire;
  return x > fire.x - 23 && x < fire.x + 23 && y > fire.y - 9 && y < fire.y + 19;
}

function overlapsFeet(dog, player) {
  const left = player.x - 7;
  const right = player.x + 7;
  const top = player.y - 6;
  const bottom = player.y + 2;
  const reach = dog.portrait ? 12 : 16;
  return dog.x + reach > left && dog.x - reach < right && dog.y + 1 > top && dog.y - 10 < bottom;
}

function safeSpot(layout, dog) {
  const fire = layout.fire;
  const spots = [
    { x: fire.x, y: fire.y - (dog.portrait ? 16 : 26) },
    { x: fire.x, y: fire.y + (dog.portrait ? 22 : 28) },
    { x: fire.x - (dog.portrait ? 18 : 28), y: fire.y + (dog.portrait ? 20 : 8) },
    { x: fire.x + (dog.portrait ? 18 : 28), y: fire.y - (dog.portrait ? 14 : 16) },
  ];
  for (const spot of spots) {
    if (clearingPoint(layout, spot.x, spot.y, dog.portrait ? 6 : 8) && !inBurn(layout, spot.x, spot.y)) return spot;
  }
  return { x: fire.x, y: fire.y + (dog.portrait ? 22 : 28) };
}

export function createDog(layout, reduced) {
  const portrait = !!layout.portrait;
  const dog = {
    portrait,
    reduced: !!reduced,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    face: "left",
    mode: reduced ? "sit" : "gallop",
    phase: 0,
    wait: 0,
    runFor: 0,
    nextStop: rand(6, 15),
    angle: Math.PI,
    dir: Math.random() < 0.5 ? -1 : 1,
    radius: portrait ? 16 : 30,
    radiusY: portrait ? 20 : 28,
    speed: portrait ? 22 : 34,
    cut: 0,
    stuck: 0,
    lap: 0,
  };
  const spot = safeSpot(layout, dog);
  dog.x = spot.x;
  dog.y = spot.y;
  dog.angle = Math.atan2(dog.y - layout.fire.y, dog.x - layout.fire.x);
  if (!reduced) pickLap(dog, layout);
  return dog;
}

function pickLap(dog, layout) {
  const c = layout.clearing;
  const minR = dog.portrait ? 17 : 28;
  const maxR = Math.max(minR + 1, Math.min(c.rx - (dog.portrait ? 7 : 18), c.ry - (dog.portrait ? 6 : 12)));
  dog.radius = rand(minR, maxR);
  dog.radiusY = dog.portrait ? Math.min(c.ry - 7, Math.max(22, dog.radius + 6)) : Math.max(26, dog.radius * 0.9);
  dog.speed = dog.portrait ? rand(16, 26) : rand(26, 44);
  if (Math.random() < 0.16) dog.dir *= -1;
  dog.cut = Math.random() < 0.18 ? rand(0.6, 1.2) : 0;
  dog.mode = dog.speed > (dog.portrait ? 21 : 34) ? "gallop" : "trot";
}

function steer(dog, tx, ty, dt) {
  const dx = tx - dog.x;
  const dy = ty - dog.y;
  const dist = Math.hypot(dx, dy) || 1;
  const wantX = (dx / dist) * dog.speed;
  const wantY = (dy / dist) * dog.speed;
  const turn = Math.min(1, 6 * dt);
  dog.vx += (wantX - dog.vx) * turn;
  dog.vy += (wantY - dog.vy) * turn;
}

function allowed(dog, layout, player) {
  const inset = dog.portrait ? 1 : 8;
  if (!clearingPoint(layout, dog.x, dog.y, inset)) return false;
  if (inBurn(layout, dog.x, dog.y)) return false;
  if (Math.hypot(dog.x - layout.fire.x, dog.y - layout.fire.y) < (dog.portrait ? 14 : 22)) return false;
  if (overlapsFeet(dog, player)) return false;
  return true;
}

function passTarget(dog, layout, player, tx, ty) {
  const gap = dog.portrait ? 16 : 22;
  const toPlayer = Math.hypot(player.x - dog.x, player.y - dog.y);
  const playerOnPath = Math.hypot(player.x - tx, player.y - ty) < gap + 4;
  if (toPlayer > gap + 8 && !playerOnPath) return { x: tx, y: ty };

  const fire = layout.fire;
  let best = null;
  let bestScore = -Infinity;
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const x = player.x + Math.cos(ang) * gap;
    const y = player.y + Math.sin(ang) * gap;
    const probe = { ...dog, x, y };
    if (!allowed(probe, layout, player)) continue;
    const orbitAng = Math.atan2(y - fire.y, x - fire.x);
    let delta = orbitAng - dog.angle;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    const progress = delta * dog.dir;
    const score = progress * 4 - Math.hypot(x - tx, y - ty) * 0.02;
    if (score > bestScore) {
      bestScore = score;
      best = { x, y };
    }
  }
  return best || { x: tx, y: ty };
}

function tryStep(dog, layout, player, dt) {
  const maxStep = dog.portrait ? 0.8 : 1.15;
  let sx = dog.vx * dt;
  let sy = dog.vy * dt;
  const len = Math.hypot(sx, sy);
  if (len > maxStep) {
    sx = (sx / len) * maxStep;
    sy = (sy / len) * maxStep;
  }
  const originX = dog.x;
  const originY = dog.y;
  let best = null;
  let bestDist = Infinity;
  const goalX = dog.tx ?? originX + sx;
  const goalY = dog.ty ?? originY + sy;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const dx = Math.cos(ang) * maxStep;
    const dy = Math.sin(ang) * maxStep;
    dog.x = originX + dx;
    dog.y = originY + dy;
    if (!allowed(dog, layout, player)) continue;
    const dist = Math.hypot(goalX - dog.x, goalY - dog.y);
    if (dist < bestDist) {
      bestDist = dist;
      best = { x: dog.x, y: dog.y };
    }
  }
  if (best && bestDist < Math.hypot(goalX - originX, goalY - originY) - 0.05) {
    dog.x = best.x;
    dog.y = best.y;
    return true;
  }
  let tangent = null;
  let tangentScore = -Infinity;
  const fire = layout.fire;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const dx = Math.cos(ang) * maxStep;
    const dy = Math.sin(ang) * maxStep;
    dog.x = originX + dx;
    dog.y = originY + dy;
    if (!allowed(dog, layout, player)) continue;
    const before = Math.atan2(originY - fire.y, originX - fire.x);
    const after = Math.atan2(dog.y - fire.y, dog.x - fire.x);
    let delta = after - before;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    const score = delta * dog.dir;
    if (score > tangentScore) {
      tangentScore = score;
      tangent = { x: dog.x, y: dog.y };
    }
  }
  if (tangent && tangentScore > 0) {
    dog.x = tangent.x;
    dog.y = tangent.y;
    return true;
  }
  if (best) {
    dog.x = best.x;
    dog.y = best.y;
    return true;
  }
  dog.x = originX;
  dog.y = originY;
  return false;
}

function moveToward(dog, layout, player, tx, ty, dt) {
  const maxStep = Math.min(dog.portrait ? 0.8 : 1.15, dog.speed * dt);
  const originX = dog.x;
  const originY = dog.y;
  const fireDist = Math.hypot(originX - layout.fire.x, originY - layout.fire.y) || 1;
  const minR = dog.portrait ? 16 : 25;
  if (fireDist < minR) {
    dog.x = originX + ((originX - layout.fire.x) / fireDist) * maxStep;
    dog.y = originY + ((originY - layout.fire.y) / fireDist) * maxStep;
    if (allowed(dog, layout, player)) return;
    dog.x = originX;
    dog.y = originY;
  }
  const dx = tx - originX;
  const dy = ty - originY;
  const dist = Math.hypot(dx, dy) || 1;
  const step = Math.min(maxStep, dist);
  dog.x = originX + (dx / dist) * step;
  dog.y = originY + (dy / dist) * step;
  if (allowed(dog, layout, player)) return;

  let best = null;
  let bestDist = Infinity;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    dog.x = originX + Math.cos(ang) * maxStep;
    dog.y = originY + Math.sin(ang) * maxStep;
    if (!allowed(dog, layout, player)) continue;
    const nextDist = Math.hypot(tx - dog.x, ty - dog.y);
    if (nextDist < bestDist) {
      bestDist = nextDist;
      best = { x: dog.x, y: dog.y };
    }
  }
  if (best) {
    dog.x = best.x;
    dog.y = best.y;
    return;
  }
  dog.x = originX;
  dog.y = originY;
}

function escapeOverlap(dog, layout, player) {
  if (allowed(dog, layout, player)) return;
  const originX = dog.x;
  const originY = dog.y;
  const step = dog.portrait ? 1.2 : 1.6;
  const awayX = dog.x - player.x;
  const awayY = dog.y - player.y;
  const dirs = [
    [awayX, awayY],
    [-awayY, awayX],
    [awayY, -awayX],
    [dog.x - layout.fire.x, dog.y - layout.fire.y],
    [layout.clearing.x - dog.x, layout.clearing.y - dog.y],
    [1, 0], [-1, 0], [0, 1], [0, -1],
  ];
  for (const [dx, dy] of dirs) {
    const len = Math.hypot(dx, dy) || 1;
    dog.x = originX + (dx / len) * step;
    dog.y = originY + (dy / len) * step;
    if (allowed(dog, layout, player)) return;
  }
  dog.x = originX;
  dog.y = originY;
}

export function updateDog(dog, dt, layout, player) {
  if (!dog) return;
  if (dog.reduced) {
    const spot = safeSpot(layout, dog);
    dog.x = spot.x;
    dog.y = spot.y;
    dog.vx = 0;
    dog.vy = 0;
    dog.mode = "sit";
    dog.face = "right";
    return;
  }

  for (let n = 0; n < 4 && !allowed(dog, layout, player); n++) {
    tryStep(dog, layout, player, dt);
    escapeOverlap(dog, layout, player);
  }

  if (dog.wait > 0) {
    dog.wait -= dt;
    dog.vx = 0;
    dog.vy = 0;
    dog.phase += dt * (dog.mode === "sit" ? 3.2 : 6);
    if (dog.wait <= 0) {
      dog.runFor = 0;
      dog.nextStop = rand(6, 15);
      pickLap(dog, layout);
    }
    return;
  }

  dog.runFor += dt;
  if (dog.runFor >= dog.nextStop) {
    dog.wait = rand(1.5, 4);
    dog.mode = Math.random() < 0.5 ? "stand" : "sit";
    dog.vx = 0;
    dog.vy = 0;
    return;
  }

  const prevAngle = dog.angle;
  if (dog.cut > 0) {
    dog.cut -= dt;
    dog.angle += dog.dir * (dog.speed / Math.max(12, dog.radius)) * dt * 1.4;
  } else {
    dog.angle += dog.dir * (dog.speed / Math.max(12, dog.radius)) * dt;
  }
  dog.lap += Math.abs(dog.angle - prevAngle);

  const fire = layout.fire;
  const beforeX = dog.x;
  const beforeY = dog.y;
  if (dog.leg == null) dog.leg = 0;
  const legs = dog.portrait
    ? [
        { x: fire.x, y: fire.y - 16 },
        { x: fire.x + 23.2, y: layout.clearing.y },
        { x: fire.x, y: fire.y + 25 },
        { x: fire.x - 23.2, y: layout.clearing.y },
      ]
    : [
        { x: fire.x, y: layout.clearing.y - (layout.clearing.ry - 12) },
        { x: fire.x + 34, y: fire.y - 8 },
        { x: fire.x - 10, y: fire.y + 32 },
        { x: fire.x - 34, y: fire.y + 4 },
      ];
  const order = dog.dir >= 0 ? legs : legs.slice().reverse();
  let goal = order[dog.leg % 4];
  if (dog.portrait && goal.y > fire.y + 10 && dog.y < fire.y + 20) {
    goal = { x: dog.x < fire.x ? fire.x - 23.2 : fire.x + 23.2, y: fire.y + 24 };
  }
  if (Math.hypot(goal.x - dog.x, goal.y - dog.y) < 4) {
    dog.leg = (dog.leg + 1) % 4;
    goal = order[dog.leg % 4];
  }
  let placed = false;
  for (let bump = 0; bump < 1 && !placed; bump++) {
    const tx = goal.x;
    const ty = goal.y;
    const dx = tx - dog.x;
    const dy = ty - dog.y;
    const dist = Math.hypot(dx, dy) || 1;
    const maxStep = Math.min(dog.portrait ? 0.4 : 1.15, Math.max(dog.portrait ? 0.35 : 0.4, dog.speed * dt));
    const step = Math.min(maxStep, dist);
    dog.x = beforeX + (dx / dist) * step;
    dog.y = beforeY + (dy / dist) * step;
    if (allowed(dog, layout, player)) placed = true;
    else {
      dog.x = beforeX;
      dog.y = beforeY;
      if (dog.portrait) {
        let best = null;
        let bestDist = Math.hypot(tx - beforeX, ty - beforeY);
        for (let i = 0; i < 16; i++) {
          const ang = (i / 16) * Math.PI * 2;
          dog.x = beforeX + Math.cos(ang) * maxStep;
          dog.y = beforeY + Math.sin(ang) * maxStep;
          if (!allowed(dog, layout, player)) continue;
          const nextDist = Math.hypot(tx - dog.x, ty - dog.y);
          if (nextDist < bestDist - 0.01) {
            bestDist = nextDist;
            best = { x: dog.x, y: dog.y };
          }
        }
        if (best) {
          dog.x = best.x;
          dog.y = best.y;
          placed = true;
        } else {
          dog.x = beforeX;
          dog.y = beforeY;
        }
      }
    }
  }
  if (!placed) {
    const awayX = beforeX - player.x;
    const awayY = beforeY - player.y;
    const away = Math.hypot(awayX, awayY) || 1;
    const maxStep = dog.portrait ? 0.4 : 1.15;
    const tries = [
      [awayX / away, awayY / away],
      [-awayY / away, awayX / away],
      [awayY / away, -awayX / away],
      [Math.cos(dog.angle + dog.dir * 0.4), Math.sin(dog.angle + dog.dir * 0.4)],
    ];
    for (const [dx, dy] of tries) {
      dog.x = beforeX + dx * maxStep;
      dog.y = beforeY + dy * maxStep;
      if (allowed(dog, layout, player)) {
        placed = true;
        break;
      }
    }
    if (!placed) {
      dog.angle += dog.dir * 0.08;
      dog.x = beforeX;
      dog.y = beforeY;
    }
  }
  dog.vx = (dog.x - beforeX) / dt;
  dog.vy = (dog.y - beforeY) / dt;

  const moved = Math.hypot(dog.x - beforeX, dog.y - beforeY);
  dog.stuck = moved < 0.04 ? dog.stuck + dt : 0;
  if (dog.stuck > 0.45) {
    dog.leg = ((dog.leg || 0) + 1) % 4;
    dog.angle += dog.dir * 0.7;
    dog.stuck = 0;
  }

  if (Math.abs(dog.vx) > 1.2) dog.face = dog.vx < 0 ? "left" : "right";
  const gait = Math.max(10, Math.hypot(dog.vx, dog.vy));
  const stride = dog.mode === "gallop" ? 6.2 : 8.4;
  dog.phase += dt * (gait / stride);
  if (Math.random() < dt * 0.04) pickLap(dog, layout);
}

function shadow(ctx, x, y) {
  ctx.fillStyle = "rgba(20, 10, 6, 0.28)";
  ctx.fillRect((x - 12) | 0, y | 0, 24, 1);
  ctx.fillStyle = "rgba(20, 10, 6, 0.16)";
  ctx.fillRect((x - 10) | 0, (y + 1) | 0, 20, 1);
}

function blit(ctx, rows, ox, oy) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const color = INK[row[x]];
      if (color) px(ctx, ox + x, oy + y, color);
    }
  }
}

function poseFor(dog) {
  if (dog.mode === "sit") return Math.floor(dog.phase) % 2 ? PANT : SIT;
  if (dog.mode === "stand") return Math.sin(dog.phase * 1.6) > 0 ? WAG : STAND;
  if (dog.mode === "gallop") {
    const frames = [GALLOP0, GALLOP1, GALLOP2, GALLOP3, GALLOP4, GALLOP5];
    return frames[Math.floor(dog.phase) % 6];
  }
  const frames = [TROT0, TROT1, TROT2, TROT3];
  return frames[Math.floor(dog.phase) % 4];
}

export function drawDog(ctx, dog) {
  const face = dog.face === "left" ? -1 : 1;
  const gallop = dog.mode === "gallop";
  const frame = Math.floor(dog.phase) % (gallop ? 6 : 4);
  const bounce = gallop ? [0, 1, 2, 1, 0, 1][frame] : dog.mode === "trot" ? frame % 2 : 0;
  const x = Math.round(dog.x);
  const y = Math.round(dog.y) - bounce;
  shadow(ctx, dog.x, dog.y + 1);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face, 1);
  blit(ctx, poseFor(dog), -17, -23);
  ctx.restore();
}

