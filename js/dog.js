const PALETTE = [
  "#ee8f43",
  "#e26e21",
  "#de6114",
  "#cd5e13",
  "#d35419",
  "#c75207",
  "#be4d05",
  "#ad4d0a",
  "#ba4311",
  "#a44003",
  "#ae3122",
  "#983107",
  "#883402",
  "#842606",
  "#6d2703",
  "#5a1702",
  "#d6286e",
  "#f078a0",
  "#f8e2b4",
  "#1e0e0a",
  "#e46e78",
];

const STAND = [
  ".............................jgddh.....",
  "...........................mfdjcccf....",
  "...........................jfgndcmjl...",
  "..........................glggnjjpmd...",
  "..........................jjmgncggggcj.",
  "..........................omjhlcdcgggop",
  ".........................npnfmnjfcfddot",
  "........................kknonolnmjjdgo.",
  "......................mmmkknlgggop..p..",
  "............mjffddfjlgfggnqqlhgclp.....",
  "..........mhfccfffcfjbjfdnukukmhnp.....",
  ".........mjfccfjgfcfgcjgfjkqkqqkkn.....",
  "........llgffglljgcgjcjjfcluqkkqkn.....",
  ".......jmgfffjmlljgggffjgddkuukkkn.....",
  "......hjjgfbfgnmljjgggflccblququk......",
  ".....hflbgfbbcjjllljggjlfbbfnuuqo......",
  "..aabcdjafgdbcfjgjllmjmmdbbclkqnm......",
  "aaaabbbjbdgfbcdmddjjllnmfcfcjnlhj......",
  "aaaaaaahbbgfccjpohddfjmbffdjmffh.......",
  "aaaaaaa.bcjcddpppohbcjhbgffnjdn........",
  ".aaaaaa.hjhdfopoo..dddlbfbfoloo........",
  "........mlffnppno....mjafbhppom........",
  "........lgjo.pnm......hagbdpojm........",
  ".......hgj..pom........bfbhpnjm........",
  ".......jfo..ono........afbdomfm........",
  ".......jf....nm........bfch.mgo........",
  ".......hf....oj........hdgj.ojm........",
  ".......ffh...ojjm.......ocd..jhh.......",
  ".......hcbh...onm........cbbhmddj......",
  "........mm...............mjjm.oo.......",
];

const REACH = [
  "............................hhjjgdh.......",
  "..........................mhggffdcbdj.....",
  ".........................hgjjfimgddmg.....",
  ".........................mhjfhomghmpf.....",
  "...........................oppljcdghgcd...",
  "........................kkppomnjdfdfgfoo..",
  "..aa....................okkkmgmmjgofdcmt..",
  ".aaaab.......jgdcccfhmjgjlnkkgfjmmoohho...",
  "aaaabbbh..onjcccfffcdjcjffnkqldfhnpmmo....",
  ".aaabbcfgjmjffggjggffjcjfcjkkqkijmp.......",
  "..aaabcdhmhgfggjjjgffgdjgcflqkqqnnk.......",
  "..aaaaadhbdfffflllgggggglgdgkukqqk........",
  "....aabddbgfccgllljjggjgjgfchkuqkk........",
  "........bbgccdjhjjlljjjjlfccbnuqqk........",
  ".......hacgccfglhfjjlllnngcccgouqo........",
  ".......hbjgcfcoppldfjlnmojfcfjpkoo........",
  "......hjjgfgcjppppmdbghjofgddcnpolgdj.....",
  ".....hhfggffmppoop..bbbgmbffbbbdnmljcd....",
  "....jdgmmm.ppommo.....dhobdggcbbbdnnmfch..",
  "....bfo....omlo..........hdbcggccbd..mfcbh",
  "..hbcm....oln..............hdbhhgdbb..ojmo",
  "..hdj.....lm....................modbbb....",
  "..mj.....jjo.......................bddm...",
  "........olm.........................p.....",
  "........po................................",
];

