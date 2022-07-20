<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\Input](#ui-xml-referenceinput)
  * [text](#text)
  * [bind:enable](#bindenable)
  * [translationKey](#translationkey)
  * [fontSize](#fontsize)
  * [color](#color)
  * [outline](#outline)
  * [wrapping](#wrapping)
  * [placeholder](#placeholder)
  * [placeholderTranslationKey](#placeholdertranslationkey)
  * [placeholderFontSize](#placeholderfontsize)
  * [placeholderColor](#placeholdercolor)
  * [bind:enplaceholderColorable](#bindenplaceholdercolorable)
  * [placeholderOutline](#placeholderoutline)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\Input

[](overview-start)

A text input frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.

#### Example Usage
[](example-usage-start)
```xml
    <Input height="30" width="200" />
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149568950-299acc22-7079-4c6d-92c6-7210df6b97d0.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewInput()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newinput)
[](extra-section-end)

[](overview-end)

A text input frame

## [](Input.text)text
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The text in the input frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="30" width="200" text="Text Input" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtext)
- [GetInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getinputtext)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.bind:enable)bind:enable
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The bind value for enabling the input frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame xmlns:bind="https://platform.wildsky.dev/xml/ui/bind">
    <State name="enable" booleanValue="false" />
    <Input height="30" width="200" placeholder="Text Input" bind:enable="state.enable" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](Input.translationKey)translationKey
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The translation key for the input frame. This uses a translation key declared in the data editor (Localization tab) to display text across different languages.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="30" width="200" text="Text Input" translationKey="key" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](Input.fontSize)fontSize
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The font size for the input frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="100" width="400" text="Text Input" fontSize="80" color="r: 1, g: 0, b: 0, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputTextFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextfontsize)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.color)color
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The font color for the input frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="30" width="200" text="Text Input" color="r: 0, g: 0, b: 1, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputTextColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextcolor)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.outline)outline
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The text outline status for the input frame, where `true` enables the text outline.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="100" width="400" text="Text Input" fontSize="80" color="r: 1, g: 0, b: 0, a: 1" outline="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputTextOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextoutline)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.wrapping)wrapping
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The font wrapping status for the input frame, where `true` enables font wrapping. Font wrapping will wrap text to the next line if it would exceed the current line. By default, this value is false for input frames.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="300" width="200" text="Text Input" fontSize="80" color="r: 1, g: 0, b: 0, a: 1" wrapping="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputTextWrapping()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputtextwrapping)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.placeholder)placeholder
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The placeholder text for the input frame. This text is bolded and italicized by default.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="40" width="200" placeholder="Text Input" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputPlaceholder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholder)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.placeholderTranslationKey)placeholderTranslationKey
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The translation key for the placeholder text. This uses a translation key declared in the data editor (Localization tab) to display text across different languages.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="30" width="200" text="Hello" placeholderTranslationKey="key" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](Input.placeholderFontSize)placeholderFontSize
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The placeholder text font size for the input frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="90" width="400" placeholder="Text Input" placeholderFontSize="60" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputPlaceholderFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholderfontsize)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.placeholderColor)placeholderColor
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The placeholder text color for the input frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="90" width="400" placeholder="Text Input" placeholderFontSize="60" placeholderColor="r: 0, g: 0, b: 1, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputPlaceholderColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholdercolor)
[](extra-section-end)

[](manual-wiki-end)

## [](Input.bind:enplaceholderColorable)bind:enplaceholderColorable
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The bind value for if the placeholder text is colorable.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame xmlns:bind="https://platform.wildsky.dev/xml/ui/bind">
    <State name="colorable" booleanValue="true" />
    <Input height="90" width="400" placeholder="Text Input" placeholderFontSize="60" bind:enplaceholderColorable="state.colorable" placeholderColor="r: 0, g: 0, b: 1, a: 1" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](Input.placeholderOutline)placeholderOutline
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The placeholder text outline status for the input frame, where `true` enables the text outline. The outline is always black.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Input height="90" width="400" placeholder="Text Input" placeholderFontSize="60" placeholderColor="r: 1, g: 1, b: 0, a: 1" placeholderOutline="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetInputPlaceholderOutline()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setinputplaceholderoutline)
[](extra-section-end)

[](manual-wiki-end)

