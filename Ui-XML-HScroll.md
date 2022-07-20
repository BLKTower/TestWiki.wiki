<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\HScroll](#ui-xml-referencehscroll)
  * [inertia](#inertia)
  * [decelerationRate](#decelerationrate)
  * [reverse](#reverse)
  * [contentAlignment](#contentalignment)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\HScroll

[](overview-start)

A scrollable frame that stacks children frames horizontally. By default, this frame type attempts to fill its parent size unless given explicit dimensions. To set [padding](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#padding) and [spacing](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#spacing) for the child frames, the child frames should be placed in a [ScrollContent](https://github.com/funovus/editor-wiki/wiki/Ui-XML-ScrollContent) element. Unlike the Trigger API version, placing the child frames directly under the HScroll itself (omitting the ScrollContent) will still work.

#### Example Usage
[](example-usage-start)
```xml
<HScroll height="120" width="450" backgroundImage="frame01_blue">
    <ScrollContent spacing="10" padding="10">
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
    </ScrollContent>
</HScroll>
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149568585-a3f84b26-c0fc-48c8-aeb5-0b6558c8b223.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)

#### Related UI XML Properties:
- [spacing](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#spacing)
- [ScrollContent](https://github.com/funovus/editor-wiki/wiki/Ui-XML-ScrollContent)
[](extra-section-end)

[](overview-end)

A scrollable frame that stacks children frames horizontally

## [](HScroll.inertia)inertia
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The inertia status of the HScroll frame, where `true` is enabled and `false` is disabled. Inertia is set to `true` by default. Inertia causes the scroll frame's scrolling to slow by the given deceleration rate, to a stop, after the mouse is released. If inertia is disabled the frame does not continue scrolling after the mouse is released.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<HScroll height="120" width="300" backgroundImage="frame01_blue" inertia="false">
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
</HScroll>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetScrollInertia()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollinertia)
[](extra-section-end)

[](manual-wiki-end)

## [](HScroll.decelerationRate)decelerationRate
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The deceleration rate for the inertia, if enabled. A value of 0 will cause instant deceleration (equivalent to setting the inertia to false). Values between 0 and 1 will cause deceleration. A value of 1 will cause no deceleration. A value greater than 1 will cause acceleration. A negative value will break the scroll element.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<HScroll height="120" width="300" backgroundImage="frame01_blue" decelerationRate="0.5">
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
</HScroll>
```
HScroll deceleration from the above example usage:
![HScrollDecel](https://user-images.githubusercontent.com/34138206/147709847-b40500a1-cb58-48fc-a170-b823930a7510.gif)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetScrollDecelerationRate()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrolldecelerationrate)
[](extra-section-end)

[](manual-wiki-end)

## [](HScroll.reverse)reverse
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The reverse status of the HScroll frame, where `true` reverses the order in which child frames are added (the last created frame will be the first frame displayed) and `false` displays child frames normally.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<HScroll height="120" width="300" backgroundImage="frame01_blue" reverse="true">
    <Frame height="80" width="80" backgroundImage="cart" />
    <Frame height="90" width="90" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="110" width="110" backgroundImage="cart" />
    <Frame height="120" width="120" backgroundImage="cart" />
</HScroll>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetReverseLayoutOrder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setreverselayoutorder)
[](extra-section-end)

[](manual-wiki-end)

## [](HScroll.contentAlignment)contentAlignment
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The content alignment of the HScroll frame. This value determines where the initial display location of the scroll content is. Options are `left` (default) and `right`.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<HScroll height="120" width="300" backgroundImage="frame01_blue" contentAlignment="right">
    <Frame height="80" width="80" backgroundImage="cart" />
    <Frame height="90" width="90" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="110" width="110" backgroundImage="cart" />
    <Frame height="120" width="120" backgroundImage="cart" />
</HScroll>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetScrollContentAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollcontentalignment)
[](extra-section-end)

[](manual-wiki-end)

