const COAT = {
  line: "#241008",
  dark: "#5a2612",
  coat: "#8c3a1a",
  mid: "#a84820",
  hi: "#c46630",
  gold: "#d88846",
  chest: "#e4b27a",
  cream: "#f0d4a4",
  ear: "#4a2010",
  muzzle: "#c88856",
  nose: "#22140e",
  eye: "#120c08",
  band: "#d42c70",
  bandHi: "#ef6298",
  creamDot: "#f4e2d0",
  tongue: "#e56a7c",
  tongueDark: "#c44c60",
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
  return x > fire.x - 24 && x < fire.x + 24 && y > fire.y - 12 && y < fire.y + 22;
}

function overlapsFeet(dog, player) {
  const left = player.x - 7;
  const right = player.x + 7;
  const top = player.y - 6;
  const bottom = player.y + 2;
  const reach = dog.portrait ? 9 : 12;
  return dog.x + reach > left && dog.x - reach < right && dog.y + 1 > top && dog.y - 8 < bottom;
}

function safeSpot(layout, dog) {
  const fire = layout.fire;
  const spots = [
    { x: fire.x + (dog.portrait ? 16 : 26), y: fire.y + (dog.portrait ? 14 : 18) },
    { x: fire.x - (dog.portrait ? 16 : 26), y: fire.y + (dog.portrait ? 14 : 18) },
    { x: fire.x + (dog.portrait ? 14 : 22), y: fire.y - (dog.portrait ? 12 : 16) },
    { x: fire.x, y: fire.y + (dog.portrait ? 18 : 26) },
  ];
  for (const spot of spots) {
    if (clearingPoint(layout, spot.x, spot.y, dog.portrait ? 6 : 8) && !inBurn(layout, spot.x, spot.y)) return spot;
  }
  return { x: fire.x + 18, y: fire.y + 16 };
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
    face: "right",
    mode: reduced ? "sit" : "gallop",
    phase: 0,
    wait: 0,
    runFor: 0,
    nextStop: rand(6, 15),
    angle: rand(0, Math.PI * 2),
    dir: Math.random() < 0.5 ? -1 : 1,
    radius: portrait ? 16 : 30,
    speed: portrait ? 22 : 34,
    cut: 0,
    stuck: 0,
  };
  const spot = safeSpot(layout, dog);
  dog.x = spot.x;
  dog.y = spot.y;
  if (!reduced) {
    dog.angle = Math.atan2(dog.y - layout.fire.y, dog.x - layout.fire.x);
  }
  return dog;
}

function pickLap(dog, layout) {
  const c = layout.clearing;
  const minR = dog.portrait ? 16 : 24;
  const maxR = Math.max(minR + 1, Math.min(c.rx - (dog.portrait ? 8 : 16), c.ry - (dog.portrait ? 8 : 14)));
  dog.radius = rand(minR, maxR);
  dog.speed = dog.portrait ? rand(16, 26) : rand(26, 44);
  if (Math.random() < 0.28) dog.dir *= -1;
  dog.cut = Math.random() < 0.22 ? rand(0.7, 1.4) : 0;
  dog.mode = dog.speed > (dog.portrait ? 21 : 34) ? "gallop" : "trot";
}

function steer(dog, tx, ty, dt) {
  const dx = tx - dog.x;
  const dy = ty - dog.y;
  const dist = Math.hypot(dx, dy) || 1;
  const wantX = (dx / dist) * dog.speed;
  const wantY = (dy / dist) * dog.speed;
  const turn = Math.min(1, 5.5 * dt);
  dog.vx += (wantX - dog.vx) * turn;
  dog.vy += (wantY - dog.vy) * turn;
}

function separate(dog, player, dt) {
  const dx = dog.x - player.x;
  const dy = dog.y - player.y;
  const dist = Math.hypot(dx, dy) || 0.01;
  const need = dog.portrait ? 18 : 22;
  if (dist >= need) return;
  const push = (need - dist) * 8;
  dog.vx += (dx / dist) * push * dt * 6;
  dog.vy += (dy / dist) * push * dt * 6;
  const side = dog.dir;
  dog.vx += (-dy / dist) * side * dog.speed * 0.35;
  dog.vy += (dx / dist) * side * dog.speed * 0.35;
}

