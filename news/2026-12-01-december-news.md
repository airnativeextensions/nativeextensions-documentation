---
slug: 2026-12
title: December 2026
description: December 2026 Extension Updates
image: images/adobeair.png
authors: [ marchbold ]
tags: [newsletter, pushnotifications, scanner, googleplayservices, core, adverts]
---

> Adding macOS Push Notifications support, Firebase SDK updates, and major mediation dependency upgrades.

November brings exciting cross-platform enhancements to the AIR Native Extensions ecosystem. Most notably, Push Notifications now features public support for macOS desktop applications via APNs, supported by underpinning updates to Core. Additionally, Google Play Services and Adverts Mediation received key SDK dependency upgrades across both Android and iOS platforms.

Key focus:
- Public macOS APNs push notification support in Push Notifications.
- Core extension support for macOS application delegates and Windows HWND helpers.
- Updated Firebase SDKs to Android BOM v35.2.0 and iOS v13.2.0.
- Updated Adverts Mediation network SDKs including AppLovin, IronSource, Meta, and Unity Ads.

:::note Extension Updates
- [PushNotifications v17.3.0](https://github.com/airnativeextensions/ANE-PushNotifications/releases/tag/v17.3.0) - Public macOS push notification support, Android image-loading fixes, and OneSignal iOS crash resolution
- [Core v7.9.0](https://github.com/airnativeextensions/ANE-Core/releases/tag/v7.9.0) - macOS application delegate and notification events forwarding, alongside Windows HWND helpers
- [GooglePlayServices v32.5.0](https://github.com/airnativeextensions/ANE-GooglePlayServices/releases/tag/v32.5.0) - Firebase Android SDK BOM v35.2.0 and iOS SDK v13.2.0 updates
- [Adverts-Mediation v11.2.0](https://github.com/airnativeextensions/ANE-Adverts-Mediation/releases/tag/v11.2.0) - SDK and adapter updates for AppLovin, DigitalTurbine, Meta, IronSource, Mintegral, Pangle, Unity Ads, and Vungle
- [Scanner v6.0.8](https://github.com/airnativeextensions/ANE-Scanner/releases/tag/v6.0.8) - Consumer ProGuard rules, manual installation documentation updates, and Android Gradle dependency fixes
:::

<!-- truncate -->

## Important Notices

:::info Dependency & SDK Requirements
- **apm v2.3+**: Required to handle the application descriptor additions and APNs environment entitlements for macOS push notifications.
- **Core v7.9+**: Required dependency for Push Notifications to support the centralised notification system and delegates on macOS.
- **Minimum Target SDKs**: Firebase and major ad mediation networks now require a minimum of **Android API 24** and **iOS 15.0** (or iOS 13.0 depending on the specific ad network).
:::

## Extension Updates

---

![](images/notifications.png)

### PushNotifications

[PushNotifications v17.3.0](https://github.com/airnativeextensions/ANE-PushNotifications/releases/tag/v17.3.0) | [Documentation](https://docs.airnativeextensions.com/docs/pushnotifications/)

Introduces public macOS desktop support for Apple Push Notification service (APNs), extending push notification workflows to desktop AIR apps. This release also resolves background image-loading issues on Android and payload crashes on iOS when using OneSignal.

#### Updates

- Added macOS push notification support via APNs, including application descriptor additions and APNs entitlements.
- Implemented optimised asset image loading on Android with worker fixes for API 30 and lower.
- Corrected background thread context calls for `Notifications.setContext` on Android.
- Resolved an iOS crash triggered under specific conditions when handling OneSignal payloads.
- Added documentation for sending notifications using OneSignal.

```actionscript
// Registering for push notifications on macOS uses the same standard API as iOS and Android
if (PushNotifications.isSupported)
{
    PushNotifications.service.addEventListener(
        PushNotificationEvent.REGISTER_SUCCESS, 
        pushNotification_registerSuccessHandler
    );
    PushNotifications.service.registerForPushNotifications();
}
```

---

### Core

[Core v7.9.0](https://github.com/airnativeextensions/ANE-Core/releases/tag/v7.9.0) | [Documentation](https://docs.airnativeextensions.com/docs/core/)

Provides core runtime updates to support macOS delegate event forwarding and enhanced native window handling on Windows.

#### Updates

- Implemented macOS application delegate and notification handling, forwarding launch, URL, and notification events.
- Added HWND window handle access and additional helpers to the Windows extension context.
- Updated logging events and extension context support on Windows desktop.

---

![](images/googleplayservices.png)

### GooglePlayServices

[GooglePlayServices v32.5.0](https://github.com/airnativeextensions/ANE-GooglePlayServices/releases/tag/v32.5.0) | [Documentation](https://docs.airnativeextensions.com/docs/googleplayservices/)

Upgrades internal Firebase dependencies to the latest platform SDK releases while increasing minimum platform deployment baselines.

#### Updates

- Updated Firebase Android SDK to BOM v35.2.0 and iOS SDK to v13.2.0 across Core, Messaging, AdIdSupport, and OnDeviceConversion dependencies.
- Updated Cloud Messaging SDK to v17.4.0.
- Raised minimum SDK requirements to Android API 24 and iOS 15.0 for Firebase Core and Messaging.

---

![](images/admob.png)

### Adverts-Mediation

[Adverts-Mediation v11.2.0](https://github.com/airnativeextensions/ANE-Adverts-Mediation/releases/tag/v11.2.0) | [Documentation](https://docs.airnativeextensions.com/docs/adverts/)

Updates all supported ad mediation partner SDKs and adapters to their latest releases while aligning minimum deployment targets.

#### Updates

- Updated AppLovin SDK to Android v13.6.4 and iOS v13.6.4.
- Updated DigitalTurbine Exchange adapters to Android v8.4.7.1 and iOS v8.5.0.0.
- Updated Meta (Facebook Audience Network) adapters to Android v6.22.0.1 and iOS v6.22.1.0.
- Updated IronSource adapters to Android v9.7.0.0 and iOS v9.7.0.0.0.
- Updated Mintegral adapters to Android v17.1.81.1 and iOS v8.1.8.0.
- Updated Pangle adapters to Android v8.3.0.4.0 and iOS v8.4.0.5.0.
- Updated Unity Ads adapters to Android v4.21.0.0 and iOS v4.21.0.0.
- Updated Vungle adapters to Android v7.7.9.0 and iOS v7.7.8.0.
- Aligned baseline deployment requirements across adapters to Android API 24 and iOS 13.0 / 15.0.

---

![](images/scanner-viewport.png)

### Scanner

[Scanner v6.0.8](https://github.com/airnativeextensions/ANE-Scanner/releases/tag/v6.0.8) | [Documentation](https://docs.airnativeextensions.com/docs/scanner/)

Maintenance update resolving Android dependency issues and updating build configurations.

#### Updates

- Resolved an Android Gradle dependency issue in v6.0.8.
- Added consumer ProGuard rules for Android build optimization.
- Updated manual installation integration guide documentation.

---

![](images/adobeair.png)

## Further Information

As always, thank you for your continued support of distriqt and the AIR developer community. Your feedback and contributions help us keep these extensions up to date and running smoothly across platforms.

- For full documentation and setup guides, visit [docs.airnativeextensions.com](https://docs.airnativeextensions.com)
- Join the AIR community discussions and get support at [github](https://github.com/airsdk/Adobe-Runtime-Support/)
- Publicly available extensions at [airnativeextensions](https://github.com/airnativeextensions)
- [Support](https://github.com/sponsors/marchbold) my ongoing involvement in the community

Stay tuned for more updates next month!