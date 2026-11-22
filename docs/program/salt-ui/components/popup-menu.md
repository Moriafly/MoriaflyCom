# 弹出菜单

先按触发入口和菜单内容选择组件。

::: info 适用版本
示例以 SaltUI [3.1.0-alpha01](https://github.com/Moriafly/SaltUI/releases/tag/3.1.0-alpha01) 的 API 为准。选择构件版本时见[安装与接入](/program/salt-ui/getting-started/installation)。示例运行在 `SaltTheme` 下，并通过 `@OptIn(UnstableSaltUiApi::class)` 使用菜单 API。
:::

## 选择组件 {#choose}

| 场景 | 组件 | 调用方负责 |
| --- | --- | --- |
| 设置行展示当前值，例如音质为高 | `ItemDropdown` 和 `PopupMenuItem` | 保存选中值，选完调用 `state.dismiss()` |
| 更多操作、右键或长按，或者需要单选、多选、子菜单和键盘导航 | `PopupActionMenu` | 持有 `expanded`，声明菜单项，处理选择结果和关闭请求 |
| 说明、状态、自定义控件等任意布局 | `PopupMenu` | 持有 `expanded`，组织内容和关闭时机 |

用枚举、稳定 ID 或布尔值表达业务选择。实际应用的标题、选项和搜索提示用 `stringResource` 读取。可在上层 Composable 读取，或在 `text = { … }` 这样的可组合插槽中读取。带动态值的文案使用资源占位符，方便译文调整词序。

## 设置项下拉选择 {#item-dropdown}

`ItemDropdown` 自带整行触发区域、右侧当前值和箭头。先用业务值判断选中项，再分别映射成行内和菜单里的显示文字。内容作用域的 `state` 控制菜单显隐。

```kotlin
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.moriafly.salt.ui.ItemDropdown
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.popup.PopupMenuItem

enum class AudioQuality(
    val label: String
) {
    Low("低"),
    Medium("中"),
    High("高")
}

@OptIn(UnstableSaltUiApi::class)
@Composable
fun QualitySetting(
    quality: AudioQuality,
    onQualityChange: (AudioQuality) -> Unit,
    modifier: Modifier = Modifier
) {
    ItemDropdown(
        text = "音质",
        value = quality.label,
        modifier = modifier
    ) {
        AudioQuality.entries.forEach { option ->
            PopupMenuItem(
                onClick = {
                    onQualityChange(option)
                    state.dismiss()
                },
                selected = quality == option,
                text = option.label
            )
        }
    }
}
```

默认使用组件自带的菜单状态。需要从外部控制显隐时，用 `rememberPopupState()` 创建状态，并通过命名参数 `state` 传给 `ItemDropdown`。`ItemPopup` 和 `ItemSelect` 已弃用。从 `ItemPopup` 迁移时，将原先用于显示当前值的 `sub` 改为 `value`，`sub` 可用来展示标题下方的辅助说明。

字符串重载的 `PopupMenuItem` 提供 `selected`、副标题和图标。需要自定义文字、首尾内容或禁用选项时，可以用 Compose 插槽重载。带选择语义、菜单项禁用状态与键盘导航的结构化选择菜单可使用 `PopupActionMenu`。

## 动作菜单 {#action-menu}

把触发器与菜单放在同一个 `Box` 中，布局锚点随触发器大小变化。触发器持有短期的展开状态，业务数据由调用方持有。关闭时将 `expanded` 设为 `false`，保留菜单调用以完成移动端退场动画。

```kotlin
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.moriafly.salt.ui.Button
import com.moriafly.salt.ui.Text
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.popup.PopupActionMenu
import com.moriafly.salt.ui.popup.popupMenuAnchor
import com.moriafly.salt.ui.popup.rememberPopupMenuAnchor

enum class LibrarySort(
    val label: String
) {
    Title("按标题"),
    RecentlyAdded("最近添加")
}

@OptIn(UnstableSaltUiApi::class)
@Composable
fun LibraryMenu(
    sort: LibrarySort,
    showArtist: Boolean,
    onSortChange: (LibrarySort) -> Unit,
    onShowArtistChange: (Boolean) -> Unit,
    onRefresh: () -> Unit,
    modifier: Modifier = Modifier
) {
    var expanded by remember { mutableStateOf(false) }
    val anchor = rememberPopupMenuAnchor()

    Box(modifier = modifier) {
        Button(
            onClick = { anchor.open { expanded = true } },
            text = "曲库选项",
            modifier = Modifier.popupMenuAnchor(anchor)
        )

        PopupActionMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false },
            anchor = anchor
        ) {
            item(
                text = { Text(text = "刷新曲库") },
                onClick = onRefresh
            )
            divider()
            submenu(
                text = { Text(text = "排序方式") }
            ) {
                LibrarySort.entries.forEach { option ->
                    radioItem(
                        text = { Text(text = option.label) },
                        selected = sort == option,
                        onClick = { onSortChange(option) }
                    )
                }
            }
            toggleItem(
                text = { Text(text = "显示艺术家") },
                checked = showArtist,
                onCheckedChange = onShowArtistChange,
                closeOnClick = false
            )
        }
    }
}
```

| 菜单项 | 用法 |
| --- | --- |
| `item` | 执行刷新、复制等操作 |
| `radioItem` | 从一组业务值中选一个，用同一个选中值计算各项的 `selected` |
| `toggleItem` | 独立开关，`onCheckedChange` 接收新的布尔值 |
| `submenu` | 声明子菜单。触屏布局使用 `text` 展示子菜单页标题 |
| `divider` | 分隔不同操作组 |

动作、单选和开关项默认先调用 `onDismissRequest`，再执行业务回调。适合连续操作的选项可传入 `closeOnClick = false`。用 `enabled = false` 禁用某项，可用 `leadingIcon` 放图标、用 `trailingContent` 放状态或快捷键文字。菜单项文字已说明操作时，装饰图标使用 `contentDescription = null`。快捷键由应用绑定。

### 触点定位与键盘操作 {#anchor}

- 每个触发器使用自己的 `rememberPopupMenuAnchor()`。将 `Modifier.popupMenuAnchor(anchor)` 挂到触发器，在处理点击、右键或长按的回调中调用 `anchor.open { expanded = true }`。使用自定义指针处理时，把采集位置的修饰符放在处理右键的修饰符之前。键盘、无障碍和程序打开使用布局锚点。
- 需要沿按钮边缘展开时，省略 `anchor`，在按钮回调中直接更新 `expanded`。`offset` 使用 `DpOffset`。需要自定义定位时传入 `popupPositionProvider`，它优先于自动定位，接收布局锚点的边界、窗口尺寸和可见菜单面板的像素尺寸。
- 桌面的子菜单从父项旁展开。默认的焦点设置下，上下方向键切换项目，Enter 或空格执行，左右方向键进入或返回子菜单，Esc 逐级退出。`properties` 接受 Compose 的 `PopupProperties`，可调整焦点、外部点击和返回关闭。
- 在触屏上，子菜单替换当前页，点击页标题的返回箭头回到上一级。短菜单打开后可按住可用项滑选并在松手时提交，超出可用高度的菜单可以滚动。

右键、长按和带图标与无图标的菜单项混排可参考 SaltUI Sample 的 [TrackContextMenuExample](https://github.com/Moriafly/SaltUI/blob/3.1.0-alpha01/shared/src/commonMain/kotlin/com/moriafly/salt/ui/sample/ui/screen/PopupMenuScreen.kt#L200)。

### 搜索菜单 {#search}

用 `header` 放输入框，将查询留在调用方，并从匹配结果生成菜单项。头部位于主菜单的滚动区域之外。此例每次打开时清空查询，选中的设备由调用方保存。

```kotlin
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import com.moriafly.salt.ui.Button
import com.moriafly.salt.ui.ItemEdit
import com.moriafly.salt.ui.Text
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.popup.PopupActionMenu

data class OutputDevice(
    val id: String,
    val name: String
)

@OptIn(UnstableSaltUiApi::class)
@Composable
fun OutputDeviceMenu(
    devices: List<OutputDevice>,
    selectedDeviceId: String?,
    onDeviceSelect: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    var expanded by remember { mutableStateOf(false) }
    var query by remember { mutableStateOf("") }
    val matches = devices.filter { it.name.contains(query, ignoreCase = true) }

    Box(modifier = modifier) {
        Button(
            onClick = {
                query = ""
                expanded = true
            },
            text = "选择设备"
        )

        PopupActionMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false },
            header = {
                Column {
                    ItemEdit(
                        text = query,
                        onChange = { query = it },
                        hint = "搜索设备"
                    )

                    if (matches.isEmpty()) {
                        Text(text = "没有匹配的设备")
                    }
                }
            }
        ) {
            matches.forEach { device ->
                radioItem(
                    text = { Text(text = device.name) },
                    selected = selectedDeviceId == device.id,
                    onClick = { onDeviceSelect(device.id) }
                )
            }
        }
    }
}
```

## 自定义弹出内容 {#custom-menu}

`PopupMenu` 的内容使用 `ColumnScope`，可以组合文字、控件和 `PopupMenuItem`。由内容回调决定何时关闭。内容已经使用 `LazyColumn` 或其他滚动容器时，设 `scrollable = false`，并为自有容器指定适合的宽度和最大高度。

```kotlin
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.moriafly.salt.ui.Button
import com.moriafly.salt.ui.Icon
import com.moriafly.salt.ui.Text
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.icons.Close
import com.moriafly.salt.ui.icons.SaltIcons
import com.moriafly.salt.ui.popup.PopupMenu
import com.moriafly.salt.ui.popup.PopupMenuDefaults
import com.moriafly.salt.ui.popup.PopupMenuItem
import com.moriafly.salt.ui.popup.PopupMenuMaterial

@OptIn(UnstableSaltUiApi::class)
@Composable
fun CacheDetails(
    sizeLabel: String,
    modifier: Modifier = Modifier
) {
    var expanded by remember { mutableStateOf(false) }

    Box(modifier = modifier) {
        Button(
            onClick = { expanded = true },
            text = "缓存详情"
        )

        PopupMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false },
            style = PopupMenuDefaults.style(material = PopupMenuMaterial.Blur)
        ) {
            Text(
                text = "已用空间：$sizeLabel",
                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp)
            )

            PopupMenuItem(
                text = { Text(text = "关闭") },
                onClick = { expanded = false },
                leadingIcon = {
                    Icon(
                        imageVector = SaltIcons.Close,
                        contentDescription = null
                    )
                }
            )
        }
    }
}
```

## 颜色与材质样式 {#style}

`SaltColors.popup` 是浮层的主题色。可以用 `SaltColors.defaultLight(popup = …)` 和 `SaltColors.defaultDark(popup = …)` 统一调整默认菜单底色。某个菜单需要单独配置时，用 `PopupMenuDefaults.style()` 创建样式，传给 `PopupActionMenu`、`PopupMenu` 或 `ItemDropdown` 的 `style` 参数。动作菜单的子菜单沿用同一份样式。

| 参数 | 默认值和用途 |
| --- | --- |
| `material` | 默认 `Glass`，可选 `Blur` 或 `Solid`。Android 12 将玻璃回退为模糊，Android 12 以下使用纯色 |
| `containerColor` | 默认读取主题的 `popup`，用于纯色菜单或没有可用采样源时的底色 |
| `tintColor` | 对采样内容染色，默认随材质与主题计算。传入 `Color.Transparent` 可取消染色 |
| `borderColor` | 浅色使用主题描边，深色使用 16% 不透明的白色。传入 `Color.Transparent` 可隐藏描边 |
| `backdropColor` | 叠在采样内容后方的填充色，alpha 控制填充量。需要保留采样源的透明区域时可传入 `Color.Transparent` |

原有的 `PopupMenu(backgroundColor = …)` 重载仍可指定底色。需要分别配置材质、底色和染色时使用 `style`。

## 背景采样与桌面材质 {#backdrop}

在普通页面，用一层 `PopupMenuBackdrop` 包住要采样的窗口内容或局部区域。范围内的玻璃和模糊菜单共享该采样源，嵌套时使用最近一层。可用 `PopupMenuBackdrop(enabled = false)` 关闭该范围的采样。缺少可用采样源时，菜单使用 `containerColor`。下面的窗口内容把要采样的 Compose 背景放在包裹层内部。

```kotlin
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.moriafly.salt.ui.SaltTheme
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.popup.PopupMenuBackdrop

@OptIn(UnstableSaltUiApi::class)
@Composable
fun MenuHost(
    modifier: Modifier = Modifier,
    backgroundColor: Color = SaltTheme.colors.background,
    content: @Composable () -> Unit
) {
    PopupMenuBackdrop(
        modifier = modifier.fillMaxSize()
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(backgroundColor)
        ) {
            content()
        }
    }
}
```

桌面应用通过 [SaltWindowProperties](/program/salt-ui/desktop#saltwindowproperties) 配置宿主材质。想让 Acrylic、Mica 或 Vibrancy 透出来时，可使用 `MenuHost(backgroundColor = Color.Transparent)`，并让要透出的区域保持透明或半透明。玻璃和模糊保留采样内容的颜色和 alpha。如果菜单仍然不透，检查窗口内容是否铺了不透明背景，再检查菜单样式的 `backdropColor` 和 `tintColor`。

### 在 Sheet 内使用菜单 {#sheet}

`Sheet` 自动为正文 `content` 和底部 `actions` 中的菜单提供当前面板的采样源。下面直接复用前面的 `CacheDetails`。需要改为采样面板里某个局部区域时，在该区域再使用一层 `PopupMenuBackdrop`。

```kotlin
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.sheet.Sheet

@OptIn(UnstableSaltUiApi::class)
@Composable
fun CacheSettingsSheet(
    visible: Boolean,
    sizeLabel: String,
    onDismissRequest: () -> Unit,
    modifier: Modifier = Modifier
) {
    Sheet(
        visible = visible,
        onDismissRequest = onDismissRequest,
        modifier = modifier,
        title = "缓存设置"
    ) {
        CacheDetails(sizeLabel = sizeLabel)
    }
}
```