const GATHER = [
  "............................jmmgddh.....",
  "...........................mjdcgcccd....",
  ".........................mfhfcnjccljj...",
  ".........................mjjfollgjpnf...",
  "..........................mjooogbffggdh.",
  "..............mjdcdgh...kknpnolgfcdgfgop",
  "............mgcbcffccgfgloknmgnljjmfcfpt",
  "...........ogccfgjgfggcjfnkqngdmmnoojlp.",
  "..aa......ojffgjllgfgffjchkkuljclo..m...",
  ".aaaab...jngfgcclnjgggfjdfnqqqnflp......",
  "aaaaabcggjnjgdbbbjnjjggjddjqqkukkk......",
  "aaaabccdglhjfgdbcbnljjlgdbdkqukqko......",
  "..aaabbddhbjgcffbbhomnjccbclquqkq.......",
  "..baaaaaahacjjfjfbjonhfdcbcgkquqn.......",
  "....aaaab.bbcgjggdonddgfbcdjnqqn........",
  "...........abbgjfjppdgfghfljmknm........",
  "............hhhlfppphfcdmoljgmm.........",
  ".............olhm.ppdfbcoonmo...........",
  ".............llfo.pphdcdpppp............",
  ".............mjgchppohcf.om.............",
  "...............ohbbbogbjojm.............",
  ".................mbdjdgolj..............",
  "..................oommpno...............",
  "..................no..o.................",
];

const PUSH = [
  "..............................mfddd.....",
  "...........................hhfcgccdd....",
  "..........................hgdcmlccolm...",
  ".........................jlgjhmlgjpmd...",
  ".........................mjlgoofbgfggflo",
  "........................qplgmpmffccffgpt",
  "..............jffddgh..mnpnpnjnlgpogcfo.",
  ".aaab.......jdccffccfgfgjnkkjjflnnopno..",
  ".aaaab.....jfffjjgfcggcjfnqqkjfdnpoomn..",
  "aaaabbbhjjmggggjnlggggdjcjkkqkjfjo......",
  ".aaabbcdgmjjgfcbdmjggjcldflukqulnk......",
  "..aaabdfglljfcbbbhmjjjggfcjkqkkuqn......",
  "..aaaaabfjgjdffbbbollljfccclqqknkn......",
  "...aaaabhbbjgdgfcbonnmdccbbgkqqqk.......",
  ".....abd.bacjjdgddonogcdcbcfnquqn.......",
  "..........babjgffmonhcffbdfhmkqnm.......",
  "..........bbbgjgjppmbgffffjjlnnm........",
  "............jlgjpppmbgcclomjfjm.........",
  "............mgj.ppombgbcpmlhoo..........",
  "...........jjgn.pooodjcdpppppo..........",
  "...........mlcd.pnp.dgcg...omh..........",
  "............ojbbloo.mgbg...nfg..........",
  "..............hbblomjfbj.mjgjo..........",
  "...............ddmlddfj.pljn............",
  "..................mjno...o..............",
  "...................onm..................",
  "....................oop.................",
];

const TROT = [
  "..............................h.hdcdh.....",
  ".............................hlfdfccch....",
  "............................jjfcjlfcog....",
  "...........................mjljhmljlpgd...",
  "............................jjfoogcgfgffm.",
  "..........................qpomopmgfcdgfmp.",
  ".........................mnnkomjnjfomccgp.",
  "..............lgffdfjjmhjggnqngjjnmpoomo..",
  "..aa........mfccffdccfgdjffnkqndfgopookk..",
  ".aaaaa....mlfbcfgggfcfgclfcjkkqkjfmp.mp...",
  "aaaaabbggjngfcdgjlgfffgcjgcflqkuknon......",
  "aaaabbcdgndggfgjlljgfgjcjjgcjkukuqk.......",
  "..aaabcfjdcgfcfjmlljjggggjgfclqqknk.......",
  "..aaaabbhbdgcccjjjlljjgjgjcdbdkquqk.......",
  "....abahdaffcccjfgglllljlmdccbnuqknm......",
  "........bbgfcbfjmhdgjjmlmofccfjkqnm.......",
  "........bfjfcchpppmdcdjlnlffcgnonoo.......",
  "........gjgdclpppppmdbcfmmcgccmnooj.......",
  "......gjjgfgl.poooo..dbblhbjcbbopnjd......",
  "......gfglmo..pnmn.....dhhddgcbboomjc.....",
  ".....hdj.....pnlo.........bbdgcbb.omgc....",
  ".....dg.....oolo............bbgdbb.ondch..",
  "....dcm.....onl..............dhhfch..mdcbh",
  "...hch.......ojj...............jmcbd..mhmo",
  "...mhm........lgo................gbbb.....",
  "..............ogdd................hmm.....",
  "...............mmm........................",
];

