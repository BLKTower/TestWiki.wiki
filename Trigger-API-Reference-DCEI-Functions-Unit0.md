<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Unit (1/3)](#trigger-api-referencedcei-functionsunit-13)
  * [unit CreateUnitFilter(UnitFilter filter)](#unit-createunitfilterunitfilter-filter)
  * [unit CreateUnit(int teamId, int playerId, string unitType, float x, float z, float dx, float dz)](#unit-createunitint-teamid-int-playerid-string-unittype-float-x-float-z-float-dx-float-dz)
  * [void KillUnit(unit unit)](#void-killunitunit-unit)
  * [void RemoveUnit(unit unit)](#void-removeunitunit-unit)
  * [void RemoveUnitSync(unit unit)](#void-removeunitsyncunit-unit)
  * [string GetUnitType(unit unit)](#string-getunittypeunit-unit)
  * [double GetUnitTypeHealth(string unitType)](#double-getunittypehealthstring-unittype)
  * [string GetUnitDisplayName(unit unit)](#string-getunitdisplaynameunit-unit)
  * [string GetUnitCategory(unit unit)](#string-getunitcategoryunit-unit)
  * [void Move(unit unit, float x, float z)](#void-moveunit-unit-float-x-float-z)
  * [void Attack(unit unit, unit target)](#void-attackunit-unit-unit-target)
  * [void DirectionalMove(unit target, float right, float up)](#void-directionalmoveunit-target-float-right-float-up)
  * [void TurnUnitTowards(unit unit, float dx, float dz, float duration)](#void-turnunittowardsunit-unit-float-dx-float-dz-float-duration)
  * [float GetHealth(unit unit)](#float-gethealthunit-unit)
  * [void AddHealth(unit unit, float value)](#void-addhealthunit-unit-float-value)
  * [void SetHealth(unit unit, float value)](#void-sethealthunit-unit-float-value)
  * [void SetUnitOwner(unit unit, int playerId)](#void-setunitownerunit-unit-int-playerid)
  * [void SetUnitTeamId(unit unit, int teamId)](#void-setunitteamidunit-unit-int-teamid)
  * [float GetMana(unit unit)](#float-getmanaunit-unit)
  * [void AddMana(unit unit, float value)](#void-addmanaunit-unit-float-value)
  * [void SetMana(unit unit, float value)](#void-setmanaunit-unit-float-value)
  * [Float2 GetUnitFacing2D(unit unit)](#float2-getunitfacing2dunit-unit)
  * [float GetUnitBounty(unit unit)](#float-getunitbountyunit-unit)
  * [object GetUnitBehaviorList(unit unit)](#object-getunitbehaviorlistunit-unit)
  * [object GetUnitWeaponList(unit unit)](#object-getunitweaponlistunit-unit)
  * [object GetUnitAbilityList(unit unit)](#object-getunitabilitylistunit-unit)
  * [void ApplyTag(unit unit, string tagName, float duration, int stackCount)](#void-applytagunit-unit-string-tagname-float-duration-int-stackcount)
  * [void RemoveTag(unit unit, string tagName, int stackCount)](#void-removetagunit-unit-string-tagname-int-stackcount)
  * [int GetUnitTagCount(unit unit, string tagName)](#int-getunittagcountunit-unit-string-tagname)
  * [object GetUnitTagList(unit unit)](#object-getunittaglistunit-unit)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Unit (1/3) {Trigger-API-ReferenceDCEI-FunctionsUnit-13}

[](overview-start)

[](overview-end)

## unit CreateUnitFilter(UnitFilter filter) {unit-CreateUnitFilterUnitFilter-filter}
```cs
unit CreateUnitFilter(UnitFilter filter)
```
#### Description
[](description-start)
Create a unit with the unit filter.
[](description-end)

#### Parameters
[](parameters-start)
- *UnitFilter* `filter` the unit filter to create.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_filter = DCEI.CreateUnitFilter({team = 1, name = "Standard MeleeUnit"})
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## unit CreateUnit(int teamId, int playerId, string unitType, float x, float z, float dx, float dz) {unit-CreateUnitint-teamId-int-playerId-string-unitType-float-x-float-z-float-dx-float-dz}
```cs
unit CreateUnit(int teamId, int playerId, string unitType, float x, float z, float dx, float dz)
```
#### Description
[](description-start)
Creates a unit at the specified location using default facing.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `teamId` which team to create the unit for. Use `1` for local player and `-1` for enemy.
- *int* `playerId` which player to create the unit for. Use `1` for local player and `-1` for enemy.
- *string* `unitTypeName` the unit type to create.
- *float* `x` the x coordinate of where to create the unit.
- *float* `z` the y coordinate of where to create the unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, z = 16, 16
DCEI.CreateUnit(team_id, player_id, unit_type, x, z)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddUnitSpawnEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitspawnevent)
[](extra-section-end)

## void KillUnit(unit unit) {void-KillUnitunit-unit}
```cs
void KillUnit(unit unit)
```
#### Description
[](description-start)
Kills a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to kill.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
DCEI.KillUnitAsync(unit)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddUnitDiedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdiedevent)
[](extra-section-end)

## void RemoveUnit(unit unit) {void-RemoveUnitunit-unit}
```cs
void RemoveUnit(unit unit)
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

## void RemoveUnitSync(unit unit) {void-RemoveUnitSyncunit-unit}
```cs
void RemoveUnitSync(unit unit)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Removes a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to remove.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, z = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, z)
DCEI.RemoveUnitSync(unit)
```
[](example-usage-end)

[](extra-section-start)
#### Related
-  [TriggerAddUnitRemovedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitremovedevent)
[](extra-section-end)

## string GetUnitType(unit unit) {string-GetUnitTypeunit-unit}
```cs
string GetUnitType(unit unit)
```
#### Description
[](description-start)
Returns the unit name as a string.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the name of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local unit_name = DCEI.UnitName(unit)

-- prints "Standard MeleeUnit
DCEI.LogMessage(unit_name)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## double GetUnitTypeHealth(string unitType) {double-GetUnitTypeHealthstring-unitType}
```cs
double GetUnitTypeHealth(string unitType)
```
#### Description
[](description-start)
Returns the maximum health for a unit type.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `unitType` the unit type to get the health of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = "Standard MeleeUnit"
local health = DCEI.GetUnitTypeHealth(unit_type)
DCEI.LogMessage(health)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [Max Health (Data)](Data-Unit#max-health)
[](extra-section-end)

## string GetUnitDisplayName(unit unit) {string-GetUnitDisplayNameunit-unit}
```cs
string GetUnitDisplayName(unit unit)
```
#### Description
[](description-start)
Returns the [Display Name](Data-Unit#display-name) of a unit as a string.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit whose display name to get.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local display_name = DCEI.UnitDisplayName(unit)
DCEI.LogMessage(display_name)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [Display Name (Data)](Data-Unit#display-name)
[](extra-section-end)

## string GetUnitCategory(unit unit) {string-GetUnitCategoryunit-unit}
```cs
string GetUnitCategory(unit unit)
```
#### Description
[](description-start)
Returns the unit category of a unit as a string (Unit, Missile, or Structure).
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit whose unit category to get.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local unit_category = DCEI.UnitType(unit)

-- prints "Unit"
DCEI.LogMessage(unit_category)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void Move(unit unit, float x, float z) {void-Moveunit-unit-float-x-float-z}
```cs
void Move(unit unit, float x, float z)
```
#### Description
[](description-start)
Issues an order for a unit to move to a target point.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `target` the unit to issue the order to.
- *float* `x` the x-axis coordinate to move towards.
- *float* `z` the z-axis coordinate to move towards.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.TriggerAddUnitMoveCommandEvent(unit, OnUnitMoveCommand)

function OnUnitMoveCommand(destination)
    local unit = DCEI.TriggeringUnit
    local unit_name = DCEI.UnitName(unit)
    local position = DCEI.GetUnitPosition2D(unit)

    local message = string.format("%q is moving to (%.2f, %.2f) from (%.2f, %.2f).", unit_name, destination.x, destination.y, position.x, position.y)
    DCEI.LogMessage(message)
end

DCEI.Move(unit, 15, 15)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [DirectionalMove()](#directionalmove)
- [MoveAttack()](#moveattack)
- [TriggerAddUnitMoveCommandEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitmovecommandevent)
[](extra-section-end)

## void Attack(unit unit, unit target) {void-Attackunit-unit-unit-target}
```cs
void Attack(unit unit, unit target)
```
#### Description
[](description-start)
Issues an order for a unit to attack another unit, causing it to move to get in range if necessary.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the attacking unit.
- *unit* `target` the unit to attack.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local target = DCEI.CreateUnit(team_id, player_id, unit_type, x + 1, y + 1)

DCEI.Attack(unit, target)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [MoveAttack()](#moveattack)
[](extra-section-end)

## void DirectionalMove(unit target, float right, float up) {void-DirectionalMoveunit-target-float-right-float-up}
```cs
void DirectionalMove(unit target, float right, float up)
```
#### Description
[](description-start)
Issues an order for the unit to move in a specified direction.

**Notes:** The unit will not attempt to navigate around units or obstacles when using Directional Move. This function only runs for a single frame. To have the unit continue to move in a specific direction, this function must be run each frame. This useful for games with that use WASD or joystick movement to control units.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to issue the move order to.
- *float* `right` a value between -1.0 and 1.0 that indicates the relative speed and direction to move along the x-axis.
- *float* `up` a value between -1.0 and 1.0 that indicates the relative speed and direction to move along the y-axis.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

function OnJoystickMove()
    local axes = DCEI.TriggeringJoystickAxes
    -- order unit to move in direction of joystick axes
    DCEI.LogMessage("(" .. axes.x .. ", " .. axes.y .. ")")
    DCEI.DirectionalMove(unit, axes.x, axes.y)
end

DCEI.TriggerAddJoystickEvent(OnJoystickMove)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [Move()](#move)
- [TriggerAddUnitMoveCommandEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitmovecommandevent)
- [TriggerAddJoystickEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickevent)
[](extra-section-end)

## void TurnUnitTowards(unit unit, float dx, float dz, float duration) {void-TurnUnitTowardsunit-unit-float-dx-float-dz-float-duration}
```cs
void TurnUnitTowards(unit unit, float dx, float dz, float duration)
```
#### Description
[](description-start)
Turns a unit to face towards a specified direction. 
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to turn.
- *float* `right` a value between -1.0 and 1.0 that indicates the relative direction to face along the x-axis.
- *float* `up` a value between -1.0 and 1.0 that indicates the relative direction at to face along y-axis.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

-- Make the unit face southwest
DCEI.TurnUnitTowards(unit, -1.0,-1.0, 3.0)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitFacing2D()](#getunitfacing2d)
- [GetUnitRotationEuler()](#getunitrotationeuler)
- [SetUnitRotationEuler()](#setunitrotationeuler)
[](extra-section-end)

## float GetHealth(unit unit) {float-GetHealthunit-unit}
```cs
float GetHealth(unit unit)
```
#### Description
[](description-start)
Returns the current health of a unit.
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
    DCEI.SetMaxHealth(unit, 30)
    local hp = DCEI.GetHealth(unit)
    local max_hp = DCEI.GetMaxHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")

    DCEI.AddHealth(unit, 10)
    hp = DCEI.GetHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")
end, 
0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void AddHealth(unit unit, float value) {void-AddHealthunit-unit-float-value}
```cs
void AddHealth(unit unit, float value)
```
#### Description
[](description-start)
Increases the current health of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to add health to.
- *float* `value` the amount of health to add.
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
    DCEI.SetMaxHealth(unit, 30)
    local hp = DCEI.GetHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. " hp currently.")

    DCEI.AddHealth(unit, 10)
    hp = DCEI.GetHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. " hp currently.")
end, 
0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetHealth(unit unit, float value) {void-SetHealthunit-unit-float-value}
```cs
void SetHealth(unit unit, float value)
```
#### Description
[](description-start)
Sets the current health of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to set the health of.
- *float* `value` the amount to set it to.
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
    DCEI.SetMaxHealth(unit, 30)
    local hp = DCEI.GetHealth(unit)
    local max_hp = DCEI.GetMaxHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")

    DCEI.AddHealth(unit, 10)
    hp = DCEI.GetHealth(unit)
    DCEI.LogMessage(unit_type .. " has " .. hp .. "/" .. max_hp .. " hp currently.")
end, 
0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetUnitOwner(unit unit, int playerId) {void-SetUnitOwnerunit-unit-int-playerId}
```cs
void SetUnitOwner(unit unit, int playerId)
```
#### Description
[](description-start)
Sets the owner of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to change ownership of.
- *int* `playerId` the player to give the unit to.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.SetUnitOwner(DCEI.TriggeringUnit, 2)
    DCEI.LogMessage(DCEI.UnitPlayerId(DCEI.TriggeringUnit))
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetUnitTeamId(unit unit, int teamId) {void-SetUnitTeamIdunit-unit-int-teamId}
```cs
void SetUnitTeamId(unit unit, int teamId)
```
#### Description
[](description-start)
Sets the team id of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to change ownership of.
- *int* `teamId` the team ID to assign to the unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.SetUnitTeamId(DCEI.TriggeringUnit, 2)
    DCEI.LogMessage(DCEI.UnitTeamId(DCEI.TriggeringUnit))
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetMana(unit unit) {float-GetManaunit-unit}
```cs
float GetMana(unit unit)
```
#### Description
[](description-start)
Returns the current mana of a unit.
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
    DCEI.SetMana(unit, 5)
    local mana = DCEI.GetMana(unit)
    local max_mana = DCEI.GetMaxMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")

    DCEI.AddMana(unit, 10)
    mana = DCEI.GetMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")
end, 
0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void AddMana(unit unit, float value) {void-AddManaunit-unit-float-value}
```cs
void AddMana(unit unit, float value)
```
#### Description
[](description-start)
Increases the current mana of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to add mana to.
- *float* `value` the amount to add.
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
    DCEI.SetMana(unit, 5)
    local mana = DCEI.GetMana(unit)
    local max_mana = DCEI.GetMaxMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")

    DCEI.AddMana(unit, 10)
    mana = DCEI.GetMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")
end, 
0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMana(unit unit, float value) {void-SetManaunit-unit-float-value}
```cs
void SetMana(unit unit, float value)
```
#### Description
[](description-start)
Sets the current mana of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to add mana to.
- *float* `value` the amount to set it to.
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
    DCEI.SetMana(unit, 5)
    local mana = DCEI.GetMana(unit)
    local max_mana = DCEI.GetMaxMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")

    DCEI.AddMana(unit, 10)
    mana = DCEI.GetMana(unit)
    DCEI.LogMessage(unit_type .. " has " .. mana .. "/" .. max_mana .. " mana currently.")
end, 
0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetUnitFacing2D(unit unit) {Float2-GetUnitFacing2Dunit-unit}
```cs
Float2 GetUnitFacing2D(unit unit)
```
#### Description
[](description-start)
Returns the facing of a unit as a vector with X and Y coordinates. 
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

local facing = DCEI.GetUnitFacing2D(unit)
DCEI.LogMessage(unit_type .. " is facing " .. facing.x .. ", " .. facing.y)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TurnUnitTowards()](#turnunittowards)
- [GetUnitRotationEuler()](#getunitrotationeuler)
- [SetUnitRotationEuler()](#setunitrotationeuler)
- [Float2](Trigger-API-Reference-DCEI-Types#float2)
[](extra-section-end)

## float GetUnitBounty(unit unit) {float-GetUnitBountyunit-unit}
```cs
float GetUnitBounty(unit unit)
```
#### Description
[](description-start)
Returns the [bounty](Trigger-API-Reference-DCEI-Functions-Unit#setgoldbounty) of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the bounty of.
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
- [SetGoldBounty()](#setgoldbounty)
[](extra-section-end)

## object GetUnitBehaviorList(unit unit) {object-GetUnitBehaviorListunit-unit}
```cs
object GetUnitBehaviorList(unit unit)
```
#### Description
[](description-start)
Returns a list of behaviors on a unit along with their stack count.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the list of behaviors from.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local behaviors = DCEI.GetUnitBehaviorList(unit)
for _, behavior in ipairs(behaviors) do
    DCEI.LogMessage(behavior.name .. ": " .. behavior.stack_count)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetUnitWeaponList(unit unit) {object-GetUnitWeaponListunit-unit}
```cs
object GetUnitWeaponList(unit unit)
```
#### Description
[](description-start)
Returns a list of weapons on a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the list of weapons from.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local weapons = DCEI.GetUnitWeaponList(unit)
for _, weapon in ipairs(weapons) do
    DCEI.LogMessage(weapon)
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [IsUnitWeaponEnabled()](Trigger-API-Reference-DCEI-Functions-Weapon#isunitweaponenabled)
[](extra-section-end)

## object GetUnitAbilityList(unit unit) {object-GetUnitAbilityListunit-unit}
```cs
object GetUnitAbilityList(unit unit)
```
#### Description
[](description-start)
Returns a list of abilities on a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the list of abilities from.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local abilities = DCEI.GetUnitAbilityList(unit)
for _, ability in ipairs(abilities) do
    DCEI.LogMessage(ability)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ApplyTag(unit unit, string tagName, float duration, int stackCount) {void-ApplyTagunit-unit-string-tagName-float-duration-int-stackCount}
```cs
void ApplyTag(unit unit, string tagName, float duration, int stackCount)
```
#### Description
[](description-start)
Applies a set number of tags to a unit for a set duration.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to apply the tags to.
- *string* `tagName` the name of the tag to apply.
- *float* `duration` the length of time to apply the tag for. A value of `-1` applies it permanently.
- *int* `stackCount` the number of tags to apply.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- Requires "Banana" added as a used tag in Trigger Settings
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.ApplyTag(unit, "Banana", -1, 5)
local tag_count = DCEI.GetUnitTagCount(unit, "Banana")
DCEI.LogMessage(tag_count)


DCEI.RemoveTag(unit, "Banana", 2)
tag_count = DCEI.GetUnitTagCount(unit, "Banana")
DCEI.LogMessage(tag_count)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RemoveTag(unit unit, string tagName, int stackCount) {void-RemoveTagunit-unit-string-tagName-int-stackCount}
```cs
void RemoveTag(unit unit, string tagName, int stackCount)
```
#### Description
[](description-start)
Removes a set number of tags from a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to remove the tags from.
- *string* `tagName` the name of the tag to remove.
- *int* `stackCount` the number of tags to remove.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- Requires "Banana" added as a used tag in Trigger Settings
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.ApplyTag(unit, "Banana", -1, 5)
local tag_count = DCEI.GetUnitTagCount(unit, "Banana")
DCEI.LogMessage(tag_count)


DCEI.RemoveTag(unit, "Banana", 2)
tag_count = DCEI.GetUnitTagCount(unit, "Banana")
DCEI.LogMessage(tag_count)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetUnitTagCount(unit unit, string tagName) {int-GetUnitTagCountunit-unit-string-tagName}
```cs
int GetUnitTagCount(unit unit, string tagName)
```
#### Description
[](description-start)
Returns the tag count of a given tag on a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to count the tags on.
- *string* `tagName` the name of the tag to count.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- Requires "Banana" added as a used tag in Trigger Settings
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.ApplyTag(unit, "Banana", -1, 5)
local tag_count = DCEI.GetUnitTagCount(unit, "Banana")
DCEI.LogMessage(tag_count)


DCEI.RemoveTag(unit, "Banana", 2)
tag_count = DCEI.GetUnitTagCount(unit, "Banana")
DCEI.LogMessage(tag_count)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetUnitTagList(unit unit) {object-GetUnitTagListunit-unit}
```cs
object GetUnitTagList(unit unit)
```
#### Description
[](description-start)
Returns a list of tags on a unit
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to get the total damage of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local tags = DCEI.GetUnitTagList(unit)
for _, tag in ipairs(tags) do
    DCEI.LogMessage(tag)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

