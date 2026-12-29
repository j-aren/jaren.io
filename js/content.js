const FILES = {
  site: "content/site.json",
  projects: "content/projects.json",
  interests: "content/interests.json",
};

export async function loadContent() {
  const [site, projects, interests] = await Promise.all([
    readJson(FILES.site),
    readJson(FILES.projects),
    readJson(FILES.interests),
  ]);
  return { site, projects, interests };
}

async function readJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(path);
  return response.json();
}

export function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isLocalPath(value) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    !value.includes("://") &&
    !value.startsWith("//") &&
    !value.startsWith("/")
  );
}