function allowed(dog, layout, player) {
  const inset = dog.portrait ? 6 : 8;
  if (!clearingPoint(layout, dog.x, dog.y, inset)) return false;
  if (inBurn(layout, dog.x, dog.y)) return false;
  if (Math.hypot(dog.x - layout.fire.x, dog.y - layout.fire.y) < (dog.portrait ? 14 : 21)) return false;
  if (overlapsFeet(dog, player)) return false;
  return true;
}

function avoidHazards(dog, layout, player) {
  const fire = layout.fire;
  const dx = dog.x - fire.x;
  const dy = dog.y - fire.y;
  const dist = Math.hypot(dx, dy) || 1;
  const minR = dog.portrait ? 17 : 24;
  if (dist < minR + 4) {
    dog.vx += (dx / dist) * 40;
    dog.vy += (dy / dist) * 40;
  }
  const px = dog.x - player.x;
  const py = dog.y - player.y;
  const pd = Math.hypot(px, py) || 1;
  const need = dog.portrait ? 18 : 26;
  if (pd < need + 8) {
    dog.vx += (px / pd) * 46;
    dog.vy += (py / pd) * 46;
  }
}

function escapeOverlap(dog, layout, player) {
  if (allowed(dog, layout, player)) return;
  const originX = dog.x;
  const originY = dog.y;
  const awayX = dog.x - player.x;
  const awayY = dog.y - player.y;
  const away = Math.hypot(awayX, awayY) || 1;
  const step = dog.portrait ? 1.4 : 2.1;
  const dirs = [
    [awayX / away, awayY / away],
    [-awayY / away, awayX / away],
    [awayY / away, -awayX / away],
    [layout.clearing.x - dog.x, layout.clearing.y - dog.y],
    [dog.x - layout.fire.x, dog.y - layout.fire.y],
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [-1, 1], [1, -1], [-1, -1],
  ];
  for (const [dx, dy] of dirs) {
    const len = Math.hypot(dx, dy) || 1;
    dog.x = originX + (dx / len) * step;
    dog.y = originY + (dy / len) * step;
    if (allowed(dog, layout, player)) {
      dog.vx = (dx / len) * dog.speed;
      dog.vy = (dy / len) * dog.speed;
      return;
    }
  }
  dog.x = originX;
  dog.y = originY;
}

