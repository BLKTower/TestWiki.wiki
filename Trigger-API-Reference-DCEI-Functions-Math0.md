<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Math](#trigger-api-referencedcei-functionsmath)
  * [float Random(float min, float max)](#float-randomfloat-min-float-max)
  * [object CreateRandomGenerator(int seed)](#object-createrandomgeneratorint-seed)
  * [int NextRandomInteger(object generator, int max)](#int-nextrandomintegerobject-generator-int-max)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Math

[](overview-start)

[](overview-end)

## float Random(float min, float max)
```cs
float Random(float min, float max)
```
#### Description
[](description-start)
Returns a float between the min and max values. Use `math.random(min, max)` for integer values.
[](description-end)

#### Parameters
[](parameters-start)
- <i>float</i> `min` the minimum value for the new random float.
- <i>float</i> `max` the maximum value for the new random float.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local random_float = DCEI.Random(1, 10)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object CreateRandomGenerator(int seed)
```cs
object CreateRandomGenerator(int seed)
```
#### Description
[](description-start)
Returns a new random generator given a seed.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `seed` the new random seed.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local random_gen = DCEI.NewRandomGenerator(12345)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int NextRandomInteger(object generator, int max)
```cs
int NextRandomInteger(object generator, int max)
```
#### Description
[](description-start)
Returns the next random integer between 1 and the given `max` value, given a random generator.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `generator` a random generator created by [NewRandomGenerator()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Math0#newrandomgenerator).
- *int* `max` the bounds on the value that can be generated. This number can be negative.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local random_gen = DCEI.NewRandomGenerator(12345)
local next_random = DCEI.NextRandomInteger(random_gen, 500)
DCEI.LogMessage(next_random)
next_random = DCEI.NextRandomInteger(random_gen, -500)
DCEI.LogMessage(next_random)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

