<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Terrain (2/2)](#trigger-api-referencedcei-functionsterrain-22)
  * [int AddLineWithSprite(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier)](#int-addlinewithspritefloat3-startpos-float3-endpos-float-width-colorrgba-color-string-spritename-float-tex_multiplier)
  * [int AddLineWithSpriteColorRGBA(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier)](#int-addlinewithspritecolorrgbafloat3-startpos-float3-endpos-float-width-colorrgba-color-string-spritename-float-tex_multiplier)
  * [void RemoveLine(int lineId)](#void-removelineint-lineid)
  * [void MoveLineWithInterpolation(int lineId, Float3 startPos, Float3 endPos, float duration)](#void-movelinewithinterpolationint-lineid-float3-startpos-float3-endpos-float-duration)
  * [void RemoveAllLines()](#void-removealllines)
  * [void ChangeLineColor(int lineId, ColorRGBA color)](#void-changelinecolorint-lineid-colorrgba-color)
  * [void ChangeLineColorRGBA(int lineId, ColorRGBA color)](#void-changelinecolorrgbaint-lineid-colorrgba-color)
  * [void ChangeLineDisplay(int lineId, bool display)](#void-changelinedisplayint-lineid-bool-display)
  * [int AddGrid(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)](#int-addgridfloat3-center-float-width-float-height-int-xcount-int-zcount-float-linewidth-colorrgba-color-bool-rectcap)
  * [int AddGridColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)](#int-addgridcolorrgbafloat3-center-float-width-float-height-int-xcount-int-zcount-float-linewidth-colorrgba-color-bool-rectcap)
  * [int AddGridWithSprite(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)](#int-addgridwithspritefloat3-center-float-width-float-height-int-xcount-int-zcount-float-linewidth-colorrgba-color-string-spritename-float-tex_multiplier)
  * [int AddGridWithSpriteColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)](#int-addgridwithspritecolorrgbafloat3-center-float-width-float-height-int-xcount-int-zcount-float-linewidth-colorrgba-color-string-spritename-float-tex_multiplier)
  * [void RemoveGrid(int gridId)](#void-removegridint-gridid)
  * [void SetBlurredScreenCaptureAsBackground(bool set, float duration)](#void-setblurredscreencaptureasbackgroundbool-set-float-duration)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Terrain (2/2) {Trigger-API-ReferenceDCEI-FunctionsTerrain-22}

[](overview-start)

[](overview-end)

## int AddLineWithSprite(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier) {int-AddLineWithSpriteFloat3-startPos-Float3-endPos-float-width-ColorRGBA-color-string-spriteName-float-tex_multiplier}
```cs
int AddLineWithSprite(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier)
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

## int AddLineWithSpriteColorRGBA(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier) {int-AddLineWithSpriteColorRGBAFloat3-startPos-Float3-endPos-float-width-ColorRGBA-color-string-spriteName-float-tex_multiplier}
```cs
int AddLineWithSpriteColorRGBA(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void RemoveLine(int lineId) {void-RemoveLineint-lineId}
```cs
void RemoveLine(int lineId)
```
#### Description
[](description-start)
Removes a line.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `lineId` the ID of the line to remove.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RemoveLine(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void MoveLineWithInterpolation(int lineId, Float3 startPos, Float3 endPos, float duration) {void-MoveLineWithInterpolationint-lineId-Float3-startPos-Float3-endPos-float-duration}
```cs
void MoveLineWithInterpolation(int lineId, Float3 startPos, Float3 endPos, float duration)
```
#### Description
[](description-start)
Moves a line's start and end points (and thus the line itself) to new locations over the given duration.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `lineId` the ID of the line to move.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `startPos` the new starting coordinates for the line.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `endPos` the new ending coordinates for the line.
- *float* `duration` the duration of the line's movement.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.MoveLineWithInterpolation(2, {x = 1, y = 1, z = 15}, {x = 30, y = 1, z = 15}, 3)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RemoveAllLines() {void-RemoveAllLines}
```cs
void RemoveAllLines()
```
#### Description
[](description-start)
Removes all lines.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RemoveAllLines()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ChangeLineColor(int lineId, ColorRGBA color) {void-ChangeLineColorint-lineId-ColorRGBA-color}
```cs
void ChangeLineColor(int lineId, ColorRGBA color)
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

## void ChangeLineColorRGBA(int lineId, ColorRGBA color) {void-ChangeLineColorRGBAint-lineId-ColorRGBA-color}
```cs
void ChangeLineColorRGBA(int lineId, ColorRGBA color)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void ChangeLineDisplay(int lineId, bool display) {void-ChangeLineDisplayint-lineId-bool-display}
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

## int AddGrid(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap) {int-AddGridFloat3-center-float-width-float-height-int-xCount-int-zCount-float-lineWidth-ColorRGBA-color-bool-rectCap}
```cs
int AddGrid(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)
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

## int AddGridColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap) {int-AddGridColorRGBAFloat3-center-float-width-float-height-int-xCount-int-zCount-float-lineWidth-ColorRGBA-color-bool-rectCap}
```cs
int AddGridColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## int AddGridWithSprite(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier) {int-AddGridWithSpriteFloat3-center-float-width-float-height-int-xCount-int-zCount-float-lineWidth-ColorRGBA-color-string-spriteName-float-tex_multiplier}
```cs
int AddGridWithSprite(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)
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

## int AddGridWithSpriteColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier) {int-AddGridWithSpriteColorRGBAFloat3-center-float-width-float-height-int-xCount-int-zCount-float-lineWidth-ColorRGBA-color-string-spriteName-float-tex_multiplier}
```cs
int AddGridWithSpriteColorRGBA(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void RemoveGrid(int gridId) {void-RemoveGridint-gridId}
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

## void SetBlurredScreenCaptureAsBackground(bool set, float duration) {void-SetBlurredScreenCaptureAsBackgroundbool-set-float-duration}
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

