# AGENTS.md

Guidance for AI coding agents working in `docs.airnativeextensions.com` (`airnativeextensions/nativeextensions-documentation`).

## Project Overview

This repository is the static documentation and news site for **distriqt's Native Extensions** (Adobe AIR ANEs, Unity plugins, and related SDKs), hosted at `https://docs.airnativeextensions.com`.

- **Framework**: Docusaurus 3 (`@docusaurus/core` `^3.10.2`, React `^19.3.1`) using `@docusaurus/preset-classic`
- **Search**: Algolia DocSearch (`docusaurus.config.js`)
- **Hosting / CI**: GitHub Pages (`gh-pages` branch), automatically built and deployed from `master` via `.github/workflows/deploy.yml`

## Environment & Commands

- **Node.js**: `.nvmrc` specifies `20.18.3` (CI runs `20.18.x`).
- **Package Manager**: `npm` (`package-lock.json` is committed; do not add a `yarn.lock`).

| Command | Purpose |
| --- | --- |
| `npm ci` | Clean install matching `package-lock.json` (used in CI) |
| `npm start` | Start local Docusaurus dev server with live reload |
| `npm run build` | Build production static site into `build/` (enforces `onBrokenLinks: "throw"`) |
| `npm run serve` | Serve the compiled `build/` directory locally |
| `npm run deploy` | Build and push to `gh-pages` (handled by CI; **do not run unless explicitly requested**) |

> **Verification**: There are no configured lint, format, or unit-test scripts in `package.json` (even though `eslint`, `prettier`, `typescript`, and `markdown-link-check` appear in `devDependencies`). Always run `npm run build` after changes to verify MDX compilation, sidebar IDs, and internal links.

## Repository Structure

```text
.
├── docs/                     # Documentation content served at /docs (~1,700+ .md/.mdx files)
│   ├── index.mdx             # Docs landing page (/docs/)
│   ├── _includes/            # Shared MDX partials (e.g. apm/setup-apm.mdx)
│   ├── tutorials/            # General setup, IDE, debugging, and platform tutorials
│   ├── faqs/                 # Common errors and update FAQs
│   └── <extension>/          # Per-extension docs (index.md, add-the-extension.mdx, changelog.md, _includes/, images/)
├── news/                     # Blog/newsletter posts served at /news
│   ├── authors.yml           # Author profiles (marchbold, skorin, distriqt)
│   ├── images/               # Shared images for news posts
│   └── YYYY-MM-DD-*.md(x)    # Monthly newsletters and announcements
├── sidebars.js               # Manual sidebar definitions for all docs sections (~3,700 lines)
├── src/
│   ├── pages/                # Custom homepage (index.js, styles.module.css)
│   ├── components/Button/    # Reusable CTA button (@site/src/components/Button)
│   └── css/custom.css        # Global Infima theme overrides and self-hosted Montserrat fonts
├── static/                   # Copied verbatim to site root on build
│   ├── asdocs/<extension>/   # Pre-generated HTML ASDoc API references (served at /asdocs/<ext>/)
│   ├── img/                  # Site logos, favicons, icons, and promo cards (static/img/promos/)
│   ├── fonts/                # Self-hosted Montserrat TTF files
│   ├── firebase/tools/       # Standalone HTML tools (google-services-json-to-xml.html)
│   ├── CNAME                 # Custom domain for GitHub Pages
│   └── .nojekyll             # Disables Jekyll processing on GitHub Pages
├── docusaurus.config.js      # Site metadata, navbar, footer, Algolia, Prism, preset config
├── .github/workflows/        # deploy.yml (PR build check + master -> gh-pages deploy)
└── .copilot/skills/          # Existing repo skills (e.g. newsletter-generator)
```

### Legacy / Non-Source Root Artifacts

The repository root contains several legacy files from an older Jekyll/GitHub Pages setup or past debugging—do not treat them as active Docusaurus sources:
- `Gemfile`, `assets/css/style.scss`, root `CNAME`, root `favicon.ico` (Docusaurus serves `static/CNAME`, `static/img/favicon.ico`, and `src/css/custom.css`)
- `output.txt` (committed error log from an older build)
- Empty local `asdocs/` and `images/` directories (real assets live under `static/asdocs/`, `static/img/`, `news/images/`, or colocated inside `docs/<extension>/images/`)

## Authoring Conventions

### Writing Style

