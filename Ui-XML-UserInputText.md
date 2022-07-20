<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\UserInputText](#ui-xml-referenceuserinputtext)
  * [text](#text)
  * [fontSize](#fontsize)
  * [wrapping](#wrapping)
  * [color](#color)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\UserInputText

[](overview-start)

A text frame with user input text. The key difference between this frame and a normal [text frame](https://github.com/funovus/editor-wiki/wiki/Ui-XML-Text) is how it is rendered. This frame renders text using the user's system font, meaning the text may be blurrier than the standard text frame. The intended use for this frame is to display text the user has typed themselves (such as entering their username). By default, this frame type attempts to fill its parent.

#### Example Usage
[](example-usage-start)
```xml
<UserInputText text="User Input Text" height="80" width="200" />
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149570848-4721af57-2ebe-46b5-906d-b0fe4f6f06d1.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewUserInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newuserinputtext)
[](extra-section-end)

[](overview-end)

A text frame with user input text.

## [](UserInputText.text)text
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The text in the user input text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<UserInputText text="User Input Text" height="80" width="200" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetUserInputText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtext)
[](extra-section-end)

[](manual-wiki-end)

## [](UserInputText.fontSize)fontSize
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The font size in the user input text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<UserInputText text="User Input Text" height="120" width="500" fontSize="80" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetUserInputTextFontSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtextfontsize)
[](extra-section-end)

[](manual-wiki-end)

## [](UserInputText.wrapping)wrapping
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The status of the text wrapping in the user input text frame, where `true` means the wrapping is enabled. This is false by default.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<UserInputText text="User Input Text" height="120" width="200" fontSize="80" wrapping="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetUserInputTextWrapping()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtextwrapping)
[](extra-section-end)

[](manual-wiki-end)

## [](UserInputText.color)color
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The text color in the user input text frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<UserInputText text="User Input Text" height="80" width="250" fontSize="40" color="r: 1, g: 1, b: 1, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetUserInputTextColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setuserinputtextcolor)
[](extra-section-end)

[](manual-wiki-end)

