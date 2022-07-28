<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Unit (3/3)](#trigger-api-referencedcei-functionsunit-33)
  * [object GetWaypointPaths(bool includeRallyDisabledLanes)](#object-getwaypointpathsbool-includerallydisabledlanes)
  * [Float2 GetWaypointPathStartPosition(string name, float dispersal)](#float2-getwaypointpathstartpositionstring-name-float-dispersal)
  * [void FollowUnit(unit unit, unit targetUnit, float offsetX, float offsetY, float distanceMax)](#void-followunitunit-unit-unit-targetunit-float-offsetx-float-offsety-float-distancemax)
  * [void ClearFollowUnit(unit unit)](#void-clearfollowunitunit-unit)
  * [void SelectUnit(unit unit)](#void-selectunitunit-unit)
  * [void SelectUnitSync(unit unit)](#void-selectunitsyncunit-unit)
  * [void DeselectUnit(unit unit)](#void-deselectunitunit-unit)
  * [void DeselectUnitSync(unit unit)](#void-deselectunitsyncunit-unit)
  * [unit FindUnit(string name)](#unit-findunitstring-name)
  * [object FindUnitsByPlayerId(int playerId)](#object-findunitsbyplayeridint-playerid)
  * [object FindUnitsByTeamId(int teamId)](#object-findunitsbyteamidint-teamid)
  * [object FindUnits(string name)](#object-findunitsstring-name)
  * [unit FindUnitAtPosition(string name, float x, float z)](#unit-findunitatpositionstring-name-float-x-float-z)
  * [bool IsUnitSelected(unit unit)](#bool-isunitselectedunit-unit)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Unit (3/3) {Trigger-API-ReferenceDCEI-FunctionsUnit-33}

[](overview-start)

[](overview-end)

## object GetWaypointPaths(bool includeRallyDisabledLanes) {object-GetWaypointPathsbool-includeRallyDisabledLanes}
```cs
object GetWaypointPaths(bool includeRallyDisabledLanes)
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
- [ApplyWaypoint()](#applywaypoint)
- [GetWaypointPathStartPosition()](#getwaypointpathstartposition)
[](extra-section-end)

## Float2 GetWaypointPathStartPosition(string name, float dispersal) {Float2-GetWaypointPathStartPositionstring-name-float-dispersal}
```cs
Float2 GetWaypointPathStartPosition(string name, float dispersal)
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
- [ApplyWaypoint()](#applywaypoint)
- [GetWaypointPaths()](#getwaypointpaths)
[](extra-section-end)

## void FollowUnit(unit unit, unit targetUnit, float offsetX, float offsetY, float distanceMax) {void-FollowUnitunit-unit-unit-targetUnit-float-offsetX-float-offsetY-float-distanceMax}
```cs
void FollowUnit(unit unit, unit targetUnit, float offsetX, float offsetY, float distanceMax)
```
#### Description
[](description-start)
Commands a unit to follow another unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to command.
- *unit* `targetUnit` the unit to follow.
- *float* `offsetX` 
- *float* `offsetY` 
- *float* `distanceMax` if the distance between the units becomes larger than this, the follower unit will move towards the target unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local target = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.FollowUnit(unit, target, 1.0, 1.0, 2.0)

DCEI.Move(target, 10, 10)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ClearFollowUnit(unit unit) {void-ClearFollowUnitunit-unit}
```cs
void ClearFollowUnit(unit unit)
```
#### Description
[](description-start)
Clears the order for a unit to follow another unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to command.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)
local target = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.FollowUnit(unit, target, 1.0, 1.0, 2.0)

DCEI.Move(target, 10, 10)

DCEI.TriggerAddTimerEventElapsed(function()
    DCEI.ClearFollowUnit(unit)
end, 2.0, false, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SelectUnit(unit unit) {void-SelectUnitunit-unit}
```cs
void SelectUnit(unit unit)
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

## void SelectUnitSync(unit unit) {void-SelectUnitSyncunit-unit}
```cs
void SelectUnitSync(unit unit)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Selects a unit for the player.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to select.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, z = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, z)

DCEI.SelectUnit(unit)

if DCEI.IsUnitSelected then
    DCEI.LogMessage(unit_type .. " is selected.")
end

DCEI.TriggerAddTimerEventElapsed(function()
    DCEI.Deselect(unit)
end, 2.0, false, true)

if DCEI.IsUnitSelected then
    DCEI.LogMessage(unit_type .. " is selected.")
else
    DCEI.LogMessage(unit_type .. " is not selected.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [DeselectUnit()](#deselectunit)
- [IsUnitSelected()](#isunitselected)
[](extra-section-end)

## void DeselectUnit(unit unit) {void-DeselectUnitunit-unit}
```cs
void DeselectUnit(unit unit)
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

## void DeselectUnitSync(unit unit) {void-DeselectUnitSyncunit-unit}
```cs
void DeselectUnitSync(unit unit)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Deselects a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to deselect.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, z = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, z)

DCEI.SelectUnit(unit)

if DCEI.IsUnitSelected then
    DCEI.LogMessage(unit_type .. " is selected.")
end

DCEI.TriggerAddTimerEventElapsed(function()
    DCEI.Deselect(unit)
end, 2.0, false, true)

if DCEI.IsUnitSelected then
    DCEI.LogMessage(unit_type .. " is selected.")
else
    DCEI.LogMessage(unit_type .. " is not selected.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SelectUnit()](#selectunit)
- [IsUnitSelected()](#isunitselected)
[](extra-section-end)

## unit FindUnit(string name) {unit-FindUnitstring-name}
```cs
unit FindUnit(string name)
```
#### Description
[](description-start)
Attempts to return an existing unit from its name. 
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the name of the unit type to find.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = "Standard MeleeUnit"
local x, y = 12, 12
local unit = {}
local i
for i = 1, 5 do
    unit[i] = DCEI.CreateUnit(i, i % 2, unit_type, x+i, y+i)
    DCEI.SetHealth(unit[i], i)
end

local test_subject = DCEI.FindUnit(unit_type)

local hp = DCEI.GetHealth(test_subject)
DCEI.LogMessage(unit_type .. " has " .. hp .. " hp currently.")
DCEI.SetUnitPosition2D(test_subject,14,10)

test_subject = DCEI.FindUnitAtPosition(unit_type, 14,14)
DCEI.LogMessage(DCEI.UnitName(test_subject) .. " owned by player " .. DCEI.UnitPlayerId(test_subject) .. " is at " .. DCEI.GetUnitPosition2D(test_subject).x .. ", " .. DCEI.GetUnitPosition2D(test_subject).y .. " currently.")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [FindUnitsByPlayerId()](#findunitsbyplayerid)
- [FindUnitsByTeamId()](#findunitsbyteamid)
- [FindUnits()](#findunits)
- [FindUnitAtPosition()](#findunitatposition)
[](extra-section-end)

## object FindUnitsByPlayerId(int playerId) {object-FindUnitsByPlayerIdint-playerId}
```cs
object FindUnitsByPlayerId(int playerId)
```
#### Description
[](description-start)
Returns a list of all units owned by a player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `playerId` the player id to search for units by.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = "Standard MeleeUnit"
local x, y = 12, 12
local unit = {}
local i
for i = 1, 5 do
    unit[i] = DCEI.CreateUnit(i, i % 2, unit_type, x+i, y+i)
    DCEI.SetHealth(unit[i], i)
end

local group = DCEI.FindUnitsByPlayerId(1)

for _, unit in ipairs(group) do
    DCEI.LogMessage(DCEI.UnitName(unit) .. " owned by player " .. DCEI.UnitPlayerId(unit) .. " is at " .. DCEI.GetUnitPosition2D(unit).x .. ", " .. DCEI.GetUnitPosition2D(unit).y .. " currently.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [FindUnit()](#findunit)
- [FindUnitsByTeamId()](#findunitsbyteamid)
- [FindUnits()](#findunits)
- [FindUnitAtPosition()](#findunitatposition)
[](extra-section-end)

## object FindUnitsByTeamId(int teamId) {object-FindUnitsByTeamIdint-teamId}
```cs
object FindUnitsByTeamId(int teamId)
```
#### Description
[](description-start)
Returns a list of all units that belong to the specified team.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `teamId` the team id to search for units by.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = "Standard MeleeUnit"
local x, y = 12, 12
local unit = {}
local i
for i = 1, 5 do
    unit[i] = DCEI.CreateUnit(i, i % 2, unit_type, x+i, y+i)
    DCEI.SetHealth(unit[i], i)
end

local group = DCEI.FindUnitsByTeamId(1)

for _, unit in ipairs(group) do
    DCEI.LogMessage(DCEI.UnitName(unit) .. " owned by player " .. DCEI.UnitPlayerId(unit) .. " is at " .. DCEI.GetUnitPosition2D(unit).x .. ", " .. DCEI.GetUnitPosition2D(unit).y .. " currently.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [FindUnit()](#findunit)
- [FindUnitsByPlayerId()](#findunitsbyplayerid)
- [FindUnits()](#findunits)
- [FindUnitAtPosition()](#findunitatposition)
[](extra-section-end)

## object FindUnits(string name) {object-FindUnitsstring-name}
```cs
object FindUnits(string name)
```
#### Description
[](description-start)
Returns a list of all units with the specified unit name.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the name of the unit type to find.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = "Standard MeleeUnit"
local x, y = 12, 12
local unit = {}
local i
for i = 1, 5 do
    unit[i] = DCEI.CreateUnit(i, i % 2, unit_type, x+i, y+i)
    DCEI.SetHealth(unit[i], i)
end

local group = DCEI.FindUnits(unit_type)

for _, unit in ipairs(group) do
    DCEI.LogMessage(DCEI.UnitName(unit) .. " owned by player " .. DCEI.UnitPlayerId(unit) .. " is at " .. DCEI.GetUnitPosition2D(unit).x .. ", " .. DCEI.GetUnitPosition2D(unit).y .. " currently.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [FindUnit()](#findunit)
- [FindUnitsByPlayerId()](#findunitsbyplayerid)
- [FindUnitsByTeamId()](#findunitsbyteamid)
- [FindUnitAtPosition()](#findunitatposition)
[](extra-section-end)

## unit FindUnitAtPosition(string name, float x, float z) {unit-FindUnitAtPositionstring-name-float-x-float-z}
```cs
unit FindUnitAtPosition(string name, float x, float z)
```
#### Description
[](description-start)
Returns the unit with the given name closest to the given coordinates.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the name of the unit type to find.
- *float* `x` the x-coordinate of the point to search for the unit at.
- *float* `z` the y-coordinate of the point to search for the unit at.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = "Standard MeleeUnit"
local x, z = 12, 12
local unit = {}
local i
for i = 1, 5 do
    unit[i] = DCEI.CreateUnit(i, i % 2, unit_type, x + i, y + i)
    DCEI.SetHealth(unit[i], i)
end

local test_subject = DCEI.FindUnit(unit_type)

local hp = DCEI.GetHealth(test_subject)
DCEI.LogMessage(unit_type .. " has " .. hp .. " hp currently.")
DCEI.SetUnitPosition2D(test_subject, 14, 10)

test_subject = DCEI.FindUnitAtPosition(unit_type, 14, 14)
DCEI.LogMessage(DCEI.UnitName(test_subject) .. " owned by player " .. DCEI.UnitPlayerId(test_subject) .. " is at " .. DCEI.GetUnitPosition2D(test_subject).x .. ", " .. DCEI.GetUnitPosition2D(test_subject).y .. " currently.")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [FindUnit()](#findunit)
- [FindUnitsByPlayerId()](#findunitsbyplayerid)
- [FindUnitsByTeamId()](#findunitsbyteamid)
- [FindUnits()](#findunits)
[](extra-section-end)

## bool IsUnitSelected(unit unit) {bool-IsUnitSelectedunit-unit}
```cs
bool IsUnitSelected(unit unit)
```
#### Description
[](description-start)
Returns true if the unit is selected.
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

DCEI.SelectUnit(unit)

if DCEI.IsUnitSelected then
    DCEI.LogMessage(unit_type .. " is selected.")
end

DCEI.TriggerAddTimerEventElapsed(function()
    DCEI.Deselect(unit)
end, 2.0, false, true)

if DCEI.IsUnitSelected then
    DCEI.LogMessage(unit_type .. " is selected.")
else
    DCEI.LogMessage(unit_type .. " is not selected.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SelectUnit()](#selectunit)
- [DeselectUnit()](#deselectunit)
[](extra-section-end)

