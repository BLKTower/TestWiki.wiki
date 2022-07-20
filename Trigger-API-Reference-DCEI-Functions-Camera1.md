<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Camera (2/2)](#trigger-api-referencedcei-functionscamera-22)
  * [void SetCameraVisibleAreaLength(float length)](#void-setcameravisiblearealengthfloat-length)
  * [void SetCameraVisibleAreaWidth(float width, bool updateMaxDistance)](#void-setcameravisibleareawidthfloat-width-bool-updatemaxdistance)
  * [void SetCameraVisibleAreaLength(float length, bool updateMaxDistance)](#void-setcameravisiblearealengthfloat-length-bool-updatemaxdistance)
  * [void SetCameraVisibleAreaCenterForPlayer(int player, float x, float y)](#void-setcameravisibleareacenterforplayerint-player-float-x-float-y)
  * [void SetCameraVisibleAreaWidthForPlayer(int player, float width)](#void-setcameravisibleareawidthforplayerint-player-float-width)
  * [void SetCameraVisibleAreaLengthForPlayer(int player, float length)](#void-setcameravisiblearealengthforplayerint-player-float-length)
  * [void SetCameraVisibleAreaWidthForPlayer(int player, float width, bool updateMaxDistance)](#void-setcameravisibleareawidthforplayerint-player-float-width-bool-updatemaxdistance)
  * [void SetCameraVisibleAreaLengthForPlayer(int player, float length, bool updateMaxDistance)](#void-setcameravisiblearealengthforplayerint-player-float-length-bool-updatemaxdistance)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Camera (2/2)

[](overview-start)

[](overview-end)

## void SetCameraVisibleAreaLength(float length)
```cs
void SetCameraVisibleAreaLength(float length)
```
#### Description
[](description-start)
Sets the camera visible area's length. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidth).
[](description-end)

#### Parameters
[](parameters-start)
- *float* `length` the new length for the camera visible area.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaWidth(15)
DCEI.SetCameraVisibleAreaLength(15)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaWidth(float width, bool updateMaxDistance)
```cs
void SetCameraVisibleAreaWidth(float width, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's width. Should be accompanied by [SetCameraVisibleAreaLength()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).
[](description-end)

#### Parameters
[](parameters-start)
- *float* `width` the new width for the camera visible area.
- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaWidth(15, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaLength(float length, bool updateMaxDistance)
```cs
void SetCameraVisibleAreaLength(float length, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's length. Should be accompanied by [SetCameraVisibleAreaWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidth).
[](description-end)

#### Parameters
[](parameters-start)
- *float* `length` the new length for the camera visible area.
- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaWidth(15)
DCEI.SetCameraVisibleAreaLength(15, true)
```
[](example-usage-end) 

[](extra-section-start)

[](extra-section-end)

## SetCameraVisibleAreaCenterForPlayer()
```cs
void SetCameraVisibleAreaCenterForPlayer(int player, float x, float y)
```
#### Description
[](description-start)
Moves the center of the camera visible area for the given player. This will move the player's camera(s) accordingly. This does not change the size of the camera's visible area. This can also 'overwrite' the effects of [SetEnabledCameraClamp()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setenabledcameraclamp) if the new visible area covers previously blocked by camera clamping.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `x` the X-axis coordinate.
- *float* `y` the Z-axis coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaCenterForPlayer(1, -400, -400)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaCenterForPlayer(int player, float x, float y)
```cs
void SetCameraVisibleAreaCenterForPlayer(int player, float x, float y)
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

## void SetCameraVisibleAreaWidthForPlayer(int player, float width)
```cs
void SetCameraVisibleAreaWidthForPlayer(int player, float width)
```
#### Description
[](description-start)
Sets the camera visible area's width for the given player. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaLengthForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealengthforplayer).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `width` the new width for the camera visible area.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaLengthForPlayer(1, 15)
DCEI.SetCameraVisibleAreaWidthForPlayer(1, 15)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaLengthForPlayer(int player, float length)
```cs
void SetCameraVisibleAreaLengthForPlayer(int player, float length)
```
#### Description
[](description-start)
Sets the camera visible area's length for the given player. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaWidthForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidthforplayer).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `length` the new length for the camera visible area.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaLengthForPlayer(1, 15)
DCEI.SetCameraVisibleAreaWidthForPlayer(1, 15)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaWidthForPlayer(int player, float width, bool updateMaxDistance)
```cs
void SetCameraVisibleAreaWidthForPlayer(int player, float width, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's width for the given player. Should be accompanied by [SetCameraVisibleAreaLength()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `width` the new width for the camera visible area.
- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance immediately. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaLengthForPlayer(1, 15)
DCEI.SetCameraVisibleAreaWidthForPlayer(1, 15, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaLengthForPlayer(int player, float length, bool updateMaxDistance)
```cs
void SetCameraVisibleAreaLengthForPlayer(int player, float length, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's length for the given player. Should be accompanied by [SetCameraVisibleAreaWidthForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidthforplayer).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `length` the new length for the camera visible area.
- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaWidthForPlayer(1, 15)
DCEI.SetCameraVisibleAreaLengthForPlayer(1, 15, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

