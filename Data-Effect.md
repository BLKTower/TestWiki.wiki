<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Data\Effect](#dataeffect)
  * [Effect Type](#effect-type)
  * [Wild Sky Effect Type](#wild-sky-effect-type)
  * [Template](#template)
  * [Parent](#parent)
  * [Debug Log Context](#debug-log-context)

</div>
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Effect)**[Data](Data)\Effect** {DataDataEffect}

[](manual-wiki-start)
Effects are the building blocks of abilities and weapons and can be used to launch missiles, perform searches, deal damage, and the like. Effects can be chained together to create complex ability sequences.
For example to create a fireball abilities that explodes and deals damage in an area, you can create an effect tree such as **Launch Missile** > **Area Search** > **Damage**. The effects can be configured so that the **Launch Missile** effect creates an **Area Search** on impact, which runs a **Damage** effect on enemy units within a small radius.
# Effect Locations
Some effects have a [Location](Data-Effect-Persistent#location) field which determines where the effect is created. For effects that can only occur on a unit (such as Damage or Apply Behavior) this field may be called [Which Unit]((Data-Effect-Damage#which-unit)) or [Target]((Data-Effect-Apply-Behavior#target)). Regardless of whether the target type is a unit or location, where the effect is created follows the same general semantics.
### Unit
If the target type is unit and the specified unit isn't found, then the effect won't be executed.
* **Target Unit**: the target unit of the previous effect, weapon, ability, or behavior.
* **Source Unit**: the last unit involved in the effect tree (a previous target, spawned unit, or missile).
* **Caster Unit**: the first unit involved in the effect tree (typically the unit that used the weapon or ability).
### Location
If the target type is location but the target happens to be a unit, then the location of the unit will be used instead.
* **Target Location**: the target location of the previous effect, weapon, ability, or behavior.
* **Source Location**: the location of the previous effect in the effect tree.
* **Caster Location**: the location of first unit involved in the effect tree.
### Unit or Location
If the target type is unit or location, it will look for a unit first before falling back to a location.
* **Target Unit or Location**: the target unit/location of the previous effect, weapon, ability, or behavior.
* **Source Unit or Location**: the last unit/effect location in the effect tree.
* **Caster Unit or Location**: the first unit/location involved in the effect tree.
[](manual-wiki-end)

## [](dcei.engine.proto.Effect.oneof_effect_type)**Effect Type** {Effect-Type}
* [](dcei.engine.proto.Effect.launch_missile)**[Launch Missile](Data-Effect-Launch-Missile)**
* [](dcei.engine.proto.Effect.damage)**[Damage](Data-Effect-Damage)**
* [](dcei.engine.proto.Effect.area_search)**[Area Search](Data-Effect-Area-Search)**
* [](dcei.engine.proto.Effect.persistent)**[Persistent](Data-Effect-Persistent)**
* [](dcei.engine.proto.Effect.kill)**[Kill](Data-Effect-Kill)**
* [](dcei.engine.proto.Effect.spawn)**[Spawn](Data-Effect-Spawn)**
* [](dcei.engine.proto.Effect.morph)**[Morph](Data-Effect-Morph)**
* [](dcei.engine.proto.Effect.apply_behavior)**[Apply Behavior](Data-Effect-Apply-Behavior)**
* [](dcei.engine.proto.Effect.remove_behavior)**[Remove Behavior](Data-Effect-Remove-Behavior)**
* [](dcei.engine.proto.Effect.apply_tag)**[Apply Tag](Data-Effect-Apply-Tag)**
* [](dcei.engine.proto.Effect.remove_tag)**[Remove Tag](Data-Effect-Remove-Tag)**
* [](dcei.engine.proto.Effect.switch_effect)**[Switch Effect](Data-Effect-Switch-Effect)**
* [](dcei.engine.proto.Effect.set_waypoints)**[Set Waypoints](Data-Effect-Set-Waypoints)**
* [](dcei.engine.proto.Effect.disengage)**[Disengage](Data-Effect-Disengage)**
* [](dcei.engine.proto.Effect.sell)**[Sell](Data-Effect-Sell)**
* [](dcei.engine.proto.Effect.heal)**[Heal](Data-Effect-Heal)**
* [](dcei.engine.proto.Effect.add_gold)**[Add Gold](Data-Effect-Add-Gold)**
* [](dcei.engine.proto.Effect.teleport)**[Teleport](Data-Effect-Teleport)**
* [](dcei.engine.proto.Effect.teleport_along_waypoint)**[Teleport Along Waypoint](Data-Effect-Teleport-Along-Waypoint)**
* [](dcei.engine.proto.Effect.set)**[Set](Data-Effect-Set)**
* [](dcei.engine.proto.Effect.enumerate_unit_list)**[Enumerate Unit List](Data-Effect-Enumerate-Unit-List)**
* [](dcei.engine.proto.Effect.set_bounty_)**[Set Bounty ](Data-Effect-Set-Bounty-)**
* [](dcei.engine.proto.Effect.remove)**[Remove](Data-Effect-Remove)**
* [](dcei.engine.proto.Effect.stop)**[Stop](Data-Effect-Stop)**
* [](dcei.engine.proto.Effect.modify_unit)**[Modify Unit](Data-Effect-Modify-Unit)**
* [](dcei.engine.proto.Effect.issue_ability)**[Issue Ability](Data-Effect-Issue-Ability)**
* [](dcei.engine.proto.Effect.consume_mana)**[Consume Mana](Data-Effect-Consume-Mana)**
* [](dcei.engine.proto.Effect.issue_command)**[Issue Command](Data-Effect-Issue-Command)**
* [](dcei.engine.proto.Effect.force)**[Force](Data-Effect-Force)**
* [](dcei.engine.proto.Effect.attach_unit)**[Attach Unit](Data-Effect-Attach-Unit)**
* [](dcei.engine.proto.Effect.detach_unit)**[Detach Unit](Data-Effect-Detach-Unit)**
* [](dcei.engine.proto.Effect.modify_upgrade_level)**[Modify Upgrade Level](Data-Effect-Modify-Upgrade-Level)**
## [](wildSkyEffectType)**Wild Sky Effect Type** {Wild-Sky-Effect-Type}
* [](dcei.engine.proto.Effect.spawn_troop)**[Spawn Troop](Data-Effect-Spawn-Troop)**
* [](dcei.engine.proto.Effect.morph_troop)**[Morph Troop](Data-Effect-Morph-Troop)**
* [](dcei.engine.proto.Effect.set_rally_point)**[Set Rally Point](Data-Effect-Set-Rally-Point)**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Effect.template)**Template**  {Template}
[](GenericField.template)**FieldType: [Template](GenericField#template)**


[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Effect.parent)**Parent**  {Parent}
[](GenericField.parent)**FieldType: [Parent](GenericField#parent)**


[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Effect.debug_log_context)**Debug Log Context**  {Debug-Log-Context}
When checked, prints the effect's caster/source/target info to the log.

[](manual-wiki-start)

[](manual-wiki-end)

