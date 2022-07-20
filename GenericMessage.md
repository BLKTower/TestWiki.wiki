<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Generic Message](#datageneric-message)
  * [ActorResource](#actorresource)
  * [UnitActor.SelectionScale](#unitactorselectionscale)
  * [InitialScale](#initialscale)
  * [SpriteOptions](#spriteoptions)
  * [UnitBattleData](#unitbattledata)
  * [EffectOffset](#effectoffset)
  * [SearchFilter.SearchFilterSort](#searchfiltersearchfiltersort)
  * [MorphParameters](#morphparameters)
  * [AreaSearchType](#areasearchtype)
  * [SearchFilter](#searchfilter)
  * [ValidatorExpressions.RangeInt](#validatorexpressionsrangeint)
  * [ValidatorExpressions.RangeDouble](#validatorexpressionsrangedouble)
</details></td></tr></tbody></table>

***

# [](Generic_Message)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\Generic Message**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.ActorResource)**ActorResource**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ActorResource.type)**Type**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ActorResource.name)**Name**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.UnitActor.SelectionScale)**UnitActor.SelectionScale**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitActor.SelectionScale.x)**X**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitActor.SelectionScale.y)**Y**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitActor.SelectionScale.z)**Z**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.InitialScale)**InitialScale**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InitialScale.x)**X**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InitialScale.y)**Y**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InitialScale.z)**Z**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SpriteOptions)**SpriteOptions**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.disable_camera_facing)**Disable Camera Facing**
Set actor with sprite asset not billboard facing camera, default sprite will keep facing camera

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.center_sprite_anchor)**Center Sprite Anchor**
Set actor with sprite asset anchor to center, default will be bottom of the sprite

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.flip_x)**Flip X**
If checked, flips the sprite horizontally.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.flip_y)**Flip Y**
If checked, flips the sprite vertically.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.rendering_priority)**Rendering Priority**
Sets the sprite's rendering priority. Values greater than 50 will render above 3D models.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.UnitBattleData)**UnitBattleData**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.enemy_search_range)**Enemy Search Range**
The unit will search for enemies to attack within this radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.engage_radius)**Engage Radius**
The unit will search for enemies to engage within this radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.reset_radius)**Reset Radius**
The unit will leash if it leaves this radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.chase_in_defense_area_only)**Chase In Defense Area Only**
Used for generic controllable unit. If target is outside of the range, the unit will stop chasing and go back

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.force_rescan_period)**Force Rescan Period**
Time in seconds for weapons to be forced to rescan targets.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectOffset)**EffectOffset**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectOffset.forward)**Forward**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectOffset.right)**Right**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectOffset.up)**Up**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SearchFilter.SearchFilterSort)**SearchFilter.SearchFilterSort**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.SearchFilterSort.key)**Key**
[](dcei.engine.proto.SearchFilter.FilterSortMethod)**EnumType: [SearchFilter.FilterSortMethod](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterfiltersortmethod)**

The method used to sort potential targets.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.SearchFilterSort.order)**Order**
[](dcei.engine.proto.SearchFilter.FilterSortOrder)**EnumType: [SearchFilter.FilterSortOrder](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterfiltersortorder)**

The order in which potential targets are sorted for priority.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.MorphParameters)**MorphParameters**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.MorphParameters.reset_health_percentage)**Reset Health Percentage**
If unchecked, new unit will retain the same health percentage as before the morph.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.MorphParameters.reset_mana_percentage)**Reset Mana Percentage**
If unchecked, new unit will retain the same mana percentage as before the morph.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.AreaSearchType)**AreaSearchType**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.AreaSearchType.oneof_area_search_type)**Area Search Type**
[](dcei.engine.proto.AreaSearchType.oneof_area_search_type)**SelectableType: [AreaSearchType.Area Search Type](https://github.com/funovus/editor-wiki/wiki/SelectableType#areasearchtypearea-search-type)**


[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SearchFilter)**SearchFilter**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.primary_sort_keys)**Primary Sort Keys**
[](dcei.engine.proto.SearchFilter.SearchFilterSort)**MessageType: [SearchFilterSort](https://github.com/funovus/editor-wiki/wiki/GenericMessage#searchfiltersearchfiltersort)**

Potential targets are sorted based on these parameters.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.secondary_sort_keys)**Secondary Sort Keys**
[](dcei.engine.proto.SearchFilter.SearchFilterSort)**MessageType: [SearchFilterSort](https://github.com/funovus/editor-wiki/wiki/GenericMessage#searchfiltersearchfiltersort)**

If a pair of targets have the same priority value due to Primary Sort Keys, this sort key is then used to determine which unit to target.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.player)**Player**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets owned by the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.ally)**Ally**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets owned by an ally of the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.enemy)**Enemy**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets owned by an enemy of the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.neutral)**Neutral**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that are neutral to the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.unit)**Unit**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that use the "Unit" category will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.missile)**Missile**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that use the "Missile" category will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.structure)**Structure**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that use the "Structure" category will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.air)**Air**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that use air unit collision will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.ground)**Ground**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that use ground unit collision will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.stealth)**Stealth**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets with a behavior that uses the stealth flag will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.invulerable)**Invulerable**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets with the invulnerable flag will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.alive)**Alive**
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](https://github.com/funovus/editor-wiki/wiki/GenericEnum#searchfilterflag)**

Targets that are currently alive will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.ValidatorExpressions.RangeInt)**ValidatorExpressions.RangeInt**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeInt.min)**Min**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeInt.max)**Max**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.ValidatorExpressions.RangeDouble)**ValidatorExpressions.RangeDouble**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeDouble.min)**Min**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeDouble.max)**Max**

[](manual-wiki-start)

[](manual-wiki-end)

