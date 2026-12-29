const FILES = {
  site: "content/site.json",
  projects: "content/projects.json",
  interests: "content/interests.json",
};

const THEME_COLORS = {
  light: "#f3eee4",
  dark: "#1c1814",
};

function readStoredTheme() {
  try {
    const stored = localStorage.getItem("theme");
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function activeTheme() {
  return document.documentElement.getAttribute("data-theme") || systemTheme();
}

function syncThemeChrome(theme) {
  document.documentElement.style.colorScheme = theme;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute("content", THEME_COLORS[theme]);
  }
  const iconHref = theme === "dark" ? "favicon-dark.svg" : "favicon.svg";
  for (const icon of document.querySelectorAll('link[rel="icon"]')) {
    icon.setAttribute("href", iconHref);
    icon.removeAttribute("media");
  }
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    const dark = theme === "dark";
    toggle.setAttribute(
      "aria-label",
      dark ? "Switch to light theme" : "Switch to dark theme"
    );
    toggle.textContent = dark ? "Light" : "Dark";
  }
}

function themedImage(path) {
  if (
    path === "assets/placeholders/project.svg" &&
    activeTheme() === "dark"
  ) {
    return "assets/placeholders/project-dark.svg";
  }
  return path;
}

function syncProjectImages() {
  for (const image of document.querySelectorAll("#project-list img[data-image]")) {
    image.src = themedImage(image.getAttribute("data-image"));
  }
}

function applyTheme(theme, persist) {
  document.documentElement.setAttribute("data-theme", theme);
  syncThemeChrome(theme);
  syncProjectImages();
  if (!persist) return;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}

function setupThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  syncThemeChrome(activeTheme());
  toggle.addEventListener("click", () => {
    applyTheme(activeTheme() === "dark" ? "light" : "dark", true);
  });
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      if (!readStoredTheme()) applyTheme(systemTheme(), false);
    });
}

setupThemeToggle();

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
  if (!response.ok) {
    throw new Error("bad status");
  }
  return response.json();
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
    if (!link || typeof link.label !== "string" || !isHttpUrl(link.url)) {
      continue;
    }
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.textContent = link.label;
    social.append(anchor);
  }
}

function renderProjects(data) {
  if (!data || !Array.isArray(data.projects)) {
    throw new Error("invalid projects");
  }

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
    article.className = "project";

    const copy = document.createElement("div");
    copy.className = "project-copy";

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
      const image = document.createElement("img");
      image.setAttribute("data-image", project.image);
      image.src = themedImage(project.image);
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
  if (!data || !Array.isArray(data.interests)) {
    throw new Error("invalid interests");
  }

  const list = document.getElementById("interest-list");
  list.replaceChildren();

  for (const interest of data.interests) {
    if (!interest || typeof interest.name !== "string") {
      throw new Error("invalid interest");
    }

    const item = document.createElement("li");
    item.className = "interest";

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
  } catch {
    showError(errorId, message);
  }
}

loadSection(
  FILES.site,
  renderSite,
  "site-error",
  "The intro and links could not be loaded."
).then(() => {
  const siteError = document.getElementById("site-error");
  if (!siteError.hidden) {
    showError("links-error", "Links could not be loaded.");
  }
});
loadSection(
  FILES.projects,
  renderProjects,
  "projects-error",
  "Projects could not be loaded."
);
loadSection(
  FILES.interests,
  renderInterests,
  "interests-error",
  "Interests could not be loaded."
);
