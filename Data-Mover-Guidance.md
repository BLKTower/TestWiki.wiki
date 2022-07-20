<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Mover\Guidance](#datamoverguidance)
  * [Acceleration](#acceleration)
  * [Acceleration Expressions](#acceleration-expressions)
  * [Acceleration Range](#acceleration-range)
  * [Speed](#speed)
  * [Speed Expressions](#speed-expressions)
  * [Speed Range](#speed-range)
  * [Min Speed](#min-speed)
  * [Max Speed](#max-speed)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Mover.guidance)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Mover](https://github.com/funovus/editor-wiki/wiki/Data-Mover)\Guidance**
Moves the missile unit linearly towards the target with tracking (like a guided missile).

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.acceleration)**Acceleration**
This value is added to the missile unit's speed each second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.acceleration_expressions)**Acceleration Expressions**
If set, the evaluated expression will be added to the acceleration when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.acceleration_range)**Acceleration Range**
A random value between 0 and this value is added to the missile unit's acceleration.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.speed)**Speed**
The missile unit's initial speed, in terrain grid-units-per-second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.speed_expressions)**Speed Expressions**
If set, the evaluated expression will be added to the speed when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.speed_range)**Speed Range**
A random value between 0 and this value is added to the missile unit's speed.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.min_speed)**Min Speed**
The minimum speed the missile unit can move.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.max_speed)**Max Speed**
The maximum speed the missile unit can move. Note that this needs to be above 0 for the missile unit to go anywhere.

[](manual-wiki-start)

[](manual-wiki-end)

