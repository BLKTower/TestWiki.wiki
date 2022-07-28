<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Custom UI (5/8)](#trigger-api-referencedcei-functionscustom-ui-58)
  * [void SetFramePaddingLeft(Transform ui, float padding)](#void-setframepaddinglefttransform-ui-float-padding)
  * [void SetFramePaddingRight(Transform ui, float padding)](#void-setframepaddingrighttransform-ui-float-padding)
  * [void SetFramePaddingTop(Transform ui, float padding)](#void-setframepaddingtoptransform-ui-float-padding)
  * [void SetFramePaddingBottom(Transform ui, float padding)](#void-setframepaddingbottomtransform-ui-float-padding)
  * [void SetFrameSpacing(Transform ui, float spacing)](#void-setframespacingtransform-ui-float-spacing)
  * [void SetFrameLeftAlignment(Transform ui)](#void-setframeleftalignmenttransform-ui)
  * [void SetFrameRightAlignment(Transform ui)](#void-setframerightalignmenttransform-ui)
  * [void SetFrameTopAlignment(Transform ui)](#void-setframetopalignmenttransform-ui)
  * [void SetFrameBottomAlignment(Transform ui)](#void-setframebottomalignmenttransform-ui)
  * [void SetFrameCenterAlignment(Transform ui)](#void-setframecenteralignmenttransform-ui)
  * [void SetFrameLeftAlignmentInParent(Transform ui)](#void-setframeleftalignmentinparenttransform-ui)
  * [void SetFrameRightAlignmentInParent(Transform ui)](#void-setframerightalignmentinparenttransform-ui)
  * [void SetFrameTopAlignmentInParent(Transform ui)](#void-setframetopalignmentinparenttransform-ui)
  * [void SetFrameBottomAlignmentInParent(Transform ui)](#void-setframebottomalignmentinparenttransform-ui)
  * [void SetFrameCenterAlignmentInParent(Transform ui)](#void-setframecenteralignmentinparenttransform-ui)
  * [void SetFrameHorizontalOffsetInParent(Transform ui, float value)](#void-setframehorizontaloffsetinparenttransform-ui-float-value)
  * [void SetFrameVerticalOffsetInParent(Transform ui, float value)](#void-setframeverticaloffsetinparenttransform-ui-float-value)
  * [void SetFrameReverseChildrenFrameOrder(Transform ui, bool value)](#void-setframereversechildrenframeordertransform-ui-bool-value)
  * [void SetFrameImage(Transform ui, string name)](#void-setframeimagetransform-ui-string-name)
  * [void SetFrameImageExpression(Transform ui, string expression)](#void-setframeimageexpressiontransform-ui-string-expression)
  * [void SetFrameImageGrayScaleExpression(Transform ui, string expression)](#void-setframeimagegrayscaleexpressiontransform-ui-string-expression)
  * [void SetButtonFrameEnableExpression(Transform ui, string expression)](#void-setbuttonframeenableexpressiontransform-ui-string-expression)
  * [void SetFrameImageTiled(Transform ui, bool setTiled)](#void-setframeimagetiledtransform-ui-bool-settiled)
  * [void SetFramePixelsPerUnitMultiplier(Transform ui, float pixelsPerUnitMultiplier)](#void-setframepixelsperunitmultipliertransform-ui-float-pixelsperunitmultiplier)
  * [void SetFrameImageFillAmount(Transform ui, float fill)](#void-setframeimagefillamounttransform-ui-float-fill)
  * [float GetFrameImageFillAmount(Transform ui)](#float-getframeimagefillamounttransform-ui)
  * [void SetFrameImageFillHorizontal(Transform ui)](#void-setframeimagefillhorizontaltransform-ui)
  * [void SetFrameImageFillVertical(Transform ui)](#void-setframeimagefillverticaltransform-ui)
  * [void SetFrameImageFillRadial(Transform ui)](#void-setframeimagefillradialtransform-ui)
  * [void SetFrameImageFillOrigin(Transform ui, int origin)](#void-setframeimagefillorigintransform-ui-int-origin)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Custom UI (5/8) {Trigger-API-ReferenceDCEI-FunctionsCustom-UI-58}

[](overview-start)

[](overview-end)

## void SetFramePaddingLeft(Transform ui, float padding) {void-SetFramePaddingLeftTransform-ui-float-padding}
```cs
void SetFramePaddingLeft(Transform ui, float padding)
```
#### Description
[](description-start)
Sets the left padding for a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set left padding for.
- *float* `padding` the left padding to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetPaddingLeft(frame, 20)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFramePaddingRight(Transform ui, float padding) {void-SetFramePaddingRightTransform-ui-float-padding}
```cs
void SetFramePaddingRight(Transform ui, float padding)
```
#### Description
[](description-start)
Sets the right padding for a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set right padding for.
- *float* `padding` the right padding to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetPaddingRight(frame1, 20)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFramePaddingTop(Transform ui, float padding) {void-SetFramePaddingTopTransform-ui-float-padding}
```cs
void SetFramePaddingTop(Transform ui, float padding)
```
#### Description
[](description-start)
Sets the top padding for a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set top padding for.
- *float* `padding` the top padding to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetPaddingTop(frame1, 20)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFramePaddingBottom(Transform ui, float padding) {void-SetFramePaddingBottomTransform-ui-float-padding}
```cs
void SetFramePaddingBottom(Transform ui, float padding)
```
#### Description
[](description-start)
Sets the bottom padding for a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set bottom padding for.
- *float* `padding` the bottom padding to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetPaddingBottom(frame1, 20)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameSpacing(Transform ui, float spacing) {void-SetFrameSpacingTransform-ui-float-spacing}
```cs
void SetFrameSpacing(Transform ui, float spacing)
```
#### Description
[](description-start)
Sets the spacing between child elements for a UI frame. This function affects frames that automatically position their children, such as stacks or scrolls. For scrolls, this function should be called on the content frame returned by [DCEI.GetScrollContent()](Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set spacing for.
- *float* `spacing` the spacing to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local stack = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(stack, 0, 0, 0, 0.4)
DCEI.SetSpacing(stack, 20)
DCEI.SetPadding(stack, 20)

local frame1 = DCEI.NewFrame(stack)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(stack)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewVStack()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack)
- [NewHStack()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newHstack)
- [NewGrid()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newgrid)
- [NewHScroll()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
[](extra-section-end)

## void SetFrameLeftAlignment(Transform ui) {void-SetFrameLeftAlignmentTransform-ui}
```cs
void SetFrameLeftAlignment(Transform ui)
```
#### Description
[](description-start)
Sets left alignment for a UI frame's contents.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set content alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetLeftAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameRightAlignment(Transform ui) {void-SetFrameRightAlignmentTransform-ui}
```cs
void SetFrameRightAlignment(Transform ui)
```
#### Description
[](description-start)
Sets right alignment for a UI frame's contents.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set content alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetRightAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameTopAlignment(Transform ui) {void-SetFrameTopAlignmentTransform-ui}
```cs
void SetFrameTopAlignment(Transform ui)
```
#### Description
[](description-start)
Sets top alignment for a UI frame's contents.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set content alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetTopAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameBottomAlignment(Transform ui) {void-SetFrameBottomAlignmentTransform-ui}
```cs
void SetFrameBottomAlignment(Transform ui)
```
#### Description
[](description-start)
Sets bottom alignment for a UI frame's contents.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set content alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetBottomAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameCenterAlignment(Transform ui) {void-SetFrameCenterAlignmentTransform-ui}
```cs
void SetFrameCenterAlignment(Transform ui)
```
#### Description
[](description-start)
Sets center alignment for a UI frame's contents. This is the default alignment.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set content alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)
DCEI.SetBottomAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)

DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetCenterAlignment(frame1)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameLeftAlignmentInParent(Transform ui) {void-SetFrameLeftAlignmentInParentTransform-ui}
```cs
void SetFrameLeftAlignmentInParent(Transform ui)
```
#### Description
[](description-start)
Aligns a frame to its parent's left edge.

Note that setting left/right alignment won't work for frames that have their horizontal alignment determined by another source (ex, the children frames of an HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
DCEI.SetLeftAlignmentInParent(frame2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameRightAlignmentInParent(Transform ui) {void-SetFrameRightAlignmentInParentTransform-ui}
```cs
void SetFrameRightAlignmentInParent(Transform ui)
```
#### Description
[](description-start)
Aligns a frame to its parent's right edge.

Note that setting left/right alignment won't work for frames that have their horizontal alignment determined by another source (ex, the children frames of a HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
DCEI.SetRightAlignmentInParent(frame2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameTopAlignmentInParent(Transform ui) {void-SetFrameTopAlignmentInParentTransform-ui}
```cs
void SetFrameTopAlignmentInParent(Transform ui)
```
#### Description
[](description-start)
Aligns a frame to its parent's top edge.

Note that setting top/bottom alignment won't work for frames that have their vertical alignment determined by another source (ex, the children frames of a VStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
DCEI.SetTopAlignmentInParent(frame2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameBottomAlignmentInParent(Transform ui) {void-SetFrameBottomAlignmentInParentTransform-ui}
```cs
void SetFrameBottomAlignmentInParent(Transform ui)
```
#### Description
[](description-start)
Aligns a frame to its parent's bottom edge.

Note that setting top/bottom alignment won't work for frames that have their vertical alignment determined by another source (ex, the children frames of a VStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to set alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
DCEI.SetBottomAlignmentInParent(frame2)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameCenterAlignmentInParent(Transform ui) {void-SetFrameCenterAlignmentInParentTransform-ui}
```cs
void SetFrameCenterAlignmentInParent(Transform ui)
```
#### Description
[](description-start)
Aligns a frame to its parent's center. This is the default alignment.

Note that setting top/bottom alignment won't work for frames that have their alignment determined by another source (ex, the children frames of a VStack or HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set alignment for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame1, 200, 200)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
DCEI.SetBottomAlignmentInParent(frame2)

DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetCenterAlignmentInParent(frame2)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameHorizontalOffsetInParent(Transform ui, float value) {void-SetFrameHorizontalOffsetInParentTransform-ui-float-value}
```cs
void SetFrameHorizontalOffsetInParent(Transform ui, float value)
```
#### Description
[](description-start)
Offsets a frame horizontally from its starting position in its parent.

Note that setting an offset won't work for frames that have their alignment determined by another source (ex, the children frames of a VStack or HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the offset for.
- *float* `value` the offset distance.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 200, 200)
DCEI.SetBackgroundImageColor(frame, 1, 0, 1, 0.4)
DCEI.SetHorizontalOffsetInParent(frame, 200)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameVerticalOffsetInParent(Transform ui, float value) {void-SetFrameVerticalOffsetInParentTransform-ui-float-value}
```cs
void SetFrameVerticalOffsetInParent(Transform ui, float value)
```
#### Description
[](description-start)
Offsets a frame vertically from its starting position in its parent.

Note that setting an offset won't work for frames that have their alignment determined by another source (ex, the children frames of a VStack or HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the offset for.
- *float* `value` the offset distance.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 200, 200)
DCEI.SetBackgroundImageColor(frame, 1, 0, 1, 0.4)
DCEI.SetVerticalOffsetInParent(frame, 100)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameReverseChildrenFrameOrder(Transform ui, bool value) {void-SetFrameReverseChildrenFrameOrderTransform-ui-bool-value}
```cs
void SetFrameReverseChildrenFrameOrder(Transform ui, bool value)
```
#### Description
[](description-start)
Reverses the order in which frames are added to a [HStack](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhstack), [VStack](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack), [HScroll](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll), or [VScroll](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll). This will affect newly added child frames as well as any child frames that have already been added.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to reverse the layout order for.
- *bool* `value` if true, reverses the layout order.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua    
local stack = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(stack, 0, 0, 0, 0.4)
DCEI.SetSpacing(stack, 20)
DCEI.SetPadding(stack, 20)

local frame1 = DCEI.NewFrame(stack)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 1, 0.4)

local frame2 = DCEI.NewFrame(stack)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)

DCEI.TriggerAddTimerEventElapsed(
    function()
        DCEI.SetReverseLayoutOrder(stack, true)
    end,
    1, true
)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewVStack()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack)
- [NewHStack()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newHstack)
- [NewGrid()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newgrid)
- [NewHScroll()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
[](extra-section-end)

## void SetFrameImage(Transform ui, string name) {void-SetFrameImageTransform-ui-string-name}
```cs
void SetFrameImage(Transform ui, string name)
```
#### Description
[](description-start)
Sets the background image of a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image for.
- *string* `name` the image name.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameImageExpression(Transform ui, string expression) {void-SetFrameImageExpressionTransform-ui-string-expression}
```cs
void SetFrameImageExpression(Transform ui, string expression)
```
#### Description
[](description-start)
Sets the background image of a frame to the given expression. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image for.
- *string* `expression` the expression.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(data_frame, 100, 100)

local data = {image = "airship_onMap"}
DCEI.BindData("data", data)
DCEI.SetBackgroundImageExpression(data_frame, "data.image")

local unit_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(unit_frame, 100, 100)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)

-- this will display the icon of the bound unit, however none of the default units have icons
DCEI.SetBackgroundImageExpression(unit_frame, "selected.Info.Icon")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

## void SetFrameImageGrayScaleExpression(Transform ui, string expression) {void-SetFrameImageGrayScaleExpressionTransform-ui-string-expression}
```cs
void SetFrameImageGrayScaleExpression(Transform ui, string expression)
```
#### Description
[](description-start)
Sets the background image of a frame to the given expression in gray scale. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image for.
- *string* `expression` the expression. The expression should evaluate out to a `0` or `1`, corresponding to a `false` or `true`, respectively. Does not accept `true` or `false` by itself.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(data_frame, 100, 100)

local data = {image = "airship_onMap", gray = 1}
DCEI.BindData("data", data)
DCEI.SetBackgroundImageExpression(data_frame, "data.image")
DCEI.SetBackgroundImageGrayScaleExpression(data_frame, "data.gray")

local unit_frame = DCEI.NewFrame(vstack)
DCEI.SetSize(unit_frame, 100, 100)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)

-- this will display the icon of the bound unit, however none of the default units have icons
DCEI.SetBackgroundImageExpression(unit_frame, "selected.Info.Icon")

-- background image will be grayed out while the unit's health is >0
DCEI.SetBackgroundImageGrayScaleExpression(unit_frame, "selected.Health.Fraction")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
[](extra-section-end)

## void SetButtonFrameEnableExpression(Transform ui, string expression) {void-SetButtonFrameEnableExpressionTransform-ui-string-expression}
```cs
void SetButtonFrameEnableExpression(Transform ui, string expression)
```
#### Description
[](description-start)
Sets an expression to enable a button. Expressions use data bound by [DCEI.BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the button to enable.
- *string* `expression` the expression. The expression should evaluate out to a `0` or `1`, corresponding to a `false` or `true`, respectively. Does not accept `true` or `false` by itself.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vstack = DCEI.NewVStack(DCEI.GetUiRoot())

local data_button = DCEI.NewButton(vstack)
DCEI.SetSize(data_button, 100, 100)

local btn_data = {enable = 0}
DCEI.BindData("data", btn_data)
DCEI.SetEnableButtonExpression(data_button, "data.enable")

local unit_button = DCEI.NewButton(vstack)
DCEI.SetSize(unit_button, 100, 100)

local unit = DCEI.CreateUnit(1, 1, "Standard MeleeUnit 2", 16, 16, 0, -1)
DCEI.BindUnit("selected", unit)

-- button will be disabled when the unit is dead
DCEI.SetEnableButtonExpression(unit_button, "selected.Health.Fraction")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [BindUnit()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit)
- [BindData()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata)
- [](extra-section-end)

## SetBackgroundImageTiled()
```cs
void SetBackgroundImageTiled(Transform ui, bool setTiled)
```
#### Description
[](description-start)
Sets the tiling of the background image for a UI frame. If tiling is disabled, the image is stretched to fill the frame. You can adjust the tiling resolution with [DCEI.SetPixelsPerUnitMultiplier](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setpixelsperunitmultiplier).
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image for.
- *bool* `setTiled` if true, enables background image tiling (with the original resolution of the background image). This is false by default for newly created frames.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 400, 400)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageTiled(frame, true)
```
[](example-usage-end)

[](extra-section-start)
[](extra-section-end)

## void SetFrameImageTiled(Transform ui, bool setTiled) {void-SetFrameImageTiledTransform-ui-bool-setTiled}
```cs
void SetFrameImageTiled(Transform ui, bool setTiled)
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

## void SetFramePixelsPerUnitMultiplier(Transform ui, float pixelsPerUnitMultiplier) {void-SetFramePixelsPerUnitMultiplierTransform-ui-float-pixelsPerUnitMultiplier}
```cs
void SetFramePixelsPerUnitMultiplier(Transform ui, float pixelsPerUnitMultiplier)
```
#### Description
[](description-start)
Sets the pixels per unit multiplier for a UI frame. This multiplier is the ratio between screen units and image pixels. This can be used to adjust the tiling resolution of frames using [DCEI.SetBackgroundImageTiled()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagetiled) and the edge/corner resolution of nineslice textures.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the multiplier for.
- *float* `pixelsPerUnitMultiplier` the pixels per unit multiplier.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- This would reduce the frame's background image's size to 1/5.
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetSize(frame, 500, 500)
DCEI.SetPixelsPerUnitMultiplier(frame, 5)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetBackgroundImageTiled()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagetiled)
[](extra-section-end)

## void SetFrameImageFillAmount(Transform ui, float fill) {void-SetFrameImageFillAmountTransform-ui-float-fill}
```cs
void SetFrameImageFillAmount(Transform ui, float fill)
```
#### Description
[](description-start)
Sets the fill amount for the background image.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image fill amount for.
- *float* `fill` the fill amount (between 0 and 1).
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageFillAmount(frame, 0.5)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
- [SetBackgroundImageFillHorizontal()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
- [SetBackgroundImageFillVertical()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
- [SetBackgroundImageFillRadial()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
- [SetBackgroundImageFillOrigin()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

## float GetFrameImageFillAmount(Transform ui) {float-GetFrameImageFillAmountTransform-ui}
```cs
float GetFrameImageFillAmount(Transform ui)
```
#### Description
[](description-start)
Returns the background image fill amount.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to get the background image fill amount of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageFillAmount(frame, 0.5)

local fill = DCEI.GetBackgroundImageFillAmount(frame)
DCEI.LogMessage("Frame background image fill amount: " .. fill)
```
[](example-usage-end)

[](extra-section-start)
- [SetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [SetBackgroundImageFillHorizontal()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
- [SetBackgroundImageFillVertical()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
- [SetBackgroundImageFillRadial()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
- [SetBackgroundImageFillOrigin()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

## void SetFrameImageFillHorizontal(Transform ui) {void-SetFrameImageFillHorizontalTransform-ui}
```cs
void SetFrameImageFillHorizontal(Transform ui)
```
#### Description
[](description-start)
Sets the background image fill for a frame to be horizontal. This is the default fill direction.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image fill direction for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageFillAmount(frame, 0.5)
DCEI.SetBackgroundImageFillHorizontal(frame)
```
[](example-usage-end)

[](extra-section-start)
- [SetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [GetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
- [SetBackgroundImageFillVertical()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
- [SetBackgroundImageFillRadial()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
- [SetBackgroundImageFillOrigin()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

## void SetFrameImageFillVertical(Transform ui) {void-SetFrameImageFillVerticalTransform-ui}
```cs
void SetFrameImageFillVertical(Transform ui)
```
#### Description
[](description-start)
Sets the background image fill for a frame to be vertical. The default fill direction is horizontal.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image fill direction for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageFillAmount(frame, 0.5)
DCEI.SetBackgroundImageFillVertical(frame)
```
[](example-usage-end)

[](extra-section-start)
- [SetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [GetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
- [SetBackgroundImageFillHorizontal()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
- [SetBackgroundImageFillRadial()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
- [SetBackgroundImageFillOrigin()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

## void SetFrameImageFillRadial(Transform ui) {void-SetFrameImageFillRadialTransform-ui}
```cs
void SetFrameImageFillRadial(Transform ui)
```
#### Description
[](description-start)
Sets the background image fill for a frame to be radial. This is useful for making circular progress bars. The default fill direction is horizontal.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the frame to set the background image fill direction for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.SetBackgroundImageFillAmount(frame, 0.75)
DCEI.SetBackgroundImageFillRadial(frame)
```
[](example-usage-end)

[](extra-section-start)
- [SetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [GetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
- [SetBackgroundImageFillHorizontal()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
- [SetBackgroundImageFillVertical()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
- [SetBackgroundImageFillOrigin()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillorigin)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

## void SetFrameImageFillOrigin(Transform ui, int origin) {void-SetFrameImageFillOriginTransform-ui-int-origin}
```cs
void SetFrameImageFillOrigin(Transform ui, int origin)
```
#### Description
[](description-start)
Sets the fill progress orientation of a UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- <i>Transform</i> `ui` the frame to modify.
- <i>int</i> `origin` the fill mode to apply. Accepted values:
  ```
  [0, 1] for horizontal or vertical fills ([left, right] and [bottom, top])
  [0, 1, 2, 3] for radial fills ([bottom, right, top, left])
  ```
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local countdown = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(countdown, "circle01")
DCEI.SetSize(countdown, 128, 128)

DCEI.SetBackgroundImageFillRadial(countdown)
DCEI.SetBackgroundImageFillOrigin(countdown, 1)
DCEI.SetBackgroundImageFillAmount(countdown, 0.75)
```
[](example-usage-end)

[](extra-section-start)
- [SetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamount)
- [GetBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#getbackgroundimagefillamount)
- [SetBackgroundImageFillHorizontal()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillhorizontal)
- [SetBackgroundImageFillVertical()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillvertical)
- [SetBackgroundImageFillRadial()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillradial)
- [SetBackgroundImageFillAmountExpression()](Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagefillamountexpression)
- [AnimateBackgroundImageFillAmount()](Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatebackgroundimagefillamount)
[](extra-section-end)

