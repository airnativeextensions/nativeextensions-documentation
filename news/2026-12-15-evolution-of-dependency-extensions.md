---
title: Evolution of AIR Dependencies
description: How AIR extension dependencies evolved from bundled libraries to shared dependency ANEs, apm, and direct Gradle resolution, and what it means for your projects.
image: images/dependency-evolution-timeline.jpg
authors: [ marchbold ]
tags: [airsdk, dependencies, gradle, apm, android, ios, faq]
---

> Over the coming months we are completing the transition to direct Gradle dependencies across our AIR extensions. We have published a new guide explaining how dependency management has evolved, what is changing, and what remains essential.

<figure className="ane-figure">

![Evolution of AIR Extension Dependencies timeline from bundled libraries through dependency ANEs, AIR Package Manager, Gradle transition, and direct Gradle with apm](images/dependency-evolution-timeline.jpg)

<figcaption>Evolution of AIR Extension Dependencies</figcaption>
</figure>

We have published a new [Dependency Extensions FAQ](/docs/faqs/packaging/dependency-extensions/) covering the full history of shared dependency extensions across Android and iOS, our phased migration to HARMAN's native Gradle dependency support, and the ongoing role of the AIR Package Manager (`apm`).

<!-- truncate -->

## From Bundled Libraries to Direct Gradle

Managing shared native libraries in Adobe AIR has come a long way:

1. **Bundled libraries**: In the early days of AIR for Android, each extension had to extract Android dependencies directly, including Java libraries, Android resources, native libraries, and more. This quickly resulted duplicate Java class and resource conflicts when multiple extensions were combined.
2. **Shared dependency ANEs & `Core`**: Distributing shared dependency extensions (`androidx`, Google Play Services, `com.google.firebase.core`, and `com.distriqt.Core`) let extensions work together cleanly, though bumping library versions across dozens of repositories remained a major maintenance effort.
3. **AIR Package Manager (`apm`)**: We introduced `apm` to automate installing compatible versions of extensions and their matching dependency ANEs alongside application descriptor configuration. This was expanded to include ANE assets and configuration parameters across platforms, and further into installing ActionScript dependencies (`swc` libraries, source packages such as Starling, Feathers, and AS3Commons) and project templates.
4. **Gradle wrapper transition**: Once HARMAN added Gradle dependency support to AIR, we updated existing dependency extensions to replace their bundled JARs and resources with a single Gradle dependency line, keeping existing projects building smoothly.
5. **Direct Gradle dependencies**: We are now completing the final phase by declaring Gradle dependencies directly in our main extensions and retiring redundant dependency ANEs.

## What This Means for Your Projects

:::tip[Migrate at your own pace]
Keeping older transitional dependency extensions in your project will not break modern builds. As our main extensions update, `apm` will automatically stop importing redundant dependency ANEs, and you can prune older packages over time to stay in line with the current list.
:::

We are not removing every dependency extension, as shared native code and helper APIs still provide real value. Dependencies you will continue to see include:

- **`com.distriqt.Core`**: Shared native code and common lifecycle wrappers across extensions
- **`com.google.firebase.*`**: Shared Firebase core libraries
- **`com.distriqt.playservices.Base`**: Native helpers for checking Google Play Services availability (`GoogleApiAvailability`)
- **`com.distriqt.playservices.Licensing`**: Android App Licensing checks (`PlayLicensing`)

## Why `apm` Still Matters

Even with Gradle handling Android library trees directly, `apm` remains central to modern AIR workflows:

- Managing remaining shared dependency ANEs alongside main extensions
- Distributing extension assets (dynamic frameworks, native bundles, config files, etc)
- Installing ActionScript dependencies (`swc` libraries, source packages such as Starling, Feathers, and AS3Commons, and project templates)
- Merging cross-platform application descriptor additions (Android manifests, iOS/tvOS/macOS `InfoAdditions`, and entitlements)
- Keeping builds consistent across local machines and CI/CD pipelines via a single `project.apm` file

## Read the Full Guide

- **Read the FAQ**: [Dependency Extensions](/docs/faqs/packaging/dependency-extensions/)
- **Browse all troubleshooting & packaging guides**: [FAQs](/docs/faqs/)
