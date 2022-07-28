<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Data\Generic Enum](#datageneric-enum)
- [UnitActor.SelectionShape](#unitactorselectionshape)
- [SiteOperation.OrientationType](#siteoperationorientationtype)
- [BehaviorComponent.BehaviorType](#behaviorcomponentbehaviortype)
- [SearchFilter.FilterSortMethod](#searchfilterfiltersortmethod)
- [SearchFilter.FilterSortOrder](#searchfilterfiltersortorder)
- [SearchFilter.Flag](#searchfilterflag)
- [EffectUnitTarget.Type](#effectunittargettype)
- [EffectTarget.Type](#effecttargettype)
- [DistanceCheckModes](#distancecheckmodes)
- [DistanceExtendModes](#distanceextendmodes)
- [EffectAreaSearch.IncludeFlags](#effectareasearchincludeflags)
- [EffectPersistent.SelectMode](#effectpersistentselectmode)
- [EffectTargetType.Type](#effecttargettypetype)
- [ValueType](#valuetype)
- [EffectModifyUnit.ModifyType](#effectmodifyunitmodifytype)
- [Validator.ValidatorValueType](#validatorvalidatorvaluetype)
- [UnitComponent.UnitType](#unitcomponentunittype)
- [ValidatorExpressions.UnitLocation](#validatorexpressionsunitlocation)

</div>
</details></td></tr></tbody></table>

***

# [](Generic_Enum)**[Data](Data)\Generic Enum** {DataDataGeneric-Enum}

[](manual-wiki-start)

[](manual-wiki-end)

# [](dcei.engine.proto.UnitActor.SelectionShape)**UnitActor.SelectionShape**  {UnitActorSelectionShape}

[](manual-wiki-start)

[](manual-wiki-end)

>* **SPHERE**:the actor will use a sphere shape for hit tests (default)
>* **CUBE**:the actor will use a cube shape for hit tests

# [](dcei.engine.proto.SiteOperation.OrientationType)**SiteOperation.OrientationType**  {SiteOperationOrientationType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **WORLD_ORIENTATION**:sets the site operation relative to world facing (north is up).
>* **ACTOR_ORIENTATION**:sets the site operation relative to the actor's facing.
>* **ACTOR_ORIENTATION_IGNORING_OTHER_SITE_OPERATIONS**:sets the site operation relative to the actor's facing before any other site operations are applied.
>* **EVENT_ORIENTATION**:makes the actor face the source of the triggering event (supports **Unit Weapon Start** and **Unit Ability Start**).
>* **MOVE_ORIENTATION**:makes the actor's orientation align with its 3D movement vector.

# [](dcei.engine.proto.BehaviorComponent.BehaviorType)**BehaviorComponent.BehaviorType**  {BehaviorComponentBehaviorType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **DO_NOTHING**:the unit has no AI behavior.
>* **GENERIC_CONTROLLABLE_UNIT**:the unit has basic RTS behavior.
>* **TD_HERO**:the unit is a WildSky TD hero.
>* **TD_HERO_PET**:the unit is a WildSky TD hero pet.
>* **TD_TOWER**:the unit is a WildSky TD tower.
>* **TD_TOWER_TROOP**:the unit is a WildSky TD tower troop.
>* **TD_CREEP**:the unit is a WildSky TD creep.
>* **TD_CREEP_AGGRESSIVE**:the unit is a WildSky TD creep that actively searches for targets.
>* **TD_CreepNoEngage**:the unit is a WildSky TD non-aggressive creep.
>* **TD_JUNGLE_CREEP**:the unit is a WildSky TD jungle creep.
>* **TD_SHIP**:the unit is a WildSky TD ship.
>* **TD_SUMMONED_TROOP**:the unit is a WildSky TD summoned troop.
>* **WANDER**:the unit wanders aimlessly.

# [](dcei.engine.proto.SearchFilter.FilterSortMethod)**SearchFilter.FilterSortMethod**  {SearchFilterFilterSortMethod}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NONE**:targets are sorted randomly.
>* **TARGET_PRIORITY**:targets are sorted by target priority.
>* **REMAINING_PATH_DISTANCE**:targets are sorted by waypoints distance.
>* **DISTANCE_TO_SEARCH_CENTER**:targets are sorted by proximity to search center.
>* **HEALTH_VALUE**:targets are sorted by current health.
>* **HEALTH_MAX**:targets are sorted by total health.
>* **HEALTH_FRACTION**:targets are sorted by health percentage.
>* **VITALS**:targets are sorted by current health + shield.
>* **VITALS_MAX**:targets are sorted by total health + shield.
>* **VITALS_FRACTION**:targets are sorted by health + shield percentage.
>* **ENGAGED**:targets are sorted by engaged state.
>* **UNIT_COST**:targets are sorted by cost.
>* **DISTANCE_TO_EFFECT_SOURCE**:targets are sorted by distance to the effect source.

# [](dcei.engine.proto.SearchFilter.FilterSortOrder)**SearchFilter.FilterSortOrder**  {SearchFilterFilterSortOrder}

[](manual-wiki-start)

[](manual-wiki-end)

>* **LOWEST_FIRST**:values are sorted from lowest to highest.
>* **HIGHEST_FIRST**:values are sorted from highest to lowest.

# [](dcei.engine.proto.SearchFilter.Flag)**SearchFilter.Flag**  {SearchFilterFlag}

[](manual-wiki-start)

[](manual-wiki-end)

>* **ALLOWED**:if the target has this type, it is still valid.
>* **REQUIRED**:the target must have this type in order to be valid.
>* **EXCLUDED**:if the target has this type it is invalid, even if it has a required type.

# [](dcei.engine.proto.EffectUnitTarget.Type)**EffectUnitTarget.Type**  {EffectUnitTargetType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NONE**: 
>* **TARGET_UNIT**: the target unit of the previous effect, weapon, ability, or behavior.
>* **SOURCE_UNIT**: the last unit involved in the effect tree (a previous target, spawned unit, or missile).
>* **CASTER_UNIT**: the first unit involved in the effect tree (typically the unit that used the weapon or ability).

# [](dcei.engine.proto.EffectTarget.Type)**EffectTarget.Type**  {EffectTargetType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NONE**: 
>* **TARGET_UNIT**: 
>* **TARGET_LOCATION**: 
>* **TARGET_UNIT_OR_LOCATION**: 
>* **SOURCE_UNIT**: 
>* **SOURCE_LOCATION**: 
>* **SOURCE_UNIT_OR_LOCATION**: 
>* **CASTER_UNIT**: 
>* **CASTER_LOCATION**: 
>* **CASTER_UNIT_OR_LOCATION**: 

# [](dcei.engine.proto.DistanceCheckModes)**DistanceCheckModes**  {DistanceCheckModes}

[](manual-wiki-start)

[](manual-wiki-end)

>* **CHECK_CLOSEST_EDGE**:targets are considered to be in-range if the outer edge of their radius is in-range.
>* **CHECK_CENTER_ONLY**:targets are considered to be in-range if their center position is in-range.

# [](dcei.engine.proto.DistanceExtendModes)**DistanceExtendModes**  {DistanceExtendModes}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NO_EXTEND**:the caster's radius is not added to the ability's range.
>* **INCLUDE_SOURCE_UNIT_RADIUS**:the caster's radius is added to the ability's range.

# [](dcei.engine.proto.EffectAreaSearch.IncludeFlags)**EffectAreaSearch.IncludeFlags**  {EffectAreaSearchIncludeFlags}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NORMAL**:use default settings for this unit.
>* **INCLUDE**:this unit will always be included in the search.
>* **EXCLUDE**:this unit will always be excluded in the search.

# [](dcei.engine.proto.EffectPersistent.SelectMode)**EffectPersistent.SelectMode**  {EffectPersistentSelectMode}
Determines how the periodic duration, effect, or offset is selected.

[](manual-wiki-start)

[](manual-wiki-end)

>* **SEQUENCE**:values are selected in order from top to bottom.
>* **RANDOM**:values are selected randomly with no additional rules.
>* **RANDOM_NO_REPEAT**:values are selected randomly with no sequentially repeating values (if possible).
>* **RANDOM_SHUFFLE**:values will be put in a random order and then selected in that order.

# [](dcei.engine.proto.EffectTargetType.Type)**EffectTargetType.Type**  {EffectTargetTypeType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NONE**: 
>* **UNIT**: 
>* **LOCATION**: 
>* **UNIT_OR_LOCATION**: 

# [](dcei.engine.proto.ValueType)**ValueType**  {ValueType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **PERCENTAGE**:use percentage values.
>* **VALUE**:use a literal value.

# [](dcei.engine.proto.EffectModifyUnit.ModifyType)**EffectModifyUnit.ModifyType**  {EffectModifyUnitModifyType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NONE_MODIFY_TYPE**:
>* **ADD**:Add the amount to current amount.
>* **SET**:Set current amount.

# [](dcei.engine.proto.Validator.ValidatorValueType)**Validator.ValidatorValueType**  {ValidatorValidatorValueType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **NONE**:defaults to using absolute value.
>* **ABSOLUTE**:use a literal value for comparison.
>* **PERCENTAGE**:use percentage values for comparison (between 0 and 1).

# [](dcei.engine.proto.UnitComponent.UnitType)**UnitComponent.UnitType**  {UnitComponentUnitType}

[](manual-wiki-start)

[](manual-wiki-end)

>* **UNIT**:the unit type is unit
>* **MISSILE**:the unit type is missile
>* **STRUCTURE**:the unit type is structure

# [](dcei.engine.proto.ValidatorExpressions.UnitLocation)**ValidatorExpressions.UnitLocation**  {ValidatorExpressionsUnitLocation}

[](manual-wiki-start)

[](manual-wiki-end)

>* **CASTER_UNIT**:the first unit involved in the effect tree (typically the unit that used the weapon or ability).
>* **SOURCE_UNIT**:the last unit involved in the effect tree (a previous target, spawned unit, or missile).
>* **TARGET_UNIT**:the target unit of the previous effect, weapon, ability, or behavior.