const SIT = [
  "......................gddf.....",
  "....................hcgccdcd...",
  "...................jffmdcojh...",
  "..................jgdgnhjojcdh.",
  "..................fljgncffgdjno",
  "..................jllgngcffdgpt",
  "...................mjhogpogdfpp",
  "..................opgmommopnp..",
  ".................kkppmfnnookqk.",
  "................kknqnjfdmpooke.",
  ".................mnuqklcjjp....",
  "................nflkkuqknnk....",
  "................ldfnukkuqqk....",
  "...............glgcgkqkkkkk....",
  "..............jcllfcjkuqkqko...",
  ".............hfcjjfcclkquunj...",
  ".............cffjgcbbfnqukjj...",
  "............hcfjjgcbbfhkklfj...",
  "............ffgjmlfccdfmlcg....",
  "...........hgggjnhgffglgddj....",
  "..........mjjlllnbgfdmmdcl.....",
  "..........jljjonmbgbdnhgjo.....",
  ".........mgcbbboodgbcnjnol.....",
  ".........jfcbbbhpbgbbnopmj.....",
  ".........jggfcbcplgdbopnjg.....",
  "........oljggfcdpodfbmpnfd.....",
  "........plgcgjfjoodgbmpofg.....",
  "..aadd.mojbdmjjooojgdmpogj.....",
  ".aaaabdjodfmnmopnomjch.pjf.....",
  "aaaaabdjndmoljdmoppnbcoplcdh...",
  "aaabaahmpmojgbdbptpobbbmocfd...",
  ".............moo....hlj........",
];

const WAG = [
  ".............................jgddh.....",
  "...........................mfdjcccf....",
  "...........................jfgndcmjl...",
  "..........................glggnjjpmd...",
  "..........................jjmgncggggcj.",
  "..........................omjhlcdcgggop",
  ".........................npnfmnjfcfddot",
  "........................kknonolnmjjdgo.",
  "......................mmmkknlgggop..p..",
  "............mjffddfjlgfggnqqlhgclp.....",
  "..........mhfccfffcfjbjfdnukukmhnp.....",
  ".........mjfccfjgfcfgcjgfjkqkqqkkn.....",
  "........llgffglljgcgjcjjfcluqkkqkn.....",
  ".......jmgfffjmlljgggffjgddkuukkkn.....",
  "......hjjgfbfgnmljjgggflccblququk......",
  "..aa.hflbgfbbcjjllljggjlfbbfnuuqo......",
  "aaaabcdjafgdbcfjgjllmjmmdbbclkqnm......",
  "aaaabbbjbdgfbcdmddjjllnmfcfcjnlhj......",
  "aaaaaaahbbgfccjpohddfjmbffdjmffh.......",
  ".aaaaaa.bcjcddpppohbcjhbgffnjdn........",
  "....aaa.hjhdfopoo..dddlbfbfoloo........",
  "........mlffnppno....mjafbhppom........",
  "........lgjo.pnm......hagbdpojm........",
  ".......hgj..pom........bfbhpnjm........",
  ".......jfo..ono........afbdomfm........",
  ".......jf....nm........bfch.mgo........",
  ".......hf....oj........hdgj.ojm........",
  ".......ffh...ojjm.......ocd..jhh.......",
  ".......hcbh...onm........cbbhmddj......",
  "........mm...............mjjm.oo.......",
];

