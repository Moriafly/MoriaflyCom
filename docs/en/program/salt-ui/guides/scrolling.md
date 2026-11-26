# Scrolling and lists

Choose the scroll container based on the amount of content. Pass the [screen's content padding](/en/program/salt-ui/screen#content-area) when using `BasicScreen`.

## Standard scrolling and lazy layouts {#lazy}

Use `Column` with `verticalScroll` for a small, fixed set of sections. Use lazy composition for long or changing collections. SaltUI includes Compose-based lists, grids, staggered grids, and pagers in `com.moriafly.salt.ui.lazy`, its subpackages, and `com.moriafly.salt.ui.pager`.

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

Give each song a stable, unique ID so state follows the item when the list is reordered. Check the SaltUI declarations when migrating from Compose Foundation.

## Snapping {#snapping}

`com.moriafly.salt.ui.gestures.snapping` provides `SnapFlingBehavior`. Select the layout info provider that matches the container.

| Layout | Provider |
| --- | --- |
| Lazy list | `LazyListSnapLayoutInfoProvider` |
| Lazy grid | `LazyGridSnapLayoutInfoProvider` |
| Pager | `PagerSnapLayoutInfoProvider` |

See the [snapping source](https://github.com/Moriafly/SaltUI/tree/main/ui2/src/commonMain/kotlin/com/moriafly/salt/ui/gestures/snapping) for signatures.

## Cupertino scrolling {#cupertino-scroll}

See [Cupertino scrolling](/en/program/salt-ui/screen#cupertino-scroll) for rubber-band overscroll and fling configuration. For nested scrollables, enable overscroll on the edges owned by each container.

## Scroll over material {#material}

Keep the wallpaper outside the scrolling container and draw it before the list in the same theme scope. Cards can then sample the wallpaper as they scroll. To sample both the list and wallpaper behind a floating control, see [Glass sources](/en/program/salt-ui/foundations/glass#source).
