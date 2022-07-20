<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Data\Setting](#datasetting)
  * [MapSettings](#mapsettings)
  * [PlayerSettings](#playersettings)
  * [DisplaySettings](#displaysettings)
  * [InputSettings](#inputsettings)
  * [CameraSettings](#camerasettings)
  * [MusicSettings](#musicsettings)
  * [WeatherSettings](#weathersettings)
  * [TriggerSettings](#triggersettings)
  * [FontSettings](#fontsettings)
</details></td></tr></tbody></table>

***

# [](Setting)**[Data](https://github.com/crunchystudio/editor-wiki/wiki/Data)\Setting**

[](manual-wiki-start)
These settings provide some general configurations for your map, such as initial camera data, [mods](https://github.com/crunchystudio/editor-wiki/wiki/T–101-Working-With-Mods) and [transition maps](https://github.com/crunchystudio/editor-wiki/wiki/T–103-Working-With-Transition-Maps), and [declared assets](https://github.com/crunchystudio/editor-wiki/wiki/Tutorial-1–4#3-creating-units-in-triggers).
[](manual-wiki-end)

## [](dcei.engine.proto.MapSettings)**MapSettings**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.MapSettings.type)**Type**
Sets whether the game folder is a map or a mod.

[](manual-wiki-start)

[](manual-wiki-end)

>* **MAP**:This game folder contains terrain and other level-specific data.
>* **MODULE**:This game folder just contains game data and/or script, and can be used in another game folder's dependencies.

### [](dcei.engine.proto.MapSettings.dependencies)**Dependencies**
Defines which local dependency mods are used for this project.

[](manual-wiki-start)
See the **[dependency mod tutorial](https://github.com/crunchystudio/editor-wiki/wiki/T–101-Working-With-Mods)** for more info on working with mods. 
[](manual-wiki-end)

### [](dcei.engine.proto.MapSettings.registry_dependencies)**Registry Dependencies**
Defines which dependency mods from the module registry are used for this project.

[](manual-wiki-start)
Use the `^` prefix with the version number to automatically use the latest version available (ex: `^1.0.0`).
[](manual-wiki-end)

### [](dcei.engine.proto.MapSettings.transition_maps)**Transition Maps**

[](manual-wiki-start)
Defines what maps can be traveled to from this map using **[DCEI.PlayLevel()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Map#playlevel)** or **[DCEI.PlayLevelWithData()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Map#playlevelwithdata)**.
Uses the same relative path convention as map dependencies. All transition maps must have the same dependencies as the origin map. Note that any game data (ie anything besides terrain and map script) in the transition maps will be ignored.
[](manual-wiki-end)

### [](dcei.engine.proto.MapSettings.is_wild_sky_level)**Is Wild Sky Level [Wild Sky]**

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.PlayerSettings)**PlayerSettings**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.PlayerSettings.player_count)**Player Count**
Used to set the maximum number of players for multiplayer games.

[](manual-wiki-start)
Currently only 1v1 games are supported on the [arcade](https://platform.wildsky.dev/).
[](manual-wiki-end)

## [](dcei.engine.proto.DisplaySettings)**DisplaySettings**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.DisplaySettings.orientation)**Orientation**
Sets the display mode to be landscape (default) or portrait.

[](manual-wiki-start)

[](manual-wiki-end)

>* **LANDSCAPE**: the game will display in landscape mode
>* **PORTRAIT**: the game will display in portrait mode

## [](dcei.engine.proto.InputSettings)**InputSettings**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.InputSettings.key_mappings)**Key Mappings**

[](manual-wiki-start)
Defines key mappings that trigger **[DCEI.TriggerAddMappedKeyDownEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddmappedkeydownevent)** events for PC and web games.
[](manual-wiki-end)

#### [](dcei.engine.proto.InputSettings.KeyMapping.name)**Name**
The name to use for the mapped key event (ex: "shoot").

[](manual-wiki-start)

[](manual-wiki-end)

#### [](dcei.engine.proto.InputSettings.KeyMapping.key)**Key**
The key mapped to this name.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.CameraSettings)**CameraSettings**
A collection of settings the define the game's initial camera parameters.

[](manual-wiki-start)
Yellow (mobile and PC) and green (tablet) rectangles are projected onto the terrain to preview the initial camera view. The initial allowed pannable area is also projected onto the terrain as the inner red rectangle.
[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.focal_point_x)**Focal Point X**
Sets the starting X position of the camera.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.focal_point_y)**Focal Point Y**
Sets the starting Y position of the camera.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.pitch_angle_degree)**Pitch Angle Degree**
Sets the starting pitch angle of the camera.

[](manual-wiki-start)
The default angle is 51 (looks great for RTS games!).
[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.allow_zoom)**Allow Zoom**
When checked, allows players to adjust camera zoom with mousewheel (PC) or pinch gestures (mobile).

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.allow_pan_x)**Allow Pan X**
When checked, allows players to pan the camera horizontally within the map's pan area.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.allow_pan_y)**Allow Pan Y**
When checked, allows players to pan the camera vertically within the map's pan area.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.pan_area_center_x)**Pan Area Center X**
Sets the center X position of the allowed pannable area.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.pan_area_center_y)**Pan Area Center Y**
Sets the center Y position of the allowed pannable area.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.pan_area_length_x)**Pan Area Length X**
Sets the horizontal width of the allowed pannable area.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.pan_area_height_y)**Pan Area Height Y**
Sets the vertical height of the allowed pannable area. Using 0 defaults to automatically setting an appropriate height for any given screen ratio.

[](manual-wiki-start)
Setting this value manually may cause incompatible camera settings for some screen ratios. In most cases you want to leave this as default. 
[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.skip_intro_sequence)**Skip Intro Sequence**
When checked, skips the camera zoom-in effect on map start.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.CameraSettings.view_mode)**View Mode**
Sets the camera mode as perspective (default) or orthographic.

[](manual-wiki-start)

[](manual-wiki-end)

>* **DEFAULT**:sets the camera to perspective mode
>* **ORTHOGRAPHIC_ONLY**:sets the camera to orthographic mode
>* **PERSPECTIVE_ONLY**:sets the camera to perspective mode

## [](dcei.engine.proto.MusicSettings)**MusicSettings**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.MusicSettings.music_names)**Music Names**
A list of soundtracks that can be played during the game. The first song listed will be used as the game's default track.

[](manual-wiki-start)
Additional songs listed here can be played using **[DCEI.PlayMusic()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Sound#playmusic)**.
[](manual-wiki-end)

## [](dcei.engine.proto.WeatherSettings)**WeatherSettings**

[](manual-wiki-start)
Allows various weather effects to be applied with the **[Weather](#weather)** parameter or by using **[DCEI.SetWeather()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Terrain#setweather)**.
[](manual-wiki-end)

### [](dcei.engine.proto.WeatherSettings.has_rain)**Has Rain**
Allows the rain effect to be used.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.WeatherSettings.has_snow)**Has Snow**
Allows the snow effect to be used.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.WeatherSettings.has_cloud)**Has Cloud**
Allows the cloud background effect to be used.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.WeatherSettings.has_void_star)**Has Void Star**
Allows the void star background effect to be used.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.WeatherSettings.time)**Time**
Sets the game's initial lighting settings.

[](manual-wiki-start)

[](manual-wiki-end)

>* **NOON**:Uses bright mid-day lighting. This is the default option.
>* **NIGHT**:Uses night lighting.
>* **VOID**:Uses void lighting (pairs wih the **void star** effect)

### [](dcei.engine.proto.WeatherSettings.weather)**Weather**
Sets the game's initial weather settings.

[](manual-wiki-start)

[](manual-wiki-end)

>* **NORMAL**:No weather.
>* **RAIN**:Applies the rain effect.
>* **SNOW**:Applies the snow effect.
>* **HEATWAVE**:Applies the heatwave effect.

## [](dcei.engine.proto.TriggerSettings)**TriggerSettings**
Allows you to declare various assets to allow them to be dynamically created via script. Assets must be declared before they can be created dynamically for mobile optimization.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_units)**Used Units**
Units declared here can be created via script.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_effects)**Used Effects**
Effects declared here can be created via script.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_behaviors)**Used Behaviors**
Behaviors declared here can be applied via script.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_upgrades)**Used Upgrades**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_tags)**Used Tags**
Tags declared here can be applied via script.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_sound_assets)**Used Sound Assets**
Sound assets declared here can be created via script.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_atlas_assets)**Used Atlas Assets**
Sprite assets that use the atlas declared here can be used in custom UI created with script. The atlas a sprite belongs to is displayed in the asset previewer. Note the required formatting: If an asset shows it belongs to the `UnitThumbnailsAtlas` atlas, the atlas must be declared as `Assets/Bundles/UI/Atlas/UnitThumbnailsAtlas.spriteatlas`.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_sprite_assets)**Used Sprite Assets**
Sprite assets without an atlas (indicated by `Other` in the asset previewer) must be declared directly before they can be used. For example to use the `gold_chest` asset, you would declare `gold_chest`.

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.TriggerSettings.used_font_assets)**Used Font Assets**
Fonts assets declared here can be used in the project.

[](manual-wiki-start)

[](manual-wiki-end)

## [](dcei.engine.proto.FontSettings)**FontSettings**

[](manual-wiki-start)

[](manual-wiki-end)

### [](dcei.engine.proto.FontSettings.override_fonts)**Override Fonts**
Allows you to override the default text font per-language.

[](manual-wiki-start)

[](manual-wiki-end)

#### [](dcei.engine.proto.FontSettings.FontSetting.language)**Language**
The language to override.

[](manual-wiki-start)

[](manual-wiki-end)

#### [](dcei.engine.proto.FontSettings.FontSetting.font)**Font**
The font to use for this language.

[](manual-wiki-start)

[](manual-wiki-end)

