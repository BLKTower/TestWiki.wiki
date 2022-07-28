<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Terrain (1/2)](#trigger-api-referencedcei-functionsterrain-12)
  * [void EnableRoute(string routeName, bool enable)](#void-enableroutestring-routename-bool-enable)
  * [Float2 GetMapSize()](#float2-getmapsize)
  * [Float2 GetMapCenterPoint()](#float2-getmapcenterpoint)
  * [int GetTerrainTypeAtPoint(float x, float z)](#int-getterraintypeatpointfloat-x-float-z)
  * [float GetTerrainHeightAtPoint(float x, float z)](#float-getterrainheightatpointfloat-x-float-z)
  * [void ChangePropLayerDisplay(string layerName, bool display)](#void-changeproplayerdisplaystring-layername-bool-display)
  * [void LoadPropLayer(string layerName, bool initialDisplay)](#void-loadproplayerstring-layername-bool-initialdisplay)
  * [void UnloadPropLayer(string layerName)](#void-unloadproplayerstring-layername)
  * [bool GetPropLayerLoadStatus(string layerName)](#bool-getproplayerloadstatusstring-layername)
  * [Float3 GetTerrainChunkPosition(string chunkName)](#float3-getterrainchunkpositionstring-chunkname)
  * [bool SetTerrainChunkPosition(string chunkName, Float3 pos)](#bool-setterrainchunkpositionstring-chunkname-float3-pos)
  * [bool SetTerrainChunkPositionWithInterpolation(string chunkName, Float3 pos, float duration)](#bool-setterrainchunkpositionwithinterpolationstring-chunkname-float3-pos-float-duration)
  * [int InstantiateTerrainChunk(string chunkName, Float3 pos)](#int-instantiateterrainchunkstring-chunkname-float3-pos)
  * [void DestroyTerrainChunkInstance(int instanceId)](#void-destroyterrainchunkinstanceint-instanceid)
  * [Float3 GetTerrainChunkInstancePosition(int instanceId)](#float3-getterrainchunkinstancepositionint-instanceid)
  * [bool SetTerrainChunkInstancePosition(int instanceId, Float3 pos)](#bool-setterrainchunkinstancepositionint-instanceid-float3-pos)
  * [bool SetTerrainChunkInstancePositionWithInterpolation(int instanceId, Float3 pos, float duration)](#bool-setterrainchunkinstancepositionwithinterpolationint-instanceid-float3-pos-float-duration)
  * [int GetWeather()](#int-getweather)
  * [void SetWeather(int weatherStatus, float duration)](#void-setweatherint-weatherstatus-float-duration)
  * [int GetTimeOfTheDay()](#int-gettimeoftheday)
  * [void SetTimeOfTheDay(int timeOfTheDay, float duration)](#void-settimeofthedayint-timeoftheday-float-duration)
  * [ColorRGB GetCurrentLightColor()](#colorrgb-getcurrentlightcolor)
  * [ColorRGB GetCurrentLightColorRGB()](#colorrgb-getcurrentlightcolorrgb)
  * [void SetOverrideLightColor(ColorRGB color, float duration)](#void-setoverridelightcolorcolorrgb-color-float-duration)
  * [void SetOverrideLightColorRGB(ColorRGB color, float duration)](#void-setoverridelightcolorrgbcolorrgb-color-float-duration)
  * [void SetSkyboxColor(ColorRGB color, float duration)](#void-setskyboxcolorcolorrgb-color-float-duration)
  * [void SetSkyboxColorRGB(ColorRGB color, float duration)](#void-setskyboxcolorrgbcolorrgb-color-float-duration)
  * [void ResetSkyboxColor(float duration)](#void-resetskyboxcolorfloat-duration)
  * [int AddLine(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap)](#int-addlinefloat3-startpos-float3-endpos-float-width-colorrgba-color-bool-rectcap)
  * [int AddLineColorRGBA(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap)](#int-addlinecolorrgbafloat3-startpos-float3-endpos-float-width-colorrgba-color-bool-rectcap)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Terrain (1/2) {Trigger-API-ReferenceDCEI-FunctionsTerrain-12}

[](overview-start)

[](overview-end)

## void EnableRoute(string routeName, bool enable) {void-EnableRoutestring-routeName-bool-enable}
```cs
void EnableRoute(string routeName, bool enable)
```
#### Description
[](description-start)
Enable/disable a waypoints route according to route name.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `routeName` the name of the route.
- *bool* `enable` if true, enabel the route.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.EnableRoute("test_route", true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetMapSize() {Float2-GetMapSize}
```cs
Float2 GetMapSize()
```
#### Description
[](description-start)
Returns the X and Z dimensions of the map.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local map_dim = DCEI.GetMapSize()
DCEI.LogMessage("Map Dim X: " .. map_dim.x .. " Map Dim Z: " .. map_dim.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetMapCenterPoint() {Float2-GetMapCenterPoint}
```cs
Float2 GetMapCenterPoint()
```
#### Description
[](description-start)
Returns the X and Z coordinates of the center of the map.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local map_center = DCEI.GetMapCenterPoint()
DCEI.LogMessage("Map Center X: " .. map_center.x .. " Map Center Z: " .. map_center.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetTerrainTypeAtPoint(float x, float z) {int-GetTerrainTypeAtPointfloat-x-float-z}
```cs
int GetTerrainTypeAtPoint(float x, float z)
```
#### Description
[](description-start)
Returns the terrain type at the given point. Returns 0-4 depending on the texture painted at the point, with 0 being the default texture. Ignores terrain features such as cliffs, borders, and water - this returns the texture that would otherwise be painted on the tile.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X coordinate of the point.
- *float* `z` the Z coordinate of the point.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local terrain_type = DCEI.GetTerrainTypeAtPoint(16, 16)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetTerrainHeightAtPoint(float x, float z) {float-GetTerrainHeightAtPointfloat-x-float-z}
```cs
float GetTerrainHeightAtPoint(float x, float z)
```
#### Description
[](description-start)
Returns the terrain height at the given point. Values can range from 5 to -5. Default terrain height is 0, border height defaults to -1. Ignores water height.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the X coordinate of the point.
- *float* `z` the Z coordinate of the point.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local terrain_height = DCEI.GetTerrainHeightAtPoint(16, 16)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ChangePropLayerDisplay(string layerName, bool display) {void-ChangePropLayerDisplaystring-layerName-bool-display}
```cs
void ChangePropLayerDisplay(string layerName, bool display)
```
#### Description
[](description-start)
Enables or disables the display of a prop player.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `layerName` the name of the layer.
- *bool* `display` if true, display the prop layer, otherwise hide the prop layer.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ChangePropLayerDisplay("layer_1", false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void LoadPropLayer(string layerName, bool initialDisplay) {void-LoadPropLayerstring-layerName-bool-initialDisplay}
```cs
void LoadPropLayer(string layerName, bool initialDisplay)
```
#### Description
[](description-start)
Loads the prop layer into memory. If prop layer has already been loaded, does nothing. Layers may need to be unloaded via [DCEI.UnloadPropLayer(string layerName)](Trigger-API-Reference-DCEI-Functions-Terrain0#unloadproplayer) first.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `layerName` the name of the layer.
- *bool* `InitialDisplay` if true, display the prop layer when the game first loads.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.LoadPropLayer("layer_1", true)
end

DCEI.UnloadPropLayer("layer_1")
DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)
 #### Related
- [UnloadPropLayer()](Trigger-API-Reference-DCEI-Functions-Terrain0#unloadproplayer)
- [GetPropLayerLoadStatus()](Trigger-API-Reference-DCEI-Functions-Terrain0#getproplayerloadstatus)
[](extra-section-end)

## void UnloadPropLayer(string layerName) {void-UnloadPropLayerstring-layerName}
```cs
void UnloadPropLayer(string layerName)
```
#### Description
[](description-start)
Unloads the given prop layer from memory, preventing it from being displayed. Prop layers unloaded can be reloaded via [DCEI.LoadPropLayer(string layerName, bool initialDisplay)](Trigger-API-Reference-DCEI-Functions-Terrain0#loadproplayer).
[](description-end)

#### Parameters
[](parameters-start)
- *string* `layerName` the name of the layer.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.LoadPropLayer("layer_1", true)
end

DCEI.UnloadPropLayer("layer_1")
DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)
 #### Related
- [LoadPropLayer()](Trigger-API-Reference-DCEI-Functions-Terrain0#loadproplayer)
- [GetPropLayerLoadStatus()](Trigger-API-Reference-DCEI-Functions-Terrain0#getproplayerloadstatus)
[](extra-section-end)

## bool GetPropLayerLoadStatus(string layerName) {bool-GetPropLayerLoadStatusstring-layerName}
```cs
bool GetPropLayerLoadStatus(string layerName)
```
#### Description
[](description-start)
Returns true if given prop layer is loaded.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `layerName` the name of the layer.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnRegionEnter()
    DCEI.LoadPropLayer("layer_1", true)
    DCEI.LogMessage(tostring(DCEI.GetPropLayerLoadStatus("layer_2")))
end

DCEI.UnloadPropLayer("layer_1")
DCEI.TriggerAddUnitEnterRegionEvent(DCEI.UnitAny, DCEI.RegionAny, OnRegionEnter)
```
[](example-usage-end)

[](extra-section-start)
 #### Related
- [UnloadPropLayer()](Trigger-API-Reference-DCEI-Functions-Terrain0#unloadproplayer)
- [LoadPropLayer()](Trigger-API-Reference-DCEI-Functions-Terrain0#loadproplayer)
[](extra-section-end)

## Float3 GetTerrainChunkPosition(string chunkName) {Float3-GetTerrainChunkPositionstring-chunkName}
```cs
Float3 GetTerrainChunkPosition(string chunkName)
```
#### Description
[](description-start)
Returns the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `chunkName` the name of the terrain chunk.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local terrain_chunk_pos = DCEI.GetTerrainChunkPosition("terrain_chunk_0")
DCEI.LogMessage("X: " .. terrain_chunk_pos.x)
DCEI.LogMessage("Y: " .. terrain_chunk_pos.y)
DCEI.LogMessage("Z: " .. terrain_chunk_pos.z)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool SetTerrainChunkPosition(string chunkName, Float3 pos) {bool-SetTerrainChunkPositionstring-chunkName-Float3-pos}
```cs
bool SetTerrainChunkPosition(string chunkName, Float3 pos)
```
#### Description
[](description-start)
Sets the [position](Trigger-API-Reference-DCEI-Types#float2) of a terrain chunk. Returns true if the terrain chunk position was set successfully. 
[](description-end)

#### Parameters
[](parameters-start)
- *string* `chunkName` the name of the terrain chunk.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(tostring(DCEI.SetTerrainChunkPosition("terrain_chunk_0", {x = 16, y = -1, z = 16})))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool SetTerrainChunkPositionWithInterpolation(string chunkName, Float3 pos, float duration) {bool-SetTerrainChunkPositionWithInterpolationstring-chunkName-Float3-pos-float-duration}
```cs
bool SetTerrainChunkPositionWithInterpolation(string chunkName, Float3 pos, float duration)
```
#### Description
[](description-start)
Sets the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk while animating it to that position. Returns true if the position was set successfully.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `chunkName` the name of the terrain chunk.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk.
- *float* `duration` the time taken for the terrain chunk to reach its destination.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(tostring(DCEI.SetTerrainChunkPositionWithInterpolation("terrain_chunk_0", {x = 16, y = -1, z = 16}, 5)))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int InstantiateTerrainChunk(string chunkName, Float3 pos) {int-InstantiateTerrainChunkstring-chunkName-Float3-pos}
```cs
int InstantiateTerrainChunk(string chunkName, Float3 pos)
```
#### Description
[](description-start)
Instantiates a terrain chunk at the given location and returns the instanceId of the terrain chunk instance. Returns 0 on failure.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `chunkName` the name of the terrain chunk to create an instance of.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the coordinates for the center of the terrain chunk instance.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local terrain_chunk_instance = DCEI.InstantiateTerrainChunk("terrain_chunk_0", {x = 16.5, y = -1.1, z = 16.5})
DCEI.LogMessage("Terrain Chunk instance ID: " .. terrain_chunk_instance)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void DestroyTerrainChunkInstance(int instanceId) {void-DestroyTerrainChunkInstanceint-instanceId}
```cs
void DestroyTerrainChunkInstance(int instanceId)
```
#### Description
[](description-start)
Destroys a terrain chunk instance.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `instanceId` the instanceId assigned to the terrain chunk instance.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.DestroyTerrainChunkInstance(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float3 GetTerrainChunkInstancePosition(int instanceId) {Float3-GetTerrainChunkInstancePositionint-instanceId}
```cs
Float3 GetTerrainChunkInstancePosition(int instanceId)
```
#### Description
[](description-start)
Returns the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk instance.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `instanceId` the instanceId assigned to the terrain chunk instance.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local terrain_chunk_position = DCEI.GetTerrainChunkInstancePosition(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool SetTerrainChunkInstancePosition(int instanceId, Float3 pos) {bool-SetTerrainChunkInstancePositionint-instanceId-Float3-pos}
```cs
bool SetTerrainChunkInstancePosition(int instanceId, Float3 pos)
```
#### Description
[](description-start)
Sets the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk instance. Returns true if the position was set successfully.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `instanceId` the instanceId assigned to the terrain chunk instance.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk instance.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(tostring(DCEI.SetTerrainChunkInstancePosition(1, {x = 11.5, y = 0.4, z = 14.5})))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool SetTerrainChunkInstancePositionWithInterpolation(int instanceId, Float3 pos, float duration) {bool-SetTerrainChunkInstancePositionWithInterpolationint-instanceId-Float3-pos-float-duration}
```cs
bool SetTerrainChunkInstancePositionWithInterpolation(int instanceId, Float3 pos, float duration)
```
#### Description
[](description-start)
Sets the [3D position](Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk instance while animating it to that position. Returns true if the position was set successfully.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `instanceId` the instanceId assigned to the terrain chunk instance.
- *[Float3](Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk instance.
- *float* `duration` the time taken for the terrain chunk instance to reach its destination.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(tostring(DCEI.SetTerrainChunkInstancePositionWithInterpolation(1, {x = 12.5, y = 3, z = 12.5}, 5)))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetWeather() {int-GetWeather}
```cs
int GetWeather()
```
#### Description
[](description-start)
Returns an integer corresponding to the weather. Does not detect the heatwave option.
0 - None
1 - Rain
2 - Snow
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local weather = DCEI.GetWeather()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetWeather(int weatherStatus, float duration) {void-SetWeatherint-weatherStatus-float-duration}
```cs
void SetWeather(int weatherStatus, float duration)
```
#### Description
[](description-start)
Sets a weather status over the given duration. Use 0 for an instant transition. Cannot set the heatwave option.
0 - None
1 - Rain
2 - Snow
[](description-end)

#### Parameters
[](parameters-start)
- *int* `weatherStatus` the integer corresponding to a weather status.
- *float* `duration` the transition duration.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetWeather(1, 50)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int GetTimeOfTheDay() {int-GetTimeOfTheDay}
```cs
int GetTimeOfTheDay()
```
#### Description
[](description-start)
Returns an integer corresponding to the time of the day.
0 - Noon
1 - Night
2 - Void
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local time_lighting = DCEI.DCEI.GetTimeOfTheDay()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetTimeOfTheDay(int timeOfTheDay, float duration) {void-SetTimeOfTheDayint-timeOfTheDay-float-duration}
```cs
void SetTimeOfTheDay(int timeOfTheDay, float duration)
```
#### Description
[](description-start)
Sets a time of the day over the given duration. Use 0 for an instant transition.
0 - Noon
1 - Night
2 - Void
[](description-end)

#### Parameters
[](parameters-start)
- *int* `timeOfTheDay` the integer corresponding to a timeOfTheDay.
- *float* `duration` the transition duration.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetTimeOfTheDay(2, 10)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## ColorRGB GetCurrentLightColor() {ColorRGB-GetCurrentLightColor}
```cs
ColorRGB GetCurrentLightColor()
```
#### Description
[](description-start)

[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## ColorRGB GetCurrentLightColorRGB() {ColorRGB-GetCurrentLightColorRGB}
```cs
ColorRGB GetCurrentLightColorRGB()
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Get the current light's RGB value
[](description-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetOverrideLightColor(ColorRGB color, float duration) {void-SetOverrideLightColorColorRGB-color-float-duration}
```cs
void SetOverrideLightColor(ColorRGB color, float duration)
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

## void SetOverrideLightColorRGB(ColorRGB color, float duration) {void-SetOverrideLightColorRGBColorRGB-color-float-duration}
```cs
void SetOverrideLightColorRGB(ColorRGB color, float duration)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Set light color RGB value for a period of time
[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetSkyboxColor(ColorRGB color, float duration) {void-SetSkyboxColorColorRGB-color-float-duration}
```cs
void SetSkyboxColor(ColorRGB color, float duration)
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

## void SetSkyboxColorRGB(ColorRGB color, float duration) {void-SetSkyboxColorRGBColorRGB-color-float-duration}
```cs
void SetSkyboxColorRGB(ColorRGB color, float duration)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

#### Description
[](description-start)
Set skybox RGB color value for a period of time.
[](description-end)

#### Parameters
[](parameters-start)

[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ResetSkyboxColor(float duration) {void-ResetSkyboxColorfloat-duration}
```cs
void ResetSkyboxColor(float duration)
```
#### Description
[](description-start)
Resets the skybox color to the default over the given duration. Use 0 for an instant transition.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `duration` the transition duration.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ResetSkyboxColor(10)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int AddLine(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap) {int-AddLineFloat3-startPos-Float3-endPos-float-width-ColorRGBA-color-bool-rectCap}
```cs
int AddLine(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap)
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

## int AddLineColorRGBA(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap) {int-AddLineColorRGBAFloat3-startPos-Float3-endPos-float-width-ColorRGBA-color-bool-rectCap}
```cs
int AddLineColorRGBA(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap)
```
**:warning:Warning:warning::** This api was deprecated at 7/19/2022, and will be removed after 90 days.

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

