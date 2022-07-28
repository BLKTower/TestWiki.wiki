<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Behavior](#trigger-api-referencedcei-functionsbehavior)
  * [int GetUnitBehaviorStackCount(unit unit, string behaviorName)](#int-getunitbehaviorstackcountunit-unit-string-behaviorname)
  * [void ApplyBehaviorToSelf(unit unit, string behaviorName, int count)](#void-applybehaviortoselfunit-unit-string-behaviorname-int-count)
  * [void ApplyBehaviorToUnit(unit caster, unit source, unit target, string behaviorName, int count)](#void-applybehaviortounitunit-caster-unit-source-unit-target-string-behaviorname-int-count)
  * [void RemoveBehavior(unit unit, string behaviorName, int count)](#void-removebehaviorunit-unit-string-behaviorname-int-count)
  * [void SetBehaviorDuration(unit unit, string behaviorName, float duration, bool extendDuration)](#void-setbehaviordurationunit-unit-string-behaviorname-float-duration-bool-extendduration)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Behavior {Trigger-API-ReferenceDCEI-FunctionsBehavior}

[](overview-start)

[](overview-end)

## int GetUnitBehaviorStackCount(unit unit, string behaviorName) {int-GetUnitBehaviorStackCountunit-unit-string-behaviorName}
```cs
int GetUnitBehaviorStackCount(unit unit, string behaviorName)
```
#### Description
[](description-start)
Returns the stack count of a behavior on a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to count the behavior stack count on.
- *string* `behaviorName` the name of the behavior to get the stack count of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local test_subject = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)

DCEI.ApplyBehavior(test_subject, "Damage Taken Half", 5)

local stacks = UnitBehaviorStackCount(test_subject, "Damage Taken Half")

DCEI.LogMessage(unit_type .. " has " .. stacks .. " stacks of Damage Taken Half")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ApplyBehaviorToSelf(unit unit, string behaviorName, int count) {void-ApplyBehaviorToSelfunit-unit-string-behaviorName-int-count}
```cs
void ApplyBehaviorToSelf(unit unit, string behaviorName, int count)
```
#### Description
[](description-start)
Applies a behavior to a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to apply the behavior to.
- *string* `behaviorName` the name of the behavior to apply.
- *count* `count` the number of stacks of the chosen behavior to apply.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local test_subject = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)

DCEI.ApplyBehaviorToSelf(test_subject, "Damage Taken Half", 2)

local stacks = UnitBehaviorStackCount(test_subject, "Damage Taken Half")

DCEI.LogMessage(unit_type .. " has " .. stacks .. " stacks of Damage Taken Half")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ApplyBehaviorToUnit(unit caster, unit source, unit target, string behaviorName, int count) {void-ApplyBehaviorToUnitunit-caster-unit-source-unit-target-string-behaviorName-int-count}
```cs
void ApplyBehaviorToUnit(unit caster, unit source, unit target, string behaviorName, int count)
```
#### Description
[](description-start)
Applies a behavior to a unit with source and caster references
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `caster` the unit that the behavior is considered to be the caster and owner of the applied behavior.
- *unit* `source` the unit that the behavior is considered to have originated from.
- *unit* `target` the unit to apply the behavior to.
- *string* `behaviorName` the name of the behavior to apply.
- *count* `count` the number of stacks of the chosen behavior to apply.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local enemy_id = -1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local caster = DCEI.CreateUnitAsync(enemy_id, enemy_id, unit_type, x-1, y-1)
local source = caster
local target = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)

DCEI.ApplyBehaviorToUnit(caster, source, target, "Damage Taken Double", 1)

local stacks = UnitBehaviorStackCount(target, "Damage Taken Double")

DCEI.LogMessage(unit_type .. " has " .. stacks .. " stacks of Damage Taken Double")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RemoveBehavior(unit unit, string behaviorName, int count) {void-RemoveBehaviorunit-unit-string-behaviorName-int-count}
```cs
void RemoveBehavior(unit unit, string behaviorName, int count)
```
#### Description
[](description-start)
Removes a behavior from a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to remove the behavior from.
- *string* `behaviorName` the name of the behavior to remove.
- *count* `count` the number of stacks of the chosen behavior to remove.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
-- create our test subject
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local test_subject = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)

-- apply behavior to them and get the count
DCEI.ApplyBehavior(test_subject, "Damage Taken Half", 3)
local stacks = UnitBehaviorStackCount(test_subject, "Damage Taken Half")
DCEI.LogMessage(unit_type .. " has " .. stacks .. " stacks of Damage Taken Half")

-- remove a stack and get the new count
DCEI.RemoveBehavior(test_subject, "Damage Taken Half", 1)
stacks = UnitBehaviorStackCount(test_subject, "Damage Taken Half")
DCEI.LogMessage(unit_type .. " has " .. stacks .. " stacks of Damage Taken Half")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetBehaviorDuration(unit unit, string behaviorName, float duration, bool extendDuration) {void-SetBehaviorDurationunit-unit-string-behaviorName-float-duration-bool-extendDuration}
```cs
void SetBehaviorDuration(unit unit, string behaviorName, float duration, bool extendDuration)
```
#### Description
[](description-start)
Sets the duration of a behavior currently on a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit with the behavior on it.
- *string* `behaviorName` the name of the behavior to set the duration for.
- *float* `duration` the duration to set the behavior to.
- *bool* `extendDuration` if true, the duration of the behavior is extended by the duration instead of set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
-- Create our test subject
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local test_subject = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)

-- Apply our behavior
DCEI.ApplyBehaviorWithDuration(test_subject, "Damage Taken Half", 3.0, false)
-- extend the duration by a random duration between 0 and 1.5 seconds.
DCEI.SetBehaviorDuration(test_subject, "Damage Taken Half", math.random() * 1.5, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

