# 材质

Material 让页面或面板采样背景，再绘制模糊、染色与噪点效果。它由 `SaltTheme` 选择样式，由 `MaterialSource` 提供背景像素，由 `Modifier.material()` 和 `Modifier.subMaterial()` 绘制结果。

这里的 Material 指 SaltUI 的背景材质，不是 Compose Material / Material 3 组件库，也不是操作系统桌面背板。实现基于 [Haze](https://github.com/chrisbanes/haze)，API 位于 `com.moriafly.salt.ui.material`，需要 `@OptIn(UnstableSaltUiApi::class)`。

如果需要给按钮或悬浮控件添加玻璃折射与交互效果，参阅 [Glass 玻璃效果](/program/salt-ui/foundations/glass)。Glass 使用独立的背景源。

给弹出菜单接入玻璃或模糊背景时，使用独立的 [PopupMenuBackdrop](/program/salt-ui/components/popup-menu#backdrop)。

## 完整示例 {#quick-start}

下面的页面先绘制壁纸，再绘制应用主材质的正文和应用次级材质的面板。调用方提供壁纸 `Painter`。

```kotlin
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.layout.ContentScale
import com.moriafly.salt.ui.Button
import com.moriafly.salt.ui.SaltMaterial
import com.moriafly.salt.ui.SaltTheme
import com.moriafly.salt.ui.Text
import com.moriafly.salt.ui.UnstableSaltUiApi
import com.moriafly.salt.ui.innerPadding
import com.moriafly.salt.ui.material.MaterialSource
import com.moriafly.salt.ui.material.MaterialType
import com.moriafly.salt.ui.material.material
import com.moriafly.salt.ui.material.subMaterial

@OptIn(UnstableSaltUiApi::class)
@Composable
fun WallpaperPage(
    wallpaper: Painter,
    modifier: Modifier = Modifier
) {
    var clicks by rememberSaveable { mutableIntStateOf(0) }

    SaltTheme(
        material = SaltMaterial(type = MaterialType.Mica)
    ) {
        Box(
            modifier = modifier.fillMaxSize()
        ) {
            MaterialSource(
                modifier = Modifier.fillMaxSize(),
                materialSelf = false
            ) {
                Image(
                    painter = wallpaper,
                    contentDescription = null,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = ContentScale.Crop
                )
            }

            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .material(fallback = SaltTheme.colors.background)
                    .innerPadding()
            ) {
                Text(text = "材质页面")

                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(SaltTheme.shapes.medium)
                        .subMaterial(fallback = SaltTheme.colors.subBackground)
                        .innerPadding()
                ) {
                    Button(
                        onClick = { clicks++ },
                        text = "点击次数：$clicks"
                    )
                }
            }
        }
    }
}
```

这个例子显式关闭了 `materialSelf`，再由前景容器绘制主材质。按钮计数是前景状态，更新计数只改变按钮文字。

## 选择材质 {#types}

通过 `SaltTheme(material = SaltMaterial(type = ...))` 选择当前作用域的材质。默认值是 `MaterialType.None`。

| 类型 | 视觉效果 |
| --- | --- |
| `None` | 关闭材质，材质 Modifier 使用各自的 `fallback` |
| `BlurryGlass` | 模糊玻璃、随明暗主题变化的染色与细微噪点 |
| `Acrylic` | Fluent Acrylic 风格，主背景和次背景使用不同样式 |
| `Mica` | Fluent Mica 风格，主背景和次背景使用不同样式 |
| `Premium` | 较强模糊与分层混色，次背景包含细微噪点 |

`Mica` 是对 `MaterialSource` 的采样效果，不会自动读取系统壁纸。要显示某张壁纸，需要在源内容中实际绘制它。

## 背景源与绘制顺序 {#source}

`MaterialSource` 的内容只放需要被采样的背景，例如壁纸、渐变或视频。把使用材质的前景组件放在它后面，通常是同一 `Box` 中的后续兄弟节点。

```text
SaltTheme
└─ Box
   ├─ MaterialSource → 壁纸 / 背景画面
   └─ 页面内容
      ├─ material() → 主背景
      └─ subMaterial() → 卡片 / 面板
```

不要在 `MaterialSource` 的 `content` 中使用 `material()` 或 `subMaterial()`，否则背景采样与材质消费会混在一起。源和消费者都需要有实际布局尺寸；示例同时给源和 `Image` 使用 `fillMaxSize()`。

### materialSelf {#material-self}

`materialSelf` 默认是 `true`：绘制背景源后，组件会在同一范围叠加一层主材质。

| 场景 | 建议 |
| --- | --- |
| 壁纸上需要一整层材质底色 | 使用默认 `materialSelf = true` |
| 壁纸保持清晰，仅局部面板需要效果 | 设置 `materialSelf = false` |
| 前景页面容器已经使用 `material()` | 设置 `materialSelf = false`，避免重复覆盖 |

## 主背景与次背景 {#layers}

`material()` 对应 `MaterialLayer.Background`，适合页面底层；`subMaterial()` 对应 `MaterialLayer.SubBackground`，适合其上的卡片和面板。它们选择不同的样式，但都采样注册的原始背景源。嵌套的次背景不会再次模糊父容器已经绘制的主材质结果。

裁剪形状时，先 `clip`，再应用材质，最后添加内容边距：

```kotlin
Modifier
    .clip(SaltTheme.shapes.medium)
    .subMaterial(fallback = SaltTheme.colors.subBackground)
    .innerPadding()
```

### 配合现有容器 {#containers}

`Card`、`RoundedColumn` 和 `ScreenCard` 在指定背景颜色时已经使用次级材质，不需要再加一次 `subMaterial()`。

```kotlin
ScreenCard(
    header = "播放"
) {
    ItemButton(
        onClick = onOpenEqualizer,
        text = "均衡器"
    )
}
```

这类容器的 `color` 作为没有材质作用域时的背景色。传入 `Color.Unspecified` 会省略容器自身的材质与背景；描边等其他行为由对应组件参数控制。布局与分区见[构建页面](/program/salt-ui/screen)。

## 主题与作用域 {#scope}

每次调用 `SaltTheme` 都创建自己的材质作用域。背景源和消费者必须处在同一个作用域，内层 `SaltTheme` 不会自动沿用外层注册的背景源。不要给每张卡片单独套一层 `SaltTheme`，再期望它采样外层壁纸。

深色页面通过 `SaltTheme(configs = SaltConfigs.default(isDarkTheme = true), ...)` 配置。`material(isDarkTheme = ...)` 和 `subMaterial(isDarkTheme = ...)` 只调整该效果的明暗样式，不会同时切换文字、图标和页面配色。完整主题配置见[主题](/program/salt-ui/foundations/theme)。

## 禁用与回退 {#fallback}

`DisableMaterial` 为子内容关闭材质作用域，常用于不适合采样页面背景的弹层。配合显式 `fallback` 使用：

```kotlin
DisableMaterial {
    Box(
        modifier = Modifier
            .clip(SaltTheme.shapes.medium)
            .subMaterial(fallback = SaltTheme.colors.popup)
            .innerPadding()
    ) {
        Text(text = "独立面板")
    }
}
```

`MaterialType.None` 或 `DisableMaterial` 下，材质 Modifier 绘制 `fallback`，默认 `Color.Unspecified` 不提供背景。采样内容为空时，先检查源的作用域和布局。需要纯色时，明确禁用材质并传入 `fallback`。

## 自定义 Haze 样式 {#haze-styles}

`SaltHazeStyles` 提供 `blurryGlass`、`acrylic`、`mica`、`premium`，按 `MaterialLayer` 和明暗模式返回预设 `HazeBlurStyle`。这些预设也可用于应用自行管理的 Haze 背景源。

<span id="source-mode"></span>
<span id="key"></span>
<span id="cache"></span>
<span id="memory"></span>
<span id="performance"></span>

## 常见问题 {#faq}

当前主线使用 Haze 管线采样背景。旧文档中的静态缓存来自独立实验分支。

| 现象 | 检查方向 |
| --- | --- |
| 没有效果或没有预期的壁纸 | 确认类型不为 None、源有尺寸、源实际绘制了内容，且与消费者在同一 SaltTheme 中 |
| 整页材质过重 | 检查 materialSelf 是否与前景 material() 重复叠加 |
| 卡片重复叠加效果 | Card、RoundedColumn、ScreenCard 已提供次级材质，省略额外 subMaterial() |
| 只有局部材质想深色，但文字不协调 | 在主题层统一明暗配置，而不是只改材质 Modifier 的 isDarkTheme |

在 Sample 首页进入 **Theme and material** 可切换主题内的材质类型。接口见 [Material 源码](https://github.com/Moriafly/SaltUI/blob/3cb7cbfcec37f906698afb1221b91c78dac33e0f/ui2/src/commonMain/kotlin/com/moriafly/salt/ui/material/Material.kt)。
