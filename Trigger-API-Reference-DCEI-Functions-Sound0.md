<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Sound](#trigger-api-referencedcei-functionssound)
  * [bool IsMusicEnabled()](#bool-ismusicenabled)
  * [bool IsSoundEnabled()](#bool-issoundenabled)
  * [void PlayMusic(string name, bool smoothTransition)](#void-playmusicstring-name-bool-smoothtransition)
  * [void SetMusicVolume(float volume)](#void-setmusicvolumefloat-volume)
  * [void PauseMusic()](#void-pausemusic)
  * [void ResumeMusic()](#void-resumemusic)
  * [void PlaySound(string nameOrPath, float volume)](#void-playsoundstring-nameorpath-float-volume)
  * [void PlaySoundForPlayer(string nameOrPath, int playerId, float volume)](#void-playsoundforplayerstring-nameorpath-int-playerid-float-volume)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Sound {Trigger-API-ReferenceDCEI-FunctionsSound}

[](overview-start)

[](overview-end)

## bool IsMusicEnabled() {bool-IsMusicEnabled}
```cs
bool IsMusicEnabled()
```
#### Description
[](description-start)
Returns if the music is enabled or not.
[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool IsSoundEnabled() {bool-IsSoundEnabled}
```cs
bool IsSoundEnabled()
```
#### Description
[](description-start)
Returns if the sound is enabled.
[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void PlayMusic(string name, bool smoothTransition) {void-PlayMusicstring-name-bool-smoothTransition}
```cs
void PlayMusic(string name, bool smoothTransition)
```
#### Description
[](description-start)
Plays the specified song on repeat. This will replace the default music played. Music must be declared in [Music Settings](Data-Setting#music-settings).
[](description-end)

#### Parameters
[](parameters-start)
- <i>string</i> `name` the name of the music asset to play. Accepted music names:

  ```
  Battle1
  Battle2
  Battle3
  Hometown1
  Boss1
  ```
 - <i>bool</i> `smoothTransition` if we want a smooth transition from current music to this one
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.PlayMusic("Boss1", true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMusicVolume(float volume) {void-SetMusicVolumefloat-volume}
```cs
void SetMusicVolume(float volume)
```
#### Description
[](description-start)
Sets the music volume.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `volume` the new music volume.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetMusicVolume(0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void PauseMusic() {void-PauseMusic}
```cs
void PauseMusic()
```
#### Description
[](description-start)
Pauses the music currently playing. Cannot be used on the game's first frame as the music hasn't initialized yet.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
function OnClickRMB()
    DCEI.PauseMusic()
end

DCEI.TriggerAddMouseDownEvent(1, OnClickRMB)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ResumeMusic() {void-ResumeMusic}
```cs
void ResumeMusic()
```
#### Description
[](description-start)
Resumes paused music. If music is currently not paused, restarts the music currently playing.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
function OnClickLMB()
    DCEI.ResumeMusic()
end

DCEI.TriggerAddMouseDownEvent(0, OnClickLMB)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void PlaySound(string nameOrPath, float volume) {void-PlaySoundstring-nameOrPath-float-volume}
```cs
void PlaySound(string nameOrPath, float volume)
```
#### Description
[](description-start)
Plays the given sound at the given volume. A given volume of 0 will playback at the default volume. While volume doesn't have an explicit maximum value, it's recommended to keep this under 5.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `nameOrPath` the name of the sound or path to the sound.
- *float* `volume` the playback volume for the sound. 
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.PlaySound("ancienttree_ability_01", 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void PlaySoundForPlayer(string nameOrPath, int playerId, float volume) {void-PlaySoundForPlayerstring-nameOrPath-int-playerId-float-volume}
```cs
void PlaySoundForPlayer(string nameOrPath, int playerId, float volume)
```
#### Description
[](description-start)
Play sound for a specific player. Only useful in multiplayer.
[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

