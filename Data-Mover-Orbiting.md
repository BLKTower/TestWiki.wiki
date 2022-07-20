<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Mover\Orbiting](#datamoverorbiting)
  * [Orbit Speed Type](#orbit-speed-type)
  * [Bind To Owner](#bind-to-owner)
  * [Life Period](#life-period)
  * [Axis](#axis)
  * [Radius](#radius)
  * [Radius Expressions](#radius-expressions)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Mover.orbiting)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Mover](https://github.com/funovus/editor-wiki/wiki/Data-Mover)\Orbiting**
Moves the missile in an orbit around the target.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.OrbitingMover.orbit_speed_type)**Orbit Speed Type**
[](dcei.engine.proto.OrbitingMover.orbit_speed_type)**SelectableType: [OrbitingMover.Orbit Speed Type](https://github.com/funovus/editor-wiki/wiki/SelectableType#orbitingmoverorbit-speed-type)**

Determines whether the orbit speed is controlled by a flat speed or degrees per second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.OrbitingMover.bind_to_owner)**Bind To Owner**
When checked, the mover will be destroyed if the caster dies.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.OrbitingMover.life_period)**Life Period**
When set, the missile unit will die after this duration.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.OrbitingMover.axis)**Axis**
[](dcei.engine.proto.EffectOffset)**MessageType: [EffectOffset](https://github.com/funovus/editor-wiki/wiki/GenericMessage#effectoffset)**

Sets the axis of rotation for the orbit. The default axis is 0, 0, 1 for a clockwise rotation. An axis of 0, 0, -1 will create a counter-clockwise rotation.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.OrbitingMover.radius)**Radius**
The radius of the orbit.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.OrbitingMover.radius_expressions)**Radius Expressions**
If set, the evaluated expression will be added to the radius when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

