<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Types](#trigger-api-referencedcei-types)
  * [UnitBehaviorStatus](#unitbehaviorstatus)
  * [BehaviorFilter](#behaviorfilter)
  * [AbilityFilter](#abilityfilter)
  * [WeaponFilter](#weaponfilter)
  * [CriticalFilter](#criticalfilter)
  * [UnitTagStatus](#unittagstatus)
  * [UnitFilter](#unitfilter)
  * [Unit](#unit)
  * [Region](#region)
  * [Float2](#float2)
  * [AbilityCost](#abilitycost)
  * [BehaviorModifier](#behaviormodifier)
  * [Float3](#float3)
  * [EffectContext](#effectcontext)
  * [UnitLabelOptions](#unitlabeloptions)
  * [Offset](#offset)
  * [TextOptions](#textoptions)
  * [ColorRGBA](#colorrgba)
  * [ColorRGB](#colorrgb)
  * [WaypointOptions](#waypointoptions)
  * [ScreenBackgroundOptions](#screenbackgroundoptions)
  * [AreaOffset](#areaoffset)
  * [JoystickOptions](#joystickoptions)
  * [JoystickButtonOptions](#joystickbuttonoptions)
  * [BigHeadMessageOptions](#bigheadmessageoptions)
  * [SpawnGroupUnit](#spawngroupunit)
  * [SpawnGroup](#spawngroup)
  * [SpawnWaveInitialBehavior](#spawnwaveinitialbehavior)
  * [SpawnWaveOptions](#spawnwaveoptions)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Types

[](overview-start)

[](overview-end)

## UnitBehaviorStatus
```cs
Type UnitBehaviorStatus
```
#### Type Structure
```cs
UnitBehaviorStatus
{
string name
int stack_count
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## BehaviorFilter
```cs
Type BehaviorFilter
```
#### Type Structure
```cs
BehaviorFilter
{
string name
string family
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## AbilityFilter
```cs
Type AbilityFilter
```
#### Type Structure
```cs
AbilityFilter
{
string name
string family
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## WeaponFilter
```cs
Type WeaponFilter
```
#### Type Structure
```cs
WeaponFilter
{
string name
string family
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## CriticalFilter
```cs
Type CriticalFilter
```
#### Type Structure
```cs
CriticalFilter
{
bool critical_only
bool not_critical_only
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## UnitTagStatus
```cs
Type UnitTagStatus
```
#### Type Structure
```cs
UnitTagStatus
{
string name
int stack_count
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## UnitFilter
```cs
Type UnitFilter
```
#### Type Structure
```cs
UnitFilter
{
Nullable<int> team
string name
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Unit
```cs
Type Unit
```
#### Type Structure
```cs
Unit
{
Entity UnsafeEntity
UnitFilter filter
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Region
```cs
Type Region
```
#### Type Structure
```cs
Region
{
Entity UnsafeEntity
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2
```cs
Type Float2
```
#### Type Structure
```cs
Float2
{
float x
float y
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## AbilityCost
```cs
Type AbilityCost
```
#### Type Structure
```cs
AbilityCost
{
float health
float mana
float gold
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## BehaviorModifier
```cs
Type BehaviorModifier
```
#### Type Structure
```cs
BehaviorModifier
{
float scaled
float unscaled
float additive_factor
float positive_unified_factor
float negative_unified_factor
float multiplier_factor
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float3
```cs
Type Float3
```
#### Type Structure
```cs
Float3
{
float x
float y
float z
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## EffectContext
```cs
Type EffectContext
```
#### Type Structure
```cs
EffectContext
{
unit caster
unit source
unit target
Float2 target_location
string damage_source_type
string damage_source_name
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## UnitLabelOptions
```cs
Type UnitLabelOptions
```
#### Type Structure
```cs
UnitLabelOptions
{
Offset offset
bool center_at_unit_origin
bool center_at_unit_top
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Offset
```cs
Type Offset
```
#### Type Structure
```cs
Offset
{
double right
double up
double front
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## TextOptions
```cs
Type TextOptions
```
#### Type Structure
```cs
TextOptions
{
Offset offset
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## ColorRGBA
```cs
Type ColorRGBA
```
#### Type Structure
```cs
ColorRGBA
{
float r
float g
float b
float a
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## ColorRGB
```cs
Type ColorRGB
```
#### Type Structure
```cs
ColorRGB
{
float r
float g
float b
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## WaypointOptions
```cs
Type WaypointOptions
```
#### Type Structure
```cs
WaypointOptions
{
string waypoint_name
float dispersal
bool use_natural_dispersal
int node_index
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## ScreenBackgroundOptions
```cs
Type ScreenBackgroundOptions
```
#### Type Structure
```cs
ScreenBackgroundOptions
{
Color color
float duration
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## AreaOffset
```cs
Type AreaOffset
```
#### Type Structure
```cs
AreaOffset
{
float left
float right
float top
float bottom
ColorRGBA debug_draw_color
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## JoystickOptions
```cs
Type JoystickOptions
```
#### Type Structure
```cs
JoystickOptions
{
Float2 anchor
Float2 offset
bool disable_wasd
bool disable_arrow_keys
int joystick_id
bool dynamic_position
bool always_show
float radius
AreaOffset active_area_offset
string handle_icon
ColorRGBA handle_icon_color
string background_icon
ColorRGBA background_icon_color
bool handle_rotation
Transform parent
JoystickOptions Default
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## JoystickButtonOptions
```cs
Type JoystickButtonOptions
```
#### Type Structure
```cs
JoystickButtonOptions
{
string icon
bool hide
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## BigHeadMessageOptions
```cs
Type BigHeadMessageOptions
```
#### Type Structure
```cs
BigHeadMessageOptions
{
bool pause
object on_dismiss
double delay
Color message_box_color
Color title_box_color
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## SpawnGroupUnit
```cs
Type SpawnGroupUnit
```
#### Type Structure
```cs
SpawnGroupUnit
{
string unit
double delay
double offset
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## SpawnGroup
```cs
Type SpawnGroup
```
#### Type Structure
```cs
SpawnGroup
{
string name
string route_name
bool hide_wave_indicator
double initial_delay
string group_pattern
string unit
string pattern
int count
List<string> yield_group
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## SpawnWaveInitialBehavior
```cs
Type SpawnWaveInitialBehavior
```
#### Type Structure
```cs
SpawnWaveInitialBehavior
{
string name
int stack
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## SpawnWaveOptions
```cs
Type SpawnWaveOptions
```
#### Type Structure
```cs
SpawnWaveOptions
{
double total_gold
double bonus_gold
double start_delay
double call_wave_countdown
List<SpawnGroup> groups
List<SpawnWaveInitialBehavior> behaviors
}
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

