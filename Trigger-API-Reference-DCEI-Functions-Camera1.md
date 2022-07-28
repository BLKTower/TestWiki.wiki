<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Camera (2/2)](#trigger-api-referencedcei-functionscamera-22)
  * [Float2 GetCameraCurrentFocalPoint()](#float2-getcameracurrentfocalpoint)
  * [Float2 GetCameraBoundsCenterPoint()](#float2-getcameraboundscenterpoint)
  * [float GetCameraBoundsHeight()](#float-getcameraboundsheight)
  * [float GetCameraBoundsWidth()](#float-getcameraboundswidth)
  * [float GetCameraTargetPointMaxDistance(float x, float y)](#float-getcameratargetpointmaxdistancefloat-x-float-y)
  * [void BlockCameraInput(bool set)](#void-blockcamerainputbool-set)
  * [void BlockCameraInputForPlayer(int player, bool set)](#void-blockcamerainputforplayerint-player-bool-set)
  * [void SetCameraVisibleAreaCenter(float x, float y)](#void-setcameravisibleareacenterfloat-x-float-y)
  * [void SetCameraVisibleAreaWidth(float width)](#void-setcameravisibleareawidthfloat-width)
  * [void SetCameraVisibleAreaLength(float length)](#void-setcameravisiblearealengthfloat-length)
  * [void SetCameraVisibleAreaWidth(float width, bool updateMaxDistance)](#void-setcameravisibleareawidthfloat-width-bool-updatemaxdistance)
  * [void SetCameraVisibleAreaLength(float length, bool updateMaxDistance)](#void-setcameravisiblearealengthfloat-length-bool-updatemaxdistance)
  * [void SetCameraVisibleAreaCenterForPlayer(int player, float x, float y)](#void-setcameravisibleareacenterforplayerint-player-float-x-float-y)
  * [void SetCameraVisibleAreaWidthForPlayer(int player, float width)](#void-setcameravisibleareawidthforplayerint-player-float-width)
  * [void SetCameraVisibleAreaLengthForPlayer(int player, float length)](#void-setcameravisiblearealengthforplayerint-player-float-length)
  * [void SetCameraVisibleAreaWidthForPlayer(int player, float width, bool updateMaxDistance)](#void-setcameravisibleareawidthforplayerint-player-float-width-bool-updatemaxdistance)
  * [void SetCameraVisibleAreaLengthForPlayer(int player, float length, bool updateMaxDistance)](#void-setcameravisiblearealengthforplayerint-player-float-length-bool-updatemaxdistance)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Camera (2/2) {Trigger-API-ReferenceDCEI-FunctionsCamera-22}

[](overview-start)

[](overview-end)

## Float2 GetCameraCurrentFocalPoint() {Float2-GetCameraCurrentFocalPoint}
```cs
Float2 GetCameraCurrentFocalPoint()
```
#### Description
[](description-start)
Returns the coordinates of the camera's focal point.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local camera_center = DCEI.GetCameraCurrentFocalPoint()
DCEI.LogMessage("x: " .. camera_center.x .. " y: " .. camera_center.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetCameraBoundsCenterPoint() {Float2-GetCameraBoundsCenterPoint}
```cs
Float2 GetCameraBoundsCenterPoint()
```
#### Description
[](description-start)
Returns the coordinates of the camera bounds' center point.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local camera_bounds_center = DCEI.GetCameraBoundsCenterPoint()
DCEI.LogMessage("x: " .. camera_bounds_center.x .. " y: " .. camera_bounds_center.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraBoundsHeight() {float-GetCameraBoundsHeight}
```cs
float GetCameraBoundsHeight()
```
#### Description
[](description-start)
Return the camera bounds height.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraBoundsHeight())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraBoundsWidth() {float-GetCameraBoundsWidth}
```cs
float GetCameraBoundsWidth()
```
#### Description
[](description-start)
Returns the camera bounds width.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraBoundsWidth())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraTargetPointMaxDistance(float x, float y) {float-GetCameraTargetPointMaxDistancefloat-x-float-y}
```cs
float GetCameraTargetPointMaxDistance(float x, float y)
```
#### Description
[](description-start)
Returns the maximum distance the camera can be from the given coordinates.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X-axis coordinate.
- *float* `y` the Z-axis coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraTargetPointMaxDistance(16, 0))
DCEI.LogMessage(DCEI.GetCameraTargetPointMaxDistance(16, 16))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void BlockCameraInput(bool set) {void-BlockCameraInputbool-set}
```cs
void BlockCameraInput(bool set)
```
#### Description
[](description-start)
Toggles camera manipulation from player input.
[](description-end)

#### Parameters
[](parameters-start)
- *bool* `set` if true, disables camera manipulation.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.BlockCameraInput(true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void BlockCameraInputForPlayer(int player, bool set) {void-BlockCameraInputForPlayerint-player-bool-set}
```cs
void BlockCameraInputForPlayer(int player, bool set)
```
#### Description
[](description-start)
Toggles camera manipulation from player input for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to toggle camera manipulation for.
- *bool* `set` if true, disables camera manipulation.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.BlockCameraInputForPlayer(1, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaCenter(float x, float y) {void-SetCameraVisibleAreaCenterfloat-x-float-y}
```cs
void SetCameraVisibleAreaCenter(float x, float y)
```
#### Description
[](description-start)
Moves the center of the camera visible area. This will move the players' camera(s) accordingly. This does not change the size of the camera's visible area. This can also 'overwrite' the effects of [SetEnabledCameraClamp()](Trigger-API-Reference-DCEI-Functions-Camera0#setenabledcameraclamp) if the new visible area covers previously blocked by camera clamping.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X-axis coordinate.
- *float* `y` the Z-axis coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaCenter(1, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaWidth(float width) {void-SetCameraVisibleAreaWidthfloat-width}
```cs
void SetCameraVisibleAreaWidth(float width)
```
#### Description
[](description-start)
Sets the camera visible area's width. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaLength()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).
[](description-end)

#### Parameters
[](parameters-start)
- *float* `width` the new width for the camera visible area.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraVisibleAreaWidth(15)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraVisibleAreaLength(float length) {void-SetCameraVisibleAreaLengthfloat-length}
```cs
void SetCameraVisibleAreaLength(float length)
```
#### Description
[](description-start)
Sets the camera visible area's length. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaWidth()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidth).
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

## void SetCameraVisibleAreaWidth(float width, bool updateMaxDistance) {void-SetCameraVisibleAreaWidthfloat-width-bool-updateMaxDistance}
```cs
void SetCameraVisibleAreaWidth(float width, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's width. Should be accompanied by [SetCameraVisibleAreaLength()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).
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

## void SetCameraVisibleAreaLength(float length, bool updateMaxDistance) {void-SetCameraVisibleAreaLengthfloat-length-bool-updateMaxDistance}
```cs
void SetCameraVisibleAreaLength(float length, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's length. Should be accompanied by [SetCameraVisibleAreaWidth()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidth).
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
Moves the center of the camera visible area for the given player. This will move the player's camera(s) accordingly. This does not change the size of the camera's visible area. This can also 'overwrite' the effects of [SetEnabledCameraClamp()](Trigger-API-Reference-DCEI-Functions-Camera0#setenabledcameraclamp) if the new visible area covers previously blocked by camera clamping.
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

## void SetCameraVisibleAreaCenterForPlayer(int player, float x, float y) {void-SetCameraVisibleAreaCenterForPlayerint-player-float-x-float-y}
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

## void SetCameraVisibleAreaWidthForPlayer(int player, float width) {void-SetCameraVisibleAreaWidthForPlayerint-player-float-width}
```cs
void SetCameraVisibleAreaWidthForPlayer(int player, float width)
```
#### Description
[](description-start)
Sets the camera visible area's width for the given player. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaLengthForPlayer()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealengthforplayer).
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

## void SetCameraVisibleAreaLengthForPlayer(int player, float length) {void-SetCameraVisibleAreaLengthForPlayerint-player-float-length}
```cs
void SetCameraVisibleAreaLengthForPlayer(int player, float length)
```
#### Description
[](description-start)
Sets the camera visible area's length for the given player. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaWidthForPlayer()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidthforplayer).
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

## void SetCameraVisibleAreaWidthForPlayer(int player, float width, bool updateMaxDistance) {void-SetCameraVisibleAreaWidthForPlayerint-player-float-width-bool-updateMaxDistance}
```cs
void SetCameraVisibleAreaWidthForPlayer(int player, float width, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's width for the given player. Should be accompanied by [SetCameraVisibleAreaLength()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).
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

## void SetCameraVisibleAreaLengthForPlayer(int player, float length, bool updateMaxDistance) {void-SetCameraVisibleAreaLengthForPlayerint-player-float-length-bool-updateMaxDistance}
```cs
void SetCameraVisibleAreaLengthForPlayer(int player, float length, bool updateMaxDistance)
```
#### Description
[](description-start)
Sets the camera visible area's length for the given player. Should be accompanied by [SetCameraVisibleAreaWidthForPlayer()](Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidthforplayer).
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

