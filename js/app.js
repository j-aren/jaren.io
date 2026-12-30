import { loadContent, isHttpUrl, isLocalPath } from "./content.js";
import { createSound } from "./sound.js";
import { canStand, createWorld, drawFrame, findPath, nearestOpen } from "./world.js";
import { createDog, updateDog } from "./dog.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
if (!ctx) document.documentElement.classList.add("no-canvas");
const promptEl = document.getElementById("prompt");
const dialog = document.getElementById("dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");
const dialogClose = document.getElementById("dialog-close");
const hintEl = document.querySelector(".hint");
const soundToggle = document.getElementById("sound-toggle");
const sound = createSound();

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = window.matchMedia("(pointer: coarse)").matches;
const keys = new Set();
const state = {
  time: 0,
  reduced,
  poke: 0,
  path: [],
  pending: null,
  burnLock: false,
  seated: false,
  player: { x: 0, y: 0, vx: 0, vy: 0, face: "down", frame: 0, moving: false, hop: 0, burn: 0, smoke: 0 },
};

let world = null;
let content = null;
let lastFocus = null;
let running = true;
let last = performance.now();
let frames = 0;
let fpsStamp = performance.now();
let pixel = 2;
window.jarenCampfire = { fps: 0, player: state.player, world: null, pixel: 2, sound };

function choosePixel() {
  const cssW = window.innerWidth;
  const cssH = window.innerHeight;
  const dpr = window.devicePixelRatio || 1;
  let cssScale = 2;
  for (let scale = 6; scale >= 2; scale--) {
    if (cssW / scale >= 168 && cssH / scale >= 228) {
      cssScale = scale;
      break;
    }
  }
  if (cssW / cssScale < 168) cssScale = 1;
  return Math.max(1, Math.round(cssScale * dpr));
}

function resize() {
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  pixel = choosePixel();
  const worldW = Math.max(168, Math.ceil((window.innerWidth * dpr) / pixel));
  const worldH = Math.max(200, Math.ceil((window.innerHeight * dpr) / pixel));
  const prev = world;
  world = createWorld(worldW, worldH);
  canvas.width = world.w;
  canvas.height = world.h;
  canvas.style.width = (world.w * pixel) / dpr + "px";
  canvas.style.height = (world.h * pixel) / dpr + "px";
  ctx.imageSmoothingEnabled = false;

  const player = state.player;
  if (!player.x || !prev) {
    player.x = world.layout.spawn.x;
    player.y = world.layout.spawn.y;
  } else if (state.seated) {
    player.x = world.layout.seat.x;
    player.y = world.layout.seat.y;
  } else if (!canStand(world, player.x, player.y)) {
    const open = nearestOpen(world, player.x, player.y);
    player.x = open.x;
    player.y = open.y;
  }
  state.path = [];
  state.dog = createDog(world.layout, reduced);
  window.jarenCampfire.world = world;
  window.jarenCampfire.pixel = pixel;
}

function landmarks() {
  const F = world.layout.fronts;
  return [
    { id: "projects", x: F.projects.x, y: F.projects.y, label: "Open" },
    { id: "interests", x: F.interests.x, y: F.interests.y, label: "Open" },
    { id: "intro", x: F.intro.x, y: F.intro.y, label: "Open" },
    { id: "fire", x: F.fire.x, y: F.fire.y, label: "Poke" },
  ];
}

function nearestLandmark() {
  let best = null;
  let bestD = 30;
  for (const mark of landmarks()) {
    const d = Math.hypot(state.player.x - mark.x, state.player.y - mark.y);
    if (d < bestD) {
      bestD = d;
      best = mark;
    }
  }
  return best;
}

function setPrompt(mark) {
  if (!mark) {
    promptEl.hidden = true;
    return;
  }
  promptEl.hidden = false;
  promptEl.textContent = mark.label;
}

function screenToWorld(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * world.w,
    y: ((clientY - rect.top) / rect.height) * world.h,
  };
}

