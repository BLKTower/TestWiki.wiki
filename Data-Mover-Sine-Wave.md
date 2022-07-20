<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Mover\Sine Wave](#datamoversine-wave)
  * [Amplitude](#amplitude)
  * [Peak Count](#peak-count)
  * [Speed](#speed)
  * [Speed Expressions](#speed-expressions)
</details></td></tr></tbody></table>

***

# [](dcei.engine.proto.Mover.sine_wave)**[Data](https://github.com/funovus/editor-wiki/wiki/Data)\\[Mover](https://github.com/funovus/editor-wiki/wiki/Data-Mover)\Sine Wave**
Moves the missile in a wave pattern towards the target with tracking.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SineWaveMover.amplitude)**Amplitude**
The width of the wave. Positive values mean the wave will start from the left while negative values mean the wave will start from the right. If set to 0, there will be no wave motion.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SineWaveMover.peak_count)**Peak Count**
The number of peaks the wave will make between its origin and target. If set to 0, one peak will be used.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SineWaveMover.speed)**Speed**
The missile unit's speed, in terrain grid-units-per-second.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.SineWaveMover.speed_expressions)**Speed Expressions**
If set, the evaluated expression will be added to the speed when the missile unit is launched.

[](manual-wiki-start)

[](manual-wiki-end)

