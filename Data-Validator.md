<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Validator](#datavalidator)
  * [Unit Within Range](#unit-within-range)
  * [Nearby Unit Health](#nearby-unit-health)
  * [Health Value](#health-value)
  * [Troop Amount [Wild Sky]](#troop-amount-wild-sky)
  * [Unit Filter](#unit-filter)
  * [Combine](#combine)
  * [Unit Engaged [Wild Sky]](#unit-engaged-wild-sky)
  * [Unit Type](#unit-type)
  * [Location Is Lane](#location-is-lane)
  * [Unit Ai Behavior](#unit-ai-behavior)
  * [Wave Started [Wild Sky]](#wave-started-wild-sky)
  * [Unit Stats](#unit-stats)
  * [Point On Navmesh](#point-on-navmesh)
  * [Effect Critical Hit](#effect-critical-hit)
  * [Unit Is Moving](#unit-is-moving)
  * [Point On Cliff](#point-on-cliff)
  * [Expression](#expression)
  * [Negate](#negate)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Validator)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\Validator**

[](manual-wiki-start)
Validators are conditions that evaluate to true or false. Validators can be plugged into other data types and can be used to [remove](https://github.com/crunchystudio/editor-wiki/wiki/Data-Behavior#behavior-validators-remove)/[disable behaviors](https://github.com/crunchystudio/editor-wiki/wiki/Data-Behavior#behavior-validators-disable), add additional checks to determine if a [weapon](https://github.com/crunchystudio/editor-wiki/wiki/Data-Weapon#validators) or [ability](https://github.com/crunchystudio/editor-wiki/wiki/Data-Ability#validators) can fire, or create if/then/elseif style statements within [effects](https://github.com/crunchystudio/editor-wiki/wiki/Data-Effect-Switch-Effect) (among other uses).
[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_within_range)**Unit Within Range**
Returns true if the specified number of units are found within a search radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitWithinRange.range)**Range**
The radius of the circle to search.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitWithinRange.unit_count_range)**Unit Count Range**
[](dcei.engine.proto.ValidatorExpressions.RangeInt)**MessageType: [RangeInt](https://github.com/funovus/editor-wiki/wiki/GenericMessage#validatorexpressionsrangeint)**

returns true if the number of units found is between this min and max.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitWithinRange.distance_check_mode)**Distance Check Mode**
[](dcei.engine.proto.DistanceCheckModes)**EnumType: [DistanceCheckModes](https://github.com/funovus/editor-wiki/wiki/GenericEnum#distancecheckmodes)**

Determines whether to consider unit radius or center point when finding targets.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitWithinRange.distance_extend_mode)**Distance Extend Mode**
[](dcei.engine.proto.DistanceExtendModes)**EnumType: [DistanceExtendModes](https://github.com/funovus/editor-wiki/wiki/GenericEnum#distanceextendmodes)**

Determines whether to extend the search radius by the source unit's radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitWithinRange.search_filter)**Search Filter**
[](dcei.engine.proto.SearchFilter)**MessageType: [SearchFilter](https://github.com/funovus/editor-wiki/wiki/GenericMessage#searchfilter)**


[](manual-wiki-start)
Similar to other search filters.
See: [Data/Effect/Area Search](https://github.com/crunchystudio/editor-wiki/wiki/Data-Effect-Area-Search#filter)
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitWithinRange.target_validators)**Target Validators**
Target units must pass these validators to be considered valid targets.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.nearby_unit_health)**Nearby Unit Health**
Returns true if a number of units are found within a search radius with a specific health value.

[](manual-wiki-start)
Shares many fields with [Unit Within Range](#unit-within-range).
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.range)**Range**
The radius of the circle to search.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.unit_count_range)**Unit Count Range**
[](dcei.engine.proto.ValidatorExpressions.RangeInt)**MessageType: [RangeInt](https://github.com/funovus/editor-wiki/wiki/GenericMessage#validatorexpressionsrangeint)**

Returns true if the number of units found is between this min and max.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.value_type)**Value Type**
[](dcei.engine.proto.Validator.ValidatorValueType)**EnumType: [Validator.ValidatorValueType](https://github.com/funovus/editor-wiki/wiki/GenericEnum#validatorvalidatorvaluetype)**

Whether the validator will check units' health as an **Absolute** or **Percentage** (between 0 and 1).

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.health_value_range)**Health Value Range**
[](dcei.engine.proto.ValidatorExpressions.RangeDouble)**MessageType: [RangeDouble](https://github.com/funovus/editor-wiki/wiki/GenericMessage#validatorexpressionsrangedouble)**

Returns true if enough units are found with health within this min and max.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.check_health_unit_range)**Check Health Unit Range**
[](dcei.engine.proto.ValidatorExpressions.RangeInt)**MessageType: [RangeInt](https://github.com/funovus/editor-wiki/wiki/GenericMessage#validatorexpressionsrangeint)**

Determines how many units must be found with the health value specified in **Health Value Range**.

[](manual-wiki-start)
Note that the total number of units found must also satisfy the **Unit Count Range**.
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.distance_check_mode)**Distance Check Mode**
[](dcei.engine.proto.DistanceCheckModes)**EnumType: [DistanceCheckModes](https://github.com/funovus/editor-wiki/wiki/GenericEnum#distancecheckmodes)**

Determines whether to consider unit radius or center point when finding targets.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.distance_extend_mode)**Distance Extend Mode**
[](dcei.engine.proto.DistanceExtendModes)**EnumType: [DistanceExtendModes](https://github.com/funovus/editor-wiki/wiki/GenericEnum#distanceextendmodes)**

Determines whether to extend the search radius by the source unit's radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.NearbyUnitHealth.search_filter)**Search Filter**
[](dcei.engine.proto.SearchFilter)**MessageType: [SearchFilter](https://github.com/funovus/editor-wiki/wiki/GenericMessage#searchfilter)**


[](manual-wiki-start)
Similar to other search filters.
See: [Data/Effect/Area Search](https://github.com/crunchystudio/editor-wiki/wiki/Data-Effect-Area-Search#filter)
[](manual-wiki-end)

## [](dcei.engine.proto.Validator.health_value)**Health Value**
Returns true if a unit has health within a specific range.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.HealthValue.which_unit)**Which Unit**
Which unit will be considered by the validator. Using NONE defaults to TARGET_UNIT.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.HealthValue.health_value_range)**Health Value Range**
[](dcei.engine.proto.ValidatorExpressions.RangeDouble)**MessageType: [RangeDouble](https://github.com/funovus/editor-wiki/wiki/GenericMessage#validatorexpressionsrangedouble)**

Returns true if the checked unit's health is within this min and max.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.HealthValue.value_type)**Value Type**
[](dcei.engine.proto.Validator.ValidatorValueType)**EnumType: [Validator.ValidatorValueType](https://github.com/funovus/editor-wiki/wiki/GenericEnum#validatorvalidatorvaluetype)**

Whether the validator will check health as an **Absolute** or **Percentage** (between 0 and 1).

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.troop_amount)**Troop Amount [Wild Sky]**
Returns true of the unit has a specified number of child troop units.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.TroopAmount.amount_range)**Amount Range**
[](dcei.engine.proto.ValidatorExpressions.RangeInt)**MessageType: [RangeInt](https://github.com/funovus/editor-wiki/wiki/GenericMessage#validatorexpressionsrangeint)**

Returns true of the unit has a specified number of child troop units.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.TroopAmount.unit_type_name)**Unit Type Name**
Returns true if enough units are found with health within this min and max.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_filter)**Unit Filter**

[](manual-wiki-start)
Returns true if a unit matches a specific [unit type](https://github.com/crunchystudio/editor-wiki/wiki/Data-Unit#unit-type) (unit, missile, or structure).
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitFilter.validate_unit_filter)**Validate Unit Filter**
[](dcei.engine.proto.UnitComponent.UnitType)**EnumType: [UnitComponent.UnitType](https://github.com/funovus/editor-wiki/wiki/GenericEnum#unitcomponentunittype)**

Returns true if the specified unit is of this type.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitFilter.which_unit)**Which Unit**
Which unit will be considered by the validator.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.combine)**Combine**
Allows you to combine other validators using logical operators.

[](manual-wiki-start)
Combine validators can be nested. Can be combined with [negate](#negate) for even more logic.
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.Combine.operation)**Operation**

[](manual-wiki-start)

[](manual-wiki-end)

>* **AND**:returns true if all of the listed validators are true.
>* **OR**:Returns true if any of the listed validators are true.

### [](dcei.engine.proto.Validator.Combine.validator_list)**Validator List**
The list of validators to combine.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_engaged)**Unit Engaged [Wild Sky]**
Returns true if the specified unit is engaged.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitEngaged.which_unit)**Which Unit**
Using NONE defaults to TARGET_UNIT.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_type)**Unit Type**
Returns true if a unit is of a specific type.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitType.unit_type_name)**Unit Type Name**
Returns true if the unit is of this type.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitType.which_unit)**Which Unit**
Which unit will be considered by the validator.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.location_is_lane)**Location Is Lane**
Returns true if a point is in a lane (as defined in Terrain/WayPoints/Routes).

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.LocationIsLane.target)**Target**
Which point to check.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.LocationIsLane.ignore_rally_disabled_lanes)**Ignore Rally Disabled Lanes**
If enabled, routes using the "Disable Rally" flag won't be considered.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_ai_behavior)**Unit Ai Behavior**

[](manual-wiki-start)
Returns true if a unit has the specified [AI Behavior type](https://github.com/crunchystudio/editor-wiki/wiki/Data-Unit#behavior).
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitAiBehavior.behavior_type)**Behavior Type**
[](dcei.engine.proto.BehaviorComponent.BehaviorType)**EnumType: [BehaviorComponent.BehaviorType](https://github.com/funovus/editor-wiki/wiki/GenericEnum#behaviorcomponentbehaviortype)**

Returns true if the unit has this AI behavior type.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitAiBehavior.which_unit)**Which Unit**
Which unit will be considered by the validator.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.wave_started)**Wave Started [Wild Sky]**
Returns true if the first wave has started.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_stats)**Unit Stats**
Returns true if a unit matches the specified unit filter.

[](manual-wiki-start)
Currently only supports checking if the unit is an [air](https://github.com/crunchystudio/editor-wiki/wiki/Data-Unit#unit-stats) unit.
[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitStats.which_unit)**Which Unit**
Which unit will be considered by the validator.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitStats.air)**Air**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Returns true if the unit matches this filter.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.point_on_navmesh)**Point On Navmesh**
Returns true if a point is on the nav mesh.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.PointOnNavmesh.target)**Target**
Which point to check.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.effect_critical_hit)**Effect Critical Hit**
Returns true if the effect tree is a critical hit.

[](manual-wiki-start)
Note that this is only relevant for effect trees created by [abilities](https://github.com/crunchystudio/editor-wiki/wiki/Data-Ability#critical-chance) or [weapons](https://github.com/crunchystudio/editor-wiki/wiki/Data-Weapon#critical-chance). 
[](manual-wiki-end)

## [](dcei.engine.proto.Validator.unit_is_moving)**Unit Is Moving**
Returns true if a unit is currently moving.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.UnitIsMoving.which_unit)**Which Unit**
Which unit to check. Using NONE defaults to TARGET_UNIT.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.point_on_cliff)**Point On Cliff**
Returns true if a point is on the cliff.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.Validator.PointOnCliff.location)**Location**
Which point to check.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Validator.expression)**Expression**

[](manual-wiki-start)
Returns the result of the evaluated [expression](https://github.com/crunchystudio/editor-wiki/wiki/Data-Expression). Non-zero numbers are treated as true, 0 is treated as false.
[](manual-wiki-end)

## [](dcei.engine.proto.Validator.negate)**Negate**
Flips the result of the validator, similar to the `not` in Lua (true becomes false, false becomes true).

[](manual-wiki-start)

[](manual-wiki-end)