function hitBuilding(point) {
  const L = world.layout;
  const dock = L.dock;
  if (point.x >= dock.x && point.x <= dock.x + dock.w && point.y >= dock.y && point.y <= dock.y + dock.h + 2) return null;
  const boxes = [
    { id: "projects", x: L.lighthouse.x - 8, y: L.lighthouse.base - 110, w: 48, h: 122 },
    { id: "interests", x: L.house.x - 6, y: L.house.base - 60, w: 50, h: 72 },
    { id: "intro", x: L.boat.x - 2, y: L.boat.y - L.boat.mast, w: L.boat.w + 4, h: L.boat.h + L.boat.mast + 2 },
  ];
  for (const box of boxes) {
    if (point.x >= box.x && point.x <= box.x + box.w && point.y >= box.y && point.y <= box.y + box.h) {
      return box.id;
    }
  }
  return null;
}

function walkTo(x, y, pending, avoidFire = true) {
  const goal = canStand(world, x, y) ? { x, y } : nearestOpen(world, x, y);
  state.path = findPath(world, state.player.x, state.player.y, goal.x, goal.y, avoidFire);
  state.walkGoal = goal;
  state.avoidFire = avoidFire;
  state.stall = 0;
  state.pending = pending || null;
}

function atBoard() {
  const board = world.layout.board;
  return Math.hypot(state.player.x - board.x, state.player.y - board.y) < 8;
}

function hopBoat(toSeat) {
  const from = toSeat ? world.layout.board : world.layout.seat;
  const to = toSeat ? world.layout.seat : world.layout.board;
  state.path = [];
  state.player.vx = 0;
  state.player.vy = 0;
  if (reduced) {
    state.player.x = to.x;
    state.player.y = to.y;
    state.player.hop = 0;
    state.seated = toSeat;
    state.hopping = null;
    if (toSeat && state.pending === "intro") {
      state.pending = null;
      openPanel("intro", true);
    }
    return;
  }
  state.hopping = { t: 0, dur: 0.3, boat: true, seat: toSeat, x0: from.x, y0: from.y, x1: to.x, y1: to.y };
  state.player.x = from.x;
  state.player.y = from.y;
}

function requestBoard() {
  if (state.seated) {
    openPanel("intro", true);
    return;
  }
  if (atBoard()) {
    state.pending = "intro";
    hopBoat(true);
    return;
  }
  walkTo(world.layout.board.x, world.layout.board.y, "intro");
}

function arrivePending() {
  if (!state.pending) return;
  const mark = landmarks().find((item) => item.id === state.pending);
  if (!mark) {
    state.pending = null;
    return;
  }
  if (state.pending === "intro") {
    if (state.seated) {
      state.pending = null;
      openPanel("intro", true);
    } else if (atBoard() && !state.hopping) {
      hopBoat(true);
    }
    return;
  }
  if (Math.hypot(state.player.x - mark.x, state.player.y - mark.y) < 16) {
    const id = state.pending;
    state.pending = null;
    state.path = [];
    if (id === "fire") pokeFire();
    else openPanel(id, true);
  }
}

function openPanel(id, push) {
  if (!content) return;
  lastFocus = document.activeElement;
  dialog.hidden = false;
  dialog.classList.toggle("interests", id === "interests");
  dialogTitle.textContent = id === "projects" ? "Projects" : id === "interests" ? "Interests" : content.site.owner || "Javi";
  dialogBody.replaceChildren();
  if (id === "intro") {
    dialogBody.append(introParagraphs(content.site.intro || ""));
  } else if (id === "projects") {
    dialogBody.append(projectList(content.projects.projects || []));
  } else if (id === "interests") {
    dialogBody.append(interestMenu(content.interests.interests || []));
  }
  if (id === "interests") {
    const first = dialogBody.querySelector("button");
    if (first) first.focus();
    else dialogClose.focus();
  } else dialogClose.focus();
  if (push) history.pushState({ panel: id }, "", "#" + id);
  requestAnimationFrame(() => {
    dialog.classList.toggle("scrolls", dialogBody.scrollHeight > dialogBody.clientHeight + 2);
  });
}

