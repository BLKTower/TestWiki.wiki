<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Data\Mover\Ballistic](#datamoverballistic)
  * [Flight Time](#flight-time)
  * [Flight Time Expressions](#flight-time-expressions)
  * [Flight Time Range](#flight-time-range)
  * [Speed](#speed)
  * [Speed Expressions](#speed-expressions)
  * [Speed Range](#speed-range)
  * [Gravity](#gravity)

</div>
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Mover.ballistic)**[Data](Data)\\[Mover](Data-Mover)\Ballistic** {DataDataMoverData-MoverBallistic}
Moves the missile unit in a parabolic arc (like a thrown grenade).

[](manual-wiki-start)
Note that the ballistic mover can use **flight time** or **speed** but not both.
[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.flight_time)**Flight Time**  {Flight-Time}
When set, the missile unit's speed will be adjusted so that it takes this time to reach its target, regardless of the distance. When using flight time, speed should be set to 0.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.flight_time_expressions)**Flight Time Expressions**  {Flight-Time-Expressions}
If set, the evaluated expression will be added to the flight time when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.flight_time_range)**Flight Time Range**  {Flight-Time-Range}
A random value between 0 and this value is added to the missile unit's flight time.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.speed)**Speed**  {Speed}
Speed of the mover. When using speed, flight time should be set to 0. Speed is measured in terrain grid-units-per-second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.speed_expressions)**Speed Expressions**  {Speed-Expressions}
If set, the evaluated expression will be added to the speed when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.speed_range)**Speed Range**  {Speed-Range}
A random value between 0 and this value is added to the missile unit's speed.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.BallisticMover.gravity)**Gravity**  {Gravity}
Used to determine the height of the arc. Higher values mean a higher arc.

[](manual-wiki-start)

[](manual-wiki-end)

