<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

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

</div>
</details></td></tr></tbody></table>

***

# [](Generic_Message)**[Data](Data)\Generic Message** {DataDataGeneric-Message}

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.ActorResource)**ActorResource**  {ActorResource}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ActorResource.type)**Type**  {Type}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ActorResource.name)**Name**  {Name}

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.UnitActor.SelectionScale)**UnitActor.SelectionScale**  {UnitActorSelectionScale}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitActor.SelectionScale.x)**X**  {X}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitActor.SelectionScale.y)**Y**  {Y}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitActor.SelectionScale.z)**Z**  {Z}

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.InitialScale)**InitialScale**  {InitialScale}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InitialScale.x)**X**  {X}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InitialScale.y)**Y**  {Y}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InitialScale.z)**Z**  {Z}

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SpriteOptions)**SpriteOptions**  {SpriteOptions}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.disable_camera_facing)**Disable Camera Facing**  {Disable-Camera-Facing}
Set actor with sprite asset not billboard facing camera, default sprite will keep facing camera

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.center_sprite_anchor)**Center Sprite Anchor**  {Center-Sprite-Anchor}
Set actor with sprite asset anchor to center, default will be bottom of the sprite

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.flip_x)**Flip X**  {Flip-X}
If checked, flips the sprite horizontally.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.flip_y)**Flip Y**  {Flip-Y}
If checked, flips the sprite vertically.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SpriteOptions.rendering_priority)**Rendering Priority**  {Rendering-Priority}
Sets the sprite's rendering priority. Values greater than 50 will render above 3D models.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.UnitBattleData)**UnitBattleData**  {UnitBattleData}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.enemy_search_range)**Enemy Search Range**  {Enemy-Search-Range}
The unit will search for enemies to attack within this radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.engage_radius)**Engage Radius**  {Engage-Radius}
The unit will search for enemies to engage within this radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.reset_radius)**Reset Radius**  {Reset-Radius}
The unit will leash if it leaves this radius.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.chase_in_defense_area_only)**Chase In Defense Area Only**  {Chase-In-Defense-Area-Only}
Used for generic controllable unit. If target is outside of the range, the unit will stop chasing and go back

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.UnitBattleData.force_rescan_period)**Force Rescan Period**  {Force-Rescan-Period}
Time in seconds for weapons to be forced to rescan targets.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectOffset)**EffectOffset**  {EffectOffset}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectOffset.forward)**Forward**  {Forward}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectOffset.right)**Right**  {Right}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectOffset.up)**Up**  {Up}

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SearchFilter.SearchFilterSort)**SearchFilter.SearchFilterSort**  {SearchFilterSearchFilterSort}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.SearchFilterSort.key)**Key**  {Key}
[](dcei.engine.proto.SearchFilter.FilterSortMethod)**EnumType: [SearchFilter.FilterSortMethod](GenericEnum#searchfilterfiltersortmethod)**

The method used to sort potential targets.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.SearchFilterSort.order)**Order**  {Order}
[](dcei.engine.proto.SearchFilter.FilterSortOrder)**EnumType: [SearchFilter.FilterSortOrder](GenericEnum#searchfilterfiltersortorder)**

The order in which potential targets are sorted for priority.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.MorphParameters)**MorphParameters**  {MorphParameters}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.MorphParameters.reset_health_percentage)**Reset Health Percentage**  {Reset-Health-Percentage}
If unchecked, new unit will retain the same health percentage as before the morph.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.MorphParameters.reset_mana_percentage)**Reset Mana Percentage**  {Reset-Mana-Percentage}
If unchecked, new unit will retain the same mana percentage as before the morph.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.AreaSearchType)**AreaSearchType**  {AreaSearchType}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.AreaSearchType.oneof_area_search_type)**Area Search Type**  {Area-Search-Type}
[](dcei.engine.proto.AreaSearchType.oneof_area_search_type)**SelectableType: [AreaSearchType.Area Search Type](SelectableType#areasearchtypearea-search-type)**


[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SearchFilter)**SearchFilter**  {SearchFilter}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.primary_sort_keys)**Primary Sort Keys**  {Primary-Sort-Keys}
[](dcei.engine.proto.SearchFilter.SearchFilterSort)**MessageType: [SearchFilterSort](GenericMessage#searchfiltersearchfiltersort)**

Potential targets are sorted based on these parameters.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.secondary_sort_keys)**Secondary Sort Keys**  {Secondary-Sort-Keys}
[](dcei.engine.proto.SearchFilter.SearchFilterSort)**MessageType: [SearchFilterSort](GenericMessage#searchfiltersearchfiltersort)**

If a pair of targets have the same priority value due to Primary Sort Keys, this sort key is then used to determine which unit to target.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.player)**Player**  {Player}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets owned by the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.ally)**Ally**  {Ally}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets owned by an ally of the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.enemy)**Enemy**  {Enemy}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets owned by an enemy of the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.neutral)**Neutral**  {Neutral}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that are neutral to the player that created the search will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.unit)**Unit**  {Unit}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that use the "Unit" category will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.missile)**Missile**  {Missile}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that use the "Missile" category will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.structure)**Structure**  {Structure}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that use the "Structure" category will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.air)**Air**  {Air}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that use air unit collision will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.ground)**Ground**  {Ground}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that use ground unit collision will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.stealth)**Stealth**  {Stealth}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets with a behavior that uses the stealth flag will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.invulerable)**Invulerable**  {Invulerable}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets with the invulnerable flag will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SearchFilter.alive)**Alive**  {Alive}
[](dcei.engine.proto.SearchFilter.Flag)**EnumType: [SearchFilter.Flag](GenericEnum#searchfilterflag)**

Targets that are currently alive will match the filter.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.ValidatorExpressions.RangeInt)**ValidatorExpressions.RangeInt**  {ValidatorExpressionsRangeInt}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeInt.min)**Min**  {Min}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeInt.max)**Max**  {Max}

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.ValidatorExpressions.RangeDouble)**ValidatorExpressions.RangeDouble**  {ValidatorExpressionsRangeDouble}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeDouble.min)**Min**  {Min}

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.ValidatorExpressions.RangeDouble.max)**Max**  {Max}

[](manual-wiki-start)

[](manual-wiki-end)

