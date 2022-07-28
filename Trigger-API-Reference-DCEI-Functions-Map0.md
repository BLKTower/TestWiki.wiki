<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Map](#trigger-api-referencedcei-functionsmap)
  * [string GetLevelName()](#string-getlevelname)
  * [void PlayLevel(string path, string displayName, string data, object usedUnits)](#void-playlevelstring-path-string-displayname-string-data-object-usedunits)
  * [string GetPlayLevelData()](#string-getplayleveldata)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Map {Trigger-API-ReferenceDCEI-FunctionsMap}

[](overview-start)

[](overview-end)

## string GetLevelName() {string-GetLevelName}
```cs
string GetLevelName()
```
#### Description
[](description-start)
Returns the published name of the map.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local level_name = DCEI.GetLevelName()
DCEI.LogMessage(level_name)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void PlayLevel(string path, string displayName, string data, object usedUnits) {void-PlayLevelstring-path-string-displayName-string-data-object-usedUnits}
```cs
void PlayLevel(string path, string displayName, string data, object usedUnits)
```
#### Description
[](description-start)
Loads and plays the given map. The map to load must be within the same project.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `path` the path to the map, or just the map name if both maps are in the same folder.
- *string* `displayName` the display name of the map.
- *string* `data` any data that is passed to the new level.
- *object* `usedUnits` a table declaring any units used by the new level, if not declared locally already.  
[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)
```lua
DCEI.PlayLevel("Workshop 02 - Debugging & Foundations", nil, nil, nil)
```
[](extra-section-end)

## string GetPlayLevelData() {string-GetPlayLevelData}
```cs
string GetPlayLevelData()
```
#### Description
[](description-start)
Returns the play level data.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local level_data = DCEI.GetPlayLevelData()
DCEI.LogMessage(level_data)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

