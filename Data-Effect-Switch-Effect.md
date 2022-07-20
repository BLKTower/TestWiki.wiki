<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Effect\Switch Effect](#dataeffectswitch-effect)
  * [Target Type](#target-type)
  * [Cases](#cases)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Effect.switch_effect)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Effect](https://github.com/funovus/editor-wiki/wiki/Data-Effect)\Switch Effect**
Run different effects based on validators/conditions.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectSwitch.target_type)**Target Type**
Used to determine the ability target type if this effect is the first effect of an ability.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.EffectSwitch.cases)**Cases**
For each case (from top to bottom), check the Validator and execute the effect if the Validator succeeds. By default the switch ends when the first Validator passes.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectSwitch.EffectCase.effect)**Effect**
The effect to run if the validator passes.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.EffectSwitch.EffectCase.validator)**Validator**

[](manual-wiki-start)
The [validator](https://github.com/crunchystudio/editor-wiki/wiki/Data-Validator) to check.
[](manual-wiki-end)

### [](dcei.engine.proto.EffectSwitch.EffectCase.fall_through)**Fall Through**
If checked, the next case will be evaluated even if this case passes.

[](manual-wiki-start)

[](manual-wiki-end)

