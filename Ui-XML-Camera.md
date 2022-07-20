<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\Camera](#ui-xml-referencecamera)
  * [size](#size)
  * [position](#position)
  * [rotation](#rotation)
  * [discardDepth](#discarddepth)
  * [cullingMask](#cullingmask)
  * [cameraBackgroundColor](#camerabackgroundcolor)
  * [autoSize](#autosize)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\Camera

[](overview-start)

Render world-space objects on a UI frame using a custom camera. Camera frames require either a [size](#size) or [autoSize](#autosize) to be set.

#### Example Usage
[](example-usage-start)
```xml
<!-- This camera frame's camera will be centered on the middle of the map, rotated to face down. 
Placing a unit at x = 16, z = 16 will display it in the camera frame. -->
<Camera width="200" height="200" autoSize="true" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0" verticalOffsetInParent="200" />
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149421895-8212bd32-6488-4d69-a1ba-a5465d9a83ac.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewCameraFrame()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newcameraframe)
[](extra-section-end)

[](overview-end)

Render world-space objects on a UI frame using a custom camera

## [](Camera.size)size
**Value type: `vector2`**

[](manual-wiki-start)

#### Description
[](description-start)
The size for the camera frame - this is the resolution of the camera frame. This does not impact the width or height of the camera frame. The resolution values are not capped, but excessively high resolutions will consume large amounts of RAM. If [autoSize](#autosize) is set to `false` and no explicit size is set, the camera frame will have a resolution of 1x1.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Camera width="200" height="200" size="x: 400, y: 400" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCameraFrameSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframesize)
[](extra-section-end)

[](manual-wiki-end)

## [](Camera.position)position
**Value type: `vector3`**

[](manual-wiki-start)

#### Description
[](description-start)
The position for the camera frame's camera. The default position for a new camera frame is {0, 0, 0}.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Camera width="200" height="200" size="x: 200, y: 200" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCameraFramePosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframeposition)
[](extra-section-end)

[](manual-wiki-end)

## [](Camera.rotation)rotation
**Value type: `vector3`**

[](manual-wiki-start)

#### Description
[](description-start)
The 3D rotation for the camera frame's camera. The default rotation for a new camera frame is {0, 0, 0}.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Camera width="200" height="200" size="x: 200, y: 200" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCameraFrameRotation()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframerotation)
[](extra-section-end)

[](manual-wiki-end)

## [](Camera.discardDepth)discardDepth
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The discard depth status for the camera frame, where `true` discards depth and `false` does not.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Camera width="200" height="200" size="x: 200, y: 200" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0" discardDepth="true"/>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCameraFrameSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframesize)
[](extra-section-end)

[](manual-wiki-end)

## [](Camera.cullingMask)cullingMask
**Value type: `number`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The culling mask for the camera frame. Odd values will remove the terrain, even values will remove everything.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Camera width="100" height="100" autoSize="true" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0" cullingMask="1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCameraFrameCullingMask()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframecullingmask)
[](extra-section-end)

[](manual-wiki-end)

## [](Camera.cameraBackgroundColor)cameraBackgroundColor
**Value type: `color`**

[](manual-wiki-start)

#### Description
[](description-start)
The background color for the camera frame. This background color will only color empty space; or anything that isn't filled by terrain or units. If combined with a culling mask, any space that is culled will be filled with this color.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Camera width="100" height="100" autoSize="true" position="x: 16, y: 6, z: 15" rotation="x: 35, y: 0, z: 0" cameraBackgroundColor="r: 0, g: 1, b: 0.8, a: 1" />
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetUiCameraBackgroundColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setuicamerabackgroundcolor)
[](extra-section-end)

[](manual-wiki-end)

## [](Camera.autoSize)autoSize
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The autoSize status for the camera frame, where `true` means the camera frame will autosize and `false` means it does not. AutoSize will attempt to match the resolution with the height and width of the camera frame. If autoSize is set to `false` and no explicit [size](#size) is set, the camera frame will have a resolution of 1x1. This attribute cannot be set via an API call.
[](description-end)

#### Example Usage
[](example-usage-start)
Example Usage:
```xml
<Camera width="400" height="400" autoSize="true" position="x: 16, y: 1, z: 15" rotation="x: 35, y: 0, z: 0"/>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetCameraFrameSize()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setcameraframesize)
[](extra-section-end)

[](manual-wiki-end)

