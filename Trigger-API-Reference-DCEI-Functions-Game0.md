<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Game](#trigger-api-referencedcei-functionsgame)
  * [void SetUpdateFrequency(float value)](#void-setupdatefrequencyfloat-value)
  * [void ClearUpdateFrequency()](#void-clearupdatefrequency)
  * [float GetUpdateFrequency()](#float-getupdatefrequency)
  * [void SetSpeedFactor(float value)](#void-setspeedfactorfloat-value)
  * [float GetSpeedFactor()](#float-getspeedfactor)
  * [void SetVictory()](#void-setvictory)
  * [void SetDefeat()](#void-setdefeat)
  * [void SetVictoryForPlayer(int player, string result)](#void-setvictoryforplayerint-player-string-result)
  * [void SetDefeatForPlayer(int player, string result)](#void-setdefeatforplayerint-player-string-result)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Game {Trigger-API-ReferenceDCEI-FunctionsGame}

[](overview-start)

[](overview-end)

## void SetUpdateFrequency(float value) {void-SetUpdateFrequencyfloat-value}
```cs
void SetUpdateFrequency(float value)
```
#### Description
[](description-start)
Changes how frequently a simulation update is called. The default of 1 means 16 FPS. Regardless what frequency is used, each simulation update will advance game time by 0.0625 unless [SetSpeedFactor()](Trigger-API-Reference-DCEI-Functions-Game0#setspeedfactor) is also used.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `value` the frequency with which simulation updates are called. Supported values are [1/4, 1/2, 1, 2].
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetUpdateFrequency(2)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetSpeedFactor(float value)](Trigger-API-Reference-DCEI-Functions-Game0#setspeedfactor)
[](extra-section-end)

## void ClearUpdateFrequency() {void-ClearUpdateFrequency}
```cs
void ClearUpdateFrequency()
```
#### Description
[](description-start)
Resets update frequency to the default frequency of 1, meaning 16 FPS.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ClearUpdateFrequency()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetUpdateFrequency() {float-GetUpdateFrequency}
```cs
float GetUpdateFrequency()
```
#### Description
[](description-start)
Returns the update frequency.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetUpdateFrequency())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetSpeedFactor(float value) {void-SetSpeedFactorfloat-value}
```cs
void SetSpeedFactor(float value)
```
#### Description
[](description-start)
Sets the speed factor for the simulation. The speed factor applies a multiplier to delta time in simulation updates, affecting how much time is processed in each simulation update. This will affect simulation results so it's recommended to only use it for slow motion effects with values like 1/64, 1/128, etc. Simulation update rate is now defaulted to 16 FPS with exactly 0.0625 delta time between updates.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `value` the multiplier for how much time is processed on each game update.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetSpeedFactor(0.5)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetUpdateFrequency(float value)](Trigger-API-Reference-DCEI-Functions-Game0#setupdatefrequency)
[](extra-section-end)

## float GetSpeedFactor() {float-GetSpeedFactor}
```cs
float GetSpeedFactor()
```
#### Description
[](description-start)
Returns the speed factor.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetSpeedFactor())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetVictory() {void-SetVictory}
```cs
void SetVictory()
```
#### Description
[](description-start)
Ends the game in a victory.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetVictory()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetDefeat() {void-SetDefeat}
```cs
void SetDefeat()
```
#### Description
[](description-start)
Ends the game in a defeat.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetDefeat()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetVictoryForPlayer(int player, string result) {void-SetVictoryForPlayerint-player-string-result}
```cs
void SetVictoryForPlayer(int player, string result)
```
#### Description
[](description-start)
End the game in a victory for given player, with the given result.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` integer corresponding to the player.
- *string* `result` the result.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetVictoryForPlayer(1, "Win")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetDefeatForPlayer(int player, string result) {void-SetDefeatForPlayerint-player-string-result}
```cs
void SetDefeatForPlayer(int player, string result)
```
#### Description
[](description-start)
End the game in a defeat for given player, with the given result.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` integer corresponding to the player.
- *string* `result` the result.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetVictoryForPlayer(1, "Lose")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

