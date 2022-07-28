<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\General (2/2)](#trigger-api-referencedcei-functionsgeneral-22)
  * [void EnableNavmeshCut(string prop_tag, bool enable)](#void-enablenavmeshcutstring-prop_tag-bool-enable)
  * [object GetCardDamageStats()](#object-getcarddamagestats)
  * [void ResetCardDamageStats()](#void-resetcarddamagestats)
  * [void TriggerOnFocusChange(TypedCallback\<bool> callback)](#void-triggeronfocuschangetypedcallbackbool-callback)
  * [void GarbageCollect()](#void-garbagecollect)
  * [int GetLuaMemorySize()](#int-getluamemorysize)
  * [double GetLevelDataLoadingTime()](#double-getleveldataloadingtime)
  * [void Wait(float time, bool useRealTime)](#void-waitfloat-time-bool-userealtime)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\General (2/2) {Trigger-API-ReferenceDCEI-FunctionsGeneral-22}

[](overview-start)

[](overview-end)

## void EnableNavmeshCut(string prop_tag, bool enable) {void-EnableNavmeshCutstring-prop_tag-bool-enable}
```cs
void EnableNavmeshCut(string prop_tag, bool enable)
```
#### Description
[](description-start)
Enable/disable a navmesh cut according to prop tag.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `prop_tag` the prop's tag.
- *bool* `enable` if true, enable the navmesh cut.
[](parameters-end)

#### Example Usage
[](example-usage-start)
DCEI.SetPropVisibility("prop_test", true)
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetCardDamageStats() {object-GetCardDamageStats}
```cs
object GetCardDamageStats()
```
#### Description
[](description-start)
Returns a table containing the card damage stats.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local card_damage_stats = DCEI.GetCardDamageStats()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ResetCardDamageStats() {void-ResetCardDamageStats}
```cs
void ResetCardDamageStats()
```
#### Description
[](description-start)
Resets the card damage stats.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ResetCardDamageStats()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerOnFocusChange(TypedCallback\<bool> callback) {void-TriggerOnFocusChangeTypedCallbackbool-callback}
```cs
void TriggerOnFocusChange(TypedCallback<bool> callback)
```
#### Description
[](description-start)
This triggers the callback function on focus change (for the game window).
[](description-end)

#### Parameters
[](parameters-start)
- *object* `callback` the callback function that is run.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnFocusChange()
    DCEI.LogMessage("Focus changed.")
end

DCEI.TriggerOnFocusChange(OnFocusChange)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GarbageCollect() {void-GarbageCollect}
```cs
void GarbageCollect()
```
#### Description
[](description-start)
Runs the garbage collector.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.GarbageCollect()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetLuaMemorySize() {int-GetLuaMemorySize}
```cs
int GetLuaMemorySize()
```
#### Description
[](description-start)
Returns the lua memory size.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetLuaMemorySize())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## double GetLevelDataLoadingTime() {double-GetLevelDataLoadingTime}
```cs
double GetLevelDataLoadingTime()
```
#### Description
[](description-start)
Returns the level data loading time.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetLevelDataLoadingTime())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void Wait(float time, bool useRealTime) {void-Waitfloat-time-bool-useRealTime}
```cs
void Wait(float time, bool useRealTime)
```
#### Description
[](description-start)
Waits for the given amount of time. Note that Wait cannot be used inside [simple](Trigger-API-Reference-DCEI-Events-Unit0#triggeraddunitspawnevent) callback functions or main body.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `time` the amount of time to wait.
- *bool* `useRealTime` if true, uses real time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnFocusChange()
    DCEI.LogMessage("Focus changed.")
    DCEI.Wait(5, false)
    DCEI.LogMessage("It has been 5 seconds since the focus changed.")
end

DCEI.TriggerOnFocusChange(OnFocusChange)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

