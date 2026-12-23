---
title: "IntelliJ IDEA Out of Memory Errors"
---

When compiling or packaging an Adobe AIR application in IntelliJ IDEA, particularly for Android when including multiple native extensions, you may encounter a Java memory error similar to the following:

```text
Failed to package AIR application MyApp.apk:
dx tool failed:
UNEXPECTED TOP-LEVEL ERROR:
java.lang.OutOfMemoryError: GC overhead limit exceeded
    at java.util.Arrays.copyOf(Arrays.java:3181)
    at java.util.ArrayList.grow(ArrayList.java:261)
    at java.util.ArrayList.ensureExplicitCapacity(ArrayList.java:235)
    at java.util.ArrayList.ensureCapacityInternal(ArrayList.java:227)
    at java.util.ArrayList.add(ArrayList.java:458)
    at com.android.dx.ssa.Dominators$DfsWalker.visitBlock(Dominators.java:263)
    ...
```

You may also see a related message such as `java.lang.OutOfMemoryError: Java heap space` during compilation or Android packaging (including with newer AIR SDK builds using `d8` or Gradle).

## Why This Happens

Out of memory errors during packaging are caused by the Java Virtual Machine (JVM) running out of heap memory while converting and merging Java libraries from your ANEs into the Android package. As you add more extensions (such as Push Notifications, Adverts, Firebase, Facebook, or AndroidX / Play Services dependencies), the default heap limit configured in IntelliJ IDEA is often too small to complete packaging.

## How to Fix It

### 1. Increase the ActionScript & Flex Compiler Heap Size

Increase the memory allocated to the Java runtime used by IntelliJ IDEA to compile and package your AIR application:

1. Open IntelliJ IDEA **Settings** (Windows/Linux) or **Preferences / Settings** (macOS).
2. Navigate to **Build, Execution, Deployment > Compiler > ActionScript & Flex Compiler**.
3. Increase **Compiler heap size** to at least `512` or `1024` Mb (use `2048` Mb or higher if your project bundles many large ANEs).
4. Click **Apply** and **OK**, then rebuild and package your application.

<figure className="ane-figure">

![IntelliJ IDEA settings showing Build, Execution, Deployment > Compiler > ActionScript & Flex Compiler with the Compiler heap size field set to 512 Mb](../images/intellij-compiler-heap-size.png)

<figcaption>Configuring the ActionScript &amp; Flex Compiler Heap Size in IntelliJ IDEA</figcaption>
</figure>

### 2. Increase IntelliJ IDEA's Own Memory Settings (If Needed)

If IntelliJ IDEA itself becomes sluggish or reports low memory while running packaging tasks:

- Open **Help > Change Memory Settings** and raise the **Maximum Heap Size** (for example, `2048` MiB or `4096` MiB depending on your available system RAM), then restart IntelliJ IDEA.
- You can also review **Settings > Build, Execution, Deployment > Compiler > Shared build process heap size (Mbytes)** and raise it if the build process runs out of memory.

### 3. Verify You Are Using a 64-bit JDK

A 32-bit Java runtime cannot allocate large heap sizes and may still fail with out of memory errors (or refuse to start the compiler) after increasing the heap setting.

- Confirm your project SDK and system Java installation are **64-bit** by running `java -version` in a terminal.
- See the [Recommended Build Environment](/docs/tutorials/build-environment/) guide for compatible Java and AIR SDK versions.

### 4. Packaging From the Command Line (`adt`)

If you package outside IntelliJ IDEA (for example, from a terminal, Ant, or CI script), pass the `-Xmx` flag directly to Java when invoking `adt`:

```bash
java -Xmx2048m -jar /path/to/air-sdk/lib/adt.jar -package ...
```

:::tip[Still hitting memory or dex limits with many ANEs?]
Make sure you are not bundling duplicate or conflicting Android dependency ANEs in your project. We recommend using the [AIR Package Manager (`apm`)](https://apm.airsdk.dev) to manage your extensions and dependencies automatically so only compatible, required packages are included. You can also review [Dependency Extensions](/docs/faqs/packaging/dependency-extensions/) and [Adding an Extension in IntelliJ](/docs/tutorials/getting-started-intellij/) to verify your project setup.
:::