function tryStep(dog, layout, player, dt) {
  const maxStep = dog.portrait ? 0.7 : 1.1;
  let sx = dog.vx * dt;
  let sy = dog.vy * dt;
  const len = Math.hypot(sx, sy);
  if (len > maxStep) {
    sx = (sx / len) * maxStep;
    sy = (sy / len) * maxStep;
  }
  const originX = dog.x;
  const originY = dog.y;
  const tries = [
    [sx, sy],
    [sx * 0.5, sy * 0.5],
    [-sy, sx],
    [sy, -sx],
    [sx, 0],
    [0, sy],
    [-sx, -sy],
  ];
  for (const [dx, dy] of tries) {
    dog.x = originX + dx;
    dog.y = originY + dy;
    if (allowed(dog, layout, player)) return true;
  }
  dog.x = originX;
  dog.y = originY;
  return false;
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

  for (let n = 0; n < 6 && !allowed(dog, layout, player); n++) {
    separate(dog, player, 0.35);
    avoidHazards(dog, layout, player);
    tryStep(dog, layout, player, dt);
    escapeOverlap(dog, layout, player);
  }

  if (dog.wait > 0) {
    if (Math.hypot(dog.x - player.x, dog.y - player.y) < (dog.portrait ? 18 : 24)) {
      dog.wait = 0;
      dog.runFor = 0;
      pickLap(dog, layout);
    }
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

  if (dog.cut > 0) {
    dog.cut -= dt;
    const tx = layout.fire.x + Math.cos(dog.angle + Math.PI) * dog.radius;
    const ty = layout.fire.y + Math.sin(dog.angle + Math.PI) * dog.radius * 0.72;
    steer(dog, tx, ty, dt);
  } else {
    dog.angle += dog.dir * (dog.speed / Math.max(12, dog.radius)) * dt;
    const wobble = Math.sin(dog.angle * 2.3) * (dog.portrait ? 1.5 : 3);
    const tx = layout.fire.x + Math.cos(dog.angle) * (dog.radius + wobble);
    const ty = layout.fire.y + 4 + Math.sin(dog.angle) * (dog.radius * (dog.portrait ? 1.05 : 0.72) + wobble * 0.4);
    steer(dog, tx, ty, dt);
  }

  separate(dog, player, dt);
  avoidHazards(dog, layout, player);

  const speed = Math.hypot(dog.vx, dog.vy);
  const max = Math.min(dog.speed * 1.05, dog.portrait ? 28 : 46);
  if (speed > max) {
    dog.vx = (dog.vx / speed) * max;
    dog.vy = (dog.vy / speed) * max;
  }

  const beforeX = dog.x;
  const beforeY = dog.y;
  if (!tryStep(dog, layout, player, dt)) {
    dog.dir *= -1;
    dog.angle += dog.dir * 0.6;
  }
  for (let n = 0; n < 4 && !allowed(dog, layout, player); n++) escapeOverlap(dog, layout, player);

  const moved = Math.hypot(dog.x - beforeX, dog.y - beforeY);
  dog.stuck = moved < 0.05 ? dog.stuck + dt : 0;
  if (dog.stuck > 0.45) {
    dog.dir *= -1;
    dog.angle += dog.dir * 0.8;
    pickLap(dog, layout);
    dog.stuck = 0;
  }

  if (Math.abs(dog.vx) > 1.2) dog.face = dog.vx < 0 ? "left" : "right";
  const gait = Math.max(8, Math.hypot(dog.vx, dog.vy));
  dog.phase += dt * (gait / (dog.mode === "gallop" ? 7.5 : 9.5));
  if (Math.random() < dt * 0.15) pickLap(dog, layout);
}

function shadow(ctx, x, y, portrait) {
  const w = portrait ? 16 : 22;
  ctx.fillStyle = "rgba(20, 10, 6, 0.28)";
  ctx.fillRect((x - w / 2) | 0, y | 0, w, 1);
  ctx.fillStyle = "rgba(20, 10, 6, 0.16)";
  ctx.fillRect((x - w / 2 + 1) | 0, (y + 1) | 0, w - 2, 1);
}

const INK = {
  k: COAT.line,
  d: COAT.dark,
  c: COAT.coat,
  m: COAT.mid,
  h: COAT.hi,
  g: COAT.gold,
  l: COAT.chest,
  e: COAT.ear,
  u: COAT.muzzle,
  n: COAT.nose,
  y: COAT.eye,
  b: COAT.band,
  p: COAT.bandHi,
  w: COAT.cream,
  t: COAT.tongue,
  s: COAT.tongueDark,
  o: COAT.creamDot,
};

function blit(ctx, rows, ox, oy) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const color = INK[row[x]];
      if (color) px(ctx, ox + x, oy + y, color);
    }
  }
}

function legsFor(mode, frame) {
  if (mode === "sit") {
    return [
      "........................",
      "...........kkk...kk.....",
      "...........kll...kl.....",
      "...........kkk...kk.....",
    ];
  }
  if (mode === "stand") {
    return [
      "........................",
      ".....kkk..kk....kk..kkk.",
      ".....kll..kc....kl..kcc.",
      ".....kkk..kk....kk..kkk.",
    ];
  }
  const gallop = [
    [
      "........................",
      ".....kk.........kk......",
      "....kl.kk....kk.kc......",
      "....kk..........kk......",
    ],
    [
      "........................",
      "...kk..............kk...",
      "..kl.kk..........kk.kc..",
      "..kk................kk..",
    ],
    [
      "........................",
      "......kk......kk........",
      "......kl......kl........",
      "......kk......kk........",
    ],
    [
      "........................",
      "........kk..kk..........",
      ".......kl....kc.........",
      ".......kk....kk.........",
    ],
  ];
  const trot = [
    [
      "........................",
      "......kk..kk....kk..kk..",
      "......kl........kl......",
      "......kk..kk....kk..kk..",
    ],
    [
      "........................",
      "......kk..kk....kk..kk..",
      "..........kc........kc..",
      "......kk..kk....kk..kk..",
    ],
    [
      "........................",
      "......kk..kk....kk..kk..",
      "......kl........kl......",
      "......kk..kk....kk..kk..",
    ],
    [
      "........................",
      "......kk..kk....kk..kk..",
      "..........kc........kc..",
      "......kk..kk....kk..kk..",
    ],
  ];
  return (mode === "gallop" ? gallop : trot)[frame];
}

