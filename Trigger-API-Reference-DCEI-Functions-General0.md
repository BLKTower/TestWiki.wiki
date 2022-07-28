<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\General (1/2)](#trigger-api-referencedcei-functionsgeneral-12)
  * [string Texture(string texture)](#string-texturestring-texture)
  * [string Actor(string actor)](#string-actorstring-actor)
  * [string Unit(string unit)](#string-unitstring-unit)
  * [string Effect(string effect)](#string-effectstring-effect)
  * [string Behavior(string behavior)](#string-behaviorstring-behavior)
  * [string Sound(string sound)](#string-soundstring-sound)
  * [string Tag(string tag)](#string-tagstring-tag)
  * [string Upgrade(string upgrade)](#string-upgradestring-upgrade)
  * [string Font(string font)](#string-fontstring-font)
  * [string Ability(string ability)](#string-abilitystring-ability)
  * [void SetScreenSleep(bool flag)](#void-setscreensleepbool-flag)
  * [float GetGameTime()](#float-getgametime)
  * [object GetValueFromDataPath(String[] paths)](#object-getvaluefromdatapathstring-paths)
  * [bool ValidateDataPath(String[] paths)](#bool-validatedatapathstring-paths)
  * [void TriggerAddSimulationCommandEvent(int player, TypedCallback\<string> callback)](#void-triggeraddsimulationcommandeventint-player-typedcallbackstring-callback)
  * [void SendSimulationCommand(string command)](#void-sendsimulationcommandstring-command)
  * [void TriggerAddPresentationCommandEvent(TypedCallback\<string> callback)](#void-triggeraddpresentationcommandeventtypedcallbackstring-callback)
  * [void SendPresentationCommand(int player, string command)](#void-sendpresentationcommandint-player-string-command)
  * [void TriggerAddUpdateEvent(TypedCallback\<float> callback)](#void-triggeraddupdateeventtypedcallbackfloat-callback)
  * [object CreateCustomIapProductData()](#object-createcustomiapproductdata)
  * [object CreateCustomIapProduct(string productId, float price)](#object-createcustomiapproductstring-productid-float-price)
  * [object AddCustomIapProduct(CustomIapProductData data, CustomIapProduct product)](#object-addcustomiapproductcustomiapproductdata-data-customiapproduct-product)
  * [float GetProtectedValue(string key)](#float-getprotectedvaluestring-key)
  * [void ClearProtectedValue(string key)](#void-clearprotectedvaluestring-key)
  * [void SetProtectedValue(string key, float value)](#void-setprotectedvaluestring-key-float-value)
  * [float ApplyModifier(BehaviorModifier modifier, float value)](#float-applymodifierbehaviormodifier-modifier-float-value)
  * [bool IsPointOnNavMesh(float x, float z)](#bool-ispointonnavmeshfloat-x-float-z)
  * [Float2 GetClosestPointOnNavMesh(float x, float z)](#float2-getclosestpointonnavmeshfloat-x-float-z)
  * [void AddNavmeshCut(string prop_tag)](#void-addnavmeshcutstring-prop_tag)
  * [void SetPropVisibility(string prop_tag, bool visibility)](#void-setpropvisibilitystring-prop_tag-bool-visibility)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\General (1/2) {Trigger-API-ReferenceDCEI-FunctionsGeneral-12}

[](overview-start)

[](overview-end)

## string Texture(string texture) {string-Texturestring-texture}
```cs
string Texture(string texture)
```
#### Description
[](description-start)
Register a used sprite.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `texture` the sprite name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.Texture("btn_close")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Actor(string actor) {string-Actorstring-actor}
```cs
string Actor(string actor)
```
#### Description
[](description-start)
Register a used actor.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `actor` the actor name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
--this creates an vfx model actor on your unit
on_hit = DCEI.Actor("COMBAT AreaAttack Impact FX")
core.SendActorMessage(target_unit, "create", on_hit)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Unit(string unit) {string-Unitstring-unit}
```cs
string Unit(string unit)
```
#### Description
[](description-start)
Register a used unit.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `unit` the unit name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local unit_type = DCEI.Unit("Goblin")
DCEI.CreateUnit(1, 1, unit_type, 0, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Effect(string effect) {string-Effectstring-effect}
```cs
string Effect(string effect)
```
#### Description
[](description-start)
Register a used effect.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `effect` the effect name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local effect = DCEI.Effect("EVENT Lightning Hook")
core.CreateEffect(effect, pos.x, pos.y)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Behavior(string behavior) {string-Behaviorstring-behavior}
```cs
string Behavior(string behavior)
```
#### Description
[](description-start)
Register a used behavior.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `behavior` the actor name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local behavior = DCEI.Behavior("COMBAT Shield")
DCEI.ApplyBehaviorToSelf(target_unit, behavior, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Sound(string sound) {string-Soundstring-sound}
```cs
string Sound(string sound)
```
#### Description
[](description-start)
Register a used sound.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `sound` the sound name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local sound = DCEI.Sound("dryad_bewitch_cast")
local volume = 2
DCEI.PlaySound(sound, volume)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Tag(string tag) {string-Tagstring-tag}
```cs
string Tag(string tag)
```
#### Description
[](description-start)
Register a used tag.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `tag` the tag name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local tag = DCEI.Tag("human")
DCEI.ApplyTag(unit, tag, -1, 5)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Upgrade(string upgrade) {string-Upgradestring-upgrade}
```cs
string Upgrade(string upgrade)
```
#### Description
[](description-start)
Register a used upgrade. This is mostly just used in Wild Sky.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `upgrade` the upgrade name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local upgrade = DCEI.Upgrade("tech_tree_1")
DCEI.SetUpgradeLevelAsync(upgrade, 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Font(string font) {string-Fontstring-font}
```cs
string Font(string font)
```
#### Description
[](description-start)
Register a used font.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `font` the font name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)

[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string Ability(string ability) {string-Abilitystring-ability}
```cs
string Ability(string ability)
```
#### Description
[](description-start)
Register a used ability.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `ability` the ability name to register.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local fireball_ability = DCEI.Ability("fireball")
DCEI.CastAbilityAtUnit(fireball_ability, caster_unit, target_unit, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetScreenSleep(bool flag) {void-SetScreenSleepbool-flag}
```cs
void SetScreenSleep(bool flag)
```
#### Description
[](description-start)
If set to false, disable screen auto sleep; if set to true, use system screen sleep setting.
[](description-end)

#### Parameters
[](parameters-start)
- *bool* `flag` the screen sleep state to set.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetScreenSleep(false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetGameTime() {float-GetGameTime}
```cs
float GetGameTime()
```
#### Description
[](description-start)
Returns the time passed since the game has started (in seconds).
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.GetGameTime())
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetValueFromDataPath(String[] paths) {object-GetValueFromDataPathString-paths}
```cs
object GetValueFromDataPath(String[] paths)
```
#### Description
[](description-start)
Returns the value stored at the given data path. This can only return either a string or integer. You can find a data object's json path names in the JSON view of data editor and use them directly with the API. You can also right click any field in the editor and select "Copy Data Path" to copy the field's data path to the clipboard.
[](description-end)

#### Parameters
[](parameters-start)
- *String[]* `paths` the paths to retrieve values from. Accepts both lowerCamelCase and snake_case.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local data_path = {"units", "Standard MeleeUnit", "components", "unitStats", "radius"}
if DCEI.ValidateDataPath(data_path) then
    local data_path_val = DCEI.GetValueFromDataPath(data_path)
    DCEI.LogMessage(data_path_val)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool ValidateDataPath(String[] paths) {bool-ValidateDataPathString-paths}
```cs
bool ValidateDataPath(String[] paths)
```
#### Description
[](description-start)
Returns true if value stored at the given data path is a string or integer. You can find a data object's json path names in the JSON view of data editor and use them directly with the API. You can also right click any field in the editor and select "Copy Data Path" to copy the field's data path to the clipboard.
[](description-end)

#### Parameters
[](parameters-start)
- *String[]* `paths` the paths to validate. Accepts both lowerCamelCase and snake_case.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local data_path = {"units", "Standard MeleeUnit", "components", "unit_stats", "radius"}
if DCEI.ValidateDataPath(data_path) then
    local data_path_val = DCEI.GetValueFromDataPath(data_path)
    DCEI.LogMessage(data_path_val)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddSimulationCommandEvent(int player, TypedCallback\<string> callback) {void-TriggerAddSimulationCommandEventint-player-TypedCallbackstring-callback}
```cs
void TriggerAddSimulationCommandEvent(int player, TypedCallback<string> callback)
```
#### Description
[](description-start)
Call in logic script. Can get command from presentation script.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` player id of the triggering player
- *object* `callback` the callback function that is run when the event is triggered. the string parameter is the command sent from presentation scrip, usually json encoded for more info. 
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
--this runs in logic script, receiving command from presentation scrip
DCEI.TriggerAddSimulationCommandEvent(
  1,
  function(payload)
    local command = json.decode(payload)
    if command.type == "set_speed" then
      speed = command.speed
      DCEI.LogMessage("Speed change to: " .. speed)
    elseif command.type == "pause_unpause" then
      pause = not pause
    end
  end
)
```
```lua
-- Put this in presentation script, when the button is clicked, send command to logic script
DCEI.SetOnClickCallback(
  window,
  function()
    DCEI.SendSimulationCommand(
      json.encode(
        {
          type = "pause_unpause"
        }
      )
    )
  end
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SendSimulationCommand(string command) {void-SendSimulationCommandstring-command}
```cs
void SendSimulationCommand(string command)
```
#### Description
[](description-start)
Call in presentation script. Send command from presentation script to logic script.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `command` the command sent to logic script, usually json encoded to contain more information
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
--this runs in logic script, receiving command from presentation scrip
DCEI.TriggerAddSimulationCommandEvent(
  1,
  function(payload)
    local command = json.decode(payload)
    if command.type == "set_speed" then
      speed = command.speed
      DCEI.LogMessage("Speed change to: " .. speed)
    elseif command.type == "pause_unpause" then
      pause = not pause
    end
  end
)
```
```lua
-- Put this in presentation script, when the button is clicked, send command to logic script
DCEI.SetOnClickCallback(
  window,
  function()
    DCEI.SendSimulationCommand(
      json.encode(
        {
          type = "pause_unpause"
        }
      )
    )
  end
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddPresentationCommandEvent(TypedCallback\<string> callback) {void-TriggerAddPresentationCommandEventTypedCallbackstring-callback}
```cs
void TriggerAddPresentationCommandEvent(TypedCallback<string> callback)
```
#### Description
[](description-start)
Call in presentation script. Can get command from logic script.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `callback` the callback function that is run when the event is triggered. the string parameter is the command sent to presentation scrip, usually json encoded for more info. 
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
--this runs in presentation script, receiving command from logic scrip
DCEI.TriggerAddPresentationCommandEvent(function(payload)
    local command = json.decode(payload)
    if command.type == "pause_unpause" then
        pause = not pause
    end
end)
```
```lua
-- Put this in logic script, when the button is clicked, send command to presentation script
DCEI.SetOnClickCallback(
  window,
  function()
    DCEI.SendPresentationCommand(
      1,
      json.encode(
        {
          type = "pause_unpause"
        }
      )
    )
  end
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SendPresentationCommand(int player, string command) {void-SendPresentationCommandint-player-string-command}
```cs
void SendPresentationCommand(int player, string command)
```
#### Description
[](description-start)
Call in logic script. Send command from logic script to presentation script.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `player` player id of the triggering player
- *string* `command` the command sent to logic script, usually json encoded to contain more information
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
--this runs in presentation script, receiving command from logic scrip
DCEI.TriggerAddPresentationCommandEvent(function(payload)
    local command = json.decode(payload)
    if command.type == "pause_unpause" then
        pause = not pause
    end
end)
```
```lua
-- Put this in logic script, when the button is clicked, send command to presentation script
DCEI.SetOnClickCallback(
  window,
  function()
    DCEI.SendPresentationCommand(
      1,
      json.encode(
        {
          type = "pause_unpause"
        }
      )
    )
  end
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddUpdateEvent(TypedCallback\<float> callback) {void-TriggerAddUpdateEventTypedCallbackfloat-callback}
```cs
void TriggerAddUpdateEvent(TypedCallback<float> callback)
```
#### Description
[](description-start)
Run the callback function every presentation frame, which is way higher than logic frame (16 fps fixed for now). This can be used to create smooth UI animations.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `callback` the callback function that is run every presentation frame.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local rotation = 0
DCEI.TriggerAddUpdateEvent(
    function(delta_time)
        if not pause then
            rotation = rotation + speed * 90 * delta_time
            DCEI.SetRotation(window, rotation)
        end
    end
)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object CreateCustomIapProductData() {object-CreateCustomIapProductData}
```cs
object CreateCustomIapProductData()
```
#### Description
[](description-start)
Returns a table for custom in-app product data. 
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local product_list = DCEI.CreateCustomIapProductData()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object CreateCustomIapProduct(string productId, float price) {object-CreateCustomIapProductstring-productId-float-price}
```cs
object CreateCustomIapProduct(string productId, float price)
```
#### Description
[](description-start)
Returns a custom in-app product with the values given.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `productId` the product ID.
- *float* `price` the price for the product.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.CreateCustomIapProduct("product_1", 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object AddCustomIapProduct(CustomIapProductData data, CustomIapProduct product) {object-AddCustomIapProductCustomIapProductData-data-CustomIapProduct-product}
```cs
object AddCustomIapProduct(CustomIapProductData data, CustomIapProduct product)
```
#### Description
[](description-start)
Combines the custom in app product data and product returned from the above functions and returns a whole product.
[](description-end)

#### Parameters
[](parameters-start)
- *CustomIapProductData* `data` data structure created from CreateCustomIapProductData(),
- *CustomIapProduct* `product` product structure created from CreateCustomIapProduct().
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local product_list = DCEI.CreateCustomIapProductData()
local iap_item = DCEI.CreateCustomIapProduct("product_1", 1)
DCEI.AddCustomIapProduct(product_list, iap_item)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float GetProtectedValue(string key) {float-GetProtectedValuestring-key}
```cs
float GetProtectedValue(string key)
```
#### Description
[](description-start)
Returns a protected value from its key.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `key` key associated with the value.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetProtectedValue("key", 1)
DCEI.LogMessage(DCEI.GetProtectedValue("key"))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ClearProtectedValue(string key) {void-ClearProtectedValuestring-key}
```cs
void ClearProtectedValue(string key)
```
#### Description
[](description-start)
Clears the protected value pair of a given key.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `key` the key to clear.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ClearProtectedValue("key")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetProtectedValue(string key, float value) {void-SetProtectedValuestring-key-float-value}
```cs
void SetProtectedValue(string key, float value)
```
#### Description
[](description-start)
Sets a protected value pair.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `key` the key of the pair.
- *float* `value` the value of the pair.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetProtectedValue("key", 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## float ApplyModifier(BehaviorModifier modifier, float value) {float-ApplyModifierBehaviorModifier-modifier-float-value}
```cs
float ApplyModifier(BehaviorModifier modifier, float value)
```
#### Description
[](description-start)
Applies a behavior modifier to a value, returning the scaled/modified value.
[](description-end)

#### Parameters
[](parameters-start)
- *[BehaviorModifier](Trigger-API-Reference-DCEI-Types#behaviormodifier)* `modifier` behavior modifier to apply.
- *float* `value` base value to scale by the BehaviorModifier.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(DCEI.ApplyModifier({scaled = 5, unscaled = 0, additive_factor = 1, positive_unified_factor = 1, negative_unified_factor = 0, multiplier_factor = 1}, 5))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool IsPointOnNavMesh(float x, float z) {bool-IsPointOnNavMeshfloat-x-float-z}
```cs
bool IsPointOnNavMesh(float x, float z)
```
#### Description
[](description-start)
Returns true if the given coordinates are on the nav mesh.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the x coordinate.
- *float* `z` the z coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage(tostring(DCEI.IsPointOnNavMesh(16, 16)))
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## Float2 GetClosestPointOnNavMesh(float x, float z) {Float2-GetClosestPointOnNavMeshfloat-x-float-z}
```cs
Float2 GetClosestPointOnNavMesh(float x, float z)
```
#### Description
[](description-start)
Returns the closest coordinates on the nav mesh to the given coordinates.
[](description-end)

#### Parameters
[](parameters-start)
- *float* `x` the x coordinate.
- *float* `z` the z coordinate.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local point = DCEI.GetClosestPointOnNavMesh(-1, -1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void AddNavmeshCut(string prop_tag) {void-AddNavmeshCutstring-prop_tag}
```cs
void AddNavmeshCut(string prop_tag)
```
#### Description
[](description-start)
Add a navmesh cut according to prop's tag, the navmesh cut will share the same position, rotation. and shape of this prop.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `prop_tag` the prop's tag.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.AddNavmeshCut("prop_test")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetPropVisibility(string prop_tag, bool visibility) {void-SetPropVisibilitystring-prop_tag-bool-visibility}
```cs
void SetPropVisibility(string prop_tag, bool visibility)
```
#### Description
[](description-start)
Set the visibility of prop according to prop tag.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `prop_tag` the prop's tag.
- *bool* `visibility` if true, make the prop visible.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetPropVisibility("prop_test", false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

