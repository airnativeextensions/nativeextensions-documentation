---
title: "Error: The native extension context could not be created"
---

When initialising a native extension at runtime, you may encounter an error similar to the following:

```text
Error: The native extension context could not be created
    at com.distriqt.extension.vibration::Vibration()
    at com.distriqt.extension.vibration::Vibration$/createInstance()
    at com.distriqt.extension.vibration::Vibration$/get isSupported()
```

This error means the AIR runtime could not instantiate the native side of the extension. It is almost always caused by a packaging, descriptor, platform, or missing dependency issue.

<figure className="ane-figure">

![Four-step diagnostic checklist for the native extension context could not be created error: verify target platform, check application descriptor extensionID, confirm ANE packaging, and check required dependency ANEs and device logs](../images/context-create-checklist.svg)

<figcaption>Diagnosing Extension Context Creation Failures</figcaption>
</figure>

## Common Causes & Fixes

### 1. Unsupported Target Platform or Simulator

Many native extensions only provide native implementations for mobile platforms (Android and iOS) and include a default stub or no implementation for desktop ADL or simulators.

- Test on a physical device rather than desktop ADL or an unsupported simulator.
- Check `isSupported` before calling platform-specific APIs where supported by the extension.

### 2. Missing `<extensionID>` in the Application Descriptor

Ensure the extension's exact ID (and the IDs of all its required dependencies) are declared in your `-app.xml` application descriptor:

```xml
<?xml version="1.0" encoding="utf-8" ?>
<application xmlns="http://ns.adobe.com/air/application/51.1">

    <!-- OTHER DESCRIPTOR INFORMATION -->

    <extensions>
        <extensionID>com.distriqt.Core</extensionID>
        <extensionID>com.distriqt.Vibration</extensionID>
    </extensions>

</application>
```

:::tip[Automate descriptor updates with `apm`]
If you manage extensions with `apm`, run `apm generate app-descriptor` to keep `<extensionID>` entries, Android manifest additions, and iOS `InfoAdditions` automatically in sync.
:::

### 3. Extension Not Packaged in the Build

Even if the `.ane` is linked during ActionScript compilation, it must also be packaged into the final application bundle:

- **Command line (`adt`)**: Verify the directory containing all `.ane` files is passed via `-extdir`.
- **IDEs (IntelliJ IDEA, VS Code, Adobe Animate, Flash Builder)**: Open your platform packaging settings and confirm the extension is checked to be packaged with the target platform.

See the [Adding an Extension](/docs/tutorials/getting-started/) tutorial for step-by-step packaging instructions.

### 4. Missing Dependency Extensions or Native Initialisation Errors

If a required shared dependency extension (such as `com.distriqt.Core`) is missing or mismatched, the native library may fail to load when creating the context.

- Review the extension's **Add the Extension** guide and [Dependency Extensions](/docs/faqs/packaging/dependency-extensions/) to ensure all required dependencies are included.
- If all packaging and descriptor checks pass, inspect the native device output using the [Viewing Device Logs](/docs/tutorials/device-logs/) tutorial to see the underlying Android/iOS initialisation error.
