---
title: "ld: unknown option"
---

When packaging an iOS AIR application, you may encounter a linker flag error similar to:

```text
Error occurred while packaging the application:
ld: unknown option: -ios_version_min
Compilation failed while executing : ld64
```

Modern Xcode toolchains can also produce similar `ld: unknown option` messages for newer flags such as `-platform_version` or `-ld_classic` when the AIR SDK linker and the configured iOS SDK are out of sync.

## Why This Happens

This error indicates a version mismatch between:

- The `ld64` linker bundled with your AIR SDK,
- The Xcode iOS SDK configured via `-platformsdk`, and
- The minimum iOS deployment target required by one or more native extensions.

## How to Fix It

1. **Update your AIR SDK**: Install a recent HARMAN AIR SDK that matches your Xcode toolchain. Check the [Recommended Build Environment](/docs/tutorials/build-environment/) guide for compatible AIR SDK and Xcode pairings.
2. **Specify a matching Xcode iOS SDK**: Ensure `-platformsdk` points to an up-to-date `iPhoneOS.sdk` rather than AIR's bundled default stubs or an outdated SDK copy. See [Custom iOS SDK Setup](/docs/tutorials/ios-sdk-custom/) for details.
3. **Verify `MinimumOSVersion`**: Check `InfoAdditions` in your application descriptor (`-app.xml`) to confirm `MinimumOSVersion` meets the minimum iOS version required by your extensions (if you use `apm`, run `apm generate app-descriptor` to keep this aligned).

:::note[Related linker error]
If the linker reports a missing Apple framework instead of an unknown flag, see [ld: framework not found](/docs/faqs/errors/ld-framework-not-found/).
:::