const SIT_CLOSED = [
  "......................gddf.....",
  "....................hcgccdcd...",
  "...................jffmdcojh...",
  "..................jgdgnhjojcdh.",
  "..................fljgncffgdjno",
  "..................jllgngcffdgpt",
  "...................mjhogpogdfpp",
  "..................opgmommopnp..",
  ".................kkppmfnnookqk.",
  "................kknqnjfdmpooke.",
  ".................mnuqklcjjp....",
  "................nflkkuqknnk....",
  "................ldfnukkuqqk....",
  "...............glgcgkqkkkkk....",
  "..............jcllfcjkkqkqko...",
  ".............hfcjjfcclkqkknj...",
  ".............cffjgcbbfnqkkjj...",
  "............hcfjjgcbbfhkklfj...",
  "............ffgjmlfccdfmlcg....",
  "...........hgggjnhgffglgddj....",
  "..........mjjlllnbgfdmmdcl.....",
  "..........jljjonmbgbdnhgjo.....",
  ".........mgcbbboodgbcnjnol.....",
  ".........jfcbbbhpbgbbnopmj.....",
  ".........jggfcbcplgdbopnjg.....",
  "........oljggfcdpodfbmpnfd.....",
  "........plgcgjfjoodgbmpofg.....",
  "..aadd.mojbdmjjooojgdmpogj.....",
  ".aaaabdjodfmnmopnomjch.pjf.....",
  "aaaaabdjndmoljdmoppnbcoplcdh...",
  "aaabaahmpmojgbdbptpobbbmocfd...",
  ".............moo....hlj........",
];
import { inWater } from "./art.js";

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function anchorX(rows) {
  let sum = 0;
  let n = 0;
  for (const row of rows) {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === "q" || row[x] === "r") {
        sum += x;
        n += 1;
      }
    }
  }
  return n ? sum / n : rows[0].length / 2;
}

const ANCHOR = {
  stand: anchorX(STAND),
  wag: anchorX(WAG),
  sit: anchorX(SIT),
  closed: anchorX(SIT_CLOSED),
  gather: anchorX(GATHER),
  push: anchorX(PUSH),
  reach: anchorX(REACH),
  trot: anchorX(TROT),
};

function inBurn(layout, x, y) {
  const fire = layout.fire;
  return x > fire.x - 24 && x < fire.x + 24 && y > fire.y - 12 && y < fire.y + 22;
}

function inClearing(layout, x, y, inset) {
  const c = layout.clearing;
  const dx = (x - c.x) / Math.max(1, c.rx - inset);
  const dy = (y - c.y) / Math.max(1, c.ry - inset);
  return dx * dx + dy * dy <= 1;
}

function onDock(layout, x, y) {
  const dock = layout.dock;
  return x >= dock.x && x <= dock.x + dock.w && y >= dock.y && y <= dock.y + dock.h;
}

function allowedGround(world, x, y) {
  const layout = world.layout;
  if (onDock(layout, x, y)) return false;
  if (inWater(layout, x, y)) return false;
  if (inClearing(layout, x, y, layout.portrait ? 1 : 3)) return true;
  if (!layout.portrait) return false;
  const ix = x | 0;
  const iy = y | 0;
  if (ix < 0 || iy < 0 || ix >= world.w || iy >= world.h) return false;
  if (!world.dirt[iy * world.w + ix]) return false;
  const c = layout.clearing;
  const dx = (x - c.x) / (c.rx + 18);
  const dy = (y - c.y) / (c.ry + 16);
  return dx * dx + dy * dy <= 1;
}

function overlapsFeet(dog, player) {
  const left = player.x - 7;
  const right = player.x + 7;
  const top = player.y - 6;
  const bottom = player.y + 2;
  const pad = dog.portrait ? 4 : 6;
  return dog.x + pad > left && dog.x - pad < right && dog.y + 1 > top && dog.y - 4 < bottom;
}

