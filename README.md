# jaren.io

Pixel night clearing for Javi. Placeholder copy is still in the content files. Remove the `noindex` meta tag in `index.html` at launch.

## Run locally

```
python3 -m http.server 8000
```

Open http://127.0.0.1:8000/

On Windows, `python -m http.server 8000` works the same way from the repo root.

Walk with WASD, arrow keys, or click/tap. Projects, Interests, and Intro are also in the page links.

## Add a project

Edit `content/projects.json` and add an object with `name`, `description`, and `status`. `link` and `image` are optional. Put image files in the repo and use a relative path such as `assets/placeholders/project.svg`.

## Add an interest

Edit `content/interests.json` and add an object with `name`. `note` is optional.

## Add a link

Edit the `links` array in `content/site.json`. Each entry needs `label` and `url`. Discord and Instagram are not on the page; add them the same way when ready, for example `{ "label": "Discord", "url": "https://example.com/your-discord" }`.

## Check

```
python3 scripts/check.py
```

Broken local links, missing images, missing modules, invalid content files fail the check. Leftover `[Placeholder]` text is reported as a warning.
