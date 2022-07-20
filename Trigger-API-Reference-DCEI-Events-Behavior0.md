<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Events\Behavior](#trigger-api-referencedcei-eventsbehavior)
  * [void TriggerAddBehaviorAddEvent(unit unit, TypedCallback<EffectContext> trigger, bool simple, BehaviorFilter filter)](#void-triggeraddbehavioraddeventunit-unit-typedcallback<effectcontext>-trigger-bool-simple-behaviorfilter-filter)
  * [void TriggerAddBehaviorExpireEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)](#void-triggeraddbehaviorexpireeventunit-unit-typedcallback-trigger-bool-simple-behaviorfilter-filter)
  * [void TriggerAddBehaviorDisabledEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)](#void-triggeraddbehaviordisabledeventunit-unit-typedcallback-trigger-bool-simple-behaviorfilter-filter)
  * [void TriggerAddBehaviorEnabledEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)](#void-triggeraddbehaviorenabledeventunit-unit-typedcallback-trigger-bool-simple-behaviorfilter-filter)
  * [void TriggerAddBehaviorRemoveEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)](#void-triggeraddbehaviorremoveeventunit-unit-typedcallback-trigger-bool-simple-behaviorfilter-filter)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Events\Behavior

[](overview-start)

[](overview-end)

## void TriggerAddBehaviorAddEvent(unit unit, TypedCallback<EffectContext> trigger, bool simple, BehaviorFilter filter)
```cs
void TriggerAddBehaviorAddEvent(unit unit, TypedCallback<EffectContext> trigger, bool simple, BehaviorFilter filter)
```
#### Description
[](description-start)
This event triggers when a behavior is added to a unit. This function can also pass the effect context as a parameter to the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). 
- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors
[](parameters-end)

#### Callback Parameters
- *EffectContext* `effect_context`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
DCEI.TriggerAddBehaviorAddEvent(DCEI.UnitAny, OnUnitBehaviorAdd, true)

function OnUnitBehaviorAdd(effect_context)
    local name = DCEI.TriggeringBehaviorName
    local u = DCEI.TriggeringUnit
    local unit_type = DCEI.UnitType(u)
    local stacks = UnitBehaviorStackCount(u, name)
    DCEI.LogMessage(unit_type .. " had " .. name .. " added for a total of " .. stacks .. " stacks.")
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggeringBehaviorId](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorid)
- [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname)
- [TriggeringUnit](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)
- [UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany)
- [EffectContext](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#effectcontext)
[](extra-section-end)

## void TriggerAddBehaviorExpireEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```cs
void TriggerAddBehaviorExpireEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```
#### Description
[](description-start)
This event triggers when a behavior expires on a unit. 
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). 
- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
function OnUnitBehaviorExpire()
    local name = DCEI.TriggeringBehaviorName
    local u = DCEI.TriggeringUnit
    local unit_type = DCEI.UnitType(u)
    DCEI.LogMessage(unit_type .. " lost " .. name .. " .")
end

DCEI.TriggerAddBehaviorExpireEvent(DCEI.UnitAny, OnUnitBehaviorExpire, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggeringBehaviorId](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorid)
- [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname)
- [TriggeringUnit](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)
- [UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany)
[](extra-section-end)

## void TriggerAddBehaviorDisabledEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```cs
void TriggerAddBehaviorDisabledEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```
#### Description
[](description-start)
This event triggers when a unit has a behavior on it is disabled. Use [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname) to get the behavior that triggered the event.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). 
- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
function OnUnitBehaviorDisable()
    local name = DCEI.TriggeringBehaviorName
    local u = DCEI.TriggeringUnit
    local unit_type = DCEI.UnitType(u)
    local stacks = UnitBehaviorStackCount(u, name)
    DCEI.LogMessage(stacks .. " stacks of " .. name .. " no long have any effect on " .. unit_type ..".")
end

DCEI.TriggerAddBehaviorDisabledEvent(DCEI.UnitAny, OnUnitBehaviorDisable, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggeringBehaviorId](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorid)
- [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname)
- [TriggeringUnit](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)
- [UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany)
[](extra-section-end)

## void TriggerAddBehaviorEnabledEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```cs
void TriggerAddBehaviorEnabledEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```
#### Description
[](description-start)
This event is triggered when a unit has a behavior on it enabled. Use [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname) to figure out which behavior triggered the event.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). 
- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
function OnUnitBehaviorEnable()
    local name = DCEI.TriggeringBehaviorName
    local u = DCEI.TriggeringUnit
    local unit_type = DCEI.UnitType(u)
    local stacks = UnitBehaviorStackCount(u, name)
    DCEI.LogMessage(stacks .. " stacks of " .. name .. " on " .. unit_type .. " now work.")
end

DCEI.TriggerAddBehaviorEnabledEvent(DCEI.UnitAny, OnUnitBehaviorEnable, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggeringBehaviorId](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorid)
- [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname)
- [TriggeringUnit](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)
- [UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany)
[](extra-section-end)

## void TriggerAddBehaviorRemoveEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```cs
void TriggerAddBehaviorRemoveEvent(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter)
```
#### Description
[](description-start)
This event is triggered when a unit has a behavior on it removed.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). 
- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
function OnUnitBehaviorRemove()
    local name = DCEI.TriggeringBehaviorName
    local u = DCEI.TriggeringUnit
    local unit_type = DCEI.UnitType(u)
    DCEI.LogMessage(name .. " was removed from " .. unit_type .. ".")
end

DCEI.TriggerAddBehaviorRemoveEvent(DCEI.UnitAny, OnUnitBehaviorRemove, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggeringBehaviorId](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorid)
- [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname)
- [TriggeringUnit](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)
- [UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany)
[](extra-section-end)

