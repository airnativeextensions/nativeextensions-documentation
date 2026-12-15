---
title: Dependency Extensions
sidebar_position: 2
---

Extensions often rely on additional native libraries to function. Usually these libraries are bundled directly inside an extension, but when the same library is needed by multiple extensions, packaging it separately prevents conflicts. To manage these shared libraries, we created **Dependency Extensions**.

<figure className="ane-figure">

![Evolution of AIR Extension Dependencies timeline from bundled libraries through dependency ANEs, AIR Package Manager, Gradle transition, and direct Gradle with apm](../images/dependency-evolution-timeline.jpg)

<figcaption>Evolution of AIR Extension Dependencies</figcaption>
</figure>


## History

### Android

In the early days of Adobe AIR for Android, each Gradle dependency had to be manually traversed through the package repository, with its code, resources, and assets extracted directly into an extension.

Multiple extensions using the same Android libraries quickly ran into conflicts between Java classes (duplicate class definitions) and Android resources. To solve this, we started distributing common [`androidsupport`](https://github.com/airnativeextensions/ANE-AndroidSupport) (later `androidx`) dependency extensions as a single shared source for these libraries. Similarly, we distributed dependency extensions for [Google Play Services](https://github.com/airnativeextensions/ANE-GooglePlayServices) and several other popular libraries (such as [Square](https://github.com/airnativeextensions/ANE-SquareLibs) and [Bolts](https://github.com/airnativeextensions/ANE-Bolts)) used across our extensions.

All of this was built to create an ecosystem of extensions that could work together reliably.

<figure className="ane-figure">

![Comparison of early bundled libraries causing duplicate class conflicts versus shared dependency extensions](../images/dependency-conflicts-to-shared.jpg)

<figcaption>Resolving Library Conflicts with Shared Dependency Extensions</figcaption>
</figure>

However, this system was delicate and required significant effort to maintain. Even a small bump in a dependency version meant digging through every affected extension repository, updating packages, and verifying compatibility. Minor updates could take weeks to implement and test, while major updates could take months.


### iOS

Although less common than on Android, we also created several iOS dependency extensions. This was primarily to avoid conflicts when multiple extensions relied on the same third-party SDK, by packaging it in a single shared extension.

For example, the core Firebase libraries are shared across Analytics, Push Notifications, and other Firebase extensions. Packaging them in a single shared extension (`com.google.firebase.core`) prevented conflicts and made version compatibility much easier to manage.


### Core Library

As our extension ecosystem grew, we realised that certain application functionality needed a single common access point across extensions.

Features such as `UIApplicationDelegate` on iOS, or Activity state callbacks and permission requests on Android, benefited from having one shared code wrapper that other extensions could build upon.

We built the [CoreNativeExtension framework](https://github.com/airnativeextensions/ANE-Core/tree/master/integration) and made it available to other developers as a way to share this common functionality.


### Introducing `apm`

With so many extensions relying on specific matching versions of dependency extensions, keeping a project's ANEs aligned manually became error-prone. We created the [**AIR Package Manager (`apm`)**](https://apm.airsdk.dev) to automate installing compatible versions of extensions and their dependencies, alongside managing application descriptor configuration.


## Transitioning to Gradle

Once HARMAN took over AIR SDK development, we worked closely with them to design a better system for managing Android dependencies, which had become our largest maintenance burden.

Allowing extensions to declare Gradle dependencies directly meant we could specify a single line in an extension descriptor and let the AIR build system resolve it. Updating a library simply meant bumping one dependency line and letting Gradle handle the full dependency tree automatically.

To migrate our ecosystem smoothly without breaking existing projects, we planned a three-phase rollout:

1. **Legacy dependency ANEs**: Main extensions depended on separate dependency ANEs containing manually extracted JARs and resources.
2. **Gradle wrapper transition**: We published updates to all existing dependency extensions that removed the packaged code and resources and replaced them with the equivalent Gradle dependency line. This kept existing projects building while making most dependency ANEs transitional wrappers.
3. **Direct Gradle dependencies**: We are progressively removing redundant dependency extensions from our main extensions and declaring Gradle dependencies directly in each extension. As extensions update, `apm` stops importing the redundant packages and we remove them from documentation. Legacy versions remain available so older builds can continue to be maintained, though they are no longer actively developed or required for modern builds.

:::note[Exceptions with native functionality]
Several dependency extensions provide native ActionScript APIs beyond raw library packaging and will remain in use:
- `com.distriqt.playservices.Base`: provides `GoogleApiAvailability` checks to verify whether Google Play Services is available on the device.
- `com.distriqt.playservices.Licensing`: provides `PlayLicensing` access checks for Android app licensing.
:::

<figure className="ane-figure">

![Three-phase migration from legacy bundled dependency ANEs to transitional Gradle wrappers and direct Gradle dependencies](../images/gradle-migration-steps.jpg)

<figcaption>Migrating to Direct Gradle Dependencies</figcaption>
</figure>


## Moving Forward

Over the coming months, we will complete the final phase of this transition by removing redundant dependency extensions as direct dependencies from our remaining extensions and publishing final versions of those deprecated packages.

:::tip[What this means for your projects]
You can adopt these changes at your own pace. Keeping older transitional dependency extensions in your project will not break modern builds, though we recommend pruning redundant extensions over time to stay in line with the current dependency list.
:::

We are not aiming to remove all dependency extensions, as shared native code still adds real value. Extensions you will continue to see include:

- `com.distriqt.Core`: shared native code reducing duplication and providing common application lifecycle hooks across extensions
- `com.google.firebase.*`: shared Firebase core libraries
- `com.distriqt.playservices.Base`: helpers for checking Google Play Services availability
- `com.distriqt.playservices.Licensing`: Android App Licensing functionality


### Why `apm` Still Matters

Developers often ask whether `apm` is still needed now that Android supports Gradle dependencies. While resolving dependency extensions was one of `apm`'s original goals, it has grown into a much broader project tool for AIR developers:

- **Shared dependency ANEs**: Even with Gradle integration, shared native extensions (such as `Core`, Firebase, and Play Services helpers) still require version management. Every mature ecosystem relies on a package manager once projects scale beyond a handful of libraries.
- **Distributing extension assets**: Extensions still may need to distribute dynamic frameworks, native bundles, config files, and other platform-specific assets. `apm` provides a simple mechanism to bundle and distribute these assets as part of your extensions `airpackage`.
- **Application dependencies**: `apm` manages more than ANEs, supporting `swc` libraries, ActionScript source packages (such as Starling, Feathers, and AS3Commons), and project templates to help you scaffold and build applications quickly.
- **App descriptor merging**: `apm` manages your application descriptor across iOS, macOS, tvOS, and Android, automatically merging manifest additions, info additions, and entitlements.
- **CI/CD and build consistency**: Defining your dependencies and build settings in a single project file makes it straightforward to reproduce consistent builds across developer machines and CI/CD pipelines.

<figure className="ane-figure">

![The modern AIR dependency stack showing apm coordinating shared dependency ANEs, direct Gradle extensions, app descriptor merging, application dependencies including native extensions, SWCs/source libraries and templates, and CI/CD builds](../images/apm-modern-ecosystem.jpg)

<figcaption>The Modern AIR Dependency Stack</figcaption>
</figure>
