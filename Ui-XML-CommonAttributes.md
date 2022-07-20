<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\CommonAttributes](#ui-xml-referencecommonattributes)
  * [xmlns:bind](#xmlnsbind)
  * [id](#id)
  * [active](#active)
  * [width](#width)
  * [height](#height)
  * [minWidth](#minwidth)
  * [maxWidth](#maxwidth)
  * [minHeight](#minheight)
  * [maxHeight](#maxheight)
  * [backgroundImage](#backgroundimage)
  * [padding](#padding)
  * [leftAlignmentInParent](#leftalignmentinparent)
  * [rightAlignmentInParent](#rightalignmentinparent)
  * [topAlignmentInParent](#topalignmentinparent)
  * [bottomAlignmentInParent](#bottomalignmentinparent)
  * [centerAlignmentInParent](#centeralignmentinparent)
  * [horizontalOffsetInParent](#horizontaloffsetinparent)
  * [verticalOffsetInParent](#verticaloffsetinparent)
  * [flipHorizontal](#fliphorizontal)
  * [flipVertical](#flipvertical)
  * [matchParentHeight](#matchparentheight)
  * [matchParentWidth](#matchparentwidth)
  * [paddingLeft](#paddingleft)
  * [paddingRight](#paddingright)
  * [paddingTop](#paddingtop)
  * [paddingBottom](#paddingbottom)
  * [spacing](#spacing)
  * [leftAlignment](#leftalignment)
  * [rightAlignment](#rightalignment)
  * [topAlignment](#topalignment)
  * [bottomAlignment](#bottomalignment)
  * [centerAlignment](#centeralignment)
  * [alpha](#alpha)
  * [useImageSizeRatio](#useimagesizeratio)
  * [frameSizeByBackgroundImageSizeAndRatio](#framesizebybackgroundimagesizeandratio)
  * [backgroundImageExpression](#backgroundimageexpression)
  * [backgroundImageFillAmount](#backgroundimagefillamount)
  * [backgroundImageFillHorizontal](#backgroundimagefillhorizontal)
  * [backgroundImageFillVertical](#backgroundimagefillvertical)
  * [backgroundImageFillRadial](#backgroundimagefillradial)
  * [backgroundImageFillOrigin](#backgroundimagefillorigin)
  * [backgroundImageFillAmountExpression](#backgroundimagefillamountexpression)
  * [backgroundImageTiled](#backgroundimagetiled)
  * [backgroundImagePixelsPerUnitMultiplier](#backgroundimagepixelsperunitmultiplier)
  * [widthExpression](#widthexpression)
  * [heightExpression](#heightexpression)
  * [backgroundImageColor](#backgroundimagecolor)
  * [backgroundImageColorExpressionR](#backgroundimagecolorexpressionr)
  * [backgroundImageColorExpressionG](#backgroundimagecolorexpressiong)
  * [backgroundImageColorExpressionB](#backgroundimagecolorexpressionb)
  * [backgroundImageColorExpressionA](#backgroundimagecolorexpressiona)
  * [backgroundImageGrayScale](#backgroundimagegrayscale)
  * [tooltipText](#tooltiptext)
  * [blockInput](#blockinput)
  * [rotation3d](#rotation3d)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\CommonAttributes

[](overview-start)

Attributes commonly available to most custom UI frames created in XML.

[](overview-end)



## [](CommonAttributes.xmlns:bind)xmlns:bind
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
Used to enable data binding of other XML attributes (where supported) by adding xmlns:bind="https://platform.wildsky.dev/xml/ui/bind" to the top level frame of a UI element. Attribute binding can be used to bind constants or state variables to XML attributes that update automatically on state change.

Attributes marked with **Supports data binding** indicate that the attribute can be bound to states, with some frames having unique bindings such as [buttons' onClick](https://github.com/funovus/editor-wiki/wiki/Ui-XML-Button#bindonclick).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack xmlns:bind="https://platform.wildsky.dev/xml/ui/bind">
    <!-- Declare initial state values. -->
    <State name="red" booleanValue="false" />
    <!-- Show different background images depending on the state value and flip state value when clicked. -->
    <Button bind:backgroundImage="'btn_' .. (state.red and 'red' or 'blue')" bind:onClick="state.red = not state.red">
        <Text text="switch color" />
    </Button>
    <Text bind:text="state.red and 'red' or 'blue'" />
</VStack>
```
State variables can be declared using XML tag "State" and assgined an initial value (right now only boolean/number/string types are supported). To bind attributes to state variables, first add a declaration for the "bind" XML namespace to the outer most XML tag and then use "bind:xxx" attributes to bind attributes to a Lua expression. In the lua expression you can reference the current UI state variables through a Lua table named "state".

To access UI state variables in trigger, use [GetXmlUiState()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#getxmluistate). E.g.:
```lua
local state = DCEI.GetXmlUiState(ui)
state.red = true
```
Unlike UI data binding expressions that are evaluated every frame, this new UI state binding will only re-evaluate the attributes when the state changes. It's also more convenient to use as it can be declared entirely in XML and is more expressive as it allows any valid Lua expressions.
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- 

#### Related UI XML Properties:
- 
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.id)id
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The ID of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5"/>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [FindXmlUiById()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#findxmluibyid)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.active)active
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The active status of the UI frame, where `true` is active and `false` is inactive. Inactive frames are not displayed.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5" active="false" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [IsActive()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#isactive)
- [SetActive()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setactive)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.width)width
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The width of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5"/>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [GetFrameWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#getframewidth)
- [SetSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setsize)

#### Related UI XML Properties:
- [matchParentWidth](#matchparentwidth)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.height)height
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The height of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5"/>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [GetFrameHeight()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#getframeheight)
- [SetSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setsize)

#### Related UI XML Properties:
- [matchParentHeight](#matchparentheight)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.minWidth)minWidth
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The minimum width of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" minHeight="100" minWidth="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetMinSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setminsize)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.maxWidth)maxWidth
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The maximum width of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" maxHeight="100" maxWidth="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5">
    <Frame height="200" width="200" backgroundImageColor="r: 0, g: 0, b: 1, a: 0.5" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetMaxSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setmaxsize)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.minHeight)minHeight
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The minimum height of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" minHeight="100" minWidth="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetMinSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setminsize)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.maxHeight)maxHeight
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The maximum height of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" maxHeight="100" maxWidth="100" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5">
    <Frame height="200" width="200" backgroundImageColor="r: 0, g: 0, b: 1, a: 0.5" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
Related Trigger Function(s):
- [SetMaxSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setmaxsize)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImage)backgroundImage
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image of the UI frame. This background image can be tinted by [backgroundImageColor](#backgroundimagecolor).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame id="frame" height="100" width="100" backgroundImage="cart" backgroundImageColor="r: 1, g: 1, b: 1, a: 0.5" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage)

#### Related UI XML Properties:
- [backgroundImageExpression](#backgroundimageexpression)
- [backgroundImageColor](#backgroundimagecolor)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.padding)padding
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The padding of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack padding="20" backgroundImage="frame01">
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 0.5, b: 1, a: 1" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetPadding()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpadding)

#### Related UI XML Properties:
- [paddingLeft](#paddingleft)
- [paddingRight](#paddingright)
- [paddingTop](#paddingtop)
- [paddingBottom](#paddingbottom)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.leftAlignmentInParent)leftAlignmentInParent
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The left alignment status of the UI frame in its parent, where `true` is left-aligned and `false` is not.

Note that setting left/right alignment won't work for frames that have their horizontal alignment determined by another source (ex, the children frames of a hstack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" leftAlignmentInParent="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetLeftAlignmentInParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setleftalignmentinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.rightAlignmentInParent)rightAlignmentInParent
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The right alignment status of the UI frame in its parent, where `true` is right-aligned and `false` is not.

Note that setting left/right alignment won't work for frames that have their horizontal alignment determined by another source (ex, the children frames of a hstack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" rightAlignmentInParent="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetRightAlignmentInParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setrightalignmentinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.topAlignmentInParent)topAlignmentInParent
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The top alignment status of the UI frame in its parent, where `true` is top-aligned and `false` is not.

Note that setting top/bottom alignment won't work for frames that have their vertical alignment determined by another source (ex, the children frames of a vstack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" topAlignmentInParent="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTopAlignmentInParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#settopalignmentinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.bottomAlignmentInParent)bottomAlignmentInParent
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The bottom alignment status of the UI frame in its parent, where `true` is bottom-aligned and `false` is not.

Note that setting top/bottom alignment won't work for frames that have their vertical alignment determined by another source (ex, the children frames of a vstack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" bottomAlignmentInParent="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBottomAlignmentInParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbottomalignmentinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.centerAlignmentInParent)centerAlignmentInParent
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The center alignment status of the UI frame in its parent, where `true` is center-aligned and `false` is not. This is the default alignment for newly created frames.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" centerAlignmentInParent="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCenterAlignmentInParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setcenteralignmentinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.horizontalOffsetInParent)horizontalOffsetInParent
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The horizontal offset of the UI frame in its parent.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" horizontalOffsetInParent="100" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetHorizontalOffsetInParent](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#sethorizontaloffsetinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.verticalOffsetInParent)verticalOffsetInParent
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The vertical offset of the UI frame in its parent.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 1, g: 1, b: 0.5, a: 1" verticalOffsetInParent="100" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetVerticalOffsetInParent](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setverticaloffsetinparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.flipHorizontal)flipHorizontal
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The horizontal flip status of the UI frame, where `true` is flipped and `false` is not. Does not work on the root UI.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" useImageSizeRatio="1" flipHorizontal="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [FlipHorizontal()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#fliphorizontal)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.flipVertical)flipVertical
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The vertical flip status of the UI frame, where `true` is flipped and `false` is not. Does not work on the root UI.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" useImageSizeRatio="1" flipVertical="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [FlipVertical()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#flipvertical)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.matchParentHeight)matchParentHeight
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The match parent height status of the UI frame, where `true` is matching and `false` means there is a set height.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="300" width="300">
    <Frame backgroundImage="cart" matchParentHeight="true" matchParentWidth="true" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetMatchParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setmatchparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.matchParentWidth)matchParentWidth
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The match parent width status of the UI frame, where `true` is matching and `false` means there is a set width.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="300" width="300">
    <Frame backgroundImage="cart" matchParentHeight="true" matchParentWidth="true" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetMatchParent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setmatchparent)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.paddingLeft)paddingLeft
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The left padding of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack padding="10" paddingLeft="20" backgroundImage="frame01">
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 0.5, b: 1, a: 1" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetPaddingLeft()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpaddingleft)

#### Related UI XML Properties:
- [padding](#padding)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.paddingRight)paddingRight
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The right padding of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack padding="10" paddingRight="20" backgroundImage="frame01">
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 0.5, b: 1, a: 1" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetPaddingRight()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpaddingright)

#### Related UI XML Properties:
- [padding](#padding)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.paddingTop)paddingTop
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The top padding of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack padding="10" paddingTop="20" backgroundImage="frame01">
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 0.5, b: 1, a: 1" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetPaddingTop()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpaddingtop)

#### Related UI XML Properties:
- [padding](#padding)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.paddingBottom)paddingBottom
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The bottom padding of the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack padding="10" paddingBottom="20" backgroundImage="frame01">
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 0.5, b: 1, a: 1" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetPaddingBottom()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpaddingbottom)

#### Related UI XML Properties:
- [padding](#padding)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.spacing)spacing
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The spacing of the UI frame's child elements. This function affects frames that automatically position their children, such as stacks or scrolls. For scrolls, this function should be called on the content frame returned by [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack padding="20" spacing="20" backgroundImage="frame01">
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
    <Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 0.5, b: 1, a: 1" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetSpacing()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setspacing)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.leftAlignment)leftAlignment
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The left alignment status for the UI frame's contents, where `true` is left-aligned and `false` is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="200" width="200" leftAlignment="true" backgroundImageColor="r: 1, g: 0, b: 1, a: 0.4">
    <Frame backgroundImage="cart" height="100" width="100" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetLeftAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setleftalignment)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.rightAlignment)rightAlignment
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The right alignment status for the UI frame's contents, where `true` is right-aligned and `false` is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="200" width="200" rightAlignment="true" backgroundImageColor="r: 1, g: 0, b: 1, a: 0.4">
    <Frame backgroundImage="cart" height="100" width="100" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetRightAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setrightalignment)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.topAlignment)topAlignment
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The top alignment status for the UI frame's contents, where `true` is top-aligned and `false` is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="200" width="200" topAlignment="true" backgroundImageColor="r: 1, g: 0, b: 1, a: 0.4">
    <Frame backgroundImage="cart" height="100" width="100" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTopAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#settopalignment)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.bottomAlignment)bottomAlignment
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The bottom alignment status for the UI frame's contents, where `true` is bottom-aligned and `false` is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="200" width="200" bottomAlignment="true" backgroundImageColor="r: 1, g: 0, b: 1, a: 0.4">
    <Frame backgroundImage="cart" height="100" width="100" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBottomAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbottomalignment)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.centerAlignment)centerAlignment
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The center alignment status for the UI frame's contents, where `true` is center-aligned and `false` is not. This is the default alignment.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="200" width="200" centerAlignment="true" backgroundImageColor="r: 1, g: 0, b: 1, a: 0.4">
    <Frame backgroundImage="cart" height="100" width="100" />
</Frame>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCenterAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setcenteralignment)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.alpha)alpha
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The alpha value for the UI frame. This controls the transparency of the frame, and has a compounding effect with the [alpha value of the background image color](#backgroundimagecolor). This alpha value will also be applied to any children frames, making them transparent or opaque in turn - this cannot be overwritten by calling this function on children frames.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" useImageSizeRatio="1" alpha="0.5" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetFrameAlpha()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setframealpha)
- [AnimateAlpha()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatealpha)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.useImageSizeRatio)useImageSizeRatio
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
This ratio determines the size of the frame based on the size of its background image, where `1` is the original size of the image. This size ratio will not overwrite a set size for the frame. Larger values will display a larger image.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" useImageSizeRatio="1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [UseImageSizeRatio()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#useimagesizeratio)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.frameSizeByBackgroundImageSizeAndRatio)frameSizeByBackgroundImageSizeAndRatio
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The image size ratio for the UI frame. Functionally identical to [useImageSizeRatio](#useimagesizeratio), may be deprecated.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" frameSizeByBackgroundImageSizeAndRatio="1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [UseImageSizeRatio()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#useimagesizeratio)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageExpression)backgroundImageExpression
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImageExpression="data.image" useImageSizeRatio="1" />
```
Where "data.image" is [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {image = "cart"}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimageexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)

#### Related UI XML Properties:
- [backgroundImage](#backgroundimage)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageFillAmount)backgroundImageFillAmount
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image fill amount for the UI frame, from 0-1.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageFillAmount="0.5" useImageSizeRatio="1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageFillAmount()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [GetBackgroundImageFillAmount()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageFillHorizontal)backgroundImageFillHorizontal
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image horizontal fill status of the UI frame in its parent, where `true` means the background image fill is horizontal and `false` means it is not. This is the default fill direction.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageFillAmount="0.5" backgroundImageFillHorizontal="true" useImageSizeRatio="1" />
```
Horizontal fill origin left:
![image](https://user-images.githubusercontent.com/34138206/149423196-008f3116-1532-45d4-9af3-5592c4661ef7.png)

Horizontal fill origin right:
![image](https://user-images.githubusercontent.com/34138206/149423223-71211480-9aa7-43aa-902e-c04eac120777.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageFillHorizontal()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageFillVertical)backgroundImageFillVertical
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image vertical fill status of the UI frame in its parent, where `true` means the background image fill is vertical and `false` means it is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageFillAmount="0.5" backgroundImageFillVertical="true" useImageSizeRatio="1" />
```
Vertical fill origin bottom:
![image](https://user-images.githubusercontent.com/34138206/149423622-5f9d49c1-151e-4608-9f0c-b8d173616889.png)

Vertical fill origin top:
![image](https://user-images.githubusercontent.com/34138206/149423640-75280b73-e0e0-42f1-bb79-ff97f5ae3e23.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageFillVertical()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageFillRadial)backgroundImageFillRadial
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image radial fill status of the UI frame in its parent, where `true` means the background image fill is radial and `false` means it is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageFillAmount="0.75" backgroundImageFillRadial="true" useImageSizeRatio="1" />
```
Radial fill origin bottom:
![image](https://user-images.githubusercontent.com/34138206/149423777-28779cff-ca44-4245-86cd-ac60a0d02cca.png)

Radial fill origin right:
![image](https://user-images.githubusercontent.com/34138206/149423801-1fa4c625-58ba-4020-bf7b-512b20c72eb2.png)

Radial fill origin top:
![image](https://user-images.githubusercontent.com/34138206/149423825-63baf560-de15-499a-b505-64a0de45f369.png)

Radial fill origin left:
![image](https://user-images.githubusercontent.com/34138206/149423847-1a6ab6b4-619e-4bac-a817-98efb2a3aefb.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageFillRadial()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageFillOrigin)backgroundImageFillOrigin
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image fill origin side of the UI frame in its parent.
```
[0, 1] for horizontal or vertical fills ([left, right] and [bottom, top])
[0, 1, 2, 3] for radial fills ([bottom, right, top, left])
```
Horizontal fill origin left:
![image](https://user-images.githubusercontent.com/34138206/149423196-008f3116-1532-45d4-9af3-5592c4661ef7.png)

Horizontal fill origin right:
![image](https://user-images.githubusercontent.com/34138206/149423223-71211480-9aa7-43aa-902e-c04eac120777.png)

Vertical fill origin bottom:
![image](https://user-images.githubusercontent.com/34138206/149423622-5f9d49c1-151e-4608-9f0c-b8d173616889.png)

Vertical fill origin top:
![image](https://user-images.githubusercontent.com/34138206/149423640-75280b73-e0e0-42f1-bb79-ff97f5ae3e23.png)

Radial fill origin bottom:
![image](https://user-images.githubusercontent.com/34138206/149423777-28779cff-ca44-4245-86cd-ac60a0d02cca.png)

Radial fill origin right:
![image](https://user-images.githubusercontent.com/34138206/149423801-1fa4c625-58ba-4020-bf7b-512b20c72eb2.png)

Radial fill origin top:
![image](https://user-images.githubusercontent.com/34138206/149423825-63baf560-de15-499a-b505-64a0de45f369.png)

Radial fill origin left:
![image](https://user-images.githubusercontent.com/34138206/149423847-1a6ab6b4-619e-4bac-a817-98efb2a3aefb.png)

[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageFillAmount="0.75" backgroundImageFillRadial="true" backgroundImageFillOrigin="3" useImageSizeRatio="1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageFillOrigin()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageFillAmountExpression)backgroundImageFillAmountExpression
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image fill amount expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageFillAmountExpression="data.fill" useImageSizeRatio="1" />
```
Where "data.fill" is [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {fill = 0.5}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageFillAmountExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageTiled)backgroundImageTiled
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image tiling status for the UI frame. By default this is true for [9 sliced](https://en.wikipedia.org/wiki/9-slice_scaling) images.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="frame01" height="300" width="300" backgroundImageTiled="false" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageTiled()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagetiled)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImagePixelsPerUnitMultiplier)backgroundImagePixelsPerUnitMultiplier
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image pixels per unit multiplier for the UI frame. For [9 sliced](https://en.wikipedia.org/wiki/9-slice_scaling) images, this will increase or decrease the amount of tile slices used in the background image.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<!-- standard cart background image -->
<Frame backgroundImage="cart" useImageSizeRatio="1" horizontalOffsetInParent="-300" backgroundImagePixelsPerUnitMultiplier="1" backgroundImageTiled="true" />

<!-- 9-sliced frame background image -->
<Frame backgroundImage="frame01_blue" height="250" width="250" horizontalOffsetInParent="300" backgroundImagePixelsPerUnitMultiplier="1" />
```
Lua code to render the frames:
```lua
    local xml = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "frame")
    local cart = DCEI.NewUiFromXml(DCEI.GetUiRoot(), "cart")
```
The example usage above produces this output:
![image](https://user-images.githubusercontent.com/34138206/147608112-03a59615-838f-47bd-a0e6-8e6d9f69d2d1.png)

Both frames look normal.

When `backgroundImagePixelsPerUnitMultiplier` is given a value of 2:
![image](https://user-images.githubusercontent.com/34138206/147608409-2564e234-3198-447e-a8c1-f422050f8888.png)

On the left, there is now a grid of cart images, and on the right the 9-sliced image has sharper corners.

When `backgroundImagePixelsPerUnitMultiplier` is given a value of 0.5:
![image](https://user-images.githubusercontent.com/34138206/147608625-626aa3a6-6c81-4ef8-8117-c989219a5e9f.png)

On the left, the cart image only displays the bottom right corner as that is all it has space for, and on the right the 9-sliced image is much more rounded. Both images are also noticeably more pixilated.
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetPixelsPerUnitMultiplier()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpixelsperunitmultiplier)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.widthExpression)widthExpression
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The width expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" width="data.width" height="data.height" />
```
Where "data.width" is [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {width = 100, height = 100}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetWidthExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setwidthexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.heightExpression)heightExpression
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The height expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" width="data.width" height="data.height" />
```
Where "data.height" is [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {width = 100, height = 100}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetHeightExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setheightexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageColor)backgroundImageColor
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The background image color or tint for the UI frame, using RGBA values (valid values are between 0 and 1). Note that frames without background images can be tinted a solid color. Alpha 1 is completely opaque, alpha 0 is completely transparent.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame height="100" width="100" backgroundImageColor="r: 0.5, g: 1, b: 0.5, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolor)

#### Related UI XML Properties:
- [backgroundImage](#backgroundimage)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageColorExpressionR)backgroundImageColorExpressionR
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The background image color's R value expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageColorExpressionR="data.R" backgroundImageColorExpressionG="data.G" backgroundImageColorExpressionB="data.B" backgroundImageColorExpressionA="data.A" useImageSizeRatio="1" />
```
Where "data.R", "data.G", "data.B", and "data.A" are [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {R = 1, G = 1, B = 1, A = 1}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageColorExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageColorExpressionG)backgroundImageColorExpressionG
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The background image color's G value expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageColorExpressionR="data.R" backgroundImageColorExpressionG="data.G" backgroundImageColorExpressionB="data.B" backgroundImageColorExpressionA="data.A" useImageSizeRatio="1" />
```
Where "data.R", "data.G", "data.B", and "data.A" are [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {R = 1, G = 1, B = 1, A = 1}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageColorExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageColorExpressionB)backgroundImageColorExpressionB
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The background image color's B value expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageColorExpressionR="data.R" backgroundImageColorExpressionG="data.G" backgroundImageColorExpressionB="data.B" backgroundImageColorExpressionA="data.A" useImageSizeRatio="1" />
```
Where "data.R", "data.G", "data.B", and "data.A" are [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {R = 1, G = 1, B = 1, A = 1}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageColorExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageColorExpressionA)backgroundImageColorExpressionA
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The background image color's A value expression for the UI frame. Expressions use data bound by [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" backgroundImageColorExpressionR="data.R" backgroundImageColorExpressionG="data.G" backgroundImageColorExpressionB="data.B" backgroundImageColorExpressionA="data.A" useImageSizeRatio="1" />
```
Where "data.R", "data.G", "data.B", and "data.A" are [data bound](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) in lua:
```lua
local data = {R = 1, G = 1, B = 1, A = 1}
DCEI.BindData("data", data)
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageColorExpression()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolorexpression)
- [BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.backgroundImageGrayScale)backgroundImageGrayScale
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The background image gray scale status for the UI frame, where `true` means the background image is in gray scale and `false` means it is not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" useImageSizeRatio="1" backgroundImageGrayScale="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBackgroundImageGrayScale()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagegrayscale)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.tooltipText)tooltipText
**Value type: `string`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The tooltip text for the UI frame. Child frame tooltips will show over parent frame tooltips.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Frame backgroundImage="cart" useImageSizeRatio="1" tooltipText="Frame" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetTooltipText()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#settooltiptext)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.blockInput)blockInput
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The input blocking status for the UI frame, where `true` means input is being blocked and `false` means it is not. Requires a [background image](#backgroundimage) (or color) to be set (but it can be made [invisible](#backgroundimagecolor)).
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<!-- Image blocking input -->
<Frame backgroundImage="cart" useImageSizeRatio="1" blockInput="true" />

<!-- Solid background color blocking input -->
<Frame backgroundImageColor="r: 0, g: 1, b: 1, a: 0.25" matchParentHeight="true" matchParentWidth="true" blockInput="true" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetBlockInput()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setblockinput)
[](extra-section-end)

[](manual-wiki-end)

## [](CommonAttributes.rotation3d)rotation3d
**Value type: `vector3`**

[](manual-wiki-start)

#### Description
[](description-start)
The [3D rotation](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) for the UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<HStack spacing="20" padding="20" backgroundImage="frame01_purple">
    <Frame backgroundImage="cart" useImageSizeRatio="1" rotation3d="x: 45, y: 0, z: 0" />
    <Frame backgroundImage="cart" useImageSizeRatio="1" rotation3d="x: 0, y: 45, z: 0" />
    <Frame backgroundImage="cart" useImageSizeRatio="1" rotation3d="x: 0, y: 0, z: 45" />
</HStack>
```
To help visualize the rotation axis, the above example usage creates the following UI:
![image](https://user-images.githubusercontent.com/34138206/147615106-c0ba1669-1c3d-4fc0-a760-b6a8e35acf9e.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetRotation3D()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setrotation3d)
[](extra-section-end)

[](manual-wiki-end)

