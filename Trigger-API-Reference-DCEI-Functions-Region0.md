<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Region](#trigger-api-referencedcei-functionsregion)
  * [Region CreateRegion(float x, float z, float w, float h)](#region-createregionfloat-x-float-z-float-w-float-h)
  * [void RemoveRegion(Region region)](#void-removeregionregion-region)
  * [void RemoveRegionSync(Region region)](#void-removeregionsyncregion-region)
  * [Region FindRegion(string name)](#region-findregionstring-name)
  * [bool RegionExists(string name)](#bool-regionexistsstring-name)
  * [string GetRegionName(Region region)](#string-getregionnameregion-region)
  * [Float2 GetRandomPointInRegion(Region region)](#float2-getrandompointinregionregion-region)
  * [Float2 GetCenterOfRegion(Region region)](#float2-getcenterofregionregion-region)
  * [Float2 GetSizeOfRegion(Region region)](#float2-getsizeofregionregion-region)
  * [bool CheckPointInRegion(Region region, float x, float z)](#bool-checkpointinregionregion-region-float-x-float-z)
  * [object GetUnitsInRegion(Region region)](#object-getunitsinregionregion-region)
  * [void HideRegion(Region region)](#void-hideregionregion-region)
  * [void RevealRegion(Region region)](#void-revealregionregion-region)
  * [void MoveRegion(Region region, float x, float z)](#void-moveregionregion-region-float-x-float-z)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Region {Trigger-API-ReferenceDCEI-FunctionsRegion}

[](overview-start)

[](overview-end)

## Region CreateRegion(float x, float z, float w, float h) {Region-CreateRegionfloat-x-float-z-float-w-float-h}
```cs
Region CreateRegion(float x, float z, float w, float h)
```
#### Description
[](description-start)
Creates a dynamic region.
[](description-end)

#### Parameters
[](parameters-start)
- <i>float</i> `x` the x coordinate of the new region.
- <i>float</i> `z` the z coordinate of the new region.
- <i>float</i> `w` the width of the new region.
- <i>float</i> `h` the height of the new region.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RemoveRegion(Region region) {void-RemoveRegionRegion-region}
```cs
void RemoveRegion(Region region)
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

## void RemoveRegionSync(Region region) {void-RemoveRegionSyncRegion-region}
```cs
void RemoveRegionSync(Region region)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Removes a region.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` region to remove
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionLeave()
    local r = DCEI.TriggeringRegion
    DCEI.RemoveRegionSync(r)
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, region, OnRegionLeave)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Region FindRegion(string name) {Region-FindRegionstring-name}
```cs
Region FindRegion(string name)
```
#### Description
[](description-start)
Returns a region by name. Currently only works for regions pre-placed in the terrain editor.
[](description-end)

#### Parameters
[](parameters-start)
- <i>string</i> `name` the name of the existing region to return.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.FindRegion("region_a")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool RegionExists(string name) {bool-RegionExistsstring-name}
```cs
bool RegionExists(string name)
```
#### Description
[](description-start)
Returns true if the region exists. Currently only works for regions pre-placed in the terrain editor.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` name of the region to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
  SCORE = SCORE + 1
end

local region = DCEI.FindRegion("region_a")
if DCEI.RegionExists(region) then
    DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, region, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string GetRegionName(Region region) {string-GetRegionNameRegion-region}
```cs
string GetRegionName(Region region)
```
#### Description
[](description-start)
Returns the name of a region. Currently only works for regions pre-placed in the terrain editor.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Region</i> `region` the region to get the name of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    local u = DCEI.TriggeringUnit
    local r = DCEI.TriggeringRegion

    local region_name = DCEI.RegionName(r)
    if region_name = "goal_region" then
        SCORE = SCORE + 1
    end
end

DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetRandomPointInRegion(Region region) {Float2-GetRandomPointInRegionRegion-region}
```cs
Float2 GetRandomPointInRegion(Region region)
```
#### Description
[](description-start)
Returns the coordinates of a random point in the region.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to find a random point in.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
local random_point = DCEI.GetRandomPointInRegion(region)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetCenterOfRegion(Region region) {Float2-GetCenterOfRegionRegion-region}
```cs
Float2 GetCenterOfRegion(Region region)
```
#### Description
[](description-start)
Returns the coordinates of the center point of the region.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to find the center point of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
local center_point = DCEI.GetCenterOfRegion(region)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetSizeOfRegion(Region region) {Float2-GetSizeOfRegionRegion-region}
```cs
Float2 GetSizeOfRegion(Region region)
```
#### Description
[](description-start)
Returns the X and Y dimensions of the region.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to find the dimensions of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
local region_size = DCEI.GetSizeOfRegion(region)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool CheckPointInRegion(Region region, float x, float z) {bool-CheckPointInRegionRegion-region-float-x-float-z}
```cs
bool CheckPointInRegion(Region region, float x, float z)
```
#### Description
[](description-start)
Returns true if coordinates are within the region.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to find the dimensions of.
- *float* `x` the x coordinate of the point.
- *float* `z` the z coordinate of the point.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
    local SCORE = 0
    local region = DCEI.CreateRegion(16, 16, 4, 4)

    if DCEI.CheckPointInRegion(region, 14, 18) then
        SCORE = SCORE + 1
    end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetUnitsInRegion(Region region) {object-GetUnitsInRegionRegion-region}
```cs
object GetUnitsInRegion(Region region)
```
#### Description
[](description-start)
Returns a table of the units within the region.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to find the units within.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
local units_in_region = DCEI.GetUnitsInRegion(region)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideRegion(Region region) {void-HideRegionRegion-region}
```cs
void HideRegion(Region region)
```
#### Description
[](description-start)
Obscures the region on the map from the player.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to obscure (creates fog of war).
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
DCEI.HideRegion(region)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RevealRegion(Region region) {void-RevealRegionRegion-region}
```cs
void RevealRegion(Region region)
```
#### Description
[](description-start)
Reveals a previously hidden region on the map to the player (clears fog of war).
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to reveal.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
DCEI.HideRegion(region)
DCEI.RevealRegion(region)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void MoveRegion(Region region, float x, float z) {void-MoveRegionRegion-region-float-x-float-z}
```cs
void MoveRegion(Region region, float x, float z)
```
#### Description
[](description-start)
Moves the center of the region to the specified coordinates.
[](description-end)

#### Parameters
[](parameters-start)
- *Region* `region` the region to move.
- *float* `x` the x coordinate to move the region to.
- *float* `z` the z coordinate to move the region to.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local region = DCEI.CreateRegion(16, 16, 4, 4)
DCEI.MoveRegion(region, 10, 10)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

