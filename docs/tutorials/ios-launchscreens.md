---
title: Launchscreen
---

From iOS 13, Apple requires a launch screen storyboard for all iOS App Store submissions. You can no longer rely on legacy `Default.png` launch images.

This guide shows how to create a launch storyboard using our automated scripts or directly in Xcode.

Contents:

- [Method 1: Using a script](#method-1)
- [Method 2: Using Xcode](#method-2)
  - [Centered Icon](#centered-icon)
  - [Full Screen Image](#full-screen-image)
  - [Build](#build)
- [Adding to AIR](#adding-to-air)


## Method 1

:::tip[Recommended Approach]
Use the `AIR-ImageScripts` generator (locally on macOS or via GitHub Actions) to build your `Assets.car` and `LaunchScreen.storyboardc` automatically without configuring Xcode manually.
:::

This method uses our script and a prebuilt storyboard that displays a launch image from your `Assets.car` scaled to fill the screen while maintaining its aspect ratio (your image may be cropped on some devices depending on its resolution and aspect ratio).

We have included these instructions as part of the [Icons, Launch Storyboards and the Assets Catalog](ios-icons-assets-car.md#method-1-air-imagescripts) guide. If you develop on Windows or Linux, or want to automate asset generation in CI, see [Generating Icons using GitHub Actions](/docs/tutorials/generating-icons-using-github-actions/).


## Method 2 

This method uses Xcode directly.

:::note
You will need a macOS machine with Xcode for this method to generate the `Assets.car` file
:::

As this process is tightly integrated with generating the `Assets.car` (asset catalogue) containing your application icons, we will go through adding the icons first.

Firstly you will need to open Xcode and create a new application

- Start a new project and select **App** under the iOS section (or tvOS section if you are creating this file for a tvOS application), and set **Interface** to **Storyboard**. (In older versions of Xcode, this template was called **Single View App**.)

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


Now you have added the application icons we move onto adding the launch storyboard. For this we have included 2 guides:

- A full-screen image, which scales to fill the screen;
- A centred image (such as the application icon);




### Centered Icon 

Firstly we need to add the image resource to your asset catalogue. 

- In the left hand panel select the `Assets.xcassets` file 
- Right click below the `AppIcon` and select *New Image Set*: 

![](images/ios-launchscreens-centered-icon-1.png)

- Name the image set something like `LaunchIcon`
- Populate the set with your image, here we have just used the distriqt app icon: 

![](images/ios-launchscreens-centered-icon-2.png)



- Select the `LaunchScreen.storyboard` in the left hand panel:

![](images/ios-launchscreens-centered-icon-3.png)


- Bring up the Library, either by selecting it in the menu or pressing `cmd - shift - L`, then find the Image View and add it to your view: 

![](images/ios-launchscreens-centered-icon-4.png)


- In the right hand panel select the attributes tab and select your image set you added previously as the "Image":

![](images/ios-launchscreens-centered-icon-5.png)


- Your image should appear in the image view:

![](images/ios-launchscreens-centered-icon-6.png)


- Lastly, we need to add some *constraints* to align the image to the centre. Select the constraints icon in the bottom right of the main view and select "Horizontally in Container", "Vertically in Container", then click "Add Constraints" to add these constraints.

![](images/ios-launchscreens-centered-icon-7.png)

### Full Screen Image

To display a full-screen background image instead of a centred icon:

- Add your launch image as a new Image Set in `Assets.xcassets` (as in the steps above, for example `LaunchImage`).
- Open `LaunchScreen.storyboard` and add an **Image View** to the main view.
- In the **Attributes Inspector**, set **Image** to your `LaunchImage` image set and set **Content Mode** to **Aspect Fill**.
- Open the **Add New Constraints** menu in the bottom right, uncheck **Constrain to margins**, set top, bottom, leading, and trailing constraints to `0` against the superview, and click **Add 4 Constraints**.

### Build

- Build the project (Product -> Build).
- Right-click on your `.app` -> Show in Finder.
- Right-click on your `.app` -> Show Package Contents.
- Locate the following:
  - `Assets.car`
  - `LaunchScreen.storyboardc`

:::note
`LaunchScreen.storyboardc` is a directory, though it appears as a package file on macOS.
:::

## Adding to AIR

Once you have completed your storyboard and added the application icons you can add these to your AIR application.

- Copy `Assets.car` and `LaunchScreen.storyboardc` and package with AIR application at the root level of your application.

- Add the following to your info additions in your application descriptor:

```xml
<key>UILaunchStoryboardName</key>
<string>LaunchScreen</string>
```

i.e.:

```xml
<iPhone>
    <InfoAdditions><![CDATA[            
        <!-- ... -->
        <key>UILaunchStoryboardName</key>
        <string>LaunchScreen</string>
    ]]></InfoAdditions>
</iPhone>
```


