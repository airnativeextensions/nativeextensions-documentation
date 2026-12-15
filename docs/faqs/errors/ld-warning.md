---
title: "ld: warning"
---

When packaging an iOS AIR application, `ld64` often outputs warning lines during linking, such as:

```text
ld: warning: ARM function not 4-byte aligned
```

```text
ld: warning: ignoring duplicate libraries: '-lc++'
```

```text
ld: warning: object file (...) was built for newer 'iOS' version (13.0) than being linked (12.0)
```

:::info[Most linker warnings do not fail packaging]
Linker warnings (`ld: warning:`) do not stop `adt` from producing your `.ipa` when no `ld: error:` or `Compilation failed` lines are present. Optimisation and duplicate-library warnings are safe to ignore, but deployment-target warnings (`built for newer 'iOS' version`) should still be addressed by raising `MinimumOSVersion` to avoid crashes on older devices.
:::

## Common Linker Warnings

- **`ARM function not 4-byte aligned`**: An internal optimisation notice from `ld64`. Safe to ignore.
- **`ignoring duplicate libraries` / `duplicate -l...`**: Multiple extensions reference the same standard Apple system library (such as `-lc++` or `-lz`), and the linker automatically deduplicates them. Safe to ignore.
- **`built for newer 'iOS' version (...) than being linked (...)`**: An extension was compiled against a newer minimum iOS version than the `MinimumOSVersion` currently declared in your application descriptor. While linking may still succeed, you should update `MinimumOSVersion` in `InfoAdditions` (or run `apm generate app-descriptor`) so your app does not crash on older iOS devices.

## When to Take Action

If packaging actually fails, scroll past the `ld: warning:` lines and look for the `ld: error:` or `ld: framework not found` message near the end of the output:

- [ld: framework not found](/docs/faqs/errors/ld-framework-not-found/)
- [ld: unknown option](/docs/faqs/errors/ld-unknown-option/)
- [iOS SDK Versions](/docs/tutorials/ios-sdk-versions/)
