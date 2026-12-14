---
title: Icons, Launch Storyboards and the Assets Catalog
---

From iOS 11, Apple requires application icons to be packaged inside a compiled asset catalogue (`Assets.car`) in the root directory of your application rather than relying solely on loose icon PNGs.

:::note
The `Assets.car` file is required for iOS 11+ when using AIR SDK v28+.
:::

Additionally, from iOS 13, Apple requires a launch screen storyboard for all App Store submissions. Legacy `Default.png` launch images are no longer accepted.


Contents:
- [Method 1: Command Line](#method-1-air-imagescripts)
- [Method 2: Using Xcode](#method-2-using-xcode)
- [Method 3: Online Tool](#method-3-online-tool)
- [Packaging Asset Catalog](#packaging-asset-catalog)
- [Simple Launch Screen](#simple-launch-screen)
- [Supporting previous versions of iOS](#supporting-previous-versions-of-ios)


## Creating the Asset Catalogue


### Method 1: AIR-ImageScripts

:::tip[Recommended Approach]
Running the script locally requires a macOS machine with Xcode and ImageMagick 7+, though the generated files can be transferred afterwards. If you develop on Windows or Linux, or want to automate icon generation in CI, see [Generating Icons using GitHub Actions](/docs/tutorials/generating-icons-using-github-actions/).
:::

This is the method we prefer as it is simpler to create and update than manually dragging files into Xcode. The script downloads the required Xcode asset templates, resizes your icon and launch screen images appropriately, and calls the Xcode utilities to generate `Assets.car`, `LaunchScreen.storyboardc`, classic AIR icons, and Android adaptive icon resources.

The script is available in the [AIR-ImageScripts repository](https://github.com/distriqt/AIR-ImageScripts).

#### Dependencies

Install ImageMagick (version 7 or newer):

```bash
brew install imagemagick
```

You also need Xcode installed along with the Xcode command line tools (Xcode 15 or 16 is currently recommended):

```bash
xcode-select --install
```

:::note[Xcode Build Location Setting]
Open Xcode and check `Settings` / `Locations` / `Advanced` and select `Legacy`. This ensures the output of the asset catalogue is written to the expected location.
:::

#### Source Images

Create up to four base icon images in a source directory (for example `resources/icons-src/`), all at high resolution (we suggest `1024x1024`):

- `icon-foreground.png`: a transparent icon with no background, layered over the background and centred on the launch image. For Android adaptive icons, the required 18dp outer margin is applied automatically, so author at full visible framing and keep key artwork inside the central circular safe zone (~8-10% inset).
- `icon-background.png`: a filled edge-to-edge image used as the background of adaptive icons and the launch image (generally a solid colour).
- `icon-monochrome.png`: similar to the foreground icon, but monochrome so the OS can tint it to match the user's theme on Android and iOS. The 18dp adaptive margin is also applied automatically.
- `icon-dark.png`: a dedicated dark image used as the dark mode icon on iOS.

Optionally, you can also provide a `launch.png` image (for example `2048x2048` or `2400x2400`) if you want full control over the launch screen. If omitted, the script generates a launch screen automatically by centring `icon-foreground.png` over `icon-background.png`.

#### Running `generateIcons`

Download the `generateIcons` script from the [AIR-ImageScripts releases](https://github.com/distriqt/AIR-ImageScripts/releases) and place it on your `PATH`, then run it pointing at your source and output directories:

```bash
generateIcons -s resources/icons-src -o src
```

Alternatively, place your source images in a directory, open a terminal there, and run the latest release directly with `curl`:

```bash
/bin/bash -c "$(curl -fsSL https://github.com/distriqt/AIR-ImageScripts/releases/latest/download/generateIcons)"
```

All available CLI options:

```bash
Usage: generateIcons
Options:
  -s, --source DIR        Source directory (default: current directory)
  -o, --output DIR        Output directory (default: out)
      --asset-version VER AIR asset format: 51.5 or legacy (default: 51.5)
  -f, --foreground FILE   Icon foreground layer image with transparency (default: icon-foreground.png)
  -b, --background FILE   Icon background layer image (default: icon-background.png)
  -m, --monochrome FILE   Icon monochrome image (default: icon-monochrome.png)
  -d, --dark FILE         Dark mode icon image (default: icon-dark.png)
  -i, --icon FILE         Override layered icon image (default: icon.png)
  -a, --alt FILE          Alternate icon image
  -l, --launch FILE       Launch screen image (default: launch.png)
  -c, --color COLOR       Fill background colour (default: none)
  -h, --help              Display this help message
```

#### AIR Asset Versions

By default (`--asset-version 51.5`), the script generates assets for **AIR 51.5 and newer**, using `air_splash.imageset`. For earlier AIR SDKs, pass `--asset-version legacy`, which uses `splash_landscape.imageset` and `splash_portrait.imageset` instead:

```bash
generateIcons --source resources/icons-src --output src
generateIcons --source resources/icons-src --output out-legacy --asset-version legacy
```

:::info[Template Cache]
If you run `generateIcons` inside a git repository, add `.air-icon-generation-assets-*/` to your `.gitignore` so downloaded Xcode templates are not committed.
:::

#### Outputs

Once complete, the output directory (`out` by default, or the directory specified with `-o`) contains:

- `Assets.car`: compiled iOS asset catalogue (light, dark, and tinted app icons plus launch image)
- `LaunchScreen.storyboardc`: compiled iOS launch screen storyboard
- `icons`: classic AIR icon images (`icon16x16.png` through `icon1024x1024.png`)
- `res`: Android adaptive (`mipmap-anydpi-v26`), themed monochrome, legacy, and round icon resources

Copy these into your application source directory (or output directly to `src/` with `-o src`).

You can reference the `icons` directory in your application descriptor by adding the following:

```xml
<icon>
    <image16x16>icons/icon16x16.png</image16x16>
    <image29x29>icons/icon29x29.png</image29x29>
    <image32x32>icons/icon32x32.png</image32x32>
    <image36x36>icons/icon36x36.png</image36x36>
    <image40x40>icons/icon40x40.png</image40x40>
    <image48x48>icons/icon48x48.png</image48x48>
    <image57x57>icons/icon57x57.png</image57x57>
    <image58x58>icons/icon58x58.png</image58x58>
    <image60x60>icons/icon60x60.png</image60x60>
    <image72x72>icons/icon72x72.png</image72x72>
    <image76x76>icons/icon76x76.png</image76x76>
    <image80x80>icons/icon80x80.png</image80x80>
    <image87x87>icons/icon87x87.png</image87x87>
    <image114x114>icons/icon114x114.png</image114x114>
    <image120x120>icons/icon120x120.png</image120x120>
    <image128x128>icons/icon128x128.png</image128x128>
    <image144x144>icons/icon144x144.png</image144x144>
    <image152x152>icons/icon152x152.png</image152x152>
    <image167x167>icons/icon167x167.png</image167x167>
    <image180x180>icons/icon180x180.png</image180x180>
    <image512x512>icons/icon512x512.png</image512x512>
    <image1024x1024>icons/icon1024x1024.png</image1024x1024>
</icon>
```

For Android adaptive icon support, add `<resdir>res</resdir>` to your application descriptor at the same level as `<android>` (outside the `<android>` node; see [Android Adaptive Icons](/docs/tutorials/android-adaptive-icons/) and [Android Resources](/docs/tutorials/android-resources/) for details).

### Method 2: Using Xcode

:::note
You will need a macOS machine with Xcode for this method to generate the `Assets.car` file
:::

Firstly you will need to open Xcode and create a new application

- Start a new project and select **App** under the iOS section (or tvOS section if you are creating this file for a tvOS application). In older versions of Xcode this template was called **Single View App**. If creating a launch storyboard as well, set **Interface** to **Storyboard**.

![](images/ios-assets-car-xcode-1.png)

- Fill Product Name, Organization Name and Organization Identifier (no specific names required).

![](images/ios-assets-car-xcode-2.png)

- Save the project 
- In the left hand panel select the `Assets.xcassets` file

![](images/ios-assets-car-xcode-3.png)

- Select the `AppIcon`

![](images/ios-assets-car-xcode-4.png)


- Add all the required versions of the AppIcon

![](images/ios-assets-car-xcode-5.png)


- Include the required AIR SDK splash assets by dragging the `air_splash.imageset` folder from `AIRSDK/lib/aot/res` into the `Assets.xcassets` panel in Xcode, beneath `AppIcon`.

:::note[Earlier AIR SDKs]
If you are using an AIR SDK version prior to 51.5, drag and drop `splash_landscape.imageset` and `splash_portrait.imageset` from `AIRSDK/lib/aot/res` into the Xcode Assets panel instead.
:::

- Build the project ( Product -> Build).
- Right-click on your ‘.app’ -> Show in finder.
- Right click on your ‘.app’ -> Show package contents.
- Now copy `Assets.car` and package with AIR application.


>
> **If you want to include a launch storyboard see [here](./ios-launchscreens.md).**
>




### Method 3: Online tool

:::warning
We do not recommend using third-party online `Assets.car` generators. They omit required AIR SDK assets (such as `air_splash.imageset`), do not include a launch storyboard, and can cause your application to crash at launch depending on your AIR SDK version and license.

If you develop on Windows or Linux without a local macOS machine, use our [Generating Icons using GitHub Actions](/docs/tutorials/generating-icons-using-github-actions/) guide instead to build a valid `Assets.car` and `LaunchScreen.storyboardc` automatically on GitHub's macOS runners.
:::



## Packaging Asset Catalog

The `Assets.car` file must be placed at the root of your application, this means alongside your `swf` and other application content. 

You do this by ensuring that it is in the root of your applications source and selected as a single file in your application package.


## Simple Launch Screen

To simplify migration to launch storyboards we have created a simple storyboard that pulls an image from your `Assets.car` and aspect fills it to the screen. You will add a single image to your `Assets.car` alongside your application icons. 

The AIR Image Scripts process above should have generated this launch screen for you.


Download this zip file and extract the `LaunchScreen.storyboardc`. Add it to your application and ensure it is packaged at the root level of your application alongside your `Assets.car`. 

- [LaunchScreen.storyboardc.zip](resources/ios/LaunchScreen.storyboardc.zip)

:::note
`LaunchScreen.storyboardc` is a directory but will appear as a "file" (package) on macOS
:::

Add the following to the `InfoAdditions` node in your application descriptor:

```xml
<key>UILaunchStoryboardName</key>
<string>LaunchScreen</string>
```

That is all, you have now implemented a launch storyboard.




## Launch images

:::note
Legacy `Default.png` launch images are deprecated and no longer accepted by Apple for App Store submissions. Use a compiled `LaunchScreen.storyboardc` and `Assets.car` as described above instead.
:::


### Supporting previous versions of iOS


You must also make sure that you include the icons in your application using the icon tags in the application descriptor xml. 
This ensures that older versions of iOS still have the correct icons packaged and that other platforms still have the appropriate app icons.



