<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Events\Weapon](#trigger-api-referencedcei-eventsweapon)
  * [void TriggerAddUseWeaponEvent(unit unit, TypedCallback<unit, Float2> trigger, bool simple, WeaponFilter filter)](#void-triggeradduseweaponeventunit-unit-typedcallback<unit-float2>-trigger-bool-simple-weaponfilter-filter)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Events\Weapon

[](overview-start)

[](overview-end)

## void TriggerAddUseWeaponEvent(unit unit, TypedCallback<unit, Float2> trigger, bool simple, WeaponFilter filter)
```cs
void TriggerAddUseWeaponEvent(unit unit, TypedCallback<unit, Float2> trigger, bool simple, WeaponFilter filter)
```
#### Description
[](description-start)
This event is triggered whenever a weapon is used. This function can also pass the the target unit and target location as parameters to the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). 
- *WeaponFilter* `filter` could make this event only trigger on certain weapons
[](parameters-end)

#### Callback Parameters
- *Unit* `target_unit`
- *Float2* `target_position`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local function OnUnitUseWeapon(target_unit, target_pos)
    local unit = DCEI.TriggeringUnit
    local unit_name = DCEI.UnitName(unit)
    local weapon = DCEI.TriggeringWeaponName
    DCEI.LogMessage(unit_name .. " has attacked with " .. weapon ..".")
    
    local target_name = DCEI.UnitName(target_unit)
    DCEI.LogMessage("Target: " .. target_name .. " at (" .. target_pos.x .. ", " .. target_pos.y .. ")")
end
    
DCEI.TriggerAddUseWeaponEvent(DCEI.UnitAny, OnUnitUseWeapon, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggeringWeaponId](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringweaponid)
- [TriggeringWeaponName](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringweaponname)
[](extra-section-end)

