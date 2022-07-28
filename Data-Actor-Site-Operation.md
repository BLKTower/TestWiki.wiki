<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Data\Actor\Site Operation](#dataactorsite-operation)
  * [Offset](#offset)
  * [Rotate](#rotate)
  * [Absolute Height](#absolute-height)
  * [Hold Position](#hold-position)
  * [Absolute Offset](#absolute-offset)
  * [Absolute X](#absolute-x)
  * [Absolute Y](#absolute-y)
  * [Absolute Z](#absolute-z)
  * [Orbit](#orbit)

</div>
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Actor.site_operation)**[Data](Data)\\[Actor](Data-Actor)\Site Operation** {DataDataActorData-ActorSite-Operation}
Site operations are special actors that modify the position or rotation of other actors.

[](manual-wiki-start)
They can be used to do things like adding offsets to attached models or rotating a model to be upside down. Some site operations can also be used to apply motion over time to create basic "animations", such as making a unit spin or slowly float up and then down. 
Site operations can be applied via various [Site Operation](Data-Actor-Unit-Actor#host-site-operations) fields or through [Actor Events](Data-ActorEvent). Site operations stack cumulatively in the order in which they are applied.
**Note**: Unit actors (and site operations applied to them) are purely the visual representation and not game objects themselves. Applying site operations to offset or rotate a unit actor does not change the unit's position or facing.
[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.offset)**Offset**  {Offset}
Applies an offset to the actor's position.

[](manual-wiki-start)
The offset is relative to the [Orientation](#orientation). 
[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.x)**X**  {X}
Left/Right offset. Positive values are offset right, negative values are offset left.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.y)**Y**  {Y}
Up/Down offset. Positive values are up, negative values are down.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.z)**Z**  {Z}
Forward/Back offset. Positive values are forward, negative values are back.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.x_range)**X Range**  {X-Range}
If set, a random value between 0 and the X Range will be applied to the X offset when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)
Example: X is -1 and X Range is 2 will result in a random X offset between -1 and 1.
[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.y_range)**Y Range**  {Y-Range}
If set, a random value between 0 and the Y Range will be applied to the Y offset when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.z_range)**Z Range**  {Z-Range}
If set, a random value between 0 and the Z Range will be applied to the Z offset when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Offset.orientation)**Orientation**  {Orientation}
[](dcei.engine.proto.SiteOperation.OrientationType)**EnumType: [SiteOperation.OrientationType](GenericEnum#siteoperationorientationtype)**

Determines relative direction of the offset.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.rotate)**Rotate**  {Rotate}
Rotates an actor.

[](manual-wiki-start)
The X/Y/Z fields are used to apply static rotation (or a one-off rotation over time using actor [Events](Actor-Events)). The Dx/Dy/Dz field are used to apply a constant rotation over time (aka spin). The rotation is relative to the [Orientation](#orientation).
**Note**: [Event Orientation](#orientation) and [Move Orientation](#orientation) settings are special cases that behave slightly differently than other orientations.
[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.x)**X**  {X}
The rotation in degrees around the X axis (aka Pitch).

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.y)**Y**  {Y}
The rotation in degrees around the Y axis (aka Yaw).

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.z)**Z**  {Z}
The rotation in degrees around the Z axis (aka Roll).

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.dx)**Dx**  {Dx}
The rotation in degrees per second around the X axis.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.dy)**Dy**  {Dy}
The rotation in degrees per second around the Y axis.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.dz)**Dz**  {Dz}
The rotation in degrees per second around the Z axis.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Rotate.orientation)**Orientation**  {Orientation}
[](dcei.engine.proto.SiteOperation.OrientationType)**EnumType: [SiteOperation.OrientationType](GenericEnum#siteoperationorientationtype)**

Determines relative orientation of the rotation.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.absolute_height)**Absolute Height**  {Absolute-Height}
Set's the absolute height (or Y position) of the actor. Can be used to make aura VFX appear at ground height regardless of unit height (assuming no cliffs are used).

[](manual-wiki-start)
Functionally similar to [Absolute Y](Data-Actor-Site-Operation-Absolute-Y) Site Op.
[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteHeight.height)**Height**  {Height}
Sets the absolute height of the actor.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.hold_position)**Hold Position**  {Hold-Position}
Makes the actor no longer update position or rotation.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.absolute_offset)**Absolute Offset**  {Absolute-Offset}
Sets the absolute position of an actor using world orientation.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteOffset.x)**X**  {X}
Horizontal position on the world grid. A value of 0 is the map's left edge.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteOffset.y)**Y**  {Y}
Height position on the world grid. A value of 0 is the map's base height.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteOffset.z)**Z**  {Z}
Vertical position on the world grid. A value of 0 is the map's bottom edge.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteOffset.x_range)**X Range**  {X-Range}
If set, a random value between 0 and the X Range will be applied to the X position when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteOffset.y_range)**Y Range**  {Y-Range}
If set, a random value between 0 and the Y Range will be applied to the Y position when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteOffset.z_range)**Z Range**  {Z-Range}
If set, a random value between 0 and the Z Range will be applied to the Z position when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.absolute_x)**Absolute X**  {Absolute-X}
Locks the actor to a specific X value on the world grid.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteX.x)**X**  {X}
Horizontal position on the world grid. A value of 0 is the map's left edge.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteX.x_range)**X Range**  {X-Range}
If set, a random value between 0 and the X Range will be applied to the X position when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.absolute_y)**Absolute Y**  {Absolute-Y}
Locks the actor to a specific Y value on the world grid.

[](manual-wiki-start)
Functionally similar to the [Absolute Height](Data-Actor-Site-Operation-Absolute-Height) Site Op.
[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteY.y)**Y**  {Y}
Height position on the world grid. A value of 0 is the map's base height.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteY.y_range)**Y Range**  {Y-Range}
If set, a random value between 0 and the Y Range will be applied to the Y position when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.absolute_z)**Absolute Z**  {Absolute-Z}
Locks the actor to a specific Z value on the world grid.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteZ.z)**Z**  {Z}
Vertical position on the world grid. A value of 0 is the map's bottom edge.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.AbsoluteZ.z_range)**Z Range**  {Z-Range}
If set, a random value between 0 and the Z Range will be applied to the Z position when this site operation is applied. Only accepts positive values.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SiteOperation.orbit)**Orbit**  {Orbit}
Makes the actor orbit its host site.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Orbit.radius)**Radius**  {Radius}
Sets the offset radius that the actor will orbit round its host.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.SiteOperation.Orbit.speed)**Speed**  {Speed}
Sets the speed of the orbit in degrees per second.

[](manual-wiki-start)

[](manual-wiki-end)

