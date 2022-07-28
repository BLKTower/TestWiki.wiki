<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Unit (2/3)](#trigger-api-referencedcei-functionsunit-23)
  * [float GetUnitTotalDamage(unit unit)](#float-getunittotaldamageunit-unit)
  * [int GetUnitWaypointNodeIndex(unit unit)](#int-getunitwaypointnodeindexunit-unit)
  * [Float2 GetUnitPosition2D(unit unit)](#float2-getunitposition2dunit-unit)
  * [Float3 GetUnitPosition3D(unit unit)](#float3-getunitposition3dunit-unit)
  * [void SetUnitPosition2D(unit unit, float x, float z)](#void-setunitposition2dunit-unit-float-x-float-z)
  * [void SetUnitPosition3D(unit unit, float x, float y, float z)](#void-setunitposition3dunit-unit-float-x-float-y-float-z)
  * [void SetUnitPosition2DWithInterpolation(unit unit, float x, float z)](#void-setunitposition2dwithinterpolationunit-unit-float-x-float-z)
  * [void SetUnitPosition3DWithInterpolation(unit unit, float x, float y, float z)](#void-setunitposition3dwithinterpolationunit-unit-float-x-float-y-float-z)
  * [Float3 GetUnitRotationEuler(unit unit)](#float3-getunitrotationeulerunit-unit)
  * [void SetUnitRotationEuler(unit unit, float x, float y, float z)](#void-setunitrotationeulerunit-unit-float-x-float-y-float-z)
  * [void MoveAttack(unit target, float x, float z)](#void-moveattackunit-target-float-x-float-z)
  * [bool UnitExists(unit unit)](#bool-unitexistsunit-unit)
  * [bool UnitIsAlive(unit unit)](#bool-unitisaliveunit-unit)
  * [bool UnitIsMoving(unit unit)](#bool-unitismovingunit-unit)
  * [void EnableUnitSelection(unit target)](#void-enableunitselectionunit-target)
  * [void EnableUnitSelectionSync(unit target)](#void-enableunitselectionsyncunit-target)
  * [void DisableUnitSelection(unit target)](#void-disableunitselectionunit-target)
  * [void DisableUnitSelectionSync(unit target)](#void-disableunitselectionsyncunit-target)
  * [float GetMaxShield(unit unit)](#float-getmaxshieldunit-unit)
  * [void SetMaxShield(unit unit, float value)](#void-setmaxshieldunit-unit-float-value)
  * [float GetShield(unit unit)](#float-getshieldunit-unit)
  * [void AddShield(unit unit, float value)](#void-addshieldunit-unit-float-value)
  * [void SetShield(unit unit, float value)](#void-setshieldunit-unit-float-value)
  * [float GetMaxHealth(unit unit)](#float-getmaxhealthunit-unit)
  * [void SetMaxHealth(unit unit, float value)](#void-setmaxhealthunit-unit-float-value)
  * [float GetMaxMana(unit unit)](#float-getmaxmanaunit-unit)
  * [void SetMaxMana(unit unit, float value)](#void-setmaxmanaunit-unit-float-value)
  * [void SetGoldBounty(unit unit, float amount)](#void-setgoldbountyunit-unit-float-amount)
  * [void ApplyWaypoint(unit unit, string waypointName, float waypointDispersal)](#void-applywaypointunit-unit-string-waypointname-float-waypointdispersal)
  * [void ApplyWaypoint(unit unit, WaypointOptions option)](#void-applywaypointunit-unit-waypointoptions-option)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Unit (2/3) {Trigger-API-ReferenceDCEI-FunctionsUnit-23}

[](overview-start)

[](overview-end)

## float GetUnitTotalDamage(unit unit) {float-GetUnitTotalDamageunit-unit}
```cs
float GetUnitTotalDamage(unit unit)
```
#### Description
[](description-start)
Returns the total amount of damage a unit has dealt.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the total damage of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local total_damage = DCEI.GetUnitTotalDamage(unit)
DCEI.LogMessage(total_damage)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetUnitWaypointNodeIndex(unit unit) {int-GetUnitWaypointNodeIndexunit-unit}
```cs
int GetUnitWaypointNodeIndex(unit unit)
```
#### Description
[](description-start)
Returns the index of the waypoint a unit is traveling to.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the waypoint node index from.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.ApplyWapoint(unit, waypointoptions)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [ApplyWaypoint()](#applywaypoint)
- [GetWaypointPaths()](#getwaypointpaths)
- [GetWaypointPathStartPosition()](#getwaypointpathstartposition)
[](extra-section-end)

## Float2 GetUnitPosition2D(unit unit) {Float2-GetUnitPosition2Dunit-unit}
```cs
Float2 GetUnitPosition2D(unit unit)
```
#### Description
[](description-start)
Returns the [position](Trigger-API-Reference-DCEI-Types#float2) of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the position of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local position = DCEI.GetUnitPosition2D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float3 GetUnitPosition3D(unit unit) {Float3-GetUnitPosition3Dunit-unit}
```cs
Float3 GetUnitPosition3D(unit unit)
```
#### Description
[](description-start)
Returns the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the position of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local position = DCEI.GetUnitPosition3D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y .. ", " .. position.z)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetUnitPosition2D(unit unit, float x, float z) {void-SetUnitPosition2Dunit-unit-float-x-float-z}
```cs
void SetUnitPosition2D(unit unit, float x, float z)
```
#### Description
[](description-start)
Sets the [position](Trigger-API-Reference-DCEI-Types#float2) of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the position of.
- *float* `x` the x-axis coordinate of the new position.
- *float* `z` the z-axis coordinate of the new position.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local position = DCEI.GetUnitPosition2D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y)

DCEI.SetUnitPosition2D(unit, 15, 15)

position = DCEI.GetUnitPosition2D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetUnitPosition2DWithInterpolation()](#setunitposition2dwithinterpolation)
[](extra-section-end)

## void SetUnitPosition3D(unit unit, float x, float y, float z) {void-SetUnitPosition3Dunit-unit-float-x-float-y-float-z}
```cs
void SetUnitPosition3D(unit unit, float x, float y, float z)
```
#### Description
[](description-start)
Sets the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the position of.
- *float* `x` the x-axis coordinate of the new position.
- *float* `y` the y-axis coordinate of the new position.
- *float* `z` the z-axis coordinate of the new position.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local position = DCEI.GetUnitPosition3D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y .. ", " .. position.z)

DCEI.SetUnitPosition3D(unit, 15, 1, 15)

position = DCEI.GetUnitPosition3D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y .. ", " .. position.z)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetUnitPosition3DWithInterpolation()](#setunitposition3dwithinterpolation)
[](extra-section-end)

## void SetUnitPosition2DWithInterpolation(unit unit, float x, float z) {void-SetUnitPosition2DWithInterpolationunit-unit-float-x-float-z}
```cs
void SetUnitPosition2DWithInterpolation(unit unit, float x, float z)
```
#### Description
[](description-start)
Sets the [position](Trigger-API-Reference-DCEI-Types#float2) of a unit while causing it to seemingly leap to that position.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the position of.
- *float* `x` the x-axis coordinate of the new position.
- *float* `z` the z-axis coordinate of the new position.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local position = DCEI.GetUnitPosition2D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y)

DCEI.SetUnitPosition2DWithInterpolation(unit, 15, 15)

position = DCEI.GetUnitPosition2D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetUnitPosition2D()](#setunitposition2d)
[](extra-section-end)

## void SetUnitPosition3DWithInterpolation(unit unit, float x, float y, float z) {void-SetUnitPosition3DWithInterpolationunit-unit-float-x-float-y-float-z}
```cs
void SetUnitPosition3DWithInterpolation(unit unit, float x, float y, float z)
```
#### Description
[](description-start)
Sets the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a unit while causing it to seemingly leap to that position.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the position of.
- *float* `x` the x-axis coordinate of the new position.
- *float* `y` the y-axis coordinate of the new position.
- *float* `z` the z-axis coordinate of the new position.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local position = DCEI.GetUnitPosition3D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y .. ", " .. position.z)

DCEI.SetUnitPosition3DWithInterpolation(unit, 15, 1, 15)

position = DCEI.GetUnitPosition3D(unit)
DCEI.LogMessage("Unit position " .. position.x .. ", " .. position.y .. ", " .. position.z)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetUnitPosition3D()](#setunitposition3d)
[](extra-section-end)

## Float3 GetUnitRotationEuler(unit unit) {Float3-GetUnitRotationEulerunit-unit}
```cs
Float3 GetUnitRotationEuler(unit unit)
```
#### Description
[](description-start)
Returns the [3d facing](Trigger-API-Reference-DCEI-Types#float3) of a unit as a set of [Euler Angles](https://en.wikipedia.org/wiki/Euler_angles).
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the facing of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local rotation = DCEI.GetUnitRotationEuler(unit)
DCEI.LogMessage("Unit rotation: " .. rotation.x .. ", " .. rotation.y .. ", " .. rotation.z)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TurnUnitTowards()](#turnunittowards)
- [GetUnitFacing2D()](#getunitfacing2d)
- [SetUnitRotationEuler()](#setunitrotationeuler)
[](extra-section-end)

## void SetUnitRotationEuler(unit unit, float x, float y, float z) {void-SetUnitRotationEulerunit-unit-float-x-float-y-float-z}
```cs
void SetUnitRotationEuler(unit unit, float x, float y, float z)
```
#### Description
[](description-start)
Sets the facing of a unit using [Euler Angles](https://en.wikipedia.org/wiki/Euler_angles).
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the facing of of.
- *float* `x` the x-axis rotation.
- *float* `y` the y-axis rotation.
- *float* `z` the z-axis rotation.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local rotation = DCEI.GetUnitRotationEuler(unit)
DCEI.LogMessage("Unit rotation: " .. rotation.x .. ", " .. rotation.y .. ", " .. rotation.z)

DCEI.SetUnitRotationEuler(unit,90, 150, 270)

rotation = DCEI.GetUnitRotationEuler(unit)
DCEI.LogMessage("Unit rotation: " .. rotation.x .. ", " .. rotation.y .. ", " .. rotation.z)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TurnUnitTowards()](#turnunittowards)
- [GetUnitFacing2D()](#getunitfacing2d)
- [GetUnitRotationEuler()](#getunitrotationeuler)
[](extra-section-end)

## void MoveAttack(unit target, float x, float z) {void-MoveAttackunit-target-float-x-float-z}
```cs
void MoveAttack(unit target, float x, float z)
```
#### Description
[](description-start)
Issues an order for a unit to move to a target point while attacking any enemies they come across while moving.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to issue the order to.
- *float* `x` the x-axis coordinate of the target point.
- *float* `z` the z-axis coordinate of the target point.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local enemy = DCEI.CreateUnit(-1, -1, unit_type, 12, 12)

DCEI.MoveAttack(unit, 10, 10)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [Move()](#move)
- [Attack()](#attack)
- [TriggerAddUnitMoveCommandEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitmovecommandevent)
[](extra-section-end)

## bool UnitExists(unit unit) {bool-UnitExistsunit-unit}
```cs
bool UnitExists(unit unit)
```
#### Description
[](description-start)
Returns true is a units exists.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local status = DCEI.UnitExists(DCEI.UnitAny)
DCEI.LogMessage(status)

local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

status = DCEI.UnitExists(unit)
DCEI.LogMessage(status)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [UnitIsAlive()](#unitisalive)
- [UnitIsMoving()](#unitismoving)
[](extra-section-end)

## bool UnitIsAlive(unit unit) {bool-UnitIsAliveunit-unit}
```cs
bool UnitIsAlive(unit unit)
```
#### Description
[](description-start)
Returns true if a unit is alive.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local status = DCEI.UnitIsAlive(unit)
DCEI.LogMessage("Unit is " .. (status and "alive." or "dead."))
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [UnitExists()](#unitexists)
- [UnitIsMoving()](#unitismoving)
[](extra-section-end)

## bool UnitIsMoving(unit unit) {bool-UnitIsMovingunit-unit}
```cs
bool UnitIsMoving(unit unit)
```
#### Description
[](description-start)
Returns true if a unit is moving.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

local status = DCEI.UnitIsMoving(unit)
DCEI.LogMessage("Unit is " .. (status and "" or "not ") .. "moving.")

DCEI.Move(unit, 13, 13)
DCEI.TriggerAddTimerEventElapsed(function()
    status = DCEI.UnitIsMoving(unit)
    DCEI.LogMessage("Unit is " .. (status and "" or "not ") .. "moving.")
end, 0.5, false, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [UnitExists()](#unitexists)
- [UnitIsAlive()](#unitisalive)
- [TriggerAddUnitMoveCommandEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitmovecommandevent)
[](extra-section-end)

## void EnableUnitSelection(unit target) {void-EnableUnitSelectionunit-target}
```cs
void EnableUnitSelection(unit target)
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

## void EnableUnitSelectionSync(unit target) {void-EnableUnitSelectionSyncunit-target}
```cs
void EnableUnitSelectionSync(unit target)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Enables selection for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `target` the unit to enable selection on.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, z = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, z)

DCEI.DisableUnitSelection(unit)
DCEI.EnableUnitSelection(unit)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddUnitSelectedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitselectedevent)
- [TriggerAddUnitDeselectedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdeselectedevent)
[](extra-section-end)

## void DisableUnitSelection(unit target) {void-DisableUnitSelectionunit-target}
```cs
void DisableUnitSelection(unit target)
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

## void DisableUnitSelectionSync(unit target) {void-DisableUnitSelectionSyncunit-target}
```cs
void DisableUnitSelectionSync(unit target)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Disables selection for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `target` the unit to disable selection on.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, z = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, z)

DCEI.DisableUnitSelection(unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetMaxShield(unit unit) {float-GetMaxShieldunit-unit}
```cs
float GetMaxShield(unit unit)
```
#### Description
[](description-start)
Returns the maximum shields of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetShield(unit, 5)
    DCEI.SetMaxShield(unit,30)
    local shields = DCEI.GetShield(unit)
    local max_shields = DCEI.GetMaxShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")

    DCEI.AddShield(unit, 10)
    shields = DCEI.GetShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMaxShield(unit unit, float value) {void-SetMaxShieldunit-unit-float-value}
```cs
void SetMaxShield(unit unit, float value)
```
#### Description
[](description-start)
Sets the maximum shields for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to modify.
- *float* `value` the new maximum for the unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetShield(unit, 5)
    DCEI.SetMaxShield(unit,30)
    local shields = DCEI.GetShield(unit)
    local max_shields = DCEI.GetMaxShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")

    DCEI.AddShield(unit, 10)
    shields = DCEI.GetShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetShield(unit unit) {float-GetShieldunit-unit}
```cs
float GetShield(unit unit)
```
#### Description
[](description-start)
Returns the current shields of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetShield(unit, 5)
    DCEI.SetMaxShield(unit,30)
    local shields = DCEI.GetShield(unit)
    local max_shields = DCEI.GetMaxShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")

    DCEI.AddShield(unit, 10)
    shields = DCEI.GetShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void AddShield(unit unit, float value) {void-AddShieldunit-unit-float-value}
```cs
void AddShield(unit unit, float value)
```
#### Description
[](description-start)
Increases the current shields of a unit by a set amount up to its maximum.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to add shields to.
- *float* `amount` the amount of shields to add.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetShield(unit, 5)
    DCEI.SetMaxShield(unit,30)
    local shields = DCEI.GetShield(unit)
    local max_shields = DCEI.GetMaxShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")

    DCEI.AddShield(unit, 10)
    shields = DCEI.GetShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetShield(unit unit, float value) {void-SetShieldunit-unit-float-value}
```cs
void SetShield(unit unit, float value)
```
#### Description
[](description-start)
Increases the current shields of a unit by a set amount up to its maximum.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to add shields to.
- *float* `value` the amount of shields to add.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetShield(unit, 5)
    DCEI.SetMaxShield(unit,30)
    local shields = DCEI.GetShield(unit)
    local max_shields = DCEI.GetMaxShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")

    DCEI.AddShield(unit, 10)
    shields = DCEI.GetShield(unit)
    DCEI.LogMessage(unit_type .. " has " .. shields .. "/" .. max_shields .. " shields currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetMaxHealth(unit unit) {float-GetMaxHealthunit-unit}
```cs
float GetMaxHealth(unit unit)
```
#### Description
[](description-start)
Returns the maximum health of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetHealth(unit, 5)
    DCEI.SetMaxHealth(unit,30)
    local hp = DCEI.GetHealth(unit)
    local max_hp = DCEI.GetMaxHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")

    DCEI.AddHealth(unit, 10)
    hp = DCEI.GetHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMaxHealth(unit unit, float value) {void-SetMaxHealthunit-unit-float-value}
```cs
void SetMaxHealth(unit unit, float value)
```
#### Description
[](description-start)
Sets the maximum health for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to modify.
- *float* `value` the new maximum for the unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetHealth(unit, 5)
    DCEI.SetMaxHealth(unit,30)
    local hp = DCEI.GetHealth(unit)
    local max_hp = DCEI.GetMaxHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")

    DCEI.AddHealth(unit, 10)
    hp = DCEI.GetHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetMaxMana(unit unit) {float-GetMaxManaunit-unit}
```cs
float GetMaxMana(unit unit)
```
#### Description
[](description-start)
Returns the maximum mana of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetMaxMana(unit, 20)
    DCEI.SetMana(5)
    local mana = DCEI.GetMana(unit)
    local max_mana = DCEI.GetMaxMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")

    DCEI.AddMana(unit, 10)
    mana = DCEI.GetMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMaxMana(unit unit, float value) {void-SetMaxManaunit-unit-float-value}
```cs
void SetMaxMana(unit unit, float value)
```
#### Description
[](description-start)
Sets the maximum mana for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to modify.
- *float* `value` the new maximum for the unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(function()
    local team_id = 1
    local player_id = 1
    local unit_type = "Standard MeleeUnit"
    local x, y = 16, 16
    local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
    DCEI.Wait(1)

    DCEI.SetMaxMana(unit, 20)
    DCEI.SetMana(5)
    local mana = DCEI.GetMana(unit)
    local max_mana = DCEI.GetMaxMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")

    DCEI.AddMana(unit, 10)
    mana = DCEI.GetMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")
end, 
0.0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGoldBounty(unit unit, float amount) {void-SetGoldBountyunit-unit-float-amount}
```cs
void SetGoldBounty(unit unit, float amount)
```
#### Description
[](description-start)
Sets the [bounty](Trigger-API-Reference-DCEI-Functions-Unit#setgoldbounty) for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the bounty on.
- *float* `amount` the amount of gold the unit is worth.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.SetGoldBounty(unit, 5.0)
local bounty = DCEI.GetUnitBounty(unit)
DCEI.LogMessage(unit_type .. " has a bounty of " .. bounty .. " gold.")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitBounty()](#getunitbounty)
[](extra-section-end)

## void ApplyWaypoint(unit unit, string waypointName, float waypointDispersal) {void-ApplyWaypointunit-unit-string-waypointName-float-waypointDispersal}
```cs
void ApplyWaypoint(unit unit, string waypointName, float waypointDispersal)
```
#### Description
[](description-start)
Commands a unit attempt to move along the specified waypoints.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to command.
- *string* `waypointName` the waypoint to move along.
- *float* `waypointDispersal` the pathing offset to follow. `0.5` is center, `0` is left, `1` is right.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua

```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ApplyWaypoint(unit unit, WaypointOptions option) {void-ApplyWaypointunit-unit-WaypointOptions-option}
```cs
void ApplyWaypoint(unit unit, WaypointOptions option)
```
#### Description
[](description-start)

[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua

```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWaypointNodeIndex()](#getunitwaypointnodeindex)
- [GetWaypointPaths()](#getwaypointpaths)
- [GetWaypointPathStartPosition()](#getwaypointpathstartposition)
[](extra-section-end)

