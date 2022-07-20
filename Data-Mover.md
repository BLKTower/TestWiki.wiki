<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Mover](#datamover)
  * [Mover Type](#mover-type)
  * [Upright](#upright)
  * [No Rotation](#no-rotation)
  * [Stay On Nav Mesh](#stay-on-nav-mesh)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Mover)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\Mover**

[](manual-wiki-start)
Movers are a specialized data type that describe the movement pattern of units or missiles launched with the [Launch Missile](https://github.com/crunchystudio/editor-wiki/wiki/Data-Effect-Launch-Missile) effect.
[](manual-wiki-end)

## [](dcei.engine.proto.Mover.oneof_motion_type)**Mover Type**
* [](dcei.engine.proto.Mover.guidance)**[Guidance](https://github.com/funovus/editor-wiki/wiki/Data-Mover-Guidance)**
* [](dcei.engine.proto.Mover.ballistic)**[Ballistic](https://github.com/funovus/editor-wiki/wiki/Data-Mover-Ballistic)**
* [](dcei.engine.proto.Mover.sine_wave)**[Sine Wave](https://github.com/funovus/editor-wiki/wiki/Data-Mover-Sine-Wave)**
* [](dcei.engine.proto.Mover.orbiting)**[Orbiting](https://github.com/funovus/editor-wiki/wiki/Data-Mover-Orbiting)**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.Mover.upright)**Upright**
When enabled, forces the missile unit to maintain its original up vector (rather than following the arc of movement).

[](manual-wiki-start)
Typically used for ballistic knockback movers to make the knockback motion look more natural.
[](manual-wiki-end)

## [](dcei.engine.proto.Mover.no_rotation)**No Rotation**
When enabled, forces the missile unit to maintain its original facing (rather than rotating towards the target position).

[](manual-wiki-start)
Typically used for ballistic knockback movers to make the knockback motion look more natural.
[](manual-wiki-end)

## [](dcei.engine.proto.Mover.stay_on_nav_mesh)**Stay On Nav Mesh**
When enabled, attempts to keep the missile unit's target position inside the nav mesh. Useful for making knockback effects that respect nav mesh.

[](manual-wiki-start)

[](manual-wiki-end)

