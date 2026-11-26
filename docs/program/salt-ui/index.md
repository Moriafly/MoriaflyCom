# SaltUI

清新、简单、用户友好的 Compose Multiplatform 组件库。

SaltUI 提供统一主题、设置元项、页面骨架、模态面板和背景材质，并为 Android、iOS 与 Desktop 提供相应适配。按下方任务进入文档，不必先了解源码模块划分。

## 开始使用 {#getting-started}

<span id="开始使用"></span>
<span id="先决条件"></span>

1. [安装与接入](/program/salt-ui/getting-started/installation)：选择版本、添加依赖，运行第一个 SaltUI 界面。
2. [主题](/program/salt-ui/foundations/theme)：配置明暗、颜色、文字、间距和圆角。
3. [构建页面](/program/salt-ui/screen)：组合 BasicScreen、ScreenCard 与标题栏操作。

## 按任务查找 {#guides}

<span id="简介"></span>
<span id="模块"></span>

| 想做什么 | 阅读 |
| --- | --- |
| 创建设置、输入和选择列表 | [Item 元项](/program/salt-ui/components/items) |
| 选择按钮、文字、卡片等基础组件 | [基础组件](/program/salt-ui/components/primitives) |
| 为页面或面板添加模糊、亚克力或云母 | [材质](/program/salt-ui/foundations/material) |
| 为按钮或悬浮控件添加玻璃效果 | [Glass 玻璃效果](/program/salt-ui/foundations/glass) |
| 显示动作菜单或设置项下拉 | [弹出菜单](/program/salt-ui/components/popup-menu) |
| 显示对话框或任务面板 | [弹层与对话框](/program/salt-ui/components/overlays)、[Sheet](/program/salt-ui/sheet) |
| 管理返回栈与前进栈 | [导航](/program/salt-ui/navigation) |
| 组织长列表、分页和滑动吸附 | [滚动与列表](/program/salt-ui/guides/scrolling) |
| 配置 Android 入口与系统栏 | [Android](/program/salt-ui/platforms/android) |
| 配置桌面原生窗口与自定义标题栏 | [Desktop](/program/salt-ui/desktop) |
| 根据窗口大小调整界面 | [自适应窗口](/program/salt-ui/adaptive-window) |
| 查找平台判断、修饰符和工具 | [Core](/program/salt-ui/core)、[修饰符与工具](/program/salt-ui/reference/utilities) |

## 文档与版本 {#versions}

<span id="兼容性"></span>

文档跟随 SaltUI 开发源码。菜单和 Glass 示例已按 [`3cb7cbf`](https://github.com/Moriafly/SaltUI/tree/3cb7cbfcec37f906698afb1221b91c78dac33e0f) 核对，该提交的版本为 `3.1.0-alpha02`。使用非稳定 API 前，请查看所选版本的 [Compose 兼容性表](https://github.com/Moriafly/SaltUI#compatibility)和[发布说明](https://github.com/Moriafly/SaltUI/releases)。

依赖坐标与模块选择见[安装与接入](/program/salt-ui/getting-started/installation#modules)，UI 能力总览见 [UI 模块索引](/program/salt-ui/ui)。

## 示例与源码 {#resources}

在 SaltUI 源码目录运行 `./gradlew :desktopApp:run`，Windows 使用 `gradlew.bat :desktopApp:run`。从首页打开 **Popup menus**、**Glass** 或 **Sheet**，可以体验文档介绍的组件和交互。

- [共享 Sample](https://github.com/Moriafly/SaltUI/tree/main/shared)：查看完整页面和交互用法。
- [Android 启动工程](https://github.com/Moriafly/SaltUI/tree/main/androidApp)、[iOS 启动工程](https://github.com/Moriafly/SaltUI/tree/main/iosApp)与 [Desktop 启动工程](https://github.com/Moriafly/SaltUI/tree/main/desktopApp)：运行平台示例。
- [GitHub 源码](https://github.com/Moriafly/SaltUI)：查看当前 API 实现与贡献方式。
- [文本描述与翻译规范](/standards/tdts)：保持界面文案一致。

## 设计参考 {#design-references}

- WinUI 把控件选择、对应 API 和 Gallery 示例放在同一页。SaltUI 的[弹层选型表](/program/salt-ui/components/overlays#dialogs)采用这一结构，先把命令、确认和临时任务区分开。[WinUI 菜单文档](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/menus)
- Material 3 的 Compose 文档从触发器、展开状态和关闭回调讲起，再展示效果。SaltUI 的[弹出菜单示例](/program/salt-ui/components/popup-menu#action-menu)也按这条路径展开。[Material 3 Compose 菜单指南](https://developer.android.com/develop/ui/compose/components/menu)
- SwiftUI 按命令、上下文菜单和嵌套项组织入口。SaltUI 的[菜单交互说明](/program/salt-ui/components/popup-menu#anchor)单独说明触发方式，以及桌面级联和移动端子页的差异。[SwiftUI 菜单与命令](https://developer.apple.com/documentation/swiftui/menus-and-commands)
