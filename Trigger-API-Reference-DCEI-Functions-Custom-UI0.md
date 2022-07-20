<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Custom UI (1/7)](#trigger-api-referencedcei-functionscustom-ui-17)
  * [Transform GetUiRootFrame()](#transform-getuirootframe)
  * [Float2 GetUiCanvasSize(bool ignoreSafeArea)](#float2-getuicanvassizebool-ignoresafearea)
  * [float SetUiSizeMultiplier(float multiplier)](#float-setuisizemultiplierfloat-multiplier)
  * [Transform GetUiRootFrameForPlayer(int player)](#transform-getuirootframeforplayerint-player)
  * [void DestroyFrame(Transform ui)](#void-destroyframetransform-ui)
  * [bool FrameExists(Transform ui)](#bool-frameexiststransform-ui)
  * [Transform GetParentFrame(Transform item)](#transform-getparentframetransform-item)
  * [Transform CreateFrame(Transform parent)](#transform-createframetransform-parent)
  * [float GetFrameWidth(Transform ui)](#float-getframewidthtransform-ui)
  * [float GetFrameHeight(Transform ui)](#float-getframeheighttransform-ui)
  * [void SetFrameUseImageSizeRatio(Transform ui, float ratio)](#void-setframeuseimagesizeratiotransform-ui-float-ratio)
  * [void SetFrameAlpha(Transform ui, float alpha)](#void-setframealphatransform-ui-float-alpha)
  * [Transform CreateMaskFrame(Transform parent)](#transform-createmaskframetransform-parent)
  * [Transform CreateStencilMaskFrame(Transform parent)](#transform-createstencilmaskframetransform-parent)
  * [Transform CreateHighlightFrame(Transform parent)](#transform-createhighlightframetransform-parent)
  * [Transform CreateCameraFrame(Transform parent)](#transform-createcameraframetransform-parent)
  * [Transform CreateVStackFrame(Transform parent)](#transform-createvstackframetransform-parent)
  * [Transform CreateHStackFrame(Transform parent)](#transform-createhstackframetransform-parent)
  * [Transform CreateGridFrame(Transform parent)](#transform-creategridframetransform-parent)
  * [void SetGridFrameLeftAlignment(Transform ui)](#void-setgridframeleftalignmenttransform-ui)
  * [void SetGridFrameRightAlignment(Transform ui)](#void-setgridframerightalignmenttransform-ui)
  * [void SetGridFrameHorizontalCenterAlignment(Transform ui)](#void-setgridframehorizontalcenteralignmenttransform-ui)
  * [void SetGridFrameTopAlignment(Transform ui)](#void-setgridframetopalignmenttransform-ui)
  * [void SetGridFrameBottomAlignment(Transform ui)](#void-setgridframebottomalignmenttransform-ui)
  * [void SetGridFrameVerticalCenterAlignment(Transform ui)](#void-setgridframeverticalcenteralignmenttransform-ui)
  * [Transform CreateHScrollFrame(Transform parent)](#transform-createhscrollframetransform-parent)
  * [Transform CreateVScrollFrame(Transform parent)](#transform-createvscrollframetransform-parent)
  * [Transform CreateScrollFrame(Transform parent)](#transform-createscrollframetransform-parent)
  * [int GetFrameIndexInParent(Transform item)](#int-getframeindexinparenttransform-item)
  * [void SetFrameIndexInParent(Transform item, int index)](#void-setframeindexinparenttransform-item-int-index)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Custom UI (1/7)

[](overview-start)
- UI frames will either have a default size of 0 and expand to fit any children or attempt to fill their parent.
- Placing a frame that attempts to fill its parent inside a frame with a default size of 0 will cause the parent frame to expand to fill their parent.
## See Also
- [Trigger API Reference\DCEI Functions\Custom UI (2/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1)
- [Trigger API Reference\DCEI Functions\Custom UI (3/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2)
- [Trigger API Reference\DCEI Functions\Custom UI (4/4)](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3)
[](overview-end)

## Transform GetUiRootFrame()
```cs
Transform GetUiRootFrame()
```
#### Description
[](description-start)
Returns the root UI frame.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local ui_root = DCEI.GetUiRoot()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetUiCanvasSize(bool ignoreSafeArea)
```cs
Float2 GetUiCanvasSize(bool ignoreSafeArea)
```
#### Description
[](description-start)
Returns the UI canvas size.
[](description-end)

#### Parameters
[](parameters-start)
- *bool* `ignoreSafeArea` if true, ignores any safe areas.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local ui_canvas_size = DCEI.GetUiCanvasSize(true)
DCEI.LogMessage("UI canvas X dim: " .. ui_canvas_size.x .. " Y dim: " .. ui_canvas_size.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float SetUiSizeMultiplier(float multiplier)
```cs
float SetUiSizeMultiplier(float multiplier)
```
#### Description
[](description-start)
Applies a multiplier to all size parameters of all custom UI frames. This was added to help migrate legacy maps to portrait mode, due to the canvas scaling change.
[](description-end)

#### Parameters
[](parameters-start)
- <i>float</i> `multiplier` the global multiplier to apply to all custom UI.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local multiplier = 16/9
DCEI.SetUiSizeMultiplier(multiplier)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform GetUiRootFrameForPlayer(int player)
```cs
Transform GetUiRootFrameForPlayer(int player)
```
#### Description
[](description-start)
Returns the root UI frame for the given player.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` the player to return the root UI frame for.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local ui_root = DCEI.GetUiRootForPlayer(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void DestroyFrame(Transform ui)
```cs
void DestroyFrame(Transform ui)
```
#### Description
[](description-start)
Destroys the given UI frame and all its children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to destroy.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.Destroy(frame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool FrameExists(Transform ui)
```cs
bool FrameExists(Transform ui)
```
#### Description
[](description-start)
Returns true if the given UI exists.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame to check.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local ui_exists = DCEI.UiExists(DCEI.GetUiRoot())
DCEI.LogMessage("Root UI exists: " .. tostring(ui_exists))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform GetParentFrame(Transform item)
```cs
Transform GetParentFrame(Transform item)
```
#### Description
[](description-start)
Returns the parent frame of the given UI frame.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `item` the UI frame to return the parent frame of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local parent_frame = DCEI.GetParentFrame(frame)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform CreateFrame(Transform parent)
```cs
Transform CreateFrame(Transform parent)
```
#### Description
[](description-start)
Creates and returns a new frame as a child of the given a parent frame. This frame has a default height/width of 0 and expands to fit any children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- creates a red square
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 200, 200)
DCEI.SetBackgroundImageColor(frame, 1, 0, 0, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetFrameWidth(Transform ui)
```cs
float GetFrameWidth(Transform ui)
```
#### Description
[](description-start)
Returns the width of a UI frame. Note that UI frame size changes are applied at the end of a game update, so you'd need to wait a frame after changing the size of a UI frame to get the new dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local root_width = DCEI.GetFrameWidth(DCEI.GetUiRoot())
DCEI.LogMessage("The width of the root UI frame is: " .. root_width)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetFrameHeight(Transform ui)
```cs
float GetFrameHeight(Transform ui)
```
#### Description
[](description-start)
Returns the height of a UI frame. Note that UI frame size changes are applied at the end of a game update, so you'd need to wait a frame after changing the size of a UI frame to get the new dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local root_height = DCEI.GetFrameHeight(DCEI.GetUiRoot())
DCEI.LogMessage("The height of the root UI frame is: " .. root_height)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameUseImageSizeRatio(Transform ui, float ratio)
```cs
void SetFrameUseImageSizeRatio(Transform ui, float ratio)
```
#### Description
[](description-start)
Makes the given UI frame set its sized based on the texture used for it's background image. This ratio determines the rendering size of the frame, where `1` will use the original dimensions of the texture. Once set, setting either height or width (but not both) will adjust the other dimension proportionally to match the size ratio.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame.
- *float* `ratio` the image size ratio.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(frame, "airship_onMap")
DCEI.UseImageSizeRatio(frame, 2)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetBackgroundImage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage)
[](extra-section-end)

## void SetFrameAlpha(Transform ui, float alpha)
```cs
void SetFrameAlpha(Transform ui, float alpha)
```
#### Description
[](description-start)
Sets the transparency for the given UI frame and all of its children. This option with have a compounding effect with an alpha value set by [SetBackgroundImageColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2). Child frames cannot be made less transparent than their parent with this function.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `ui` the UI frame.
- *float* `alpha` the frame transparency, from 0 to 1, where 0 is transparent and 1 is opaque.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 200, 200)
DCEI.SetBackgroundImageColor(frame, 1, 0, 0, 1)
DCEI.SetFrameAlpha(frame, 0.5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform CreateMaskFrame(Transform parent)
```cs
Transform CreateMaskFrame(Transform parent)
```
#### Description
[](description-start)
Creates a mask. Masks can be used to 'crop' child frames to the masks size/shape. If given a background image, the opaque white pixels will be used to determine the shape of the effect. By default, this frame type attempts to fill its parent size unless given explicit dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- mask's its children using a circle texture
local mask = DCEI.NewMask(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(mask, "circle_mask")
DCEI.SetSize(mask, 150, 150)
    
-- frame to mask (note the original texture is square)
local frame = DCEI.NewFrame(mask)
DCEI.SetBackgroundImage(frame, "question_green")
DCEI.SetSize(frame, 200, 200)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetBackgroundImage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage)
- [NewStencilMask()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newstencilmask)
[](extra-section-end)

## Transform CreateStencilMaskFrame(Transform parent)
```cs
Transform CreateStencilMaskFrame(Transform parent)
```
#### Description
[](description-start)
Creates a stencil mask. Stencil masks can be used to 'cut holes' in a parent mask frame. Similar to a mask frame, if given a background image, the white/opaque values will be used to determine the shape of the effect. A stencil mask will also cut through any of its sibling frames. By default, this frame type attempts to fill its parent size unless given explicit dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- fullscreen mask that can be used by the stencil
local mask = DCEI.NewMask(DCEI.GetUiRoot())

-- stencil used to cut out a section from the mask and its children
local stencil = DCEI.NewStencilMask(mask)
DCEI.SetSize(stencil, 100, 100)
DCEI.SetBackgroundImage(stencil, "circle_mask")

-- this frame will be affected by the stencil
local frame_to_stencil = DCEI.NewFrame(mask)
DCEI.SetMatchParent(frame_to_stencil, true, true)
DCEI.SetBackgroundImageColor(frame_to_stencil, 0, 0, 0, 0.5)

```
[](example-usage-end)

[](extra-section-start)
#### Related
- [NewMask()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newmask)
- [SetBackgroundImage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage)
- [SetStencilMaskOnlyAffectChildren()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setstencilmaskonlyaffectchildren)
[](extra-section-end)

## Transform CreateHighlightFrame(Transform parent)
```cs
Transform CreateHighlightFrame(Transform parent)
```
#### Description
[](description-start)
Creates a highlight frame. If the highlight is given a background image, it will animate a highlight effect across the texture; otherwise the highlight will display a simple animation around its border. This frame type has a default size of 0 and expands to fit any children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local highlight = DCEI.NewHighlight(DCEI.GetUiRoot())
local frame = DCEI.NewFrame(highlight)
DCEI.SetSize(frame, 100, 100)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform CreateCameraFrame(Transform parent)
```cs
Transform CreateCameraFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new camera frame. Camera frames can be used to project views of the game world onto a UI frame. This can be used to make animated portraits using in-game models, among other uses. Requires the use of helper functions to set default values.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- create unit
DCEI.CreateUnit(1, 1, "Standard MeleeUnit", 16, 12, 0, -1)

-- create camera frame border
local container = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(container, "frame01")
DCEI.SetPadding(container, 10)
    
-- create camera frame facing our unit
local camera = DCEI.NewCameraFrame(container)
DCEI.SetSize(camera, 150, 150)
DCEI.SetCameraFrameSize(camera, 200, 200, true)
DCEI.SetCameraFramePosition(camera, 16, 1, 11)
DCEI.SetCameraFrameRotation(camera, 35, 0, 0)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetCameraFrameSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframesize)
- [SetCameraFramePosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeposition)
- [SetCameraFrameRotation()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframerotation)
- [AnimateCameraFramePosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#animatecameraframeposition)
- [AnimateCameraFrameRotation()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#animatecameraframerotation)
- [AnimateCameraFrameOrthographicSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#animatecameraframeorthographicsize)
- [SetCameraFrameCullingMask()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframecullingmask)
- [SetUiCameraBackgroundColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setuicamerabackgroundcolor)
- [SetCameraFrameOrthographic()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeorthographic)
- [SetCameraFrameOrthographicSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeorthographicsize)
- [NewMiniMapFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newminimapframe)
[](extra-section-end)

## Transform CreateVStackFrame(Transform parent)
```cs
Transform CreateVStackFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new vertical stack. This frame will arrange child frames vertically within it. By default, child frames are stacked from top to bottom. This frame type has a default size of 0 and expands to fit any children.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local stack = DCEI.NewVStack(DCEI.GetUiRoot())
DCEI.SetSize(stack, 200, 600)
DCEI.SetBackgroundImageColor(stack, 0, 0, 1, 0.2)

local frame1 = DCEI.NewFrame(stack)
DCEI.SetSize(frame1, 200, 100)
DCEI.SetBackgroundImageColor(frame1, 1, 1, 0, 0.5)

local frame2 = DCEI.NewFrame(stack)
DCEI.SetSize(frame2, 200, 100)
DCEI.SetBackgroundImageColor(frame2, 1, 0, 1, 0.4)

local frame3 = DCEI.NewFrame(stack)
DCEI.SetSize(frame3, 200, 100)
DCEI.SetBackgroundImageColor(frame3, 1, 0, 0, 0.6)

local frame4 = DCEI.NewFrame(stack)
DCEI.SetSize(frame4, 200, 100)
DCEI.SetBackgroundImageColor(frame4, 1, 1, 1, 0.3)

local frame5 = DCEI.NewFrame(stack)
DCEI.SetSize(frame5, 200, 100)
DCEI.SetBackgroundImageColor(frame5, 1, 1, 0, 1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetReverseLayoutOrder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setreverselayoutorder)
- [SetSpacing()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setspacing)
- [GetFrameIndexInParent()](#getframeindexinparent)
- [SetFrameIndexInParent()](#setframeindexinparent)
[](extra-section-end)

## Transform CreateHStackFrame(Transform parent)
```cs
Transform CreateHStackFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new horizontal stack. This frame will arrange child frames horizontally within it. By default, child frames are stacked from left to right. This frame type has a default size of 0 and expands to fit any children. If this frame is assigned a set size, oversized child frames will overflow.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local stack = DCEI.NewHStack(DCEI.GetUiRoot())
DCEI.SetBackgroundImageColor(stack, 0, 0, 1, 0.2)
DCEI.SetSize(stack, 600, 100)

local frame1 = DCEI.NewFrame(stack)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImageColor(frame1, 1, 1, 0, 0.5)

local frame2 = DCEI.NewFrame(stack)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 1, 0, 1, 0.4)

local frame3 = DCEI.NewFrame(stack)
DCEI.SetSize(frame3, 100, 100)
DCEI.SetBackgroundImageColor(frame3, 1, 0, 0, 0.6)

local frame4 = DCEI.NewFrame(stack)
DCEI.SetSize(frame4, 100, 100)
DCEI.SetBackgroundImageColor(frame4, 1, 1, 1, 0.3)

local frame5 = DCEI.NewFrame(stack)
DCEI.SetSize(frame5, 100, 100)
DCEI.SetBackgroundImageColor(frame5, 1, 1, 0, 1)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetReverseLayoutOrder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setreverselayoutorder)
- [SetSpacing()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setspacing)
- [GetFrameIndexInParent()](#getframeindexinparent)
- [SetFrameIndexInParent()](#setframeindexinparent)
[](extra-section-end)

## Transform CreateGridFrame(Transform parent)
```cs
Transform CreateGridFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new grid. This frame will arrange child frames in a grid by determining the number of rows/columns automatically from the cellWidth and cellHeight properties. This should be followed by [SetGridCellHeight()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setgridcellheight) and [SetGridCellWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setgridcellwidth) to set the aforementioned properties, as it does not have default values for either.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local grid = DCEI.NewGrid(DCEI.GetUiRoot())
DCEI.SetGridCellHeight(grid, 100)
DCEI.SetGridCellWidth(grid, 100)
DCEI.SetSize(grid, 200, 200)

local content1 = DCEI.NewText(grid)
DCEI.SetText(content1, "a")
DCEI.SetSize(content1, 100, 100)
local content2 = DCEI.NewText(grid)
DCEI.SetText(content2, "b")
DCEI.SetSize(content2, 100, 100)
local content3 = DCEI.NewText(grid)
DCEI.SetText(content3, "c")
DCEI.SetSize(content3, 100, 100)
local content4 = DCEI.NewText(grid)
DCEI.SetText(content4, "d")
DCEI.SetSize(content4, 100, 100)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [SetGridCellHeight()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setgridcellheight)
- [SetGridCellWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setgridcellwidth)
- [SetReverseLayoutOrder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setreverselayoutorder)
- [SetSpacing()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setspacing)
- [GetFrameIndexInParent()](#getframeindexinparent)
- [SetFrameIndexInParent()](#setframeindexinparent)
[](extra-section-end)

## void SetGridFrameLeftAlignment(Transform ui)
```cs
void SetGridFrameLeftAlignment(Transform ui)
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
DCEI.SetGridFrameLeftAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGridFrameRightAlignment(Transform ui)
```cs
void SetGridFrameRightAlignment(Transform ui)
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
DCEI.SetGridFrameRightAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGridFrameHorizontalCenterAlignment(Transform ui)
```cs
void SetGridFrameHorizontalCenterAlignment(Transform ui)
```
#### Description
[](description-start)
Sets horizontal center alignment for a UI frame's contents.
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
DCEI.SetGridFrameHorizontalCenterAlignment(frame1, 1, 0, 1, 0.4)
DCEI.SetTopAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGridFrameTopAlignment(Transform ui)
```cs
void SetGridFrameTopAlignment(Transform ui)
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
DCEI.SetGridFrameTopAlignment(frame1, 1, 0, 1, 0.4)
DCEI.SetTopAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGridFrameBottomAlignment(Transform ui)
```cs
void SetGridFrameBottomAlignment(Transform ui)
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
DCEI.SetGridFrameBottomAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetGridFrameVerticalCenterAlignment(Transform ui)
```cs
void SetGridFrameVerticalCenterAlignment(Transform ui)
```
#### Description
[](description-start)
Sets vertical center alignment for a UI frame's contents.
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
DCEI.SetGridFrameVerticalCenterAlignment(frame1, 1, 0, 1, 0.4)
DCEI.SetTopAlignment(frame1)

local frame2 = DCEI.NewFrame(frame1)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 0, 1, 1, 0.4)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Transform CreateHScrollFrame(Transform parent)
```cs
Transform CreateHScrollFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new horizontal scrolling frame. This frame functions similarly to a [HStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhstack), in that it will arrange its child frames horizontally, however this frame also supports horizontal scrolling if the contents would be larger than the size of the scroll frame. Do not place content inside this frame directly, instead use [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent) to fetch the content frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local hscroll_frame = DCEI.NewHScroll(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(hscroll_frame, "frame01")
DCEI.SetSize(hscroll_frame, 350, 120)
    
local hscroll_content = DCEI.GetScrollContent(hscroll_frame)
DCEI.SetSpacing(hscroll_content, 10)
DCEI.SetPadding(hscroll_content, 10)
    
local frame1 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImage(frame1, "frame01_blue")
    
local frame2 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImage(frame2, "frame01_brown")
    
local frame3 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame3, 100, 100)
DCEI.SetBackgroundImage(frame3, "frame01_purple")
    
local frame4 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame4, 100, 100)
DCEI.SetBackgroundImage(frame4, "frame01_grey")
    
local frame5 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame5, 100, 100)
DCEI.SetBackgroundImage(frame5, "frame01_yellow")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [HStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhstack)
- [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent)
- [SetScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollposition)
- [GetScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollposition)
- [SetScrollInertia()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollinertia)
- [SetEnableScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setenablescroll)
- [SetScrollDecelerationRate()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrolldecelerationrate)
- [SetScrollContentAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollcontentalignment)
- [AnimateScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatescrollposition)
[](extra-section-end)

## Transform CreateVScrollFrame(Transform parent)
```cs
Transform CreateVScrollFrame(Transform parent)
```
#### Description
[](description-start)
Creates a new vertically scrolling frame. This frame functions similarly to a [VStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack), in that it will arrange its child frames vertically, however this frame also supports vertical scrolling if the contents would be larger than the size of the scroll frame. Do not place content inside this frame directly, instead use [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent) to fetch the content frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local vscroll_frame = DCEI.NewVScroll(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(vscroll_frame, "frame01")
DCEI.SetSize(vscroll_frame, 120, 350)

local vscroll_content = DCEI.GetScrollContent(vscroll_frame)
DCEI.SetSpacing(vscroll_content, 10)
DCEI.SetPadding(vscroll_content, 10)

local frame1 = DCEI.NewFrame(vscroll_content)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImage(frame1, "frame01_blue")

local frame2 = DCEI.NewFrame(vscroll_content)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImage(frame2, "frame01_brown")

local frame3 = DCEI.NewFrame(vscroll_content)
DCEI.SetSize(frame3, 100, 100)
DCEI.SetBackgroundImage(frame3, "frame01_purple")

local frame4 = DCEI.NewFrame(vscroll_content)
DCEI.SetSize(frame4, 100, 100)
DCEI.SetBackgroundImage(frame4, "frame01_grey")

local frame5 = DCEI.NewFrame(vscroll_content)
DCEI.SetSize(frame5, 100, 100)
DCEI.SetBackgroundImage(frame5, "frame01_yellow")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [VStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack)
- [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent)
- [SetScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollposition)
- [GetScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollposition)
- [SetScrollInertia()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollinertia)
- [SetEnableScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setenablescroll)
- [SetScrollDecelerationRate()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrolldecelerationrate)
- [SetScrollContentAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollcontentalignment)
- [AnimateScrollPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatescrollposition)
[](extra-section-end)

## Transform CreateScrollFrame(Transform parent)
```cs
Transform CreateScrollFrame(Transform parent)
```
#### Description
[](description-start)
Creates a horizontally and vertically scrolling frame. Useful for making scrollable maps. Do not place content inside this frame directly, instead use [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent)] to fetch the content frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `parent` the parent frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local scroll_frame = DCEI.NewScroll(DCEI.GetUiRoot())
DCEI.SetSize(scroll_frame, 500, 500)
DCEI.SetBackgroundImageColor(scroll_frame, 1, 0, 0, 0.3)
DCEI.SetScrollInertia(scroll_frame, false)
local scroll_content = DCEI.GetScrollContent(scroll_frame)

local big_content = DCEI.NewFrame(scroll_content)
DCEI.SetSize(big_content, 1000, 1000)
DCEI.SetBackgroundImageColor(big_content, 0, 0, 1, 0.4)

local small_content = DCEI.NewFrame(scroll_content)
DCEI.SetSize(small_content, 100, 100)
DCEI.SetBackgroundImageColor(small_content, 0, 1, 0, 0.4)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent)
- [SetScrollPosition2D()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollposition2d)
- [GetScrollPosition2D()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#Getscrollposition2d)
- [SetScrollInertia()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollinertia)
- [SetEnableScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setenablescroll)
- [SetScrollDecelerationRate()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrolldecelerationrate)
- [SetScrollContentAlignment()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#setscrollcontentalignment)
- [AnimateScrollPosition2D()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#animatescrollposition2d)
[](extra-section-end)

## int GetFrameIndexInParent(Transform item)
```cs
int GetFrameIndexInParent(Transform item)
```
#### Description
[](description-start)
Returns the given UI frame's child index in its parent UI frame. This can be useful for getting an item's position from within a stack.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `item` the UI frame to return the child index of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local stack = DCEI.NewHStack(DCEI.GetUiRoot())
DCEI.SetSize(stack, 100, 100)
        
local frame1 = DCEI.NewFrame(stack)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImageColor(frame1, 1, 0, 0, 0.4)
        
local frame2 = DCEI.NewFrame(stack)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImageColor(frame2, 1, 0, 0, 0.6)
        
local frame3 = DCEI.NewFrame(stack)
DCEI.SetSize(frame3, 100, 100)
DCEI.SetBackgroundImageColor(frame3, 1, 0, 0, 0.8)
        
local frame4 = DCEI.NewFrame(stack)
DCEI.SetSize(frame4, 100, 100)
DCEI.SetBackgroundImageColor(frame4, 0, 1, 0, 1)
        
local frame_index = DCEI.GetFrameIndexInParent(frame4)
DCEI.LogMessage("The child index of 'frame4' is: " .. frame_index)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetFrameIndexInParent(Transform item, int index)
```cs
void SetFrameIndexInParent(Transform item, int index)
```
#### Description
[](description-start)
Sets the given UI frame's child index in its parent UI frame. If the new index already has a UI frame assigned to it, the frame will be inserted at the new position and its siblings indices will update to match the new order. Indices must be contiguous, trying to set a child's index to a non-contiguous index will just set it to the last contiguous index. The frame index is by default the order in which the child frames were created within the parent.
[](description-end)

#### Parameters
[](parameters-start)
- *Transform* `item` the UI frame to set the child index of.
- *int* `index` the new child index.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local hscroll_frame = DCEI.NewHScroll(DCEI.GetUiRoot())
DCEI.SetBackgroundImage(hscroll_frame, "frame01")
DCEI.SetSize(hscroll_frame, 350, 120)

local hscroll_content = DCEI.GetScrollContent(hscroll_frame)
DCEI.SetSpacing(hscroll_content, 10)
DCEI.SetPadding(hscroll_content, 10)

local frame1 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame1, 100, 100)
DCEI.SetBackgroundImage(frame1, "frame01_blue")

local frame2 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame2, 100, 100)
DCEI.SetBackgroundImage(frame2, "frame01_brown")

local frame3 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame3, 100, 100)
DCEI.SetBackgroundImage(frame3, "frame01_purple")
-- This will move 'frame3' to the first index, causing it to display first
DCEI.SetFrameIndexInParent(frame3, 1)

local frame4 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame4, 100, 100)
DCEI.SetBackgroundImage(frame4, "frame01_grey")

local frame5 = DCEI.NewFrame(hscroll_content)
DCEI.SetSize(frame5, 100, 100)
DCEI.SetBackgroundImage(frame5, "frame01_yellow")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

