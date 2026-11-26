# 滚动与列表

先根据内容规模选择容器，再按需要调整吸附和越界滚动。页面标题栏与安全区域的处理见[构建页面](/program/salt-ui/screen#content-area)。

## 普通滚动与 Lazy 布局 {#lazy}

少量且固定的设置分区可放在 `Column` 配合 `verticalScroll` 中；较多或动态增长的内容优先使用 Lazy 容器，避免一次组合全部内容。

SaltUI 在 `com.moriafly.salt.ui.lazy`、`lazy.grid`、`lazy.staggeredgrid` 和 `pager` 中提供了 Lazy 列表、网格、瀑布流和分页实现。它们基于 Compose 的布局模型调整，不应仅凭同名 API 假定所有参数与官方版本完全一致。

```kotlin
import com.moriafly.salt.ui.lazy.LazyColumn
import com.moriafly.salt.ui.lazy.items

LazyColumn(
    contentPadding = contentPadding
) {
    items(
        items = songs,
        key = { it.id }
    ) { song ->
        Text(text = song.title)
    }
}
```

示例中的 `songs` 由业务提供，`id` 是稳定且唯一的条目标识；`contentPadding` 可以直接使用 BasicScreen 提供的值。不要给每一项使用同一个 key，也不要每次重排后使用不稳定的临时标识。

## 滑动吸附 {#snapping}

`com.moriafly.salt.ui.gestures.snapping` 提供 `SnapFlingBehavior` 及相应布局信息适配器：

| 布局 | 信息提供器 |
| --- | --- |
| Lazy 列表 | `LazyListSnapLayoutInfoProvider` |
| Lazy 网格 | `LazyGridSnapLayoutInfoProvider` |
| Pager | `PagerSnapLayoutInfoProvider` |

吸附适合分页或需要对齐的浏览，不必给普通设置列表强行加入。接口以[滑动吸附源码](https://github.com/Moriafly/SaltUI/tree/main/ui2/src/commonMain/kotlin/com/moriafly/salt/ui/gestures/snapping)为准。

## Cupertino 滚动 {#cupertino-scroll}

SaltUI 提供橡皮筋越界回弹与惯性滚动。全局和单容器的配置见[Cupertino 过渡滚动](/program/salt-ui/screen#cupertino-scroll)。嵌套的横向或纵向滚动区域应按边缘选择越界行为，避免手势争抢。

## 材质面板与滚动 {#material}

将壁纸放在滚动容器之外，并在同一主题作用域内先绘制背景源、再绘制列表。这样列表滚动时，卡片仍可以采样下方的壁纸。需要让悬浮控件同时采样列表与背景时，参见 [Glass 背景源与层级](/program/salt-ui/foundations/glass#source)。
