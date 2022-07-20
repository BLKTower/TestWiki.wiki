<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Effect](#trigger-api-referencedcei-functionseffect)
  * [string GetEffectType(string effectName)](#string-geteffecttypestring-effectname)
  * [void CreateEffect(string effectName, unit target)](#void-createeffectstring-effectname-unit-target)
  * [void CreateEffectAtUnit(string effectName, unit target)](#void-createeffectatunitstring-effectname-unit-target)
  * [void CreateEffect(string effectName, unit caster, unit source, unit target)](#void-createeffectstring-effectname-unit-caster-unit-source-unit-target)
  * [void CreateEffectAtUnit(string effectName, unit target, unit caster, unit source)](#void-createeffectatunitstring-effectname-unit-target-unit-caster-unit-source)
  * [void CreateEffect(string effectName, unit caster, float x, float z)](#void-createeffectstring-effectname-unit-caster-float-x-float-z)
  * [void CreateEffectAtPosition(string effectName, unit caster, float x, float z)](#void-createeffectatpositionstring-effectname-unit-caster-float-x-float-z)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Effect

[](overview-start)

[](overview-end)

## string GetEffectType(string effectName)
```cs
string GetEffectType(string effectName)
```
#### Description
[](description-start)
Returns the effect type of an effect as a string.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `effectName` the name of the effect to check the type of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local effect_type = DCEI.GetEffectType("DoNothing")
DCEI.LogMessage(effect_type)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void CreateEffect(string effectName, unit target)
```cs
void CreateEffect(string effectName, unit target)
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

## void CreateEffectAtUnit(string effectName, unit target)
```cs
void CreateEffectAtUnit(string effectName, unit target)
```
#### Description
[](description-start)
Creates an effect targeting a unit. There is no source or caster unit.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `effectName` the name of the effect to create.
- *unit* `target` the unit to target with the effect.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local test_subject = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)
DCEI.CreateEffectAtUnit("Kill", test_subject)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void CreateEffect(string effectName, unit caster, unit source, unit target)
```cs
void CreateEffect(string effectName, unit caster, unit source, unit target)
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

## void CreateEffectAtUnit(string effectName, unit target, unit caster, unit source)
```cs
void CreateEffectAtUnit(string effectName, unit target, unit caster, unit source)
```
#### Description
[](description-start)
Create an effect targeting a unit via a source unit as if cast by another unit.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `effectName` the name of the effect to create.
- *unit* `caster` the unit that is considered to be the caster of the effect.
- *unit* `source` the unit to treat as the effect source.
- *unit* `target` the unit to target with the effect.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local caster = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)
local source = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)
local target = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)
DCEI.CreateEffectAtUnit("Kill", caster, source, target)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void CreateEffect(string effectName, unit caster, float x, float z)
```cs
void CreateEffect(string effectName, unit caster, float x, float z)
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

## void CreateEffectAtPosition(string effectName, unit caster, float x, float z)
```cs
void CreateEffectAtPosition(string effectName, unit caster, float x, float z)
```
#### Description
[](description-start)
Creates an effect from a unit targeting a point.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `effectName` the name of the effect to create.
- *unit* `caster` the unit that is considered to be the caster of the effect.
- *float* `x` the x-axis coordinate to cast the ability at.
- *float* `z` the z-axis coordinate to cast the ability at.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
local team_id = 1
local player_id = 1
local unit_type = "Standard MeleeUnit"
local x, y = 16, 16
local test_subject = DCEI.CreateUnitAsync(team_id, player_id, unit_type, x, y)
DCEI.CreateEffectAtPosition("Kill", test_subject)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

