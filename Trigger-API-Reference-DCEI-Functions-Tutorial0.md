<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Tutorial](#trigger-api-referencedcei-functionstutorial)
  * [void ShowPositionHelper(float x, float z)](#void-showpositionhelperfloat-x-float-z)
  * [void HidePositionHelper()](#void-hidepositionhelper)
  * [void BlockGameWorld()](#void-blockgameworld)
  * [void WhitelistUnit(unit u)](#void-whitelistunitunit-u)
  * [void WhitelistPosition(float x, float z, float radius)](#void-whitelistpositionfloat-x-float-z-float-radius)
  * [void WhitelistUi(Transform ui)](#void-whitelistuitransform-ui)
  * [void UnblockGameWorld()](#void-unblockgameworld)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Tutorial {Trigger-API-ReferenceDCEI-FunctionsTutorial}

[](overview-start)

[](overview-end)

## void ShowPositionHelper(float x, float z) {void-ShowPositionHelperfloat-x-float-z}
```cs
void ShowPositionHelper(float x, float z)
```
#### Description
[](description-start)
Shows the position helper hand at the specified coordinates. This will replace previous position helpers.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X coordinate.
- *float* `z` the Z coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowPositionHelper(16, 16)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HidePositionHelper() {void-HidePositionHelper}
```cs
void HidePositionHelper()
```
#### Description
[](description-start)
Hides the position helper.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HidePositionHelper()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void BlockGameWorld() {void-BlockGameWorld}
```cs
void BlockGameWorld()
```
#### Description
[](description-start)
Blocks the player from interacting with the game world. Removes any active whitelist(s). An exception to this is joystick input.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.BlockGameWorld()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void WhitelistUnit(unit u) {void-WhitelistUnitunit-u}
```cs
void WhitelistUnit(unit u)
```
#### Description
[](description-start)
Whitelists a unit for player selection while normal input is blocked with `DCEI.BlockGameWorld()`. In isolation, this will allow a player to select a unit but not issue movement or other commands to it.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `u` the unit to whitelist.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.WhitelistUnit(unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void WhitelistPosition(float x, float z, float radius) {void-WhitelistPositionfloat-x-float-z-float-radius}
```cs
void WhitelistPosition(float x, float z, float radius)
```
#### Description
[](description-start)
Whitelists a map position for player interaction while normal input is blocked with `DCEI.BlockGameWorld()`.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X coordinate.
- *float* `z` the Z coordinate.
- *float* `radius` the radius of the area whitelisted for player interaction.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.WhitelistPosition(20, 16, 2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void WhitelistUi(Transform ui) {void-WhitelistUiTransform-ui}
```cs
void WhitelistUi(Transform ui)
```
#### Description
[](description-start)
Whitelists the given UI element while normal input is blocked with `DCEI.BlockGameWorld()`
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI element to whitelist.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.WhitelistUi(button)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void UnblockGameWorld() {void-UnblockGameWorld}
```cs
void UnblockGameWorld()
```
#### Description
[](description-start)
Unblocks the game world, allowing user interaction again.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.UnblockGameWorld()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

