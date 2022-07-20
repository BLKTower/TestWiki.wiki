<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Effect\Area Search](#dataeffectarea-search)
  * [Debug Draw](#debug-draw)
  * [Distance Check Mode](#distance-check-mode)
  * [Distance Extend Mode](#distance-extend-mode)
  * [Area Search Type](#area-search-type)
  * [Max Unit Count](#max-unit-count)
  * [Caster](#caster)
  * [Source](#source)
  * [Target](#target)
  * [Filter](#filter)
  * [Validators](#validators)
  * [Required Tag Names](#required-tag-names)
  * [Excluded Tag Names](#excluded-tag-names)
  * [Effect](#effect)
  * [Missing Effect](#missing-effect)
  * [Location](#location)
  * [Use Source Facing](#use-source-facing)
  * [Facing Adjustment](#facing-adjustment)
  * [Offset Start](#offset-start)
  * [Offset End](#offset-end)
  * [Offset](#offset)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Effect.area_search)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Effect](https://github.com/funovus/editor-wiki/wiki/Data-Effect)\Area Search**
Searches an area and applies effects to found targets.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.debug_draw)**Debug Draw**
When checked, shows the area of this search effect in-game.

[](manual-wiki-start)
Useful for debugging effects.
[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.distance_check_mode)**Distance Check Mode**
[](dcei.engine.proto.DistanceCheckModes)**EnumType: [DistanceCheckModes](https://github.com/funovus/editor-wiki/wiki/GenericEnum#distancecheckmodes)**

Determines whether to consider unit radius or center point when finding targets.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.distance_extend_mode)**Distance Extend Mode**
[](dcei.engine.proto.DistanceExtendModes)**EnumType: [DistanceExtendModes](https://github.com/funovus/editor-wiki/wiki/GenericEnum#distanceextendmodes)**

Determines whether to extend the search radius by the source unit's radius.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.area_search_type)**Area Search Type**
[](dcei.engine.proto.AreaSearchType)**MessageType: [AreaSearchType](https://github.com/funovus/editor-wiki/wiki/GenericMessage#areasearchtype)**

Determines whether to search in a circle, arc, rectangle, or the source unit's children units.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.max_unit_count)**Max Unit Count**
The maximum number of units that will be found by the search.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.caster)**Caster**
[](dcei.engine.proto.EffectAreaSearch.IncludeFlags)**EnumType: [EffectAreaSearch.IncludeFlags](https://github.com/funovus/editor-wiki/wiki/GenericEnum#effectareasearchincludeflags)**

Whether to automatically include or exclude the effect caster.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.source)**Source**
[](dcei.engine.proto.EffectAreaSearch.IncludeFlags)**EnumType: [EffectAreaSearch.IncludeFlags](https://github.com/funovus/editor-wiki/wiki/GenericEnum#effectareasearchincludeflags)**

Whether to automatically include or exclude the effect source.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.target)**Target**
[](dcei.engine.proto.EffectAreaSearch.IncludeFlags)**EnumType: [EffectAreaSearch.IncludeFlags](https://github.com/funovus/editor-wiki/wiki/GenericEnum#effectareasearchincludeflags)**

Whether to automatically include or exclude the effect target.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.filter)**Filter**
[](dcei.engine.proto.SearchFilter)**MessageType: [SearchFilter](https://github.com/funovus/editor-wiki/wiki/GenericMessage#searchfilter)**

Parameters for which targets are valid for the search.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.validators)**Validators**
Targets must pass these validators to be considered valid targets.

[](manual-wiki-start)
See: [Data/Validator](https://github.com/crunchystudio/editor-wiki/wiki/Data-Validator).
[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.required_tag_names)**Required Tag Names**
If set, units must have these tags to be considered valid targets.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.excluded_tag_names)**Excluded Tag Names**
If set, units with these tags will be excluded from the search.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.effect)**Effect**
The effect created on targets found by the search.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.missing_effect)**Missing Effect**
This effect is created if the number of targets found is less than the Max Unit Count (if set). This effect is created for each missing target. Ex: if the Max Unit Count is 3 but only 1 target is found, then the Effect will executed once on the target and the Missing Effect will be executed twice at the search location.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.location)**Location**
Where the search is created.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.use_source_facing)**Use Source Facing**
If checked, the search's facing will be set to the source unit's facing (before facing adjustment is applied).

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.facing_adjustment)**Facing Adjustment**
The angle to offset the search's facing by.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.offset_start)**Offset Start**
Used in combination with Offset End to determine the facing of this effect. If both are set to a unit, the effect will use that unit's facing.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.offset_end)**Offset End**
Used in combination with Offset Start to determine the facing of this effect. If both are set to a unit, the effect will use that unit's facing.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectAreaSearch.offset)**Offset**
[](dcei.engine.proto.EffectOffset)**MessageType: [EffectOffset](https://github.com/funovus/editor-wiki/wiki/GenericMessage#effectoffset)**

The offset coordinates for this effect.

[](manual-wiki-start)

[](manual-wiki-end)

