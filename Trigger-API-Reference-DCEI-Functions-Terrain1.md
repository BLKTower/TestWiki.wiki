<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Terrain (2/2)](#trigger-api-referencedcei-functionsterrain-22)
  * [void ChangeLineColorRGBA(int lineId, ColorRGBA color)](#void-changelinecolorrgbaint-lineid-colorrgba-color)
  * [void ChangeLineDisplay(int lineId, bool display)](#void-changelinedisplayint-lineid-bool-display)
  * [int AddGridColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)](#int-addgridcolorrgbafloat3-center-float-width-float-height-int-xcount-int-zcount-float-linewidth-colorrgba-color-bool-rectcap)
  * [int AddGridWithSpriteColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)](#int-addgridwithspritecolorrgbafloat3-center-float-width-float-height-int-xcount-int-zcount-float-linewidth-colorrgba-color-string-spritename-float-tex_multiplier)
  * [void RemoveGrid(int gridId)](#void-removegridint-gridid)
  * [void SetBlurredScreenCaptureAsBackground(bool set, float duration)](#void-setblurredscreencaptureasbackgroundbool-set-float-duration)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Terrain (2/2)

[](overview-start)

[](overview-end)

## void ChangeLineColorRGBA(int lineId, ColorRGBA color)
```cs
void ChangeLineColorRGBA(int lineId, ColorRGBA color)
```
#### Description
[](description-start)

[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ChangeLineDisplay(int lineId, bool display)
```cs
void ChangeLineDisplay(int lineId, bool display)
```
#### Description
[](description-start)
Toggles the display of a line.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `lineId` the ID of the line.
- *bool* `display` if true, displays the line.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ChangeLineDisplay(1, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int AddGridColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)
```cs
int AddGridColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)
```
#### Description
[](description-start)

[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int AddGridWithSpriteColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)
```cs
int AddGridWithSpriteColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)
```
#### Description
[](description-start)

[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RemoveGrid(int gridId)
```cs
void RemoveGrid(int gridId)
```
#### Description
[](description-start)
Removes a grid.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `gridId` the ID of the grid to remove.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RemoveGrid(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetBlurredScreenCaptureAsBackground(bool set, float duration)
```cs
void SetBlurredScreenCaptureAsBackground(bool set, float duration)
```
#### Description
[](description-start)
Toggles a blurred version of your terrain in the background. Note that this background renders underneath the terrain, so you may need to move your game camera to see it.
[](description-end)

#### Parameters
[](parameters-start)
- *bool* `set` if true, enables the blurred background.
- *float* `duration` the transition duration.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetBlurredScreenCaptureAsBackground(true, 5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

