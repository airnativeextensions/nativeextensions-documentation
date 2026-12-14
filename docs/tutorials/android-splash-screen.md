---
title: Android Splash Screen
description: Configure native Android 12+ splash screens and legacy launch backgrounds for Adobe AIR applications using custom Android resources.
---

Android 12 (API level 31) introduced the built-in [SplashScreen API](https://developer.android.com/develop/ui/views/launch/splash-screen), which automatically displays a standardised launch screen using your app icon and a background colour while your application starts. On Android 11 (API level 30) and earlier, a splash screen can be configured using a custom `android:windowBackground` drawable on the main AIR activity theme.

With modern versions of the AIR SDK, you can configure both cleanly using a custom Android resources directory (`<resdir>`) without modifying your AIR SDK installation.

![](images/android-splashscreen.png)

:::tip[Example Repository]
A complete working example project demonstrating a custom native Android splash screen in AIR is available at [`marchbold/air-splashscreen-example`](https://github.com/marchbold/air-splashscreen-example).
:::

## Setup Custom Resources

Both the Android 12+ and fallback approaches rely on packaging a custom Android `res` directory with your AIR application:

1. Create a `res` folder in your application source directory (for example `src/res/`).
2. Add `<resdir>res</resdir>` to your application descriptor.

For full details on configuring `<resdir>`, see the [Android Resources](/docs/tutorials/android-resources/) tutorial or the [AIR SDK custom resources guide](https://airsdk.dev/docs/tutorials/platform/android/custom-resources).

```text
src/
└── res/
    ├── drawable/
    │   ├── splash_screen_animateable_icon.xml   # Android 12+ splash icon
    │   └── splash_background.xml                # Optional: Android 11 and earlier
    ├── values/
    │   ├── colors.xml                           # Shared splash colours
    │   └── styles.xml                           # Optional: Android 11 and earlier
    └── values-v31/
        └── styles.xml                           # Android 12+ (API 31+) splash theme
```

---

## Android 12+ (API 31 and Newer)

Starting with Android 12, the operating system manages the launch screen window directly and ignores legacy `android:windowBackground` splash themes. Instead, you customise the launch screen by overriding `Theme.NoShadow` inside `res/values-v31/styles.xml`.

### 1. Target API 31 or Higher

Ensure your Android manifest additions in your application descriptor specify a `targetSdkVersion` of at least 31 (use your current Google Play target SDK, for example 35):

```xml
<uses-sdk android:minSdkVersion="24" android:targetSdkVersion="35" />
```

### 2. Define the Splash Theme (`res/values-v31/styles.xml`)

Create `res/values-v31/styles.xml` and override AIR's `Theme.NoShadow` style with a splash screen parent style:

```xml title="res/values-v31/styles.xml"
<?xml version="1.0" encoding="utf-8"?>
<resources>

    <style name="Theme.NoShadow" parent="Theme.App.Splash">
    </style>

    <style name="Theme.App.Splash" parent="android:style/Theme.NoTitleBar">
        <!-- Set your splash properties here -->
        <item name="android:windowSplashScreenBackground">#ff0000</item>
        <item name="android:windowSplashScreenAnimatedIcon">@drawable/splash_screen_animateable_icon</item>
        <item name="android:windowSplashScreenAnimationDuration">600</item>
        <item name="android:windowSplashScreenIconBackgroundColor">#004d28</item>
    </style>

</resources>
```

Key attributes you can customise:

- `android:windowSplashScreenBackground`: Solid background colour for the splash screen (can also reference `@color/splash_background_color`).
- `android:windowSplashScreenAnimatedIcon`: The drawable displayed in the centre of the screen. This can be a static drawable, a vector drawable, an `animation-list`, or an `animated-vector`.
- `android:windowSplashScreenAnimationDuration`: Duration of the icon animation in milliseconds (recommended maximum is `1000` ms).
- `android:windowSplashScreenIconBackgroundColor`: Optional circular background colour placed directly behind the splash icon.

:::note[Icon Masking and Safe Zone]
Android 12+ crops the splash icon into a circle at the centre of the screen, following the same proportions as [Android Adaptive Icons](/docs/tutorials/android-adaptive-icons/). Keep your logo inside the inner circular safe zone so edges are not clipped.
:::

### 3. Add the Splash Icon Drawable

Create `res/drawable/splash_screen_animateable_icon.xml`. This can be an animated vector drawable or a simple `animation-list` displaying your app icon:

```xml title="res/drawable/splash_screen_animateable_icon.xml"
<?xml version="1.0" encoding="utf-8"?>
<animation-list xmlns:android="http://schemas.android.com/apk/res/android"
    android:oneshot="true">
    <item android:drawable="@mipmap/icon" android:duration="600" />
</animation-list>
```

You can also point `android:windowSplashScreenAnimatedIcon` directly to a static vector drawable or mipmap resource if you do not need an animation.

---

## Android 11 and Earlier (API 30 and Below)

To display a custom splash screen on devices running Android 11 or earlier alongside the Android 12+ configuration above, add a base `res/values/styles.xml` file in your `res` directory. Android 12+ devices will automatically use `values-v31/styles.xml`, while older devices will fall back to `values/styles.xml`.

```xml title="res/values/styles.xml"
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.NoShadow" parent="android:style/Theme.NoTitleBar">
        <item name="android:windowBackground">@drawable/splash_background</item>
    </style>
</resources>
```

You can then define `res/drawable/splash_background.xml` using any of the approaches below.

### Centred Application Icon

To centre your application icon over a solid background colour, create `res/drawable/splash_background.xml`:

```xml title="res/drawable/splash_background.xml"
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:drawable="@color/splash_background_color" />
    <item>
        <bitmap
            android:gravity="center"
            android:src="@mipmap/icon" />
    </item>
</layer-list>
```

Define the background colour in `res/values/colors.xml`:

```xml title="res/values/colors.xml"
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="splash_background_color">#ff0000</color>
</resources>
```

### Custom Image

To display a custom bitmap image, add `splash_image.png` into your density-specific `drawable-*` folders (such as `drawable-hdpi`, `drawable-xhdpi`, `drawable-xxhdpi`, `drawable-xxxhdpi`) and reference it in `res/drawable/splash_background.xml`:

```xml title="res/drawable/splash_background.xml"
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:drawable="@color/splash_background_color" />
    <item>
        <bitmap
            android:gravity="center"
            android:src="@drawable/splash_image" />
    </item>
</layer-list>
```

For density bucket sizing guidelines, see the [Android screen compatibility guide](https://developer.android.com/guide/topics/large-screens/support-different-screen-sizes).

### Vector Drawables

A `VectorDrawable` is a scalable vector graphic defined in XML. You can use a vector drawable for both Android 12+ (`android:windowSplashScreenAnimatedIcon`) and older Android splash backgrounds without bundling multiple density PNGs.

For example, create `res/drawable/splash_icon.xml` (adapted from the [Android Vector Drawable guide](https://developer.android.com/develop/ui/views/graphics/vector-drawable-resources)):

```xml title="res/drawable/splash_icon.xml"
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:height="24dp"
    android:width="24dp"
    android:viewportWidth="24.0"
    android:viewportHeight="24.0">
   <group
         android:name="rotationGroup"
         android:pivotX="10.0"
         android:pivotY="10.0"
         android:rotation="15.0" >
      <path
        android:name="vect"
        android:fillColor="#FF000000"
        android:pathData="M15.67,4H14V2h-4v2H8.33C7.6,4 7,4.6 7,5.33V9h4.93L13,7v2h4V5.33C17,4.6 16.4,4 15.67,4z"
        android:fillAlpha=".3"/>
      <path
        android:name="draw"
        android:fillColor="#FF000000"
        android:pathData="M13,12.5h2L11,20v-5.5H9L11.93,9H7v11.67C7,21.4 7.6,22 8.33,22h7.33c0.74,0 1.34,-0.6 1.34,-1.33V9h-4v3.5z"/>
   </group>
</vector>
```

This renders:

![](images/android-splashscreen-vectordrawable-example.png)

Reference it in `res/drawable/splash_background.xml` (for Android 11 and earlier) or directly as `android:windowSplashScreenAnimatedIcon` (for Android 12+):

```xml title="res/drawable/splash_background.xml"
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:drawable="@color/splash_background_color" />
    <item
        android:gravity="center"
        android:drawable="@drawable/splash_icon">
    </item>
</layer-list>
```

Using this method you can create fairly complex scalable images without adding much to your application size:

![](images/android-splashscreen-vectordrawable-example-screenshot.png)

---

<details>
<summary>Legacy approaches (Pre-AIR 33.1 / Modifying the AIR SDK)</summary>

### Legacy Approaches

:::warning
Do not use these approaches unless you are stuck on an older AIR SDK without `<resdir>` support. Modifying the AIR SDK directly or packaging splash resources in an ANE is deprecated and does not handle Android 12+ splash themes cleanly.
:::

#### Modifying the AIR SDK

Prior to `<resdir>` support, you had to edit the AIR SDK's internal `styles.xml` directly at `AIRSDK/lib/android/lib/resources/app_entry/res/values/styles.xml`:

```xml
<resources>
    <style name="Theme.NoShadow" parent="android:style/Theme.NoTitleBar">
        <item name="android:windowBackground">@drawable/splash_background</item>
    </style>
</resources>
```

and place `splash_background.xml` in `AIRSDK/lib/android/lib/resources/app_entry/res/drawable/` and `colors.xml` in `AIRSDK/lib/android/lib/resources/app_entry/res/values/`. To revert those changes, restore `styles.xml` to its default:

```xml
<resources>
    <style name="Theme.NoShadow" parent="android:style/Theme.NoTitleBar">
        <item name="android:windowContentOverlay">@null</item>
    </style>
</resources>
```

#### Resources in ANEs

Previously you could also package per-app splash screen resources using a [Custom Resources ANE](https://github.com/distriqt/ANE-CustomResources) by adding a fallback `splash_background.png` in the AIR SDK's `drawable/` folder and overriding it with density-specific folders (`drawable-mdpi` through `drawable-xxxhdpi`) inside the ANE. With `<resdir>`, this workaround is no longer required.

</details>
