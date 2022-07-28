<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Events\Region](#trigger-api-referencedcei-eventsregion)
  * [void TriggerAddUnitEnterRegionEvent(unit unit, Region region, TypedCallback trigger)](#void-triggeraddunitenterregioneventunit-unit-region-region-typedcallback-trigger)
  * [void TriggerAddUnitLeaveRegionEvent(unit unit, Region region, TypedCallback trigger)](#void-triggeraddunitleaveregioneventunit-unit-region-region-typedcallback-trigger)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Events\Region {Trigger-API-ReferenceDCEI-EventsRegion}

[](overview-start)

[](overview-end)

## void TriggerAddUnitEnterRegionEvent(unit unit, Region region, TypedCallback trigger) {void-TriggerAddUnitEnterRegionEventunit-unit-Region-region-TypedCallback-trigger}
```cs
void TriggerAddUnitEnterRegionEvent(unit unit, Region region, TypedCallback trigger)
```
#### Description
[](description-start)
This event is triggered when the specified unit enters the specified region. You can use [DCEI.TriggeringUnit](Trigger-API-Reference-DCEI-Variables#triggeringunit)/[DCEI.TriggeringRegion](Trigger-API-Reference-DCEI-Variables#triggeringregion) to get the event unit/region in the trigger callback.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to trigger the event. Use [DCEI.UnitAny](Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *Region* `region` the region for the unit to enter. Use [DCEI.RegionAny](Trigger-API-Reference-DCEI-Variables#regionany) to trigger this event for any region.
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
- [RemoveRegionSync()](trigger-api-referencedcei-functionsregion#removeregionsync)
- [RegionName()](trigger-api-referencedcei-functionsregion#regionname)
- [RevealRegion()](trigger-api-referencedcei-functionsregion#revealregion)
- [MoveRegion()](trigger-api-referencedcei-functionsregion#moveregion)
[](extra-section-end)

## void TriggerAddUnitLeaveRegionEvent(unit unit, Region region, TypedCallback trigger) {void-TriggerAddUnitLeaveRegionEventunit-unit-Region-region-TypedCallback-trigger}
```cs
void TriggerAddUnitLeaveRegionEvent(unit unit, Region region, TypedCallback trigger)
```
#### Description
[](description-start)
This event is triggered when the specified unit leaves the specified region. You can use [DCEI.TriggeringUnit](Trigger-API-Reference-DCEI-Variables#triggeringunit)/[DCEI.TriggeringRegion](Trigger-API-Reference-DCEI-Variables#triggeringregion) to get the event unit/region in the trigger callback.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to trigger the event. Use [DCEI.UnitAny](Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *Region* `region` the region for the unit to leave. Use [DCEI.RegionAny](Trigger-API-Reference-DCEI-Variables#regionany) to trigger this event for any region.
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
- [CreateRegion()](trigger-api-referencedcei-functionsregion#createregion)
- [RemoveRegionSync()](trigger-api-referencedcei-functionsregion#removeregionsync)
- [HideRegion()](trigger-api-referencedcei-functionsregion#hideregion)
[](extra-section-end)

