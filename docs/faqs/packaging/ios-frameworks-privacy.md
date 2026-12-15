---
title: "iOS Dynamic Frameworks, Swift & Privacy Manifests"
sidebar_position: 3
---

Modern iOS SDKs increasingly rely on dynamic frameworks, Swift libraries, and Apple's privacy manifest files (`PrivacyInfo.xcprivacy`). Unlike traditional static libraries compiled directly into an ANE, these assets must be packaged at specific locations inside your `.ipa` bundle so that AIR can code-sign them and Apple's App Store Connect validation passes cleanly.

<figure className="ane-figure">

![Anatomy of a packaged iOS AIR IPA bundle showing how assets/ios/Frameworks, extension ANEs, and PrivacyInfo.xcprivacy are linked, embedded, and signed by adt into Payload/MyApp.app](../images/ios-packaging-bundle.svg)

<figcaption>How iOS Dynamic Frameworks, ANEs, and Privacy Manifests Are Packaged</figcaption>
</figure>


## Dynamic Frameworks

Many third-party iOS SDKs (such as Facebook, RevenueCat, Bugsnag, Singular, and AdMob mediation adapters) are distributed as dynamic `.framework` bundles rather than static archives. Because dynamic frameworks are loaded at runtime, they must be embedded in a `Frameworks/` folder at the root of your packaged iOS application so that `adt` can sign them with your Apple certificate.

### Packaging with `apm` (Recommended)

When you install an extension with `apm` that requires iOS dynamic frameworks, `apm` automatically places them inside `assets/ios/Frameworks/`:

```text
.
├── assets/
│   └── ios/
│       └── Frameworks/
│           └── [required .framework / .dylib files]
├── ane/
│   └── [extension .ane files]
└── project.apm
```

Include the **contents** of `assets/ios` at the root of your iOS package:

- **Command line (`adt`)**: Use `-C assets/ios .` when packaging so `Frameworks/` lands at the root of the `.app` bundle:

```bash
adt -package -target ipa-app-store \
    -provisioning-profile ./myProfile.mobileprovision \
    -storetype pkcs12 -keystore ./Certificates.p12 \
    -storepass XXX \
    myApp.ipa myApp-app.xml Main.swf \
    -C assets/ios . \
    -extdir ane/ \
    -platformsdk /Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS.sdk
```

- **IDEs**: Add the `assets/ios` folder contents to your iOS package contents so that `Frameworks/` is placed at the top level of the packaged `.ipa`.

:::tip[Reference `assets/ios` directly]
Point your build configuration directly at `assets/ios` rather than copying frameworks into another folder. Whenever you run `apm update`, updated frameworks are picked up automatically on your next build.
:::

### Manual Setup

If you manage extensions manually, create a `Frameworks` directory at the root of your iOS package and copy every `.framework` directory (and any `.dylib` files) supplied in each extension's `Frameworks` folder into it.

### Common Dynamic Framework Pitfalls

- **Launch crash (`dyld: Library not loaded: @rpath/...`)**: Usually means `Frameworks/` was nested inside `assets/ios/Frameworks/` in the `.ipa` instead of sitting at `Payload/<App>.app/Frameworks/`, or a required framework was omitted.
- **App Store rejection (`ITMS-90087` / Unsupported Architectures)**: Happens if simulator slices (`x86_64` or simulator `arm64`) are packaged into an App Store build. Always use the release device frameworks supplied by `apm` or the extension's GitHub Release.
- **Bitcode rejection in Xcode 16+**: Older third-party dynamic frameworks occasionally contained legacy bitcode. Updating extensions via `apm update` pulls updated frameworks with bitcode stripped.


## Swift & SwiftUI Extensions

Many Apple frameworks (such as StoreKit 2 and SwiftUI) and modern third-party iOS SDKs are written in Swift. When packaging Swift-based extensions with AIR:

