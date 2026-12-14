---
title: Generating AIR App Icons using GitHub Actions
description: Automate iOS Assets.car, LaunchScreen, classic AIR icons, and Android adaptive icons with the distriqt/AIR-ImageScripts GitHub Action.
image: images/adobeair.png
authors: [ marchbold ]
tags: [airsdk, icons, github-actions, ios, android, tutorial]
---

> Automate iOS and Android icon and launch screen generation for your Adobe AIR apps directly on GitHub Actions, with no local macOS machine required.

We have published a new [`distriqt/AIR-ImageScripts`](https://github.com/distriqt/AIR-ImageScripts) GitHub Action (`@v2`), along with a complete [step-by-step tutorial](/docs/tutorials/generating-icons-using-github-actions/) and a working [example repository](https://github.com/distriqt/AIR-ImageScripts-example), so you can automatically generate production-ready icon and launch screen assets for every AIR release.

Compiling an iOS `Assets.car` asset catalogue requires macOS and Xcode's `actool`, which has long been a hurdle for AIR developers working on Windows or Linux. By running `distriqt/AIR-ImageScripts@v2` on GitHub's `macos-latest` runners, any team can regenerate all platform icon assets automatically from a small set of layered PNGs.

<!-- truncate -->

## What Gets Generated

Starting from clean source artwork kept outside your packaged source tree (such as `resources/icons-src/`), the action writes all ready-to-package assets directly into `src/`:

- **`src/Assets.car`**: Compiled iOS asset catalogue including light, dark, and tinted app icons plus launch image.
- **`src/LaunchScreen.storyboardc/`**: Compiled iOS launch storyboard.
- **`src/icons/`**: Classic AIR icon sizes from `icon16x16.png` through `icon1024x1024.png`.
- **`src/res/`**: Android adaptive (`mipmap-anydpi-v26`), themed monochrome, round, and density-bucket (`mipmap-mdpi` through `mipmap-xxxhdpi`) icon resources, with the required 18dp adaptive bleed applied automatically.

:::info[Clean, Non-Destructive Output]
All intermediate files and downloaded Xcode templates are staged inside the runner's temporary directory (`$RUNNER_TEMP`). Your raw source artwork in `resources/icons-src/` is never modified, and existing files in `src/` (including `Main.as`, `Main-app.xml`, and custom Android resources such as `src/res/values/`) are left untouched.
:::

The action targets **AIR 51.5+** (`air_splash.imageset`) by default and also supports `asset-version: legacy` for earlier AIR SDKs, as well as matrix workflows for multi-app or white-label repositories.

## Quick Example

Drop `distriqt/AIR-ImageScripts@v2` into a `macos-latest` job:

```yaml
- name: Generate AIR icons and launch assets
  uses: distriqt/AIR-ImageScripts@v2
  with:
    source-dir: resources/icons-src
    output-dir: src
```

## Choose the Workflow That Fits Your Team

Our new tutorial walks through three complete workflow patterns:

1. **Generate during CI build & packaging**: Keep generated binaries out of git altogether, and optionally upload the generated assets as a build artefact to share with Linux or Windows Android packaging jobs.
2. **Auto-update `src/` via Pull Request**: Ideal for teams and Windows/Linux developers building locally in IntelliJ IDEA, VS Code, or Animate. Pushing updated PNGs to `resources/icons-src/` automatically opens a clean Pull Request on `chore/update-app-icons` containing only the updated assets under `src/`.
3. **On-demand downloadable artefact**: A read-only workflow you can trigger manually from the GitHub Actions tab to download a zip archive of generated icons.

## Get Started

- **Read the full tutorial**: [Generating Icons using GitHub Actions](/docs/tutorials/generating-icons-using-github-actions/)
- **Explore the example repository**: [`distriqt/AIR-ImageScripts-example`](https://github.com/distriqt/AIR-ImageScripts-example), pre-configured with the Pull Request workflow so you can inspect or fork it right away
- **Action & CLI repository**: [`distriqt/AIR-ImageScripts`](https://github.com/distriqt/AIR-ImageScripts)
