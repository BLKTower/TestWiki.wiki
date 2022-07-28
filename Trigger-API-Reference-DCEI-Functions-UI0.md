<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\UI (1/2)](#trigger-api-referencedcei-functionsui-12)
  * [void ShowFeedbackMessage(string message)](#void-showfeedbackmessagestring-message)
  * [void ShowSystemUi(int typeId)](#void-showsystemuiint-typeid)
  * [void HideSystemUi(int typeId)](#void-hidesystemuiint-typeid)
  * [void ShowAbilitiesUi(int id, unit unit)](#void-showabilitiesuiint-id-unit-unit)
  * [void ShowAbilitiesUiInSlot(int id, unit unit, int slotKey)](#void-showabilitiesuiinslotint-id-unit-unit-int-slotkey)
  * [void HideAbilitiesUi(int id, unit unit)](#void-hideabilitiesuiint-id-unit-unit)
  * [void ShowAbilitiesUiForPlayer(int id, unit unit, int player)](#void-showabilitiesuiforplayerint-id-unit-unit-int-player)
  * [void HideAbilitiesUiForPlayer(int id, unit unit, int player)](#void-hideabilitiesuiforplayerint-id-unit-unit-int-player)
  * [void ShowUnitStatusUi(int id, unit unit)](#void-showunitstatusuiint-id-unit-unit)
  * [void ShowUnitStatusUiForPlayer(int id, unit unit, int player)](#void-showunitstatusuiforplayerint-id-unit-unit-int-player)
  * [void SetUnitHealthBarUiScale(float scale)](#void-setunithealthbaruiscalefloat-scale)
  * [void SetGoldRewardTextScale(float scale)](#void-setgoldrewardtextscalefloat-scale)
  * [void ShowSpeechBubble(unit unit, int width, string content, string title)](#void-showspeechbubbleunit-unit-int-width-string-content-string-title)
  * [void ShowSpeechBubble(unit unit, int width, string content, string title, TextOptions options)](#void-showspeechbubbleunit-unit-int-width-string-content-string-title-textoptions-options)
  * [void ShowUnitLabel(unit unit, string content)](#void-showunitlabelunit-unit-string-content)
  * [void ShowUnitLabel(unit unit, string content, UnitLabelOptions options)](#void-showunitlabelunit-unit-string-content-unitlabeloptions-options)
  * [void HideUnitLabel(unit unit)](#void-hideunitlabelunit-unit)
  * [void ShowFloatingText(float x, float y, float z, string content)](#void-showfloatingtextfloat-x-float-y-float-z-string-content)
  * [void ShowFloatingText(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options)](#void-showfloatingtextfloat3-pos-string-content-float-stayduration-int-animationtype-float-animationduration-textoptions-options)
  * [void ShowFloatingTextWithOptions(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options)](#void-showfloatingtextwithoptionsfloat3-pos-string-content-float-stayduration-int-animationtype-float-animationduration-textoptions-options)
  * [void ShowFloatingTextAtUnit(unit unit, string content, float stayDuration, int animationType, float animationDuration, UnitLabelOptions options)](#void-showfloatingtextatunitunit-unit-string-content-float-stayduration-int-animationtype-float-animationduration-unitlabeloptions-options)
  * [void HideSpeechBubble(unit unit)](#void-hidespeechbubbleunit-unit)
  * [void ShowUnitStatusUiInSlot(int id, unit unit, int slotKey)](#void-showunitstatusuiinslotint-id-unit-unit-int-slotkey)
  * [void SetHeroStatusUiVisibility(bool visible)](#void-setherostatusuivisibilitybool-visible)
  * [void HideUnitStatusUi(int id, unit unit)](#void-hideunitstatusuiint-id-unit-unit)
  * [void HideUnitStatusUiForPlayer(int id, unit unit, int player)](#void-hideunitstatusuiforplayerint-id-unit-unit-int-player)
  * [void ShowMessageWithButtonText(string title, string content, string button, string image1, string image2, string image3)](#void-showmessagewithbuttontextstring-title-string-content-string-button-string-image1-string-image2-string-image3)
  * [void ShowBigHeadMessage(string title, string message, string image)](#void-showbigheadmessagestring-title-string-message-string-image)
  * [void ShowBigHeadMessage(string title, string message, string image, BigHeadMessageOptions options)](#void-showbigheadmessagestring-title-string-message-string-image-bigheadmessageoptions-options)
  * [void HideBigHeadMessage()](#void-hidebigheadmessage)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\UI (1/2) {Trigger-API-ReferenceDCEI-FunctionsUI-12}

[](overview-start)

[](overview-end)

## void ShowFeedbackMessage(string message) {void-ShowFeedbackMessagestring-message}
```cs
void ShowFeedbackMessage(string message)
```
#### Description
[](description-start)
Shows a in-game feedback message in the center of the player's screen.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `message` the message to display.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowFeedbackMessage("Message")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowSystemUi(int typeId) {void-ShowSystemUiint-typeId}
```cs
void ShowSystemUi(int typeId)
```
#### Description
[](description-start)
Shows a specific built-in UI frame. These UI frames are shown by default.
[](description-end)

#### Parameters
[](parameters-start)
- <i>int</i> `typeId` accepted values:
  ```
  0 for wave indicator
  1 for gold display
  2 for speed up button
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowSystemUi(0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideSystemUi(int typeId) {void-HideSystemUiint-typeId}
```cs
void HideSystemUi(int typeId)
```
#### Description
[](description-start)
Hides a specific built-in UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- <i>int</i> `typeId` accepted values:
  ```
  0 for wave indicator
  1 for gold display
  2 for speed up button
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideSystemUi(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowAbilitiesUi(int id, unit unit) {void-ShowAbilitiesUiint-id-unit-unit}
```cs
void ShowAbilitiesUi(int id, unit unit)
```
#### Description
[](description-start)
Shows the UI for the specified ability on the given unit. A specific ability can only be bound to one slot, even if multiple units have the ability. 
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the ID of the ability on the unit.
- *unit* `unit` the unit that has the ability.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowAbilitiesUi(1, unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowAbilitiesUiInSlot(int id, unit unit, int slotKey) {void-ShowAbilitiesUiInSlotint-id-unit-unit-int-slotKey}
```cs
void ShowAbilitiesUiInSlot(int id, unit unit, int slotKey)
```
#### Description
[](description-start)
Shows the built-in UI for the specified ability on the given unit in a specific UI slot.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the ID of the ability on the unit.
- *unit* `unit` the unit that has the ability.
- *int* `slotKey` the ability UI slot key.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowAbilitiesUiInSlot(1, unit, 3)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideAbilitiesUi(int id, unit unit) {void-HideAbilitiesUiint-id-unit-unit}
```cs
void HideAbilitiesUi(int id, unit unit)
```
#### Description
[](description-start)
Hides the built-in UI for the specified ability on the given unit.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the ID of the ability on the unit.
- *unit* `unit` the unit that has the ability.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideAbilitiesUi(1, unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowAbilitiesUiForPlayer(int id, unit unit, int player) {void-ShowAbilitiesUiForPlayerint-id-unit-unit-int-player}
```cs
void ShowAbilitiesUiForPlayer(int id, unit unit, int player)
```
#### Description
[](description-start)
Shows the built-in UI for the specified ability on the given unit for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the ID of the ability on the unit.
- *unit* `unit` the unit that has the ability.
- *int* `player` the player to show the UI for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowAbilitiesUiForPlayer(1, unit, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideAbilitiesUiForPlayer(int id, unit unit, int player) {void-HideAbilitiesUiForPlayerint-id-unit-unit-int-player}
```cs
void HideAbilitiesUiForPlayer(int id, unit unit, int player)
```
#### Description
[](description-start)
Hides the built-in UI for the specified ability on the given unit for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the ID of the ability on the unit.
- *unit* `unit` the unit that has the ability.
- *int* `player` the player to hide the UI for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideAbilitiesUiForPlayer(1, unit, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowUnitStatusUi(int id, unit unit) {void-ShowUnitStatusUiint-id-unit-unit}
```cs
void ShowUnitStatusUi(int id, unit unit)
```
#### Description
[](description-start)
Shows the built-in status UI for the given unit.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the status UI to show.
  ```
  2 - Large HP bar
  3 - Slightly larger than default HP bar, bottom right corner "hero unit" UI
  4 - Animated big hand pointer at the unit
  5 - Top center HP bar with percent current HP
  6 - Default speech bubble
  7 - Nothing
  8 - Yellow boxes/resource bar
  9 - Yellow boxes as HP bar
  10 - Nothing
  11 - Top center HP bar with fractional current HP
  ```
- *unit* `unit` the unit to show the status UI for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowUnitStatusUi(9, unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowUnitStatusUiForPlayer(int id, unit unit, int player) {void-ShowUnitStatusUiForPlayerint-id-unit-unit-int-player}
```cs
void ShowUnitStatusUiForPlayer(int id, unit unit, int player)
```
#### Description
[](description-start)
Shows the built-in status UI for the given unit for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the status UI to show.
  ```
  2 - Large HP bar
  3 - Slightly larger than default HP bar, bottom right corner status UI
  4 - Animated big hand pointer at the unit
  5 - Top center HP bar with percent current HP
  6 - Default speech bubble
  7 - Nothing
  8 - Yellow boxes/resource bar
  9 - Yellow boxes as HP bar
  10 - Nothing
  11 - Top center HP bar with fractional current HP
  ```
- *unit* `unit` the unit to show the status UI for.
- *int* `player` the player to show the UI for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowUnitStatusUi(9, unit, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetUnitHealthBarUiScale(float scale) {void-SetUnitHealthBarUiScalefloat-scale}
```cs
void SetUnitHealthBarUiScale(float scale)
```
#### Description
[](description-start)
Sets the scale of the unit health bar UI.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `scale` the scale of the unit health bar. A value of `0` will hide the health bar, useful when using [ShowUnitStatusUi()](Trigger-API-Reference-DCEI-Functions-UI0#showunitstatusui) or custom frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetUnitHealthBarUiScale(0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGoldRewardTextScale(float scale) {void-SetGoldRewardTextScalefloat-scale}
```cs
void SetGoldRewardTextScale(float scale)
```
#### Description
[](description-start)
Sets the scale of the gold reward text, displayed when units with a [bounty](Trigger-API-Reference-DCEI-Functions-Unit1#setgoldbounty) are killed.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `scale` the scale of the gold reward text. A value of `0` will hide the gold reward text.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetGoldRewardTextScale(2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowSpeechBubble(unit unit, int width, string content, string title) {void-ShowSpeechBubbleunit-unit-int-width-string-content-string-title}
```cs
void ShowSpeechBubble(unit unit, int width, string content, string title)
```
#### Description
[](description-start)
Displays a speech bubble for the given unit. Speech bubble will disappear if the unit dies. Will not overwrite previous speech bubbles attached to the unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to attach the speech bubble to.
- *int* `width` theoretically, the width of the speech bubble. Appears to instead control the offset of the bubble containing the text from the arrow.
- *string* `content` the content of the speech bubble.
- *string* `title` the title of the speech bubble. Commonly used to show speaker name.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowSpeechBubble(unit, 100, "Content", "Title")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowSpeechBubble(unit unit, int width, string content, string title, TextOptions options) {void-ShowSpeechBubbleunit-unit-int-width-string-content-string-title-TextOptions-options}
```cs
void ShowSpeechBubble(unit unit, int width, string content, string title, TextOptions options)
```
#### Description
[](description-start)
Displays a speech bubble for the given unit. Speech bubble will disappear if the unit dies. Will not overwrite previous speech bubbles attached to the unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to attach the speech bubble to.
- *int* `width` theoretically, the width of the speech bubble. Appears to instead control the offset of the bubble containing the text from the arrow.
- *string* `content` the content of the speech bubble.
- *string* `title` the title of the speech bubble. Commonly used to show speaker name.
- *[TextOptions](Trigger-API-Reference-DCEI-Types#textoptions)* `options` the text options for the speech bubble. This controls the offset of the entire speech bubble.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local text_options = {offset = {right = 1, up = 10, front = 10}}
DCEI.ShowSpeechBubble(unit, 100, "Content", "Title", text_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowUnitLabel(unit unit, string content) {void-ShowUnitLabelunit-unit-string-content}
```cs
void ShowUnitLabel(unit unit, string content)
```
#### Description
[](description-start)
Shows a text tag attached to a unit. Will not overwrite existing labels.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit show to a label for.
- *string* `content` the text to display.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowUnitLabel(unit, "Unit")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowUnitLabel(unit unit, string content, UnitLabelOptions options) {void-ShowUnitLabelunit-unit-string-content-UnitLabelOptions-options}
```cs
void ShowUnitLabel(unit unit, string content, UnitLabelOptions options)
```
#### Description
[](description-start)
Shows a text tag attached to a unit. Will not overwrite existing labels.
[](description-end)

#### Parameters
[](parameters-start)
- <i>unit</i> `unit` the unit show to a label for.
- <i>string</i> `content` the text to display.
- *[UnitLabelOptions](Trigger-API-Reference-DCEI-Types#unitlabeloptions)* `options` accepted values:
  - <i>table</i> `offset` the offset of the label, default is `{up = 0, front = 0, right = 0}`.
  - <i>boolean</i> `center_at_unit_origin` when true, uses the unit's origin point rather than status bar height for UI attachment. Default is true.
  - *boolean* `center_at_unit_top` when true, uses the top of the unit rather than the bottom of the unit for UI attachment.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local label_options = {offset = {right = 1, up = 1, front = 1}, center_at_unit_origin = true, center_at_unit_top = true}
DCEI.ShowUnitLabel(unit, "Unit", label_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideUnitLabel(unit unit) {void-HideUnitLabelunit-unit}
```cs
void HideUnitLabel(unit unit)
```
#### Description
[](description-start)
Hides a text tag attached to a unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to hide the label on.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideUnitLabel(unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowFloatingText(float x, float y, float z, string content) {void-ShowFloatingTextfloat-x-float-y-float-z-string-content}
```cs
void ShowFloatingText(float x, float y, float z, string content)
```
#### Description
[](description-start)
Displays floating text at the specified location. Text will immediately start to fade away.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X coordinate.
- *float* `y` the Y coordinate.
- *float* `z` the Z coordinate.
- *string* `content` the content of the floating text.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowFloatingText(12, 4, 12, "Floating Text")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowFloatingText(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options) {void-ShowFloatingTextFloat3-pos-string-content-float-stayDuration-int-animationType-float-animationDuration-TextOptions-options}
```cs
void ShowFloatingText(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options)
```
#### Description
[](description-start)
Displays floating text at the specified location.
[](description-end)

#### Parameters
[](parameters-start)
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the position for the floating text.
- *string* `content` the content of the floating text.
- *float* `stayDuration` the duration of the floating text. There is a short, fixed fade in and our duration at the start and end, respectively. If duration this is longer than the `animationDuration`, this duration will be used.
- *int* `animationType` the animation of the floating text:
  ```
  0 - Text pops in
  1 - text slowly floats upwards
  ```
- *float* `animationDuration` The duration of the animation. If this duration is longer than the `stayDuration`, this duration will be used.
- *[TextOptions](Trigger-API-Reference-DCEI-Types#textoptions)* `options` the text options for floating text.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local float_text_pos = {x = 20, y = 2, z = 20}
local text_options = {offset = {right = 1, up = 10, front = 10}}
DCEI.ShowFloatingText(float_text_pos, "Floating Text", 5, 1, 5, text_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowFloatingTextWithOptions(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options) {void-ShowFloatingTextWithOptionsFloat3-pos-string-content-float-stayDuration-int-animationType-float-animationDuration-TextOptions-options}
```cs
void ShowFloatingTextWithOptions(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options)
```
#### Description
[](description-start)
Displays floating text at the specified location.
[](description-end)

#### Parameters
[](parameters-start)
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the position for the floating text.
- *string* `content` the content of the floating text.
- *float* `stayDuration` the duration of the floating text. There is a short, fixed fade in and our duration at the start and end, respectively. If duration this is longer than the `animationDuration`, this duration will be used.
- *int* `animationType` the animation of the floating text:
  ```
  0 - Text pops in
  1 - text slowly floats upwards
  ```
- *float* `animationDuration` The duration of the animation. If this duration is longer than the `stayDuration`, this duration will be used.
- *[TextOptions](Trigger-API-Reference-DCEI-Types#textoptions)* `options` the text options for floating text.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local float_text_pos = {x = 20, y = 2, z = 20}
local text_options = {offset = {right = 1, up = 10, front = 10}}
DCEI.ShowFloatingTextWithOptions(float_text_pos, "Floating Text", 5, 1, 5, text_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowFloatingTextAtUnit(unit unit, string content, float stayDuration, int animationType, float animationDuration, UnitLabelOptions options) {void-ShowFloatingTextAtUnitunit-unit-string-content-float-stayDuration-int-animationType-float-animationDuration-UnitLabelOptions-options}
```cs
void ShowFloatingTextAtUnit(unit unit, string content, float stayDuration, int animationType, float animationDuration, UnitLabelOptions options)
```
#### Description
[](description-start)
Displays floating text at the specified unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to create the floating text at.
- *string* `content` the content of the floating text.
- *float* `stayDuration` the duration of the floating text. There is a short, fixed fade in and our duration at the start and end, respectively. If duration this is longer than the `animationDuration`, this duration will be used.
- *int* `animationType` the animation of the floating text:
  ```
  0 - Text pops in
  1 - text slowly floats upwards
  ```
- *float* `animationDuration` The duration of the animation. If this duration is longer than the `stayDuration`, this duration will be used.
- *[UnitLabelOptions](Trigger-API-Reference-DCEI-Types#unitlabeloptions)* `options` accepted values:
  - <i>table</i> `offset` the offset of the label, default is `{up = 0, front = 0, right = 0}`.
  - <i>boolean</i> `center_at_unit_origin` when true, uses the unit's origin point rather than status bar height for UI attachment. Default is true.
  - *boolean* `center_at_unit_top` when true, uses the top of the unit rather than the bottom of the unit for UI attachment.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local label_options = {offset = {right = 1, up = 1, front = 1}, center_at_unit_origin = true, center_at_unit_top = true}
DCEI.ShowFloatingTextAtUnit(unit, "Floating Text", 5, 0, 5, label_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideSpeechBubble(unit unit) {void-HideSpeechBubbleunit-unit}
```cs
void HideSpeechBubble(unit unit)
```
#### Description
[](description-start)
Hides a speech bubble attached to the given unit.
[](description-end)

#### Parameters
[](parameters-start)
- *unit* `unit` the unit to hide the speech bubble for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideSpeechBubble(unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowUnitStatusUiInSlot(int id, unit unit, int slotKey) {void-ShowUnitStatusUiInSlotint-id-unit-unit-int-slotKey}
```cs
void ShowUnitStatusUiInSlot(int id, unit unit, int slotKey)
```
#### Description
[](description-start)
Shows the built-in status UI for the given unit in the specified slot.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the status UI to show.
  ```
  2 - Large HP bar
  3 - Slightly larger than default HP bar, bottom right corner "hero unit" UI
  4 - Animated big hand pointer at the unit
  5 - Top center HP bar with percent current HP
  6 - Default speech bubble
  7 - Nothing
  8 - Yellow boxes/resource bar
  9 - Yellow boxes as HP bar
  10 - Nothing
  11 - Top center HP bar with fractional current HP
  ```
- *unit* `unit` the unit to show the status UI for.
- *int* `slotKey` the slot key to bind the status UI to.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowUnitStatusUiInSlot(4, unit, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetHeroStatusUiVisibility(bool visible) {void-SetHeroStatusUiVisibilitybool-visible}
```cs
void SetHeroStatusUiVisibility(bool visible)
```
#### Description
[](description-start)
Set Hero Status UI visible or not
[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideUnitStatusUi(int id, unit unit) {void-HideUnitStatusUiint-id-unit-unit}
```cs
void HideUnitStatusUi(int id, unit unit)
```
#### Description
[](description-start)
Hides the given built-in status UI for a given unit.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the status UI to hide.
  ```
  2 - Large HP bar
  3 - Slightly larger than default HP bar, bottom right corner "hero unit" UI
  4 - Animated big hand pointer at the unit
  5 - Top center HP bar with percent current HP
  6 - Default speech bubble
  7 - Nothing
  8 - Yellow boxes/resource bar
  9 - Yellow boxes as HP bar
  10 - Nothing
  11 - Top center HP bar with fractional current HP
  ```
- *unit* `unit` the unit to hide the status UI for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideUnitStatusUi(2, unit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideUnitStatusUiForPlayer(int id, unit unit, int player) {void-HideUnitStatusUiForPlayerint-id-unit-unit-int-player}
```cs
void HideUnitStatusUiForPlayer(int id, unit unit, int player)
```
#### Description
[](description-start)
Hides the given built-in status UI for a given unit, for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the status UI to hide.
  ```
  2 - Large HP bar
  3 - Slightly larger than default HP bar, bottom right corner "hero unit" UI
  4 - Animated big hand pointer at the unit
  5 - Top center HP bar with percent current HP
  6 - Default speech bubble
  7 - Nothing
  8 - Yellow boxes/resource bar
  9 - Yellow boxes as HP bar
  10 - Nothing
  11 - Top center HP bar with fractional current HP
  ```
- *unit* `unit` the unit to hide the status UI for.
- *int* `player` the player to hide the status UI for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideUnitStatusUiForPlayer(2, unit, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowMessageWithButtonText(string title, string content, string button, string image1, string image2, string image3) {void-ShowMessageWithButtonTextstring-title-string-content-string-button-string-image1-string-image2-string-image3}
```cs
void ShowMessageWithButtonText(string title, string content, string button, string image1, string image2, string image3)
```
#### Description
[](description-start)
Displays a pop-up message with a button. Displays up to 3 images.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `title` the title of the message pop-up.
- *string* `content` the text of the message.
- *string* `button` the text on the button.
- *string* `image1` the name or link to the first image.
- *string* `image2` the name or link to the second image.
- *string* `image3` the name or link to the third image.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowMessageWithButtonText("Title", "Content", "Button", "airship_onMap", "crown_gold", "icon_boss")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowBigHeadMessage(string title, string message, string image) {void-ShowBigHeadMessagestring-title-string-message-string-image}
```cs
void ShowBigHeadMessage(string title, string message, string image)
```
#### Description
[](description-start)
Displays a "big head" message. You can view a list of accepted images [here](https://gist.github.com/coffee8479/063ddb5fbd710969f58499aabf295974).
[](description-end)

#### Parameters
[](parameters-start)
- *string* `title` the title of the big head message.
- *string* `message` the text of the big head message.
- *string* `image` the big head image. Note that specific big head images must be used.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowBigHeadMessage("Title", "Message", "bighead_hero_smith")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowBigHeadMessage(string title, string message, string image, BigHeadMessageOptions options) {void-ShowBigHeadMessagestring-title-string-message-string-image-BigHeadMessageOptions-options}
```cs
void ShowBigHeadMessage(string title, string message, string image, BigHeadMessageOptions options)
```
#### Description
[](description-start)
Displays a "big head" message with additional options. Will not overwrite an existing big head message. You can view a list of accepted images [here](https://gist.github.com/coffee8479/063ddb5fbd710969f58499aabf295974).
[](description-end)

#### Parameters
[](parameters-start)
- *string* `title` the title of the big head message.
- *string* `message` the text of the big head message.
- *string* `image` the big head image. Note that specific big head images must be used.
- *[BigHeadMessageOptions](Trigger-API-Reference-DCEI-Types#bigheadmessageoptions)* `options` the additional options for a big head message.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local big_head_options = {pause = true, on_dismiss = dismiss_func, delay = 5, message_box_color = {r = 255, g = 0, b = 255, a = 255}, title_box_color = {r = 255, g = 0, b = 255, a = 255}}
DCEI.ShowBigHeadMessage("Title", "Message", "bighead_hero_smith", big_head_options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideBigHeadMessage() {void-HideBigHeadMessage}
```cs
void HideBigHeadMessage()
```
#### Description
[](description-start)
Hides any big head messages.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideBigHeadMessage()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