function closePanel(fromPop) {
  if (dialog.hidden) return;
  dialog.hidden = true;
  if (!fromPop && location.hash) history.pushState({}, "", location.pathname + location.search);
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function projectList(projects) {
  const list = document.createElement("ul");
  for (const project of projects) {
    const item = document.createElement("li");
    const title = document.createElement("p");
    title.className = "entry-title";
    if (isHttpUrl(project.link)) {
      const a = document.createElement("a");
      a.href = project.link;
      a.textContent = project.name;
      title.append(a);
    } else title.textContent = project.name;
    const status = document.createElement("p");
    status.className = "muted";
    status.textContent = project.status;
    const desc = document.createElement("p");
    desc.textContent = project.description;
    item.append(title, status, desc);
    if (isLocalPath(project.image)) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = "";
      item.append(img);
    }
    list.append(item);
  }
  return list;
}

function interestList(interests) {
  const list = document.createElement("ul");
  for (const interest of interests) {
    const item = document.createElement("li");
    const title = document.createElement("p");
    title.className = "entry-title";
    title.textContent = interest.name;
    item.append(title);
    list.append(item);
  }
  return list;
}

let menuIndex = 0;

function interestMenu(interests) {
  menuIndex = 0;
  const list = document.createElement("ul");
  list.className = "interest-menu";
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", "Interests");
  interests.forEach((interest, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = interest.name;
    button.setAttribute("role", "option");
    button.addEventListener("mouseenter", () => setMenuIndex(index, dialogBody, true));
    button.addEventListener("click", () => setMenuIndex(index, dialogBody, true));
    item.append(button);
    list.append(item);
  });
  setMenuIndex(0, list);
  return list;
}

function setMenuIndex(index, root = dialogBody, announce = false) {
  const buttons = [...root.querySelectorAll(".interest-menu button")];
  if (!buttons.length) return;
  const next = (index + buttons.length) % buttons.length;
  if (announce && next !== menuIndex) sound.menu();
  menuIndex = next;
  buttons.forEach((button, i) => {
    const on = i === menuIndex;
    button.classList.toggle("is-active", on);
    button.setAttribute("aria-selected", on ? "true" : "false");
  });
}

function menuColumns() {
  return window.innerWidth >= 900 ? 7 : 1;
}

function moveMenu(delta) {
  setMenuIndex(menuIndex + delta, dialogBody, true);
  const buttons = [...dialogBody.querySelectorAll(".interest-menu button")];
  if (buttons[menuIndex]) buttons[menuIndex].focus();
}

function introParagraphs(text) {
  const wrap = document.createElement("div");
  for (const part of text.split(/\n\s*\n/)) {
    const p = document.createElement("p");
    p.textContent = part.trim();
    wrap.append(p);
  }
  return wrap;
}

function fillPage() {
  document.getElementById("intro-owner").textContent = content.site.owner || "Javi";
  const intro = document.getElementById("intro-text");
  intro.replaceWith(introParagraphs(content.site.intro || ""));
  const projects = document.getElementById("project-list");
  projects.replaceChildren(projectList(content.projects.projects || []));
  const interests = document.getElementById("interest-list");
  interests.replaceChildren(interestList(content.interests.interests || []));
  const social = document.getElementById("social");
  social.replaceChildren();
  for (const link of content.site.links || []) {
    if (!link || !isHttpUrl(link.url)) continue;
    const a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.label;
    social.append(a);
  }
}

function showLoadError(message) {
  const el = document.getElementById("load-error");
  el.hidden = false;
  el.textContent = message;
}

function tick(now) {
  if (!running || !world || !ctx) return;
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!document.hidden) {
    state.time += dt;
    state.dt = dt;
    if (state.poke > 0) state.poke -= dt;
    if (state.player.burn > 0) state.player.burn = Math.max(0, state.player.burn - dt);
    if (state.player.smoke > 0) state.player.smoke = Math.max(0, state.player.smoke - dt);
    step(dt);
    touchFire();
    arrivePending();
    updateDog(state.dog, dt, world.layout, state.player);
    if (ctx) drawFrame(ctx, world, state);
    setPrompt(nearestLandmark());
    syncSound();
    frames += 1;
    if (now - fpsStamp >= 1000) {
      window.jarenCampfire.fps = frames;
      frames = 0;
      fpsStamp = now;
    }
  }
  requestAnimationFrame(tick);
}

