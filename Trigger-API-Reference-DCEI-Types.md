<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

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

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Types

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
Unit's behavior stats, including behavior name and stack count.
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
Usually used to make something on happens with certain behaviors.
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
Usually used to make something on happens with certain abilities.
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
Usually used to make something on happens with certain weapons.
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
Usually used to make the effect only triggers with only critical or not critical damage events.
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
Tag status on unit, with name and stack count.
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
Usually use for Position 2D.
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
local pos = {x = 1, y = 1}
DCEI.SetUnitPosition2D(unit, pos.x, pos.y)
```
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
Ability cost table.
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
function OnAbilityUse()
    local id = DCEI.TriggeringAbilityId
    local name = DCEI.TriggeringAbilityName
    DCEI.LogMessage(name .. " use")
    local cost = DCEI.GetAbilityCost(name)
    for key, value in pairs(cost) do
        DCEI.LogMessage(key .. " : " .. value)
    end
end

DCEI.TriggerAddUseAbilityEvent(DCEI.UnitAny, OnAbilityUse)
```
[](example-usage-end)

[](extra-section-start)
[GetAbilityCost](Trigger-API-Reference-DCEI-Functions-Ability0#getabilitycost)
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
--remove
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
Can be used as Position 3D or Scale 3D.
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
local duration = 1
local ease = "Linear"
local k1 = {x = min_scale, y = min_scale, z = min_scale}
local k2 = {x = max_scale, y = max_scale, z = max_scale}
local anim = DCEI.AnimateFrameScale(layout.Frame, k1, k2, duration, ease)
```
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
Get effect's context.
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
Built in unit label option table.
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
local label_options = {offset = {right = 1, up = 1, front = 1}, center_at_unit_origin = true, center_at_unit_top = true}
DCEI.ShowUnitLabel(unit, "Unit", label_options)
```
[](example-usage-end)

[](extra-section-start)
[ShowUnitLabel](Trigger-API-Reference-DCEI-Functions-UI0#showunitlabel)
[HideUnitLabel](Trigger-API-Reference-DCEI-Functions-UI0#hideunitlabel)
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
Helper table in some API for offset
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
local frame = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetText(frame, "Bob")

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)

local options = {
    offset = {up = 1.2},
    center_at_unit_origin = true
}

DCEI.AttachToUnit(frame, unit, options)
```
[](example-usage-end)

[](extra-section-start)
[AttachFrameToUnit](Trigger-API-Reference-DCEI-Functions-Custom-UI5#attachframetounit)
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
Text option.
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
Color table. Notice the float is 0~1 instead of 0~255.
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 251/255, 79/255, 79/255, 1)
DCEI.SetSize(frame, 100, 100)
```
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
Color table. Notice the float is 0~1 instead of 0~255.
[](description-end)

#### Example Usage
[](example-usage-start)
```Lua
DCEI.SetTextFrameColorRGB(text_frame, { r = 0.5, g = 0.5, b = 0.5 })
```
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
--remove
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
--remove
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
--remove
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
All the joystick options for virtual joystick.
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
All the joystick button options for virtual joystick.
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
Big head message options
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
--remove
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
--remove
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
--remove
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
--remove
[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

