<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\UI (2/2)](#trigger-api-referencedcei-functionsui-22)
  * [void ShowObjectiveText(string text)](#void-showobjectivetextstring-text)
  * [void HideObjective()](#void-hideobjective)
  * [void ShowScreenMask(float alpha, ScreenBackgroundOptions options)](#void-showscreenmaskfloat-alpha-screenbackgroundoptions-options)
  * [void HideScreenMask()](#void-hidescreenmask)
  * [void ShowSlowMotionEffect()](#void-showslowmotioneffect)
  * [void HideSlowMotionEffect()](#void-hideslowmotioneffect)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\UI (2/2)

[](overview-start)

[](overview-end)

## void ShowObjectiveText(string text)
```cs
void ShowObjectiveText(string text)
```
#### Description
[](description-start)
Show objective text.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `text` the text of the objective.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowObjectiveText("Objective")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideObjective()
```cs
void HideObjective()
```
#### Description
[](description-start)
Hides any active objectives.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideObjective()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowScreenMask(float alpha, ScreenBackgroundOptions options)
```cs
void ShowScreenMask(float alpha, ScreenBackgroundOptions options)
```
#### Description
[](description-start)
Shows a screen mask (overlay tint). This will block interaction with everything. This will also overwrite previous screen masks.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `alpha` the alpha of the screen mask.
- *[ScreenBackgroundOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#screenbackgroundoptions)* the additional options for the screen mask.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local screen_options = {color = {r = 255, g = 0, b = 255, a = 255}, duration = 5}
DCEI.ShowScreenMask(0.5, screen_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideScreenMask()
```cs
void HideScreenMask()
```
#### Description
[](description-start)
Hides any active screen mask.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideScreenMask()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowSlowMotionEffect()
```cs
void ShowSlowMotionEffect()
```
#### Description
[](description-start)
Shows the slow motion effect on the screen.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowSlowMotionEffect()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideSlowMotionEffect()
```cs
void HideSlowMotionEffect()
```
#### Description
[](description-start)
Hides the slow motion effect on the screen.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideSlowMotionEffect()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