function clearWalk(player, target) {
  const dist = Math.hypot(target.x - player.x, target.y - player.y);
  const steps = Math.max(1, Math.ceil(dist / 2));
  const box = world.solids[2];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = player.x + (target.x - player.x) * t;
    const y = player.y + (target.y - player.y) * t;
    if (!canStand(world, x, y)) return false;
    if (x > box.x - 10 && x < box.x + box.w + 10 && y > box.y - 4 && y < box.y + box.h + 10) return false;
  }
  return true;
}

function slideTo(nx, ny) {
  const player = state.player;
  if (canStand(world, nx, ny)) {
    player.x = nx;
    player.y = ny;
    return;
  }
  if (nx !== player.x && canStand(world, nx, player.y)) {
    player.x = nx;
    player.vy *= 0.35;
    return;
  }
  if (ny !== player.y && canStand(world, player.x, ny)) {
    player.y = ny;
    player.vx *= 0.35;
    return;
  }
  const sx = nx - player.x;
  const sy = ny - player.y;
  for (const part of [0.5, 0.25]) {
    if (sx !== 0 && canStand(world, player.x + sx * part, player.y)) {
      player.x += sx * part;
      return;
    }
    if (sy !== 0 && canStand(world, player.x, player.y + sy * part)) {
      player.y += sy * part;
      return;
    }
  }
  const reach = Math.max(1, Math.hypot(sx, sy));
  for (let dist = reach; dist >= 0.4; dist -= 0.4) {
    for (const side of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
      const px = player.x + (sx / reach) * dist + (-sy / reach) * side;
      const py = player.y + (sy / reach) * dist + (sx / reach) * side;
      if (canStand(world, px, py)) {
        player.x = px;
        player.y = py;
        return;
      }
    }
  }
  for (let radius = 1; radius <= 8; radius++) {
    for (let oy = -radius; oy <= radius; oy++) {
      for (let ox = -radius; ox <= radius; ox++) {
        if (ox === 0 && oy === 0) continue;
        const px = player.x + ox;
        const py = player.y + oy;
        if (!canStand(world, px, py)) continue;
        if (ox * sx + oy * sy <= 0) continue;
        player.x = px;
        player.y = py;
        return;
      }
    }
  }
  player.vx *= 0.2;
  player.vy *= 0.2;
}

function touchingFire() {
  const box = world.solids[2];
  const player = state.player;
  return player.x > box.x - 8 && player.x < box.x + box.w + 8 && player.y > box.y - 2 && player.y < box.y + box.h + 8;
}

function landAwayFromFire() {
  const fire = world.layout.fire;
  const player = state.player;
  let dx = player.x - fire.x;
  let dy = player.y - fire.y;
  const len = Math.hypot(dx, dy) || 1;
  dx /= len;
  dy /= len;
  for (let dist = 28; dist <= 42; dist += 2) {
    const x = fire.x + dx * dist;
    const y = fire.y + dy * dist;
    if (canStand(world, x, y)) return { x, y };
  }
  return nearestOpen(world, player.x + dx * 18, player.y + dy * 18);
}

function touchFire() {
  const player = state.player;
  if (!touchingFire()) {
    if (!keys.size) state.burnLock = false;
    return;
  }
  if (state.burnLock || state.hopping) return;
  state.burnLock = true;
  state.path = [];
  const resumePending = state.pending;
  state.pending = null;
  sound.burn();
  player.burn = reduced ? 0.7 : 0.45;
  player.smoke = reduced ? 0.5 : 0.9;
  player.vx = 0;
  player.vy = 0;
  if (reduced) return;
  const land = landAwayFromFire();
  state.hopping = { t: 0, x0: player.x, y0: player.y, x1: land.x, y1: land.y, resume: state.walkGoal || null, pending: resumePending };
}

