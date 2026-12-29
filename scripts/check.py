#!/usr/bin/env python3
"""Check jaren.io for broken local links, missing images, bad content, and placeholders."""

from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
PLACEHOLDER = "[Placeholder]"
class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.refs: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        if attr.get("id"):
            self.ids.add(attr["id"])
        for key in ("href", "src"):
            value = attr.get(key)
            if value:
                self.refs.append((key, value))


def is_external(url: str) -> bool:
    parsed = urlparse(url)
    return parsed.scheme in {"http", "https", "mailto", "tel"} or url.startswith("//")


def local_target(url: str) -> str | None:
    if not url or url.startswith("#") or is_external(url):
        return None
    path = unquote(urlparse(url).path)
    if not path or path.startswith("/"):
        return path
    return path


def check_exists(rel: str, errors: list[str], kind: str) -> None:
    target = (ROOT / rel).resolve()
    try:
        target.relative_to(ROOT)
    except ValueError:
        errors.append(f"{kind} escapes the site root: {rel}")
        return
    if not target.exists():
        errors.append(f"missing {kind}: {rel}")


def load_json(rel: str, errors: list[str]):
    path = ROOT / rel
    if not path.exists():
        errors.append(f"missing content file: {rel}")
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        errors.append(f"invalid JSON in {rel}: {exc.msg}")
        return None


def require_str(obj: dict, key: str, where: str, errors: list[str]) -> None:
    value = obj.get(key)
    if not isinstance(value, str) or not value.strip():
        errors.append(f"{where}: missing or empty '{key}'")


def optional_str(obj: dict, key: str, where: str, errors: list[str]) -> str | None:
    if key not in obj or obj[key] is None:
        return None
    value = obj[key]
    if not isinstance(value, str) or not value.strip():
        errors.append(f"{where}: optional '{key}' must be a non-empty string when present")
        return None
    return value


def check_site(data, errors: list[str]) -> None:
    if not isinstance(data, dict):
        errors.append("content/site.json: expected an object")
        return
    require_str(data, "name", "content/site.json", errors)
    require_str(data, "owner", "content/site.json", errors)
    require_str(data, "intro", "content/site.json", errors)
    links = data.get("links")
    if not isinstance(links, list):
        errors.append("content/site.json: 'links' must be a list")
        return
    for index, link in enumerate(links):
        where = f"content/site.json links[{index}]"
        if not isinstance(link, dict):
            errors.append(f"{where}: expected an object")
            continue
        require_str(link, "label", where, errors)
        require_str(link, "url", where, errors)
        url = link.get("url")
        if isinstance(url, str) and urlparse(url).scheme not in {"http", "https"}:
            errors.append(f"{where}: url must be http or https")


def check_projects(data, errors: list[str]) -> None:
    if not isinstance(data, dict) or not isinstance(data.get("projects"), list):
        errors.append("content/projects.json: expected an object with a 'projects' list")
        return
    for index, project in enumerate(data["projects"]):
        where = f"content/projects.json projects[{index}]"
        if not isinstance(project, dict):
            errors.append(f"{where}: expected an object")
            continue
        require_str(project, "name", where, errors)
        require_str(project, "description", where, errors)
        require_str(project, "status", where, errors)
        link = optional_str(project, "link", where, errors)
        if link and urlparse(link).scheme not in {"http", "https"}:
            errors.append(f"{where}: link must be http or https")
        image = optional_str(project, "image", where, errors)
        if image:
            if image.startswith("/") or "://" in image:
                errors.append(f"{where}: image must be a relative local path")
            else:
                check_exists(image, errors, "image")


def check_interests(data, errors: list[str]) -> None:
    if not isinstance(data, dict) or not isinstance(data.get("interests"), list):
        errors.append("content/interests.json: expected an object with an 'interests' list")
        return
    for index, interest in enumerate(data["interests"]):
        where = f"content/interests.json interests[{index}]"
        if not isinstance(interest, dict):
            errors.append(f"{where}: expected an object")
            continue
        require_str(interest, "name", where, errors)
        optional_str(interest, "note", where, errors)


def collect_placeholders(warnings: list[str]) -> None:
    scan_roots = [ROOT / "content", ROOT / "assets", ROOT / "index.html"]
    paths: list[Path] = []
    for item in scan_roots:
        if item.is_file():
            paths.append(item)
        elif item.is_dir():
            paths.extend(sorted(p for p in item.rglob("*") if p.is_file()))
    for path in paths:
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        if PLACEHOLDER in text:
            rel = path.relative_to(ROOT).as_posix()
            warnings.append(f"placeholder text in {rel}")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    html_path = ROOT / "index.html"
    if not html_path.exists():
        errors.append("missing index.html")
        parser = None
    else:
        parser = PageParser()
        parser.feed(html_path.read_text(encoding="utf-8"))
        for attr, value in parser.refs:
            if value.startswith("#"):
                fragment = value[1:]
                if fragment and fragment not in parser.ids:
                    errors.append(f"broken internal link: {value}")
                continue
            rel = local_target(value)
            if rel is None:
                continue
            if rel.startswith("/"):
                errors.append(f"absolute local {attr} will break under a subpath: {value}")
                continue
            kind = "image" if attr == "src" and not value.endswith((".js", ".css")) else "file"
            check_exists(rel, errors, kind)

    for script in sorted((ROOT / "js").glob("*.js")) if (ROOT / "js").exists() else []:
        text = script.read_text(encoding="utf-8")
        for match in re.findall(r"""from\s+["'](\.[^"']+)["']""", text):
            rel = (script.parent / match).resolve()
            try:
                check_exists(rel.relative_to(ROOT).as_posix(), errors, "file")
            except ValueError:
                errors.append(f"script import escapes the site root: {match}")

    css_path = ROOT / "styles.css"
    if css_path.exists():
        for match in re.findall(r"url\((['\"]?)([^)'\"]+)\1\)", css_path.read_text(encoding="utf-8")):
            rel = local_target(match[1])
            if rel and not rel.startswith("/"):
                check_exists(rel, errors, "file")
            elif rel and rel.startswith("/"):
                errors.append(f"absolute local CSS url will break under a subpath: {match[1]}")

    site = load_json("content/site.json", errors)
    projects = load_json("content/projects.json", errors)
    interests = load_json("content/interests.json", errors)
    if site is not None:
        check_site(site, errors)
    if projects is not None:
        check_projects(projects, errors)
    if interests is not None:
        check_interests(interests, errors)

    collect_placeholders(warnings)

    for warning in warnings:
        print(f"warning: {warning}")
    for error in errors:
        print(f"error: {error}")

    if errors:
        print(f"{len(errors)} error(s), {len(warnings)} warning(s)")
        return 1

    print(f"ok: 0 errors, {len(warnings)} warning(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
