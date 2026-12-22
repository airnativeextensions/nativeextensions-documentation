---
title: AppSettings
hide_title: true
slug: /appsettings/
---

![](images/hero.png)

# AppSettings

The [AppSettings](https://airnativeextensions.com/extension/com.distriqt.AppSettings) extension gives you an easy way to store and display user preferences/settings to your users. 

We provide complete guides to get you up and running with app settings quickly and easily.


### Features

- Save key-value defaults (`defaults` and `scopedDefaults`) using:
  - `SharedPreferences` on Android
  - `NSUserDefaults` on iOS, tvOS, and macOS
  - `SharedObject` fallback on unsupported platforms
- Store encrypted key-value strings in the Keychain on iOS, tvOS, and macOS
- Integrate with native application settings screens (`Settings.bundle` on iOS and AndroidX Preferences `SettingsActivity` on Android)
- Single API interface across supported platforms
- Sample project code and ASDocs reference

As with all our extensions you get access to a year of support and updates as we are 
continually improving and updating the extensions for OS updates and feature requests.


### Platform Support

| Feature | iOS | tvOS | macOS | Android | Default (`adl` / Windows / Linux) |
| --- | :---: | :---: | :---: | :---: | :---: |
| `defaults` / `scopedDefaults` | Yes | Yes | Yes | Yes | Yes (`SharedObject` fallback) |
| `keychain` | Yes | Yes | Yes | No | No |
| `settings` | Yes | No | No | Yes | No |



## Documentation

The [documentation site](https://docs.airnativeextensions.com/docs/appsettings) forms the best source of detailed documentation for the extension along with the [asdocs](https://docs.airnativeextensions.com/asdocs/appsettings).

If you are upgrading from the deprecated `com.distriqt.Application` extension, see the [Migration Guide](./migrating-from-application.mdx).

Quick Example: 

```actionscript title="AIR"
var value:String = AppSettings.service.defaults.getString( "IABTCF_TCString" );
```

More information here: 

[com.distriqt.AppSettings](https://airnativeextensions.com/extension/com.distriqt.AppSettings)


## License

You can purchase a license for using this extension:

- [airnativeextensions.com](https://airnativeextensions.com/)


![](images/promo.png)