function step(dt) {
  const player = state.player;
  if (state.hopping) {
    const hop = state.hopping;
    hop.t += dt;
    const u = Math.min(1, hop.t / (hop.dur || 0.28));
    player.x = hop.x0 + (hop.x1 - hop.x0) * u;
    player.y = hop.y0 + (hop.y1 - hop.y0) * u;
    player.hop = Math.sin(u * Math.PI) * 7;
    player.moving = true;
    player.face = hop.x1 < hop.x0 ? "left" : "right";
    if (u >= 1) {
      player.x = hop.x1;
      player.y = hop.y1;
      player.hop = 0;
      player.moving = false;
      state.hopping = null;
      if (hop.boat) {
        state.seated = !!hop.seat;
        if (state.seated && state.pending === "intro") {
          state.pending = null;
          openPanel("intro", true);
        } else if (!state.seated && state.afterHop) {
          const next = state.afterHop;
          state.afterHop = null;
          walkTo(next.x, next.y, next.pending || null);
        }
        return;
      }
      if (!canStand(world, player.x, player.y)) {
        const open = nearestOpen(world, player.x, player.y);
        player.x = open.x;
        player.y = open.y;
      }
      if (hop.resume) walkTo(hop.resume.x, hop.resume.y, hop.pending || null, state.avoidFire !== false);
    }
    return;
  }
  if (!dialog.hidden) return;
  if (state.seated) {
    if (keys.size) hopBoat(false);
    return;
  }
  let ax = 0;
  let ay = 0;
  if (keys.has("arrowleft") || keys.has("a")) ax -= 1;
  if (keys.has("arrowright") || keys.has("d")) ax += 1;
  if (keys.has("arrowup") || keys.has("w")) ay -= 1;
  if (keys.has("arrowdown") || keys.has("s")) ay += 1;

  let wishX = 0;
  let wishY = 0;
  if (ax || ay) {
    state.path = [];
    state.pending = null;
    if (ay > 0 && atBoard()) {
      hopBoat(true);
      return;
    }
    const len = Math.hypot(ax, ay);
    wishX = (ax / len) * 62;
    wishY = (ay / len) * 62;
    const clearing = world.layout.clearing;
    const dock = world.layout.dock;
    const onDock = player.x >= dock.x && player.x <= dock.x + dock.w && player.y >= dock.y && player.y <= dock.y + dock.h;
    if (ax < 0 && ay === 0 && !onDock && player.x < clearing.x && player.y > clearing.y && player.y < dock.y + dock.h) {
      const tx = dock.x + dock.w - 2;
      const ty = dock.y + 4;
      const dx = tx - player.x;
      const dy = ty - player.y;
      const dist = Math.hypot(dx, dy) || 1;
      wishX = (dx / dist) * 62;
      wishY = (dy / dist) * 62;
    }
  } else if (state.path.length) {
    while (state.path.length > 1 && clearWalk(player, state.path[1])) state.path.shift();
    const target = state.path[0];
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 3.2) state.path.shift();
    else {
      wishX = (dx / dist) * 62;
      wishY = (dy / dist) * 62;
    }
  }

  const blend = Math.min(1, 10 * dt);
  player.vx += (wishX - player.vx) * blend;
  player.vy += (wishY - player.vy) * blend;
  const max = 62;
  const speed = Math.hypot(player.vx, player.vy);
  if (speed > max) {
    player.vx = (player.vx / speed) * max;
    player.vy = (player.vy / speed) * max;
  }

  const beforeX = player.x;
  const beforeY = player.y;
  slideTo(player.x + player.vx * dt, player.y + player.vy * dt);
  if (state.path.length) {
    const moved = Math.hypot(player.x - beforeX, player.y - beforeY);
    state.stall = moved < 0.15 ? (state.stall || 0) + dt : 0;
    if (state.stall > 0.2) {
      const goal = state.walkGoal || state.path[state.path.length - 1];
      if (state.path.length > 1) state.path.shift();
      else state.path = findPath(world, player.x, player.y, goal.x, goal.y, state.avoidFire !== false);
      state.stall = 0;
    }
  }

  player.moving = Math.hypot(player.vx, player.vy) > 4;
  if (player.moving) {
    player.frame = (player.frame + dt * 10) % 4;
    player.face = Math.abs(player.vx) > Math.abs(player.vy)
      ? (player.vx < 0 ? "left" : "right")
      : (player.vy < 0 ? "up" : "down");
  }
}

