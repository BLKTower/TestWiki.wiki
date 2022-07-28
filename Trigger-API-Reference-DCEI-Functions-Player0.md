<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Player](#trigger-api-referencedcei-functionsplayer)
  * [int GetPlayerCount()](#int-getplayercount)
  * [int GetCurrentPlayerId()](#int-getcurrentplayerid)
  * [void SetPlayerTeamId(int playerId, int teamId)](#void-setplayerteamidint-playerid-int-teamid)
  * [int GetPlayerTeamId(int playerId)](#int-getplayerteamidint-playerid)
  * [void AddGold(int playerId, int amount)](#void-addgoldint-playerid-int-amount)
  * [void SetGold(int playerId, int amount)](#void-setgoldint-playerid-int-amount)
  * [int GetGold(int playerId)](#int-getgoldint-playerid)
  * [int GetUnitPlayerId(unit unit)](#int-getunitplayeridunit-unit)
  * [int GetUnitTeamId(unit unit)](#int-getunitteamidunit-unit)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Player {Trigger-API-ReferenceDCEI-FunctionsPlayer}

[](overview-start)

[](overview-end)

## int GetPlayerCount() {int-GetPlayerCount}
```cs
int GetPlayerCount()
```
#### Description
[](description-start)
Returns the number of players in the game.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local player_count = DCEI.GetPlayerCount()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetCurrentPlayerId() {int-GetCurrentPlayerId}
```cs
int GetCurrentPlayerId()
```
#### Description
[](description-start)
Get the current player's id. Only useful in multiplayer.
[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetPlayerTeamId(int playerId, int teamId) {void-SetPlayerTeamIdint-playerId-int-teamId}
```cs
void SetPlayerTeamId(int playerId, int teamId)
```
#### Description
[](description-start)
Used to set a player's team id.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `playerId` the ID of the player to be switched.
- *int* `teamId` the ID of the player's new team.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local player_team_id = DCEI.GetPlayerTeamId(1)
if player_team_id = 1 then
    DCEI.SetPlayerTeamId(1, 2)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetPlayerTeamId(int playerId) {int-GetPlayerTeamIdint-playerId}
```cs
int GetPlayerTeamId(int playerId)
```
#### Description
[](description-start)
Returns a player's team id.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `playerId` the ID of the player.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local player_team_id = DCEI.GetPlayerTeamId(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void AddGold(int playerId, int amount) {void-AddGoldint-playerId-int-amount}
```cs
void AddGold(int playerId, int amount)
```
#### Description
[](description-start)
Adds gold to a player. Maximum gold value for a player is 2,147,483,647 (2^31-1).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `playerId` the ID of the player.
- *int* `amount` the amount of gold to be added. Use negative values to subtract gold.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.AddGold(1, 10)
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddOnGoldChangeEvent()](Trigger-API-Reference-DCEI-Events-Player0#triggeraddongoldchangeevent)
[](extra-section-end)

## void SetGold(int playerId, int amount) {void-SetGoldint-playerId-int-amount}
```cs
void SetGold(int playerId, int amount)
```
#### Description
[](description-start)
Sets a player's gold value. Maximum gold value for a player is 2,147,483,647 (2^31-1).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `playerId` the ID of the player.
- *int* `amount` the amount of gold to be set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.SetGold(1, 10)
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddOnGoldChangeEvent()](Trigger-API-Reference-DCEI-Events-Player0#triggeraddongoldchangeevent)
[](extra-section-end)

## int GetGold(int playerId) {int-GetGoldint-playerId}
```cs
int GetGold(int playerId)
```
#### Description
[](description-start)
Returns a player's gold value.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `playerId` the ID of the player.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    local player_gold = DCEI.GetGold(1)
    if (player_gold + 10) > 2147483647 then
        DCEI.SetGold(1, 2147483647)
    else
        DCEI.AddGold(1, 10)
    end
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddOnGoldChangeEvent()](Trigger-API-Reference-DCEI-Events-Player0#triggeraddongoldchangeevent)
[](extra-section-end)

## int GetUnitPlayerId(unit unit) {int-GetUnitPlayerIdunit-unit}
```cs
int GetUnitPlayerId(unit unit)
```
#### Description
[](description-start)
Returns the player ID of the owner of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to return the player ID of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.FindRegion("region_0")
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.LogMessage("Unit's Player ID: " .. DCEI.GetUnitPlayerId(unit))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetUnitTeamId(unit unit) {int-GetUnitTeamIdunit-unit}
```cs
int GetUnitTeamId(unit unit)
```
#### Description
[](description-start)
Returns the team ID of a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to return the team ID of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.FindRegion("region_0")
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnit(team_id, player_id, unit_type, x, y)

DCEI.LogMessage("Unit Team ID: " .. DCEI.GetUnitTeamId(unit))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

