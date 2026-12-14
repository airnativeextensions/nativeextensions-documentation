---
title: Android Adaptive Icons
---

Android 8.0 (API level 26) introduces adaptive launcher icons, which can display a variety of shapes across different device models. For example, an adaptive launcher icon can display a circular shape on one OEM device, and display a squircle on another device. Each device OEM provides a mask, which the system then uses to render all adaptive icons with the same shape. Adaptive launcher icons are also used in shortcuts, the Settings app, sharing dialogs, and the overview screen.


| | |
| --- | --- | 
| ![](images/NB_Icon_Mask_Shapes_Ext_01.gif) | ![](images/NB_Icon_Mask_Shapes_Ext_02.gif) |


You can control the look of your adaptive launcher icon by defining 2 layers, consisting of a background and a foreground. You must provide icon layers as drawables without masks or background shadows around the outline of the icon.


![](images/NB_Icon_Layers_3D_03_ext.gif)


More information:
- [Adaptive Icons](https://developer.android.com/guide/practices/ui_guidelines/icon_design_adaptive)
- [Design adaptive icons](https://medium.com/google-design/designing-adaptive-icons-515af294c783)



## Adobe AIR

Currently AIR does not generate adaptive icons automatically. You will most likely see your icon surrounded by a white area as in the icon on the left below. By adding adaptive icons we can make our AIR application a first class citzen with an icon that adapts with the OS. The icon on the right implements the adaptive icons approach contained here.

![](images/android-adaptive-icons.png)



There are two steps to adding adaptive icons to your application:

- Creating or generating the adaptive icon resources;
- Packaging these resources with your application.

There is no changes to the code of your application required, only the need to generate and package additional resources.


**Note: You should still package icons using the existing method in AIR (in the application descriptor) in order to correctly support older versions of Android that do not support adaptive icons (< v26)!**



Additionally if you want to enable "round" icons you need to add the `android:roundIcon` tag to your `application` node in the manifest additions:


```xml
<manifest android:installLocation="auto">

    <uses-sdk android:targetSdkVersion="28" />

    <!-- PERMISSIONS ETC -->

    <application 
        ...
        android:roundIcon="@mipmap/icon_round" 
        ...
    >

```

>
> You must only use the `android:roundIcon` attribute if you require a different icon asset for circular masks, if for example the branding of your logo relies on a circular shape.
>


## Generating Adaptive Icons

Adaptive icons use a foreground image and a background image or colour to create the icon.

The foreground image can contain transparency, whereas the background image should be opaque and fill the entire canvas edge-to-edge.

### Method 1: AIR-ImageScripts

:::tip[Recommended Approach]
Running the script locally requires a macOS machine with Xcode and ImageMagick 7+, though the generated files can be transferred afterwards. If you develop on Windows or Linux, or want to automate icon generation in CI, see [Generating Icons using GitHub Actions](/docs/tutorials/generating-icons-using-github-actions/).
:::

The quickest way to generate your Android adaptive icons (alongside your iOS `Assets.car`, launch storyboard, and classic AIR icons) is with the `generateIcons` script from the [AIR-ImageScripts repository](https://github.com/distriqt/AIR-ImageScripts).

Place your high-resolution (`1024x1024`) source layers in a directory (for example `resources/icons-src/`):

- `icon-foreground.png`: a transparent foreground icon with no background. Author at full visible framing; the script automatically applies the required 18dp Android adaptive outer margin (keep key artwork inside the central circular safe zone, roughly an 8-10% inset).
- `icon-background.png`: a filled edge-to-edge opaque background image (generally a solid colour) that covers the full 108dp layer canvas.
- `icon-monochrome.png` (optional): a single-colour transparent icon used for Android themed icons. The 18dp adaptive margin is also applied automatically.

Run `generateIcons` pointing at your source and output directories:

```bash
generateIcons -s resources/icons-src -o src
```

Alternatively, open a terminal in your source image directory and run the latest release directly with `curl`:

```bash
/bin/bash -c "$(curl -fsSL https://github.com/distriqt/AIR-ImageScripts/releases/latest/download/generateIcons)"
```

Once complete, the output directory (`out` by default, or the directory specified with `-o`) contains a `res` folder populated with:

- `mipmap-anydpi-v26/`: adaptive `icon.xml` and `icon_round.xml` definitions (including the monochrome layer)
- `mipmap-mdpi/` through `mipmap-xxxhdpi/`: density-bucket foreground, background, monochrome, legacy (`icon.png`), and round (`icon_round.png`) icons

For full dependency installation and CLI options, see [AIR-ImageScripts](ios-icons-assets-car.md#method-1-air-imagescripts). You can then package the generated `res` directory as described in the [Packaging](#packaging) section below.

### Method 2: Using Android Studio

If you prefer to create the Android resources manually, you can open a new project in Android Studio and launch the Image Asset tool.

- Launch Android Studio;
- Create a new project with an empty activity and fill in some dummy information for the project;
- Open the Android view in the Project explorer;
- Right click on the `res` folder and select *New > Image Asset*

![](images/android-adaptive-icons-launchimageassettool.png)


 
This will launch the tool:

- Select *Launcher Icons (Adaptive and Legacy)* from the icon type;
- Enter **`icon`** in the *Name* field. **It is important that you use this name to correctly integrate with AIR**;
- Set your foreground and background layers as per your requirements;
    - You can import an image for the foreground and background;
    - Scale images appropriately;
- Click next and finish the process.

![](images/android-adaptive-icons-imageassettool.png)


You should now have a list of resources in the *`res/mipmap-*`* folders:

![](images/android-adaptive-icons-resources.png)

These folders are the resources that you will need to package in the next section.

The following link contains an example of the resources we have used in some of our example applications.

- [Example Resources](resources/android/adaptive-icons-example-resources.zip)

The important file to note is the `mipmap-anydpi-v26/icon.xml`. This is the file that defines the adaptive icon layers as you see below:

```xml
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/icon_background"/>
    <foreground android:drawable="@mipmap/icon_foreground"/>
</adaptive-icon>
```

The other files are just the different sized image resources for the different device screen densities.






## Packaging 


There are several approaches you can take to package the resources you have created above with your application. The modern approach in AIR uses a "resources directory", a specific directory that you can inform AIR to treat as resources that should be added to your application package.

Simply place all the resources you created above into this resources directory and follow this guide on [adding the resources directory](https://airsdk.dev/docs/tutorials/platform/android/custom-resources) to your application. 

Summary:
- Create a directory called `res` (or similar) in your application source;
- Add your resources into this directory;
- Add the `<resdir>res</resdir>` node to your application descriptor;
- Package your application as normal.


<details>
<summary>Legacy approaches</summary>

### Legacy approaches 

The following methods have been used in the past prior to the ability of using the resources directory. 

:::warning
Do not use these approaches unless you cannot move to the new resources directory approach. These are deprecated and are no longer recommended.
:::

#### Resources in ANEs 

It is possible to to package your adaptive icon in a [Custom Resources ANE](https://github.com/distriqt/ANE-CustomResources). 

This has the advantage of not requiring modification of the AIR SDK, instead simply packaging an ANE with your application containing the adaptive icon. 

All that is required here is adding the resources created above to your custom resources extension and packaging that ANE with your application. Follow the directions in the repository link above to help create your custom resources extension, or contact us and we can create one for you.



#### Modifying the AIR SDK

The simplest method to give your AIR application an adaptive icon is to add your adaptive icon resources to the AIR SDK.

This method requires no creation of an ANE and similarly requires no changes to your code, however you will have to modify your version of the AIR SDK, for each application you package.

To get started open up the AIR SDK Android resources directory located at `AIRSDK/lib/android/lib/resources/app_entry/res/`. This directory contains all of the resources that AIR will package with your application.

Copy all the resources you generated earlier in the `mipmap` folders into the AIR SDK directory, being careful to merge any existing folders. Now repackage your application with the modified SDK and you should now see the adaptive icon.

</details>