<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\Scroll](#ui-xml-referencescroll)
  * [inertia](#inertia)
  * [decelerationRate](#decelerationrate)
  * [contentAlignment](#contentalignment)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\Scroll

[](overview-start)

A 2D scrollable frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.

#### Example Usage
[](example-usage-start)
```xml
<Scroll height="500" width="500">
    <Frame width="1000" height="1000" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.8" />
    <Text text="Left" leftAlignmentInParent="true" />
    <Text text="Right" rightAlignmentInParent="true" />
    <Text text="Top" topAlignmentInParent="true" />
    <Text text="Bottom" bottomAlignmentInParent="true" />
    <Text text="Center" />
</Scroll>
```
This xml script produces the following UI:
![Scroll](https://user-images.githubusercontent.com/34138206/147792207-0cd0ef50-68d5-4f52-a901-9d27b0cbe330.gif)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)

#### Related UI XML Properties:
- [ScrollContent](https://github.com/funovus/editor-wiki/wiki/Ui-XML-ScrollContent)
[](extra-section-end)

[](overview-end)

A scrollable frame that be scrolled both vertically and horizontally

## [](Scroll.inertia)inertia
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The inertia status of the Scroll frame, where `true` is enabled and `false` is disabled. Inertia is set to `true` by default. Inertia causes the scroll frame's scrolling to slow by the given deceleration rate, to a stop, after the mouse is released. If inertia is disabled the frame does not continue scrolling after the mouse is released.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Scroll height="500" width="500" inertia = "false">
    <Frame width="1000" height="1000" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.8" />
    <Text text="Left" leftAlignmentInParent="true" />
    <Text text="Right" rightAlignmentInParent="true" />
    <Text text="Top" topAlignmentInParent="true" />
    <Text text="Bottom" bottomAlignmentInParent="true" />
    <Text text="Center" />
</Scroll>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetScrollInertia()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollinertia)
[](extra-section-end)

[](manual-wiki-end)

## [](Scroll.decelerationRate)decelerationRate
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

The deceleration rate for the inertia, if enabled. A value of 0 will cause instant deceleration (equivalent to setting the inertia to false). Values between 0 and 1 will cause deceleration. A value of 1 will cause no deceleration. A value greater than 1 will cause acceleration. A negative value will break the scroll element.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Scroll height="500" width="500" decelerationRate="0.5">
    <Frame width="1000" height="1000" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.8" />
    <Text text="Left" leftAlignmentInParent="true" />
    <Text text="Right" rightAlignmentInParent="true" />
    <Text text="Top" topAlignmentInParent="true" />
    <Text text="Bottom" bottomAlignmentInParent="true" />
    <Text text="Center" />
</Scroll>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
Related Trigger Function(s):
- [SetScrollDecelerationRate()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrolldecelerationrate)
[](extra-section-end)

[](manual-wiki-end)

## [](Scroll.contentAlignment)contentAlignment
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

The content alignment of the Scroll frame.This value determines where the initial display location of the scroll content is. Options are `left`, `right`, `top`, `bottom`, and `(top|bottom)-(left|right)`. The default alignment is `top-left`
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Scroll height="500" width="500" contentAlignment="bottom-right">
    <Frame width="1000" height="1000" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.8" />
    <Text text="Left" leftAlignmentInParent="true" />
    <Text text="Right" rightAlignmentInParent="true" />
    <Text text="Top" topAlignmentInParent="true" />
    <Text text="Bottom" bottomAlignmentInParent="true" />
    <Text text="Center" />
</Scroll>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetScrollContentAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollcontentalignment)
[](extra-section-end)

[](manual-wiki-end)

