<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Custom UI (8/8)](#trigger-api-referencedcei-functionscustom-ui-88)
  * [AnimateFrameScrollPosition2D()](#animateframescrollposition2d)
  * [GetScreenSizeInPixel()](#getscreensizeinpixel)
  * [GetScreenSafeAreaOffsetInPixel()](#getscreensafeareaoffsetinpixel)
  * [GetScreenSafeAreaSizeInPixel()](#getscreensafeareasizeinpixel)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference)\\DCEI Functions\Custom UI (8/8)

[](overview-start)

[](overview-end)

## AnimateFrameScrollPosition2D()
```cs
Tweener AnimateFrameScrollPosition2D(Transform ui, Float2 start, Float2 end, float duration, string ease)
```
**Deprecated:** `Tweener AnimateScrollPosition2D(Transform ui, Float2 start, Float2 end, float duration, string ease)` 

#### Description
[](description-start)
Animates a scroll frame's scroll position. This function is for [Scrolls](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame to animate the scroll position for.
- *[Float2](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2)* `start` the starting position.
- *[Float2](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2)* `end` the ending position.
- *float* `duration` the duration of the animation.
- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:

  ```
  Linear
  InSine, OutSine, InOutSine
  InQuad, OutQuad, InOutQuad
  InCubic, OutCubic, InOutCubic
  InQuart, OutQuart, InOutQuart
  InQuint, OutQuint, InOutQuint
  InExpo, OutExpo, InOutExpo
  InCirc, OutCirc, InOutCirc
  InElastic, OutElastic, InOutElastic
  InBack, OutBack, InOutBack
  InBounce, OutBounce, InOutBounce
  Flash, InFlash, OutFlash, InOutFlash
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll_frame = DCEI.NewScroll(DCEI.GetUiRoot())
DCEI.SetSize(scroll_frame, 500, 500)
DCEI.SetBackgroundImageColor(scroll_frame, 1, 0, 0, 0.3)
DCEI.SetScrollInertia(scroll_frame, false)
local scroll_content = DCEI.GetScrollContent(scroll_frame)

local big_content = DCEI.NewFrame(scroll_content)
DCEI.SetSize(big_content, 1000, 1000)
DCEI.SetBackgroundImageColor(big_content, 0, 0, 1, 0.4)

local small_content = DCEI.NewFrame(scroll_content)
DCEI.SetSize(small_content, 100, 100)
DCEI.SetBackgroundImageColor(small_content, 0, 1, 0, 0.4)

local k1, k2 = 0, 500
local duration = 2
local ease = "Linear"

DCEI.AnimateScrollPosition2D(scroll_frame, {x = k1, y = k1}, {x = k2, y = k2}, duration, ease)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetAnimationLoops()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops)
- [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops)
[](extra-section-end)

## GetScreenSizeInPixel()
```cs
Float2 GetScreenSizeInPixel()
```
#### Description
[](description-start)
Returns the screen size in pixels.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local screen_size = DCEI.GetScreenSizeInPixel()
DCEI.LogMessage(string.format("Screen X: %f, Screen Y: %f", screen_size.x, screen_size.y))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## GetScreenSafeAreaOffsetInPixel()
```cs
Float2 GetScreenSafeAreaOffsetInPixel()
```
#### Description
[](description-start)
Returns the screen safe area offset in pixels.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local safe_offset = DCEI.GetScreenSafeAreaOffsetInPixel()
DCEI.LogMessage(string.format("Screen safe area offset X: %f, Y: %f", safe_offset.x, safe_offset.y))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## GetScreenSafeAreaSizeInPixel()
```cs
Float2 GetScreenSafeAreaSizeInPixel()
```
#### Description
[](description-start)
Returns the screen safe area in pixels.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local safe_area = DCEI.GetScreenSafeAreaSizeInPixel()
DCEI.LogMessage(string.format("Screen safe area X: %f, Y: %f", safe_area.x, safe_area.y))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

