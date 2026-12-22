### 2026.12.22 [v1.0.1]

```
Cross-platform stability and API alignment update for the AppSettings extension. This release wires separate shared `defaults` and `scopedDefaults` stores across all platforms, aligns defaults change events (`keyvalue:changed`), enables `AppSettings.isSupported` for the `SharedObject` fallback on default platforms, removes transitive Android extension dependencies in favour of Gradle dependencies (requiring `com.distriqt.Core` `7.9.x`), and adds a migration guide for users moving from the deprecated `com.distriqt.Application` extension.

> This update requires:
> - **Android**: API level `23+` (Android 6.0+)
> - **iOS / tvOS**: `15.0+`
> - **macOS**: `12.0+`

### Updates

- feat(android): remove transitive Android extension dependencies in favour of Gradle dependencies (https://docs.airnativeextensions.com/docs/faqs/packaging/dependency-extensions/)
- feat(default): return true for AppSettings.isSupported
- fix: wire shared defaults and scopedDefaults separation across all platforms
- fix: align defaults change event code to keyvalue:changed across platforms
- fix: dispose sub-controllers and listeners cleanly across Android, AS3, and default
- fix(as3): compare event type against ErrorEvent.ERROR in listener forwarding
- fix(android): guard queued SharedPreferences callbacks after disposal
- fix(android): implement SettingsController.save() via SharedPreferences commit
- fix(android): align keychain FRE return types and fix keychain_get delegation
- fix(ios,tvos,macos): fix inverted nil check in defaults and settings remove
- fix(ios,tvos,macos): fix keychain SecItemUpdate query and remove plaintext value logging
- fix(ios,tvos,macos): return platform-specific implementation string on Apple targets
- fix(macos): explicitly import DTAPSTTag.h in AppSettings.m
- build(ios,tvos): bump minimum iOS and tvOS deployment targets to 15.0
- build(macos): bump MACOSX_DEPLOYMENT_TARGET to 12.0 and remove deprecated bitcode flags
- docs: update API documentation and add migration guide from Application extension
```

### 2026.10.08 [v1.0.0]

```
Initial release of the AppSettings extension which includes the User Defaults / Settings and Keychain functionality from the deprecated Application extension.

This initial release brings this functionality up-to-date using the modern approaches for Android Preferences and iOS User Defaults. It also includes support for tvOS and macOS.

### Updates

- feat(android): implementation of defaults, and settings
- feat(ios): implementation of defaults, keychain and settings
- feat(tvos): implementation of defaults, keychain and settings
- feat(macos): implementation of defaults, keychain and settings
- feat(default): fallback to AIR shared object on unsupported platforms
```

