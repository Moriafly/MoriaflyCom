# SaltUI

<span id="开始使用"></span>
<span id="先决条件"></span>
<span id="简介"></span>
<span id="模块"></span>
<span id="兼容性"></span>

SaltUI is a Compose Multiplatform component library for Android, iOS, and Desktop. It provides a shared theme, settings rows, screen layouts, menus, sheets, and backdrop effects.

## Get started {#getting-started}

1. [Install SaltUI](/en/program/salt-ui/getting-started/installation) and wrap your first screen in `SaltTheme`.
2. [Set up your theme](/en/program/salt-ui/foundations/theme) with light and dark colors, typography, spacing, and shapes.
3. [Build a screen](/en/program/salt-ui/screen) with a title bar, scrollable content, and settings sections.

## Find a component or guide {#guides}

| To do this | Read |
| --- | --- |
| Build settings, input, and selection rows | [Items](/en/program/salt-ui/components/items) |
| Choose a button, text component, or card | [Primitives](/en/program/salt-ui/components/primitives) |
| Show actions, a context menu, or a dropdown | [Popup menus](/en/program/salt-ui/components/popup-menu) |
| Ask for confirmation or present a temporary task | [Overlays and dialogs](/en/program/salt-ui/components/overlays), [Sheet](/en/program/salt-ui/sheet) |
| Add glass to a button or floating control | [Glass](/en/program/salt-ui/foundations/glass) |
| Apply a shared backdrop to screens and cards | [Material](/en/program/salt-ui/foundations/material) |
| Manage back and forward navigation | [Navigation](/en/program/salt-ui/navigation) |
| Build long lists and snapped scrolling | [Scrolling and lists](/en/program/salt-ui/guides/scrolling) |
| Set up Android edge-to-edge or native desktop windows | [Android](/en/program/salt-ui/platforms/android), [Desktop](/en/program/salt-ui/desktop) |
| Adapt to the space available in a window | [Adaptive windows](/en/program/salt-ui/adaptive-window) |
| Check an API by name | [UI module index](/en/program/salt-ui/ui), [Core](/en/program/salt-ui/core), [Modifiers and utilities](/en/program/salt-ui/reference/utilities) |

## Versions {#versions}

The docs follow the development source. The current menu and Glass examples were reviewed against [commit `3cb7cbf`](https://github.com/Moriafly/SaltUI/tree/3cb7cbfcec37f906698afb1221b91c78dac33e0f), which sets the version to `3.1.0-alpha02`. Check your chosen version's [compatibility table](https://github.com/Moriafly/SaltUI#compatibility) and [release notes](https://github.com/Moriafly/SaltUI/releases) before using an unstable API. The [installation guide](/en/program/salt-ui/getting-started/installation#modules) lists the Maven coordinates.

## Run the sample {#resources}

From the [SaltUI checkout](https://github.com/Moriafly/SaltUI), run `./gradlew :desktopApp:run` or `gradlew.bat :desktopApp:run` on Windows. Open **Popup menus**, **Glass**, or **Sheet** from the sample home screen.

The [shared sample source](https://github.com/Moriafly/SaltUI/tree/main/shared) is used by the [Android](https://github.com/Moriafly/SaltUI/tree/main/androidApp), [iOS](https://github.com/Moriafly/SaltUI/tree/main/iosApp), and [Desktop](https://github.com/Moriafly/SaltUI/tree/main/desktopApp) entry points. For UI copy and localization conventions, see the [text and translation standard (Chinese)](/standards/tdts).

## Design references {#design-references}

- WinUI puts control selection, APIs, and its Gallery sample together. SaltUI's [overlay table](/en/program/salt-ui/components/overlays#dialogs) follows that pattern to distinguish commands, confirmations, and modal tasks. [WinUI menu documentation](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/menus)
- The Compose Material 3 guide walks through the trigger, expanded state, dismissal, and rendered result. SaltUI's [action menu example](/en/program/salt-ui/components/popup-menu#action-menu) follows the same sequence. [Compose Material 3 menu guide](https://developer.android.com/develop/ui/compose/components/menu)
- SwiftUI groups commands, context menus, and nested menus by use. SaltUI's [input guidance](/en/program/salt-ui/components/popup-menu#anchor) covers each trigger and explains how desktop and mobile present submenus. [SwiftUI menus and commands](https://developer.apple.com/documentation/swiftui/menus-and-commands)