function pointAt(layout, angle, rx, ry) {
  return {
    x: layout.fire.x + Math.cos(angle) * rx,
    y: layout.fire.y + (layout.portrait ? 0 : 4) + Math.sin(angle) * ry,
  };
}

function safePoint(world, player, angle, rx, ry) {
  const p = pointAt(world.layout, angle, rx, ry);
  if (!allowedGround(world, p.x, p.y)) return false;
  if (inBurn(world.layout, p.x, p.y)) return false;
  if (overlapsFeet(p, player)) return false;
  return true;
}

function fitRadius(world, player, angle, rx, ry) {
  if (safePoint(world, player, angle, rx, ry)) return { rx, ry };
  const limits = radiusLimits(world);
  let best = null;
  for (let candX = limits.inner; candX <= limits.outerX; candX += 0.5) {
    for (let candY = limits.inner * 0.7; candY <= limits.outerY; candY += 0.5) {
      if (safePoint(world, player, angle, candX, candY)) {
        const dist = Math.abs(candX - rx) + Math.abs(candY - ry);
        if (!best || dist < best.dist) best = { rx: candX, ry: candY, dist };
      }
    }
  }
  return best ? { rx: best.rx, ry: best.ry } : null;
}

function radiusLimits(world) {
  const c = world.layout.clearing;
  const portrait = !!world.layout.portrait;
  const inner = portrait ? 18 : 28;
  const outerX = portrait ? c.rx + 10 : c.rx - 8;
  const outerY = portrait ? c.ry + 8 : c.ry - 6;
  return { inner, outerX, outerY };
}

function sideRoom(world, player, angle, rx, ry, dir) {
  const probe = angle + dir * 0.55;
  let inside = 0;
  let outside = 0;
  for (let step = 2; step <= 10; step += 2) {
    if (safePoint(world, player, probe, Math.max(8, rx - step), Math.max(8, ry - step))) inside += 1;
    if (safePoint(world, player, probe, rx + step, ry + step)) outside += 1;
  }
  return { inside, outside };
}

export function createDog(layout, reduced) {
  const portrait = !!layout.portrait;
  const dog = {
    portrait,
    reduced: !!reduced,
    x: layout.fire.x - (portrait ? 25 : 36),
    y: layout.fire.y + (portrait ? 0 : 4),
    vx: 0,
    vy: 0,
    face: "right",
    mode: reduced ? "sit" : "trot",
    phase: 0,
    wait: 0,
    runFor: 0,
    nextStop: rand(6, 15),
    angle: Math.PI,
    dir: Math.random() < 0.5 ? -1 : 1,
    rx: portrait ? 20 : 36,
    ry: portrait ? 22 : 26,
    rxTarget: portrait ? 20 : 36,
    ryTarget: portrait ? 22 : 26,
    speed: portrait ? 24 : 34,
    speedTarget: portrait ? 24 : 34,
    turnAfter: 0,
    idle: 0,
  };
  if (reduced) {
    dog.x = layout.fire.x - (portrait ? 16 : 28);
    dog.y = layout.fire.y + (portrait ? 16 : 20);
    dog.face = "right";
  }
  return dog;
}

function beginStop(dog, turn) {
  dog.wait = rand(1.5, 4);
  dog.mode = Math.random() < 0.5 ? "stand" : "sit";
  dog.vx = 0;
  dog.vy = 0;
  dog.turnAfter = turn ? 1 : 0;
  dog.speed = 0;
}

