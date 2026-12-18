---
title: Add the Plugin
sidebar_label: Unity
---

First step is always to add the plugin to your development environment. 


:::info Requirements
This plugin requires:
- **Android**: API level `24+` (Android 7.0+)
- **iOS / tvOS**: `15.0+`
:::


## Asset Store

Open the Asset Store in your browser and add the plugin to your assets.

Open the Package Manager (Window > Package Manager) in the Unity Editor and select the "My Assets" section. Select the plugin, and click Import.


## Manual Installation

In unity you import the package by selecting `Assets / Import Package / Custom Package ...` and then browsing to the unity plugin package file: `com.distriqt.Dialog.unitypackage`.

![](images/unity-import-package.png)

You can manually download the extension from our repository:

- https://github.com/airnativeextensions/ANE-Dialog



## Import the Plugin


This will present the import dialog and display all the files for the plugin, make sure all the files are selected.

The plugin will be added to your project and you can now use the plugin's functionality in your application.


## Android Dependencies

On Android, the plugin requires AndroidX, Toasty, and ColorPickerView libraries. These are declared in `Assets/distriqt/DialogUnity/Dialog/Editor/DialogUnityDependencies.xml` for use with the [External Dependency Manager for Unity (EDM4U)](https://github.com/googlesamples/unity-jar-resolver).

### Using EDM4U (Recommended)

1. Install **External Dependency Manager for Unity (EDM4U)** in your project.
2. In **Project Settings > Player > Android > Publishing Settings**, enable:
   - **Custom Main Gradle Template**
   - **Custom Gradle Settings Template**
   - **Custom Gradle Properties Template**
3. Run **Assets > External Dependency Manager > Android Resolver > Resolve** (or **Force Resolve**).

### Manual Gradle Configuration

If you are not using EDM4U, enable AndroidX in `gradleTemplate.properties`:

```properties
android.useAndroidX=true
android.enableJetifier=true
```

Add the JitPack repository to `settingsTemplate.gradle` (under `dependencyResolutionManagement.repositories`):

```groovy
maven { url "https://jitpack.io" }
```

And add the following dependencies to `mainTemplate.gradle`:

```groovy
implementation 'androidx.media:media:1.8.0'
implementation 'androidx.appcompat:appcompat:1.8.0'
implementation 'androidx.emoji2:emoji2:1.7.0'
implementation 'androidx.emoji2:emoji2-views:1.7.0'
implementation 'androidx.emoji2:emoji2-views-helper:1.7.0'
implementation 'com.github.GrenderG:Toasty:1.5.2'
implementation 'com.github.skydoves:colorpickerview:2.5.0'
```


## Checking for Support

You can use the `isSupported` flag to determine if this plugin is supported on the current platform and device.

This allows you to react to whether the functionality is available on the device and provide an alternative solution if not.


```csharp
using distriqt.plugins.dialog;

if (Dialog.isSupported)
{
	// Functionality here
}
```





