<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Custom UI (3/7)](#trigger-api-referencedcei-functionscustom-ui-37)
  * [Float2 GetScrollFrameScrollPosition2D(Transform ui)](#float2-getscrollframescrollposition2dtransform-ui)
  * [void SetScrollFrameScrollInertia(Transform ui, bool value)](#void-setscrollframescrollinertiatransform-ui-bool-value)
  * [void SetScrollFrameSCrollEnable(Transform ui, bool value)](#void-setscrollframescrollenabletransform-ui-bool-value)
  * [void SetScrollFrameScrollEnable(Transform ui, bool value)](#void-setscrollframescrollenabletransform-ui-bool-value)
  * [void SetScrollFrameScrollDecelerationRate(Transform ui, float value)](#void-setscrollframescrolldecelerationratetransform-ui-float-value)
  * [void SetScrollFrameScrollContentAlignment(Transform ui, string value)](#void-setscrollframescrollcontentalignmenttransform-ui-string-value)
  * [void SetTextFrameRtlSupport(Transform text, bool value)](#void-settextframertlsupporttransform-text-bool-value)
  * [void SetTextFrameAlignment(Transform text, string alignment)](#void-settextframealignmenttransform-text-string-alignment)
  * [void SetTextFrameWrapping(Transform text, bool enable)](#void-settextframewrappingtransform-text-bool-enable)
  * [void SetTextFrameOverflow(Transform text, bool enable)](#void-settextframeoverflowtransform-text-bool-enable)
  * [void SetTextFrameText(Transform text, string content)](#void-settextframetexttransform-text-string-content)
  * [void SetTextFrameTextExpression(Transform text, string content)](#void-settextframetextexpressiontransform-text-string-content)
  * [void SetTextFrameFontSize(Transform text, float size)](#void-settextframefontsizetransform-text-float-size)
  * [void SetTextFrameFontSizeMin(Transform text, float size)](#void-settextframefontsizemintransform-text-float-size)
  * [void SetTextFrameFontSizeMax(Transform text, float size)](#void-settextframefontsizemaxtransform-text-float-size)
  * [void SetTextFrameColorRGB(Transform text, ColorRGB color)](#void-settextframecolorrgbtransform-text-colorrgb-color)
  * [void SetTextFrameOutline(Transform text, bool outline)](#void-settextframeoutlinetransform-text-bool-outline)
  * [void SetTextFrameShadow(Transform text, bool enableShadow)](#void-settextframeshadowtransform-text-bool-enableshadow)
  * [void SetTextFrameOutlineOutside(Transform text, bool outside)](#void-settextframeoutlineoutsidetransform-text-bool-outside)
  * [void SetTextFrameOutlineColorRGBA(Transform text, ColorRGBA color)](#void-settextframeoutlinecolorrgbatransform-text-colorrgba-color)
  * [void SetTextFrameOutlineWidth(Transform text, float width)](#void-settextframeoutlinewidthtransform-text-float-width)
  * [void SetTextFrameOutlineSoftness(Transform text, float softness)](#void-settextframeoutlinesoftnesstransform-text-float-softness)
  * [void SetTextFrameShadowWidth(Transform text, float width)](#void-settextframeshadowwidthtransform-text-float-width)
  * [void SetTextFrameShadowColorRGBA(Transform text, ColorRGBA color)](#void-settextframeshadowcolorrgbatransform-text-colorrgba-color)
  * [void SetTextFrameShadowSoftness(Transform text, float softness)](#void-settextframeshadowsoftnesstransform-text-float-softness)
  * [void SetTextFrameShadowDirection(Transform text, float x, float y)](#void-settextframeshadowdirectiontransform-text-float-x-float-y)
  * [string GetInputFrameText(Transform text)](#string-getinputframetexttransform-text)
  * [void SetInputFrameText(Transform text, string content)](#void-setinputframetexttransform-text-string-content)
  * [void SetInputFrameFontSize(Transform text, float size)](#void-setinputframefontsizetransform-text-float-size)
  * [void SetInputFrameColorRGB(Transform text, ColorRGB color)](#void-setinputframecolorrgbtransform-text-colorrgb-color)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Custom UI (3/7)

[](overview-start)
## See Also
- [Trigger API Reference\DCEI Functions\Custom UI (1/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0)
- [Trigger API Reference\DCEI Functions\Custom UI (2/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1)
- [Trigger API Reference\DCEI Functions\Custom UI (4/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3)
[](overview-end)

## Float2 GetScrollFrameScrollPosition2D(Transform ui)
```cs
Float2 GetScrollFrameScrollPosition2D(Transform ui)
```
#### Description
[](description-start)
Returns the position of a [Scroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll) frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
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

local scroll_pos = DCEI.GetScrollPosition2D(scroll)
DCEI.LogMessage("Scroll X position: " .. scroll_pos.x .. "\nScroll Y position: " .. scroll_pos.y)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)
- [SetScrollPosition2D()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollposition2d)
[](extra-section-end)

## void SetScrollFrameScrollInertia(Transform ui, bool value)
```cs
void SetScrollFrameScrollInertia(Transform ui, bool value)
```
#### Description
[](description-start)
Sets the inertia for a scroll frame. This is supported for all scroll frame types.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
- *bool* `value` if true, the frame's content will decelerate instead of stopping when scrolling stops. This is true by default for newly created scroll frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll = DCEI.NewScroll(DCEI.GetUiRoot())
DCEI.SetSize(scroll, 500, 500)
DCEI.SetBackgroundImageColor(scroll, 1, 0, 0, 0.3)
DCEI.SetScrollInertia(scroll, false)

local content = DCEI.GetScrollContent(scroll)
local big_content = DCEI.NewFrame(content)
DCEI.SetSize(big_content, 1000, 1000)
DCEI.SetBackgroundImageColor(big_content, 0, 0, 1, 0.4)

local small_content = DCEI.NewFrame(content)
DCEI.SetSize(small_content, 100, 100)
DCEI.SetBackgroundImageColor(small_content, 0, 1, 0, 0.4)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)
- [SetScrollDecelerationRate()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrolldecelerationrate)
[](extra-section-end)

## void SetScrollFrameSCrollEnable(Transform ui, bool value)
```cs
void SetScrollFrameSCrollEnable(Transform ui, bool value)
```
**Warning:** This api was deprecated at 7/11/2022, and will be removed after 90 days.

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

## void SetScrollFrameScrollEnable(Transform ui, bool value)
```cs
void SetScrollFrameScrollEnable(Transform ui, bool value)
```
#### Description
[](description-start)
Sets whether scrolling is enabled. This is supported for all scroll frame types.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
- *bool* `value` if true, enables scrolling for the scroll element. This is true by default for newly created scroll frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll = DCEI.NewScroll(DCEI.GetUiRoot())
DCEI.SetSize(scroll, 500, 500)
DCEI.SetBackgroundImageColor(scroll, 1, 0, 0, 0.3)
DCEI.SetEnableScroll(scroll, false)

local content = DCEI.GetScrollContent(scroll)
local big_content = DCEI.NewFrame(content)
DCEI.SetSize(big_content, 1000, 1000)
DCEI.SetBackgroundImageColor(big_content, 0, 0, 1, 0.4)

local small_content = DCEI.NewFrame(content)
DCEI.SetSize(small_content, 100, 100)
DCEI.SetBackgroundImageColor(small_content, 0, 1, 0, 0.4)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll))
[](extra-section-end)

## void SetScrollFrameScrollDecelerationRate(Transform ui, float value)
```cs
void SetScrollFrameScrollDecelerationRate(Transform ui, float value)
```
#### Description
[](description-start)
Sets the deceleration rate for scroll inertia. A value of 0 will cause instant deceleration (equivalent to setting the inertia to false). Values between 0 and 1 will cause deceleration. A value of 1 will cause no deceleration. A value greater than 1 will cause acceleration. A negative value will break the scroll element. This is supported for all scroll frame types.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
- *float* `value` the scroll deceleration rate. 
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll = DCEI.NewScroll(DCEI.GetUiRoot())
DCEI.SetSize(scroll, 500, 500)
DCEI.SetBackgroundImageColor(scroll, 1, 0, 0, 0.3)
DCEI.SetScrollDecelerationRate(scroll, 0.5)

local content = DCEI.GetScrollContent(scroll)
local big_content = DCEI.NewFrame(content)
DCEI.SetSize(big_content, 1000, 1000)
DCEI.SetBackgroundImageColor(big_content, 0, 0, 1, 0.4)

local small_content = DCEI.NewFrame(content)
DCEI.SetSize(small_content, 100, 100)
DCEI.SetBackgroundImageColor(small_content, 0, 1, 0, 0.4)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)
- [SetScrollInertia()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollinertia
[](extra-section-end)

## void SetScrollFrameScrollContentAlignment(Transform ui, string value)
```cs
void SetScrollFrameScrollContentAlignment(Transform ui, string value)
```
#### Description
[](description-start)
Sets the alignment for scroll content. The value determines where the initial display location of the scroll content is.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the scroll frame (not the scroll content frame).
- *string* `value` the alignment. Possible values:
```
HScroll: left (default), right
VScroll: top (default), bottom
Scroll: left, right, top, bottom, (top|bottom)-(left|right)
```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vscroll_frame = DCEI.NewVScroll(DCEI.GetUiRoot())
DCEI.SetSize(vscroll_frame, 200, 500)
DCEI.SetScrollContentAlignment(vscroll_frame, "right")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)
[](extra-section-end)

## void SetTextFrameRtlSupport(Transform text, bool value)
```cs
void SetTextFrameRtlSupport(Transform text, bool value)
```
#### Description
[](description-start)
Sets RTL (right to left) support for a text frame. When true, this text will be displayed from right-to-left when using RTL languages (such as Arabic). You typically want to disable this for numeric text, which is still displayed as left-to-right in such languages. This is enabled by default on all text frames.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *bool* `value` if true, enables RTL support.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local text_frame = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetTextRtlSupport(text_frame, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameAlignment(Transform text, string alignment)
```cs
void SetTextFrameAlignment(Transform text, string alignment)
```
#### Description
[](description-start)
Sets the text alignment for a text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *string* `alignment` the text alignment. Possible values:
```
start, end, top, bottom, (top|bottom)-(start|end)
```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetSize(text_frame, 200, 100)
DCEI.SetTextAlignment(text_frame, "end")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameWrapping(Transform text, bool enable)
```cs
void SetTextFrameWrapping(Transform text, bool enable)
```
#### Description
[](description-start)
Sets text wrapping for a text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *bool* `enable` if true, enables text wrapping. This is true by default for newly created text frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetSize(text_frame, 200, 100)
DCEI.SetTextWrapping(text_frame, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameOverflow(Transform text, bool enable)
```cs
void SetTextFrameOverflow(Transform text, bool enable)
```
#### Description
[](description-start)
Sets text overflow for a text frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *bool* `enable` if true, enables text overflow. This is true by default for newly created text frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text Overflow Example")
DCEI.SetSize(text_frame, 200, 40)
DCEI.SetTextOverflow(text_frame, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameText(Transform text, string content)
```cs
void SetTextFrameText(Transform text, string content)
```
#### Description
[](description-start)
Sets the text of a text frame. Supports rich text tags (see: http://digitalnativestudios.com/textmeshpro/docs/rich-text/). Use `\n` for newline.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `text` the text frame to set the text of.
- <i>string</i> `content` the text to set. Supports rich text.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local text = "Here's some <b>RICH</b> text!" .. "\n" .. 
  "And here's some <size=50%>small</size> text." .. "\n" .. 
  "<color=blue>And here's some blue text.</color>"

local label = DCEI.NewText(DCEI.GetUiRoot())
DCEI.SetText(label, text)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameTextExpression(Transform text, string content)
```cs
void SetTextFrameTextExpression(Transform text, string content)
```
#### Description
[](description-start)
Sets a text expression in a text frame. Unlike other UI expressions, text expressions must be surrounded with curly brackets `{}`. These brackets are used so the expression string can be concatenated with regular text.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `text` the text frame to set the text of.
- <i>string</i> `content` the text to set. Supports the following parameters from bound units:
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

Data bound values can be formatted to specific decimal values by appending the expression such as `:F2`.
(You can find more documentation [here](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-numeric-format-strings))
[](parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
-- unit binding for expressions
local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)

local stats = {}
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())
stats.health_label = DCEI.NewText(vstack)
stats.mana_regen_label = DCEI.NewText(vstack)

-- make it so that the healthbar shows <current HP>/<max HP>
DCEI.SetTextExpression(stats.health_label, "{selected.Health.Current}/{selected.Health.Max}")
    
-- assuming the selected unit's mana regeneration is 1.228
-- this expression will display 1.2
DCEI.SetTextExpression(stats.mana_regen_label, "{selected.Mana.Regeneration:F1}")
-- this expression will display 1.23
DCEI.SetTextExpression(stats.mana_regen_label, "{selected.Mana.Regeneration:F2}")

-- data binding for expressions
local data_table = {text = "data bound label"}
DCEI.BindData("data", data_table)

local data_binding = DCEI.NewText(vstack)
DCEI.SetTextExpression(data_binding, "{data.text}")
```

DreamEditor also provides an additional specifier `:K` to format huge numbers as "xxxK", "xxxM" or "xxxB". The default parameter for `:K` is `:K2`.

```LUA
-- assuming the selected unit's max health is 1000000
-- this expression will display 1M
DCEI.SetTextExpression(stats.health_label, "{selected.Health.Max:K0}")
-- this expression will display 1.0M
DCEI.SetTextExpression(stats.health_label, "{selected.Health.Max:K1}")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
- [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

## void SetTextFrameFontSize(Transform text, float size)
```cs
void SetTextFrameFontSize(Transform text, float size)
```
#### Description
[](description-start)
Sets the font size for a text frame. The default font size is 22.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `size` the new text size.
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
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameFontSizeMin(Transform text, float size)
```cs
void SetTextFrameFontSizeMin(Transform text, float size)
```
#### Description
[](description-start)
Sets a minimum font size for a text frame. To enable dynamic font sizing, a text frame needs a minium and maximum font size and either a maximum height or width. Does not work if there is a set font size. 
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `size` the new minimum text size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)
    
local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetTextFontSizeMin(text_frame, 10)
DCEI.SetTextFontSizeMax(text_frame, 30)
DCEI.SetSize(text_frame, 50, 30)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameFontSizeMax(Transform text, float size)
```cs
void SetTextFrameFontSizeMax(Transform text, float size)
```
#### Description
[](description-start)
Sets a maximum font size for a text frame. To enable dynamic font sizing, a text frame needs a minium and maximum font size and either a maximum height or width. Does not work if there is a set font size. 
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `size` the new maximum text size.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)
    
local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetTextFontSizeMin(text_frame, 10)
DCEI.SetTextFontSizeMax(text_frame, 30)
DCEI.SetSize(text_frame, 100, 30)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameColorRGB(Transform text, ColorRGB color)
```cs
void SetTextFrameColorRGB(Transform text, ColorRGB color)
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

## void SetTextFrameOutline(Transform text, bool outline)
```cs
void SetTextFrameOutline(Transform text, bool outline)
```
#### Description
[](description-start)
Sets the outline for a text frame's text.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *bool* `outline` if true, enables the text outline. This is true by default for newly created text frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetSize(text_frame, 200, 100)
DCEI.SetTextOutline(text_frame, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameShadow(Transform text, bool enableShadow)
```cs
void SetTextFrameShadow(Transform text, bool enableShadow)
```
#### Description
[](description-start)
Sets the shadow for a text frame's text. Disabling the text shadow will also disable the outline.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *bool* `enableShadow` if true, enables the text shadow. This is true by default for newly created text frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetSize(text_frame, 200, 100)
DCEI.SetTextShadow(text_frame, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameOutlineOutside(Transform text, bool outside)
```cs
void SetTextFrameOutlineOutside(Transform text, bool outside)
```
#### Description
[](description-start)
Sets the outline for a text frame's text.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *bool* `outside` if true, enables the text's outside outline. This is true by default for newly created text frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame, 1, 1, 0, 0.5)

local text_frame = DCEI.NewText(frame)
DCEI.SetText(text_frame, "Text")
DCEI.SetSize(text_frame, 200, 100)
DCEI.SetTextOutlineOutside(text_frame, false)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameOutlineColorRGBA(Transform text, ColorRGBA color)
```cs
void SetTextFrameOutlineColorRGBA(Transform text, ColorRGBA color)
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

## void SetTextFrameOutlineWidth(Transform text, float width)
```cs
void SetTextFrameOutlineWidth(Transform text, float width)
```
#### Description
[](description-start)
Sets the width for a text frame's text outline.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `width` the width of the outline.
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
DCEI.SetTextOutlineWidth(text_frame, 10)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameOutlineSoftness(Transform text, float softness)
```cs
void SetTextFrameOutlineSoftness(Transform text, float softness)
```
#### Description
[](description-start)
Set the softness for a text frame's text outline.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `softness` the softness of the outline, scaled from 0-1.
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
DCEI.SetTextOutlineSoftness(text_frame, 0.5)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameShadowWidth(Transform text, float width)
```cs
void SetTextFrameShadowWidth(Transform text, float width)
```
#### Description
[](description-start)
Sets the width for a text frame's text shadow.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `width` the width of the shadow. A value of -1 will remove the shadow without removing the outline.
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
DCEI.SetTextShadowWidth(text_frame, 10)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameShadowColorRGBA(Transform text, ColorRGBA color)
```cs
void SetTextFrameShadowColorRGBA(Transform text, ColorRGBA color)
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

## void SetTextFrameShadowSoftness(Transform text, float softness)
```cs
void SetTextFrameShadowSoftness(Transform text, float softness)
```
#### Description
[](description-start)
Set the softness for a text frame's text shadow.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `text` the text frame.
- *float* `softness` the softness of the shadow, scaled from 0-1.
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
DCEI.SetTextShadowSoftness(text_frame, 1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## void SetTextFrameShadowDirection(Transform text, float x, float y)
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
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

## string GetInputFrameText(Transform text)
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
- [NewInput()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFrameText(Transform text, string content)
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
- [NewInput()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFrameFontSize(Transform text, float size)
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
- [NewInput()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

## void SetInputFrameColorRGB(Transform text, ColorRGB color)
```cs
void SetInputFrameColorRGB(Transform text, ColorRGB color)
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

