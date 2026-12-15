---
title: "ld: framework not found ..."
---

When packaging an iOS AIR application with native extensions, you may encounter a linker error similar to:

```text
Error occurred while packaging the application:
ld: framework not found ...
Compilation failed while executing : ld64
```

This error means the native extension links against an Apple framework that is not included in the default stub iOS SDK bundled with the AIR SDK, or requires a newer iOS SDK version than the one currently configured.

<figure className="ane-figure">

![Comparison showing default AIR iOS stub libraries failing with ld: framework not found versus specifying the Xcode iPhoneOS.sdk with -platformsdk to link all Apple frameworks successfully](../images/ios-platformsdk-linking.svg)

<figcaption>Resolving Missing Apple Frameworks with -platformsdk</figcaption>
</figure>

## How to Fix It

To resolve this error, point AIR's packager to a recent Xcode iOS SDK using the `-platformsdk` option.

### 1. Obtain a Recent Xcode iOS SDK

- **macOS**: Install or update [Xcode](https://developer.apple.com/xcode/) from the Mac App Store or the Apple Developer portal. The iOS SDK is located at:

```text
/Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS.sdk
```

- **Windows**: Copy the `iPhoneOS.sdk` directory from a macOS Xcode installation to your Windows machine and pass its local path to `-platformsdk`.

See the [Custom iOS SDK Setup](/docs/tutorials/ios-sdk-custom/) and [Recommended Build Environment](/docs/tutorials/build-environment/) tutorials for full setup instructions and tested Xcode / AIR SDK versions.

### 2. Pass `-platformsdk` When Packaging

#### Command Line (`adt`)

Include the `-platformsdk` argument pointing to your `iPhoneOS.sdk` directory:

```bash
adt -package -target ipa-app-store \
    -provisioning-profile ./myProfile.mobileprovision \
    -storetype pkcs12 -keystore ./Certificates.p12 \
    -storepass XXX \
    myApp.ipa myApp-app.xml Main.swf \
    -extdir ext/ \
    -platformsdk /Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS.sdk
```

#### IDE Packaging Settings

If you package from an IDE (IntelliJ IDEA, VS Code ActionScript & MXML, Adobe Animate, or Flash Builder), set the **Apple iOS SDK** / **Platform SDK** path in your iOS packaging configuration to the same `iPhoneOS.sdk` path.

:::tip[Still seeing the error after setting `-platformsdk`?]
Verify that your installed Xcode version is recent enough for the extension's required Apple frameworks (check the extension's changelog) and that you are running a compatible HARMAN AIR SDK listed in [Build Environment](/docs/tutorials/build-environment/).
:::
