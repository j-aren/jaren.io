const FILES = {
  site: "content/site.json",
  projects: "content/projects.json",
  interests: "content/interests.json",
};

function showError(id, message) {
  const el = document.getElementById(id);
  el.hidden = false;
  el.textContent = message;
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isLocalPath(value) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    !value.includes("://") &&
    !value.startsWith("//") &&
    !value.startsWith("/")
  );
}

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error("bad status");
  return response.json();
}

function pixelButton(label) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 88 31");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<rect width="88" height="31" fill="#0b0908"/>' +
    '<rect x="1.5" y="1.5" width="85" height="28" fill="none" stroke="#cfc6b8" stroke-width="1"/>' +
    '<circle cx="12" cy="15.5" r="5" fill="#050403" stroke="#c4513a" stroke-width="1"/>' +
    '<text x="24" y="20" fill="#efe6d8" font-family="monospace" font-size="11">' +
    label +
    "</text>";
  return svg;
}

function renderSite(data) {
  if (!data || typeof data.intro !== "string" || !Array.isArray(data.links)) {
    throw new Error("invalid site");
  }

  if (typeof data.name === "string" && data.name) {
    document.title = data.name;
    document.getElementById("home-heading").textContent = data.name;
    document.querySelector(".mark").textContent = data.name;
  }

  if (typeof data.owner === "string" && data.owner) {
    document.getElementById("owner").textContent = data.owner;
    document.getElementById("footer-owner").textContent = data.owner;
  }

  document.getElementById("intro").textContent = data.intro;

  const social = document.getElementById("social");
  social.replaceChildren();
  for (const link of data.links) {
    if (!link || typeof link.label !== "string" || !isHttpUrl(link.url)) continue;
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.className = "pixel-link";
    anchor.setAttribute("aria-label", link.label);
    anchor.append(pixelButton(link.label.replace(/[<>&]/g, "")));
    social.append(anchor);
  }
}

function renderProjects(data) {
  if (!data || !Array.isArray(data.projects)) throw new Error("invalid projects");
  const list = document.getElementById("project-list");
  list.replaceChildren();

  for (const project of data.projects) {
    if (
      !project ||
      typeof project.name !== "string" ||
      typeof project.description !== "string" ||
      typeof project.status !== "string"
    ) {
      throw new Error("invalid project");
    }

    const article = document.createElement("article");
    article.className = "project emerge";

    const copy = document.createElement("div");
    const heading = document.createElement("h3");
    if (isHttpUrl(project.link)) {
      const anchor = document.createElement("a");
      anchor.href = project.link;
      anchor.textContent = project.name;
      heading.append(anchor);
    } else {
      heading.textContent = project.name;
    }

    const status = document.createElement("p");
    status.className = "status";
    status.textContent = project.status;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = project.description;

    copy.append(heading, status, description);
    article.append(copy);

    if (isLocalPath(project.image)) {
      article.classList.add("has-image");
      const figure = document.createElement("figure");
      figure.style.margin = "0";
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = "";
      image.addEventListener("error", () => {
        figure.remove();
        article.classList.remove("has-image");
      });
      figure.append(image);
      article.append(figure);
    }

    list.append(article);
  }
}

function renderInterests(data) {
  if (!data || !Array.isArray(data.interests)) throw new Error("invalid interests");
  const list = document.getElementById("interest-list");
  list.replaceChildren();

  for (const interest of data.interests) {
    if (!interest || typeof interest.name !== "string") throw new Error("invalid interest");
    const item = document.createElement("li");
    item.className = "interest emerge";
    const name = document.createElement("p");
    name.className = "interest-name";
    name.textContent = interest.name;
    item.append(name);
    if (typeof interest.note === "string" && interest.note) {
      const note = document.createElement("p");
      note.className = "interest-note";
      note.textContent = interest.note;
      item.append(note);
    }
    list.append(item);
  }
}

async function loadSection(path, render, errorId, message) {
  try {
    render(await loadJson(path));
    observeEmerges();
  } catch {
    showError(errorId, message);
  }
}

function observeEmerges() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".emerge");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 }
  );
  items.forEach((item) => observer.observe(item));
}

function finishIntro() {
  document.documentElement.classList.add("intro-done");
}

window.addEventListener("scroll", finishIntro, { once: true, passive: true });
window.setTimeout(finishIntro, 1800);

loadSection(FILES.site, renderSite, "site-error", "The intro and links could not be loaded.").then(() => {
  const siteError = document.getElementById("site-error");
  if (!siteError.hidden) showError("links-error", "Links could not be loaded.");
});
loadSection(FILES.projects, renderProjects, "projects-error", "Projects could not be loaded.");
loadSection(FILES.interests, renderInterests, "interests-error", "Interests could not be loaded.");
