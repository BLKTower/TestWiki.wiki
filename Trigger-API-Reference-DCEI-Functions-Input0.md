<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Input](#trigger-api-referencedcei-functionsinput)
  * [Float2 GetMousePosition2D()](#float2-getmouseposition2d)
  * [Float2 GetTouchPosition2D()](#float2-gettouchposition2d)
  * [Float2 GetSwipeScreenPosition()](#float2-getswipescreenposition)
  * [void HideJoystick(int joystickId)](#void-hidejoystickint-joystickid)
  * [void ShowJoystick(int joystickId)](#void-showjoystickint-joystickid)
  * [void HideJoystickButton(int joystickButtonId)](#void-hidejoystickbuttonint-joystickbuttonid)
  * [void ShowJoystickButton(int joystickButtonId)](#void-showjoystickbuttonint-joystickbuttonid)
  * [bool HasUserInput()](#bool-hasuserinput)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Input {Trigger-API-ReferenceDCEI-FunctionsInput}

[](overview-start)

[](overview-end)

## Float2 GetMousePosition2D() {Float2-GetMousePosition2D}
```cs
Float2 GetMousePosition2D()
```
#### Description
[](description-start)
Returns the map coordinates of the mouse.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local mouse_pos = DCEI.GetMousePosition2D()
DCEI.LogMessage("x: " .. mouse_pos.x .. " y: " .. mouse_pos.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetTouchPosition2D() {Float2-GetTouchPosition2D}
```cs
Float2 GetTouchPosition2D()
```
#### Description
[](description-start)
Returns the map coordinates of the last touch input. Only works on mobile.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local touch_pos = DCEI.GetTouchPosition2D()
DCEI.LogMessage("x: " .. touch_pos.x .. " y: " .. touch_pos.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetSwipeScreenPosition() {Float2-GetSwipeScreenPosition}
```cs
Float2 GetSwipeScreenPosition()
```
#### Description
[](description-start)
Return the swipe position based on screen coordinates in pixels.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local swipe_pos = DCEI.GetSwipeScreenPosition()
DCEI.LogMessage("x: " .. swipe_pos.x .. " y: " .. swipe_pos.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HideJoystick(int joystickId) {void-HideJoystickint-joystickId}
```cs
void HideJoystick(int joystickId)
```
#### Description
[](description-start)
Hides the given joystick.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `joystickId` the ID of the joystick to hide.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideJoystick(0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowJoystick(int joystickId) {void-ShowJoystickint-joystickId}
```cs
void ShowJoystick(int joystickId)
```
#### Description
[](description-start)
Shows the given joystick.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `joystickId` the ID of the joystick to show. Use [TriggerAddJoystickEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickevent) or [TriggerAddJoystickEventWithJoystickOptions()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickeventwithjoystickoptions) to create a joystick.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowJoystick(0)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddJoystickEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickevent)
- [TriggerAddJoystickEventWithJoystickOptions()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickeventwithjoystickoptions)
- [TriggerAddJoystickTapEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoysticktapevent)
- [TriggerAddJoystickSwipeEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickswipeevent)
- [TriggerAddJoystickReleaseEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickreleaseevent)
- [TriggerAddJoystickReleaseEventWithId()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickreleaseeventwithid)
[](extra-section-end)

## void HideJoystickButton(int joystickButtonId) {void-HideJoystickButtonint-joystickButtonId}
```cs
void HideJoystickButton(int joystickButtonId)
```
#### Description
[](description-start)
Hides the given joystick button.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `joystickButtonId` the ID of the joystick button to hide.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.HideJoystickButton(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowJoystickButton(int joystickButtonId) {void-ShowJoystickButtonint-joystickButtonId}
```cs
void ShowJoystickButton(int joystickButtonId)
```
#### Description
[](description-start)
Shows the given joystick button. Use [TriggerAddJoystickButtonEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickbuttonevent) to create the joystick button.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `joystickButtonId` the ID of the joystick button to show.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowJoystickButton(1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [TriggerAddJoystickButtonEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickbuttonevent)
[](extra-section-end)

## bool HasUserInput() {bool-HasUserInput}
```cs
bool HasUserInput()
```
#### Description
[](description-start)
Returns true if the current frame has user input.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(tostring(DCEI.HasUserInput()))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

