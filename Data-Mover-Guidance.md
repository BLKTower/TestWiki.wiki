<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Data\Mover\Guidance](#datamoverguidance)
  * [Acceleration](#acceleration)
  * [Acceleration Expressions](#acceleration-expressions)
  * [Acceleration Range](#acceleration-range)
  * [Speed](#speed)
  * [Speed Expressions](#speed-expressions)
  * [Speed Range](#speed-range)
  * [Min Speed](#min-speed)
  * [Max Speed](#max-speed)

</div>
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Mover.guidance)**[Data](Data)\\[Mover](Data-Mover)\Guidance** {DataDataMoverData-MoverGuidance}
Moves the missile unit linearly towards the target with tracking (like a guided missile).

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.acceleration)**Acceleration**  {Acceleration}
This value is added to the missile unit's speed each second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.acceleration_expressions)**Acceleration Expressions**  {Acceleration-Expressions}
If set, the evaluated expression will be added to the acceleration when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.acceleration_range)**Acceleration Range**  {Acceleration-Range}
A random value between 0 and this value is added to the missile unit's acceleration.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.speed)**Speed**  {Speed}
The missile unit's initial speed, in terrain grid-units-per-second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.speed_expressions)**Speed Expressions**  {Speed-Expressions}
If set, the evaluated expression will be added to the speed when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.speed_range)**Speed Range**  {Speed-Range}
A random value between 0 and this value is added to the missile unit's speed.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.min_speed)**Min Speed**  {Min-Speed}
The minimum speed the missile unit can move.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.GuidanceMover.max_speed)**Max Speed**  {Max-Speed}
The maximum speed the missile unit can move. Note that this needs to be above 0 for the missile unit to go anywhere.

[](manual-wiki-start)

[](manual-wiki-end)

