<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Custom UI (6/7)](#trigger-api-referencedcei-functionscustom-ui-67)
  * [void SetFrameTooltipStyle(int style)](#void-setframetooltipstyleint-style)
  * [void SetFrameTooltipPosition(int position)](#void-setframetooltippositionint-position)
  * [void SetFrameTooltipImage(string name)](#void-setframetooltipimagestring-name)
  * [void SetFrameTooltipFontSize(int size)](#void-setframetooltipfontsizeint-size)
  * [void SetFrameTooltipPadding(int left, int right, int top, int bottom)](#void-setframetooltippaddingint-left-int-right-int-top-int-bottom)
  * [void SetFrameTooltipMaxWidth(int width)](#void-setframetooltipmaxwidthint-width)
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
  * [void AttachOffscreenUnitIndicatorFrame(Transform ui, unit unit, Transform rotatingPointerChildFrame)](#void-attachoffscreenunitindicatorframetransform-ui-unit-unit-transform-rotatingpointerchildframe)
  * [void MoveFrameToTop(Transform ui)](#void-moveframetotoptransform-ui)
  * [void MoveFrameToBottom(Transform ui)](#void-moveframetobottomtransform-ui)
  * [void SetPauseButtonFrame(Transform ui)](#void-setpausebuttonframetransform-ui)
  * [void SetPauseMenuFrame(Transform ui)](#void-setpausemenuframetransform-ui)
  * [void ShowPauseMenuFrame()](#void-showpausemenuframe)
  * [void HidePauseMenuFrame()](#void-hidepausemenuframe)
  * [void SetPauseMenuFrameMusicButton(Transform ui)](#void-setpausemenuframemusicbuttontransform-ui)
  * [void SetPauseMenuFrameSoundButton(Transform ui)](#void-setpausemenuframesoundbuttontransform-ui)
  * [void SetPauseMenuFrameResumeButton(Transform ui)](#void-setpausemenuframeresumebuttontransform-ui)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Custom UI (6/7)

[](overview-start)

[](overview-end)

## void SetFrameTooltipStyle(int style)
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

## void SetFrameTooltipPosition(int position)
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

## void SetFrameTooltipImage(string name)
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

## void SetFrameTooltipFontSize(int size)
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

## void SetFrameTooltipPadding(int left, int right, int top, int bottom)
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

## void SetFrameTooltipMaxWidth(int width)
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

## void SetFrameTooltipTextColorRGB(ColorRGB color)
```cs
void SetFrameTooltipTextColorRGB(ColorRGB color)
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

## void SetButtonFrameClickSound(Transform ui, string path)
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
- [NewButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetButtonFrameEnable(Transform ui, bool enable)
```cs
void SetButtonFrameEnable(Transform ui, bool enable)
```
#### Description
[](description-start)
Enables or disables a button. Disabled buttons don't accept mouse input and have their background image tinted darker unless given a [disabled button background image](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setdisabledbuttonbackgroundimage).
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
- [NewButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

## void SetButtonFrameDisabledImage(Transform ui, string name)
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

## void SetFrameRotation(Transform ui, float degrees)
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

## void SetFrameRotation3D(Transform ui, float x, float y, float z)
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

## void BindUnitData(string name, unit unit)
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
- [SetTextExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextexpression)
- [SetBackgroundImageExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimageexpression)
- [SetBackgroundImageGrayScaleExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagegrayscaleexpression)
- [SetEnableButtonExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setenablebuttonexpression)
- [SetBackgroundImageFillAmountExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [SetWidthExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setwidthexpression)
- [SetHeightExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setheightexpression)
- [SetBackgroundImageColorExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
[](extra-section-end)

## void BindLuaTable(string name, object value)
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
- [SetTextExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextexpression)
- [SetBackgroundImageExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimageexpression)
- [SetBackgroundImageGrayScaleExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagegrayscaleexpression)
- [SetEnableButtonExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setenablebuttonexpression)
- [SetBackgroundImageFillAmountExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [SetWidthExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setwidthexpression)
- [SetHeightExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setheightexpression)
- [SetBackgroundImageColorExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
[](extra-section-end)

## bool IsFrameActive(Transform ui)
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
- [SetActive()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setactive)
[](extra-section-end)

## void SetFrameActive(Transform ui, bool value)
```cs
void SetFrameActive(Transform ui, bool value)
```
#### Description
[](description-start)
Sets whether the given UI frame and its children are active. Inactive frames are not displayed.

Creating new UI frames under inactive parent frames can cause issues and should be avoided. You can use [DCEI.UpdateUi()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#updateui) to safely create new frames under inactive parents.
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

## void SetFrameBlockInput(Transform ui, bool value)
```cs
void SetFrameBlockInput(Transform ui, bool value)
```
#### Description
[](description-start)
Makes a UI frame block all input. Requires a [background image](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage) to be set (but it can be made [invisible](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolor)).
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

## void AttachFrameToUnit(Transform ui, unit unit, UnitLabelOptions options, bool useCurrentUiRoot)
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

## void SetMouseCursorFrame(Transform ui)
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

## void SetMouseCursorFrameForPlayer(int player, Transform ui)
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

## void AttachOffscreenUnitIndicatorFrame(Transform ui, unit unit, Transform rotatingPointerChildFrame)
```cs
void AttachOffscreenUnitIndicatorFrame(Transform ui, unit unit, Transform rotatingPointerChildFrame)
```
#### Description
[](description-start)
Attaches a UI frame as an offscreen indicator to a unit. This frame will only be visible if the related unit is off screen for the viewing player.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to use as an offscreen indicator.
- *unit* `unit` the unit to attach the indicator to.
- *Transform* `rotatingPointerChildFrame` (optional) if set, this frame will rotate towards the direction of the offscreen unit.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 30, 30, 0, -1)
DCEI.Move(unit, 30, 0)

local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 1, 0.5)
DCEI.SetSize(frame, 100, 100)

local frame2 = DCEI.NewFrame(frame)
DCEI.SetBackgroundImage(frame2, "airship_onMap")
DCEI.SetSize(frame2, 100, 100)

DCEI.AttachOffscreenUnitIndicator(frame, unit, frame2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void MoveFrameToTop(Transform ui)
```cs
void MoveFrameToTop(Transform ui)
```
#### Description
[](description-start)
Moves a UI frame (and all of its parents) above all sibling UI frames.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to move to the top.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetHorizontalOffsetInParent(frame1, -50)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 0, 1)
    
local frame2 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame2, 200, 200)
DCEI.SetHorizontalOffsetInParent(frame2, 50)
DCEI.SetBackgroundImageColor(frame2, 0, 0, 1, 1)

DCEI.TriggerAddTimerEventElapsed(
    function()
        -- frame1 is moved above frame2, by default frame2 will overlap frame1
        DCEI.MoveToTop(frame1)
    end,
    1,
    true
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void MoveFrameToBottom(Transform ui)
```cs
void MoveFrameToBottom(Transform ui)
```
#### Description
[](description-start)
Moves a UI frame (and all of its parents) below all sibling UI frames.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to move to the bottom.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetHorizontalOffsetInParent(frame1, -50)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 0, 1)
    
local frame2 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame2, 200, 200)
DCEI.SetHorizontalOffsetInParent(frame2, 50)
DCEI.SetBackgroundImageColor(frame2, 0, 0, 1, 1)

DCEI.TriggerAddTimerEventElapsed(
  function()
        -- frame2 is moved below frame1, by default frame2 will overlap frame1
        DCEI.MoveToBottom(frame2)
    end,
    1,
    true
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetPauseButtonFrame(Transform ui)
```cs
void SetPauseButtonFrame(Transform ui)
```
#### Description
[](description-start)
Sets a button to be used as the game's pause button. Setting this will replace the default pause button in the top right corner (hiding the default UI).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button frame to set as the pause button.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.SetPauseButton(button)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
- [SetPauseMenu()](#setpausemenu)
[](extra-section-end)

## void SetPauseMenuFrame(Transform ui)
```cs
void SetPauseMenuFrame(Transform ui)
```
#### Description
[](description-start)
Sets a UI frame to be the pause menu, replacing the default pause menu UI and functionality.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to set as the pause menu.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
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
        DCEI.SetPauseMenuResumeButton(resume_button)
    end
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetPauseButton()](#setpausebutton)
- [ShowPauseMenu()](#showpausemenu)
- [HidePauseMenu()](#hidepausemenu)
- [SetPauseMenuCallback()](#setpausemenucallback)
- [SetPauseMenuResumeButton()](#setpausemenuresumebutton)
- [SetPauseMenuQuitButton()](#setpausemenuquitbutton)
- [SetPauseMenuRestartButton()](#setpausemenurestartbutton)
- [SetPauseMenuPlayLevelButton()](#setpausemenuplaylevelbutton)
- [SetPauseMenuSettingsButton()](#setpausemenusettingsbutton)
- [SuppressPauseMenuOnApplicationPause()](#suppresspausemenuonapplicationpause)
[](extra-section-end)

## void ShowPauseMenuFrame()
```cs
void ShowPauseMenuFrame()
```
#### Description
[](description-start)
Show current pause menu
[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void HidePauseMenuFrame()
```cs
void HidePauseMenuFrame()
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetPauseMenuFrameMusicButton(Transform ui)
```cs
void SetPauseMenuFrameMusicButton(Transform ui)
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

## void SetPauseMenuFrameSoundButton(Transform ui)
```cs
void SetPauseMenuFrameSoundButton(Transform ui)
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

## void SetPauseMenuFrameResumeButton(Transform ui)
```cs
void SetPauseMenuFrameResumeButton(Transform ui)
```
#### Description
[](description-start)
Sets the pause menu resume button. This button will exit the pause menu.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button to set as the resume button.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local button = DCEI.NewButton(DCEI.GetUiRoot())
DCEI.SetSize(button, 100, 100)
DCEI.SetPauseButton(button)

local menu = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetSize(menu, 400, 600)
DCEI.SetBackgroundImage(menu, "frame01_purple")

local resume = DCEI.NewButton(menu)
DCEI.SetSize(resume, 400, 200)
DCEI.SetPauseMenuResumeButton(resume)

local resume_text = DCEI.NewText(resume)
DCEI.SetText(resume_text, "Resume")

DCEI.SetPauseMenu(menu)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

