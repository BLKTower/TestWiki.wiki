<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Custom UI (8/8)](#trigger-api-referencedcei-functionscustom-ui-88)
  * [Float2 GetScreenSafeAreaSizeInPixel()](#float2-getscreensafeareasizeinpixel)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Custom UI (8/8) {Trigger-API-ReferenceDCEI-FunctionsCustom-UI-88}

[](overview-start)

[](overview-end)

## Float2 GetScreenSafeAreaSizeInPixel() {Float2-GetScreenSafeAreaSizeInPixel}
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