export function updateDog(dog, dt, world, player) {
  if (!dog || !world) return;
  const layout = world.layout;
  if (dog.reduced) {
    dog.x = layout.fire.x - (dog.portrait ? 16 : 28);
    dog.y = layout.fire.y + (dog.portrait ? 16 : 20);
    dog.vx = 0;
    dog.vy = 0;
    dog.mode = "sit";
    dog.face = "right";
    return;
  }

  if (dog.wait > 0) {
    dog.wait -= dt;
    dog.phase += dt * (dog.mode === "sit" ? 3 : 5);
    if (dog.wait <= 0) {
      if (dog.turnAfter || Math.random() < 0.34) dog.dir *= -1;
      dog.turnAfter = 0;
      dog.runFor = 0;
      dog.nextStop = rand(6, 15);
      dog.speedTarget = dog.portrait ? rand(22, 30) : rand(28, 42);
      dog.mode = dog.speedTarget > (dog.portrait ? 18 : 32) ? "gallop" : "trot";
    }
    return;
  }

  dog.runFor += dt;
  if (dog.runFor >= dog.nextStop) {
    beginStop(dog, false);
    return;
  }

  if (Math.random() < dt * 0.35) {
    const limits = radiusLimits(world);
    dog.rxTarget = rand(limits.inner, limits.outerX);
    dog.ryTarget = rand(limits.inner * 0.72, limits.outerY);
    dog.speedTarget = dog.portrait ? rand(14, 22) : rand(24, 40);
  }

  const look = dog.angle + dog.dir * 0.7;
  const ahead = pointAt(layout, look, dog.rx, dog.ry);
  const nearPlayer = Math.hypot(ahead.x - player.x, ahead.y - player.y) < (dog.portrait ? 16 : 20);
  if (nearPlayer) {
    const room = sideRoom(world, player, dog.angle, dog.rx, dog.ry, dog.dir);
    if (room.outside > room.inside && room.outside > 0) {
      dog.rxTarget = dog.rx + 6;
      dog.ryTarget = dog.ry + 4;
    } else if (room.inside > 0) {
      dog.rxTarget = Math.max(radiusLimits(world).inner, dog.rx - 6);
      dog.ryTarget = Math.max(radiusLimits(world).inner * 0.72, dog.ry - 4);
    } else {
      beginStop(dog, true);
      return;
    }
  }

  const limits = radiusLimits(world);
  dog.rxTarget = Math.max(limits.inner, Math.min(limits.outerX, dog.rxTarget));
  dog.ryTarget = Math.max(dog.portrait ? 20 : Math.max(limits.inner * 0.85, dog.rxTarget * 0.48), Math.min(limits.outerY, dog.ryTarget));
  const ease = Math.min(1, 2.2 * dt);
  dog.rx += (dog.rxTarget - dog.rx) * ease;
  dog.ry += (dog.ryTarget - dog.ry) * ease;
  dog.speed += (dog.speedTarget - dog.speed) * Math.min(1, 1.6 * dt);
  dog.mode = dog.speed > (dog.portrait ? 18 : 32) ? "gallop" : "trot";

  const radius = Math.max(12, (dog.rx + dog.ry) * 0.5);
  const nextAngle = dog.angle + dog.dir * (dog.speed / radius) * dt;
  let next;
  if (dog.portrait) {
    const fitted = fitRadius(world, player, nextAngle, dog.rx, dog.ry);
    if (!fitted) {
      beginStop(dog, true);
      return;
    }
    dog.rx += Math.max(-0.4, Math.min(0.4, fitted.rx - dog.rx));
    dog.ry += Math.max(-0.4, Math.min(0.4, fitted.ry - dog.ry));
    if (safePoint(world, player, nextAngle, dog.rx, dog.ry)) dog.angle = nextAngle;
    next = pointAt(layout, dog.angle, dog.rx, dog.ry);
  } else if (!safePoint(world, player, nextAngle, dog.rx, dog.ry)) {
    let resolved = false;
    for (const scale of [1.06, 0.94, 1.12, 0.88, 1.2, 1.28]) {
      const rx = Math.max(limits.inner, Math.min(limits.outerX, dog.rx * scale));
      const ry = Math.max(limits.inner * 0.85, Math.min(limits.outerY, dog.ry * scale));
      if (safePoint(world, player, nextAngle, rx, ry)) {
        dog.rx = rx;
        dog.ry = ry;
        dog.angle = nextAngle;
        resolved = true;
        break;
      }
    }
    if (!resolved) {
      beginStop(dog, true);
      return;
    }
    next = pointAt(layout, dog.angle, dog.rx, dog.ry);
  } else {
    dog.angle = nextAngle;
    next = pointAt(layout, dog.angle, dog.rx, dog.ry);
  }

  const beforeX = dog.x;
  const beforeY = dog.y;
  const maxStep = dog.portrait ? 0.8 : 1.3;
  let dx = next.x - dog.x;
  let dy = next.y - dog.y;
  const dist = Math.hypot(dx, dy);
  if (dist > maxStep) {
    dx = (dx / dist) * maxStep;
    dy = (dy / dist) * maxStep;
  }
  dog.x += dx;
  dog.y += dy;
  if (inBurn(layout, dog.x, dog.y) || !allowedGround(world, dog.x, dog.y)) {
    dog.x = beforeX;
    dog.y = beforeY;
  }
  if (overlapsFeet(dog, player)) {
    const awayX = dog.x - player.x;
    const awayY = dog.y - player.y;
    const away = Math.hypot(awayX, awayY) || 1;
    const pushX = dog.x + (awayX / away) * 0.6;
    const pushY = dog.y + (awayY / away) * 0.6;
    if (!overlapsFeet({ x: pushX, y: pushY, portrait: dog.portrait }, player) && !inBurn(layout, pushX, pushY) && allowedGround(world, pushX, pushY)) {
      dog.x = pushX;
      dog.y = pushY;
    } else {
      dog.x = beforeX;
      dog.y = beforeY;
    }
  }
  dog.vx = (dog.x - beforeX) / dt;
  dog.vy = (dog.y - beforeY) / dt;
  if (Math.abs(dog.vx) > 0.8) dog.face = dog.vx < 0 ? "left" : "right";

  const moved = Math.hypot(dog.x - beforeX, dog.y - beforeY);
  dog.idle = moved < 0.02 ? dog.idle + dt : 0;
  const stride = dog.mode === "gallop" ? 10 : 8;
  dog.phase += moved / stride;
}

