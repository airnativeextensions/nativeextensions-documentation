---
title: "Clearing the Adobe Animate Cache"
sidebar_position: 4
---

Sometimes Adobe Animate holds onto cached versions of native extensions (ANEs) even after you replace or update the `.ane` file in your project. When this happens, a recent bug fix, new API, or extension update may not appear to take effect in your published build, or you may see unexpected compile and runtime behaviour from an older version of the extension.

Clearing Adobe Animate's cache forces Animate to unpack the updated `.ane` files fresh on the next build.

## Cache Folder Locations

Unless a custom path is configured, Adobe Animate stores extracted extension files in the following temporary cache folder:

- **macOS**:

```text
~/Library/Application Support/Adobe/<animate version>/<lang>/Configuration/tmp
```

- **Windows**:

```text
%LocalAppData%\Adobe\<animate version>\<lang>\Configuration\tmp
```

### Examples

- **macOS**:

```text
~/Library/Application Support/Adobe/Animate 2024/en_US/Configuration/tmp
```

- **Windows**:

```text
%LocalAppData%\Adobe\Animate 2024\en_US\Configuration\tmp
```

:::note[Finding your version and language folder]
Replace `<animate version>` with your installed version (for example, `Animate 2024`) and `<lang>` with your locale folder (for example, `en_US`). On macOS, `~/Library` is hidden by default in Finder: use **Go > Go to Folder...** (`Cmd + Shift + G`) and paste the path directly.
:::

## How to Clear the Cache

1. **Close Adobe Animate** completely so no files in the cache directory are locked or rewritten on exit.
2. Open the `Configuration/tmp` folder for your Adobe Animate version using the path above.
3. Either:
   - Delete the entire contents of the `tmp` folder, or
   - Remove only the specific cached extension folder inside `./Extensions/<extension-id>` (for example, `./Extensions/com.distriqt.PushNotifications` or `./Extensions/com.distriqt.Core`).
4. **Reopen Adobe Animate** and republish your application.

:::tip[Verify your extension paths and versions]
If an update still does not appear to take effect after clearing the cache, check your ActionScript **Library path** settings to make sure Animate is referencing the updated `.ane` file and not an older copy elsewhere on disk (see [Adding an Extension in Animate](/docs/tutorials/getting-started-animate/)). Using the [AIR Package Manager (`apm`)](https://apm.airsdk.dev) helps keep all extensions and dependencies updated in a single project directory.
:::
