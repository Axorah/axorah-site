# AXORAH site

Editable static site for AXORAH.

- `content/` — all page text, one JSON file per page or section. Edit these (or use Pages CMS).
- `content/projects/` — one file per project. The file name is the project's web address.
- `public/images/` — images, referenced as `/images/name.jpg`.
- `src/` — page templates, styles and the renderer. You should not need to touch these.
- `build.mjs` — builds `dist/` from the files above: `node build.mjs`
- `serve.mjs` — local preview of `dist/` on port 8080: `node serve.mjs`

See SETUP.md for the setup steps.