1. **Set `MinimumOSVersion` to `13.0` or higher (and still follow extension library requirements)**: Apple began shipping the Swift ABI runtime inside iOS starting with iOS 12.2, and most modern SDKs target iOS 13+. Setting `MinimumOSVersion` in `InfoAdditions` avoids legacy pre-ABI-stability Swift shims and prevents runtime launch errors on older OS versions. However, targeting iOS 13+ does not remove extension-specific library requirements: always include any Swift runtime or compatibility libraries (`*.dylib` / `*.framework`) listed by an extension's setup guide (or packaged automatically into `assets/ios/Frameworks/` by `apm`) regardless of your deployment target.
2. **Use a matching Xcode iOS SDK and AIR SDK**: Swift linking requires `-platformsdk` pointing to a recent `iPhoneOS.sdk` paired with a compatible AIR SDK. See [Recommended Build Environment](/docs/tutorials/build-environment/) and [ld: framework not found](/docs/faqs/errors/ld-framework-not-found/) for setup details.
3. **iOS Simulator debugging**: Recent distriqt extensions include iOS Simulator Swift compatibility support so Swift-based ANEs can be debugged directly in the iOS Simulator when using a recent AIR SDK.


## Privacy Manifests (`PrivacyInfo.xcprivacy`)

Apple requires apps and commonly used third-party SDKs to declare usage of **Required Reason APIs** (such as `UserDefaults`, file timestamps, system boot time, and disk space) as well as tracking/data collection metadata in a `PrivacyInfo.xcprivacy` property list file.

Missing declarations typically result in App Store Connect warnings or rejections:

- **`ITMS-91053: Missing API declaration`**: Your app binary or a linked library calls a Required Reason API without a matching entry in `PrivacyInfo.xcprivacy`.
- **`ITMS-91061: Missing privacy manifest`**: A commonly used third-party SDK embedded in your app does not include its own `PrivacyInfo.xcprivacy` file.

### Third-Party SDK Manifests

Modern distriqt extensions and their bundled dynamic frameworks include upstream `PrivacyInfo.xcprivacy` files directly inside their framework/resource bundles. If you receive an `ITMS-91061` notice for an SDK you use via an ANE, run `apm outdated` and `apm update` to ensure you are packaging the latest extension release.

### App-Level `PrivacyInfo.xcprivacy`

In addition to SDK manifests, you should include an app-level `PrivacyInfo.xcprivacy` file at the root of your iOS application package (alongside `Info.plist` and `Frameworks/`) to declare Required Reason APIs used by the AIR runtime and your application.

Below is a minimal starting template declaring common Required Reason APIs (`UserDefaults` and `FileTimestamp`):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>NSPrivacyTracking</key>
	<false/>
	<key>NSPrivacyTrackingDomains</key>
	<array/>
	<key>NSPrivacyCollectedDataTypes</key>
	<array/>
	<key>NSPrivacyAccessedAPITypes</key>
	<array>
		<dict>
			<key>NSPrivacyAccessedAPIType</key>
			<string>NSPrivacyAccessedAPICategoryUserDefaults</string>
			<key>NSPrivacyAccessedAPITypeReasons</key>
			<array>
				<string>CA92.1</string>
			</array>
		</dict>
		<dict>
			<key>NSPrivacyAccessedAPIType</key>
			<string>NSPrivacyAccessedAPICategoryFileTimestamp</string>
			<key>NSPrivacyAccessedAPITypeReasons</key>
			<array>
				<string>C617.1</string>
			</array>
		</dict>
	</array>
</dict>
</plist>
```

:::warning[Tailor the manifest to your app]
Review Apple's [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api) documentation and adjust `NSPrivacyTracking`, `NSPrivacyCollectedDataTypes`, and `NSPrivacyAccessedAPITypes` to accurately reflect your own application's behaviour.
:::

Package `PrivacyInfo.xcprivacy` at the root of your iOS app (for example by placing it inside `assets/ios/PrivacyInfo.xcprivacy` or passing it directly in your `adt` command / IDE package contents).


## Verifying Your Packaged `.ipa`

Before uploading to App Store Connect, you can inspect the packaged `.ipa` archive from a terminal to confirm `Frameworks/` and `PrivacyInfo.xcprivacy` are placed at the exact root of the `.app` bundle:

```bash
unzip -l myApp.ipa | grep -E "Frameworks/|PrivacyInfo.xcprivacy"
```

You should see paths directly under `Payload/<YourApp>.app/`:

```text
Payload/MyApp.app/PrivacyInfo.xcprivacy
Payload/MyApp.app/Frameworks/ThirdPartySDK.framework/...
```
