---
title: IronSource
hide_title: true
slug: /ironsource/
---

![](images/hero.png)

>
> This extension is provided for **free**. If it helps you please consider sponsoring the developers to continue support and development of the extension:
>
> [:heart: Sponsor](https://github.com/sponsors/marchbold)
>
> This is not an official extension and is not endorsed or sponsored by ironSource.
>


# IronSource

ironSource is an AIR Native Extension to access the [Unity LevelPlay (ironSource)](https://www.is.com/) advertising mediation SDK for in-app monetisation.

We developed this extension so we can update it to match the latest native versions without waiting for updates from ironSource directly, which seem to be given a lower priority and lag behind the native SDKs.

:::info SDK Consolidation & Bundled Ad Quality
- Starting with **v5.2.0** (Android SDK `8.12.0` / iOS SDK `8.13.2`), the **Ad Quality SDK** is bundled and auto-initialized directly inside `com.distriqt.IronSource` — the standalone `com.distriqt.ironsource.AdQualitySDK` extension is retired and should be removed.
- AndroidX, Kotlin, Google Play Services, and third-party Android libraries are now declared directly via Gradle dependencies inside each extension (separate `androidx.*` and `com.distriqt.playservices.*` dependency ANEs are no longer required; optionally add `com.distriqt.IDFA` for Advertising ID / GAID support).
- Unity has sunset standalone ironSource Ads direct demand in favour of **Unity Ads** mediated through **Unity LevelPlay** — ensure you include the **UnityAds** (and/or other third-party) mediation adapter(s) in your build.
:::



#### Features

- Monetization - One of the industry’s largest in-app mediation platforms leveraging banners, interstitials, and rewarded video to drive revenue and user engagement.
- Single API interface - your code works across supported platforms with no modifications
- Sample project code and ASDocs reference
- Mediation:
  - AdMob
  - AppLovin
  - Chartboost
  - Digital Turbine
  - Facebook Audience
  - UnityAds
  - Vungle



## Documentation

The [documentation site](https://docs.airnativeextensions.com/docs/ironsource/) forms the best source of detailed documentation for the extension along with the [asdocs](https://docs.airnativeextensions.com/asdocs/ironsource/). 


Quick Example: 

```actionscript
IronSource.instance.init( Config.IRONSRC_APP_KEY, [ IronSource.REWARDED_VIDEO ] );

if (IronSource.instance.isRewardedVideoAvailable())
{
    IronSource.instance.showRewardedVideo();
}
```



## Native Extensions

The highest quality and widest range of Native Extensions for Adobe AIR

With many native extensions available, we are the largest provider of native extensions for AIR developers. 
Our mobile solutions allow developers to fast-forward development and focus on building great games and apps.

[https://airnativeextensions.com](https://airnativeextensions.com)



![](images/promo.png)
