# AXORAH site: setup steps

This folder is the whole site. Text is in `content/*.json`, images are in `public/images/`, and `node build.mjs` turns them into a static site in `dist/`. There are no npm packages to install.

## What only you can do

These need your accounts and your approval. Nothing here has been created or published for you.

1. **GitHub.** Create a free account and a new repository (private is fine), for example `axorah-site`. Upload every file in this folder to it, including the hidden `.pages.yml` and `.gitignore`.
2. **Pages CMS.** Go to pagescms.org and sign in with GitHub. Allow it access to the `axorah-site` repository only. It reads `.pages.yml` and shows your editable sections.
3. **Cloudflare Pages.** Create a free Cloudflare account. Under Workers & Pages, choose Pages, connect to Git, and pick the `axorah-site` repository. Use these settings:
   - Framework preset: None
   - Build command: `node build.mjs`
   - Build output directory: `dist`
   - Environment variable (only if the build fails on Node version): `NODE_VERSION` = `20`
4. **Approve the first publish.** Cloudflare gives you a free `something.pages.dev` address after the first build. That is a public address, so check the site first and only share it when you are happy.
5. **Domain (optional, later).** A custom domain costs money and is your decision. Nothing in this package buys or connects one.

## Editing after setup

Open Pages CMS, pick a section, edit, and save. Each save commits to GitHub and Cloudflare rebuilds the site in about a minute. Text has an English box and an Arabic box side by side.

To add a project: Projects, then Add. Fill in the name for the web address (lowercase, no spaces), order, title, category, type, description, cover image and gallery. Upload images from the image field. Keep the type honest: pick "3D visualisation" or "Concept visualisation" so the right label shows. The site's note says none of the work is a built project, so only change that note on purpose.

## Check these once during setup

- In Pages CMS, add a test project and confirm the file is saved as `content/projects/<name>.json`. The project's web address comes from that file name.
- Open the site with the Arabic button and confirm right-to-left layout.

## Run it on your own computer (optional)

Needs Node 18 or newer: `node build.mjs && node serve.mjs`, then open http://localhost:8080.

## Known limits

- Fonts: the site uses Cormorant Garamond and Inter, self-hosted in `public/fonts/` (SIL Open Font License). They are close to the draft's original faces, not identical. They cover Latin text only; Arabic uses the visitor's system Arabic font.
- The Arabic text is an unreviewed machine translation. Please have a native reader check it.
- The contact page has no form. It shows your details and buttons for WhatsApp and email.
