<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Camera (1/2)](#trigger-api-referencedcei-functionscamera-12)
  * [void SetEnabledCameraClamp(bool set)](#void-setenabledcameraclampbool-set)
  * [void SetEnabledCameraClampForPlayer(int player, bool set)](#void-setenabledcameraclampforplayerint-player-bool-set)
  * [void SetCameraFocusUnit(unit unit, float delay, float offsetX, float offsetY)](#void-setcamerafocusunitunit-unit-float-delay-float-offsetx-float-offsety)
  * [void ClearCameraFocusUnit()](#void-clearcamerafocusunit)
  * [void SetCameraFocusUnitForPlayer(int player, unit unit, float delay, float offsetX, float offsetY)](#void-setcamerafocusunitforplayerint-player-unit-unit-float-delay-float-offsetx-float-offsety)
  * [void ClearCameraFocusUnitForPlayer(int player)](#void-clearcamerafocusunitforplayerint-player)
  * [void SetCameraFocus(float x, float y, float duration, bool useRealTime)](#void-setcamerafocusfloat-x-float-y-float-duration-bool-userealtime)
  * [void SetCameraFocusWithGameTime(float x, float y, float duration, bool useRealTime)](#void-setcamerafocuswithgametimefloat-x-float-y-float-duration-bool-userealtime)
  * [void SetCameraFocusSmoothOvertimeForPlayer(int player, float x, float y, float duration, bool useRealTime)](#void-setcamerafocussmoothovertimeforplayerint-player-float-x-float-y-float-duration-bool-userealtime)
  * [void SetCameraFocusSmoothOvertimeForPlayerWithGameTime(int player, float x, float y, float duration, bool useRealTime)](#void-setcamerafocussmoothovertimeforplayerwithgametimeint-player-float-x-float-y-float-duration-bool-userealtime)
  * [void SetCameraDistance(float targetDistance, float duration, bool useRealTime)](#void-setcameradistancefloat-targetdistance-float-duration-bool-userealtime)
  * [void SetCameraDistanceWithGameTime(float targetDistance, float duration, bool useRealTime)](#void-setcameradistancewithgametimefloat-targetdistance-float-duration-bool-userealtime)
  * [void SetCameraOrthographicSize(float targetSize, float duration, bool useRealTime)](#void-setcameraorthographicsizefloat-targetsize-float-duration-bool-userealtime)
  * [void SetCameraOrthographicSizeWithGameTime(float targetSize, float duration, bool useRealTime)](#void-setcameraorthographicsizewithgametimefloat-targetsize-float-duration-bool-userealtime)
  * [void SetCameraMaxOrthographicSize(float targetSize)](#void-setcameramaxorthographicsizefloat-targetsize)
  * [float GetCameraOrthographicSize()](#float-getcameraorthographicsize)
  * [void SetCameraDistanceSmoothOvertimeForPlayer(int player, float targetDistance, float duration, bool useRealTime)](#void-setcameradistancesmoothovertimeforplayerint-player-float-targetdistance-float-duration-bool-userealtime)
  * [void SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(int player, float targetDistance, float duration, bool useRealTime)](#void-setcameradistancesmoothovertimeforplayerwithgametimeint-player-float-targetdistance-float-duration-bool-userealtime)
  * [void SetCameraPitchSmoothOvertime(float targetPitchDeg, float duration, bool useRealTime)](#void-setcamerapitchsmoothovertimefloat-targetpitchdeg-float-duration-bool-userealtime)
  * [void SetCameraPitchSmoothOvertimeWithGameTime(float targetPitchDeg, float duration, bool useRealTime)](#void-setcamerapitchsmoothovertimewithgametimefloat-targetpitchdeg-float-duration-bool-userealtime)
  * [void SetCameraPitchSmoothOvertimeForPlayer(int player, float targetPitchDeg, float duration, bool useRealTime)](#void-setcamerapitchsmoothovertimeforplayerint-player-float-targetpitchdeg-float-duration-bool-userealtime)
  * [void SetCameraPitchSmoothOvertimeForPlayerWithGameTime(int player, float targetPitchDeg, float duration, bool useRealTime)](#void-setcamerapitchsmoothovertimeforplayerwithgametimeint-player-float-targetpitchdeg-float-duration-bool-userealtime)
  * [void SetCameraYawSmoothOvertime(float targetYawDeg, float duration, bool useRealTime)](#void-setcamerayawsmoothovertimefloat-targetyawdeg-float-duration-bool-userealtime)
  * [void SetCameraYawSmoothOvertimeWithGameTime(float targetYawDeg, float duration, bool useRealTime)](#void-setcamerayawsmoothovertimewithgametimefloat-targetyawdeg-float-duration-bool-userealtime)
  * [void SetCameraYawSmoothOvertimeForPlayer(int player, float targetYawDeg, float duration, bool useRealTime)](#void-setcamerayawsmoothovertimeforplayerint-player-float-targetyawdeg-float-duration-bool-userealtime)
  * [void SetCameraYawSmoothOvertimeForPlayerWithGameTime(int player, float targetYawDeg, float duration, bool useRealTime)](#void-setcamerayawsmoothovertimeforplayerwithgametimeint-player-float-targetyawdeg-float-duration-bool-userealtime)
  * [float GetCameraPitch()](#float-getcamerapitch)
  * [float GetCameraYaw()](#float-getcamerayaw)
  * [float GetCameraMaxDistance()](#float-getcameramaxdistance)
  * [float GetCameraMinDistance()](#float-getcameramindistance)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Camera (1/2) {Trigger-API-ReferenceDCEI-FunctionsCamera-12}

[](overview-start)

[](overview-end)

## void SetEnabledCameraClamp(bool set) {void-SetEnabledCameraClampbool-set}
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

## void SetEnabledCameraClampForPlayer(int player, bool set) {void-SetEnabledCameraClampForPlayerint-player-bool-set}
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

## void SetCameraFocusUnit(unit unit, float delay, float offsetX, float offsetY) {void-SetCameraFocusUnitunit-unit-float-delay-float-offsetX-float-offsetY}
```cs
void SetCameraFocusUnit(unit unit, float delay, float offsetX, float offsetY)
```
#### Description
[](description-start)
Sets a persistent camera focus on the given unit. Does not override previous focus, use [ClearCameraFocusUnit()](Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunit) to clear previous focus before setting a new focus.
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
- [ClearCameraFocusUnit()](Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunit)
[](extra-section-end)

## void ClearCameraFocusUnit() {void-ClearCameraFocusUnit}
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
- [SetCameraFocusUnit()](Trigger-API-Reference-DCEI-Functions-Camera0#setcamerafocusunit)
[](extra-section-end)

## void SetCameraFocusUnitForPlayer(int player, unit unit, float delay, float offsetX, float offsetY) {void-SetCameraFocusUnitForPlayerint-player-unit-unit-float-delay-float-offsetX-float-offsetY}
```cs
void SetCameraFocusUnitForPlayer(int player, unit unit, float delay, float offsetX, float offsetY)
```
#### Description
[](description-start)
Sets a persistent camera focus on the given unit for the given player. Does not override previous focus, use [ClearCameraFocusUnitForPlayer()](Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunitforplayer) to clear previous focus before setting a new focus.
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
- [ClearCameraFocusUnitForPlayer()](Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunitforplayer)
[](extra-section-end)

## void ClearCameraFocusUnitForPlayer(int player) {void-ClearCameraFocusUnitForPlayerint-player}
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
- [SetCameraFocusUnitForPlayer()](Trigger-API-Reference-DCEI-Functions-Camera0#setcamerafocusunitforplayer)
[](extra-section-end)

## void SetCameraFocus(float x, float y, float duration, bool useRealTime) {void-SetCameraFocusfloat-x-float-y-float-duration-bool-useRealTime}
```cs
void SetCameraFocus(float x, float y, float duration, bool useRealTime)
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

## void SetCameraFocusWithGameTime(float x, float y, float duration, bool useRealTime) {void-SetCameraFocusWithGameTimefloat-x-float-y-float-duration-bool-useRealTime}
```cs
void SetCameraFocusWithGameTime(float x, float y, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void SetCameraFocusSmoothOvertimeForPlayer(int player, float x, float y, float duration, bool useRealTime) {void-SetCameraFocusSmoothOvertimeForPlayerint-player-float-x-float-y-float-duration-bool-useRealTime}
```cs
void SetCameraFocusSmoothOvertimeForPlayer(int player, float x, float y, float duration, bool useRealTime)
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

## void SetCameraFocusSmoothOvertimeForPlayerWithGameTime(int player, float x, float y, float duration, bool useRealTime) {void-SetCameraFocusSmoothOvertimeForPlayerWithGameTimeint-player-float-x-float-y-float-duration-bool-useRealTime}
```cs
void SetCameraFocusSmoothOvertimeForPlayerWithGameTime(int player, float x, float y, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void SetCameraDistance(float targetDistance, float duration, bool useRealTime) {void-SetCameraDistancefloat-targetDistance-float-duration-bool-useRealTime}
```cs
void SetCameraDistance(float targetDistance, float duration, bool useRealTime)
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

## void SetCameraDistanceWithGameTime(float targetDistance, float duration, bool useRealTime) {void-SetCameraDistanceWithGameTimefloat-targetDistance-float-duration-bool-useRealTime}
```cs
void SetCameraDistanceWithGameTime(float targetDistance, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Sets the camera zoom distance with smooth transition under certain duration of time. 
[](description-end)

#### Parameters
[](parameters-start)
- *float* `targetDistance` the amount of time the timer runs for.
- *float* `duration` the amount of time the timer runs for.
- *bool* `useRealTime` if true, uses real time instead of game time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraDistanceWithGameTime(15, 2, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraOrthographicSize(float targetSize, float duration, bool useRealTime) {void-SetCameraOrthographicSizefloat-targetSize-float-duration-bool-useRealTime}
```cs
void SetCameraOrthographicSize(float targetSize, float duration, bool useRealTime)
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

## void SetCameraOrthographicSizeWithGameTime(float targetSize, float duration, bool useRealTime) {void-SetCameraOrthographicSizeWithGameTimefloat-targetSize-float-duration-bool-useRealTime}
```cs
void SetCameraOrthographicSizeWithGameTime(float targetSize, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Sets the camera's orthographic size. Note that this only works if the camera is set to orthographic mode in map settings.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `targetSize` the size of the orthographic camera.
- *float* `duration` the duration of the camera transition.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraOrthographicSizeWithGameTime(5, 2, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraMaxOrthographicSize(float targetSize) {void-SetCameraMaxOrthographicSizefloat-targetSize}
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

## float GetCameraOrthographicSize() {float-GetCameraOrthographicSize}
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

## void SetCameraDistanceSmoothOvertimeForPlayer(int player, float targetDistance, float duration, bool useRealTime) {void-SetCameraDistanceSmoothOvertimeForPlayerint-player-float-targetDistance-float-duration-bool-useRealTime}
```cs
void SetCameraDistanceSmoothOvertimeForPlayer(int player, float targetDistance, float duration, bool useRealTime)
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

## void SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(int player, float targetDistance, float duration, bool useRealTime) {void-SetCameraDistanceSmoothOvertimeForPlayerWithGameTimeint-player-float-targetDistance-float-duration-bool-useRealTime}
```cs
void SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(int player, float targetDistance, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Sets the camera zoom distance for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `targetDistance` the distance for the camera.
- *float* `duration` the duration of the camera transition. A duration of 0 will cause the camera to instantly snap to the new distance.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraDistanceSmoothOvertimeForPlayerWithGameTime(1, 15, 2, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraPitchSmoothOvertime(float targetPitchDeg, float duration, bool useRealTime) {void-SetCameraPitchSmoothOvertimefloat-targetPitchDeg-float-duration-bool-useRealTime}
```cs
void SetCameraPitchSmoothOvertime(float targetPitchDeg, float duration, bool useRealTime)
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

## void SetCameraPitchSmoothOvertimeWithGameTime(float targetPitchDeg, float duration, bool useRealTime) {void-SetCameraPitchSmoothOvertimeWithGameTimefloat-targetPitchDeg-float-duration-bool-useRealTime}
```cs
void SetCameraPitchSmoothOvertimeWithGameTime(float targetPitchDeg, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Sets the camera pitch.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `targetPitchDeg` the pitch of the camera. Acceptable values range from 11-90. Values over or under will be clamped.
- *float* `duration` the duration of the camera transition. A duration of 0 will cause the camera to instantly snap to the new pitch.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraPitchSmoothOvertimeWithGameTime(35, 2, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraPitchSmoothOvertimeForPlayer(int player, float targetPitchDeg, float duration, bool useRealTime) {void-SetCameraPitchSmoothOvertimeForPlayerint-player-float-targetPitchDeg-float-duration-bool-useRealTime}
```cs
void SetCameraPitchSmoothOvertimeForPlayer(int player, float targetPitchDeg, float duration, bool useRealTime)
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

## void SetCameraPitchSmoothOvertimeForPlayerWithGameTime(int player, float targetPitchDeg, float duration, bool useRealTime) {void-SetCameraPitchSmoothOvertimeForPlayerWithGameTimeint-player-float-targetPitchDeg-float-duration-bool-useRealTime}
```cs
void SetCameraPitchSmoothOvertimeForPlayerWithGameTime(int player, float targetPitchDeg, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Sets the camera pitch for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to set the camera for.
- *float* `targetPitchDeg` the pitch of the camera. Acceptable values range from 11-90. Values over or under will be clamped.
- *float* `duration` the duration of the camera transition. A duration of 0 will cause the camera to instantly snap to the new pitch.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraPitchSmoothOvertimeForPlayerWithGameTime(1, 35, 2, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraYawSmoothOvertime(float targetYawDeg, float duration, bool useRealTime) {void-SetCameraYawSmoothOvertimefloat-targetYawDeg-float-duration-bool-useRealTime}
```cs
void SetCameraYawSmoothOvertime(float targetYawDeg, float duration, bool useRealTime)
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

## void SetCameraYawSmoothOvertimeWithGameTime(float targetYawDeg, float duration, bool useRealTime) {void-SetCameraYawSmoothOvertimeWithGameTimefloat-targetYawDeg-float-duration-bool-useRealTime}
```cs
void SetCameraYawSmoothOvertimeWithGameTime(float targetYawDeg, float duration, bool useRealTime)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Sets the camera yaw to the given angle.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `targetPitchDeg` the yaw of the camera in degrees. A positive value produces a clockwise spin, while a negative value produces a counterclockwise spin. This value is not capped. Excessively high values with short durations may be inadvisable.
- *float* `duration` the duration of the camera transition. A duration of 0 will cause the camera to instantly snap to the new yaw.
- *bool* `useRealTime` if true, the duration is tracked via real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetCameraYawSmoothOvertime(360, 4, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraYawSmoothOvertimeForPlayer(int player, float targetYawDeg, float duration, bool useRealTime) {void-SetCameraYawSmoothOvertimeForPlayerint-player-float-targetYawDeg-float-duration-bool-useRealTime}
```cs
void SetCameraYawSmoothOvertimeForPlayer(int player, float targetYawDeg, float duration, bool useRealTime)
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

## void SetCameraYawSmoothOvertimeForPlayerWithGameTime(int player, float targetYawDeg, float duration, bool useRealTime) {void-SetCameraYawSmoothOvertimeForPlayerWithGameTimeint-player-float-targetYawDeg-float-duration-bool-useRealTime}
```cs
void SetCameraYawSmoothOvertimeForPlayerWithGameTime(int player, float targetYawDeg, float duration, bool useRealTime)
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

## float GetCameraPitch() {float-GetCameraPitch}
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

## float GetCameraYaw() {float-GetCameraYaw}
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

## float GetCameraMaxDistance() {float-GetCameraMaxDistance}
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

## float GetCameraMinDistance() {float-GetCameraMinDistance}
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

