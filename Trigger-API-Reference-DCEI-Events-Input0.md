<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Events\Input](#trigger-api-referencedcei-eventsinput)
  * [void TriggerAddMouseDownEvent(int mouseButtonId, TypedCallback\<Float2, unit> trigger)](#void-triggeraddmousedowneventint-mousebuttonid-typedcallbackfloat2-unit-trigger)
  * [void TriggerAddMouseUpEvent(int mouseButtonId, TypedCallback\<Float2, unit> trigger)](#void-triggeraddmouseupeventint-mousebuttonid-typedcallbackfloat2-unit-trigger)
  * [void TriggerAddSwipeTouchDownEvent(TypedCallback\<Float2> trigger)](#void-triggeraddswipetouchdowneventtypedcallbackfloat2-trigger)
  * [void TriggerAddSwipeTouchUpEvent(TypedCallback\<Float2> trigger)](#void-triggeraddswipetouchupeventtypedcallbackfloat2-trigger)
  * [void TriggerAddTouchDownEvent(TypedCallback\<Float2, unit> trigger)](#void-triggeraddtouchdowneventtypedcallbackfloat2-unit-trigger)
  * [void TriggerAddTouchUpEvent(TypedCallback\<Float2, unit> trigger)](#void-triggeraddtouchupeventtypedcallbackfloat2-unit-trigger)
  * [void TriggerAddJoystickEvent(TypedCallback trigger)](#void-triggeraddjoystickeventtypedcallback-trigger)
  * [void TriggerAddJoystickEventWithJoystickOptions(TypedCallback trigger, JoystickOptions options)](#void-triggeraddjoystickeventwithjoystickoptionstypedcallback-trigger-joystickoptions-options)
  * [void TriggerAddJoystickTapEvent(TypedCallback trigger, int joystickId, float validDuration, float validRadius)](#void-triggeraddjoysticktapeventtypedcallback-trigger-int-joystickid-float-validduration-float-validradius)
  * [void TriggerAddJoystickSwipeEvent(TypedCallback trigger, int joystickId, float validDuration)](#void-triggeraddjoystickswipeeventtypedcallback-trigger-int-joystickid-float-validduration)
  * [void TriggerAddJoystickReleaseEvent(TypedCallback trigger)](#void-triggeraddjoystickreleaseeventtypedcallback-trigger)
  * [void TriggerAddJoystickReleaseEventWithId(TypedCallback trigger, int joystickId)](#void-triggeraddjoystickreleaseeventwithidtypedcallback-trigger-int-joystickid)
  * [void TriggerAddTextCommandEvent(TypedCallback\<string> trigger)](#void-triggeraddtextcommandeventtypedcallbackstring-trigger)
  * [void TriggerAddJoystickButtonEvent(int buttonId, TypedCallback trigger, JoystickButtonOptions options)](#void-triggeraddjoystickbuttoneventint-buttonid-typedcallback-trigger-joystickbuttonoptions-options)
  * [void TriggerAddMappedKeyDownEvent(string keyEventName, TypedCallback\<string> trigger)](#void-triggeraddmappedkeydowneventstring-keyeventname-typedcallbackstring-trigger)
  * [void TriggerAddMappedKeyUpEvent(string keyEventName, TypedCallback\<string> trigger)](#void-triggeraddmappedkeyupeventstring-keyeventname-typedcallbackstring-trigger)
  * [void TriggerAddOnMouseTrackingEvent(TypedCallback\<int, Float2> trigger)](#void-triggeraddonmousetrackingeventtypedcallbackint-float2-trigger)
  * [void StartMouseTracking(int playerId)](#void-startmousetrackingint-playerid)
  * [void StopMouseTracking(int playerId)](#void-stopmousetrackingint-playerid)
  * [void SetBackButton(TypedCallback callback)](#void-setbackbuttontypedcallback-callback)
  * [void SetOnDownCallback(Transform ui, object callback)](#void-setondowncallbacktransform-ui-object-callback)
  * [void SetOnUpCallback(Transform ui, object callback)](#void-setonupcallbacktransform-ui-object-callback)
  * [void SetOnClickCallback(Transform ui, object callback)](#void-setonclickcallbacktransform-ui-object-callback)
  * [void SetPauseMenuCallback(TypedCallback\<bool> callback)](#void-setpausemenucallbacktypedcallbackbool-callback)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Events\Input {Trigger-API-ReferenceDCEI-EventsInput}

[](overview-start)

[](overview-end)

## void TriggerAddMouseDownEvent(int mouseButtonId, TypedCallback\<Float2, unit> trigger) {void-TriggerAddMouseDownEventint-mouseButtonId-TypedCallbackFloat2-unit-trigger}
```cs
void TriggerAddMouseDownEvent(int mouseButtonId, TypedCallback<Float2, unit> trigger)
```
#### Description
[](description-start)
This event triggers when the specified mouse button down occurs. Using this event will disable unit selection as well as all other built-in mouse functions tied to the given mouse button id including any [TriggerAddMouseUpEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddmouseupevent). This function can also pass the mouse cursor position as a parameter to the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `mouseButtonId` the mouse button; mouseButtonId 0: left mouse, mouseButtonId 1: right mouse.
- *object* `trigger` the callback function that is run when the event is triggered.
[](parameters-end)

#### Callback Parameters
- *Float2* `position`
- *Unit* `target_unit`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddMouseDownEvent(0, OnMouseDown)

function OnMouseDown(cursor_pos)
    DCEI.LogMessage("LMB Down")
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddMouseUpEvent(int mouseButtonId, TypedCallback\<Float2, unit> trigger) {void-TriggerAddMouseUpEventint-mouseButtonId-TypedCallbackFloat2-unit-trigger}
```cs
void TriggerAddMouseUpEvent(int mouseButtonId, TypedCallback<Float2, unit> trigger)
```
#### Description
[](description-start)
This event triggers when the specified mouse button up occurs. Using this event will disable unit commands as well as all other built-in mouse functions tied to the given mouse button id including any [TriggerAddMouseDownEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddmousedownevent).
[](description-end)

#### Parameters
[](parameters-start)
- *int* `mouseButtonId` the mouse button; mouseButtonId 0: left mouse, mouseButtonId 1: right mouse.
- *object* `trigger` the callback function that is run when the event is triggered.
[](parameters-end)

#### Callback Parameters
- *Float2* `position`
- *Unit* `target_unit`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddMouseUpEvent(1, OnMouseUp)

function OnMouseUp()
    DCEI.LogMessage("RMB Up")
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddSwipeTouchDownEvent(TypedCallback\<Float2> trigger) {void-TriggerAddSwipeTouchDownEventTypedCallbackFloat2-trigger}
```cs
void TriggerAddSwipeTouchDownEvent(TypedCallback<Float2> trigger)
```
#### Description
[](description-start)
This event triggers when the start of a screen swipe input has been detected. Only works on mobile. Using this event will disable camera pan as well as all other built-in touch functions including TriggerAddTouchUpEvent. 
[](description-end)

#### Parameters
[](parameters-start)
- <i>function</i> `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Swipe input was started.
[](parameters-end)

#### Callback Parameters
- *Float2* `position`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddSwipeTouchDownEvent(function(point)
  DCEI.LogMessage("Swipe down happens on screen point: " .. point.x .. ", " .. point.y)
end)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddSwipeTouchUpEvent(TypedCallback\<Float2> trigger) {void-TriggerAddSwipeTouchUpEventTypedCallbackFloat2-trigger}
```cs
void TriggerAddSwipeTouchUpEvent(TypedCallback<Float2> trigger)
```
#### Description
[](description-start)
This event triggers when the end of a screen swipe input has been detected. Only works on mobile. Using this event will disable camera pan as well as all other built-in touch functions including TriggerAddTouchUpEvent. 
[](description-end)

#### Parameters
[](parameters-start)
- <i>function</i> `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Swipe input has ended.
[](parameters-end)

#### Callback Parameters
- *Float2* `position`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua

DCEI.TriggerAddSwipeTouchUpEvent(function(point)
  DCEI.LogMessage("Swipe up happens on screen point: " .. point.x .. ", " .. point.y)
end)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddTouchDownEvent(TypedCallback\<Float2, unit> trigger) {void-TriggerAddTouchDownEventTypedCallbackFloat2-unit-trigger}
```cs
void TriggerAddTouchDownEvent(TypedCallback<Float2, unit> trigger)
```
#### Description
[](description-start)
This event triggers when the start of a touch input is detected. Only works on mobile. Using this event will disable unit selection as well as all other built-in touch functions including TriggerAddSwipeTouchDownEvent. 
[](description-end)

#### Parameters
[](parameters-start)
- *function* `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Touch input occurred.
[](parameters-end)

#### Callback Parameters
- *Float2* `position`
- *Unit* `target_unit`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTouchDownEvent(function(point)
  DCEI.LogMessage("Touch down happens on screen point: " .. point.x .. ", " .. point.y)
end)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddTouchUpEvent(TypedCallback\<Float2, unit> trigger) {void-TriggerAddTouchUpEventTypedCallbackFloat2-unit-trigger}
```cs
void TriggerAddTouchUpEvent(TypedCallback<Float2, unit> trigger)
```
#### Description
[](description-start)
This event triggers when the end of a touch input is detected. Only works on mobile. Using this event will disable unit selection as well as all other built-in touch functions including TriggerAddSwipeTouchDownEvent. 
[](description-end)

#### Parameters
[](parameters-start)
- *function* `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Touch input occurred.
[](parameters-end)

#### Callback Parameters
- *Float2* `position`
- *Unit* `target_unit`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTouchUpEvent(function(point)
  DCEI.LogMessage("Touch up happens on screen point: " .. point.x .. ", " .. point.y)
end)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickEvent(TypedCallback trigger) {void-TriggerAddJoystickEventTypedCallback-trigger}
```cs
void TriggerAddJoystickEvent(TypedCallback trigger)
```
#### Description
[](description-start)

[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickEventWithJoystickOptions(TypedCallback trigger, JoystickOptions options) {void-TriggerAddJoystickEventWithJoystickOptionsTypedCallback-trigger-JoystickOptions-options}
```cs
void TriggerAddJoystickEventWithJoystickOptions(TypedCallback trigger, JoystickOptions options)
```
#### Description
[](description-start)
Creates an on-screen joystick and that triggers this event when moved. Uses default [JoystickOptions](Trigger-API-Reference-DCEI-Types#joystickoptions).

By default, the joystick can be used with WASD, arrow keys, or by click-dragging the joystick button.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the trigger to run when this event occurs.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnJoystickMove()
    local axes = DCEI.TriggeringJoystickAxes
    DCEI.DirectionalMove(unit, axes.x, axes.y)
end

DCEI.TriggerAddJoystickEvent(OnJoystickMove)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickTapEvent(TypedCallback trigger, int joystickId, float validDuration, float validRadius) {void-TriggerAddJoystickTapEventTypedCallback-trigger-int-joystickId-float-validDuration-float-validRadius}
```cs
void TriggerAddJoystickTapEvent(TypedCallback trigger, int joystickId, float validDuration, float validRadius)
```
#### Description
[](description-start)
This event triggers when a joystick is tapped.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the trigger to run when this event occurs.
- *int* `joystickId` the ID of the joystick to register the event for.
- *float* `validDuration` the time window where interacting with the joystick will register as a tap. This is also the time window before the joystick will accept input regularly. If the joystick tap location exits the deadzone given in the next parameter, this duration will immediately end.
- *float* `validRadius` the deadzone where interacting with the joystick will register as a tap. Accepted values are from 0-1, corresponding to the radius of the joystick (measured from the center). Tapping the joystick outside this deadzone will not trigger the event.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnJoystickTap()
    DCEI.LogMessage("Joystick Tapped: " .. DCEI.TriggeringJoystickId)
end

DCEI.TriggerAddJoystickEventWithJoystickOptions(OnJoystickMove, joystickOptions)
DCEI.TriggerAddJoystickTapEvent(OnJoystickTap, 0, 0.25, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickSwipeEvent(TypedCallback trigger, int joystickId, float validDuration) {void-TriggerAddJoystickSwipeEventTypedCallback-trigger-int-joystickId-float-validDuration}
```cs
void TriggerAddJoystickSwipeEvent(TypedCallback trigger, int joystickId, float validDuration)
```
#### Description
[](description-start)
This event triggers when a joystick is swiped.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the trigger to run when this event occurs.
- *int* `joystickId` the ID of the joystick to register the event for.
- *float* `validDuration` the time window where interacting with the joystick will register as a swipe. This time window starts counting when the joystick is interacted with, even if it is within the deadzone of a [TriggerAddJoystickTapEvent()](Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoysticktapevent).
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnJoystickTap()
    DCEI.LogMessage("Joystick Tapped: " .. DCEI.TriggeringJoystickId)
end

DCEI.TriggerAddJoystickEventWithJoystickOptions(OnJoystickMove, joystickOptions)
DCEI.TriggerAddJoystickSwipeEvent(OnJoystickSwipe, 0, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickReleaseEvent(TypedCallback trigger) {void-TriggerAddJoystickReleaseEventTypedCallback-trigger}
```cs
void TriggerAddJoystickReleaseEvent(TypedCallback trigger)
```
#### Description
[](description-start)
This event triggers when a joystick is released.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the trigger to run when this event occurs.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnJoystickRelease()
    DCEI.LogMessage("Joystick Released: " .. DCEI.TriggeringJoystickId)
end
DCEI.TriggerAddJoystickReleaseEvent(OnJoystickRelease)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickReleaseEventWithId(TypedCallback trigger, int joystickId) {void-TriggerAddJoystickReleaseEventWithIdTypedCallback-trigger-int-joystickId}
```cs
void TriggerAddJoystickReleaseEventWithId(TypedCallback trigger, int joystickId)
```
#### Description
[](description-start)
This event triggers when the given joystick is released.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the trigger to run when this event occurs.
- *int* `joystickId` the ID of the joystick to register the event for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddJoystickReleaseEventWithId(OnJoystickRelease, 0)

function OnJoystickRelease()
    DCEI.LogMessage("Joystick Released: " .. DCEI.TriggeringJoystickId)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddTextCommandEvent(TypedCallback\<string> trigger) {void-TriggerAddTextCommandEventTypedCallbackstring-trigger}
```cs
void TriggerAddTextCommandEvent(TypedCallback<string> trigger)
```
#### Description
[](description-start)
This event triggers when a text command is entered.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the callback function for the chat command. Parameter `text_command` is the text command entered.
[](parameters-end)

#### Callback Parameters
- *String* `command`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTextCommandEvent(OnTextCommand)

function OnTextCommand(text_command)
    DCEI.ShowFeedbackMessage(text_command)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddJoystickButtonEvent(int buttonId, TypedCallback trigger, JoystickButtonOptions options) {void-TriggerAddJoystickButtonEventint-buttonId-TypedCallback-trigger-JoystickButtonOptions-options}
```cs
void TriggerAddJoystickButtonEvent(int buttonId, TypedCallback trigger, JoystickButtonOptions options)
```
#### Description
[](description-start)
Creates an on-screen button corresponding to the given buttonId.
[](description-end)

#### Parameters
[](parameters-start)
- <i>int</i> `buttonId` which joystick button index to use. Accepted values: `[0, 3]` (see below).
- <i>function</i> `trigger` the callback function for when the joystick button is used.
- <i>table</i> `options` accepted values:
  - <i>string</i> `icon` the icon to use for the joystick button.
  - <i>bool</i> `hide` if true, hides the joystick button.
```
Button Ids
-------------------
|                 |
|             (3) |
|          (2)    |
|       (1)   (0) |
|-----------------|
```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnJoystickButton()
    local button_id = DCEI.TriggeringJoystickButtonId
    local button_event = DCEI.TriggeringJoystickButtonEventType

    -- button event 0 is for ButtonDown, event 1 is for ButtonUp
    if button_id == 0 and button_event == 0 then
        -- currently does not support targeted abilities
        -- movement commands will interrupt ability prep time / finish time, unless ability has "can cast while moving" flag checked
        DCEI.CastAbility(HERO_SLASH, HERO, HERO)
    end
end

DCEI.TriggerAddJoystickButtonEvent(0, OnJoystickButton, {icon = "icon_ingame_towerslot_barracks"})
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddMappedKeyDownEvent(string keyEventName, TypedCallback\<string> trigger) {void-TriggerAddMappedKeyDownEventstring-keyEventName-TypedCallbackstring-trigger}
```cs
void TriggerAddMappedKeyDownEvent(string keyEventName, TypedCallback<string> trigger)
```
#### Description
[](description-start)
This event triggers when the corresponding key is pressed. Key mappings are defined in [input settings](Data-Setting#key-mappings). 
[](description-end)

#### Parameters
[](parameters-start)
  - <i>string</i> `keyEventName` the mapped key event that will trigger this event.
  - <i>function</i> `trigger` the trigger to run when this event occurs.
[](parameters-end)

#### Callback Parameters
- *String* `key event name`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua

function OnPressKeyShoot()
  -- shoot a projectile
end

-- for a key mapped to the name "Shoot"
DCEI.TriggerAddMappedKeyDownEvent("Shoot", OnPressKeyShoot)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddMappedKeyUpEvent(string keyEventName, TypedCallback\<string> trigger) {void-TriggerAddMappedKeyUpEventstring-keyEventName-TypedCallbackstring-trigger}
```cs
void TriggerAddMappedKeyUpEvent(string keyEventName, TypedCallback<string> trigger)
```
#### Description
[](description-start)
This event triggers when the corresponding key is released. Key mappings are defined in [input settings](Data-Setting#key-mappings). 
[](description-end)

#### Parameters
[](parameters-start)
  - <i>string</i> `keyEventName` the mapped key event that will trigger this event.
  - <i>function</i> `trigger` the trigger to run when this event occurs.
[](parameters-end)

#### Callback Parameters
- *String* `key event name`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua

function OnReleaseKeyShoot()
  -- shoot a projectile
end

-- for a key mapped to the name "Shoot"
DCEI.TriggerAddMappedKeyUpEvent("Shoot", OnReleaseKeyShoot)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddOnMouseTrackingEvent(TypedCallback\<int, Float2> trigger) {void-TriggerAddOnMouseTrackingEventTypedCallbackint-Float2-trigger}
```cs
void TriggerAddOnMouseTrackingEvent(TypedCallback<int, Float2> trigger)
```
#### Description
[](description-start)
Tracks mouse position every frame when StartMouseTracking is called. StopMouseTracking will end it. 
[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Callback Parameters
- *Int32* `player_id`
- *Float2* `mouse_position`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```Lua
function OnMouseTracking(player_id, mouse_position)
    local current_mouse_position = mouse_position --current mouse position
end
TriggerAddOnMouseTrackingEvent(OnMouseTracking)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void StartMouseTracking(int playerId) {void-StartMouseTrackingint-playerId}
```cs
void StartMouseTracking(int playerId)
```
#### Description
[](description-start)
Start tracking mouse. Notice this is very costy especially in multiplayer mode. So only use it for short time (follow mouse laser for example)
[](description-end)

#### Parameters
[](parameters-start)
- *Int32* `player_id`
[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void StopMouseTracking(int playerId) {void-StopMouseTrackingint-playerId}
```cs
void StopMouseTracking(int playerId)
```
#### Description
[](description-start)
Stop mouse tracking for certain player. 
[](description-end)

#### Parameters
[](parameters-start)
- *Int32* `player_id`
[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetBackButton(TypedCallback callback) {void-SetBackButtonTypedCallback-callback}
```cs
void SetBackButton(TypedCallback callback)
```
#### Description
[](description-start)
This event triggers when the back button on mobile devices is used.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the trigger to run when this event occurs.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnBackButton()
    DCEI.LogMessage("Back Button pressed.")
end

DCEI.SetBackButton(OnBackButton)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetOnDownCallback(Transform ui, object callback) {void-SetOnDownCallbackTransform-ui-object-callback}
```cs
void SetOnDownCallback(Transform ui, object callback)
```
#### Description
[](description-start)
This event triggers when the given button is pressed down. This can feel more responsive than [DCEI.SetOnUpCallback()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonupcallback).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button that triggers the event.
- *object* `callback` the callback function that is called when the event is triggered.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.SetOnDownCallback(
    button, 
    function()    
        DCEI.LogMessage("Button is pressed down")
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetOnUpCallback(Transform ui, object callback) {void-SetOnUpCallbackTransform-ui-object-callback}
```cs
void SetOnUpCallback(Transform ui, object callback)
```
#### Description
[](description-start)
This event triggers when the given button press is released. This is functionally similar to [DCEI.SetOnClickCallback()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonclickcallback) but the event will fire regardless of input position when the button is released.

This can be combined with [DCEI.SetOnDownCallback](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setondowncallback) to make something happen when a button is held down.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button that triggers the event.
- *object* `callback` the callback function that is called when the event is triggered.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.SetOnUpCallback(
    button, 
    function()    
        DCEI.LogMessage("Button is released")
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetOnClickCallback(Transform ui, object callback) {void-SetOnClickCallbackTransform-ui-object-callback}
```cs
void SetOnClickCallback(Transform ui, object callback)
```
#### Description
[](description-start)
This event triggers when the specified UI button frame is clicked. This is functionally similar to [DCEI.SetOnUpCallback()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonupcallback) with one key difference--this event will only fire if the input position is still over the button when released.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button that triggers the event.
- *object* `callback` the callback function that is called when the event is triggered.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.SetOnClickCallback(
    button, 
    function()    
        DCEI.LogMessage("Button is clicked")
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetPauseMenuCallback(TypedCallback\<bool> callback) {void-SetPauseMenuCallbackTypedCallbackbool-callback}
```cs
void SetPauseMenuCallback(TypedCallback<bool> callback)
```
#### Description
[](description-start)
This event is triggered when a custom pause menu is opened or closed. Setting this callback will overwrite the default pause menu functionality of stopping game time, so you will need to re-add that in your own implementation if desired.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `callback` the callback function that is called when the pause menu is opened or closed.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- create a custom pause menu
local menu = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(menu, 400, 600)
DCEI.SetBackgroundImage(menu, "frame01_purple")
DCEI.SetPauseMenu(menu)
    
-- the pause menu is inactive by default but we can update it safely with UpdateUi
DCEI.UpdateUi(
    menu,
    function()
        local resume_button = DCEI.NewButton(menu)
        DCEI.SetSize(resume_button, 200, 100)
        DCEI.SetOnClickCallback(
            resume_button, 
            function()
                DCEI.HidePauseMenu(menu)
            end
        )
    end
)

-- create a custom pause menu button
local pause_button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(pause_button, "btn_red")
DCEI.SetTopAlignmentInParent(pause_button)
DCEI.SetLeftAlignmentInParent(pause_button)
DCEI.SetSize(pause_button, 200, 200)

-- hookup the pause menu button callback
DCEI.SetOnClickCallback(
    pause_button,
    function()
        DCEI.ShowPauseMenu(menu)
    end
)

-- add custom pause menu callback
DCEI.SetPauseMenuCallback(
    function(pause)
        if pause then
            core.SetGameSpeed(0)
        else
            core.SetGameSpeed(1)
        end
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetPauseMenu()](#setpausemenu)
- [ShowPauseMenu()](#showpausemenu)
- [HidePauseMenu()](#hidepausemenu)
- [SetPauseMenuResumeButton()](#setpausemenuresumebutton)
- [SetPauseMenuQuitButton()](#setpausemenuquitbutton)
- [SetPauseMenuRestartButton()](#setpausemenurestartbutton)
- [SetPauseMenuPlayLevelButton()](#setpausemenuplaylevelbutton)
- [SetPauseMenuSettingsButton()](#setpausemenusettingsbutton)
- [SuppressPauseMenuOnApplicationPause()](#suppresspausemenuonapplicationpause)
[](extra-section-end)

