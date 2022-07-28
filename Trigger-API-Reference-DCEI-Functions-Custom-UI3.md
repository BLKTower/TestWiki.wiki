<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Custom UI (4/8)](#trigger-api-referencedcei-functionscustom-ui-48)
  * [void SetTextFrameShadowDirection(Transform text, float x, float y)](#void-settextframeshadowdirectiontransform-text-float-x-float-y)
  * [string GetInputFrameText(Transform text)](#string-getinputframetexttransform-text)
  * [void SetInputFrameText(Transform text, string content)](#void-setinputframetexttransform-text-string-content)
  * [void SetInputFrameFontSize(Transform text, float size)](#void-setinputframefontsizetransform-text-float-size)
  * [void SetInputFrameColor(Transform text, ColorRGB color)](#void-setinputframecolortransform-text-colorrgb-color)
  * [void SetInputFrameColorRGB(Transform text, ColorRGB color)](#void-setinputframecolorrgbtransform-text-colorrgb-color)
  * [void SetInputFrameWrapping(Transform text, bool enable)](#void-setinputframewrappingtransform-text-bool-enable)
  * [void SetInputFramePlaceholder(Transform text, string content)](#void-setinputframeplaceholdertransform-text-string-content)
  * [void SetInputFramePlaceholderFontSize(Transform text, float size)](#void-setinputframeplaceholderfontsizetransform-text-float-size)
  * [void SetInputFramePlaceholderColor(Transform text, ColorRGB color)](#void-setinputframeplaceholdercolortransform-text-colorrgb-color)
  * [void SetInputFramePlaceholderColorRGB(Transform text, ColorRGB color)](#void-setinputframeplaceholdercolorrgbtransform-text-colorrgb-color)
  * [void SetInputFramePlaceholderOutline(Transform text, bool outline)](#void-setinputframeplaceholderoutlinetransform-text-bool-outline)
  * [void SetUserInputTextFrameText(Transform text, string content)](#void-setuserinputtextframetexttransform-text-string-content)
  * [void SetUserInputTextFrameFontSize(Transform text, float size)](#void-setuserinputtextframefontsizetransform-text-float-size)
  * [void SetUserInputTextFrameColor(Transform text, ColorRGB color)](#void-setuserinputtextframecolortransform-text-colorrgb-color)
  * [void SetUserInputTextFrameColorRGB(Transform text, ColorRGB color)](#void-setuserinputtextframecolorrgbtransform-text-colorrgb-color)
  * [void SetUserInputTextFrameWrapping(Transform text, bool enable)](#void-setuserinputtextframewrappingtransform-text-bool-enable)
  * [void SetFrameMinSize(Transform ui, float width, float height)](#void-setframeminsizetransform-ui-float-width-float-height)
  * [void SetFrameMinWidth(Transform ui, float width)](#void-setframeminwidthtransform-ui-float-width)
  * [void SetFrameMinHeight(Transform ui, float height)](#void-setframeminheighttransform-ui-float-height)
  * [void SetFrameMaxSize(Transform ui, float width, float height)](#void-setframemaxsizetransform-ui-float-width-float-height)
  * [void SetFrameMaxWidth(Transform ui, float width)](#void-setframemaxwidthtransform-ui-float-width)
  * [void SetFrameMaxHeight(Transform ui, float height)](#void-setframemaxheighttransform-ui-float-height)
  * [void SetFrameSize(Transform ui, float width, float height)](#void-setframesizetransform-ui-float-width-float-height)
  * [void SetFrameWidth(Transform ui, float width)](#void-setframewidthtransform-ui-float-width)
  * [void SetFrameHeight(Transform ui, float height)](#void-setframeheighttransform-ui-float-height)
  * [void FlipFrameHorizontal(Transform ui)](#void-flipframehorizontaltransform-ui)
  * [void FlipFrameVertical(Transform ui)](#void-flipframeverticaltransform-ui)
  * [void SetFrameMatchParent(Transform ui, bool matchWidth, bool matchHeight)](#void-setframematchparenttransform-ui-bool-matchwidth-bool-matchheight)
  * [void SetFramePadding(Transform ui, float padding)](#void-setframepaddingtransform-ui-float-padding)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Custom UI (4/8) {Trigger-API-ReferenceDCEI-FunctionsCustom-UI-48}

[](overview-start)
## See Also
- [Trigger API Reference\DCEI Functions\Custom UI (1/4)](Trigger-API-Reference-DCEI-Functions-Custom-UI0)
- [Trigger API Reference\DCEI Functions\Custom UI (2/4)](Trigger-API-Reference-DCEI-Functions-Custom-UI1)
- [Trigger API Reference\DCEI Functions\Custom UI (3/4)](Trigger-API-Reference-DCEI-Functions-Custom-UI2)
[](overview-end)

## void SetTextFrameShadowDirection(Transform text, float x, float y) {void-SetTextFrameShadowDirectionTransform-text-float-x-float-y}
```cs
void SetTextFrameShadowDirection(Transform text, float x, float y)
```
#### Description
[](description-start)
Sets the direction for a text frame's text shadow. The coordinate's direction is based on the unit circle. The magnitude of the offset has a small effect on the shadow length.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `x` the X coordinate.
- *float* `y` the Y coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetSize(text_frame, 200, 100)
DCEI.SetTextFontSize(text_frame, 50)
DCEI.SetTextShadowDirection(text_frame, 100, 100)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## string GetInputFrameText(Transform text) {string-GetInputFrameTextTransform-text}
```cs
string GetInputFrameText(Transform text)
```
#### Description
[](description-start)
Returns the text entered into an input text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputText(input_frame, "Input Frame")

local input = DCEI.GetInputText(input_frame)
DCEI.LogMessage(input)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFrameText(Transform text, string content) {void-SetInputFrameTextTransform-text-string-content}
```cs
void SetInputFrameText(Transform text, string content)
```
#### Description
[](description-start)
Sets the text for an input frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *string* `content` the text to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputText(input_frame, "Input Frame")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFrameFontSize(Transform text, float size) {void-SetInputFrameFontSizeTransform-text-float-size}
```cs
void SetInputFrameFontSize(Transform text, float size)
```
#### Description
[](description-start)
Sets the text size for an input frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *float* `size` the new text size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputText(input_frame, "Input Frame")
DCEI.SetInputTextFontSize(input_frame, 50)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFrameColor(Transform text, ColorRGB color) {void-SetInputFrameColorTransform-text-ColorRGB-color}
```cs
void SetInputFrameColor(Transform text, ColorRGB color)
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

## void SetInputFrameColorRGB(Transform text, ColorRGB color) {void-SetInputFrameColorRGBTransform-text-ColorRGB-color}
```cs
void SetInputFrameColorRGB(Transform text, ColorRGB color)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void SetInputFrameWrapping(Transform text, bool enable) {void-SetInputFrameWrappingTransform-text-bool-enable}
```cs
void SetInputFrameWrapping(Transform text, bool enable)
```
#### Description
[](description-start)
Sets text wrapping for an input frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *bool* `enable` if true, enables text wrapping. This is false by default for newly created input frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputText(input_frame, "Input Frame Wrapping Test")
DCEI.SetInputTextWrapping(input_frame, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFramePlaceholder(Transform text, string content) {void-SetInputFramePlaceholderTransform-text-string-content}
```cs
void SetInputFramePlaceholder(Transform text, string content)
```
#### Description
[](description-start)
Sets the text placeholder for an input frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *string* `content` the text placeholder to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputPlaceholder(input_frame, "Edit me")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFramePlaceholderFontSize(Transform text, float size) {void-SetInputFramePlaceholderFontSizeTransform-text-float-size}
```cs
void SetInputFramePlaceholderFontSize(Transform text, float size)
```
#### Description
[](description-start)
Sets the placeholder text size for an input frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *float* `size` the font size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputPlaceholder(input_frame, "Input Placeholder")
DCEI.SetInputPlaceholderFontSize(input_frame, 50)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFramePlaceholderColor(Transform text, ColorRGB color) {void-SetInputFramePlaceholderColorTransform-text-ColorRGB-color}
```cs
void SetInputFramePlaceholderColor(Transform text, ColorRGB color)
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

## void SetInputFramePlaceholderColorRGB(Transform text, ColorRGB color) {void-SetInputFramePlaceholderColorRGBTransform-text-ColorRGB-color}
```cs
void SetInputFramePlaceholderColorRGB(Transform text, ColorRGB color)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void SetInputFramePlaceholderOutline(Transform text, bool outline) {void-SetInputFramePlaceholderOutlineTransform-text-bool-outline}
```cs
void SetInputFramePlaceholderOutline(Transform text, bool outline)
```
#### Description
[](description-start)
Sets the text placeholder's outline for an input frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *bool* `outline` if true, displays the outline. This is false by default for newly created input frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local input_frame = DCEI.NewInput(DCEI.GetUiRoot())
DCEI.SetSize(input_frame, 100, 50)
DCEI.SetInputPlaceholder(input_frame, "Input Placeholder")
DCEI.SetInputPlaceholderOutline(input_frame, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewInput()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetUserInputTextFrameText(Transform text, string content) {void-SetUserInputTextFrameTextTransform-text-string-content}
```cs
void SetUserInputTextFrameText(Transform text, string content)
```
#### Description
[](description-start)
Sets the text for a user input text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the user input text frame.
- *string* `content` the text to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())
local input_frame = DCEI.NewInput(vstack)
DCEI.SetInputText(input_frame, "Input Frame")
DCEI.SetSize(input_frame, 300, 50)

local input = DCEI.GetInputText(input_frame)

local user_input = DCEI.NewUserInputText(vstack)
DCEI.SetSize(user_input, 300, 50)
DCEI.SetBackgroundImageColor(user_input, 1, 0, 1, 0.4)
DCEI.SetUserInputText(user_input, input)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewUserInputText()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newuserinputtext)
- [GetInputText()](Trigger-API-Reference-DCEI-Functions-Custom-UI1#getinputtext)
[](extra-section-end)

## void SetUserInputTextFrameFontSize(Transform text, float size) {void-SetUserInputTextFrameFontSizeTransform-text-float-size}
```cs
void SetUserInputTextFrameFontSize(Transform text, float size)
```
#### Description
[](description-start)
Sets the text size for a user input text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the user input text frame.
- *float* `size` the new text size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local user_input = DCEI.NewUserInputText(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(user_input, 1, 0, 0, 0.5)
DCEI.SetSize(user_input, 400, 100)
DCEI.SetUserInputText(user_input, "User Input Text")
DCEI.SetUserInputTextFontSize(user_input, 50)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewUserInputText()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newuserinputtext)
[](extra-section-end)

## void SetUserInputTextFrameColor(Transform text, ColorRGB color) {void-SetUserInputTextFrameColorTransform-text-ColorRGB-color}
```cs
void SetUserInputTextFrameColor(Transform text, ColorRGB color)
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

## void SetUserInputTextFrameColorRGB(Transform text, ColorRGB color) {void-SetUserInputTextFrameColorRGBTransform-text-ColorRGB-color}
```cs
void SetUserInputTextFrameColorRGB(Transform text, ColorRGB color)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

## void SetUserInputTextFrameWrapping(Transform text, bool enable) {void-SetUserInputTextFrameWrappingTransform-text-bool-enable}
```cs
void SetUserInputTextFrameWrapping(Transform text, bool enable)
```
#### Description
[](description-start)
Sets text wrapping for a user input text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the input frame.
- *bool* `enable` if true, enables text wrapping. This is false by default for newly created user input text frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local user_input = DCEI.NewUserInputText(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(user_input, 1, 0, 0, 0.5)
DCEI.SetSize(user_input, 200, 100)
DCEI.SetUserInputText(user_input, "User Input Text")
DCEI.SetUserInputTextFontSize(user_input, 50)
DCEI.SetUserInputTextWrapping(user_input, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewUserInputText()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newuserinputtext)
[](extra-section-end)

## void SetFrameMinSize(Transform ui, float width, float height) {void-SetFrameMinSizeTransform-ui-float-width-float-height}
```cs
void SetFrameMinSize(Transform ui, float width, float height)
```
#### Description
[](description-start)
Sets the minimum size of a frame. The frame will still expand to fit its content if larger than this minimum size.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `width` the new minimum width of the frame.
- <i>float</i> `height` the new minimum height of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetMinSize(frame, 100, 100)
DCEI.SetBackgroundImageColor(frame, 0, 0, 1, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameMinWidth(Transform ui, float width) {void-SetFrameMinWidthTransform-ui-float-width}
```cs
void SetFrameMinWidth(Transform ui, float width)
```
#### Description
[](description-start)
Sets the minimum width of a frame. The frame will still expand to fit its content if larger than this minimum width.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `width` the new minimum width of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetFrameMinWidth(frame, 100)
DCEI.SetBackgroundImageColor(frame, 0, 0, 1, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameMinHeight(Transform ui, float height) {void-SetFrameMinHeightTransform-ui-float-height}
```cs
void SetFrameMinHeight(Transform ui, float height)
```
#### Description
[](description-start)
Sets the minimum height of a frame. The frame will still expand to fit its content if larger than this minimum height.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `height` the new minimum height of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetFrameMinHeight(frame, 100)
DCEI.SetBackgroundImageColor(frame, 0, 0, 1, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameMaxSize(Transform ui, float width, float height) {void-SetFrameMaxSizeTransform-ui-float-width-float-height}
```cs
void SetFrameMaxSize(Transform ui, float width, float height)
```
#### Description
[](description-start)
Sets the maximum size of a frame. The frame will still shrink to fit its content if smaller than this maximum size.

Can be used with [text](#newtext) frames to create dynamic text scaling (with [DCEI.SetTextFontSizeMin](Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemin)/[DCEI.SetTextFontSizeMax](Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemax)).
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `width` the new maximum width of the frame.
- <i>float</i> `height` the new maximum height of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local label = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetMaxSize(label, 100, 48)

local text = "Some text we want to wrap."
DCEI.SetText(label, text)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameMaxWidth(Transform ui, float width) {void-SetFrameMaxWidthTransform-ui-float-width}
```cs
void SetFrameMaxWidth(Transform ui, float width)
```
#### Description
[](description-start)
Sets the maximum width of a frame. The frame will still expand to fit its content if larger than this maximum width.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `width` the new maximum width of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetFrameMinWidth(frame, 100)
DCEI.SetBackgroundImageColor(frame, 0, 0, 1, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameMaxHeight(Transform ui, float height) {void-SetFrameMaxHeightTransform-ui-float-height}
```cs
void SetFrameMaxHeight(Transform ui, float height)
```
#### Description
[](description-start)
Sets the maximum height of a frame. The frame will still expand to fit its content if larger than this maximum height.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `height` the new maximum height of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetFrameMaxHeight(frame, 100)
DCEI.SetBackgroundImageColor(frame, 0, 0, 1, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameSize(Transform ui, float width, float height) {void-SetFrameSizeTransform-ui-float-width-float-height}
```cs
void SetFrameSize(Transform ui, float width, float height)
```
#### Description
[](description-start)
Sets the absolute size of a frame that will not expand/shrink to accommodate its children.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>float</i> `width` the new width of the frame.
- <i>float</i> `height` the new height of the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImageColor(frame, 0, 0, 1, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameWidth(Transform ui, float width) {void-SetFrameWidthTransform-ui-float-width}
```cs
void SetFrameWidth(Transform ui, float width)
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

## void SetFrameHeight(Transform ui, float height) {void-SetFrameHeightTransform-ui-float-height}
```cs
void SetFrameHeight(Transform ui, float height)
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

## void FlipFrameHorizontal(Transform ui) {void-FlipFrameHorizontalTransform-ui}
```cs
void FlipFrameHorizontal(Transform ui)
```
#### Description
[](description-start)
Flips the given UI frame and its children horizontally. Does not work on the root UI.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to flip.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.UseImageSizeRatio(frame, 1)
DCEI.FlipHorizontal(frame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void FlipFrameVertical(Transform ui) {void-FlipFrameVerticalTransform-ui}
```cs
void FlipFrameVertical(Transform ui)
```
#### Description
[](description-start)
Flips the given UI frame and its children vertically. Does not work on the root UI.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to flip.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.UseImageSizeRatio(frame, 1)
DCEI.FlipVertical(frame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameMatchParent(Transform ui, bool matchWidth, bool matchHeight) {void-SetFrameMatchParentTransform-ui-bool-matchWidth-bool-matchHeight}
```cs
void SetFrameMatchParent(Transform ui, bool matchWidth, bool matchHeight)
```
#### Description
[](description-start)
Sets the dimensions of a UI frame to match that of its parent.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>boolean</i> `matchWidth` whether to set the frame's width to that of its parent.
- <i>boolean</i> `matchHeight` whether to set the frame's height to that of its parent.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local fullscreen_mask = DCEI.NewFrame(DCEI.GetUiRoot())

DCEI.SetMatchParent(fullscreen_mask, true, true)
DCEI.SetBackgroundImageColor(fullscreen_mask, 0, 0, 0, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFramePadding(Transform ui, float padding) {void-SetFramePaddingTransform-ui-float-padding}
```cs
void SetFramePadding(Transform ui, float padding)
```
#### Description
[](description-start)
Sets the padding for a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set padding for.
- *float* `padding` the padding to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetPadding(frame1, 20)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

