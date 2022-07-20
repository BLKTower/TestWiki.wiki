<table ><tbody ><tr></tr><tr><td><details>
  <summary><b>Table of Contents</b></summary><hr>

- [Mods\UserInterface Mod](#modsuserinterface-mod)
  - [Features](#features)
  - [Usage Instruction](#usage-instruction)
- [Layout Methods](#layout-methods)
  - [Layout:Show()](#layoutshow)
    - [Description](#description)
  - [Layout:Hide()](#layouthide)
    - [Description](#description-1)
  - [Layout:HideImmediate()](#layouthideimmediate)
    - [Description](#description-2)
  - [Layout:Destroy()](#layoutdestroy)
    - [Description](#description-3)
  - [Layout:AddFrameReference()](#layoutaddframereference)
    - [Description](#description-4)
    - [Example Usage](#example-usage)
  - [Layout:OnShow()](#layoutonshow)
    - [Description](#description-5)
    - [Example Usage](#example-usage-1)
  - [Layout:OnHide()](#layoutonhide)
    - [Description](#description-6)
    - [Example Usage](#example-usage-2)
  - [Layout:OnPress()](#layoutonpress)
    - [Description](#description-7)
  - [Layout:Exists()](#layoutexists)
    - [Description](#description-8)
  - [Layout:GetChildCollection()](#layoutgetchildcollection)
    - [Description](#description-9)
    - [Example Usage](#example-usage-3)
- [Mod Functions](#mod-functions)
  - [Layout:New()](#layoutnew)
    - [Description](#description-10)
    - [Root Frame](#root-frame)
    - [Parameters](#parameters)
    - [Example Usage](#example-usage-4)
  - [GetLayoutFromFrameReference()](#getlayoutfromframereference)
    - [Description](#description-11)
    - [Example Usage](#example-usage-5)
  - [AnimateFrameBetweenUnits()](#animateframebetweenunits)
    - [Description](#description-12)
    - [Parameters](#parameters-1)
    - [Example Usage](#example-usage-6)
  - [AnimateFrameBetweenFrames()](#animateframebetweenframes)
    - [Description](#description-13)
    - [Parameters](#parameters-2)
    - [Example Usage](#example-usage-7)
  - [NewBigHand()](#newbighand)
    - [Description](#description-14)
    - [Dismiss](#dismiss)
    - [Parameters](#parameters-3)
    - [Example Usage](#example-usage-8)
  - [NewBigHandBetweenUnits()](#newbighandbetweenunits)
    - [Description](#description-15)
    - [Parameters](#parameters-4)
    - [Example Usage](#example-usage-9)
    - [Description](#description-15)
    - [ShowAnimated](#showanimated)
    - [Parameters](#parameters-4)
    - [Example Usage](#example-usage-9)
- [Animation Templates](#animation-templates)
- [UI Templates](#ui-templates)
  - [Change Log](#change-log)
    - [1.1.3 (released 4/20/21)](#113-released-42021)
    - [1.1.1 (released 3/9/21)](#111-released-3921)
    - [1.0.1 (released 1/13/21)](#101-released-11321)
    - [1.0.0 (released 12/9/20)](#100-released-12920)

</details></td></tr></tbody></table>

***
# Mods\UserInterface Mod

The UserInterface Mod is used to quickly create, hookup, and manage game UI. This is best used when working with UI [created with XML](https://github.com/crunchystudio/editor-wiki/wiki/Ui-XML) but also supports script-created UI. It also comes with a number of handy UI templates such as red pips and big hand.

## Features
* Create and manage UI layouts
* Hookup XML layouts with child frame references
* Common UI templates for tutorials and game systems

**Download the demo maps [HERE](https://github.com/crunchystudio/editor-wiki/files/6601756/User.Interface.Demo.zip) or play them on the arcade:** 
- [UI Demo](https://platform.wildsky.dev/arcade/game/125)

## Usage Instruction
- To use this mod, add the `gmui` registry module to your project using the latest version `^1.0.0`.

![](https://user-images.githubusercontent.com/56179276/101714008-97497a80-3a4d-11eb-9419-c658a8ad305a.png)

Have an idea for additional features or UI templates? Let [@coffee](https://github.com/coffee8479) know!

# Layout Methods
The following functions can be used with any layouts created with [Layout:New()](#layoutnew) and can be used such as:

```lua
local gmui = require("gmui")

local layout = gmui.Layout:New({
    parent = DCEI.GetUiRoot(),
    name = "Standard/Layer/Mask"
})

-- initialize
layout:HideImmediate()
```

Note that the following are template functions and don't actually do anything until overwritten:
- [Layout:OnShow()](#layoutonshow)
- [Layout:OnHide()](#layoutonhide)
- [Layout:OnPress()](#layoutonpress)

## Layout:Show()
```lua
layout:Show()
```
### Description
Shows the layout's root frame and runs any related functions. Specifically:
- Runs the layout's [OnShow()](#layoutonshow) method
- Runs the layout's `on_show_animation` if it has one
- Sets the layout's `is_active` property to `true`

Note that Show/Hide set the root frame's active state and should not be used with [DCEI.SetActive()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI#setactive).

## Layout:Hide()
```lua
layout:Hide()
```
### Description
Hides the layout's root frame and runs any related functions. Specifically:
- Runs the layout's [OnHide()](#layoutonhide) method
- Runs the layout's `on_hide_animation` if it has one
- Sets the layout's `is_active` property to `false`

Note that Show/Hide set the root frame's active state and should not be used with [DCEI.SetActive()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI#setactive).

## Layout:HideImmediate()
```lua
layout:HideImmediate()
```
### Description
Hides the layout's root frame as in [Layout:Hide()](#layouthide) but does *not* play the `on_hide_animation`. This is useful for initializing frames that are not visible on map start.

## Layout:Destroy()
```lua
layout:Destroy()
```
### Description
Destroys the layout by running `DCEI.Destroy(self.Frame)` and clearing any references to the layout (such as with [Layout:AddFrameReference()](#layoutaddframereference)). This is the preferred method of destroying a layout (compared to calling `DCEI.Destroy()` directly), otherwise the global layout reference list may grow indefinitely.


## Layout:AddFrameReference()
```lua
layout:AddFrameReference( frame_to_add_reference_for )
```
### Description
Adds a reference that can be used to get the layout from the specified frame.

### Example Usage
```lua
local layout01 = gmui.Layout:New()
local layout02 = gmui.Layout:New()
layout01:AddFrameReference(layout02.Frame)

function layout02:OnShow()
    local other_layout = gmui.GetLayoutFromFrameReference(self.Frame)

    -- sets the parent frame background to bright red when the child frame is shown
    DCEI.SetBackgroundImageColor(other_layout.Frame, 1, 0, 0, 1)
end

layout02:Show()
```

## Layout:OnShow()
```lua
layout:OnShow()
```
### Description
An empty function that can be overwritten to execute functions when the layout is shown.

### Example Usage
```lua
local layout = gmui.Layout:New({
    parent = ui.lower.Frame,
    name = "Menu/Leaderboard"
})

function layout:OnShow()
    -- shows the lower screen mask when the leaderboard is shown
    ui.lower.mask:Show()
end
```

## Layout:OnHide()
```lua
layout:OnHide()
```
### Description
An empty function that can be overwritten to execute functions when the layout is hidden.

### Example Usage
```lua
local layout = gmui.Layout:New({
    parent = ui.lower.Frame,
    name = "Menu/Leaderboard"
})

function layout:OnHide()
    -- hides the lower screen mask when the leaderboard is hidden
    ui.lower.mask:Hide()
end
```

## Layout:OnPress()
```lua
layout:OnPress()
```
### Description
An empty function that exists for each layout to be overriden. This one has no explicit usage by itself, but is suggested for use if the layout is a button.


## Layout:Exists()
```lua
layout:Exists()
```
### Description
Returns true if the layout's root frame still exists.

## Layout:GetChildCollection()
```lua
layout:GetChildCollection( collection_name )
```
### Description
Returns a list of child layouts or frames with ids that match the `collection_name` appended with "_n" where n will be the child's collection index. Useful creating and hooking up tables of layouts with many static child items, such as inventory slots or attribute lists.

### Example Usage
```lua
-- for a layout with children "item_1", "item_2", and "item_3", the collection would contain these 3 frames
layout.items = layout:GetChildCollection("item")
for index, child in ipairs(layout.items) do
    DCEI.SetText(child.Label, index)
end
```
# Mod Functions

## Layout:New()
```lua
gmui.Layout:New(args)
```
### Description
Returns a new layout from the given arguments. A layout is a `table` that represents a UI element and has some built-in functionality with the [Layout Methods](#layout-methods). Layouts can be built from UI frames defined in XML or in script.

Layouts created from XML will have each child frame with id added to the layout using the id as the frame's key. For instance, if a layout contains a child with the id `TitleLabel`, this child frame can be referenced as `layout.TitleLabel`. 

### Root Frame
Regardless of how the layout was constructed, the root frame can be gotten with `layout.Frame` such as:
```lua
local layout = gmui.Layout:New()
DCEI.SetSize(layout.Frame, 100, 100)
DCEI.SetBackgroundImageColor(layout.Frame, 1, 0, 0, 0.5)
```

### Parameters
* <i>table</i> `args` arguments for hooking up the layout.
  * (optional) <i>Transform</i> `parent` the parent frame to use when creating this layout. If no parent is given then `DCEI.GetUiRoot()` will be used instead.
  * (optional) <i>xmlReference</i> `name` if used, the layout will be created from the given XML reference. If no `name` or `frame` is given, a new blank frame will be created for the layout.
  * (optional) <i>AnimationPreset</i> `on_show_animation` if used, this animtion preset will be run when the layout is shown.
  * (optional) <i>AnimationPreset</i> `on_hide_animation` if used, this animtion preset will be run when the layout is hidden.
  * (optional) <i>Transform</i> `frame` if used, a new layout will be created using the given frame.
  * (optional) <i>boolean</i> `recursive_hookup` if set, any child frames in the named XML using the `include` tag will be hooked up recursively as a [layout](#description-8) instead of a frame.

### Example Usage
Using an XML frame named "Standard/Button/Button" such as:
```xml
<Frame>
    <Button id="Button" height="108" width="224">
        <Text id="Label" translationKey="ui/continue" text="Continue" fontSizeMin="22" fontSizeMax="32" maxWidth="188" maxHeight="26" />
    </Button>
</Frame>
```
```lua
local ui = {
    Root = DCEI.GetUiRoot()
}

function NewButton()
    local layout = gmui.Layout:New({
        parent = ui.Root,
        name = "Standard/Button/Button",
        on_show_animation = gmui.Animations.BackIn
    })

    -- layout
    DCEI.SetBackgroundImage(layout.Button, "btn_red")
    DCEI.SetText(layout.Label, "Press Me!")

    -- initialize
    layout:HideImmediate()
    return layout
end

ui.button = NewButton()
DCEI.TriggerAddTimerEventElapsed(
    function()
        ui.button:Show()
    end, 
    2
)
```

## GetLayoutFromFrameReference()
```lua
gmui.GetLayoutFromFrameReference(frame)
```
### Description
Returns the layout `table` associated with the given frame. The frame must either be the [root frame](#layoutnew) of a layout or a frame that has been associated with a layout via [Layout:AddFrameReference()](#layoutaddframereference).

### Example Usage
```lua
local layout = gmui.Layout:New()
local layout_ref = gmui.GetLayoutFromFrameReference(layout.Frame)

-- note that (layout == layout_ref)
DCEI.SetSize(layout_ref.Frame, 100, 100)
DCEI.SetBackgroundImageColor(layout_ref.Frame, 1, 0, 0, 0.5)
```


## AnimateFrameBetweenUnits()
```lua
gmui.AnimateFrameBetweenUnits(args)
```
### Description
Animates a frame from the position of one unit to another with the given arguments. Useful for creating world-position UI animations.

### Parameters
* <i>table</i> `args` arguments for the function.
  * <i>Transform</i> `frame` the frame to animate.
  * <i>Unit</i> `unit1` the unit to animate from.
  * <i>Unit</i> `unit2` the unit to animate to.
  * (optional) <i>boolean</i> `no_loop` if set, the animation will only play once.
  * (optional) <i>number</i> `duration` used to set the duration of the animation. If no duration is specified, `1.5` seconds will be used.
  * (optional) <i>string</i> `loop_type` choose the loop type. If no loop type is specified, `Restart` will be used. For loop types and how they function, see [SetAnimationLoops()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI#setanimationloops)
### Example Usage
```lua
local unit1 = DCEI.CreateUnitWithFacing(1, 1, "Standard MeleeUnit", 16, 16, 1, 0)
local unit2 = DCEI.CreateUnitWithFacing(1, 1, "Standard MeleeUnit", 13, 16, 1, 0)
    
local frame = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame, 100, 100)
DCEI.SetBackgroundImageColor(frame, 1, 0, 0, 0.5)

local args = {
    frame = frame,
    unit1 = unit1,
    unit2 = unit2,
    duration = 3
}
gmui.AnimateFrameBetweenUnits(args)
```

## AnimateFrameBetweenFrames()
```lua
gmui.AnimateFrameBetweenFrames(args)
```
### Description
Animates a frame from the position of one unit to another with the given arguments. Useful for creating world-position UI animations.

### Parameters
* <i>table</i> `args` arguments for the function.
  * <i>Transform</i> `frame` the frame to animate.
  * <i>Transform</i> `start_frame` the frame to animate from.
  * <i>Transform</i> `end_frame` the frame to animate to.
  * (optional) <i>boolean</i> `preserve` if set to true, the frame won't be destroyed
  * (optional) <i>boolean</i> `no_loop` if set, the animation will only play once.
  * (optional) <i>number</i> `duration` used to set the duration of the animation. If no duration is specified, `1.5` seconds will be used.
  * (optional) <i>string</i> `loop_type` choose the loop type. If no loop type is specified, `Restart` will be used. For loop types and how they function, see [SetAnimationLoops()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI#setanimationloops)
### Example Usage
```lua
    
local frame_1 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame_1, 100, 100)
DCEI.SetBackgroundImageColor(frame_1, 1, 0, 0, 0.5)

local frame_2 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame_2 , 100, 100)
DCEI.SetBackgroundImageColor(frame_1, 0, 1, 0, 0.5)
DCEI.SetVerticalOffsetInParent(frame_2, 100)
DCEI.SetHorizontalOffsetInParent(frame_2, 100)

local frame_3 = DCEI.NewFrame(DCEI.GetUiRoot())
DCEI.SetSize(frame_3 , 100, 100)
DCEI.SetBackgroundImageColor(frame_3, 0, 0, 1, 0.5)
DCEI.SetVerticalOffsetInParent(frame_3, -100)
DCEI.SetHorizontalOffsetInParent(frame_3, -100)

local args = {
    frame = frame_1,
    start_frame = frame_2,
    end_frame = frame_3,
    duration = 3
}
gmui.AnimateFrameBetweenFrames(args)
```

## NewBigHand()
```lua
gmui.NewBigHand(args)
```

![big_hand](https://user-images.githubusercontent.com/56179276/101714090-b811d000-3a4d-11eb-808d-1ec7213ccc4c.gif)

### Description
Creates and returns layout for an animated "Big Hand" from the given arguments. This is commonly used for building tutorial sequences.

### Dismiss
The bighand can (and should) be destroyed with `layout:Dimiss()` when no longer needed:
```lua
local layout = gmui.NewBigHand()
DCEI.TriggerAddTimerEventElapsed(
    function()
        layout:Dismiss()
    end,
    2
)
```

### Parameters
* <i>table</i> `args` arguments for hooking up the layout.
  * (optional) <i>Transform</i> `parent` the parent frame to use when creating this layout. If no parent is given then `DCEI.GetUiRoot()` will be used instead.
  * (optional) <i>float</i> `scale` sets the scale of the big hand (default is `1` for 100% scale) 
  * (optional) <i>float</i> `horizontal_offset` adds a horizontal offset to the position of the big hand.
  * (optional) <i>float</i> `vertical_offset` adds a vertical offset to the position of the big hand.
  * (optional) <i>boolean</i> `flip` if true, flips the big hand horizontally.
  * (optional) <i>Transform</i> `frame` if used, the big hand will be created at the position of the given frame. Can't be used with `unit`.
  * (optional) <i>Unit</i> `unit` if used, the big hand will be attached to the given unit. Can't be used with `frame`.
  * (optional) <i>table</i> `unit_label_options` used in conjunction with `unit` to provide attachment options as per the `options` parameter of [DCEI.AttachToUnit()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI#attachtounit).

### Example Usage
```lua
local options = {
    frame = ui.glue_menu.post_score.Button,
    vertical_offset = -25,
    flip = true
}

ui.big_hand = gmui.NewBigHand(options)
```

## NewBigHandBetweenUnits()
```lua
gmui.NewBigHandBetweenUnits(args)
```
### Description
Animates a bighand from the position of one unit to another in a dragging motion.

### Parameters
* <i>table</i> `args` arguments for hooking up the layout.
  * <i>Unit</i> `unit1` the unit to animate from.
  * <i>Unit</i> `unit2` the unit to animate to.
  * (optional) <i>boolean</i> `no_loop` if set, the animation will only play once.
  * (optional) <i>number</i> `duration` used to set the duration of the 
  * (optional) <i>Transform</i> `parent` the parent frame to use when creating this layout. If no parent is given then `DCEI.GetUiRoot()` will be used instead.
  * (optional) <i>float</i> `scale` sets the scale of the big hand (default is `1` for 100% scale) 
  * (optional) <i>float</i> `horizontal_offset` adds a horizontal offset to the position of the big hand.
  * (optional) <i>float</i> `vertical_offset` adds a vertical offset to the position of the big hand.
  * (optional) <i>boolean</i> `flip` if true, flips the big hand horizontally.
  * (optional) <i>table</i> `unit_label_options` used in conjunction with `unit` to provide attachment options as per the `options` parameter of [DCEI.AttachToUnit()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI#attachtounit).
### Example Usage
```lua
local unit1 = DCEI.CreateUnitWithFacing(1, 1, "Standard MeleeUnit", 16, 16, 1, 0)
local unit2 = DCEI.CreateUnitWithFacing(1, 1, "Standard MeleeUnit", 13, 16, 1, 0)

local args = {
    unit1 = unit1,
    unit2 = unit2,
    duration = 3
}
gmui.NewBigHandBetweenUnits(args)
```

## NewPip()
```lua
gmui.NewPip(args)
```
![red_pip](https://user-images.githubusercontent.com/56179276/101714132-c8c24600-3a4d-11eb-95b6-d9d1d44270f8.gif)

### Description
Creates and returns layout for an animated "Red Pip" from the given arguments. This is commonly used for bringing player attention to specific UI elements.

### ShowAnimated
The pip is initially hidden when created and can be shown with an attention grabbing animation by using `layout:ShowAnimated()` as such:
```lua
local layout = gmui.NewPip()
layout:ShowAnimated()
```

### Parameters
* <i>table</i> `args` arguments for hooking up the layout.
  * (optional) <i>Transform</i> `parent` the parent frame to use when creating this layout. If no parent is given then `DCEI.GetUiRoot()` will be used instead.
  * (optional) <i>string</i> `anchor` used to anchor the pip to the top left or top right of the parent frame. Accepts values `"top_left"` and `"top_right"` (defaults to `"top_left"`). 

### Example Usage
```lua
local ui = {
    Root = DCEI.GetUiRoot()
}

function NewButton()
    local layout = gmui.Layout:New({
        parent = ui.Root,
        name = "Standard/Button/Button",
        on_show_animation = gmui.Animations.BackIn
    })

    -- layout
    DCEI.SetBackgroundImage(layout.Button, "btn_red")
    DCEI.SetText(layout.Label, "Press Me!")

    local pip = gmui.NewPip({
        parent = layout.Frame
    })

    -- functions
    function layout:OnShow()
        pip:ShowAnimated()
    end

    -- initialize
    layout:Show()
    return layout
end

ui.button = NewButton()
```

# Animation Templates
This mod comes with a number of animation templates that can easily be applied to any layout using the `on_show_animation`/`on_hide_animation` parameters (ex `on_hide_animation = gmui.Animations.BackOut`).

* BackIn
* BackOut
* UpIn
* UpOut
* DownIn
* DownOut
* FadeIn
* FadeOut

# UI Templates
This mod comes with a number of ready-to-use XML frame templates.

- **Standard/Menu/PauseMenu** a simple pause menu with a stack for adding menu options
- **Standard/Layer/Mask** a fullscreen dark mask
- **Standard/Layer/Fullscreen** a fullscreen frame, useful for creating UI layers
- **Standard/Helper/RedPip** a red pip, used in the [NewPip](#newpip) layout
- **Standard/Helper/BigHand** a big hand, used in the [BigHand](#newbighand) layout
- **Standard/Button/UpgradeButton** a basic upgrade button with a cost label and icon
- **Standard/Button/ResourceFrame** a non-button resource frame
- **Standard/Button/ResourceFramePlusButton** a resource frame as a button, perfect for hookup up to an [in-game shop](https://github.com/crunchystudio/editor-wiki/wiki/Mods-IAP-Shop-Mod)
- **Standard/Button/PauseButton** a pause button resembling the default game pause button
- **Standard/Button/PauseButton_InGame** a pause button in the same position as the default game pause button, useful for overriding the default pause button functionality
- **Standard/Button/Button** a basic labeled button


*** 
## Change Log

### 1.1.5 (released 8/6/21)
- AnimateFrameBetweenFrames has a "preserve" arg so the frame isn't destroyed after animating
- Fixed a bug where AnimateFrameBetweenFrames didn't use default value for "ease"
### 1.1.3 (released 4/20/21)
- Layout `is_active` property is now set on initialization based on whether or not the root frame is actually active, rather than defaulting to true
- Added [Layout:Exists()](#layoutexists) to check if a layout frame still exists
- Added [Layout:GetChildCollection()](#layoutgetchildcollection) to get a table of ordered children frames
### 1.1.1 (released 3/9/21)
- Layout child id references are now hookedup automatically and don't need to be declared in `refs`
- Added new function AnimateFrameBetweenUnits()
- Added new function NewBigHandBetweenUnits()
### 1.0.1 (released 1/13/21)
- Added [Layout:Destroy()](#layoutdestroy) to destroy a layout and update the layout references list
- Fixed an issue with default animation templates that could cause frames to become stuck when Hiding/Showing too quickly
- Show/Hide/HideImmediate actions will no longer be called subsequently if the layout is already in the relevant state
- Add some small improvements to the UI test map (dimiss repeated score notifications, use new Destroy method)

### 1.0.0 (released 12/9/20)
- UI Mod released