canvas.addEventListener("pointerdown", (event) => {
  if (!world) return;
  canvas.focus();
  const point = screenToWorld(event.clientX, event.clientY);
  const fire = world.layout.fire;
  if (Math.hypot(point.x - fire.x, point.y - fire.y) < 16) {
    pokeFire();
    walkTo(fire.x, fire.y + 2, null, false);
    return;
  }
  if (state.seated) {
    state.afterHop = { x: point.x, y: point.y };
    hopBoat(false);
    return;
  }
  const building = hitBuilding(point);
  if (building === "intro") {
    requestBoard();
    return;
  }
  if (building) {
    const front = world.layout.fronts[building];
    walkTo(front.x, front.y, building);
    return;
  }
  walkTo(point.x, point.y, null);
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", " "].includes(key)) {
    if (event.target === canvas || event.target === document.body) event.preventDefault();
  }
  if (key === "escape") closePanel(false);
  if (!dialog.hidden && dialog.classList.contains("interests")) {
    if (key === "arrowup" || key === "w") {
      event.preventDefault();
      moveMenu(-1);
      return;
    }
    if (key === "arrowdown" || key === "s") {
      event.preventDefault();
      moveMenu(1);
      return;
    }
    if (key === "arrowright" || key === "d") {
      event.preventDefault();
      moveMenu(menuColumns());
      return;
    }
    if (key === "arrowleft" || key === "a") {
      event.preventDefault();
      moveMenu(-menuColumns());
      return;
    }
  }
  if ((key === "e" || key === "enter" || key === " ") && dialog.hidden) {
    const mark = world ? nearestLandmark() : null;
    if (mark) {
      event.preventDefault();
      if (mark.id === "fire") pokeFire();
      else if (mark.id === "intro") requestBoard();
      else openPanel(mark.id, true);
    }
  }
  keys.add(key);
});
window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));

dialogClose.addEventListener("click", () => closePanel(false));
dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const focusable = [...dialog.querySelectorAll("a, button")];
  if (!focusable.length) return;
  const first = focusable[0];
  const lastEl = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    lastEl.focus();
  } else if (!event.shiftKey && document.activeElement === lastEl) {
    event.preventDefault();
    first.focus();
  }
});

for (const link of document.querySelectorAll("[data-panel]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (link.dataset.panel === "intro") requestBoard();
    else openPanel(link.dataset.panel, true);
  });
}

window.addEventListener("popstate", () => {
  const id = location.hash.slice(1);
  if (id === "projects" || id === "interests" || id === "intro") openPanel(id, false);
  else closePanel(true);
});

window.addEventListener("resize", () => {
  resize();
  setHint();
});
document.addEventListener("visibilitychange", () => {
  last = performance.now();
  sound.setHidden(document.hidden);
});

function pokeFire() {
  state.poke = 0.8;
  sound.poke();
}

function onBoat() {
  if (!world) return false;
  const boat = world.layout.boat;
  const player = state.player;
  return !!state.seated;
}

function syncSound() {
  if (!world) return;
  sound.update(state.player, world.layout, state.player.moving, onBoat());
}

function paintSoundButton() {
  if (!soundToggle) return;
  soundToggle.setAttribute("aria-pressed", sound.enabled ? "true" : "false");
  soundToggle.setAttribute("aria-label", sound.enabled ? "Sound on" : "Sound off");
  soundToggle.classList.toggle("is-off", !sound.enabled);
}

function unlockSound() {
  sound.unlock();
}

window.addEventListener("pointerdown", unlockSound);
window.addEventListener("keydown", unlockSound);
if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    sound.setEnabled(!sound.enabled);
    paintSoundButton();
  });
}
paintSoundButton();

function setHint() {
  if (!hintEl) return;
  const touch = coarse || window.innerWidth <= 720;
  hintEl.textContent = touch ? "Tap to walk" : "WASD / arrows · click to walk";
}

async function boot() {
  document.documentElement.classList.add("js");
  setHint();
  if (ctx) resize();
  else document.documentElement.classList.add("no-canvas");
  try {
    content = await loadContent();
    fillPage();
  } catch {
    showLoadError("Content could not be loaded.");
  }
  const id = location.hash.slice(1);
  if (id === "projects" || id === "interests" || id === "intro") openPanel(id, false);
  if (ctx) requestAnimationFrame(tick);
}

boot();
