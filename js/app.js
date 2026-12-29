import { loadContent, isHttpUrl, isLocalPath } from "./content.js";
import { blocked, createWorld, drawFrame, findPath } from "./world.js";

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
if (!ctx) document.documentElement.classList.add("no-canvas");
const promptEl = document.getElementById("prompt");
const dialog = document.getElementById("dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");
const dialogClose = document.getElementById("dialog-close");

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const keys = new Set();
const state = {
  time: 0,
  reduced,
  poke: 0,
  path: [],
  player: { x: 0, y: 0, vx: 0, vy: 0, face: "down", frame: 0, moving: false },
};

let world = null;
let content = null;
let lastFocus = null;
let running = true;
let last = performance.now();
let frames = 0;
let fpsStamp = performance.now();
window.jarenCampfire = { fps: 0, player: state.player };

function portrait() {
  return window.innerHeight > window.innerWidth * 1.05;
}

function resize() {
  world = createWorld(portrait());
  canvas.width = world.w;
  canvas.height = world.h;
  const scale = Math.max(1, Math.floor(Math.min(window.innerWidth / world.w, window.innerHeight / world.h)));
  canvas.style.width = world.w * scale + "px";
  canvas.style.height = world.h * scale + "px";
  if (!state.player.x) {
    state.player.x = world.layout.spawn.x;
    state.player.y = world.layout.spawn.y;
  } else if (blocked(world, state.player.x, state.player.y)) {
    state.player.x = world.layout.spawn.x;
    state.player.y = world.layout.spawn.y;
  }
  if (ctx) ctx.imageSmoothingEnabled = false;
}

function landmarks() {
  const L = world.layout;
  return [
    { id: "projects", x: L.tower.x + 15, y: L.tower.base - 4, label: "Open" },
    { id: "interests", x: L.shop.x + 34, y: L.shop.base - 2, label: "Open" },
    { id: "intro", x: L.board.x + 11, y: L.board.base - 2, label: "Read" },
    { id: "fire", x: L.fire.x, y: L.fire.y + 12, label: "Poke" },
  ];
}

function nearestLandmark() {
  let best = null;
  let bestD = 28;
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

function walkTo(x, y) {
  state.path = findPath(world, state.player.x, state.player.y, x, y);
}

function openPanel(id, push) {
  if (!content) return;
  lastFocus = document.activeElement;
  dialog.hidden = false;
  dialogTitle.textContent = id === "projects" ? "Projects" : id === "interests" ? "Interests" : content.site.owner || "Javi";
  dialogBody.replaceChildren();
  if (id === "intro") {
    const p = document.createElement("p");
    p.textContent = content.site.intro || "";
    dialogBody.append(p);
  } else if (id === "projects") {
    dialogBody.append(projectList(content.projects.projects || []));
  } else if (id === "interests") {
    dialogBody.append(interestList(content.interests.interests || []));
  }
  dialogClose.focus();
  if (push) history.pushState({ panel: id }, "", "#" + id);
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
    if (interest.note) {
      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = interest.note;
      item.append(note);
    }
    list.append(item);
  }
  return list;
}

function fillPage() {
  document.getElementById("owner").textContent = content.site.owner || "Javi";
  document.getElementById("intro-text").textContent = content.site.intro || "";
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
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!document.hidden) {
    state.time += dt;
    if (state.poke > 0) state.poke -= dt;
    step(dt);
    if (ctx) drawFrame(ctx, world, state);
    setPrompt(nearestLandmark());
    frames += 1;
    if (now - fpsStamp >= 1000) {
      window.jarenCampfire.fps = frames;
      frames = 0;
      fpsStamp = now;
    }
  }
  requestAnimationFrame(tick);
}

function step(dt) {
  const player = state.player;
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
    const len = Math.hypot(ax, ay);
    wishX = (ax / len) * 58;
    wishY = (ay / len) * 58;
  } else if (state.path.length) {
    const target = state.path[0];
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 2) state.path.shift();
    else {
      wishX = (dx / dist) * 58;
      wishY = (dy / dist) * 58;
    }
  }

  const blend = Math.min(1, 8 * dt);
  player.vx += (wishX - player.vx) * blend;
  player.vy += (wishY - player.vy) * blend;
  const max = 58;
  const speed = Math.hypot(player.vx, player.vy);
  if (speed > max) {
    player.vx = (player.vx / speed) * max;
    player.vy = (player.vy / speed) * max;
  }

  const nx = player.x + player.vx * dt;
  const ny = player.y + player.vy * dt;
  if (!blocked(world, nx, player.y)) player.x = nx;
  else player.vx = 0;
  if (!blocked(world, player.x, ny)) player.y = ny;
  else player.vy = 0;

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
  const point = screenToWorld(event.clientX, event.clientY);
  const fire = world.layout.fire;
  if (Math.hypot(point.x - fire.x, point.y - fire.y) < 14) {
    state.poke = 0.8;
    return;
  }
  walkTo(point.x, point.y);
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", " "].includes(key)) {
    if (event.target === canvas || event.target === document.body) event.preventDefault();
  }
  if (key === "escape") closePanel(false);
  if ((key === "e" || key === "enter" || key === " ") && dialog.hidden) {
    const mark = world ? nearestLandmark() : null;
    if (mark) {
      event.preventDefault();
      if (mark.id === "fire") state.poke = 0.8;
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
    openPanel(link.dataset.panel, true);
  });
}

window.addEventListener("popstate", () => {
  const id = location.hash.slice(1);
  if (id === "projects" || id === "interests" || id === "intro") openPanel(id, false);
  else closePanel(true);
});

window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => {
  last = performance.now();
});

async function boot() {
  document.documentElement.classList.add("js");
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
