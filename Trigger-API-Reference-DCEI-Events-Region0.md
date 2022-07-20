<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Events\Region](#trigger-api-referencedcei-eventsregion)
  * [void TriggerAddUnitEnterRegionEvent(unit unit, Region region, TypedCallback trigger)](#void-triggeraddunitenterregioneventunit-unit-region-region-typedcallback-trigger)
  * [void TriggerAddUnitLeaveRegionEvent(unit unit, Region region, TypedCallback trigger)](#void-triggeraddunitleaveregioneventunit-unit-region-region-typedcallback-trigger)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Events\Region

[](overview-start)

[](overview-end)

## void TriggerAddUnitEnterRegionEvent(unit unit, Region region, TypedCallback trigger)
```cs
void TriggerAddUnitEnterRegionEvent(unit unit, Region region, TypedCallback trigger)
```
#### Description
[](description-start)
This event is triggered when the specified unit enters the specified region. You can use [DCEI.TriggeringUnit](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)/[DCEI.TriggeringRegion](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringregion) to get the event unit/region in the trigger callback.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to trigger the event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *Region* `region` the region for the unit to enter. Use [DCEI.RegionAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#regionany) to trigger this event for any region.
- *object* `trigger` the callback function that is called when the event is triggered.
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
 #### Related
- [RemoveRegionSync()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#removeregionsync)
- [RegionName()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#regionname)
- [RevealRegion()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#revealregion)
- [MoveRegion()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#moveregion)
[](extra-section-end)

## void TriggerAddUnitLeaveRegionEvent(unit unit, Region region, TypedCallback trigger)
```cs
void TriggerAddUnitLeaveRegionEvent(unit unit, Region region, TypedCallback trigger)
```
#### Description
[](description-start)
This event is triggered when the specified unit leaves the specified region. You can use [DCEI.TriggeringUnit](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)/[DCEI.TriggeringRegion](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringregion) to get the event unit/region in the trigger callback.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to trigger the event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *Region* `region` the region for the unit to leave. Use [DCEI.RegionAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#regionany) to trigger this event for any region.
- *object* `trigger` the callback function that is called when the event is triggered.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionLeave()
    local r = DCEI.TriggeringRegion
    DCEI.RemoveRegionSync(r)
end

DCEI.TriggerAddUnitLeaveRegionEvent(DCEI.UnitAny, region, OnRegionLeave)
```
[](example-usage-end)

[](extra-section-start)
 #### Related
- [CreateRegion()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#createregion)
- [RemoveRegionSync()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#removeregionsync)
- [HideRegion()](https://github.com/crunchystudio/editor-wiki//wiki/trigger-api-referencedcei-functionsregion#hideregion)
[](extra-section-end)