- **Do not use emdashes (`—`)**: Use commas, colons, semicolons, parentheses, or hyphens instead when authoring documentation, tutorials, and news posts.
- **Spelling**: Use UK English spelling in prose (e.g. `colour`, `organise`, `customise`, `catalogue`, `centred`), while keeping code identifiers and third-party API names verbatim.

### Documentation (`docs/` & `sidebars.js`)

1. **Sidebar registration is manual**: Every document ID referenced in `sidebars.js` must exist, or `npm run build` fails immediately.
   - `someSidebar` controls the main `/docs/` sidebar (`Home`, `Tutorials`, `FAQs`, and the `Extensions` category listing `{ type: "ref", id: "<ext>/index" }`).
   - Each documented extension has its own top-level sidebar key (e.g. `adverts`, `firebase`, `googleidentity`) starting with `{ type: "ref", id: "index" }`, `{ type: "doc", id: "<ext>/index" }`, grouped guides, and external links to `https://docs.airnativeextensions.com/asdocs/<ext>/` and GitHub support issues.
   - Note: Some extensions intentionally have a sidebar key without being listed in `someSidebar` (e.g. legacy or unlisted extensions), and some dependency-only packages only have a `changelog.md` without a sidebar.
2. **Standard extension page layout**:
   - `index.md` — Overview, features, license, and links (`slug: /<ext>/`, `hide_title: true`).
   - `add-the-extension.mdx` — Uses `@theme/Tabs` and `@theme/TabItem` with `groupId="packagemanager"` (`APM` / `Manual`) importing partials from `./_includes/` (which in turn import `../../_includes/apm/setup-apm.mdx`).
   - `changelog.md` — Newest release at the top using `###### YYYY.MM.DD [vX.Y.Z]` headings followed by fenced code blocks.
3. **MD vs. MDX (Docusaurus 3 / MDX v3)**:
   - Use `.mdx` when importing React components or `_includes/*.mdx` partials.
   - MDX v3 strictly parses JSX and expressions: escape literal `<` or `{` characters in prose outside code fences, use `{/* comment */}` instead of HTML `<!-- comment -->` in `.mdx` files, and use camelCase property names inside inline JSX `style={{ ... }}` objects.
   - **Admonitions**: Use standard bracketed directive labels (`:::info[Title]`, `:::note[Title]`) rather than legacy space-separated titles (`:::info Title`), and prefer `:::warning` over deprecated `:::caution`. For nested admonitions, use extra colons on the outer block (`::::note[Outer]` ... `::::`).
4. **Syntax highlighting**: `docusaurus.config.js` enables `actionscript` and `csharp` in `themeConfig.prism.additionalLanguages`. Prefer `actionscript` for AIR/AS3 snippets and `csharp` for Unity snippets.
5. **Broken links & anchors**: `onBrokenLinks` is set to `"throw"`. Verify that relative/doc links resolve cleanly and do not introduce new `[WARNING] Docusaurus found broken anchors!` warnings during `npm run build`.

### News & Monthly Newsletters (`news/`)

- Posts are managed by Docusaurus's blog plugin mapped to `/news` (`path: "./news"`, `routeBasePath: "news"`).
- Name files `news/YYYY-MM-DD-<slug>.md` (or `.mdx` when importing components such as `import Button from '@site/src/components/Button';`).
- Use authors defined in `news/authors.yml` (`marchbold`, `skorin`, `distriqt`).
- Include a truncation marker for feed/list previews (`<!-- truncate -->` in `.md`, `{/* truncate */}` in `.mdx`).
- For monthly extension update newsletters, follow the existing convention and template in `.copilot/skills/newsletter-generator/SKILL.md` and `.copilot/skills/newsletter-generator/assets/newsletter-template.md`.

### Pre-generated API Docs (`static/asdocs/`)

- `static/asdocs/<extension>/` contains generated HTML ASDoc output synced from individual ANE repositories during extension releases.
- Avoid manually editing generated HTML files in `static/asdocs/` unless specifically instructed.

## Git & Deployment Workflow

- Default branch is `master`.
- Pull requests targeting `master` trigger the `checks` job (`npm ci` + `npm run build`).
- Pushes/merges to `master` trigger `gh-release`, deploying the built site to `gh-pages`.
- Recent commit conventions:
  - Extension doc/ASDoc updates: `<extension> vX.Y.Z` (e.g. `googleidentity v9.0.0`, `pushnotifications v17.4.0`)
  - Newsletters: `feat(news): <Month> <Year>`
  - Site/tooling changes: conventional commits (`feat: ...`, `fix: ...`)
