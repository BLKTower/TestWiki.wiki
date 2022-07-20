<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Custom UI (2/7)](#trigger-api-referencedcei-functionscustom-ui-27)
  * [int GetChildrenFrameCount(Transform parent)](#int-getchildrenframecounttransform-parent)
  * [Transform CreateButtonFrame(Transform parent)](#transform-createbuttonframetransform-parent)
  * [Transform CreateTextFrame(Transform parent)](#transform-createtextframetransform-parent)
  * [Transform CreateUserInputTextFrame(Transform parent)](#transform-createuserinputtextframetransform-parent)
  * [Transform CreateInputFrame(Transform parent)](#transform-createinputframetransform-parent)
  * [Transform CreateFrameFromXml(Transform parent, string name)](#transform-createframefromxmltransform-parent-string-name)
  * [void UpdateFrame(Transform ui, object callback)](#void-updateframetransform-ui-object-callback)
  * [object GetFrameState(Transform ui)](#object-getframestatetransform-ui)
  * [Transform GetChildFrameById(Transform ui, string id)](#transform-getchildframebyidtransform-ui-string-id)
  * [object GetXmlFrames()](#object-getxmlframes)
  * [object GetChildrenFramesIdAndFrameType(Transform ui)](#object-getchildrenframesidandframetypetransform-ui)
  * [bool IsUiRootFrame(Transform ui)](#bool-isuirootframetransform-ui)
  * [void SetCameraFrameViewportSize(Transform ui, int x, int y, bool discardDepth)](#void-setcameraframeviewportsizetransform-ui-int-x-int-y-bool-discarddepth)
  * [void SetCameraFrameViewportPosition(Transform ui, float x, float y, float z)](#void-setcameraframeviewportpositiontransform-ui-float-x-float-y-float-z)
  * [void SetCameraFrameViewportRotation(Transform ui, float x, float y, float z)](#void-setcameraframeviewportrotationtransform-ui-float-x-float-y-float-z)
  * [void SetGridFrameCellWidth(Transform ui, float width)](#void-setgridframecellwidthtransform-ui-float-width)
  * [void SetGridFrameCellHeight(Transform ui, float height)](#void-setgridframecellheighttransform-ui-float-height)
  * [Tweener AnimateCameraFrameViewportPosition(Transform ui, float x, float y, float z, float duration, string ease)](#tweener-animatecameraframeviewportpositiontransform-ui-float-x-float-y-float-z-float-duration-string-ease)
  * [Tweener AnimateCameraFrameViewportRotation(Transform ui, float x, float y, float z, float duration, string ease)](#tweener-animatecameraframeviewportrotationtransform-ui-float-x-float-y-float-z-float-duration-string-ease)
  * [Tweener AnimateCameraFrameOrthographicViewportSize(Transform ui, float size, float duration, string ease)](#tweener-animatecameraframeorthographicviewportsizetransform-ui-float-size-float-duration-string-ease)
  * [void SetCameraFrameCullingMask(Transform ui, int mask)](#void-setcameraframecullingmasktransform-ui-int-mask)
  * [void SetCameraFrameBackgroundColorRGBA(Transform ui, ColorRGBA color)](#void-setcameraframebackgroundcolorrgbatransform-ui-colorrgba-color)
  * [void SetCameraFrameViewportOrthographic(Transform ui, bool set)](#void-setcameraframeviewportorthographictransform-ui-bool-set)
  * [void SetCameraFrameOrthographicViewportSize(Transform ui, float size)](#void-setcameraframeorthographicviewportsizetransform-ui-float-size)
  * [Transform CreateMiniMapFrame(Transform parent, bool hideTerrain)](#transform-createminimapframetransform-parent-bool-hideterrain)
  * [void SetCameraFrameEffectColorRGB(Transform ui, ColorRGB color, float saturation, float contrast, float brightness)](#void-setcameraframeeffectcolorrgbtransform-ui-colorrgb-color-float-saturation-float-contrast-float-brightness)
  * [Transform GetScrollFrameContent(Transform parent)](#transform-getscrollframecontenttransform-parent)
  * [void SetScrollFrameScrollPosition(Transform ui, float position)](#void-setscrollframescrollpositiontransform-ui-float-position)
  * [float GetScrollFrameScrollPosition(Transform ui)](#float-getscrollframescrollpositiontransform-ui)
  * [void SetScrollFrameScrollPosition2D(Transform ui, Float2 position)](#void-setscrollframescrollposition2dtransform-ui-float2-position)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Custom UI (2/7)

[](overview-start)
## See Also
- [Trigger API Reference\DCEI Functions\Custom UI (1/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0)
- [Trigger API Reference\DCEI Functions\Custom UI (3/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2)
- [Trigger API Reference\DCEI Functions\Custom UI (4/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3)
[](overview-end)

## int GetChildrenFrameCount(Transform parent)
```cs
int GetChildrenFrameCount(Transform parent)
```
#### Description
[](description-start)
Returns the number of child frames.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the UI frame to get the child frame count for. This can be called on the main scroll frame to get the number of child frames attached to its content frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local hscroll_frame = DCEI.NewHScroll(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(hscroll_frame, "frame01")
DCEI.SetSize(hscroll_frame, 350, 120)

local hscroll_content = DCEI.GetScrollContent(hscroll_frame)
DCEI.SetSpacing(hscroll_content, 10)
DCEI.SetPadding(hscroll_content, 10)

local frame1 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImage(frame1, "frame01_blue")

local frame2 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImage(frame2, "frame01_brown")

local frame3 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame3, 100, 100)
DCEI.SetBackgroundImage(frame3, "frame01_purple")

local frame4 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame4, 100, 100)
DCEI.SetBackgroundImage(frame4, "frame01_grey")

local frame5 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame5, 100, 100)
DCEI.SetBackgroundImage(frame5, "frame01_yellow")

local child_frame_count = DCEI.GetChildrenFrameCount(hscroll_frame)
DCEI.LogMessage("The number of child frames for 'hscroll_frame': " .. child_frame_count)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform CreateButtonFrame(Transform parent)
```cs
Transform CreateButtonFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new button frame. By default, new buttons use a [padding](#setpadding) of 12 and `btn_green` as their [background image](#setbackgroundimage). This frame type has a default size of 0 and expands to fit any children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 120, 50)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetEnableButtonExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setenablebuttonexpression)
- [SetOnDownCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setondowncallback)
- [SetOnUpCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonupcallback)
- [SetOnClickCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonclickcallback)
- [SetButtonClickSound()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbuttonclicksound)
- [SetPauseButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setpausebutton)
- [SetPauseMenuResumeButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setpausemenuresumebutton)
- [SetPauseMenuQuitButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setpausemenuquitbutton)
- [SetPauseMenuRestartButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setpausemenurestartbutton)
- [SetPauseMenuPlayLevelButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setpausemenuplaylevelbutton)
- [SetPauseMenuSettingsButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setpausemenusettingsbutton)
[](extra-section-end)

## Transform CreateTextFrame(Transform parent)
```cs
Transform CreateTextFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new text frame. This frame type has a default size of 0 and expand to fit any children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local text = DCEI.NewText(button)
DCEI.SetText(text, "Button")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTextRtlSupport()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextrtlsupport)
- [SetTextAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextalignment)
- [SetTextWrapping()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextwrapping)
- [SetTextOverflow()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoverflow)
- [SetText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settext)
- [SetTextExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextexpression)
- [SetTextFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsize)
- [SetTextFontSizeMin()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemin)
- [SetTextFontSizeMax()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemax)
- [SetTextColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextcolor)
- [SetTextOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutline)
- [SetTextShadow()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadow)
- [SetTextOutlineOutside()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlineoutside)
- [SetTextOutlineColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlinecolor)
- [SetTextOutlineWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlinewidth)
- [SetTextOutlineSoftness()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlinesoftness)
- [SetTextShadowWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowwidth)
- [SetTextShadowColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowcolor)
- [SetTextShadowSoftness()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowsoftness)
- [SetTextShadowDirection()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowdirection)
[](extra-section-end)

## Transform CreateUserInputTextFrame(Transform parent)
```cs
Transform CreateUserInputTextFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new text frame that handles user inputted text with support for local keyboard data. This should be used to display any text that results from user input, such as a user-created username. This frame type has a default size of 0 and expand to fit any children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_text = DCEI.NewUserInputText(DCEI.GetUiRoot())
DCEI.SetSize(input_text, 200, 50)
DCEI.SetUserInputText(input_text, "pretend I'm user input text")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetUserInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtext)
- [SetUserInputTextFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtextfontsize)
- [SetUserInputTextColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtextcolor)
- [SetUserInputTextWrapping()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtextwrapping)
[](extra-section-end)

## Transform CreateInputFrame(Transform parent)
```cs
Transform CreateInputFrame(Transform parent)
```
#### Description
[](description-start)
Creates an input UI frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input, 300, 50)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getinputtext)
- [SetInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtext)
- [SetInputTextFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextfontsize)
- [SetInputTextColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextcolor)
- [SetInputTextOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextoutline)
- [SetInputTextWrapping()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextwrapping)
- [SetInputPlaceholder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholder)
- [SetInputPlaceholderFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholderfontsize)
- [SetInputPlaceholderColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholdercolor)
- [SetInputPlaceholderOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholderoutline)
[](extra-section-end)

## Transform CreateFrameFromXml(Transform parent, string name)
```cs
Transform CreateFrameFromXml(Transform parent, string name)
```
#### Description
[](description-start)
Creates new UI frame given an XML UI element name. XML UI elements are created in the Data Window in the "UI" tab.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent UI frame.
- *string* `name` the name of the XML UI element to create the UI from.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- Creates the UI frame defined in Data/UI Tab as "MyCustomUi"
local custom_ui_frame = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "MyCustomUi")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [Using XML For UI Guide](https://github.com/funovus/editor-wiki/wiki/Using-XML-For-UI)
- [UI XML Attributes](https://github.com/funovus/editor-wiki/wiki/Ui-XML)
[](extra-section-end)

## void UpdateFrame(Transform ui, object callback)
```cs
void UpdateFrame(Transform ui, object callback)
```
#### Description
[](description-start)
Used to help safely update inactive UI frames. Creating new UI frames should only be done when the parent frame (and all of its ancestors) are active to ensure the child's internal state is properly initialized. This API helps by enabling the given UI frame (and all of its ancestors), running the given callback function, and then restoring the original active state of the given UI frame. 
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to update.
- *object* `callback` the callback function to run.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local inactive_parent = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetActive(inactive_parent, false)

local function CreateChildFrame()
  DCEI.NewFrame(inactive_parent)
end

DCEI.UpdateUi(inactive_parent, CreateChildFrame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetFrameState(Transform ui)
```cs
object GetFrameState(Transform ui)
```
#### Description
[](description-start)
Returns the XML UI [state](https://github.com/funovus/editor-wiki/wiki/Ui-XML-State) as a table for the given UI element. Updating the table values in script will update the state of the UI element.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to get the state of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local custom_ui_frame = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "MyCustomUi")
local state = DCEI.GetXmlUiState(custom_ui_frame)

-- updates any lua state conditions defined in the XML element that use the `mode` state
state.mode = "default"
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform GetChildFrameById(Transform ui, string id)
```cs
Transform GetChildFrameById(Transform ui, string id)
```
#### Description
[](description-start)
Returns XML UI frames by their ID. Useful for accessing child frames of an XML UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the parent XML UI frame.
- *string* `id` the type of the child UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local parent = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "MyCustomUi")
local background_frame = DCEI.FindXmlUiById(parent, "Background")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetXmlFrames()
```cs
object GetXmlFrames()
```
#### Description
[](description-start)
Returns a table of all XML UI frames defined in the Data Window. Note that this only returns the top level frames and not their children.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local xml_frames = DCEI.GetXmlFrames()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetChildrenFramesIdAndFrameType(Transform ui)
```cs
object GetChildrenFramesIdAndFrameType(Transform ui)
```
#### Description
[](description-start)
Returns a table of child XML UI frames.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the parent XML UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local parent = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "MyCustomUi")
local child_frames = DCEI.GetXmlUiChildrenFrames(parent)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool IsUiRootFrame(Transform ui)
```cs
bool IsUiRootFrame(Transform ui)
```
#### Description
[](description-start)
Returns true if the given UI frame is a top-level XML UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the XMl UI frame to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local parent = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "MyCustomUi")

local xml_root = DCEI.IsXmlUiRoot(parent)
DCEI.LogMessage(tostring(xml_root))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetCameraFrameViewportSize(Transform ui, int x, int y, bool discardDepth)
```cs
void SetCameraFrameViewportSize(Transform ui, int x, int y, bool discardDepth)
```
#### Description
[](description-start)
Sets the resolution of a camera frame UI. The resolution values are not capped, but excessively high resolutions will consume large amounts of RAM. The default resolution is 0.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame UI to set the size of.
- *int* `x` the X resolution.
- *int* `y` the Y resolution.
- *bool* `discardDepth` if true, discards the camera depth. This parameter is optional, and defaults to true.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)
    
local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)

DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetCameraFrameSize(camera, 50, 50, true)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
[](extra-section-end)

## void SetCameraFrameViewportPosition(Transform ui, float x, float y, float z)
```cs
void SetCameraFrameViewportPosition(Transform ui, float x, float y, float z)
```
#### Description
[](description-start)
Sets the position of a camera frame UI. The default position for a new camera frame is {0, 0, 0}.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame UI to set the size of.
- *int* `x` the new X coordinate.
- *int* `y` the new Y coordinate.
- *int* `z` the new Z coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)

local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)

DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetCameraFramePosition(camera, 16, 1, 10)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
[](extra-section-end)

## void SetCameraFrameViewportRotation(Transform ui, float x, float y, float z)
```cs
void SetCameraFrameViewportRotation(Transform ui, float x, float y, float z)
```
#### Description
[](description-start)
Sets the rotation of a camera frame UI. The default rotation for a new camera frame is {0, 0, 0}.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame UI to set the rotation of.
- *int* `x` the rotation about the X axis in degrees. A value of 180 will make the camera face backwards and be flipped vertically.
- *int* `y` the rotation about the Y axis in degrees. A value of 180 will make the camera face backwards.
- *int* `z` the rotation about the Z axis rotation in degrees. A value of 180 will make the camera be flipped vertically.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)

local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)

DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetCameraFrameRotation(camera, 35, 30, 0)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
[](extra-section-end)

## void SetGridFrameCellWidth(Transform ui, float width)
```cs
void SetGridFrameCellWidth(Transform ui, float width)
```
#### Description
[](description-start)
Sets the cell width for a grid.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the grid UI frame.
- *float* `width` the width of a grid cell.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetGridCellWidth(test, 100)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewGrid()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newgrid)
[](extra-section-end)

## void SetGridFrameCellHeight(Transform ui, float height)
```cs
void SetGridFrameCellHeight(Transform ui, float height)
```
#### Description
[](description-start)
Sets the cell height for a grid.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the grid UI frame.
- *float* `height` the height of a grid cell.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetGridCellHeight(test, 100)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewGrid()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newgrid)
[](extra-section-end)

## Tweener AnimateCameraFrameViewportPosition(Transform ui, float x, float y, float z, float duration, string ease)
```cs
Tweener AnimateCameraFrameViewportPosition(Transform ui, float x, float y, float z, float duration, string ease)
```
#### Description
[](description-start)
Animates a camera frame UI to a new position. Returns the UI animation for use in [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops) and [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame UI to set the size of.
- *int* `x` the new X coordinate.
- *int* `y` the new Y coordinate.
- *int* `z` the new Z coordinate.
- *float* `duration` the duration of the camera frame animation. A duration of 0 will make the animation instant.
- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:

  ```
  Linear
  InSine, OutSine, InOutSine
  InQuad, OutQuad, InOutQuad
  InCubic, OutCubic, InOutCubic
  InQuart, OutQuart, InOutQuart
  InQuint, OutQuint, InOutQuint
  InExpo, OutExpo, InOutExpo
  InCirc, OutCirc, InOutCirc
  InElastic, OutElastic, InOutElastic
  InBack, OutBack, InOutBack
  InBounce, OutBounce, InOutBounce
  Flash, InFlash, OutFlash, InOutFlash
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)
    
local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
    
local btn = DCEI.NewButton(container)
DCEI.SetSize(btn, 150, 80)
DCEI.SetOnClickCallback(btn, OnClick)

local text = DCEI.NewText(btn)
DCEI.SetText(text, "Animate")

local state = 0
DCEI.SetOnClickCallback(
    btn,
    function()
        local duration =  0.25
        local ease = "Linear"
        
        if state == 0 then
            DCEI.AnimateCameraFramePosition(camera, 16, 0.75, 11.5, duration, ease)
            state = 1
        else
            DCEI.AnimateCameraFramePosition(camera, 16, 1, 11, duration, ease)
            state = 0
        end
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
- [SetAnimationLoops()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops)
- [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops)
[](extra-section-end)

## Tweener AnimateCameraFrameViewportRotation(Transform ui, float x, float y, float z, float duration, string ease)
```cs
Tweener AnimateCameraFrameViewportRotation(Transform ui, float x, float y, float z, float duration, string ease)
```
#### Description
[](description-start)
Animates a camera frame UI to a new rotation. Returns the UI animation for use in [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops) and [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame UI to set the rotation of.
- *int* `x` the rotation about the X axis in degrees. A value of 180 will make the camera face backwards and be flipped vertically.
- *int* `y` the rotation about the Y axis in degrees. A value of 180 will make the camera face backwards.
- *int* `z` the rotation about the Z axis rotation in degrees. A value of 180 will make the camera be flipped vertically.
- *float* `duration` the duration of the camera frame animation. A duration of 0 will make the animation instant.
- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:

  ```
  Linear
  InSine, OutSine, InOutSine
  InQuad, OutQuad, InOutQuad
  InCubic, OutCubic, InOutCubic
  InQuart, OutQuart, InOutQuart
  InQuint, OutQuint, InOutQuint
  InExpo, OutExpo, InOutExpo
  InCirc, OutCirc, InOutCirc
  InElastic, OutElastic, InOutElastic
  InBack, OutBack, InOutBack
  InBounce, OutBounce, InOutBounce
  Flash, InFlash, OutFlash, InOutFlash
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)
    
local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
    
local btn = DCEI.NewButton(container)
DCEI.SetSize(btn, 150, 80)
DCEI.SetOnClickCallback(btn, OnClick)

local text = DCEI.NewText(btn)
DCEI.SetText(text, "Animate")

local state = 0
DCEI.SetOnClickCallback(
    btn,
    function()
        local duration =  0.25
        local ease = "Linear"

        if state == 0 then
            DCEI.AnimateCameraFrameRotation(camera, 35 , 45, 0, duration, ease)
            state = 1
        else
            DCEI.AnimateCameraFrameRotation(camera, 35 , 0, 0, duration, ease)
            state = 0
        end
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
- [SetAnimationLoops()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops)
- [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops)
[](extra-section-end)

## Tweener AnimateCameraFrameOrthographicViewportSize(Transform ui, float size, float duration, string ease)
```cs
Tweener AnimateCameraFrameOrthographicViewportSize(Transform ui, float size, float duration, string ease)
```
#### Description
[](description-start)
Animates a camera frame UI to a new orthographic size. Returns the UI animation for use in [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops) and [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame UI to set the rotation of.
- *int* `size` the new orthographic size.
- *float* `duration` the duration of the camera frame animation. A duration of 0 will make the animation instant.
- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:

  ```
  Linear
  InSine, OutSine, InOutSine
  InQuad, OutQuad, InOutQuad
  InCubic, OutCubic, InOutCubic
  InQuart, OutQuart, InOutQuart
  InQuint, OutQuint, InOutQuint
  InExpo, OutExpo, InOutExpo
  InCirc, OutCirc, InOutCirc
  InElastic, OutElastic, InOutElastic
  InBack, OutBack, InOutBack
  InBounce, OutBounce, InOutBounce
  Flash, InFlash, OutFlash, InOutFlash
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)
    
local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFrameOrthographic(camera, true)
DCEI.SetCameraFrameOrthographicSize(camera, 1)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
    
local animation = DCEI.AnimateCameraFrameOrthographicSize(camera, 2, 5, "Linear")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
- [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops)
- [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops)
- [SetCameraFrameOrthographic()](#setcameraframeorthographic)
- [SetCameraFrameOrthographicSize()](#setcameraframeorthographicsize)
[](extra-section-end)

## void SetCameraFrameCullingMask(Transform ui, int mask)
```cs
void SetCameraFrameCullingMask(Transform ui, int mask)
```
#### Description
[](description-start)
Sets a culling mask for a camera frame that can be used to remove rendering layers from a camera frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame.
- *int* `mask` the culling mask to apply. Odd values will remove the terrain, even values will remove everything.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)

local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
DCEI.SetCameraFrameCullingMask(camera, 1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
[](extra-section-end)

## void SetCameraFrameBackgroundColorRGBA(Transform ui, ColorRGBA color)
```cs
void SetCameraFrameBackgroundColorRGBA(Transform ui, ColorRGBA color)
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

## void SetCameraFrameViewportOrthographic(Transform ui, bool set)
```cs
void SetCameraFrameViewportOrthographic(Transform ui, bool set)
```
#### Description
[](description-start)
Enables orthographic view for a camera frame. Note that orthographic camera size must be set independently using DCEI.SetCameraFrameOrthographicSize().
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame.
- *bool* `set` if true, enables orthographic view.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)

local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
DCEI.SetCameraFrameOrthographic(camera, true)
DCEI.SetCameraFrameOrthographicSize(camera, 1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
- [SetCameraFrameOrthographicSize()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeorthographicsize)
[](extra-section-end)

## void SetCameraFrameOrthographicViewportSize(Transform ui, float size)
```cs
void SetCameraFrameOrthographicViewportSize(Transform ui, float size)
```
#### Description
[](description-start)
Sets the orthographic size for a camera frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the camera frame.
- *float* `size` the orthographic size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

local container = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
DCEI.SetTopAlignmentInParent(container)
DCEI.SetLeftAlignmentInParent(container)
    
local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
DCEI.SetCameraFrameOrthographic(camera, true)
DCEI.SetCameraFrameOrthographicSize(camera, 1)
    
DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetCameraFrameOrthographicSize(camera, 2)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
- [SetCameraFrameOrthographic()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeorthographic)
[](extra-section-end)

## Transform CreateMiniMapFrame(Transform parent, bool hideTerrain)
```cs
Transform CreateMiniMapFrame(Transform parent, bool hideTerrain)
```
#### Description
[](description-start)
Creates a minimap frame. Use `CameraFrame` functions to modify the frame. The default resolution for the minimap is 1x1.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
- *bool* `hideTerrain` if true, hides the terrain.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local minimap = DCEI.NewMiniMapFrame(DCEI.GetUiRoot(), false)
DCEI.SetCameraFrameSize(minimap, 500, 500, true)
DCEI.SetSize(minimap, 200, 200)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetCameraFrameSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframesize)
- [SetCameraFramePosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeposition)
- [SetCameraFrameRotation()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframerotation)
- [AnimateCameraFramePosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#animatecameraframeposition)
- [AnimateCameraFrameRotation()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#animatecameraframerotation)
- [AnimateCameraFrameOrthographicSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#animatecameraframeorthographicsize)
- [SetCameraFrameCullingMask()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframecullingmask)
- [SetUiCameraBackgroundColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setuicamerabackgroundcolor)
- [SetCameraFrameOrthographic()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeorthographic)
- [SetCameraFrameOrthographicSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeorthographicsize)
- [NewMiniMapFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newminimapframe)
- [Unit Mini Map Config](https://github.com/funovus/editor-wiki/wiki/Data-Unit#mini-map-config)
[](extra-section-end)

## void SetCameraFrameEffectColorRGB(Transform ui, ColorRGB color, float saturation, float contrast, float brightness)
```cs
void SetCameraFrameEffectColorRGB(Transform ui, ColorRGB color, float saturation, float contrast, float brightness)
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

## Transform GetScrollFrameContent(Transform parent)
```cs
Transform GetScrollFrameContent(Transform parent)
```
#### Description
[](description-start)
Returns the content frame of a scroll frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the scroll frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll = DCEI.NewScroll(DCEI.GetUiRoot())
local content = DCEI.GetScrollContent(scroll)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)
[](extra-section-end)

## void SetScrollFrameScrollPosition(Transform ui, float position)
```cs
void SetScrollFrameScrollPosition(Transform ui, float position)
```
#### Description
[](description-start)
Sets the scroll position for an [HScroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll) or [VScroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll) frames.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
- *float* `position` the offset to set the scroll to.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vscroll_frame = DCEI.NewVScroll(DCEI.GetUiRoot())
DCEI.SetSize(vscroll_frame, 200, 300)
DCEI.SetBackgroundImageColor(vscroll_frame, 1, 0, 0, 0.3)
DCEI.SetScrollPosition(vscroll_frame, 300)

local content = DCEI.GetScrollContent(vscroll_frame)
local frame1 = DCEI.NewFrame(content)
DCEI.SetSize(frame1, 150, 400)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 0, 1)

local frame2 = DCEI.NewFrame(content)
DCEI.SetSize(frame2, 150, 400)
DCEI.SetBackgroundImageColor(frame2, 0, 0, 1, 1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [GetScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollposition)
[](extra-section-end)

## float GetScrollFrameScrollPosition(Transform ui)
```cs
float GetScrollFrameScrollPosition(Transform ui)
```
#### Description
[](description-start)
Returns the position of a scroll frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vscroll_frame = DCEI.NewVScroll(DCEI.GetUiRoot())
DCEI.SetSize(vscroll_frame, 200, 300)
DCEI.SetBackgroundImageColor(vscroll_frame, 1, 0, 0, 0.3)
DCEI.SetScrollPosition(vscroll_frame, 300)

local content = DCEI.GetScrollContent(vscroll_frame)
local frame1 = DCEI.NewFrame(content)
DCEI.SetSize(frame1, 150, 400)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 0, 1)

local frame2 = DCEI.NewFrame(content)
DCEI.SetSize(frame2, 150, 400)
DCEI.SetBackgroundImageColor(frame2, 0, 0, 1, 1)

local scroll_pos = DCEI.GetScrollPosition(vscroll_frame)
DCEI.LogMessage(scroll_pos)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [SetScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollposition)
[](extra-section-end)

## void SetScrollFrameScrollPosition2D(Transform ui, Float2 position)
```cs
void SetScrollFrameScrollPosition2D(Transform ui, Float2 position)
```
#### Description
[](description-start)
Sets the position of a [Scroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll) frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
- *[Float2](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2)* `position` the new scroll position.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll = DCEI.NewScroll(DCEI.GetUiRoot())
DCEI.SetSize(scroll, 500, 500)
DCEI.SetBackgroundImageColor(scroll, 1, 0, 0, 0.3)

local content = DCEI.GetScrollContent(scroll)
local big_content = DCEI.NewFrame(content)
DCEI.SetSize(big_content, 1000, 1000)
DCEI.SetBackgroundImageColor(big_content, 0, 0, 1, 0.4)

local small_content = DCEI.NewFrame(content)
DCEI.SetSize(small_content, 100, 100)
DCEI.SetBackgroundImageColor(small_content, 0, 1, 0, 0.4)

DCEI.SetScrollPosition2D(scroll, {x = 0, y = 500})
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)
- [GetScrollPosition2D()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollposition2d)
[](extra-section-end)

