# Core module

Use `salt-core` for platform utilities. The [UI module](/en/program/salt-ui/ui) includes it as a dependency.

```kotlin
implementation("io.github.moriafly:salt-core:<TAG>")
```

## OS {#os}

`OS` is a sealed type describing the current platform. Read `OS.current`. Since 3.1, the constructors and `copy()` of the version-bearing platform types are internal.

### Platform types {#platform-types}

<span id="平台类型"></span>

| Type | Version data |
| --- | --- |
| `OS.Android` | `versionSdk`; `versionSdkMinor` on Android 16 and later, 0 on older versions |
| `OS.Windows` | `windowsBuild` |
| `OS.MacOS` | Version string and build number |
| `OS.Linux` | `version` for the kernel and `distro` for the distribution if available |
| `OS.IOS`, `OS.Unknown` | Platform marker |

### Read the current platform {#current-platform}

<span id="获取当前平台"></span>

```kotlin
import com.moriafly.salt.core.os.OS

val currentOS = OS.current

// Or handle each platform in a when expression
when (val os = OS.current) {
    is OS.Android -> println("Android API ${os.versionSdk}")
    is OS.Windows -> println("Windows Build ${os.windowsBuild}")
    is OS.MacOS -> println("macOS ${os.version} (${os.build})")
    is OS.Linux -> println("Linux")
    is OS.IOS -> println("iOS")
    is OS.Unknown -> println("Unknown platform")
}
```

### Check the platform {#platform-checks}

<span id="平台判断方法"></span>

```kotlin
// Platform checks
OS.isAndroid()  // Is Android
OS.isWindows()  // Is Windows
OS.isMacOS()    // Is macOS
OS.isLinux()    // Is Linux
OS.isIOS()      // Is iOS
OS.isUnknown()  // Unknown platform

// Windows, macOS, or Linux
OS.isDesktop()
```

### Run conditionally {#conditional-execution}

<span id="条件执行"></span>

```kotlin
// Run code on a specific platform
val isAndroid12OrAbove = OS.ifAndroid { it.versionSdk >= OS.Android.ANDROID_12 }

val isWindows11 = OS.ifWindows { it.isAtLeastWindows11() }

// Custom predicate
val isMacOS14OrLater = OS.ifMacOS {
    val major = it.version.substringBefore('.').toIntOrNull()
    major != null && major >= 14
}
```

### Android version constants {#android-version-constants}

<span id="android-版本常量"></span>

```kotlin
OS.Android.ANDROID_6      // API 23
OS.Android.ANDROID_7      // API 24
OS.Android.ANDROID_7_1    // API 25
OS.Android.ANDROID_8      // API 26
OS.Android.ANDROID_8_1    // API 27
OS.Android.ANDROID_9      // API 28
OS.Android.ANDROID_10     // API 29
OS.Android.ANDROID_11     // API 30
OS.Android.ANDROID_12     // API 31
OS.Android.ANDROID_12_V2  // API 32
OS.Android.ANDROID_13     // API 33
OS.Android.ANDROID_14     // API 34
OS.Android.ANDROID_15     // API 35
OS.Android.ANDROID_16     // API 36
OS.Android.ANDROID_17     // API 37
```

### Windows version constants {#windows-version-constants}

<span id="windows-版本常量"></span>

```kotlin
// Windows 10 Version
OS.Windows.WINDOWS_10_1607   // Build 14393
OS.Windows.WINDOWS_10_1703   // Build 15063
OS.Windows.WINDOWS_10_1709   // Build 16299
OS.Windows.WINDOWS_10_1803   // Build 17134
OS.Windows.WINDOWS_10_1809   // Build 17763
OS.Windows.WINDOWS_10_1903   // Build 18362
OS.Windows.WINDOWS_10_1909   // Build 18363
OS.Windows.WINDOWS_10_2004   // Build 19041
OS.Windows.WINDOWS_10_20H2   // Build 19042
OS.Windows.WINDOWS_10_21H1   // Build 19043
OS.Windows.WINDOWS_10_21H2   // Build 19044
OS.Windows.WINDOWS_10_22H2   // Build 19045

// Windows 11 Version
OS.Windows.WINDOWS_11_21H2   // Build 22000
OS.Windows.WINDOWS_11_22H2   // Build 22621
OS.Windows.WINDOWS_11_23H2   // Build 22631
OS.Windows.WINDOWS_11_24H2   // Build 26100
OS.Windows.WINDOWS_11_25H2   // Build 26200

// Windows Server
OS.Windows.WINDOWS_SERVER_2016    // Build 14393
OS.Windows.WINDOWS_SERVER_2019    // Build 17763
OS.Windows.WINDOWS_SERVER_2022    // Build 20348
```

### Check the Windows version {#windows-version-checks}

<span id="windows-版本检查"></span>

```kotlin
val isWindows11 = OS.ifWindows { it.isAtLeastWindows11() }
val isWindows11_23H2OrLater = OS.ifWindows {
    it.windowsBuild >= OS.Windows.WINDOWS_11_23H2
}
```

### Example {#example}

<span id="实际应用示例"></span>

```kotlin
@Composable
fun PlatformAdaptiveUI() {
    when {
        OS.isAndroid() -> {
            // Android-specific UI
            AndroidMaterialUI()
        }
        OS.isDesktop() -> {
            // Desktop (Windows, macOS, or Linux)
            DesktopNativeUI()
        }
        OS.isIOS() -> {
            // iOS-specific UI
            IOSCupertinoUI()
        }
    }
}

// Gate a feature on the Android API level
@Composable
fun NotificationSettings() {
    val supportsNotificationChannels = OS.ifAndroid {
        it.versionSdk >= OS.Android.ANDROID_8
    }

    if (supportsNotificationChannels) {
        // Show notification channel settings (Android 8.0+)
        NotificationChannelSettings()
    }
}
```

## UnstableSaltCoreApi {#unstablesaltcoreapi}

`@UnstableSaltCoreApi` marks APIs that may change across versions. Callers must opt in.

```kotlin
@UnstableSaltCoreApi
```

### Opt-in example {#opt-in-example}

<span id="使用示例"></span>

```kotlin
@UnstableSaltCoreApi
fun experimentalFeature() {
    // Experimental implementation
}

// Callers must opt in
@OptIn(UnstableSaltCoreApi::class)
fun myFunction() {
    experimentalFeature()
}
```

## Dependencies {#dependencies}

<span id="依赖引入"></span>

Use matching artifact versions and check platform compatibility in [Installation](/en/program/salt-ui/getting-started/installation).

```kotlin
// Core module only
implementation("io.github.moriafly:salt-core:<TAG>")

// Desktop
implementation("io.github.moriafly:salt-core-desktop:<TAG>")

// Android
implementation("io.github.moriafly:salt-core-android:<TAG>")
```
