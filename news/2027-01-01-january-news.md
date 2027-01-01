---
slug: 2027-01
title: January 2027
description: January 2027 Extension Updates
image: images/adobeair.png
authors: [ marchbold ]
tags: [newsletter, application, display, systeminfo, appsettings, applifecycle, pushnotifications, dialog, inappbilling, googleidentity, firebase]
---

> Application ANE deprecation, Firebase SDK v13 updates & Firestore security fix, and direct Gradle dependency evolution.

Happy New Year, and welcome to the January 2027 update! Thank you to everyone for your support throughout 2026; we are looking forward to another great year ahead. 

December was a massive month for the distriqt AIR Native Extension ecosystem, featuring major architectural changes, dependency modernisations, and critical security updates. We have formally deprecated the monolithic `Application` ANE in favour of four modular, focused extensions, moved closer to completing our transition to direct Gradle dependencies, and published major SDK updates across Firebase, Google Identity, PushNotifications, and InAppBilling.

Later this month we'll also share a **2026 Year in Review & 2027 Roadmap** along with a short community survey to help shape what we build next.


Key focus:
- **Application ANE Deprecation**: Unbundling `com.distriqt.Application` into four modern extensions (`Display`, `SystemInfo`, `AppSettings`, and `AppLifecycle`).
- **Firebase v13.0 & Firestore Security Advisory**: Major SDK updates on Android and iOS, alongside an urgent iOS Cloud Firestore SSL certificate patch.
- **Direct Gradle Dependencies Evolution**: Finalising the phase-out of redundant dependency ANEs in favour of native Gradle integration.
- **StoreKit 2 & Platform Bumps**: Introducing StoreKit 2, win-back offers, and iOS Simulator support in InAppBilling while raising baseline platform requirements to Android API 24+, iOS 15.0+, and macOS 12.0+.