function shadow(ctx, x, y) {
  ctx.fillStyle = "rgba(20, 10, 6, 0.22)";
  ctx.fillRect((x - 10) | 0, y | 0, 20, 1);
}

function blit(ctx, rows, ox, oy) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ".") continue;
      ctx.fillStyle = PALETTE[ch.charCodeAt(0) - 97];
      ctx.fillRect((ox + x) | 0, (oy + y) | 0, 1, 1);
    }
  }
}

function poseFor(dog) {
  if (dog.mode === "sit") {
    const open = Math.floor(dog.phase) % 2 === 1;
    return open ? { rows: SIT, anchor: ANCHOR.sit } : { rows: SIT_CLOSED, anchor: ANCHOR.closed };
  }
  if (dog.mode === "stand") {
    const wag = Math.sin(dog.phase * 1.4) > 0;
    return wag ? { rows: WAG, anchor: ANCHOR.wag } : { rows: STAND, anchor: ANCHOR.stand };
  }
  if (dog.mode === "gallop") {
    const frames = [
      { rows: GATHER, anchor: ANCHOR.gather, bounce: 0 },
      { rows: PUSH, anchor: ANCHOR.push, bounce: 1 },
      { rows: REACH, anchor: ANCHOR.reach, bounce: 2 },
    ];
    return frames[Math.floor(dog.phase) % 3];
  }
  if (Math.floor(dog.phase) % 2 === 0) return { rows: TROT, anchor: ANCHOR.trot, bounce: 0 };
  return { rows: STAND, anchor: ANCHOR.stand, bounce: 0 };
}

export function drawDog(ctx, dog) {
  const pose = poseFor(dog);
  const bounce = pose.bounce || 0;
  const face = dog.face === "left" ? -1 : 1;
  const x = Math.round(dog.x);
  const y = Math.round(dog.y) - bounce;
  shadow(ctx, dog.x, dog.y + 1);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face, 1);
  blit(ctx, pose.rows, -pose.anchor, -pose.rows.length);
  ctx.restore();
}
