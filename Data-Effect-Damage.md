<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Effect\Damage](#dataeffectdamage)
  * [Which Unit](#which-unit)
  * [Damage Amount](#damage-amount)
  * [Expressions](#expressions)
  * [Expressions After Behavior Modifiers](#expressions-after-behavior-modifiers)
  * [Expressions After Damage Response](#expressions-after-damage-response)
  * [Card Name](#card-name)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Effect.damage)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Effect](https://github.com/funovus/editor-wiki/wiki/Data-Effect)\Damage**
Applies damage to a unit.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectDamage.which_unit)**Which Unit**
Which unit to apply damage to.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectDamage.damage_amount)**Damage Amount**
The amount of damage to deal.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectDamage.expressions)**Expressions**
The result of each expression listed here will be evaluated and added to the damage amount. The total damage amount will then be passed through any behavior modifiers or damage responses.

[](manual-wiki-start)
See: [Data/Expression](https://github.com/crunchystudio/editor-wiki/wiki/Data-Expression).
Note that the expression's [Value/DamageAmount](https://github.com/crunchystudio/editor-wiki/wiki/Data-Expression#damage-amount) refers to the Damage Amount of this effect.
[](manual-wiki-end)

## [](dcei.engine.proto.EffectDamage.expressions_after_behavior_modifiers)**Expressions After Behavior Modifiers**
The damage value after behavior modifiers are applied will be used when evaulating this expression and the combined value will be used to further apply damage responses.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectDamage.expressions_after_damage_response)**Expressions After Damage Response**
The damage value after damage responses are applied will be used when evaluating this expression and the result will be added to the damage value.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectDamage.card_name)**Card Name**
Name of the card this damage effect is associated with. Used for reporting in-game stats.

[](manual-wiki-start)

[](manual-wiki-end)

