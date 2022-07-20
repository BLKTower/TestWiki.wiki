<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Effect\Sell](#dataeffectsell)
  * [Value Type](#value-type)
  * [Refund](#refund)
  * [Unit Cost Only](#unit-cost-only)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Effect.sell)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Effect](https://github.com/funovus/editor-wiki/wiki/Data-Effect)\Sell**
Destroys a unit and refunds the cost to the owner.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectSell.value_type)**Value Type**
[](dcei.engine.proto.ValueType)**EnumType: [ValueType](https://github.com/funovus/editor-wiki/wiki/GenericEnum#valuetype)**

Whether to refund a percentage of the target's cost or an explicit amount.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectSell.refund)**Refund**
The amount of gold to refund. If using percentage, 0.5 means 50%.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectSell.unit_cost_only)**Unit Cost Only**

[](manual-wiki-start)
If checked, ignores modifications to the unit's cost from abilities (such as from [Abilities/Add To Unit Cost](https://github.com/crunchystudio/editor-wiki/wiki/Data-Ability#add-to-unit-cost)).
[](manual-wiki-end)

