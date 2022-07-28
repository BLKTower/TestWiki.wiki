<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Weapon](#trigger-api-referencedcei-functionsweapon)
  * [bool IsUnitWeaponEnabled(unit unit, string weaponName)](#bool-isunitweaponenabledunit-unit-string-weaponname)
  * [BehaviorModifier GetUnitWeaponDamageModifier(unit unit, string weaponName)](#behaviormodifier-getunitweapondamagemodifierunit-unit-string-weaponname)
  * [BehaviorModifier GetUnitWeaponCriticalChanceModifier(unit unit, string weaponName)](#behaviormodifier-getunitweaponcriticalchancemodifierunit-unit-string-weaponname)
  * [BehaviorModifier GetUnitWeaponAttackSpeedModifier(unit unit, string weaponName)](#behaviormodifier-getunitweaponattackspeedmodifierunit-unit-string-weaponname)
  * [float GetUnitWeaponCriticalChance(string weaponName)](#float-getunitweaponcriticalchancestring-weaponname)
  * [float GetUnitWeaponAttackSpeed(string weaponName)](#float-getunitweaponattackspeedstring-weaponname)
  * [void AddUnitWeapon(string unitType, string weaponName)](#void-addunitweaponstring-unittype-string-weaponname)
  * [void AddUnitWeaponSync(string unitType, string weaponName)](#void-addunitweaponsyncstring-unittype-string-weaponname)
  * [void RemoveUnitWeapon(string unitType, string weaponName)](#void-removeunitweaponstring-unittype-string-weaponname)
  * [void RemoveUnitWeaponSync(string unitType, string weaponName)](#void-removeunitweaponsyncstring-unittype-string-weaponname)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Weapon {Trigger-API-ReferenceDCEI-FunctionsWeapon}

[](overview-start)

[](overview-end)

## bool IsUnitWeaponEnabled(unit unit, string weaponName) {bool-IsUnitWeaponEnabledunit-unit-string-weaponName}
```cs
bool IsUnitWeaponEnabled(unit unit, string weaponName)
```
#### Description
[](description-start)
Returns true if a weapon is enabled for a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit with the weapon.
- *string* `weaponName` the name of the weapon to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnitSync(team_id, player_id, unit_type, x, y)

local enabled
local weapons = DCEI.GetUnitWeaponList(unit)
local unit_name = DCEI.UnitName(unit)
for _, weapon in ipairs(weapons) do
    enabled = DCEI.IsUnitWeaponEnabled(unit, weapon)
    DCEI.LogMessage(unit_name .. "'s weapon " .. weapon .. (enabled and " is " or " is not ") .. "enabled for " .. unit_type)
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWeaponList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitweaponlist)
[](extra-section-end)

## BehaviorModifier GetUnitWeaponDamageModifier(unit unit, string weaponName) {BehaviorModifier-GetUnitWeaponDamageModifierunit-unit-string-weaponName}
```cs
BehaviorModifier GetUnitWeaponDamageModifier(unit unit, string weaponName)
```
#### Description
[](description-start)
Returns a [BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier) for the damage modifiers on the given weapon.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit with the weapon.
- *string* `weaponName` the name of the weapon to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnitSync(team_id, player_id, unit_type, x, y)

DCEI.ApplyBehavior(unit, "Damage Dealt Double", 2)

local damage_modifier
local weapons = DCEI.GetUnitWeaponList(unit)
local unit_name = DCEI.UnitName(unit)
for _, weapon in ipairs(weapons) do
    damage_modifier = DCEI.GetUnitWeaponDamageModifier(unit, weapon)
    DCEI.LogMessage(unit_name .. "'s weapon " .. weapon .. "has a damage multiplier of: " .. damage_modifier.multiplier_factor)
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWeaponList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitweaponlist)
- [GetUnitBehaviorList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitbehaviorlist)
- [BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier)
[](extra-section-end)

## BehaviorModifier GetUnitWeaponCriticalChanceModifier(unit unit, string weaponName) {BehaviorModifier-GetUnitWeaponCriticalChanceModifierunit-unit-string-weaponName}
```cs
BehaviorModifier GetUnitWeaponCriticalChanceModifier(unit unit, string weaponName)
```
#### Description
[](description-start)
Returns a [BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier) for the critical chance modifiers on the given weapon.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit with the weapon.
- *string* `weaponName` the name of the weapon to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnitSync(team_id, player_id, unit_type, x, y)

DCEI.ApplyBehavior(unit, "Damage Dealt Double", 2)

local critical_modifier
local weapons = DCEI.GetUnitWeaponList(unit)
local unit_name = DCEI.UnitName(unit)
for _, weapon in ipairs(weapons) do
    critical_modifier = DCEI.GetUnitWeaponCriticalChanceModifier(unit, weapon)
    DCEI.LogMessage(unit_name .. "'s weapon " .. weapon .. " has a critical chance multiplier of: " .. critical_modifier.multiplier_factor)
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWeaponList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitweaponlist)
- [BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier)
[](extra-section-end)

## BehaviorModifier GetUnitWeaponAttackSpeedModifier(unit unit, string weaponName) {BehaviorModifier-GetUnitWeaponAttackSpeedModifierunit-unit-string-weaponName}
```cs
BehaviorModifier GetUnitWeaponAttackSpeedModifier(unit unit, string weaponName)
```
#### Description
[](description-start)
Returns a [BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier) for the attack speed modifiers on the given weapon.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit with the weapon.
- *string* `weaponName` the name of the weapon to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local unit = DCEI.CreateUnitSync(team_id, player_id, unit_type, x, y)

DCEI.ApplyBehavior(unit, "Damage Dealt Double", 2)

local speed_modifier
local weapons = DCEI.GetUnitWeaponList(unit)
local unit_name = DCEI.UnitName(unit)
for _, weapon in ipairs(weapons) do
    speed_modifier = DCEI.GetUnitWeaponAttackSpeedModifier(unit, weapon)
    DCEI.LogMessage(unit_name .. "'s weapon " .. weapon .. " has a attack speed multiplier of: " .. speed_modifier.multiplier_factor)
end
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWeaponList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitweaponlist)
- [BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier)
[](extra-section-end)

## float GetUnitWeaponCriticalChance(string weaponName) {float-GetUnitWeaponCriticalChancestring-weaponName}
```cs
float GetUnitWeaponCriticalChance(string weaponName)
```
#### Description
[](description-start)
Returns the given weapon's critical chance.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `weaponName` the name of the weapon to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local weapon_name = "Standard MeleeUnit Weapon"
local critical_chance = DCEI.GetUnitWeaponCriticalChance(weapon_name)
DCEI.LogMessage(weapon_name .. " has an attack speed of: " .. critical_chance)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWeaponList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitweaponlist)
[](extra-section-end)

## float GetUnitWeaponAttackSpeed(string weaponName) {float-GetUnitWeaponAttackSpeedstring-weaponName}
```cs
float GetUnitWeaponAttackSpeed(string weaponName)
```
#### Description
[](description-start)
Returns the given weapon's attack speed.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `weaponName` the name of the weapon to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local weapon_name = "Standard MeleeUnit Weapon"
local attack_speed = DCEI.GetUnitWeaponAttackSpeed(weapon_name)
DCEI.LogMessage(weapon_name .. " has an attack speed of: " .. attack_speed)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetUnitWeaponList()](Trigger-API-Reference-DCEI-Functions-Unit#getunitweaponlist)
[](extra-section-end)

## void AddUnitWeapon(string unitType, string weaponName) {void-AddUnitWeaponstring-unitType-string-weaponName}
```cs
void AddUnitWeapon(string unitType, string weaponName)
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

## void AddUnitWeaponSync(string unitType, string weaponName) {void-AddUnitWeaponSyncstring-unitType-string-weaponName}
```cs
void AddUnitWeaponSync(string unitType, string weaponName)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Adds the given weapon to the unit type.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `unitTypeName` the name of the unit type.
- *string* `weaponName` the name of the weapon to add.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.AddUnitWeaponSync("Standard MeleeUnit", "Standard RangedUnit Weapon")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RemoveUnitWeapon(string unitType, string weaponName) {void-RemoveUnitWeaponstring-unitType-string-weaponName}
```cs
void RemoveUnitWeapon(string unitType, string weaponName)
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

## void RemoveUnitWeaponSync(string unitType, string weaponName) {void-RemoveUnitWeaponSyncstring-unitType-string-weaponName}
```cs
void RemoveUnitWeaponSync(string unitType, string weaponName)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Removes the given weapon from the unit type.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `unitTypeName` the name of the unit type.
- *string* `weaponName` the name of the weapon to remove.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RemoveUnitWeaponSync(unit_type, "Standard MeleeUnit Weapon")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