:::note[Extension Updates]
- [PushNotifications v17.4.0](https://github.com/airnativeextensions/ANE-PushNotifications/releases/tag/v17.4.0) - Firebase Android BoM v35.2.0 and iOS v13.2.0 SDK updates, minimum platform version bumps, and callback safety guards.
- [Dialog v9.2.0](https://github.com/airnativeextensions/ANE-Dialog/releases/tag/v9.2.0) - Added Unity plugin support, migrated Android dependencies to direct Gradle, and updated UI libraries.
- [InAppBilling v19.1.2](https://github.com/airnativeextensions/ANE-InAppBilling/releases/tag/v19.1.2) - Integrated StoreKit 2 with fallback, win-back offers, iOS Simulator support, Android One-Time Products, and Swift macOS integration.
- [GooglePlayServices v32.5.1](https://github.com/airnativeextensions/ANE-GooglePlayServices/releases/tag/v32.5.1) - Resolved iOS static library filename casing and target build output configuration.
- [GoogleIdentity v9.0.0](https://github.com/airnativeextensions/ANE-GoogleIdentity/releases/tag/v9.0.0) - Updated Google Sign-In iOS SDK v10.1.0 with static wrapper and Android GoogleID SDK v1.2.1.
- [Firebase v13.0.0](https://github.com/airnativeextensions/ANE-Firebase/releases/tag/v13.0.0) - Major SDK release for Android BoM v35.2.0 / iOS v13.2.0 with essential Cloud Firestore security fix.
:::

{/* truncate */}

## News & Announcements

### [Migrating from the Deprecated Application Extension](https://docs.airnativeextensions.com/news/2026/12/22/application-extension-deprecation/)
![](images/application-safearea.png)

The legacy `com.distriqt.Application` extension has been officially deprecated. Over the years, `Application` became a catch-all ANE bundling display modes, cutouts, system information, key-value storage, keychain, native settings, and lifecycle events. To bring APIs in line with modern iOS and Android requirements (such as edge-to-edge window insets, AndroidX Preferences, and Gradle dependencies) while expanding desktop support, we have separated its functionality into four focused, modern extensions: `Display`, `SystemInfo`, `AppSettings`, and `AppLifecycle`.

Actionable steps:
- Uninstall `com.distriqt.Application` completely from your project before packaging the replacement extensions to prevent native symbol, lifecycle, and dependency conflicts.
- Upgrade to the [Master Collection](https://airnativeextensions.com/package/1) (your existing licence is automatically discounted at checkout) or migrate all used features across `Display`, `SystemInfo`, `AppSettings`, and `AppLifecycle` in a single pass.

Read the full migration guide: [Migrating from the Deprecated Application Extension](https://docs.airnativeextensions.com/news/2026/12/22/application-extension-deprecation/)



---

### [Evolution of AIR Dependencies](https://docs.airnativeextensions.com/news/2026/12/15/evolution-of-dependency-extensions/)
![](images/airpackagemanager.png)

We are completing the final phase of our transition to direct Gradle dependency declarations across our AIR native extension catalogue. With AIR's native Gradle support in modern AIR SDK builds, our main extensions now declare their Android library trees directly, eliminating the need for redundant shared dependency ANEs such as `androidx.*` while `apm` handles clean installation automatically.

Actionable steps:
- Allow `apm` to manage your project dependencies so redundant dependency ANEs are automatically pruned as main extensions update.
- Retain core shared extensions like `com.distriqt.Core`, Firebase core, and Google Play Services Base/Licensing where native helper code is still required.

Read the full guide: [Evolution of AIR Extension Dependencies](https://docs.airnativeextensions.com/news/2026/12/15/evolution-of-dependency-extensions/)

---

### [Generating AIR App Icons using GitHub Actions](https://docs.airnativeextensions.com/news/2026/12/14/generating-icons-using-github-actions/)
![](images/image.png)

Automate iOS and Android icon and launch screen generation for your Adobe AIR apps directly on GitHub Actions with no local macOS machine required. We have released the `distriqt/AIR-ImageScripts@v2` action, enabling developers on Windows, Linux, or macOS to automatically compile production-ready iOS `Assets.car`, launch storyboards, classic AIR PNGs, and Android adaptive icon resources from clean layered source artwork.

Actionable steps:
- Add `distriqt/AIR-ImageScripts@v2` to your CI pipeline to compile asset catalogues and storyboards automatically on `macos-latest` runners.
- Use the automated Pull Request workflow pattern to commit generated icon assets directly back to your repository when source artwork changes.

Read the step-by-step tutorial: [Generating AIR App Icons using GitHub Actions](https://docs.airnativeextensions.com/news/2026/12/14/generating-icons-using-github-actions/)

---

## Important Notices

:::danger Critical Security Update: Cloud Firestore on iOS
Google has identified compromised intermediate Certificate Authority (CA) certificates affecting the Firebase Apple SDK for Cloud Firestore. Because affected client SDKs bundle root certificate authority sets, unpatched iOS builds may fail to detect certificate revocations, making them vulnerable to man-in-the-middle (MitM) attacks.

**Required Action:** If your application uses Cloud Firestore on iOS, you must immediately upgrade to [Firebase v13.0.0](https://github.com/airnativeextensions/ANE-Firebase/releases/tag/v13.0.0), rebuild, and publish an updated application release to the Apple App Store.
:::

:::info Minimum Platform Version Bumps
To align with underlying native SDK changes (including Firebase Android BoM v35.2.0 and iOS v13.2.0), the minimum platform requirements across several updated extensions have been raised:
- **Android**: `minSdkVersion` 24 (Android 7.0+)
- **iOS / tvOS**: `MinimumOSVersion` 15.0
- **macOS**: 12.0
:::

---

## Extension Updates

### PushNotifications

![](images/notifications.png)

- [PushNotifications v17.4.0](https://github.com/airnativeextensions/ANE-PushNotifications/releases/tag/v17.4.0)
- [Documentation](https://docs.airnativeextensions.com/docs/pushnotifications/)

PushNotifications has been updated to support the latest Firebase SDK releases across Android (BoM v35.2.0, Messaging v26.0.2) and iOS (v13.2.0). This release also updates package descriptors to enforce `com.distriqt.Core` v7.9.x and adds defensive guards against unhandled callbacks during context disposal.

#### Updates
- Updated Firebase Android SDK to BoM v35.2.0 (Messaging v26.0.2, In-App Messaging v23.0.0) and iOS SDK to v13.2.0.
- Raised minimum platform baselines to Android API 24, iOS 15.0, and macOS 12.0.
- Invalidated authorisation status timers on iOS during extension disposal and guarded async FCM task callbacks against null contexts on Android.
- Fixed Firebase In-App Messaging event serialisation on iOS when `campaignName` is `nil`.

---

### Dialog

![](images/dialog-colour-picker.png)

- [Dialog v9.2.0](https://github.com/airnativeextensions/ANE-Dialog/releases/tag/v9.2.0)
- [Documentation](https://docs.airnativeextensions.com/docs/dialog/)

Dialog v9.2.0 introduces initial Unity plugin cross-platform support alongside the AIR extension. On Android, transitive dependency extensions have been replaced with direct Gradle dependencies, native libraries (Toasty `1.5.2`, ColorPickerView `2.5.0`) have been updated, and UI thread handling for number pickers has been corrected.

#### Updates
- Added Unity cross-platform wrapper and native interface implementations for Android, iOS, and tvOS.
- Replaced transitive Android extension dependencies with direct Gradle dependency declarations.
- Updated iOS/tvOS implementations to use centralised core logging and topmost active view controller presentation.
- Resolved an Android UI threading issue when displaying the native number picker dialog.

---

### InAppBilling

![](images/inappbilling.png)

- [InAppBilling v19.1.2](https://github.com/airnativeextensions/ANE-InAppBilling/releases/tag/v19.1.2)
- [Documentation](https://docs.airnativeextensions.com/docs/inappbilling/)

InAppBilling received a major feature upgrade in v19.1.1 followed by maintenance fix v19.1.2. The extension now supports StoreKit 2 with automatic StoreKit 1 fallback, win-back offers, iOS Simulator execution with `-lSwiftCompatSim` flags, and Android One-Time Product offer retrieval and purchase flows.

#### Updates
- Integrated StoreKit 2 with StoreKit 1 fallback and added win-back offer support across iOS and macOS.
- Added iOS Simulator support for local debugging of in-app purchases.
- Added Android One-Time Product offer flow to retrieve and purchase discounts, rentals, and pre-orders.
- Updated Huawei ProGuard/R8 consumer wildcards and aligned `com.distriqt.Core` APM dependency to `7.9.x`.

```actionscript
import com.distriqt.extension.inappbilling.InAppBilling;
import com.distriqt.extension.inappbilling.PurchaseRequest;
import com.distriqt.extension.inappbilling.SubscriptionOffer;
import com.distriqt.extension.inappbilling.SubscriptionOfferRequest;

if (InAppBilling.isSupported)
{
    // Initiate purchase flow with product and offer details
    var request:PurchaseRequest = new PurchaseRequest()
        .setProductId( productId )
        .setSubscriptionOfferRequest(
            new SubscriptionOfferRequest()
                .setSubscriptionOffer( offer )
        );
}
```

---

### GooglePlayServices

![](images/googleplayservices.png)

- [GooglePlayServices v32.5.1](https://github.com/airnativeextensions/ANE-GooglePlayServices/releases/tag/v32.5.1)

This maintenance release resolves iOS build packaging issues related to static library filename case sensitivity.

#### Updates
- Fixed static library filename casing issues on iOS build targets.
- Ensured Xcode output paths are correctly configured per build target.

---

### GoogleIdentity

![](images/google.png)

- [GoogleIdentity v9.0.0](https://github.com/airnativeextensions/ANE-GoogleIdentity/releases/tag/v9.0.0)
- [Documentation](https://docs.airnativeextensions.com/docs/googleidentity/)

GoogleIdentity v9.0.0 updates underlying native authentication SDKs on both platforms. On iOS, the Google Sign-In SDK is updated to v10.1.0 using a dedicated static wrapper to eliminate conflicts with Firebase libraries.

#### Updates
- Updated Android GoogleID SDK to v1.2.1 (Auth v22.0.0, Credentials v1.6.0, Kotlin v2.4.0) and Firebase Core dependency to 36.2.x.
- Updated iOS Google Sign-In SDK to v10.1.0 wrapped in a custom static library wrapper.
- Added Android consumer ProGuard rules to preserve extension entry points during code shrinking.

---

### Firebase

![](images/firebase.png)

- [Firebase v13.0.0](https://github.com/airnativeextensions/ANE-Firebase/releases/tag/v13.0.0)
- [Documentation](https://docs.airnativeextensions.com/docs/firebase/)

Firebase v13.0.0 is a major SDK update upgrading Android to BoM v35.2.0 and iOS to v13.2.0. This release increases baseline platform requirements to Android API 24 and iOS 15.0, adds consumer ProGuard rules, and delivers a critical SSL security fix for Cloud Firestore on iOS.

#### Updates
- Updated Firebase SDKs to Android BoM v35.2.0 and iOS v13.2.0.
- Patched iOS Cloud Firestore root certificate bundle to address compromised intermediate CA certificates.
- Redacted sensitive credentials and API keys from native logs across Auth and Core.
- Resolved memory leaks and thread lifecycle issues in Firestore, Performance, RemoteConfig, and Crashlytics.

---

![](images/adobeair.png)

## Further Information

As always, thank you for your continued support of distriqt and the AIR developer community. Your feedback and contributions help us keep these extensions up to date and running smoothly across platforms.

- Browse the full extension catalogue and [Master Collection](https://airnativeextensions.com/package/1) at [airnativeextensions.com](https://airnativeextensions.com)
- For full documentation and setup guides, visit [docs.airnativeextensions.com](https://docs.airnativeextensions.com)
- Join the AIR community discussions and get support at [github](https://github.com/airsdk/Adobe-Runtime-Support/)
- Publicly available extensions at [airnativeextensions](https://github.com/airnativeextensions)
- [Support](https://github.com/sponsors/marchbold) my ongoing involvement in the community

Stay tuned for more updates next month! 