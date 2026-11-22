# 弹层与对话框

根据任务的范围选择弹层：就地操作使用菜单，需要确认的短任务使用对话框，较完整的临时任务使用 Sheet。需要新的桌面原生窗口时，使用 Desktop 的窗口组件。

## 选择组件 {#dialogs}

| 场景 | 组件 | 说明 |
| --- | --- | --- |
| 锚点附近的动作菜单 | `PopupActionMenu` | 声明动作、选择项和子菜单，通过 `expanded` 控制显隐 |
| 设置项的弹出选择 | `ItemDropdown` | 显示当前值，内容中使用 `PopupMenuItem` |
| 锚点附近的自定义菜单内容 | `PopupMenu` | 通过 `expanded` 控制显隐，自行组织内容 |
| 通用弹出内容 | `Popup` | 自定义内容与锚点布局 |
| 模态确认或简短任务 | `Dialog` | 使用库内跨平台对话框 |
| 移动页面 / 桌面对话框适配 | `AdaptiveDialog` | 随平台使用不同承载形式 |
| 临时面板、选择或表单 | `Sheet` | 显隐、关闭方式、停靠高度与状态保留见 [Sheet](/program/salt-ui/sheet) |
| Android 底部对话框 | `BottomSheetDialog` | Android 平台专用 |
| 独立桌面窗口 | `SaltDialogWindow` | 见 [Desktop](/program/salt-ui/desktop#saltdialogwindow) |

## 弹出菜单 {#popup}

选项声明、触点定位、关闭状态和玻璃背景的接入见[弹出菜单](/program/salt-ui/components/popup-menu)。

## Sheet 与 Scaffold {#bottomsheetscaffold}

`Sheet` 是独立的模态任务面板；`BottomSheetScaffold` 用于把底部面板放进页面骨架。二者的状态模型和使用场景不同。

```kotlin
BottomSheetScaffold(
    sheetContent = {
        Text(text = "面板内容")
    }
) {
    Text(text = "页面内容")
}
```

`BottomSheetScaffold` 提供 `nestedScrollConnection` 参数，供需要控制面板与正文嵌套滚动的场景使用。新建模态面板先阅读 [Sheet 使用说明](/program/salt-ui/sheet)，不要直接套用 Scaffold 的状态逻辑。

## 背景材质 {#material}

弹层可能使用不同的原生承载和坐标空间。使用页面 Material 的组件需要独立背景时，可以用 `DisableMaterial` 包裹内容并指定背景色。材质源、作用域与回退见[材质](/program/salt-ui/foundations/material#fallback)。

弹出菜单通过 `PopupMenuBackdrop` 采样。需要纯色菜单时，在 `PopupMenuDefaults.style()` 中选择 `PopupMenuMaterial.Solid`。具体配置见[菜单的颜色与材质样式](/program/salt-ui/components/popup-menu#style)。