function bodyMap(mode, frame, wag) {
  const sit = mode === "sit";
  const ear = mode === "gallop" || mode === "trot" ? [1, 0, 2, 1][frame] : sit ? 1 : 0;
  const tail = sit ? 0 : mode === "stand" ? wag : [1, 0, -1, 0][frame] || 0;
  const pant = sit && frame % 2 === 1;
  const rows = [
    "........................",
    ".............kkkkk......",
    "............khhhhmk.....",
    "........kkkkkhccccmk....",
    ".......keecckhccyccmk...",
    ".......keeeckccccuunnk..",
    ".......keeeckccccuunnk..",
    "........keek.kccccckk...",
    ".........kkbbbpbocclk...",
    "....kkkkkkkcbbbocllllk..",
    "..kkgccccccccccccclllk..",
    ".kgwwcccccccccccccccck..",
    ".kwwwkccccccccccccdddk..",
    "..kkk.kkkkkkkkkkkkkkk...",
    "........................",
    "........................",
    "........................",
  ];
  if (ear) {
    rows[6] = ".......keeeckccccuunnk..";
    rows[7] = ".......keeek.kccccckk...";
    rows[8] = "........keekkbbbpbocclk.";
  }
  if (sit) {
    rows[3] = ".........kkkkkhccccmk...";
    rows[4] = "........keecckhccyccmk..";
    rows[5] = "........keeeckccccuunnk.";
    rows[6] = pant ? "........keeeckccccuuttk." : "........keeeckccccuunnk.";
    rows[7] = pant ? ".........keek.kccccttk.." : ".........keek.kccccckk..";
    rows[8] = "..........kkbbbpbocclk..";
    rows[9] = ".....kkkkkkcbbbocllllk..";
    rows[10] = "...kkccccccccccccllllk..";
    rows[11] = "..kgwwcccccdddddccccck..";
    rows[12] = "..kwwwkccccddddddcccck..";
    rows[13] = "...kkk.kkkkkkkkkkkkkk...";
  }
  if (!sit && tail > 0) {
    rows[9] = "...kkkkkkkkcbbbocllllk..";
    rows[10] = ".kkgccccccccccccccccck..";
    rows[11] = "kgwwccccccccccccccccck..";
    rows[12] = "kwwwkcccccccccccccdddk..";
  } else if (!sit && tail < 0) {
    rows[11] = "..kgwwccccccccccccccck..";
    rows[12] = "..kwwwkcccccccccccdddk..";
    rows[13] = "...kkk.kkkkkkkkkkkkkk...";
  }
  return rows;
}

export function drawDog(ctx, dog) {
  const face = dog.face === "left" ? -1 : 1;
  const gallop = dog.mode === "gallop";
  const trot = dog.mode === "trot";
  const moving = gallop || trot;
  const frame = moving || dog.mode === "sit" ? Math.floor(dog.phase) % 4 : 0;
  const wag = Math.sin(dog.phase * 1.7) > 0 ? 1 : -1;
  const bounce = gallop ? [0, 1, 2, 1][frame] : trot ? [0, 1, 0, 1][frame] : 0;
  const x = Math.round(dog.x);
  const y = Math.round(dog.y) - bounce;

  shadow(ctx, dog.x, dog.y + 1, dog.portrait);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face, 1);
  const ox = -12;
  const oy = -16;
  blit(ctx, bodyMap(dog.mode, frame, wag), ox, oy);
  blit(ctx, legsFor(dog.mode, frame), ox, oy + 13);
  ctx.restore();
}
