<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Custom UI (6/8)](#trigger-api-referencedcei-functionscustom-ui-68)
  * [void SetFrameImageFillAmountExpression(Transform ui, string expression, bool inverse)](#void-setframeimagefillamountexpressiontransform-ui-string-expression-bool-inverse)
  * [void SetFrameWidthExpression(Transform ui, string expression)](#void-setframewidthexpressiontransform-ui-string-expression)
  * [void SetFrameHeightExpression(Transform ui, string expression)](#void-setframeheightexpressiontransform-ui-string-expression)
  * [void SetFrameImageColor(Transform ui, ColorRGBA color)](#void-setframeimagecolortransform-ui-colorrgba-color)
  * [void SetFrameImageColorRGBA(Transform ui, ColorRGBA color)](#void-setframeimagecolorrgbatransform-ui-colorrgba-color)
  * [void SetFrameImageColorExpression(Transform ui, string r, string g, string b, string a)](#void-setframeimagecolorexpressiontransform-ui-string-r-string-g-string-b-string-a)
  * [void SetFrameImageGrayScale(Transform ui, bool isGrayScale)](#void-setframeimagegrayscaletransform-ui-bool-isgrayscale)
  * [void SetFrameTooltipText(Transform ui, string text)](#void-setframetooltiptexttransform-ui-string-text)
  * [void SetFrameTooltipOffset(int offset)](#void-setframetooltipoffsetint-offset)
  * [void SetFrameTooltipStyle(int style)](#void-setframetooltipstyleint-style)
  * [void SetFrameTooltipPosition(int position)](#void-setframetooltippositionint-position)
  * [void SetFrameTooltipImage(string name)](#void-setframetooltipimagestring-name)
  * [void SetFrameTooltipFontSize(int size)](#void-setframetooltipfontsizeint-size)
  * [void SetFrameTooltipPadding(int left, int right, int top, int bottom)](#void-setframetooltippaddingint-left-int-right-int-top-int-bottom)
  * [void SetFrameTooltipMaxWidth(int width)](#void-setframetooltipmaxwidthint-width)
  * [void SetFrameTooltipTextColor(ColorRGB color)](#void-setframetooltiptextcolorcolorrgb-color)
  * [void SetFrameTooltipTextColorRGB(ColorRGB color)](#void-setframetooltiptextcolorrgbcolorrgb-color)
  * [void SetButtonFrameClickSound(Transform ui, string path)](#void-setbuttonframeclicksoundtransform-ui-string-path)
  * [void SetButtonFrameEnable(Transform ui, bool enable)](#void-setbuttonframeenabletransform-ui-bool-enable)
  * [void SetButtonFrameDisabledImage(Transform ui, string name)](#void-setbuttonframedisabledimagetransform-ui-string-name)
  * [void SetFrameRotation(Transform ui, float degrees)](#void-setframerotationtransform-ui-float-degrees)
  * [void SetFrameRotation3D(Transform ui, float x, float y, float z)](#void-setframerotation3dtransform-ui-float-x-float-y-float-z)
  * [void BindUnitData(string name, unit unit)](#void-bindunitdatastring-name-unit-unit)
  * [void BindLuaTable(string name, object value)](#void-bindluatablestring-name-object-value)
  * [bool IsFrameActive(Transform ui)](#bool-isframeactivetransform-ui)
  * [void SetFrameActive(Transform ui, bool value)](#void-setframeactivetransform-ui-bool-value)
  * [void SetFrameBlockInput(Transform ui, bool value)](#void-setframeblockinputtransform-ui-bool-value)
  * [void AttachFrameToUnit(Transform ui, unit unit, UnitLabelOptions options, bool useCurrentUiRoot)](#void-attachframetounittransform-ui-unit-unit-unitlabeloptions-options-bool-usecurrentuiroot)
  * [void SetMouseCursorFrame(Transform ui)](#void-setmousecursorframetransform-ui)
  * [void SetMouseCursorFrameForPlayer(int player, Transform ui)](#void-setmousecursorframeforplayerint-player-transform-ui)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Custom UI (6/8) {Trigger-API-ReferenceDCEI-FunctionsCustom-UI-68}

[](overview-start)

[](overview-end)

## void SetFrameImageFillAmountExpression(Transform ui, string expression, bool inverse) {void-SetFrameImageFillAmountExpressionTransform-ui-string-expression-bool-inverse}
```cs
void SetFrameImageFillAmountExpression(Transform ui, string expression, bool inverse)
```
#### Description
[](description-start)
Sets the fill amount for the background image. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image fill amount for.
- *string* `expression` an expression for the fill amount (between 0 and 1).
- *bool* `inverse` if true, inverts the fill amount (does 1-expression).
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data = {fill = 0.7}
DCEI.BindData("data", data)

local data_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(data_frame, 100, 100)
DCEI.SetBackgroundImage(data_frame, "airship_onMap")
DCEI.SetBackgroundImageFillAmountExpression(data_frame, "data.fill", false)

local unit_frame = DCEI.NewFrame(vstack)
DCEI.SetBackgroundImage(unit_frame, "quest_page_progression_fill")
DCEI.SetSize(unit_frame, 100, 10)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)
DCEI.SetBackgroundImageFillAmountExpression(unit_frame, "selected.Health.Fraction", false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
- [SetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [GetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
- [SetBackgroundImageFillHorizontal()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
- [SetBackgroundImageFillVertical()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
- [SetBackgroundImageFillRadial()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
- [SetBackgroundImageFillOrigin()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

## void SetFrameWidthExpression(Transform ui, string expression) {void-SetFrameWidthExpressionTransform-ui-string-expression}
```cs
void SetFrameWidthExpression(Transform ui, string expression)
```
#### Description
[](description-start)
Sets the width of a UI frame. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the width for.
- *string* `expression` an expression for the width.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data_frame = DCEI.NewFrame(vstack)
DCEI.SetBackgroundImageColor(data_frame, 0.5, 0, 1, 1)

local data = {width = 100, height = 100}
DCEI.BindData("data", data)
DCEI.SetWidthExpression(data_frame, "data.width")
DCEI.SetHeightExpression(data_frame, "data.height")

local unit_frame = DCEI.NewFrame(vstack)
DCEI.SetBackgroundImageColor(unit_frame, 0, 1, 0.5, 1)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)
DCEI.SetWidthExpression(unit_frame, "selected.Health.Max")
DCEI.SetHeightExpression(unit_frame, "selected.Health.Current")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

## void SetFrameHeightExpression(Transform ui, string expression) {void-SetFrameHeightExpressionTransform-ui-string-expression}
```cs
void SetFrameHeightExpression(Transform ui, string expression)
```
#### Description
[](description-start)
Sets the height of a UI frame. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the height for.
- *string* `expression` an expression for the height.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data_frame = DCEI.NewFrame(vstack)
DCEI.SetBackgroundImageColor(data_frame, 0.5, 0, 1, 1)

local data = {width = 100, height = 100}
DCEI.BindData("data", data)
DCEI.SetWidthExpression(data_frame, "data.width")
DCEI.SetHeightExpression(data_frame, "data.height")

local unit_frame = DCEI.NewFrame(vstack)
DCEI.SetBackgroundImageColor(unit_frame, 0, 1, 0.5, 1)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)
DCEI.SetWidthExpression(unit_frame, "selected.Health.Max")
DCEI.SetHeightExpression(unit_frame, "selected.Health.Current")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

## void SetFrameImageColor(Transform ui, ColorRGBA color) {void-SetFrameImageColorTransform-ui-ColorRGBA-color}
```cs
void SetFrameImageColor(Transform ui, ColorRGBA color)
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

## void SetFrameImageColorRGBA(Transform ui, ColorRGBA color) {void-SetFrameImageColorRGBATransform-ui-ColorRGBA-color}
```cs
void SetFrameImageColorRGBA(Transform ui, ColorRGBA color)
```
**:warning:Warning:warning::** This api was deprecated at 7/18/2022, and will be removed after 90 days.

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

## void SetFrameImageColorExpression(Transform ui, string r, string g, string b, string a) {void-SetFrameImageColorExpressionTransform-ui-string-r-string-g-string-b-string-a}
```cs
void SetFrameImageColorExpression(Transform ui, string r, string g, string b, string a)
```
#### Description
[](description-start)
Applies a tint color to the frame using RGBA values (valid values are between 0 and 1). Note that frames without background images can be tinted a solid color. Alpha 1 is completely opaque, alpha 0 is completely transparent. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to tint.
- <i>float</i> `r` an expression for the red value of the tint color (between 0 and 1).
- <i>float</i> `g` an expression for the green value of the tint color (between 0 and 1).
- <i>float</i> `b` an expression for the blue value of the tint color (between 0 and 1).
- <i>float</i> `a` an expression for the alpha value of the tint color (between 0 and 1).
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data = {bg_color = {r = 0.5, g = 0, b = 1, a = 1}}
DCEI.BindData("data", data)

local data_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(data_frame, 200, 100)
DCEI.SetBackgroundImageColorExpression(data_frame, "data.bg_color.r", "data.bg_color.g", "data.bg_color.b", "data.bg_color.a")

local unit_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(unit_frame, 200, 100)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)

local rgbval = "selected.Health.Fraction"
DCEI.SetBackgroundImageColorExpression(unit_frame, rgbval, rgbval, rgbval, rgbval)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

## void SetFrameImageGrayScale(Transform ui, bool isGrayScale) {void-SetFrameImageGrayScaleTransform-ui-bool-isGrayScale}
```cs
void SetFrameImageGrayScale(Transform ui, bool isGrayScale)
```
#### Description
[](description-start)
Sets if the background image is rendered in gray scale for a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image gray scale for.
- *bool* `isGrayScale` if true, renders the background image in gray scale. The default value is false for newly created frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageGrayScale(frame, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameTooltipText(Transform ui, string text) {void-SetFrameTooltipTextTransform-ui-string-text}
```cs
void SetFrameTooltipText(Transform ui, string text)
```
#### Description
[](description-start)
Sets the tooltip text for a UI frame. Child frame tooltips will display over parent frame tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the tooltip text for.
- *string* `text` the text of the tooltip.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipOffset(int offset) {void-SetFrameTooltipOffsetint-offset}
```cs
void SetFrameTooltipOffset(int offset)
```
#### Description
[](description-start)
Sets the tooltip offset from the cursor. This will affect all tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `offset` the offset from the cursor. Negative numbers will cause the tooltip to flicker.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipOffset(100)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipStyle(int style) {void-SetFrameTooltipStyleint-style}
```cs
void SetFrameTooltipStyle(int style)
```
#### Description
[](description-start)
Sets the tooltip style. This will affect all tooltips. By default, tooltips are displayed next to the cursor.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `style` the style. A value of `0` will display the tooltip next to the cursor (default). A value of `1` will display the tooltip next to the frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipStyle(1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipPosition(int position) {void-SetFrameTooltipPositionint-position}
```cs
void SetFrameTooltipPosition(int position)
```
#### Description
[](description-start)
Sets the tooltip position. This will affect all tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `position` the position of the tooltip. A value of `0` will display the tooltip to the right of the frame. A value of `1` will display the tooltip at the top.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipPosition(1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipImage(string name) {void-SetFrameTooltipImagestring-name}
```cs
void SetFrameTooltipImage(string name)
```
#### Description
[](description-start)
Sets a background image for tooltips. This will affect all tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the name of the background image.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipBackgroundImage("airship_onMap")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipFontSize(int size) {void-SetFrameTooltipFontSizeint-size}
```cs
void SetFrameTooltipFontSize(int size)
```
#### Description
[](description-start)
Sets the tooltip font size. This will affect all tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `size` the font size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipFontSize(50)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipPadding(int left, int right, int top, int bottom) {void-SetFrameTooltipPaddingint-left-int-right-int-top-int-bottom}
```cs
void SetFrameTooltipPadding(int left, int right, int top, int bottom)
```
#### Description
[](description-start)
Sets the tooltip padding. This will affect all tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `left` the left padding.
- *int* `right` the right padding.
- *int* `top` the top padding.
- *int* `bottom` the bottom padding.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipPadding(30, 30, 30, 30)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipMaxWidth()](#settooltipmaxwidth)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipMaxWidth(int width) {void-SetFrameTooltipMaxWidthint-width}
```cs
void SetFrameTooltipMaxWidth(int width)
```
#### Description
[](description-start)
Sets the tooltip max width. Tooltip text that exceeds this width will wrap. This will affect all tooltips.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `width` the max width.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetTooltipText(frame, "Frame 1")
DCEI.SetTooltipFontSize(50)
DCEI.SetTooltipMaxWidth(100)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTooltipText()](#settooltiptext)
- [SetTooltipOffset()](#settooltipoffset)
- [SetTooltipStyle()](#settooltipstyle)
- [SetTooltipPosition()](#settooltipposition)
- [SetTooltipBackgroundImage()](#settooltipbackgroundimage)
- [SetTooltipFontSize()](#settooltipfontsize)
- [SetTooltipPadding()](#settooltippadding)
- [SetTooltipTextColor()](#settooltiptextcolor)
[](extra-section-end)

## void SetFrameTooltipTextColor(ColorRGB color) {void-SetFrameTooltipTextColorColorRGB-color}
```cs
void SetFrameTooltipTextColor(ColorRGB color)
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

## void SetFrameTooltipTextColorRGB(ColorRGB color) {void-SetFrameTooltipTextColorRGBColorRGB-color}
```cs
void SetFrameTooltipTextColorRGB(ColorRGB color)
```
**:warning:Warning:warning::** This api was deprecated at 7/18/2022, and will be removed after 90 days.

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

## void SetButtonFrameClickSound(Transform ui, string path) {void-SetButtonFrameClickSoundTransform-ui-string-path}
```cs
void SetButtonFrameClickSound(Transform ui, string path)
```
#### Description
[](description-start)
Sets the click sound for the given button.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button.
- *string* `path` the sound file.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.SetButtonClickSound(button, "ancienttree_ability_01")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetButtonFrameEnable(Transform ui, bool enable) {void-SetButtonFrameEnableTransform-ui-bool-enable}
```cs
void SetButtonFrameEnable(Transform ui, bool enable)
```
#### Description
[](description-start)
Enables or disables a button. Disabled buttons don't accept mouse input and have their background image tinted darker unless given a [disabled button background image](Trigger-API-Reference-DCEI-Functions-Custom-UI3#setdisabledbuttonbackgroundimage).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button frame.
- *bool* `enable` if true, enables the button. This is true by default for newly created buttons.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.EnableButton(button, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetButtonFrameDisabledImage(Transform ui, string name) {void-SetButtonFrameDisabledImageTransform-ui-string-name}
```cs
void SetButtonFrameDisabledImage(Transform ui, string name)
```
#### Description
[](description-start)
Sets the background image for a button while it is disabled.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button frame.
- *string* `name` the name of the background image.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.EnableButton(button, false)
DCEI.SetDisabledButtonBackgroundImage(button, "airship_onMap")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameRotation(Transform ui, float degrees) {void-SetFrameRotationTransform-ui-float-degrees}
```cs
void SetFrameRotation(Transform ui, float degrees)
```
#### Description
[](description-start)
Sets the rotation for a UI frame and its children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to rotate.
- *float* `degrees` the degrees to rotate counterclockwise. Negative values will cause clockwise rotation.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImageColor(frame, 1, 0, 1, 0.5)
DCEI.SetRotation(frame, 45)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameRotation3D(Transform ui, float x, float y, float z) {void-SetFrameRotation3DTransform-ui-float-x-float-y-float-z}
```cs
void SetFrameRotation3D(Transform ui, float x, float y, float z)
```
#### Description
[](description-start)
Rotates a frame and its children in 3D space. ```DCEI.SetRotation3D(ui, 0, 180, 0)``` will flip an image horizontally.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to rotate.
- <i>float</i> `x` the angle to rotate the frame in the "x" plane.
- <i>float</i> `y` the angle to rotate the frame in the "y" plane.
- <i>float</i> `z` the angle to rotate the frame in the "z" plane.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local big_hand = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(big_hand, "pointy_finger")
DCEI.SetSize(big_hand, 108, 87)
DCEI.SetRotation3D(big_hand, 0, 180, 0)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void BindUnitData(string name, unit unit) {void-BindUnitDatastring-name-unit-unit}
```cs
void BindUnitData(string name, unit unit)
```
#### Description
[](description-start)
Bind a given unit to a key, allowing the unit's attributes to be accessed by expressions. Data bound values can be formatted to specific decimal values by appending the expression such as `:F2`. DreamEditor also provides an additional specifier `:K` to format huge numbers as "xxxK", "xxxM" or "xxxB". The default parameter for `:K` is `:K2`. You can find more documentation [here](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-numeric-format-strings)
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the string to bind the unit to.
- *unit* `unit` the unit. Unit attributes list:

```
unit.Info.Icon
unit.Info.Name
unit.Health.Current
unit.Health.Max
unit.Health.Percentage
unit.Health.Fraction
unit.Health.Regeneration
unit.Shield.Current
unit.Shield.Max
unit.Shield.Percentage
unit.Shield.Fraction
unit.Shield.Regeneration
unit.Mana.Current
unit.Mana.Max
unit.Mana.Percentage
unit.Mana.Fraction
unit.Mana.Regeneration
unit.Ability.ability_name.CooldownRatio
unit.Ability.ability_name.MaxCharge
unit.Ability.ability_name.ChargeCount
unit.Expression.some_named_expression
```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- create and bind a unit
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)

local stats = {}
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())
stats.health_label = DCEI.NewText(vstack)

-- make it so that the healthbar shows <current HP>/<max HP>
DCEI.SetTextExpression(stats.health_label, "{selected.Health.Current}/{selected.Health.Max}")

-- damage unit every second
DCEI.TriggerAddTimerEventPeriodicIndefinite(
    function()
        DCEI.SetHealth(unit, DCEI.GetHealth(unit) - 1)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTextExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextexpression)
- [SetBackgroundImageExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimageexpression)
- [SetBackgroundImageGrayScaleExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagegrayscaleexpression)
- [SetEnableButtonExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setenablebuttonexpression)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [SetWidthExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setwidthexpression)
- [SetHeightExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setheightexpression)
- [SetBackgroundImageColorExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
[](extra-section-end)

## void BindLuaTable(string name, object value) {void-BindLuaTablestring-name-object-value}
```cs
void BindLuaTable(string name, object value)
```
#### Description
[](description-start)
Binds a lua table to a string, allowing the data inside to be accessed by expressions. Updating the bound table values will update any UI that reference these values in an expression. Some expressions evaluate `1` and `0` as `true` and `false`, respectively.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the string to bind the data to.
- *object* `value` the lua table.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- create and bind a data table
local data_table = {
    score = 0
}
DCEI.BindData("data", data_table)

-- create a new text frame and bind its text to the score variable
local label = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetTextExpression(label, "Score: {data.score}")

-- increment score every second
DCEI.TriggerAddTimerEventPeriodicIndefinite(
    function()
        data_table.score = data_table.score + 1 
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetTextExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextexpression)
- [SetBackgroundImageExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimageexpression)
- [SetBackgroundImageGrayScaleExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagegrayscaleexpression)
- [SetEnableButtonExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setenablebuttonexpression)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [SetWidthExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setwidthexpression)
- [SetHeightExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setheightexpression)
- [SetBackgroundImageColorExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
[](extra-section-end)

## bool IsFrameActive(Transform ui) {bool-IsFrameActiveTransform-ui}
```cs
bool IsFrameActive(Transform ui)
```
#### Description
[](description-start)
Returns whether the given UI frame is active.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to return the status of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImageColor(frame, 1, 0, 1, 0.5)

local is_active = DCEI.IsActive(frame)
DCEI.LogMessage(tostring(is_active))
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetActive()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#setactive)
[](extra-section-end)

## void SetFrameActive(Transform ui, bool value) {void-SetFrameActiveTransform-ui-bool-value}
```cs
void SetFrameActive(Transform ui, bool value)
```
#### Description
[](description-start)
Sets whether the given UI frame and its children are active. Inactive frames are not displayed.

Creating new UI frames under inactive parent frames can cause issues and should be avoided. You can use [DCEI.UpdateUi()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#updateui) to safely create new frames under inactive parents.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to set the status of.
- *bool* `value` if true, sets the frame to active. Newly created frames are active by default.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImageColor(frame, 1, 0, 1, 0.5)

DCEI.SetActive(frame, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameBlockInput(Transform ui, bool value) {void-SetFrameBlockInputTransform-ui-bool-value}
```cs
void SetFrameBlockInput(Transform ui, bool value)
```
#### Description
[](description-start)
Makes a UI frame block all input. Requires a [background image](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage) to be set (but it can be made [invisible](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolor)).
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to adjust.
- <i>boolean</i> `value` whether or not the frame blocks input.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local fullscreen_mask = DCEI.NewFrame(DCEI.GetUiRoot())

DCEI.SetMatchParent(fullscreen_mask, true)
DCEI.SetBackgroundImageColor(fullscreen_mask, 0, 0, 0, 0.5)
DCEI.SetBlockInput(fullscreen_mask, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void AttachFrameToUnit(Transform ui, unit unit, UnitLabelOptions options, bool useCurrentUiRoot) {void-AttachFrameToUnitTransform-ui-unit-unit-UnitLabelOptions-options-bool-useCurrentUiRoot}
```cs
void AttachFrameToUnit(Transform ui, unit unit, UnitLabelOptions options, bool useCurrentUiRoot)
```
#### Description
[](description-start)
Attaches a UI frame to a unit, useful for creating custom health and status bars.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to attach.
- <i>unit</i> `unit` the unit to attach the frame to.
- <i>table</i> `options` accepted values:
  - <i>table</i> `offset` as `{up = 0, front = 0, right = 0}`.
  - <i>boolean</i> `center_at_unit_origin` when true, uses the unit's origin point rather than status bar height for UI attachment.
- <i>boolean</i> `useCurrentUiRoot` (optional) when true, uses the existing UI root for the attached UI layer. Otherwise the attached UI will be rendered beneath UI root.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetText(frame, "Bob")

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)

local options = {
    offset = {up = 1.2},
    center_at_unit_origin = true
}

DCEI.AttachToUnit(frame, unit, options)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMouseCursorFrame(Transform ui) {void-SetMouseCursorFrameTransform-ui}
```cs
void SetMouseCursorFrame(Transform ui)
```
#### Description
[](description-start)
Using an UI to replace current cursor image
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to attach.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetText(frame, "Bob")

DCEI.SetMouseCursorFrame(frame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetMouseCursorFrameForPlayer(int player, Transform ui) {void-SetMouseCursorFrameForPlayerint-player-Transform-ui}
```cs
void SetMouseCursorFrameForPlayer(int player, Transform ui)
```
#### Description
[](description-start)
Set cursor image only for a specific player. Only useful in multiplayer.
[](description-end)

#### Parameters
[](parameters-start)
- <i>int</i> `player` player id
- <i>Transform</i> `ui` the frame to attach.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetText(frame, "Bob")

DCEI.SetMouseCursorFrame(1, frame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

