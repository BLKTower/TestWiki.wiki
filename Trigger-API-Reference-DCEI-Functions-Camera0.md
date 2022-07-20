<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Camera (1/2)](#trigger-api-referencedcei-functionscamera-12)
  * [void SetEnabledCameraClamp(bool set)](#void-setenabledcameraclampbool-set)
  * [void SetEnabledCameraClampForPlayer(int player, bool set)](#void-setenabledcameraclampforplayerint-player-bool-set)
  * [void SetCameraFocusUnit(unit unit, float delay, float offsetX, float offsetY)](#void-setcamerafocusunitunit-unit-float-delay-float-offsetx-float-offsety)
  * [void ClearCameraFocusUnit()](#void-clearcamerafocusunit)
  * [void SetCameraFocusUnitForPlayer(int player, unit unit, float delay, float offsetX, float offsetY)](#void-setcamerafocusunitforplayerint-player-unit-unit-float-delay-float-offsetx-float-offsety)
  * [void ClearCameraFocusUnitForPlayer(int player)](#void-clearcamerafocusunitforplayerint-player)
  * [void SetCameraFocusWithGameTime(float x, float y, float duration, bool useRealTime)](#void-setcamerafocuswithgametimefloat-x-float-y-float-duration-bool-userealtime)
  * [void SetCameraFocusSmoothOvertimeForPlayerWithGameTime(int player, float x, float y, float duration, bool useRealTime)](#void-setcamerafocussmoothovertimeforplayerwithgametimeint-player-float-x-float-y-float-duration-bool-userealtime)
  * [void SetCameraDistanceWithGameTime(float targetDistance, float duration, bool useRealTime)](#void-setcameradistancewithgametimefloat-targetdistance-float-duration-bool-userealtime)
  * [void SetCameraOrthographicSizeWithGameTime(float targetSize, float duration, bool useRealTime)](#void-setcameraorthographicsizewithgametimefloat-targetsize-float-duration-bool-userealtime)
  * [void SetCameraMaxOrthographicSize(float targetSize)](#void-setcameramaxorthographicsizefloat-targetsize)
  * [float GetCameraOrthographicSize()](#float-getcameraorthographicsize)
  * [void SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(int player, float targetDistance, float duration, bool useRealTime)](#void-setcameradistancesmoothovertimeforplayerwithgametimeint-player-float-targetdistance-float-duration-bool-userealtime)
  * [void SetCameraPitchSmoothOvertimeWithGameTime(float targetPitchDeg, float duration, bool useRealTime)](#void-setcamerapitchsmoothovertimewithgametimefloat-targetpitchdeg-float-duration-bool-userealtime)
  * [void SetCameraPitchSmoothOvertimeForPlayerWithGameTime(int player, float targetPitchDeg, float duration, bool useRealTime)](#void-setcamerapitchsmoothovertimeforplayerwithgametimeint-player-float-targetpitchdeg-float-duration-bool-userealtime)
  * [void SetCameraYawSmoothOvertimeWithGameTime(float targetYawDeg, float duration, bool useRealTime)](#void-setcamerayawsmoothovertimewithgametimefloat-targetyawdeg-float-duration-bool-userealtime)
  * [void SetCameraYawSmoothOvertimeForPlayerWithGameTime(int player, float targetYawDeg, float duration, bool useRealTime)](#void-setcamerayawsmoothovertimeforplayerwithgametimeint-player-float-targetyawdeg-float-duration-bool-userealtime)
  * [float GetCameraPitch()](#float-getcamerapitch)
  * [float GetCameraYaw()](#float-getcamerayaw)
  * [float GetCameraMaxDistance()](#float-getcameramaxdistance)
  * [float GetCameraMinDistance()](#float-getcameramindistance)
  * [Float2 GetCameraCurrentFocalPoint()](#float2-getcameracurrentfocalpoint)
  * [Float2 GetCameraBoundsCenterPoint()](#float2-getcameraboundscenterpoint)
  * [float GetCameraBoundsHeight()](#float-getcameraboundsheight)
  * [float GetCameraBoundsWidth()](#float-getcameraboundswidth)
  * [float GetCameraTargetPointMaxDistance(float x, float y)](#float-getcameratargetpointmaxdistancefloat-x-float-y)
  * [void BlockCameraInput(bool set)](#void-blockcamerainputbool-set)
  * [void BlockCameraInputForPlayer(int player, bool set)](#void-blockcamerainputforplayerint-player-bool-set)
  * [void SetCameraVisibleAreaCenter(float x, float y)](#void-setcameravisibleareacenterfloat-x-float-y)
  * [void SetCameraVisibleAreaWidth(float width)](#void-setcameravisibleareawidthfloat-width)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Camera (1/2)

[](overview-start)

[](overview-end)

## void SetEnabledCameraClamp(bool set)
```cs
void SetEnabledCameraClamp(bool set)
```
#### Description
[](description-start)
Toggles camera clamping. When clamped, camera movement will be restricted to inside the red square border displayed in the Terrain Window. In order to move the camera outside of this square, the camera must be unclamped first.
[](description-end)

#### Parameters
[](parameters-start)
- *bool* `set` if true, enables camera clamping.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetEnabledCameraClamp(true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetEnabledCameraClampForPlayer(int player, bool set)
```cs
void SetEnabledCameraClampForPlayer(int player, bool set)
```
#### Description
[](description-start)
Toggles camera clamping for the given player. When clamped, camera movement will be restricted to inside the red square border displayed in the Terrain Window. In order to move the camera outside of this square, the camera must be unclamped first.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set camera clamping for.
- *bool* `set` if true, enables camera clamping.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetEnabledCameraClampForPlayer(1, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraFocusUnit(unit unit, float delay, float offsetX, float offsetY)
```cs
void SetCameraFocusUnit(unit unit, float delay, float offsetX, float offsetY)
```
#### Description
[](description-start)
Sets a persistent camera focus on the given unit. Does not override previous focus, use [ClearCameraFocusUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunit) to clear previous focus before setting a new focus.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to focus the camera on.
- *float* `delay` controls how long the camera takes to recenter on the unit if it is manually moved. A delay of 0 will cause the camera to instantly snap back.
- *float* `offsetX` the X-axis offset from the unit for the camera focus.
- *float* `offsetY` the Z-axis offset from the unit for the camera focus.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.SetCameraFocusUnit(unit, 3, 5, 5)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [ClearCameraFocusUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunit)
[](extra-section-end)

## void ClearCameraFocusUnit()
```cs
void ClearCameraFocusUnit()
```
#### Description
[](description-start)
Removes any active camera focus.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ClearCameraFocusUnit()
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetCameraFocusUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcamerafocusunit)
[](extra-section-end)

## void SetCameraFocusUnitForPlayer(int player, unit unit, float delay, float offsetX, float offsetY)
```cs
void SetCameraFocusUnitForPlayer(int player, unit unit, float delay, float offsetX, float offsetY)
```
#### Description
[](description-start)
Sets a persistent camera focus on the given unit for the given player. Does not override previous focus, use [ClearCameraFocusUnitForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunitforplayer) to clear previous focus before setting a new focus.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set camera focus for.
- *unit* `unit` the unit to focus the camera on.
- *float* `delay` controls how long the camera takes to recenter on the unit if it is manually moved. A delay of 0 will cause the camera to instantly snap back.
- *float* `offsetX` the X-axis offset from the unit for the camera focus.
- *float* `offsetY` the Z-axis offset from the unit for the camera focus.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.SetCameraFocusUnitForPlayer(1, unit, 3, 5, 5)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [ClearCameraFocusUnitForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunitforplayer)
[](extra-section-end)

## void ClearCameraFocusUnitForPlayer(int player)
```cs
void ClearCameraFocusUnitForPlayer(int player)
```
#### Description
[](description-start)
Removes any active camera focus for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to clear the camera focus for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ClearCameraFocusUnitForPlayer(1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetCameraFocusUnitForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcamerafocusunitforplayer)
[](extra-section-end)

## void SetCameraFocusWithGameTime(float x, float y, float duration, bool useRealTime)
```cs
void SetCameraFocusWithGameTime(float x, float y, float duration, bool useRealTime)
```
#### Description
[](description-start)
Moves camera focus to the given coordinates.Use Game Time by default
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X coordinate for the camera focus point.
- *float* `y` the Z coordinate for the camera focus point.
- *float* `duration` the duration of the camera transition to the given point. A duration of 0 will cause the camera to instantly snap to the given point.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraFocusWithGameTime(0, 16, 3, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraFocusSmoothOvertimeForPlayerWithGameTime(int player, float x, float y, float duration, bool useRealTime)
```cs
void SetCameraFocusSmoothOvertimeForPlayerWithGameTime(int player, float x, float y, float duration, bool useRealTime)
```
#### Description
[](description-start)
Moves camera focus to the given coordinates for the given player with game time. Only use in multiplayer
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to move the camera for.
- *float* `x` the X coordinate for the camera focus point.
- *float* `y` the Z coordinate for the camera focus point.
- *float* `duration` the duration of the camera transition to the given point. A duration of 0 will cause the camera to instantly snap to the given point.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraDistanceWithGameTime(float targetDistance, float duration, bool useRealTime)
```cs
void SetCameraDistanceWithGameTime(float targetDistance, float duration, bool useRealTime)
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

## void SetCameraOrthographicSizeWithGameTime(float targetSize, float duration, bool useRealTime)
```cs
void SetCameraOrthographicSizeWithGameTime(float targetSize, float duration, bool useRealTime)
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

## void SetCameraMaxOrthographicSize(float targetSize)
```cs
void SetCameraMaxOrthographicSize(float targetSize)
```
#### Description
[](description-start)
Sets the camera's max orthographic size. Note that this only works if the camera is set to orthographic mode in map settings.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `targetSize` the max size of the orthographic camera.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraMaxOrthographicSize(10)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraOrthographicSize()
```cs
float GetCameraOrthographicSize()
```
#### Description
[](description-start)
Returns the camera's orthographic size.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraOrthographicSize())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(int player, float targetDistance, float duration, bool useRealTime)
```cs
void SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(int player, float targetDistance, float duration, bool useRealTime)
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

## void SetCameraPitchSmoothOvertimeWithGameTime(float targetPitchDeg, float duration, bool useRealTime)
```cs
void SetCameraPitchSmoothOvertimeWithGameTime(float targetPitchDeg, float duration, bool useRealTime)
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

## void SetCameraPitchSmoothOvertimeForPlayerWithGameTime(int player, float targetPitchDeg, float duration, bool useRealTime)
```cs
void SetCameraPitchSmoothOvertimeForPlayerWithGameTime(int player, float targetPitchDeg, float duration, bool useRealTime)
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

## void SetCameraYawSmoothOvertimeWithGameTime(float targetYawDeg, float duration, bool useRealTime)
```cs
void SetCameraYawSmoothOvertimeWithGameTime(float targetYawDeg, float duration, bool useRealTime)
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

## void SetCameraYawSmoothOvertimeForPlayerWithGameTime(int player, float targetYawDeg, float duration, bool useRealTime)
```cs
void SetCameraYawSmoothOvertimeForPlayerWithGameTime(int player, float targetYawDeg, float duration, bool useRealTime)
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

## float GetCameraPitch()
```cs
float GetCameraPitch()
```
#### Description
[](description-start)
Returns the camera pitch.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraPitch())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraYaw()
```cs
float GetCameraYaw()
```
#### Description
[](description-start)
Returns the camera yaw.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraYaw())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraMaxDistance()
```cs
float GetCameraMaxDistance()
```
#### Description
[](description-start)
Returns the camera's maximum zoom distance.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraMaxDistance())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetCameraMinDistance()
```cs
float GetCameraMinDistance()
```
#### Description
[](description-start)
Returns the camera's minimum zoom distance.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetCameraMinDistance())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetCameraCurrentFocalPoint()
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

## Float2 GetCameraBoundsCenterPoint()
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

## float GetCameraBoundsHeight()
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

## float GetCameraBoundsWidth()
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

## float GetCameraTargetPointMaxDistance(float x, float y)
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

## void BlockCameraInput(bool set)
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

## void BlockCameraInputForPlayer(int player, bool set)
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

## void SetCameraVisibleAreaCenter(float x, float y)
```cs
void SetCameraVisibleAreaCenter(float x, float y)
```
#### Description
[](description-start)
Moves the center of the camera visible area. This will move the players' camera(s) accordingly. This does not change the size of the camera's visible area. This can also 'overwrite' the effects of [SetEnabledCameraClamp()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setenabledcameraclamp) if the new visible area covers previously blocked by camera clamping.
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

## void SetCameraVisibleAreaWidth(float width)
```cs
void SetCameraVisibleAreaWidth(float width)
```
#### Description
[](description-start)
Sets the camera visible area's width. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaLength()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).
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

