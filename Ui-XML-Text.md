<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\Text](#ui-xml-referencetext)
  * [text](#text)
  * [textExpression](#textexpression)
  * [translationKey](#translationkey)
  * [fontSize](#fontsize)
  * [fontSizeMin](#fontsizemin)
  * [fontSizeMax](#fontsizemax)
  * [color](#color)
  * [outline](#outline)
  * [shadow](#shadow)
  * [wrapping](#wrapping)
  * [rtlSupport](#rtlsupport)
  * [alignment](#alignment)
  * [overflow](#overflow)
  * [outsideOutline](#outsideoutline)
  * [outlineColor](#outlinecolor)
  * [outlineWidth](#outlinewidth)
  * [outlineSoftness](#outlinesoftness)
  * [shadowWidth](#shadowwidth)
  * [shadowSoftness](#shadowsoftness)
  * [shadowColor](#shadowcolor)
  * [shadowDirection](#shadowdirection)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\Text

[](overview-start)

A text frame, displays simple text. This frame type has a default size of 0 and expands to fit its text.

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" />
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149570762-3aee569f-0d03-4cf1-9d76-d36188fffb35.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newtext)
[](extra-section-end)

[](overview-end)

A text frame

## [](Text.text)text
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The text in the text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settext)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.textExpression)textExpression
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The expression for the text in the text frame. Data bound values can be formatted to specific decimal values by appending the expression such as `:F2`.
(You can find more documentation [here](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-numeric-format-strings)). DreamEditor also provides an additional specifier `:K` to format huge numbers as "xxxK", "xxxM" or "xxxB". The default parameter for `:K` is `:K2`. When binding units or data, make sure to bind the data before creating the xml frame in lua. When binding units, the following properties are supported:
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
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text textExpression="{data.text}" />
```
Where `{data.text}` is declared and bound in lua before the text frame is created:
```lua
local data = {text = "Text Frame"}
DCEI.BindData("data", data)
local xml = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "text")
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextexpression)
- [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.translationKey)translationKey
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The translation key for the text frame. This uses a translation key declared in the data editor (Localization tab) to display text across different languages.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text translationKey="key" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](Text.fontSize)fontSize
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The font size for the text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsize)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.fontSizeMin)fontSizeMin
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The minimum font size for the text frame. Does not work if there is a set font size.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSizeMin="40" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextFontSizeMin()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemin)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.fontSizeMax)fontSizeMax
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The maximum font size for the text frame. Does not work if there is a set font size.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSizeMax="60" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextFontSizeMax()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemax)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.color)color
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The font color for the text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" color="r: 1, g: 0, b: 0, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextcolor)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.outline)outline
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the text outline for the text frame, where `true` means the outline is enabled. This is true by default.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outline="false" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutline)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.shadow)shadow
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the text shadow for the text frame, where `true` means the shadow is enabled. This is true by default, disabling the text shadow will also disable the outline (even if otherwise enabled with `outline="true"`).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" shadow="false" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextShadow()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadow)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.wrapping)wrapping
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the text wrapping for the text frame, where `true` means the wrapping is enabled. Wrapping will make the text automatically create new lines if the text would overflow the size of the frame; disabling text wrapping will force the text to display on one line. This is true by default, disabling text wrapping will cause the text to [overflow](#overflow) if it is enabled.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImageColor="r: 0, g: 0, b: 0, a: 0.6">
    <Text width="150" text="Text Frame" fontSize="40" wrapping="false" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutline)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.rtlSupport)rtlSupport
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the text RTL support (right to left text) for the text frame, where `true` means RTL support is enabled. This property is for text that is written right to left, such as Arabic.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text rtlSupport="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextRtlSupport()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextrtlsupport)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.alignment)alignment
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The alignment of the text inside the text frame. Possible values:
```
start, end, top, bottom, (top|bottom)-(start|end)
```
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImageColor="r: 0, g: 0, b: 0, a: 0.6">
    <Text width="400" text="Text Frame" fontSize="40" alignment="end" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextalignment)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.overflow)overflow
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the text overflow for the text frame, where `true` means the text will overflow the frame. This is true by default. Text will only overflow if it exceeds the height and width for the text frame. If the text size would exceed the frame size in both height and width, then no text will be displayed at all.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImageColor="r: 0, g: 0, b: 0, a: 0.6">
    <Text height="40" width="150" text="Text Frame" fontSize="40" overflow="false" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextRtlSupport()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextrtlsupport)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.outsideOutline)outsideOutline
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the frame outline for the text frame, where `true` means the outline will be shown. This is false by default.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outsideOutline="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextOutlineOutside()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlineoutside)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.outlineColor)outlineColor
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The text outline color for the text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outlineColor="r: 1, g: 0, b: 0, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextOutlineColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlinecolor)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.outlineWidth)outlineWidth
**Value type: `number`**

[](manual-wiki-start)

#### Description
[](description-start)
The text outline width for the text frame, scaled from 0-1. A value of -1 will disable the outline.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outlineColor="r: 1, g: 0, b: 0, a: 1" outlineWidth="0.5" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextOutlineWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlinewidth)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.outlineSoftness)outlineSoftness
**Value type: `number`**

[](manual-wiki-start)

#### Description
[](description-start)
The text outline softness for the text frame, scaled from 0-1.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outlineColor="r: 1, g: 0, b: 0, a: 1" outlineSoftness="0.3" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextOutlineSoftness()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextoutlinesoftness)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.shadowWidth)shadowWidth
**Value type: `number`**

[](manual-wiki-start)

#### Description
[](description-start)
The text shadow width for the text frame, scaled from 0-1. A value of -1 will remove the shadow without removing the outline.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outlineColor="r: 1, g: 0, b: 0, a: 1" shadowWidth="-1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextShadowWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowwidth)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.shadowSoftness)shadowSoftness
**Value type: `number`**

[](manual-wiki-start)

#### Description
[](description-start)
The text shadow softness for the text frame, scaled from 0-1.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outline="false" shadowSoftness="0.3" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextShadowSoftness()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowsoftness)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.shadowColor)shadowColor
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The text shadow color for the text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" shadowColor="r: 1, g: 0, b: 0, a: 1" outline="false" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextShadowColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowcolor)
[](extra-section-end)

[](manual-wiki-end)

## [](Text.shadowDirection)shadowDirection
**Value type: `vector2`**

[](manual-wiki-start)

#### Description
[](description-start)
The text shadow direction for the text frame. The coordinate's direction is based on the unit circle. The default direction is (0, -1).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Text text="Text Frame" fontSize="40" outline="false" shadowDirection="x: 1, y: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTextShadowDirection()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextshadowdirection)
[](extra-section-end)

[](manual-wiki-end)

