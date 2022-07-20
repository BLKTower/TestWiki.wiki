// THIS IS GENERATED FILE. DO NOT MODIFY.

export interface SignatureEntry { description?: string; signature?: string; }
export interface IEntry { description?: string; signatures?: SignatureEntry[]; }
export interface IEntries {[name: string]: IEntry; }

export const triggerAPIs: IEntries = {
	Texture: {
		signatures: [
			{
				description: "Register a used sprite.\n\n- *string* `texture` the sprite name to register.",
				signature: "(string texture) : string"
			},
		]
	},
	Actor: {
		signatures: [
			{
				description: "",
				signature: "(string actor) : string"
			},
		]
	},
	Unit: {
		signatures: [
			{
				description: "",
				signature: "(string unit) : string"
			},
		]
	},
	Effect: {
		signatures: [
			{
				description: "",
				signature: "(string effect) : string"
			},
		]
	},
	Behavior: {
		signatures: [
			{
				description: "",
				signature: "(string behavior) : string"
			},
		]
	},
	Sound: {
		signatures: [
			{
				description: "",
				signature: "(string sound) : string"
			},
		]
	},
	Tag: {
		signatures: [
			{
				description: "",
				signature: "(string tag) : string"
			},
		]
	},
	Upgrade: {
		signatures: [
			{
				description: "",
				signature: "(string upgrade) : string"
			},
		]
	},
	Font: {
		signatures: [
			{
				description: "",
				signature: "(string font) : string"
			},
		]
	},
	Ability: {
		signatures: [
			{
				description: "",
				signature: "(string ability) : string"
			},
		]
	},
	LogMessage: {
		signatures: [
			{
				description: "Prints the given message to the [Play Settings Log](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings). Useful for debugging.\n\n- <string> `message` The string to output.",
				signature: "(string message) : void"
			},
		]
	},
	LogWarning: {
		signatures: [
			{
				description: "Similar to [LogMessage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Log0#logmessage), but the output text color is orange.\n\n- <string> `message` The string to output.",
				signature: "(string message) : void"
			},
		]
	},
	LogError: {
		signatures: [
			{
				description: "Similar to [LogMessage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Log0#logmessage), but the output text color is red.\n\n- <string> `message` The string to output.",
				signature: "(string message) : void"
			},
		]
	},
	SetScreenSleep: {
		signatures: [
			{
				description: "If set to false, disable screen auto sleep; if set to true, use system screen sleep setting.\n\n- *bool* `flag` the screen sleep state to set.",
				signature: "(bool flag) : void"
			},
		]
	},
	GetGameTime: {
		signatures: [
			{
				description: "Returns the time passed since the game has started (in seconds).\n\n",
				signature: "() : float"
			},
		]
	},
	GetPlayerCount: {
		signatures: [
			{
				description: "Returns the number of players in the game.\n\n",
				signature: "() : int"
			},
		]
	},
	GetCurrentPlayerId: {
		signatures: [
			{
				description: "Get the current player's id. Only useful in multiplayer.\n\n",
				signature: "() : int"
			},
		]
	},
	GetMultiplayerGamePlayerDisplayName: {
		signatures: [
			{
				description: "Return the display name for certain player. It is mostly your Funovus alias.\n\n",
				signature: "(int idx) : string"
			},
		]
	},
	GetMultiplayerGamePlayerId: {
		signatures: [
			{
				description: "Get player id for a certain player. \n\n",
				signature: "(int idx) : int"
			},
		]
	},
	GetValueFromDataPath: {
		signatures: [
			{
				description: "Returns the value stored at the given data path. This can only return either a string or integer. You can find a data object's json path names in the JSON view of data editor and use them directly with the API. You can also right click any field in the editor and select \"Copy Data Path\" to copy the field's data path to the clipboard.\n\n- *String[]* `paths` the paths to retrieve values from. Accepts both lowerCamelCase and snake_case.",
				signature: "(String[] paths) : object"
			},
		]
	},
	ValidateDataPath: {
		signatures: [
			{
				description: "Returns true if value stored at the given data path is a string or integer. You can find a data object's json path names in the JSON view of data editor and use them directly with the API. You can also right click any field in the editor and select \"Copy Data Path\" to copy the field's data path to the clipboard.\n\n- *String[]* `paths` the paths to validate. Accepts both lowerCamelCase and snake_case.",
				signature: "(String[] paths) : bool"
			},
		]
	},
	TriggerAddSimulationCommandEvent: {
		signatures: [
			{
				description: "",
				signature: "(int player, TypedCallback<string> callback) : void"
			},
		]
	},
	SendSimulationCommand: {
		signatures: [
			{
				description: "",
				signature: "(string command) : void"
			},
		]
	},
	TriggerAddPresentationCommandEvent: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<string> callback) : void"
			},
		]
	},
	SendPresentationCommand: {
		signatures: [
			{
				description: "",
				signature: "(int player, string command) : void"
			},
		]
	},
	TriggerAddUpdateEvent: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<float> callback) : void"
			},
		]
	},
	GetEffectType: {
		signatures: [
			{
				description: "Returns the effect type of an effect as a string.\n\n- *string* `effectName` the name of the effect to check the type of.",
				signature: "(string effectName) : string"
			},
		]
	},
	CreateCustomIapProductData: {
		signatures: [
			{
				description: "Returns a table for custom in-app product data. \n\n",
				signature: "() : object"
			},
		]
	},
	CreateCustomIapProduct: {
		signatures: [
			{
				description: "Returns a custom in-app product with the values given.\n\n- *string* `productId` the product ID.\n- *float* `price` the price for the product.",
				signature: "(string productId, float price) : object"
			},
		]
	},
	AddCustomIapProduct: {
		signatures: [
			{
				description: "Combines the custom in app product data and product returned from the above functions and returns a whole product.\n\n- *CustomIapProductData* `data` data structure created from CreateCustomIapProductData(),\n- *CustomIapProduct* `product` product structure created from CreateCustomIapProduct().",
				signature: "(CustomIapProductData data, CustomIapProduct product) : object"
			},
		]
	},
	CreateUnitFilter: {
		signatures: [
			{
				description: "Create a unit with the unit filter.\n\n- *UnitFilter* `filter` the unit filter to create.",
				signature: "(UnitFilter filter) : unit"
			},
		]
	},
	CreateUnit: {
		signatures: [
			{
				description: "Creates a unit at the specified location using default facing.\n\n- *int* `teamId` which team to create the unit for. Use `1` for local player and `-1` for enemy.\n- *int* `playerId` which player to create the unit for. Use `1` for local player and `-1` for enemy.\n- *string* `unitTypeName` the unit type to create.\n- *float* `x` the x coordinate of where to create the unit.\n- *float* `z` the y coordinate of where to create the unit.",
				signature: "(int teamId, int playerId, string unitType, float x, float z, float dx, float dz) : unit"
			},
		]
	},
	KillUnit: {
		signatures: [
			{
				description: "Kills a unit.\n\n- *unit* `unit` the unit to kill.",
				signature: "(unit unit) : void"
			},
		]
	},
	RemoveUnitSync: {
		signatures: [
			{
				description: "Removes a unit.\n\n- *unit* `unit` the unit to remove.",
				signature: "(unit unit) : void"
			},
		]
	},
	GetUnitType: {
		signatures: [
			{
				description: "Returns the unit name as a string.\n\n- *unit* `unit` the unit to get the name of.",
				signature: "(unit unit) : string"
			},
		]
	},
	GetUnitTypeHealth: {
		signatures: [
			{
				description: "Returns the maximum health for a unit type.\n\n- *string* `unitType` the unit type to get the health of.",
				signature: "(string unitType) : double"
			},
		]
	},
	GetAllCustomData: {
		signatures: [
			{
				description: "Returns a table of all the custom data.\n\n",
				signature: "() : object"
			},
		]
	},
	GetCustomDataByType: {
		signatures: [
			{
				description: "Returns a table of all the custom data of the given type.\n\n- *string* `typeName` the name of the type.",
				signature: "(string typeName) : object"
			},
		]
	},
	GetDefaultCustomDataByType: {
		signatures: [
			{
				description: "Returns a table of all the default custom data of the given type.\n\n- *string* `typeName` the name of the type.",
				signature: "(string typeName) : object"
			},
		]
	},
	GetCustomDataByInstance: {
		signatures: [
			{
				description: "Returns a table of all the custom data of the given type of a specific instance.\n\n- *string* `typeName` the name of the type.\n- *string* `instanceName` the name of the instance of an object.",
				signature: "(string typeName, string instanceName) : object"
			},
		]
	},
	GetUnitDisplayName: {
		signatures: [
			{
				description: "Returns the [Display Name](https://github.com/crunchystudio/editor-wiki/wiki/Data-Unit#display-name) of a unit as a string.\n\n- *unit* `unit` the unit whose display name to get.",
				signature: "(unit unit) : string"
			},
		]
	},
	GetUnitBehaviorStackCount: {
		signatures: [
			{
				description: "Returns the stack count of a behavior on a unit.\n\n- *unit* `unit` the unit to count the behavior stack count on.\n- *string* `behaviorName` the name of the behavior to get the stack count of.",
				signature: "(unit unit, string behaviorName) : int"
			},
		]
	},
	GetUnitCategory: {
		signatures: [
			{
				description: "Returns the unit category of a unit as a string (Unit, Missile, or Structure).\n\n- *unit* `unit` the unit whose unit category to get.",
				signature: "(unit unit) : string"
			},
		]
	},
	CreateEffect: {
		signatures: [
			{
				description: "",
				signature: "(string effectName, unit target) : void"
			},
			{
				description: "",
				signature: "(string effectName, unit caster, unit source, unit target) : void"
			},
			{
				description: "",
				signature: "(string effectName, unit caster, float x, float z) : void"
			},
		]
	},
	CreateEffectAtUnit: {
		signatures: [
			{
				description: "Creates an effect targeting a unit. There is no source or caster unit.\n\n- *string* `effectName` the name of the effect to create.\n- *unit* `target` the unit to target with the effect.",
				signature: "(string effectName, unit target) : void"
			},
			{
				description: "Create an effect targeting a unit via a source unit as if cast by another unit.\n\n- *string* `effectName` the name of the effect to create.\n- *unit* `caster` the unit that is considered to be the caster of the effect.\n- *unit* `source` the unit to treat as the effect source.\n- *unit* `target` the unit to target with the effect.",
				signature: "(string effectName, unit target, unit caster, unit source) : void"
			},
		]
	},
	CreateEffectAtPosition: {
		signatures: [
			{
				description: "Creates an effect from a unit targeting a point.\n\n- *string* `effectName` the name of the effect to create.\n- *unit* `caster` the unit that is considered to be the caster of the effect.\n- *float* `x` the x-axis coordinate to cast the ability at.\n- *float* `z` the z-axis coordinate to cast the ability at.",
				signature: "(string effectName, unit caster, float x, float z) : void"
			},
		]
	},
	Move: {
		signatures: [
			{
				description: "Issues an order for a unit to move to a target point.\n\n- *unit* `target` the unit to issue the order to.\n- *float* `x` the x-axis coordinate to move towards.\n- *float* `z` the z-axis coordinate to move towards.",
				signature: "(unit unit, float x, float z) : void"
			},
		]
	},
	Attack: {
		signatures: [
			{
				description: "Issues an order for a unit to attack another unit, causing it to move to get in range if necessary.\n\n- *unit* `unit` the attacking unit.\n- *unit* `target` the unit to attack.",
				signature: "(unit unit, unit target) : void"
			},
		]
	},
	DirectionalMove: {
		signatures: [
			{
				description: "Issues an order for the unit to move in a specified direction.\n\n**Notes:** The unit will not attempt to navigate around units or obstacles when using Directional Move. This function only runs for a single frame. To have the unit continue to move in a specific direction, this function must be run each frame. This useful for games with that use WASD or joystick movement to control units.\n\n- *unit* `unit` the unit to issue the move order to.\n- *float* `right` a value between -1.0 and 1.0 that indicates the relative speed and direction to move along the x-axis.\n- *float* `up` a value between -1.0 and 1.0 that indicates the relative speed and direction to move along the y-axis.",
				signature: "(unit target, float right, float up) : void"
			},
		]
	},
	TurnUnitTowards: {
		signatures: [
			{
				description: "Turns a unit to face towards a specified direction. \n\n- *unit* `unit` the unit to turn.\n- *float* `right` a value between -1.0 and 1.0 that indicates the relative direction to face along the x-axis.\n- *float* `up` a value between -1.0 and 1.0 that indicates the relative direction at to face along y-axis.",
				signature: "(unit unit, float dx, float dz, float duration) : void"
			},
		]
	},
	SetEnabledCameraClamp: {
		signatures: [
			{
				description: "Toggles camera clamping. When clamped, camera movement will be restricted to inside the red square border displayed in the Terrain Window. In order to move the camera outside of this square, the camera must be unclamped first.\n\n- *bool* `set` if true, enables camera clamping.",
				signature: "(bool set) : void"
			},
		]
	},
	SetEnabledCameraClampForPlayer: {
		signatures: [
			{
				description: "Toggles camera clamping for the given player. When clamped, camera movement will be restricted to inside the red square border displayed in the Terrain Window. In order to move the camera outside of this square, the camera must be unclamped first.\n\n- *int* `player` the player to set camera clamping for.\n- *bool* `set` if true, enables camera clamping.",
				signature: "(int player, bool set) : void"
			},
		]
	},
	ShowFeedbackMessage: {
		signatures: [
			{
				description: "Shows a in-game feedback message in the center of the player's screen.\n\n- *string* `message` the message to display.",
				signature: "(string message) : void"
			},
		]
	},
	GetHealth: {
		signatures: [
			{
				description: "Returns the current health of a unit.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : float"
			},
		]
	},
	AddHealth: {
		signatures: [
			{
				description: "Increases the current health of a unit.\n\n- *unit* `unit` the unit to add health to.\n- *float* `value` the amount of health to add.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	SetHealth: {
		signatures: [
			{
				description: "Sets the current health of a unit.\n\n- *unit* `unit` the unit to set the health of.\n- *float* `value` the amount to set it to.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	SetUnitOwner: {
		signatures: [
			{
				description: "Sets the owner of a unit.\n\n- *unit* `unit` the unit to change ownership of.\n- *int* `playerId` the player to give the unit to.",
				signature: "(unit unit, int playerId) : void"
			},
		]
	},
	SetUnitTeamId: {
		signatures: [
			{
				description: "Sets the team id of a unit.\n\n- *unit* `unit` the unit to change ownership of.\n- *int* `teamId` the team ID to assign to the unit.",
				signature: "(unit unit, int teamId) : void"
			},
		]
	},
	SetPlayerTeamId: {
		signatures: [
			{
				description: "Used to set a player's team id.\n\n- *int* `playerId` the ID of the player to be switched.\n- *int* `teamId` the ID of the player's new team.",
				signature: "(int playerId, int teamId) : void"
			},
		]
	},
	GetPlayerTeamId: {
		signatures: [
			{
				description: "Returns a player's team id.\n\n- *int* `playerId` the ID of the player.",
				signature: "(int playerId) : int"
			},
		]
	},
	GetMana: {
		signatures: [
			{
				description: "Returns the current mana of a unit.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : float"
			},
		]
	},
	AddMana: {
		signatures: [
			{
				description: "Increases the current mana of a unit.\n\n- *unit* `unit` the unit to add mana to.\n- *float* `value` the amount to add.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	SetMana: {
		signatures: [
			{
				description: "Sets the current mana of a unit.\n\n- *unit* `unit` the unit to add mana to.\n- *float* `value` the amount to set it to.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	AddGold: {
		signatures: [
			{
				description: "Adds gold to a player. Maximum gold value for a player is 2,147,483,647 (2^31-1).\n\n- *int* `playerId` the ID of the player.\n- *int* `amount` the amount of gold to be added. Use negative values to subtract gold.",
				signature: "(int playerId, int amount) : void"
			},
		]
	},
	SetGold: {
		signatures: [
			{
				description: "Sets a player's gold value. Maximum gold value for a player is 2,147,483,647 (2^31-1).\n\n- *int* `playerId` the ID of the player.\n- *int* `amount` the amount of gold to be set.",
				signature: "(int playerId, int amount) : void"
			},
		]
	},
	GetGold: {
		signatures: [
			{
				description: "Returns a player's gold value.\n\n- *int* `playerId` the ID of the player.",
				signature: "(int playerId) : int"
			},
		]
	},
	GetMousePosition2D: {
		signatures: [
			{
				description: "Returns the map coordinates of the mouse.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetTouchPosition2D: {
		signatures: [
			{
				description: "Returns the map coordinates of the last touch input. Only works on mobile.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetSwipeScreenPosition: {
		signatures: [
			{
				description: "Return the swipe position based on screen coordinates in pixels.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetUnitFacing2D: {
		signatures: [
			{
				description: "Returns the facing of a unit as a vector with X and Y coordinates. \n\n- *unit* `unit` the unit to get the position of.",
				signature: "(unit unit) : Float2"
			},
		]
	},
	GetUnitBounty: {
		signatures: [
			{
				description: "Returns the [bounty](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Unit#setgoldbounty) of a unit.\n\n- *unit* `unit` the unit to get the bounty of.",
				signature: "(unit unit) : float"
			},
		]
	},
	GetUnitBehaviorList: {
		signatures: [
			{
				description: "Returns a list of behaviors on a unit along with their stack count.\n\n- *unit* `unit` the unit to get the list of behaviors from.",
				signature: "(unit unit) : object"
			},
		]
	},
	GetUnitWeaponList: {
		signatures: [
			{
				description: "Returns a list of weapons on a unit.\n\n- *unit* `unit` the unit to get the list of weapons from.",
				signature: "(unit unit) : object"
			},
		]
	},
	GetUnitAbilityList: {
		signatures: [
			{
				description: "Returns a list of abilities on a unit.\n\n- *unit* `unit` the unit to get the list of abilities from.",
				signature: "(unit unit) : object"
			},
		]
	},
	ApplyTag: {
		signatures: [
			{
				description: "Applies a set number of tags to a unit for a set duration.\n\n- *unit* `unit` the unit to apply the tags to.\n- *string* `tagName` the name of the tag to apply.\n- *float* `duration` the length of time to apply the tag for. A value of `-1` applies it permanently.\n- *int* `stackCount` the number of tags to apply.",
				signature: "(unit unit, string tagName, float duration, int stackCount) : void"
			},
		]
	},
	RemoveTag: {
		signatures: [
			{
				description: "Removes a set number of tags from a unit.\n\n- *unit* `unit` the unit to remove the tags from.\n- *string* `tagName` the name of the tag to remove.\n- *int* `stackCount` the number of tags to remove.",
				signature: "(unit unit, string tagName, int stackCount) : void"
			},
		]
	},
	GetUnitTagCount: {
		signatures: [
			{
				description: "Returns the tag count of a given tag on a unit.\n\n- *unit* `unit` the unit to count the tags on.\n- *string* `tagName` the name of the tag to count.",
				signature: "(unit unit, string tagName) : int"
			},
		]
	},
	GetUnitTagList: {
		signatures: [
			{
				description: "Returns a list of tags on a unit\n\n- *unit* `unit` the unit to get the total damage of.",
				signature: "(unit unit) : object"
			},
		]
	},
	GetUnitTotalDamage: {
		signatures: [
			{
				description: "Returns the total amount of damage a unit has dealt.\n\n- *unit* `unit` the unit to get the total damage of.",
				signature: "(unit unit) : float"
			},
		]
	},
	GetUnitPlayerId: {
		signatures: [
			{
				description: "Returns the player ID of the owner of a unit.\n\n- *unit* `unit` the unit to return the player ID of.",
				signature: "(unit unit) : int"
			},
		]
	},
	GetUnitTeamId: {
		signatures: [
			{
				description: "Returns the team ID of a unit.\n\n- *unit* `unit` the unit to return the team ID of.",
				signature: "(unit unit) : int"
			},
		]
	},
	GetUnitWaypointNodeIndex: {
		signatures: [
			{
				description: "Returns the index of the waypoint a unit is traveling to.\n\n- *unit* `unit` the unit to get the waypoint node index from.",
				signature: "(unit unit) : int"
			},
		]
	},
	GetProtectedValue: {
		signatures: [
			{
				description: "Returns a protected value from its key.\n\n- *string* `key` key associated with the value.",
				signature: "(string key) : float"
			},
		]
	},
	ClearProtectedValue: {
		signatures: [
			{
				description: "Clears the protected value pair of a given key.\n\n- *string* `key` the key to clear.",
				signature: "(string key) : void"
			},
		]
	},
	SetProtectedValue: {
		signatures: [
			{
				description: "Sets a protected value pair.\n\n- *string* `key` the key of the pair.\n- *float* `value` the value of the pair.",
				signature: "(string key, float value) : void"
			},
		]
	},
	GetUnitPosition2D: {
		signatures: [
			{
				description: "Returns the [position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2) of a unit.\n\n- *unit* `unit` the unit to get the position of.",
				signature: "(unit unit) : Float2"
			},
		]
	},
	GetUnitPosition3D: {
		signatures: [
			{
				description: "Returns the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a unit.\n\n- *unit* `unit` the unit to get the position of.",
				signature: "(unit unit) : Float3"
			},
		]
	},
	SetUnitPosition2D: {
		signatures: [
			{
				description: "Sets the [position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2) of a unit.\n\n- *unit* `unit` the unit to set the position of.\n- *float* `x` the x-axis coordinate of the new position.\n- *float* `z` the z-axis coordinate of the new position.",
				signature: "(unit unit, float x, float z) : void"
			},
		]
	},
	SetUnitPosition3D: {
		signatures: [
			{
				description: "Sets the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a unit.\n\n- *unit* `unit` the unit to set the position of.\n- *float* `x` the x-axis coordinate of the new position.\n- *float* `y` the y-axis coordinate of the new position.\n- *float* `z` the z-axis coordinate of the new position.",
				signature: "(unit unit, float x, float y, float z) : void"
			},
		]
	},
	SetUnitPosition2DWithInterpolation: {
		signatures: [
			{
				description: "Sets the [position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2) of a unit while causing it to seemingly leap to that position.\n\n- *unit* `unit` the unit to set the position of.\n- *float* `x` the x-axis coordinate of the new position.\n- *float* `z` the z-axis coordinate of the new position.",
				signature: "(unit unit, float x, float z) : void"
			},
		]
	},
	SetUnitPosition3DWithInterpolation: {
		signatures: [
			{
				description: "Sets the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a unit while causing it to seemingly leap to that position.\n\n- *unit* `unit` the unit to set the position of.\n- *float* `x` the x-axis coordinate of the new position.\n- *float* `y` the y-axis coordinate of the new position.\n- *float* `z` the z-axis coordinate of the new position.",
				signature: "(unit unit, float x, float y, float z) : void"
			},
		]
	},
	GetUnitRotationEuler: {
		signatures: [
			{
				description: "Returns the [3d facing](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a unit as a set of [Euler Angles](https://en.wikipedia.org/wiki/Euler_angles).\n\n- *unit* `unit` the unit to get the facing of.",
				signature: "(unit unit) : Float3"
			},
		]
	},
	SetUnitRotationEuler: {
		signatures: [
			{
				description: "Sets the facing of a unit using [Euler Angles](https://en.wikipedia.org/wiki/Euler_angles).\n\n- *unit* `unit` the unit to set the facing of of.\n- *float* `x` the x-axis rotation.\n- *float* `y` the y-axis rotation.\n- *float* `z` the z-axis rotation.",
				signature: "(unit unit, float x, float y, float z) : void"
			},
		]
	},
	MoveAttack: {
		signatures: [
			{
				description: "Issues an order for a unit to move to a target point while attacking any enemies they come across while moving.\n\n- *unit* `unit` the unit to issue the order to.\n- *float* `x` the x-axis coordinate of the target point.\n- *float* `z` the z-axis coordinate of the target point.",
				signature: "(unit target, float x, float z) : void"
			},
		]
	},
	Random: {
		signatures: [
			{
				description: "Returns a float between the min and max values. Use `math.random(min, max)` for integer values.\n\n- <i>float</i> `min` the minimum value for the new random float.\n- <i>float</i> `max` the maximum value for the new random float.",
				signature: "(float min, float max) : float"
			},
		]
	},
	UnitExists: {
		signatures: [
			{
				description: "Returns true is a units exists.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : bool"
			},
		]
	},
	UnitIsAlive: {
		signatures: [
			{
				description: "Returns true if a unit is alive.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : bool"
			},
		]
	},
	UnitIsMoving: {
		signatures: [
			{
				description: "Returns true if a unit is moving.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : bool"
			},
		]
	},
	EnableUnitSelectionSync: {
		signatures: [
			{
				description: "Enables selection for a unit.\n\n- *unit* `target` the unit to enable selection on.",
				signature: "(unit target) : void"
			},
		]
	},
	DisableUnitSelectionSync: {
		signatures: [
			{
				description: "Disables selection for a unit.\n\n- *unit* `target` the unit to disable selection on.",
				signature: "(unit target) : void"
			},
		]
	},
	GetLevelName: {
		signatures: [
			{
				description: "Returns the published name of the map.\n\n",
				signature: "() : string"
			},
		]
	},
	PlayLevel: {
		signatures: [
			{
				description: "Loads and plays the given map. The map to load must be within the same project.\n\n- *string* `path` the path to the map, or just the map name if both maps are in the same folder.\n- *string* `displayName` the display name of the map.\n- *string* `data` any data that is passed to the new level.\n- *object* `usedUnits` a table declaring any units used by the new level, if not declared locally already.  ",
				signature: "(string path, string displayName, string data, object usedUnits) : void"
			},
		]
	},
	GetPlayLevelData: {
		signatures: [
			{
				description: "Returns the play level data.\n\n",
				signature: "() : string"
			},
		]
	},
	CreateRegion: {
		signatures: [
			{
				description: "Creates a dynamic region.\n\n- <i>float</i> `x` the x coordinate of the new region.\n- <i>float</i> `z` the z coordinate of the new region.\n- <i>float</i> `w` the width of the new region.\n- <i>float</i> `h` the height of the new region.",
				signature: "(float x, float z, float w, float h) : Region"
			},
		]
	},
	RemoveRegionSync: {
		signatures: [
			{
				description: "Removes a region.\n\n- *Region* `region` region to remove",
				signature: "(Region region) : void"
			},
		]
	},
	FindRegion: {
		signatures: [
			{
				description: "Returns a region by name. Currently only works for regions pre-placed in the terrain editor.\n\n- <i>string</i> `name` the name of the existing region to return.",
				signature: "(string name) : Region"
			},
		]
	},
	RegionExists: {
		signatures: [
			{
				description: "Returns true if the region exists. Currently only works for regions pre-placed in the terrain editor.\n\n- *string* `name` name of the region to check.",
				signature: "(string name) : bool"
			},
		]
	},
	GetRegionName: {
		signatures: [
			{
				description: "Returns the name of a region. Currently only works for regions pre-placed in the terrain editor.\n\n- <i>Region</i> `region` the region to get the name of.",
				signature: "(Region region) : string"
			},
		]
	},
	GetRandomPointInRegion: {
		signatures: [
			{
				description: "Returns the coordinates of a random point in the region.\n\n- *Region* `region` the region to find a random point in.",
				signature: "(Region region) : Float2"
			},
		]
	},
	GetCenterOfRegion: {
		signatures: [
			{
				description: "Returns the coordinates of the center point of the region.\n\n- *Region* `region` the region to find the center point of.",
				signature: "(Region region) : Float2"
			},
		]
	},
	GetSizeOfRegion: {
		signatures: [
			{
				description: "Returns the X and Y dimensions of the region.\n\n- *Region* `region` the region to find the dimensions of.",
				signature: "(Region region) : Float2"
			},
		]
	},
	CheckPointInRegion: {
		signatures: [
			{
				description: "Returns true if coordinates are within the region.\n\n- *Region* `region` the region to find the dimensions of.\n- *float* `x` the x coordinate of the point.\n- *float* `z` the z coordinate of the point.",
				signature: "(Region region, float x, float z) : bool"
			},
		]
	},
	GetUnitsInRegion: {
		signatures: [
			{
				description: "Returns a table of the units within the region.\n\n- *Region* `region` the region to find the units within.",
				signature: "(Region region) : object"
			},
		]
	},
	HideRegion: {
		signatures: [
			{
				description: "Obscures the region on the map from the player.\n\n- *Region* `region` the region to obscure (creates fog of war).",
				signature: "(Region region) : void"
			},
		]
	},
	RevealRegion: {
		signatures: [
			{
				description: "Reveals a previously hidden region on the map to the player (clears fog of war).\n\n- *Region* `region` the region to reveal.",
				signature: "(Region region) : void"
			},
		]
	},
	MoveRegion: {
		signatures: [
			{
				description: "Moves the center of the region to the specified coordinates.\n\n- *Region* `region` the region to move.\n- *float* `x` the x coordinate to move the region to.\n- *float* `z` the z coordinate to move the region to.",
				signature: "(Region region, float x, float z) : void"
			},
		]
	},
	SetUpgradeLevelAsync: {
		signatures: [
			{
				description: "Sets the level of an upgrade (for all players).\n\n- *string* `name` the name of the upgrade.\n- *int* `level` the level to set the upgrade to.",
				signature: "(string name, int level) : void"
			},
		]
	},
	TriggerAddUnitSelectedEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit is selected.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(unit unit, TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddUnitDeselectedEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit is deselected.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(unit unit, TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddUnitDamageEvent: {
		signatures: [
			{
				description: "",
				signature: "(unit unit, TypedCallback<float, unit> trigger, CriticalFilter filter) : void"
			},
		]
	},
	TriggerAddUnitCriticalDamageEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit is damaged by a critical hit from a weapon. Inputs the damage done to the unit into the trigger as the first parameter, and passes the target unit to the second parameter.\n\n**Note:** DCEI.Wait is explicitly disabled in callbacks for TriggerAddUnitDamageEvent, TriggerAddUnitCriticalDamageEvent, TriggerAddUnitHealEvent as these triggers may each fire multiple times per second and DCEI.Wait is relatively costly. To circumvent this, you should wrap trigger into a DCEI.TriggerAddTimerEventElapsed (or core.GameTimer).\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(unit unit, TypedCallback<float, unit> trigger) : void"
			},
		]
	},
	TriggerAddUnitHealEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit is healed. Inputs the amount healed by the unit into the trigger as the first parameter, and passes the target unit to the second parameter.\n\n**Note:** DCEI.Wait is explicitly disabled in callbacks for TriggerAddUnitDamageEvent, TriggerAddUnitCriticalDamageEvent, TriggerAddUnitHealEvent as these triggers may each fire multiple times per second and DCEI.Wait is relatively costly. To circumvent this, you should wrap trigger into a DCEI.TriggerAddTimerEventElapsed (or core.GameTimer).\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(unit unit, TypedCallback<float, unit> trigger) : void"
			},
		]
	},
	TriggerAddUnitSpawnEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit is spawned.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all. ",
				signature: "(unit unit, TypedCallback trigger, bool simple) : void"
			},
		]
	},
	TriggerAddTimerEventElapsed: {
		signatures: [
			{
				description: "This event triggers when the timer has elapsed.\n\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *float* `time` the amount of time the timer runs for.\n- *bool* `useRealTime` if true, uses real time instead of game time.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all. ",
				signature: "(TypedCallback trigger, float time, bool useRealTime, bool simple) : void"
			},
		]
	},
	OnMapStart: {
		signatures: [
			{
				description: "This event triggers on map start.\n\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddTimerEventPeriodic: {
		signatures: [
			{
				description: "This event triggers periodically on a timer, for the given number of times.\n\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *float* `period` the amount of time between each trigger call.\n- *int* `lifeCount` the number of times the trigger is called.\n- *bool* `useRealTime` if true, uses real time instead of game time.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all.",
				signature: "(TypedCallback trigger, float period, int lifeCount, bool useRealTime, bool simple) : void"
			},
		]
	},
	TriggerAddTimerEventPeriodicIndefinite: {
		signatures: [
			{
				description: "This event triggers periodically on a timer, for an indefinite number of times.\n\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *float* `period` the amount of time between each trigger call.\n- *bool* `useRealTime` if true, uses real time instead of game time.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all.",
				signature: "(TypedCallback trigger, float period, bool useRealTime, bool simple) : void"
			},
		]
	},
	TriggerAddUnitDiedEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit dies.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered. This function can also pass the killing unit as a parameter to the callback function.",
				signature: "(unit unit, TypedCallback<unit> trigger, bool simple) : void"
			},
		]
	},
	TriggerAddUnitMoveCommandEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit **starts** moving. Inputs the destination into the first parameter of the trigger as a float2 value.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(unit unit, TypedCallback<Float2> trigger) : void"
			},
		]
	},
	TriggerAddOnUnitIdleEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit goes into the idle state (no commands queued). \n\n**Note:** The unit must be set, [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#unitany) does not work for this event.\n\n- *unit* `unit` the unit that triggers this event.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(unit unit, TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddUnitRemovedEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit is removed.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all. ",
				signature: "(unit unit, TypedCallback trigger, bool simple) : void"
			},
		]
	},
	TriggerAddCastAbilityEvent: {
		signatures: [
			{
				description: "This event triggers when an ability has completed its cast. This function can also pass the target unit and target location as parameters to the callback function (if target is only a location, target unit will return nil). You can also set up an [Ability Filter](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#abilityfilter) to make this only trigger for certain ability.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event when any unit uses an ability.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *AbilityFilter* `filter` this filter allows you to only trigger this event on certain abilities",
				signature: "(unit unit, TypedCallback<unit, Float2> trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddMouseDownEvent: {
		signatures: [
			{
				description: "This event triggers when the specified mouse button down occurs. Using this event will disable unit selection as well as all other built-in mouse functions tied to the given mouse button id including any [TriggerAddMouseUpEvent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input0#triggeraddmouseupevent). This function can also pass the mouse cursor position as a parameter to the callback function.\n\n- *int* `mouseButtonId` the mouse button; mouseButtonId 0: left mouse, mouseButtonId 1: right mouse.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(int mouseButtonId, TypedCallback<Float2, unit> trigger) : void"
			},
		]
	},
	TriggerAddMouseUpEvent: {
		signatures: [
			{
				description: "This event triggers when the specified mouse button up occurs. Using this event will disable unit commands as well as all other built-in mouse functions tied to the given mouse button id including any [TriggerAddMouseDownEvent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input0#triggeraddmousedownevent).\n\n- *int* `mouseButtonId` the mouse button; mouseButtonId 0: left mouse, mouseButtonId 1: right mouse.\n- *object* `trigger` the callback function that is run when the event is triggered.",
				signature: "(int mouseButtonId, TypedCallback<Float2, unit> trigger) : void"
			},
		]
	},
	TriggerAddSwipeTouchDownEvent: {
		signatures: [
			{
				description: "This event triggers when the start of a screen swipe input has been detected. Only works on mobile. Using this event will disable camera pan as well as all other built-in touch functions including TriggerAddTouchUpEvent. \n\n- <i>function</i> `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Swipe input was started.",
				signature: "(TypedCallback<Float2> trigger) : void"
			},
		]
	},
	TriggerAddSwipeTouchUpEvent: {
		signatures: [
			{
				description: "This event triggers when the end of a screen swipe input has been detected. Only works on mobile. Using this event will disable camera pan as well as all other built-in touch functions including TriggerAddTouchUpEvent. \n\n- <i>function</i> `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Swipe input has ended.",
				signature: "(TypedCallback<Float2> trigger) : void"
			},
		]
	},
	TriggerAddTouchDownEvent: {
		signatures: [
			{
				description: "This event triggers when the start of a touch input is detected. Only works on mobile. Using this event will disable unit selection as well as all other built-in touch functions including TriggerAddSwipeTouchDownEvent. \n\n- *function* `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Touch input occurred.",
				signature: "(TypedCallback<Float2, unit> trigger) : void"
			},
		]
	},
	TriggerAddTouchUpEvent: {
		signatures: [
			{
				description: "This event triggers when the end of a touch input is detected. Only works on mobile. Using this event will disable unit selection as well as all other built-in touch functions including TriggerAddSwipeTouchDownEvent. \n\n- *function* `trigger` the trigger to run when this event occurs. Parameter `point` denotes the point in screenspace (not worldspace), where the Touch input occurred.",
				signature: "(TypedCallback<Float2, unit> trigger) : void"
			},
		]
	},
	TriggerAddJoystickEvent: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddJoystickEventWithJoystickOptions: {
		signatures: [
			{
				description: "Creates an on-screen joystick and that triggers this event when moved. Uses default [JoystickOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#joystickoptions).\n\nBy default, the joystick can be used with WASD, arrow keys, or by click-dragging the joystick button.\n\n- *object* `trigger` the trigger to run when this event occurs.",
				signature: "(TypedCallback trigger, JoystickOptions options) : void"
			},
		]
	},
	TriggerAddJoystickTapEvent: {
		signatures: [
			{
				description: "This event triggers when a joystick is tapped.\n\n- *object* `trigger` the trigger to run when this event occurs.\n- *int* `joystickId` the ID of the joystick to register the event for.\n- *float* `validDuration` the time window where interacting with the joystick will register as a tap. This is also the time window before the joystick will accept input regularly. If the joystick tap location exits the deadzone given in the next parameter, this duration will immediately end.\n- *float* `validRadius` the deadzone where interacting with the joystick will register as a tap. Accepted values are from 0-1, corresponding to the radius of the joystick (measured from the center). Tapping the joystick outside this deadzone will not trigger the event.",
				signature: "(TypedCallback trigger, int joystickId, float validDuration, float validRadius) : void"
			},
		]
	},
	TriggerAddJoystickSwipeEvent: {
		signatures: [
			{
				description: "This event triggers when a joystick is swiped.\n\n- *object* `trigger` the trigger to run when this event occurs.\n- *int* `joystickId` the ID of the joystick to register the event for.\n- *float* `validDuration` the time window where interacting with the joystick will register as a swipe. This time window starts counting when the joystick is interacted with, even if it is within the deadzone of a [TriggerAddJoystickTapEvent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoysticktapevent).",
				signature: "(TypedCallback trigger, int joystickId, float validDuration) : void"
			},
		]
	},
	TriggerAddJoystickReleaseEvent: {
		signatures: [
			{
				description: "This event triggers when a joystick is released.\n\n- *object* `trigger` the trigger to run when this event occurs.",
				signature: "(TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddJoystickReleaseEventWithId: {
		signatures: [
			{
				description: "This event triggers when the given joystick is released.\n\n- *object* `trigger` the trigger to run when this event occurs.\n- *int* `joystickId` the ID of the joystick to register the event for.",
				signature: "(TypedCallback trigger, int joystickId) : void"
			},
		]
	},
	TriggerAddUseWeaponEvent: {
		signatures: [
			{
				description: "This event is triggered whenever a weapon is used. This function can also pass the the target unit and target location as parameters to the callback function.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *WeaponFilter* `filter` could make this event only trigger on certain weapons",
				signature: "(unit unit, TypedCallback<unit, Float2> trigger, bool simple, WeaponFilter filter) : void"
			},
		]
	},
	TriggerAddUseAbilityEvent: {
		signatures: [
			{
				description: "",
				signature: "(unit unit, TypedCallback<unit, Float2> trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddActivateAbilityEvent: {
		signatures: [
			{
				description: "",
				signature: "(unit unit, TypedCallback trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddUnitAbilityOnOffEvent: {
		signatures: [
			{
				description: "This event triggers when an ability goes on or off cooldown. For abilities with charges, the event will only trigger when the charge count decreases to 0 or increases to at least 1.\n\nThe first parameter of the callback function is a boolean that indicates whether the ability has become available (true) or unavailable (false).\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event when any unit uses an ability.\n- *object* `trigger` the callback function that is run when the event is triggered. This first parameter of this function will return `true` when the ability goes off cooldown and `false` when the ability enters cooldown.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *AbilityFilter* `filter` this filter allows you to only trigger this event on certain abilities",
				signature: "(unit unit, TypedCallback<bool> trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddUnitAbilityOnEvent: {
		signatures: [
			{
				description: "This event triggers when an ability goes on cooldown. \n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event when any unit uses an ability.\n- *object* `trigger` the callback function that is run when the event is triggered. This first parameter of this function will return `true` when the ability goes off cooldown and `false` when the ability enters cooldown.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *AbilityFilter* `filter` this filter allows you to only trigger this event on certain abilities",
				signature: "(unit unit, TypedCallback<bool> trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddUnitAbilityOffEvent: {
		signatures: [
			{
				description: "This event triggers when an ability goes off cooldown. \n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event when any unit uses an ability.\n- *object* `trigger` the callback function that is run when the event is triggered. This first parameter of this function will return `true` when the ability goes off cooldown and `false` when the ability enters cooldown.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *AbilityFilter* `filter` this filter allows you to only trigger this event on certain abilities",
				signature: "(unit unit, TypedCallback<bool> trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddDeactivateAbilityEvent: {
		signatures: [
			{
				description: "This event triggers when an ability exits targeting mode for the unit. \n\n**Note:** This is event is triggered regardless of method by which the targeting mode was exited, whether it was canceled or a target was set.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event when any unit uses an ability.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *AbilityFilter* `filter` this filter allows you to only trigger this event on certain abilities",
				signature: "(unit unit, TypedCallback trigger, bool simple, AbilityFilter filter) : void"
			},
		]
	},
	TriggerAddBehaviorAddEvent: {
		signatures: [
			{
				description: "This event triggers when a behavior is added to a unit. This function can also pass the effect context as a parameter to the callback function.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors",
				signature: "(unit unit, TypedCallback<EffectContext> trigger, bool simple, BehaviorFilter filter) : void"
			},
		]
	},
	TriggerAddBehaviorExpireEvent: {
		signatures: [
			{
				description: "This event triggers when a behavior expires on a unit. \n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors",
				signature: "(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter) : void"
			},
		]
	},
	TriggerAddBehaviorDisabledEvent: {
		signatures: [
			{
				description: "This event triggers when a unit has a behavior on it is disabled. Use [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname) to get the behavior that triggered the event.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors",
				signature: "(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter) : void"
			},
		]
	},
	TriggerAddBehaviorEnabledEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit has a behavior on it enabled. Use [TriggeringBehaviorName](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#triggeringbehaviorname) to figure out which behavior triggered the event.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors",
				signature: "(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter) : void"
			},
		]
	},
	TriggerAddBehaviorRemoveEvent: {
		signatures: [
			{
				description: "This event is triggered when a unit has a behavior on it removed.\n\n- *unit* `unit` the unit that triggers this event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait(). \n- *BehaviorFilter* `filter` could make this event only trigger on certain behaviors",
				signature: "(unit unit, TypedCallback trigger, bool simple, BehaviorFilter filter) : void"
			},
		]
	},
	TriggerAddEffectEvent: {
		signatures: [
			{
				description: "This event is triggered when an effect occurs. Use [TriggeringEffectName](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringeffectname) and [TriggeringEffectContext](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringeffectcontext) to get the name and context of the effect. This function can also pass the effect context as a parameter to the callback function.\n\n- *string* `effectName` the name of the effect which triggers the event.\n- *object* `trigger` the callback function that is run when the event is triggered.\n- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait().",
				signature: "(string effectName, TypedCallback<EffectContext> trigger, bool simple) : void"
			},
		]
	},
	TriggerAddTextCommandEvent: {
		signatures: [
			{
				description: "This event triggers when a text command is entered.\n\n- *object* `trigger` the callback function for the chat command. Parameter `text_command` is the text command entered.",
				signature: "(TypedCallback<string> trigger) : void"
			},
		]
	},
	TriggerAddJoystickButtonEvent: {
		signatures: [
			{
				description: "Creates an on-screen button corresponding to the given buttonId.\n\n- <i>int</i> `buttonId` which joystick button index to use. Accepted values: `[0, 3]` (see below).\n- <i>function</i> `trigger` the callback function for when the joystick button is used.\n- <i>table</i> `options` accepted values:\n  - <i>string</i> `icon` the icon to use for the joystick button.\n  - <i>bool</i> `hide` if true, hides the joystick button.\n```\nButton Ids\n-------------------\n|                 |\n|             (3) |\n|          (2)    |\n|       (1)   (0) |\n|-----------------|\n```",
				signature: "(int buttonId, TypedCallback trigger, JoystickButtonOptions options) : void"
			},
		]
	},
	TriggerAddMappedKeyDownEvent: {
		signatures: [
			{
				description: "This event triggers when the corresponding key is pressed. Key mappings are defined in [input settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Setting#key-mappings). \n\n  - <i>string</i> `keyEventName` the mapped key event that will trigger this event.\n  - <i>function</i> `trigger` the trigger to run when this event occurs.",
				signature: "(string keyEventName, TypedCallback<string> trigger) : void"
			},
		]
	},
	TriggerAddMappedKeyUpEvent: {
		signatures: [
			{
				description: "This event triggers when the corresponding key is released. Key mappings are defined in [input settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Setting#key-mappings). \n\n  - <i>string</i> `keyEventName` the mapped key event that will trigger this event.\n  - <i>function</i> `trigger` the trigger to run when this event occurs.",
				signature: "(string keyEventName, TypedCallback<string> trigger) : void"
			},
		]
	},
	TriggerAddOnMouseTrackingEvent: {
		signatures: [
			{
				description: "Tracks mouse position every frame when StartMouseTracking is called. StopMouseTracking will end it. \n\n",
				signature: "(TypedCallback<int, Float2> trigger) : void"
			},
		]
	},
	TriggerAddOnGoldChangeEvent: {
		signatures: [
			{
				description: "This event triggers when the player's gold changes. This function can also pass the player gaining gold and the net change in gold as parameters to the callback function.\n\n- *object* `trigger` the callback function that is run when the event is triggered. [DCEI.TriggeringPlayerId](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringplayerid) will not get the triggering player ID.",
				signature: "(TypedCallback<int, int> trigger) : void"
			},
		]
	},
	TriggerAddUnitEnterRegionEvent: {
		signatures: [
			{
				description: "This event is triggered when the specified unit enters the specified region. You can use [DCEI.TriggeringUnit](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)/[DCEI.TriggeringRegion](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringregion) to get the event unit/region in the trigger callback.\n\n- *unit* `unit` the unit to trigger the event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *Region* `region` the region for the unit to enter. Use [DCEI.RegionAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#regionany) to trigger this event for any region.\n- *object* `trigger` the callback function that is called when the event is triggered.",
				signature: "(unit unit, Region region, TypedCallback trigger) : void"
			},
		]
	},
	TriggerAddUnitLeaveRegionEvent: {
		signatures: [
			{
				description: "This event is triggered when the specified unit leaves the specified region. You can use [DCEI.TriggeringUnit](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringunit)/[DCEI.TriggeringRegion](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringregion) to get the event unit/region in the trigger callback.\n\n- *unit* `unit` the unit to trigger the event. Use [DCEI.UnitAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#unitany) to trigger this event for any unit.\n- *Region* `region` the region for the unit to leave. Use [DCEI.RegionAny](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Variables#regionany) to trigger this event for any region.\n- *object* `trigger` the callback function that is called when the event is triggered.",
				signature: "(unit unit, Region region, TypedCallback trigger) : void"
			},
		]
	},
	GetMaxShield: {
		signatures: [
			{
				description: "Returns the maximum shields of a unit.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : float"
			},
		]
	},
	SetMaxShield: {
		signatures: [
			{
				description: "Sets the maximum shields for a unit.\n\n- *unit* `unit` the unit to modify.\n- *float* `value` the new maximum for the unit.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	GetShield: {
		signatures: [
			{
				description: "Returns the current shields of a unit.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : float"
			},
		]
	},
	AddShield: {
		signatures: [
			{
				description: "",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	SetShield: {
		signatures: [
			{
				description: "Increases the current shields of a unit by a set amount up to its maximum.\n\n- *unit* `unit` the unit to add shields to.\n- *float* `value` the amount of shields to add.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	GetMaxHealth: {
		signatures: [
			{
				description: "Returns the maximum health of a unit.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : float"
			},
		]
	},
	SetMaxHealth: {
		signatures: [
			{
				description: "Sets the maximum health for a unit.\n\n- *unit* `unit` the unit to modify.\n- *float* `value` the new maximum for the unit.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	GetMaxMana: {
		signatures: [
			{
				description: "Returns the maximum mana of a unit.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : float"
			},
		]
	},
	SetMaxMana: {
		signatures: [
			{
				description: "Sets the maximum mana for a unit.\n\n- *unit* `unit` the unit to modify.\n- *float* `value` the new maximum for the unit.",
				signature: "(unit unit, float value) : void"
			},
		]
	},
	IsUnitWeaponEnabled: {
		signatures: [
			{
				description: "Returns true if a weapon is enabled for a unit.\n\n- *unit* `unit` the unit with the weapon.\n- *string* `weaponName` the name of the weapon to check.",
				signature: "(unit unit, string weaponName) : bool"
			},
		]
	},
	ApplyModifier: {
		signatures: [
			{
				description: "Applies a behavior modifier to a value, returning the scaled/modified value.\n\n- *[BehaviorModifier](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#behaviormodifier)* `modifier` behavior modifier to apply.\n- *float* `value` base value to scale by the BehaviorModifier.",
				signature: "(BehaviorModifier modifier, float value) : float"
			},
		]
	},
	GetUnitWeaponDamageModifier: {
		signatures: [
			{
				description: "Returns a [BehaviorModifier](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#behaviormodifier) for the damage modifiers on the given weapon.\n\n- *unit* `unit` the unit with the weapon.\n- *string* `weaponName` the name of the weapon to check.",
				signature: "(unit unit, string weaponName) : BehaviorModifier"
			},
		]
	},
	GetUnitWeaponCriticalChanceModifier: {
		signatures: [
			{
				description: "Returns a [BehaviorModifier](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#behaviormodifier) for the critical chance modifiers on the given weapon.\n\n- *unit* `unit` the unit with the weapon.\n- *string* `weaponName` the name of the weapon to check.",
				signature: "(unit unit, string weaponName) : BehaviorModifier"
			},
		]
	},
	GetUnitWeaponAttackSpeedModifier: {
		signatures: [
			{
				description: "Returns a [BehaviorModifier](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#behaviormodifier) for the attack speed modifiers on the given weapon.\n\n- *unit* `unit` the unit with the weapon.\n- *string* `weaponName` the name of the weapon to check.",
				signature: "(unit unit, string weaponName) : BehaviorModifier"
			},
		]
	},
	GetUnitWeaponCriticalChance: {
		signatures: [
			{
				description: "Returns the given weapon's critical chance.\n\n- *string* `weaponName` the name of the weapon to check.",
				signature: "(string weaponName) : float"
			},
		]
	},
	GetUnitWeaponAttackSpeed: {
		signatures: [
			{
				description: "Returns the given weapon's attack speed.\n\n- *string* `weaponName` the name of the weapon to check.",
				signature: "(string weaponName) : float"
			},
		]
	},
	AddUnitWeaponSync: {
		signatures: [
			{
				description: "Adds the given weapon to the unit type.\n\n- *string* `unitTypeName` the name of the unit type.\n- *string* `weaponName` the name of the weapon to add.",
				signature: "(string unitType, string weaponName) : void"
			},
		]
	},
	RemoveUnitWeaponSync: {
		signatures: [
			{
				description: "Removes the given weapon from the unit type.\n\n- *string* `unitTypeName` the name of the unit type.\n- *string* `weaponName` the name of the weapon to remove.",
				signature: "(string unitType, string weaponName) : void"
			},
		]
	},
	IsUnitAbilityEnabled: {
		signatures: [
			{
				description: "Returns true if the ability is enabled on a unit.\n\n- *unit* `unit` the unit to check for ability status.\n- *string* `abilityName` the name of the ability to check.",
				signature: "(unit unit, string abilityName) : bool"
			},
		]
	},
	GetUnitAbilityCooldown: {
		signatures: [
			{
				description: "Returns the remaining cooldown of a unit's ability. \n\n- *unit* `unit` the unit to check for ability cooldown.\n- *string* `abilityName` the name of the ability to check.",
				signature: "(unit unit, string abilityName) : float"
			},
		]
	},
	GetAbilityCost: {
		signatures: [
			{
				description: "Returns the cost of an ability as a table.\n\n- *string* `abilityName` the name of the ability to get the cost of.",
				signature: "(string abilityName) : AbilityCost"
			},
		]
	},
	UnitHasAbility: {
		signatures: [
			{
				description: "Returns whether a unit has an ability or not.\n\n- *unit* `unit` the unit to check for the ability.\n- *string* `abilityName` the name of the ability to check for.",
				signature: "(unit unit, string abilityName) : bool"
			},
		]
	},
	UnitTypeHasAbility: {
		signatures: [
			{
				description: "Returns true if a unit type has an ability.\n\n- *string* `unitType` the unit type to check for the ability.\n- *string* `abilityName` the name of the ability to check for.",
				signature: "(string unitType, string abilityName) : bool"
			},
		]
	},
	GetUnitAbilityCurrentCharge: {
		signatures: [
			{
				description: "Returns the number of charges a unit has left for an ability.\n\n- *unit* `unit` the unit to check for charge count.\n- *string* `abilityName` the name of the ability to check.",
				signature: "(unit unit, string abilityName) : int"
			},
		]
	},
	SetUnitAbilityCooldown: {
		signatures: [
			{
				description: "Sets the current remaining cooldown of an ability on a unit to a specified time in seconds.\n\n- *unit* `unit` the unit to set the ability's cooldown.\n- *string* `abilityName` the name of the ability to set the cooldown for.\n- *float* `seconds` the time in seconds to set the cooldown of the ability to.",
				signature: "(unit unit, string abilityName, float seconds) : void"
			},
		]
	},
	SetUnitAbilityMaxCooldown: {
		signatures: [
			{
				description: "Sets the maximum cooldown of an ability on a unit to a specified time in seconds.\n\n- *unit* `unit` the unit to set the ability's maximum cooldown.\n- *string* `abilityName` the name of the ability to set the maximum cooldown for.\n- *float* `seconds` the time in seconds to set the maximum cooldown of the ability to.",
				signature: "(unit unit, string abilityName, float seconds) : void"
			},
		]
	},
	StartMouseTracking: {
		signatures: [
			{
				description: "Start tracking mouse. Notice this is very costy especially in multiplayer mode. So only use it for short time (follow mouse laser for example)\n\n- *Int32* `player_id`",
				signature: "(int playerId) : void"
			},
		]
	},
	StopMouseTracking: {
		signatures: [
			{
				description: "Stop mouse tracking for certain player. \n\n- *Int32* `player_id`",
				signature: "(int playerId) : void"
			},
		]
	},
	CastAbilityAtUnit: {
		signatures: [
			{
				description: "Issues the order for a unit to cast an ability targeting another unit. For an instant ability, this will ignore the target parameter and simply cast the ability.\n\n- *string* `abilityName` the name of the ability to cast.\n- *unit* `caster` the unit to cast the ability.\n- *unit* `target` the unit to target with the ability.\n- *bool* `immediate` if true, the unit will attempt to cast the ability in the same frame that it's ordered, rather than queuing the command.",
				signature: "(string abilityName, unit caster, unit target, bool immediate) : void"
			},
		]
	},
	CastAbilityEffect: {
		signatures: [
			{
				description: "Immediately casts the given ability's linked effect with the context provided. Unlike [CastAbility()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Ability0#castability), the unit does not need to have the ability bound in order for the effect to fire.\n\n- *string* `abilityName` the name of the ability to cast the effect of.\n- *unit* `caster` the unit to cast the ability.\n- *unit* `target` the unit to target with the ability.",
				signature: "(string abilityName, unit caster, unit target) : void"
			},
		]
	},
	CancelAbilities: {
		signatures: [
			{
				description: "Cancels all ability orders a unit has queued.\n\n- *unit* `unit` the unit to cancel abilities for.",
				signature: "(unit unit) : void"
			},
		]
	},
	EnterTargetingMode: {
		signatures: [
			{
				description: "Enters targeting mode for a unit's ability. Only works for targeted abilities.\n\n- *unit* `unit` the unit to enter targeting mode for.\n- *string* `abilityName` the name of the ability to enter the targeting mode for.",
				signature: "(unit unit, string abilityName) : void"
			},
		]
	},
	ExitTargetingMode: {
		signatures: [
			{
				description: "Exits targeting mode for any abilities currently in targeting mode.\n\n",
				signature: "() : void"
			},
		]
	},
	AddUnitAbilitySync: {
		signatures: [
			{
				description: "Adds an ability to a unit type.\n\n- *string* `unitType` the unit type to add the ability to.\n- *string* `abilityName` the name of the ability to add.",
				signature: "(string unitType, string abilityName) : void"
			},
		]
	},
	RemoveUnitAbilitySync: {
		signatures: [
			{
				description: "Removes an ability from a unit type.\n\n- *string* `unitType` the unit type to remove the ability from.\n- *string* `abilityName` the name of the ability to remove.",
				signature: "(string unitType, string abilityName) : void"
			},
		]
	},
	SetGoldBounty: {
		signatures: [
			{
				description: "Sets the [bounty](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Unit#setgoldbounty) for a unit.\n\n- *unit* `unit` the unit to set the bounty on.\n- *float* `amount` the amount of gold the unit is worth.",
				signature: "(unit unit, float amount) : void"
			},
		]
	},
	ApplyWaypoint: {
		signatures: [
			{
				description: "Commands a unit attempt to move along the specified waypoints.\n\n- *unit* `unit` the unit to command.\n- *string* `waypointName` the waypoint to move along.\n- *float* `waypointDispersal` the pathing offset to follow. `0.5` is center, `0` is left, `1` is right.",
				signature: "(unit unit, string waypointName, float waypointDispersal) : void"
			},
			{
				description: "",
				signature: "(unit unit, WaypointOptions option) : void"
			},
		]
	},
	GetWaypointPaths: {
		signatures: [
			{
				description: "",
				signature: "(bool includeRallyDisabledLanes) : object"
			},
		]
	},
	GetWaypointPathStartPosition: {
		signatures: [
			{
				description: "",
				signature: "(string name, float dispersal) : Float2"
			},
		]
	},
	CastAbilityAtPosition: {
		signatures: [
			{
				description: "Issues the order for a unit to cast an ability targeting another unit. For an instant ability, this will ignore the target parameter and simply cast the ability.\n\n- *string* `abilityName` the name of the ability to cast.\n- *unit* `caster` the unit which will cast the ability.\n- *float* `x` the x-axis coordinate to cast the ability at.\n- *float* `z` the z-axis coordinate to cast the ability at.\n- *bool* `immediate` if true, the unit will attempt to cast the ability in the same frame that it's ordered, rather than queuing the command.",
				signature: "(string abilityName, unit caster, float x, float z, bool immediate) : void"
			},
		]
	},
	CastAbilityEffectAtPosition: {
		signatures: [
			{
				description: "Immediately casts the given ability's linked effect at a location with the context provided. Unlike [CastAbilityAtPosition()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Ability0#castabilityatposition), the unit does not need to have the ability bound in order for the effect to fire.\n\n- *string* `abilityName` the name of the ability to cast the effect of.\n- *unit* `caster` the unit to cast the ability.\n- *float* `x` the X coordinate.\n- *float* `z` the Z coordinate.",
				signature: "(string abilityName, unit caster, float x, float z) : void"
			},
		]
	},
	SetAbilityCurrentCharge: {
		signatures: [
			{
				description: "Sets the current number of charges for an ability on a unit.\n\n- *unit* `unit` the unit to set ability charges for.\n- *string* `abilityName` the name of the ability to set the charges for.\n- *int* `chargeCount` the number of charges to set the ability to.\n- *bool* `clampChargeCount` if true, the number of charges is clamped to the maximum charge count set for the ability.",
				signature: "(unit unit, string abilityName, int chargeCount, bool clampChargeCount) : void"
			},
		]
	},
	SetCameraFocusUnit: {
		signatures: [
			{
				description: "Sets a persistent camera focus on the given unit. Does not override previous focus, use [ClearCameraFocusUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunit) to clear previous focus before setting a new focus.\n\n- *unit* `unit` the unit to focus the camera on.\n- *float* `delay` controls how long the camera takes to recenter on the unit if it is manually moved. A delay of 0 will cause the camera to instantly snap back.\n- *float* `offsetX` the X-axis offset from the unit for the camera focus.\n- *float* `offsetY` the Z-axis offset from the unit for the camera focus.",
				signature: "(unit unit, float delay, float offsetX, float offsetY) : void"
			},
		]
	},
	ClearCameraFocusUnit: {
		signatures: [
			{
				description: "Removes any active camera focus.\n\n",
				signature: "() : void"
			},
		]
	},
	SetCameraFocusUnitForPlayer: {
		signatures: [
			{
				description: "Sets a persistent camera focus on the given unit for the given player. Does not override previous focus, use [ClearCameraFocusUnitForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#clearcamerafocusunitforplayer) to clear previous focus before setting a new focus.\n\n- *int* `player` the player to set camera focus for.\n- *unit* `unit` the unit to focus the camera on.\n- *float* `delay` controls how long the camera takes to recenter on the unit if it is manually moved. A delay of 0 will cause the camera to instantly snap back.\n- *float* `offsetX` the X-axis offset from the unit for the camera focus.\n- *float* `offsetY` the Z-axis offset from the unit for the camera focus.",
				signature: "(int player, unit unit, float delay, float offsetX, float offsetY) : void"
			},
		]
	},
	ClearCameraFocusUnitForPlayer: {
		signatures: [
			{
				description: "Removes any active camera focus for the given player.\n\n- *int* `player` the player to clear the camera focus for.",
				signature: "(int player) : void"
			},
		]
	},
	ShowSystemUi: {
		signatures: [
			{
				description: "Shows a specific built-in UI frame. These UI frames are shown by default.\n\n- <i>int</i> `typeId` accepted values:\n  ```\n  0 for wave indicator\n  1 for gold display\n  2 for speed up button\n  ```",
				signature: "(int typeId) : void"
			},
		]
	},
	HideSystemUi: {
		signatures: [
			{
				description: "Hides a specific built-in UI frame.\n\n- <i>int</i> `typeId` accepted values:\n  ```\n  0 for wave indicator\n  1 for gold display\n  2 for speed up button\n  ```",
				signature: "(int typeId) : void"
			},
		]
	},
	ShowAbilitiesUi: {
		signatures: [
			{
				description: "Shows the UI for the specified ability on the given unit. A specific ability can only be bound to one slot, even if multiple units have the ability. \n\n- *int* `id` the ID of the ability on the unit.\n- *unit* `unit` the unit that has the ability.",
				signature: "(int id, unit unit) : void"
			},
		]
	},
	ShowAbilitiesUiInSlot: {
		signatures: [
			{
				description: "Shows the built-in UI for the specified ability on the given unit in a specific UI slot.\n\n- *int* `id` the ID of the ability on the unit.\n- *unit* `unit` the unit that has the ability.\n- *int* `slotKey` the ability UI slot key.",
				signature: "(int id, unit unit, int slotKey) : void"
			},
		]
	},
	HideAbilitiesUi: {
		signatures: [
			{
				description: "Hides the built-in UI for the specified ability on the given unit.\n\n- *int* `id` the ID of the ability on the unit.\n- *unit* `unit` the unit that has the ability.",
				signature: "(int id, unit unit) : void"
			},
		]
	},
	ShowAbilitiesUiForPlayer: {
		signatures: [
			{
				description: "Shows the built-in UI for the specified ability on the given unit for the given player.\n\n- *int* `id` the ID of the ability on the unit.\n- *unit* `unit` the unit that has the ability.\n- *int* `player` the player to show the UI for.",
				signature: "(int id, unit unit, int player) : void"
			},
		]
	},
	HideAbilitiesUiForPlayer: {
		signatures: [
			{
				description: "Hides the built-in UI for the specified ability on the given unit for the given player.\n\n- *int* `id` the ID of the ability on the unit.\n- *unit* `unit` the unit that has the ability.\n- *int* `player` the player to hide the UI for.",
				signature: "(int id, unit unit, int player) : void"
			},
		]
	},
	ShowUnitStatusUi: {
		signatures: [
			{
				description: "Shows the built-in status UI for the given unit.\n\n- *int* `id` the status UI to show.\n  ```\n  2 - Large HP bar\n  3 - Slightly larger than default HP bar, bottom right corner \"hero unit\" UI\n  4 - Animated big hand pointer at the unit\n  5 - Top center HP bar with percent current HP\n  6 - Default speech bubble\n  7 - Nothing\n  8 - Yellow boxes/resource bar\n  9 - Yellow boxes as HP bar\n  10 - Nothing\n  11 - Top center HP bar with fractional current HP\n  ```\n- *unit* `unit` the unit to show the status UI for.",
				signature: "(int id, unit unit) : void"
			},
		]
	},
	ShowUnitStatusUiForPlayer: {
		signatures: [
			{
				description: "Shows the built-in status UI for the given unit for the given player.\n\n- *int* `id` the status UI to show.\n  ```\n  2 - Large HP bar\n  3 - Slightly larger than default HP bar, bottom right corner status UI\n  4 - Animated big hand pointer at the unit\n  5 - Top center HP bar with percent current HP\n  6 - Default speech bubble\n  7 - Nothing\n  8 - Yellow boxes/resource bar\n  9 - Yellow boxes as HP bar\n  10 - Nothing\n  11 - Top center HP bar with fractional current HP\n  ```\n- *unit* `unit` the unit to show the status UI for.\n- *int* `player` the player to show the UI for.",
				signature: "(int id, unit unit, int player) : void"
			},
		]
	},
	SetUnitHealthBarUiScale: {
		signatures: [
			{
				description: "Sets the scale of the unit health bar UI.\n\n- *float* `scale` the scale of the unit health bar. A value of `0` will hide the health bar, useful when using [ShowUnitStatusUi()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-UI0#showunitstatusui) or custom frames.",
				signature: "(float scale) : void"
			},
		]
	},
	SetGoldRewardTextScale: {
		signatures: [
			{
				description: "Sets the scale of the gold reward text, displayed when units with a [bounty](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Unit1#setgoldbounty) are killed.\n\n- *float* `scale` the scale of the gold reward text. A value of `0` will hide the gold reward text.",
				signature: "(float scale) : void"
			},
		]
	},
	ShowSpeechBubble: {
		signatures: [
			{
				description: "Displays a speech bubble for the given unit. Speech bubble will disappear if the unit dies. Will not overwrite previous speech bubbles attached to the unit.\n\n- *unit* `unit` the unit to attach the speech bubble to.\n- *int* `width` theoretically, the width of the speech bubble. Appears to instead control the offset of the bubble containing the text from the arrow.\n- *string* `content` the content of the speech bubble.\n- *string* `title` the title of the speech bubble. Commonly used to show speaker name.",
				signature: "(unit unit, int width, string content, string title) : void"
			},
			{
				description: "Displays a speech bubble for the given unit. Speech bubble will disappear if the unit dies. Will not overwrite previous speech bubbles attached to the unit.\n\n- *unit* `unit` the unit to attach the speech bubble to.\n- *int* `width` theoretically, the width of the speech bubble. Appears to instead control the offset of the bubble containing the text from the arrow.\n- *string* `content` the content of the speech bubble.\n- *string* `title` the title of the speech bubble. Commonly used to show speaker name.\n- *[TextOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#textoptions)* `options` the text options for the speech bubble. This controls the offset of the entire speech bubble.",
				signature: "(unit unit, int width, string content, string title, TextOptions options) : void"
			},
		]
	},
	ShowUnitLabel: {
		signatures: [
			{
				description: "Shows a text tag attached to a unit. Will not overwrite existing labels.\n\n- *unit* `unit` the unit show to a label for.\n- *string* `content` the text to display.",
				signature: "(unit unit, string content) : void"
			},
			{
				description: "Shows a text tag attached to a unit. Will not overwrite existing labels.\n\n- <i>unit</i> `unit` the unit show to a label for.\n- <i>string</i> `content` the text to display.\n- *[UnitLabelOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#unitlabeloptions)* `options` accepted values:\n  - <i>table</i> `offset` the offset of the label, default is `{up = 0, front = 0, right = 0}`.\n  - <i>boolean</i> `center_at_unit_origin` when true, uses the unit's origin point rather than status bar height for UI attachment. Default is true.\n  - *boolean* `center_at_unit_top` when true, uses the top of the unit rather than the bottom of the unit for UI attachment.",
				signature: "(unit unit, string content, UnitLabelOptions options) : void"
			},
		]
	},
	HideUnitLabel: {
		signatures: [
			{
				description: "Hides a text tag attached to a unit.\n\n- *unit* `unit` the unit to hide the label on.",
				signature: "(unit unit) : void"
			},
		]
	},
	ShowFloatingText: {
		signatures: [
			{
				description: "Displays floating text at the specified location. Text will immediately start to fade away.\n\n- *float* `x` the X coordinate.\n- *float* `y` the Y coordinate.\n- *float* `z` the Z coordinate.\n- *string* `content` the content of the floating text.",
				signature: "(float x, float y, float z, string content) : void"
			},
			{
				description: "Displays floating text at the specified location.\n\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the position for the floating text.\n- *string* `content` the content of the floating text.\n- *float* `stayDuration` the duration of the floating text. There is a short, fixed fade in and our duration at the start and end, respectively. If duration this is longer than the `animationDuration`, this duration will be used.\n- *int* `animationType` the animation of the floating text:\n  ```\n  0 - Text pops in\n  1 - text slowly floats upwards\n  ```\n- *float* `animationDuration` The duration of the animation. If this duration is longer than the `stayDuration`, this duration will be used.\n- *[TextOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#textoptions)* `options` the text options for floating text.",
				signature: "(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options) : void"
			},
		]
	},
	ShowFloatingTextWithOptions: {
		signatures: [
			{
				description: "Displays floating text at the specified location.\n\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the position for the floating text.\n- *string* `content` the content of the floating text.\n- *float* `stayDuration` the duration of the floating text. There is a short, fixed fade in and our duration at the start and end, respectively. If duration this is longer than the `animationDuration`, this duration will be used.\n- *int* `animationType` the animation of the floating text:\n  ```\n  0 - Text pops in\n  1 - text slowly floats upwards\n  ```\n- *float* `animationDuration` The duration of the animation. If this duration is longer than the `stayDuration`, this duration will be used.\n- *[TextOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#textoptions)* `options` the text options for floating text.",
				signature: "(Float3 pos, string content, float stayDuration, int animationType, float animationDuration, TextOptions options) : void"
			},
		]
	},
	ShowFloatingTextAtUnit: {
		signatures: [
			{
				description: "Displays floating text at the specified unit.\n\n- *unit* `unit` the unit to create the floating text at.\n- *string* `content` the content of the floating text.\n- *float* `stayDuration` the duration of the floating text. There is a short, fixed fade in and our duration at the start and end, respectively. If duration this is longer than the `animationDuration`, this duration will be used.\n- *int* `animationType` the animation of the floating text:\n  ```\n  0 - Text pops in\n  1 - text slowly floats upwards\n  ```\n- *float* `animationDuration` The duration of the animation. If this duration is longer than the `stayDuration`, this duration will be used.\n- *[UnitLabelOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#unitlabeloptions)* `options` accepted values:\n  - <i>table</i> `offset` the offset of the label, default is `{up = 0, front = 0, right = 0}`.\n  - <i>boolean</i> `center_at_unit_origin` when true, uses the unit's origin point rather than status bar height for UI attachment. Default is true.\n  - *boolean* `center_at_unit_top` when true, uses the top of the unit rather than the bottom of the unit for UI attachment.",
				signature: "(unit unit, string content, float stayDuration, int animationType, float animationDuration, UnitLabelOptions options) : void"
			},
		]
	},
	HideSpeechBubble: {
		signatures: [
			{
				description: "Hides a speech bubble attached to the given unit.\n\n- *unit* `unit` the unit to hide the speech bubble for.",
				signature: "(unit unit) : void"
			},
		]
	},
	ShowUnitStatusUiInSlot: {
		signatures: [
			{
				description: "Shows the built-in status UI for the given unit in the specified slot.\n\n- *int* `id` the status UI to show.\n  ```\n  2 - Large HP bar\n  3 - Slightly larger than default HP bar, bottom right corner \"hero unit\" UI\n  4 - Animated big hand pointer at the unit\n  5 - Top center HP bar with percent current HP\n  6 - Default speech bubble\n  7 - Nothing\n  8 - Yellow boxes/resource bar\n  9 - Yellow boxes as HP bar\n  10 - Nothing\n  11 - Top center HP bar with fractional current HP\n  ```\n- *unit* `unit` the unit to show the status UI for.\n- *int* `slotKey` the slot key to bind the status UI to.",
				signature: "(int id, unit unit, int slotKey) : void"
			},
		]
	},
	SetHeroStatusUiVisibility: {
		signatures: [
			{
				description: "Set Hero Status UI visible or not\n\n",
				signature: "(bool visible) : void"
			},
		]
	},
	HideUnitStatusUi: {
		signatures: [
			{
				description: "Hides the given built-in status UI for a given unit.\n\n- *int* `id` the status UI to hide.\n  ```\n  2 - Large HP bar\n  3 - Slightly larger than default HP bar, bottom right corner \"hero unit\" UI\n  4 - Animated big hand pointer at the unit\n  5 - Top center HP bar with percent current HP\n  6 - Default speech bubble\n  7 - Nothing\n  8 - Yellow boxes/resource bar\n  9 - Yellow boxes as HP bar\n  10 - Nothing\n  11 - Top center HP bar with fractional current HP\n  ```\n- *unit* `unit` the unit to hide the status UI for.",
				signature: "(int id, unit unit) : void"
			},
		]
	},
	HideUnitStatusUiForPlayer: {
		signatures: [
			{
				description: "Hides the given built-in status UI for a given unit, for the given player.\n\n- *int* `id` the status UI to hide.\n  ```\n  2 - Large HP bar\n  3 - Slightly larger than default HP bar, bottom right corner \"hero unit\" UI\n  4 - Animated big hand pointer at the unit\n  5 - Top center HP bar with percent current HP\n  6 - Default speech bubble\n  7 - Nothing\n  8 - Yellow boxes/resource bar\n  9 - Yellow boxes as HP bar\n  10 - Nothing\n  11 - Top center HP bar with fractional current HP\n  ```\n- *unit* `unit` the unit to hide the status UI for.\n- *int* `player` the player to hide the status UI for.",
				signature: "(int id, unit unit, int player) : void"
			},
		]
	},
	SetUpdateFrequency: {
		signatures: [
			{
				description: "Changes how frequently a simulation update is called. The default of 1 means 16 FPS. Regardless what frequency is used, each simulation update will advance game time by 0.0625 unless [SetSpeedFactor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Game0#setspeedfactor) is also used.\n\n- *float* `value` the frequency with which simulation updates are called. Supported values are [1/4, 1/2, 1, 2].",
				signature: "(float value) : void"
			},
		]
	},
	ClearUpdateFrequency: {
		signatures: [
			{
				description: "Resets update frequency to the default frequency of 1, meaning 16 FPS.\n\n",
				signature: "() : void"
			},
		]
	},
	GetUpdateFrequency: {
		signatures: [
			{
				description: "Returns the update frequency.\n\n",
				signature: "() : float"
			},
		]
	},
	SetSpeedFactor: {
		signatures: [
			{
				description: "Sets the speed factor for the simulation. The speed factor applies a multiplier to delta time in simulation updates, affecting how much time is processed in each simulation update. This will affect simulation results so it's recommended to only use it for slow motion effects with values like 1/64, 1/128, etc. Simulation update rate is now defaulted to 16 FPS with exactly 0.0625 delta time between updates.\n\n- *float* `value` the multiplier for how much time is processed on each game update.",
				signature: "(float value) : void"
			},
		]
	},
	GetSpeedFactor: {
		signatures: [
			{
				description: "Returns the speed factor.\n\n",
				signature: "() : float"
			},
		]
	},
	SetCameraFocusWithGameTime: {
		signatures: [
			{
				description: "Moves camera focus to the given coordinates.Use Game Time by default\n\n- *float* `x` the X coordinate for the camera focus point.\n- *float* `y` the Z coordinate for the camera focus point.\n- *float* `duration` the duration of the camera transition to the given point. A duration of 0 will cause the camera to instantly snap to the given point.\n- *bool* `useRealTime` if true, the duration is tracked via real time.",
				signature: "(float x, float y, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraFocusSmoothOvertimeForPlayerWithGameTime: {
		signatures: [
			{
				description: "Moves camera focus to the given coordinates for the given player with game time. Only use in multiplayer\n\n- *int* `player` the player to move the camera for.\n- *float* `x` the X coordinate for the camera focus point.\n- *float* `y` the Z coordinate for the camera focus point.\n- *float* `duration` the duration of the camera transition to the given point. A duration of 0 will cause the camera to instantly snap to the given point.\n- *bool* `useRealTime` if true, the duration is tracked via real time.",
				signature: "(int player, float x, float y, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraDistanceWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(float targetDistance, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraOrthographicSizeWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(float targetSize, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraMaxOrthographicSize: {
		signatures: [
			{
				description: "Sets the camera's max orthographic size. Note that this only works if the camera is set to orthographic mode in map settings.\n\n- *float* `targetSize` the max size of the orthographic camera.",
				signature: "(float targetSize) : void"
			},
		]
	},
	GetCameraOrthographicSize: {
		signatures: [
			{
				description: "Returns the camera's orthographic size.\n\n",
				signature: "() : float"
			},
		]
	},
	SetCameraDistanceSmoothOvertimeForPlayerWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(int player, float targetDistance, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraPitchSmoothOvertimeWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(float targetPitchDeg, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraPitchSmoothOvertimeForPlayerWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(int player, float targetPitchDeg, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraYawSmoothOvertimeWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(float targetYawDeg, float duration, bool useRealTime) : void"
			},
		]
	},
	SetCameraYawSmoothOvertimeForPlayerWithGameTime: {
		signatures: [
			{
				description: "",
				signature: "(int player, float targetYawDeg, float duration, bool useRealTime) : void"
			},
		]
	},
	GetCameraPitch: {
		signatures: [
			{
				description: "Returns the camera pitch.\n\n",
				signature: "() : float"
			},
		]
	},
	GetCameraYaw: {
		signatures: [
			{
				description: "Returns the camera yaw.\n\n",
				signature: "() : float"
			},
		]
	},
	GetCameraMaxDistance: {
		signatures: [
			{
				description: "Returns the camera's maximum zoom distance.\n\n",
				signature: "() : float"
			},
		]
	},
	GetCameraMinDistance: {
		signatures: [
			{
				description: "Returns the camera's minimum zoom distance.\n\n",
				signature: "() : float"
			},
		]
	},
	GetCameraCurrentFocalPoint: {
		signatures: [
			{
				description: "Returns the coordinates of the camera's focal point.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetCameraBoundsCenterPoint: {
		signatures: [
			{
				description: "Returns the coordinates of the camera bounds' center point.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetCameraBoundsHeight: {
		signatures: [
			{
				description: "Return the camera bounds height.\n\n",
				signature: "() : float"
			},
		]
	},
	GetCameraBoundsWidth: {
		signatures: [
			{
				description: "Returns the camera bounds width.\n\n",
				signature: "() : float"
			},
		]
	},
	GetCameraTargetPointMaxDistance: {
		signatures: [
			{
				description: "Returns the maximum distance the camera can be from the given coordinates.\n\n- *float* `x` the X-axis coordinate.\n- *float* `y` the Z-axis coordinate.",
				signature: "(float x, float y) : float"
			},
		]
	},
	BlockCameraInput: {
		signatures: [
			{
				description: "Toggles camera manipulation from player input.\n\n- *bool* `set` if true, disables camera manipulation.",
				signature: "(bool set) : void"
			},
		]
	},
	BlockCameraInputForPlayer: {
		signatures: [
			{
				description: "Toggles camera manipulation from player input for the given player.\n\n- *int* `player` the player to toggle camera manipulation for.\n- *bool* `set` if true, disables camera manipulation.",
				signature: "(int player, bool set) : void"
			},
		]
	},
	SetVictory: {
		signatures: [
			{
				description: "Ends the game in a victory.\n\n",
				signature: "() : void"
			},
		]
	},
	SetDefeat: {
		signatures: [
			{
				description: "Ends the game in a defeat.\n\n",
				signature: "() : void"
			},
		]
	},
	SetVictoryForPlayer: {
		signatures: [
			{
				description: "End the game in a victory for given player, with the given result.\n\n- *int* `player` integer corresponding to the player.\n- *string* `result` the result.",
				signature: "(int player, string result) : void"
			},
		]
	},
	SetDefeatForPlayer: {
		signatures: [
			{
				description: "End the game in a defeat for given player, with the given result.\n\n- *int* `player` integer corresponding to the player.\n- *string* `result` the result.",
				signature: "(int player, string result) : void"
			},
		]
	},
	SetCameraVisibleAreaCenter: {
		signatures: [
			{
				description: "Moves the center of the camera visible area. This will move the players' camera(s) accordingly. This does not change the size of the camera's visible area. This can also 'overwrite' the effects of [SetEnabledCameraClamp()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setenabledcameraclamp) if the new visible area covers previously blocked by camera clamping.\n\n- *float* `x` the X-axis coordinate.\n- *float* `y` the Z-axis coordinate.",
				signature: "(float x, float y) : void"
			},
		]
	},
	SetCameraVisibleAreaWidth: {
		signatures: [
			{
				description: "Sets the camera visible area's width. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaLength()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).\n\n- *float* `width` the new width for the camera visible area.",
				signature: "(float width) : void"
			},
			{
				description: "Sets the camera visible area's width. Should be accompanied by [SetCameraVisibleAreaLength()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).\n\n- *float* `width` the new width for the camera visible area.\n- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.",
				signature: "(float width, bool updateMaxDistance) : void"
			},
		]
	},
	SetCameraVisibleAreaLength: {
		signatures: [
			{
				description: "Sets the camera visible area's length. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidth).\n\n- *float* `length` the new length for the camera visible area.",
				signature: "(float length) : void"
			},
			{
				description: "Sets the camera visible area's length. Should be accompanied by [SetCameraVisibleAreaWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidth).\n\n- *float* `length` the new length for the camera visible area.\n- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.",
				signature: "(float length, bool updateMaxDistance) : void"
			},
		]
	},
	SetCameraVisibleAreaCenterForPlayer: {
		signatures: [
			{
				description: "",
				signature: "(int player, float x, float y) : void"
			},
		]
	},
	SetCameraVisibleAreaWidthForPlayer: {
		signatures: [
			{
				description: "Sets the camera visible area's width for the given player. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaLengthForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealengthforplayer).\n\n- *int* `player` the player to set the camera for.\n- *float* `width` the new width for the camera visible area.",
				signature: "(int player, float width) : void"
			},
			{
				description: "Sets the camera visible area's width for the given player. Should be accompanied by [SetCameraVisibleAreaLength()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisiblearealength).\n\n- *int* `player` the player to set the camera for.\n- *float* `width` the new width for the camera visible area.\n- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance immediately. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.",
				signature: "(int player, float width, bool updateMaxDistance) : void"
			},
		]
	},
	SetCameraVisibleAreaLengthForPlayer: {
		signatures: [
			{
				description: "Sets the camera visible area's length for the given player. Functions as if `bool updateMaxDistance` is set to true in the next function. Should be accompanied by [SetCameraVisibleAreaWidthForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidthforplayer).\n\n- *int* `player` the player to set the camera for.\n- *float* `length` the new length for the camera visible area.",
				signature: "(int player, float length) : void"
			},
			{
				description: "Sets the camera visible area's length for the given player. Should be accompanied by [SetCameraVisibleAreaWidthForPlayer()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Camera0#setcameravisibleareawidthforplayer).\n\n- *int* `player` the player to set the camera for.\n- *float* `length` the new length for the camera visible area.\n- *bool* `updateMaxDistance` if true, updates and sets the camera's max distance. Will instantly snap to the new max distance if true, otherwise the camera will attempt to zoom in to the new distance slowly. The most recent update will override any pervious updates.",
				signature: "(int player, float length, bool updateMaxDistance) : void"
			},
		]
	},
	ShowMessageWithButtonText: {
		signatures: [
			{
				description: "Displays a pop-up message with a button. Displays up to 3 images.\n\n- *string* `title` the title of the message pop-up.\n- *string* `content` the text of the message.\n- *string* `button` the text on the button.\n- *string* `image1` the name or link to the first image.\n- *string* `image2` the name or link to the second image.\n- *string* `image3` the name or link to the third image.",
				signature: "(string title, string content, string button, string image1, string image2, string image3) : void"
			},
		]
	},
	HideJoystick: {
		signatures: [
			{
				description: "Hides the given joystick.\n\n- *int* `joystickId` the ID of the joystick to hide.",
				signature: "(int joystickId) : void"
			},
		]
	},
	ShowJoystick: {
		signatures: [
			{
				description: "Shows the given joystick.\n\n- *int* `joystickId` the ID of the joystick to show. Use [TriggerAddJoystickEvent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickevent) or [TriggerAddJoystickEventWithJoystickOptions()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickeventwithjoystickoptions) to create a joystick.",
				signature: "(int joystickId) : void"
			},
		]
	},
	HideJoystickButton: {
		signatures: [
			{
				description: "Hides the given joystick button.\n\n- *int* `joystickButtonId` the ID of the joystick button to hide.",
				signature: "(int joystickButtonId) : void"
			},
		]
	},
	ShowJoystickButton: {
		signatures: [
			{
				description: "Shows the given joystick button. Use [TriggerAddJoystickButtonEvent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input0#triggeraddjoystickbuttonevent) to create the joystick button.\n\n- *int* `joystickButtonId` the ID of the joystick button to show.",
				signature: "(int joystickButtonId) : void"
			},
		]
	},
	SetBackButton: {
		signatures: [
			{
				description: "This event triggers when the back button on mobile devices is used.\n\n- *object* `trigger` the trigger to run when this event occurs.",
				signature: "(TypedCallback callback) : void"
			},
		]
	},
	ShowBigHeadMessage: {
		signatures: [
			{
				description: "Displays a \"big head\" message. You can view a list of accepted images [here](https://gist.github.com/coffee8479/063ddb5fbd710969f58499aabf295974).\n\n- *string* `title` the title of the big head message.\n- *string* `message` the text of the big head message.\n- *string* `image` the big head image. Note that specific big head images must be used.",
				signature: "(string title, string message, string image) : void"
			},
			{
				description: "Displays a \"big head\" message with additional options. Will not overwrite an existing big head message. You can view a list of accepted images [here](https://gist.github.com/coffee8479/063ddb5fbd710969f58499aabf295974).\n\n- *string* `title` the title of the big head message.\n- *string* `message` the text of the big head message.\n- *string* `image` the big head image. Note that specific big head images must be used.\n- *[BigHeadMessageOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#bigheadmessageoptions)* `options` the additional options for a big head message.",
				signature: "(string title, string message, string image, BigHeadMessageOptions options) : void"
			},
		]
	},
	HideBigHeadMessage: {
		signatures: [
			{
				description: "Hides any big head messages.\n\n",
				signature: "() : void"
			},
		]
	},
	ShowObjectiveText: {
		signatures: [
			{
				description: "Show objective text.\n\n- *string* `text` the text of the objective.",
				signature: "(string text) : void"
			},
		]
	},
	HideObjective: {
		signatures: [
			{
				description: "Hides any active objectives.\n\n",
				signature: "() : void"
			},
		]
	},
	FollowUnit: {
		signatures: [
			{
				description: "Commands a unit to follow another unit.\n\n- *unit* `unit` the unit to command.\n- *unit* `targetUnit` the unit to follow.\n- *float* `offsetX` \n- *float* `offsetY` \n- *float* `distanceMax` if the distance between the units becomes larger than this, the follower unit will move towards the target unit.",
				signature: "(unit unit, unit targetUnit, float offsetX, float offsetY, float distanceMax) : void"
			},
		]
	},
	ClearFollowUnit: {
		signatures: [
			{
				description: "Clears the order for a unit to follow another unit.\n\n- *unit* `unit` the unit to command.",
				signature: "(unit unit) : void"
			},
		]
	},
	SelectUnitSync: {
		signatures: [
			{
				description: "Selects a unit for the player.\n\n- *unit* `unit` the unit to select.",
				signature: "(unit unit) : void"
			},
		]
	},
	DeselectUnitSync: {
		signatures: [
			{
				description: "Deselects a unit.\n\n- *unit* `unit` the unit to deselect.",
				signature: "(unit unit) : void"
			},
		]
	},
	FindUnit: {
		signatures: [
			{
				description: "Attempts to return an existing unit from its name. \n\n- *string* `name` the name of the unit type to find.",
				signature: "(string name) : unit"
			},
		]
	},
	FindUnitsByPlayerId: {
		signatures: [
			{
				description: "Returns a list of all units owned by a player.\n\n- *int* `playerId` the player id to search for units by.",
				signature: "(int playerId) : object"
			},
		]
	},
	FindUnitsByTeamId: {
		signatures: [
			{
				description: "Returns a list of all units that belong to the specified team.\n\n- *int* `teamId` the team id to search for units by.",
				signature: "(int teamId) : object"
			},
		]
	},
	FindUnits: {
		signatures: [
			{
				description: "Returns a list of all units with the specified unit name.\n\n- *string* `name` the name of the unit type to find.",
				signature: "(string name) : object"
			},
		]
	},
	FindUnitAtPosition: {
		signatures: [
			{
				description: "Returns the unit with the given name closest to the given coordinates.\n\n- *string* `name` the name of the unit type to find.\n- *float* `x` the x-coordinate of the point to search for the unit at.\n- *float* `z` the y-coordinate of the point to search for the unit at.",
				signature: "(string name, float x, float z) : unit"
			},
		]
	},
	ShowPositionHelper: {
		signatures: [
			{
				description: "Shows the position helper hand at the specified coordinates. This will replace previous position helpers.\n\n- *float* `x` the X coordinate.\n- *float* `z` the Z coordinate.",
				signature: "(float x, float z) : void"
			},
		]
	},
	HidePositionHelper: {
		signatures: [
			{
				description: "Hides the position helper.\n\n",
				signature: "() : void"
			},
		]
	},
	ApplyBehaviorToSelf: {
		signatures: [
			{
				description: "Applies a behavior to a unit.\n\n- *unit* `unit` the unit to apply the behavior to.\n- *string* `behaviorName` the name of the behavior to apply.\n- *count* `count` the number of stacks of the chosen behavior to apply.",
				signature: "(unit unit, string behaviorName, int count) : void"
			},
		]
	},
	ApplyBehaviorToUnit: {
		signatures: [
			{
				description: "Applies a behavior to a unit with source and caster references\n\n- *unit* `caster` the unit that the behavior is considered to be the caster and owner of the applied behavior.\n- *unit* `source` the unit that the behavior is considered to have originated from.\n- *unit* `target` the unit to apply the behavior to.\n- *string* `behaviorName` the name of the behavior to apply.\n- *count* `count` the number of stacks of the chosen behavior to apply.",
				signature: "(unit caster, unit source, unit target, string behaviorName, int count) : void"
			},
		]
	},
	RemoveBehavior: {
		signatures: [
			{
				description: "Removes a behavior from a unit.\n\n- *unit* `unit` the unit to remove the behavior from.\n- *string* `behaviorName` the name of the behavior to remove.\n- *count* `count` the number of stacks of the chosen behavior to remove.",
				signature: "(unit unit, string behaviorName, int count) : void"
			},
		]
	},
	SetBehaviorDuration: {
		signatures: [
			{
				description: "Sets the duration of a behavior currently on a unit.\n\n- *unit* `unit` the unit with the behavior on it.\n- *string* `behaviorName` the name of the behavior to set the duration for.\n- *float* `duration` the duration to set the behavior to.\n- *bool* `extendDuration` if true, the duration of the behavior is extended by the duration instead of set.",
				signature: "(unit unit, string behaviorName, float duration, bool extendDuration) : void"
			},
		]
	},
	IsUnitSelected: {
		signatures: [
			{
				description: "Returns true if the unit is selected.\n\n- *unit* `unit` the unit to check.",
				signature: "(unit unit) : bool"
			},
		]
	},
	IsPointOnNavMesh: {
		signatures: [
			{
				description: "Returns true if the given coordinates are on the nav mesh.\n\n- *float* `x` the x coordinate.\n- *float* `z` the z coordinate.",
				signature: "(float x, float z) : bool"
			},
		]
	},
	GetClosestPointOnNavMesh: {
		signatures: [
			{
				description: "Returns the closest coordinates on the nav mesh to the given coordinates.\n\n- *float* `x` the x coordinate.\n- *float* `z` the z coordinate.",
				signature: "(float x, float z) : Float2"
			},
		]
	},
	AddNavmeshCut: {
		signatures: [
			{
				description: "Add a navmesh cut according to prop's tag, the navmesh cut will share the same position, rotation. and shape of this prop.\n\n- *string* `prop_tag` the prop's tag.",
				signature: "(string prop_tag) : void"
			},
		]
	},
	SetPropVisibility: {
		signatures: [
			{
				description: "Set the visibility of prop according to prop tag.\n\n- *string* `prop_tag` the prop's tag.\n- *bool* `visibility` if true, make the prop visible.",
				signature: "(string prop_tag, bool visibility) : void"
			},
		]
	},
	EnableNavmeshCut: {
		signatures: [
			{
				description: "Enable/disable a navmesh cut according to prop tag.\n\n- *string* `prop_tag` the prop's tag.\n- *bool* `enable` if true, enable the navmesh cut.",
				signature: "(string prop_tag, bool enable) : void"
			},
		]
	},
	ShowScreenMask: {
		signatures: [
			{
				description: "Shows a screen mask (overlay tint). This will block interaction with everything. This will also overwrite previous screen masks.\n\n- *float* `alpha` the alpha of the screen mask.\n- *[ScreenBackgroundOptions](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#screenbackgroundoptions)* the additional options for the screen mask.",
				signature: "(float alpha, ScreenBackgroundOptions options) : void"
			},
		]
	},
	HideScreenMask: {
		signatures: [
			{
				description: "Hides any active screen mask.\n\n",
				signature: "() : void"
			},
		]
	},
	IsMusicEnabled: {
		signatures: [
			{
				description: "Returns if the music is enabled or not.\n\n",
				signature: "() : bool"
			},
		]
	},
	IsSoundEnabled: {
		signatures: [
			{
				description: "Returns if the sound is enabled.\n\n",
				signature: "() : bool"
			},
		]
	},
	PlayMusic: {
		signatures: [
			{
				description: "Plays the specified song on repeat. This will replace the default music played. Music must be declared in [Music Settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Setting#music-settings).\n\n- <i>string</i> `name` the name of the music asset to play. Accepted music names:\n\n  ```\n  Battle1\n  Battle2\n  Battle3\n  Hometown1\n  Boss1\n  ```\n - <i>bool</i> `smoothTransition` if we want a smooth transition from current music to this one",
				signature: "(string name, bool smoothTransition) : void"
			},
		]
	},
	SetMusicVolume: {
		signatures: [
			{
				description: "Sets the music volume.\n\n- *float* `volume` the new music volume.",
				signature: "(float volume) : void"
			},
		]
	},
	PauseMusic: {
		signatures: [
			{
				description: "Pauses the music currently playing. Cannot be used on the game's first frame as the music hasn't initialized yet.\n\n",
				signature: "() : void"
			},
		]
	},
	ResumeMusic: {
		signatures: [
			{
				description: "Resumes paused music. If music is currently not paused, restarts the music currently playing.\n\n",
				signature: "() : void"
			},
		]
	},
	PlaySound: {
		signatures: [
			{
				description: "Plays the given sound at the given volume. A given volume of 0 will playback at the default volume. While volume doesn't have an explicit maximum value, it's recommended to keep this under 5.\n\n- *string* `nameOrPath` the name of the sound or path to the sound.\n- *float* `volume` the playback volume for the sound. ",
				signature: "(string nameOrPath, float volume) : void"
			},
		]
	},
	PlaySoundForPlayer: {
		signatures: [
			{
				description: "Play sound for a specific player. Only useful in multiplayer.\n\n",
				signature: "(string nameOrPath, int playerId, float volume) : void"
			},
		]
	},
	GetTranslationText: {
		signatures: [
			{
				description: "Returns a localized string from localization data using the specified key. Additional parameters can be used for replacement text.\n\nYou can change what language is used in the editor in [Play Settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings).\n\n  - <i>string</i> `key` the localization key to use.\n  - <i>Dictionary</i> `parameters` (optional) a table of replacement text keys.",
				signature: "(string key, Dictionary<string, object> parameters) : string"
			},
		]
	},
	BlockGameWorld: {
		signatures: [
			{
				description: "Blocks the player from interacting with the game world. Removes any active whitelist(s). An exception to this is joystick input.\n\n",
				signature: "() : void"
			},
		]
	},
	WhitelistUnit: {
		signatures: [
			{
				description: "Whitelists a unit for player selection while normal input is blocked with `DCEI.BlockGameWorld()`. In isolation, this will allow a player to select a unit but not issue movement or other commands to it.\n\n- *unit* `u` the unit to whitelist.",
				signature: "(unit u) : void"
			},
		]
	},
	WhitelistPosition: {
		signatures: [
			{
				description: "Whitelists a map position for player interaction while normal input is blocked with `DCEI.BlockGameWorld()`.\n\n- *float* `x` the X coordinate.\n- *float* `z` the Z coordinate.\n- *float* `radius` the radius of the area whitelisted for player interaction.",
				signature: "(float x, float z, float radius) : void"
			},
		]
	},
	WhitelistUi: {
		signatures: [
			{
				description: "Whitelists the given UI element while normal input is blocked with `DCEI.BlockGameWorld()`\n\n- *Transform* `ui` the UI element to whitelist.",
				signature: "(Transform ui) : void"
			},
		]
	},
	UnblockGameWorld: {
		signatures: [
			{
				description: "Unblocks the game world, allowing user interaction again.\n\n",
				signature: "() : void"
			},
		]
	},
	CreateRandomGenerator: {
		signatures: [
			{
				description: "Returns a new random generator given a seed.\n\n- *int* `seed` the new random seed.",
				signature: "(int seed) : object"
			},
		]
	},
	NextRandomInteger: {
		signatures: [
			{
				description: "Returns the next random integer between 1 and the given `max` value, given a random generator.\n\n- *object* `generator` a random generator created by [NewRandomGenerator()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Math0#newrandomgenerator).\n- *int* `max` the bounds on the value that can be generated. This number can be negative.",
				signature: "(object generator, int max) : int"
			},
		]
	},
	ShowSlowMotionEffect: {
		signatures: [
			{
				description: "Shows the slow motion effect on the screen.\n\n",
				signature: "() : void"
			},
		]
	},
	HideSlowMotionEffect: {
		signatures: [
			{
				description: "Hides the slow motion effect on the screen.\n\n",
				signature: "() : void"
			},
		]
	},
	CompileActorAction: {
		signatures: [
			{
				description: "Compiles the given action for an actor and returns a corresponding integer ID.\n\n- *string* `action` the action to compile, as a JSON string.",
				signature: "(string action) : int"
			},
		]
	},
	SendActorAction: {
		signatures: [
			{
				description: "Sends the compiled actor action to the given actor on the given unit.\n\n- *unit* `unit` the unit to send the actor action to.\n- *int* `compiledActorActionId` the actor action ID generated by [CompileActorAction()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Actor0#compileactoraction)\n- *string* `targetActorName` (optional) the actor to execute the compiled actor action. Must belong to the unit's actor scope. If no target actor is given, the unit's actor will be used instead.",
				signature: "(unit unit, int compiledActorActionId, string targetActorName) : void"
			},
		]
	},
	EnableRoute: {
		signatures: [
			{
				description: "Enable/disable a waypoints route according to route name.\n\n- *string* `routeName` the name of the route.\n- *bool* `enable` if true, enabel the route.",
				signature: "(string routeName, bool enable) : void"
			},
		]
	},
	GetMapSize: {
		signatures: [
			{
				description: "Returns the X and Z dimensions of the map.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetMapCenterPoint: {
		signatures: [
			{
				description: "Returns the X and Z coordinates of the center of the map.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetTerrainTypeAtPoint: {
		signatures: [
			{
				description: "Returns the terrain type at the given point. Returns 0-4 depending on the texture painted at the point, with 0 being the default texture. Ignores terrain features such as cliffs, borders, and water - this returns the texture that would otherwise be painted on the tile.\n\n- *float* `x` the X coordinate of the point.\n- *float* `z` the Z coordinate of the point.",
				signature: "(float x, float z) : int"
			},
		]
	},
	GetTerrainHeightAtPoint: {
		signatures: [
			{
				description: "Returns the terrain height at the given point. Values can range from 5 to -5. Default terrain height is 0, border height defaults to -1. Ignores water height.\n\n- *float* `x` the X coordinate of the point.\n- *float* `z` the Z coordinate of the point.",
				signature: "(float x, float z) : float"
			},
		]
	},
	ChangePropLayerDisplay: {
		signatures: [
			{
				description: "Enables or disables the display of a prop player.\n\n- *string* `layerName` the name of the layer.\n- *bool* `display` if true, display the prop layer, otherwise hide the prop layer.",
				signature: "(string layerName, bool display) : void"
			},
		]
	},
	LoadPropLayer: {
		signatures: [
			{
				description: "Loads the prop layer into memory. If prop layer has already been loaded, does nothing. Layers may need to be unloaded via [DCEI.UnloadPropLayer(string layerName)](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Terrain0#unloadproplayer) first.\n\n- *string* `layerName` the name of the layer.\n- *bool* `InitialDisplay` if true, display the prop layer when the game first loads.",
				signature: "(string layerName, bool initialDisplay) : void"
			},
		]
	},
	UnloadPropLayer: {
		signatures: [
			{
				description: "Unloads the given prop layer from memory, preventing it from being displayed. Prop layers unloaded can be reloaded via [DCEI.LoadPropLayer(string layerName, bool initialDisplay)](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Terrain0#loadproplayer).\n\n- *string* `layerName` the name of the layer.",
				signature: "(string layerName) : void"
			},
		]
	},
	GetPropLayerLoadStatus: {
		signatures: [
			{
				description: "Returns true if given prop layer is loaded.\n\n- *string* `layerName` the name of the layer.",
				signature: "(string layerName) : bool"
			},
		]
	},
	GetTerrainChunkPosition: {
		signatures: [
			{
				description: "Returns the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk.\n\n- *string* `chunkName` the name of the terrain chunk.",
				signature: "(string chunkName) : Float3"
			},
		]
	},
	SetTerrainChunkPosition: {
		signatures: [
			{
				description: "Sets the [position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2) of a terrain chunk. Returns true if the terrain chunk position was set successfully. \n\n- *string* `chunkName` the name of the terrain chunk.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk.",
				signature: "(string chunkName, Float3 pos) : bool"
			},
		]
	},
	SetTerrainChunkPositionWithInterpolation: {
		signatures: [
			{
				description: "Sets the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk while animating it to that position. Returns true if the position was set successfully.\n\n- *string* `chunkName` the name of the terrain chunk.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk.\n- *float* `duration` the time taken for the terrain chunk to reach its destination.",
				signature: "(string chunkName, Float3 pos, float duration) : bool"
			},
		]
	},
	InstantiateTerrainChunk: {
		signatures: [
			{
				description: "Instantiates a terrain chunk at the given location and returns the instanceId of the terrain chunk instance. Returns 0 on failure.\n\n- *string* `chunkName` the name of the terrain chunk to create an instance of.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the coordinates for the center of the terrain chunk instance.",
				signature: "(string chunkName, Float3 pos) : int"
			},
		]
	},
	DestroyTerrainChunkInstance: {
		signatures: [
			{
				description: "Destroys a terrain chunk instance.\n\n- *int* `instanceId` the instanceId assigned to the terrain chunk instance.",
				signature: "(int instanceId) : void"
			},
		]
	},
	GetTerrainChunkInstancePosition: {
		signatures: [
			{
				description: "Returns the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk instance.\n\n- *int* `instanceId` the instanceId assigned to the terrain chunk instance.",
				signature: "(int instanceId) : Float3"
			},
		]
	},
	SetTerrainChunkInstancePosition: {
		signatures: [
			{
				description: "Sets the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk instance. Returns true if the position was set successfully.\n\n- *int* `instanceId` the instanceId assigned to the terrain chunk instance.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk instance.",
				signature: "(int instanceId, Float3 pos) : bool"
			},
		]
	},
	SetTerrainChunkInstancePositionWithInterpolation: {
		signatures: [
			{
				description: "Sets the [3D position](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a terrain chunk instance while animating it to that position. Returns true if the position was set successfully.\n\n- *int* `instanceId` the instanceId assigned to the terrain chunk instance.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `pos` the new coordinates for the center of the terrain chunk instance.\n- *float* `duration` the time taken for the terrain chunk instance to reach its destination.",
				signature: "(int instanceId, Float3 pos, float duration) : bool"
			},
		]
	},
	GetWeather: {
		signatures: [
			{
				description: "Returns an integer corresponding to the weather. Does not detect the heatwave option.\n0 - None\n1 - Rain\n2 - Snow\n\n",
				signature: "() : int"
			},
		]
	},
	SetWeather: {
		signatures: [
			{
				description: "Sets a weather status over the given duration. Use 0 for an instant transition. Cannot set the heatwave option.\n0 - None\n1 - Rain\n2 - Snow\n\n- *int* `weatherStatus` the integer corresponding to a weather status.\n- *float* `duration` the transition duration.",
				signature: "(int weatherStatus, float duration) : void"
			},
		]
	},
	GetTimeOfTheDay: {
		signatures: [
			{
				description: "Returns an integer corresponding to the time of the day.\n0 - Noon\n1 - Night\n2 - Void\n\n",
				signature: "() : int"
			},
		]
	},
	SetTimeOfTheDay: {
		signatures: [
			{
				description: "Sets a time of the day over the given duration. Use 0 for an instant transition.\n0 - Noon\n1 - Night\n2 - Void\n\n- *int* `timeOfTheDay` the integer corresponding to a timeOfTheDay.\n- *float* `duration` the transition duration.",
				signature: "(int timeOfTheDay, float duration) : void"
			},
		]
	},
	GetCurrentLightColorRGB: {
		signatures: [
			{
				description: "Get the current light's RGB value\n\n",
				signature: "() : ColorRGB"
			},
		]
	},
	SetOverrideLightColorRGB: {
		signatures: [
			{
				description: "Set light color RGB value for a period of time\n\n",
				signature: "(ColorRGB color, float duration) : void"
			},
		]
	},
	SetSkyboxColorRGB: {
		signatures: [
			{
				description: "Set skybox RGB color value for a period of time.\n\n",
				signature: "(ColorRGB color, float duration) : void"
			},
		]
	},
	ResetSkyboxColor: {
		signatures: [
			{
				description: "Resets the skybox color to the default over the given duration. Use 0 for an instant transition.\n\n- *float* `duration` the transition duration.",
				signature: "(float duration) : void"
			},
		]
	},
	SetCustomLightColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(string name, ColorRGB color, float duration) : void"
			},
		]
	},
	SetCustomLightIntensity: {
		signatures: [
			{
				description: "",
				signature: "(string name, float intensity, float duration) : void"
			},
		]
	},
	SetCustomLightPosition: {
		signatures: [
			{
				description: "",
				signature: "(string name, Float3 position, float duration) : void"
			},
		]
	},
	GetCustomLightColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(string name) : ColorRGB"
			},
		]
	},
	AddLineColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Float3 startPos, Float3 endPos, float width, ColorRGBA color, bool rectCap) : int"
			},
		]
	},
	AddLineWithSpriteColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Float3 startPos, Float3 endPos, float width, ColorRGBA color, string spriteName, float tex_multiplier) : int"
			},
		]
	},
	RemoveLine: {
		signatures: [
			{
				description: "Removes a line.\n\n- *int* `lineId` the ID of the line to remove.",
				signature: "(int lineId) : void"
			},
		]
	},
	MoveLineWithInterpolation: {
		signatures: [
			{
				description: "Moves a line's start and end points (and thus the line itself) to new locations over the given duration.\n\n- *int* `lineId` the ID of the line to move.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `startPos` the new starting coordinates for the line.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `endPos` the new ending coordinates for the line.\n- *float* `duration` the duration of the line's movement.",
				signature: "(int lineId, Float3 startPos, Float3 endPos, float duration) : void"
			},
		]
	},
	RemoveAllLines: {
		signatures: [
			{
				description: "Removes all lines.\n\n",
				signature: "() : void"
			},
		]
	},
	ChangeLineColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(int lineId, ColorRGBA color) : void"
			},
		]
	},
	ChangeLineDisplay: {
		signatures: [
			{
				description: "Toggles the display of a line.\n\n- *int* `lineId` the ID of the line.\n- *bool* `display` if true, displays the line.",
				signature: "(int lineId, bool display) : void"
			},
		]
	},
	AddGridColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, bool rectCap) : int"
			},
		]
	},
	AddGridWithSpriteColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Float3 center, float width, float height, int xCount, int zCount, float lineWidth, ColorRGBA color, string spriteName, float tex_multiplier) : int"
			},
		]
	},
	RemoveGrid: {
		signatures: [
			{
				description: "Removes a grid.\n\n- *int* `gridId` the ID of the grid to remove.",
				signature: "(int gridId) : void"
			},
		]
	},
	SetBlurredScreenCaptureAsBackground: {
		signatures: [
			{
				description: "Toggles a blurred version of your terrain in the background. Note that this background renders underneath the terrain, so you may need to move your game camera to see it.\n\n- *bool* `set` if true, enables the blurred background.\n- *float* `duration` the transition duration.",
				signature: "(bool set, float duration) : void"
			},
		]
	},
	GetUiRootFrame: {
		signatures: [
			{
				description: "Returns the root UI frame.\n\n",
				signature: "() : Transform"
			},
		]
	},
	GetUiCanvasSize: {
		signatures: [
			{
				description: "Returns the UI canvas size.\n\n- *bool* `ignoreSafeArea` if true, ignores any safe areas.",
				signature: "(bool ignoreSafeArea) : Float2"
			},
		]
	},
	SetUiSizeMultiplier: {
		signatures: [
			{
				description: "Applies a multiplier to all size parameters of all custom UI frames. This was added to help migrate legacy maps to portrait mode, due to the canvas scaling change.\n\n- <i>float</i> `multiplier` the global multiplier to apply to all custom UI.",
				signature: "(float multiplier) : float"
			},
		]
	},
	GetUiRootFrameForPlayer: {
		signatures: [
			{
				description: "Returns the root UI frame for the given player.\n\n- *int* `player` the player to return the root UI frame for.",
				signature: "(int player) : Transform"
			},
		]
	},
	DestroyFrame: {
		signatures: [
			{
				description: "Destroys the given UI frame and all its children.\n\n- *Transform* `ui` the UI frame to destroy.",
				signature: "(Transform ui) : void"
			},
		]
	},
	FrameExists: {
		signatures: [
			{
				description: "Returns true if the given UI exists.\n\n- *Transform* `ui` the UI frame to check.",
				signature: "(Transform ui) : bool"
			},
		]
	},
	GetParentFrame: {
		signatures: [
			{
				description: "Returns the parent frame of the given UI frame.\n\n- *Transform* `item` the UI frame to return the parent frame of.",
				signature: "(Transform item) : Transform"
			},
		]
	},
	CreateFrame: {
		signatures: [
			{
				description: "Creates and returns a new frame as a child of the given a parent frame. This frame has a default height/width of 0 and expands to fit any children.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	GetFrameWidth: {
		signatures: [
			{
				description: "Returns the width of a UI frame. Note that UI frame size changes are applied at the end of a game update, so you'd need to wait a frame after changing the size of a UI frame to get the new dimensions.\n\n- *Transform* `ui` the UI frame.",
				signature: "(Transform ui) : float"
			},
		]
	},
	GetFrameHeight: {
		signatures: [
			{
				description: "Returns the height of a UI frame. Note that UI frame size changes are applied at the end of a game update, so you'd need to wait a frame after changing the size of a UI frame to get the new dimensions.\n\n- *Transform* `ui` the UI frame.",
				signature: "(Transform ui) : float"
			},
		]
	},
	SetFrameUseImageSizeRatio: {
		signatures: [
			{
				description: "Makes the given UI frame set its sized based on the texture used for it's background image. This ratio determines the rendering size of the frame, where `1` will use the original dimensions of the texture. Once set, setting either height or width (but not both) will adjust the other dimension proportionally to match the size ratio.\n\n- *Transform* `ui` the UI frame.\n- *float* `ratio` the image size ratio.",
				signature: "(Transform ui, float ratio) : void"
			},
		]
	},
	SetFrameAlpha: {
		signatures: [
			{
				description: "Sets the transparency for the given UI frame and all of its children. This option with have a compounding effect with an alpha value set by [SetBackgroundImageColor()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2). Child frames cannot be made less transparent than their parent with this function.\n\n- *Transform* `ui` the UI frame.\n- *float* `alpha` the frame transparency, from 0 to 1, where 0 is transparent and 1 is opaque.",
				signature: "(Transform ui, float alpha) : void"
			},
		]
	},
	CreateMaskFrame: {
		signatures: [
			{
				description: "Creates a mask. Masks can be used to 'crop' child frames to the masks size/shape. If given a background image, the opaque white pixels will be used to determine the shape of the effect. By default, this frame type attempts to fill its parent size unless given explicit dimensions.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateStencilMaskFrame: {
		signatures: [
			{
				description: "Creates a stencil mask. Stencil masks can be used to 'cut holes' in a parent mask frame. Similar to a mask frame, if given a background image, the white/opaque values will be used to determine the shape of the effect. A stencil mask will also cut through any of its sibling frames. By default, this frame type attempts to fill its parent size unless given explicit dimensions.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateHighlightFrame: {
		signatures: [
			{
				description: "Creates a highlight frame. If the highlight is given a background image, it will animate a highlight effect across the texture; otherwise the highlight will display a simple animation around its border. This frame type has a default size of 0 and expands to fit any children.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateCameraFrame: {
		signatures: [
			{
				description: "Creates a new camera frame. Camera frames can be used to project views of the game world onto a UI frame. This can be used to make animated portraits using in-game models, among other uses. Requires the use of helper functions to set default values.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateVStackFrame: {
		signatures: [
			{
				description: "Creates a new vertical stack. This frame will arrange child frames vertically within it. By default, child frames are stacked from top to bottom. This frame type has a default size of 0 and expands to fit any children.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateHStackFrame: {
		signatures: [
			{
				description: "Creates a new horizontal stack. This frame will arrange child frames horizontally within it. By default, child frames are stacked from left to right. This frame type has a default size of 0 and expands to fit any children. If this frame is assigned a set size, oversized child frames will overflow.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateGridFrame: {
		signatures: [
			{
				description: "Creates a new grid. This frame will arrange child frames in a grid by determining the number of rows/columns automatically from the cellWidth and cellHeight properties. This should be followed by [SetGridCellHeight()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setgridcellheight) and [SetGridCellWidth()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#setgridcellwidth) to set the aforementioned properties, as it does not have default values for either.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	SetGridFrameLeftAlignment: {
		signatures: [
			{
				description: "Sets left alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetGridFrameRightAlignment: {
		signatures: [
			{
				description: "Sets right alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetGridFrameHorizontalCenterAlignment: {
		signatures: [
			{
				description: "Sets horizontal center alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetGridFrameTopAlignment: {
		signatures: [
			{
				description: "Sets top alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetGridFrameBottomAlignment: {
		signatures: [
			{
				description: "Sets bottom alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetGridFrameVerticalCenterAlignment: {
		signatures: [
			{
				description: "Sets vertical center alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	CreateHScrollFrame: {
		signatures: [
			{
				description: "Creates a new horizontal scrolling frame. This frame functions similarly to a [HStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhstack), in that it will arrange its child frames horizontally, however this frame also supports horizontal scrolling if the contents would be larger than the size of the scroll frame. Do not place content inside this frame directly, instead use [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent) to fetch the content frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateVScrollFrame: {
		signatures: [
			{
				description: "Creates a new vertically scrolling frame. This frame functions similarly to a [VStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack), in that it will arrange its child frames vertically, however this frame also supports vertical scrolling if the contents would be larger than the size of the scroll frame. Do not place content inside this frame directly, instead use [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent) to fetch the content frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateScrollFrame: {
		signatures: [
			{
				description: "Creates a horizontally and vertically scrolling frame. Useful for making scrollable maps. Do not place content inside this frame directly, instead use [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent)] to fetch the content frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.\n\n- *Transform* `parent` the parent frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	GetFrameIndexInParent: {
		signatures: [
			{
				description: "Returns the given UI frame's child index in its parent UI frame. This can be useful for getting an item's position from within a stack.\n\n- *Transform* `item` the UI frame to return the child index of.",
				signature: "(Transform item) : int"
			},
		]
	},
	SetFrameIndexInParent: {
		signatures: [
			{
				description: "Sets the given UI frame's child index in its parent UI frame. If the new index already has a UI frame assigned to it, the frame will be inserted at the new position and its siblings indices will update to match the new order. Indices must be contiguous, trying to set a child's index to a non-contiguous index will just set it to the last contiguous index. The frame index is by default the order in which the child frames were created within the parent.\n\n- *Transform* `item` the UI frame to set the child index of.\n- *int* `index` the new child index.",
				signature: "(Transform item, int index) : void"
			},
		]
	},
	GetChildrenFrameCount: {
		signatures: [
			{
				description: "Returns the number of child frames.\n\n- *Transform* `parent` the UI frame to get the child frame count for. This can be called on the main scroll frame to get the number of child frames attached to its content frame.",
				signature: "(Transform parent) : int"
			},
		]
	},
	CreateButtonFrame: {
		signatures: [
			{
				description: "Creates a new button frame. By default, new buttons use a [padding](#setpadding) of 12 and `btn_green` as their [background image](#setbackgroundimage). This frame type has a default size of 0 and expands to fit any children.\n\n- *Transform* `parent` the parent UI frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateTextFrame: {
		signatures: [
			{
				description: "Creates a new text frame. This frame type has a default size of 0 and expand to fit any children.\n\n- *Transform* `parent` the parent UI frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateUserInputTextFrame: {
		signatures: [
			{
				description: "Creates a new text frame that handles user inputted text with support for local keyboard data. This should be used to display any text that results from user input, such as a user-created username. This frame type has a default size of 0 and expand to fit any children.\n\n- *Transform* `parent` the parent UI frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateInputFrame: {
		signatures: [
			{
				description: "Creates an input UI frame. By default, this frame type attempts to fill its parent size unless given explicit dimensions.\n\n- *Transform* `parent` the parent UI frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	CreateFrameFromXml: {
		signatures: [
			{
				description: "Creates new UI frame given an XML UI element name. XML UI elements are created in the Data Window in the \"UI\" tab.\n\n- *Transform* `parent` the parent UI frame.\n- *string* `name` the name of the XML UI element to create the UI from.",
				signature: "(Transform parent, string name) : Transform"
			},
		]
	},
	UpdateFrame: {
		signatures: [
			{
				description: "Used to help safely update inactive UI frames. Creating new UI frames should only be done when the parent frame (and all of its ancestors) are active to ensure the child's internal state is properly initialized. This API helps by enabling the given UI frame (and all of its ancestors), running the given callback function, and then restoring the original active state of the given UI frame. \n\n- *Transform* `ui` the UI frame to update.\n- *object* `callback` the callback function to run.",
				signature: "(Transform ui, object callback) : void"
			},
		]
	},
	GetFrameState: {
		signatures: [
			{
				description: "Returns the XML UI [state](https://github.com/funovus/editor-wiki/wiki/Ui-XML-State) as a table for the given UI element. Updating the table values in script will update the state of the UI element.\n\n- *Transform* `ui` the UI frame to get the state of.",
				signature: "(Transform ui) : object"
			},
		]
	},
	GetChildFrameById: {
		signatures: [
			{
				description: "Returns XML UI frames by their ID. Useful for accessing child frames of an XML UI frame.\n\n- *Transform* `ui` the parent XML UI frame.\n- *string* `id` the type of the child UI frame.",
				signature: "(Transform ui, string id) : Transform"
			},
		]
	},
	GetXmlFrames: {
		signatures: [
			{
				description: "Returns a table of all XML UI frames defined in the Data Window. Note that this only returns the top level frames and not their children.\n\n",
				signature: "() : object"
			},
		]
	},
	GetChildrenFramesIdAndFrameType: {
		signatures: [
			{
				description: "Returns a table of child XML UI frames.\n\n- *Transform* `ui` the parent XML UI frame.",
				signature: "(Transform ui) : object"
			},
		]
	},
	IsUiRootFrame: {
		signatures: [
			{
				description: "Returns true if the given UI frame is a top-level XML UI frame.\n\n- *Transform* `ui` the XMl UI frame to check.",
				signature: "(Transform ui) : bool"
			},
		]
	},
	SetCameraFrameViewportSize: {
		signatures: [
			{
				description: "Sets the resolution of a camera frame UI. The resolution values are not capped, but excessively high resolutions will consume large amounts of RAM. The default resolution is 0.\n\n- *Transform* `ui` the camera frame UI to set the size of.\n- *int* `x` the X resolution.\n- *int* `y` the Y resolution.\n- *bool* `discardDepth` if true, discards the camera depth. This parameter is optional, and defaults to true.",
				signature: "(Transform ui, int x, int y, bool discardDepth) : void"
			},
		]
	},
	SetCameraFrameViewportPosition: {
		signatures: [
			{
				description: "Sets the position of a camera frame UI. The default position for a new camera frame is {0, 0, 0}.\n\n- *Transform* `ui` the camera frame UI to set the size of.\n- *int* `x` the new X coordinate.\n- *int* `y` the new Y coordinate.\n- *int* `z` the new Z coordinate.",
				signature: "(Transform ui, float x, float y, float z) : void"
			},
		]
	},
	SetCameraFrameViewportRotation: {
		signatures: [
			{
				description: "Sets the rotation of a camera frame UI. The default rotation for a new camera frame is {0, 0, 0}.\n\n- *Transform* `ui` the camera frame UI to set the rotation of.\n- *int* `x` the rotation about the X axis in degrees. A value of 180 will make the camera face backwards and be flipped vertically.\n- *int* `y` the rotation about the Y axis in degrees. A value of 180 will make the camera face backwards.\n- *int* `z` the rotation about the Z axis rotation in degrees. A value of 180 will make the camera be flipped vertically.",
				signature: "(Transform ui, float x, float y, float z) : void"
			},
		]
	},
	SetGridFrameCellWidth: {
		signatures: [
			{
				description: "Sets the cell width for a grid.\n\n- *Transform* `ui` the grid UI frame.\n- *float* `width` the width of a grid cell.",
				signature: "(Transform ui, float width) : void"
			},
		]
	},
	SetGridFrameCellHeight: {
		signatures: [
			{
				description: "Sets the cell height for a grid.\n\n- *Transform* `ui` the grid UI frame.\n- *float* `height` the height of a grid cell.",
				signature: "(Transform ui, float height) : void"
			},
		]
	},
	AnimateCameraFrameViewportPosition: {
		signatures: [
			{
				description: "Animates a camera frame UI to a new position. Returns the UI animation for use in [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops) and [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).\n\n- *Transform* `ui` the camera frame UI to set the size of.\n- *int* `x` the new X coordinate.\n- *int* `y` the new Y coordinate.\n- *int* `z` the new Z coordinate.\n- *float* `duration` the duration of the camera frame animation. A duration of 0 will make the animation instant.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float x, float y, float z, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateCameraFrameViewportRotation: {
		signatures: [
			{
				description: "Animates a camera frame UI to a new rotation. Returns the UI animation for use in [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops) and [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).\n\n- *Transform* `ui` the camera frame UI to set the rotation of.\n- *int* `x` the rotation about the X axis in degrees. A value of 180 will make the camera face backwards and be flipped vertically.\n- *int* `y` the rotation about the Y axis in degrees. A value of 180 will make the camera face backwards.\n- *int* `z` the rotation about the Z axis rotation in degrees. A value of 180 will make the camera be flipped vertically.\n- *float* `duration` the duration of the camera frame animation. A duration of 0 will make the animation instant.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float x, float y, float z, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateCameraFrameOrthographicViewportSize: {
		signatures: [
			{
				description: "Animates a camera frame UI to a new orthographic size. Returns the UI animation for use in [SetAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setanimationloops) and [StopAnimationLoops()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).\n\n- *Transform* `ui` the camera frame UI to set the rotation of.\n- *int* `size` the new orthographic size.\n- *float* `duration` the duration of the camera frame animation. A duration of 0 will make the animation instant.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float size, float duration, string ease) : Tweener"
			},
		]
	},
	SetCameraFrameCullingMask: {
		signatures: [
			{
				description: "Sets a culling mask for a camera frame that can be used to remove rendering layers from a camera frame.\n\n- *Transform* `ui` the camera frame.\n- *int* `mask` the culling mask to apply. Odd values will remove the terrain, even values will remove everything.",
				signature: "(Transform ui, int mask) : void"
			},
		]
	},
	SetCameraFrameBackgroundColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, ColorRGBA color) : void"
			},
		]
	},
	SetCameraFrameViewportOrthographic: {
		signatures: [
			{
				description: "Enables orthographic view for a camera frame. Note that orthographic camera size must be set independently using DCEI.SetCameraFrameOrthographicSize().\n\n- *Transform* `ui` the camera frame.\n- *bool* `set` if true, enables orthographic view.",
				signature: "(Transform ui, bool set) : void"
			},
		]
	},
	SetCameraFrameOrthographicViewportSize: {
		signatures: [
			{
				description: "Sets the orthographic size for a camera frame.\n\n- *Transform* `ui` the camera frame.\n- *float* `size` the orthographic size.",
				signature: "(Transform ui, float size) : void"
			},
		]
	},
	CreateMiniMapFrame: {
		signatures: [
			{
				description: "Creates a minimap frame. Use `CameraFrame` functions to modify the frame. The default resolution for the minimap is 1x1.\n\n- *Transform* `parent` the parent frame.\n- *bool* `hideTerrain` if true, hides the terrain.",
				signature: "(Transform parent, bool hideTerrain) : Transform"
			},
		]
	},
	SetCameraFrameEffectColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, ColorRGB color, float saturation, float contrast, float brightness) : void"
			},
		]
	},
	GetScrollFrameContent: {
		signatures: [
			{
				description: "Returns the content frame of a scroll frame.\n\n- *Transform* `parent` the scroll frame.",
				signature: "(Transform parent) : Transform"
			},
		]
	},
	SetScrollFrameScrollPosition: {
		signatures: [
			{
				description: "Sets the scroll position for an [HScroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll) or [VScroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll) frames.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).\n- *float* `position` the offset to set the scroll to.",
				signature: "(Transform ui, float position) : void"
			},
		]
	},
	GetScrollFrameScrollPosition: {
		signatures: [
			{
				description: "Returns the position of a scroll frame.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).",
				signature: "(Transform ui) : float"
			},
		]
	},
	SetScrollFrameScrollPosition2D: {
		signatures: [
			{
				description: "Sets the position of a [Scroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll) frame.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).\n- *[Float2](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2)* `position` the new scroll position.",
				signature: "(Transform ui, Float2 position) : void"
			},
		]
	},
	GetScrollFrameScrollPosition2D: {
		signatures: [
			{
				description: "Returns the position of a [Scroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll) frame.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).",
				signature: "(Transform ui) : Float2"
			},
		]
	},
	SetScrollFrameScrollInertia: {
		signatures: [
			{
				description: "Sets the inertia for a scroll frame. This is supported for all scroll frame types.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).\n- *bool* `value` if true, the frame's content will decelerate instead of stopping when scrolling stops. This is true by default for newly created scroll frames.",
				signature: "(Transform ui, bool value) : void"
			},
		]
	},
	SetScrollFrameScrollEnable: {
		signatures: [
			{
				description: "Sets whether scrolling is enabled. This is supported for all scroll frame types.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).\n- *bool* `value` if true, enables scrolling for the scroll element. This is true by default for newly created scroll frames.",
				signature: "(Transform ui, bool value) : void"
			},
		]
	},
	SetScrollFrameScrollDecelerationRate: {
		signatures: [
			{
				description: "Sets the deceleration rate for scroll inertia. A value of 0 will cause instant deceleration (equivalent to setting the inertia to false). Values between 0 and 1 will cause deceleration. A value of 1 will cause no deceleration. A value greater than 1 will cause acceleration. A negative value will break the scroll element. This is supported for all scroll frame types.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).\n- *float* `value` the scroll deceleration rate. ",
				signature: "(Transform ui, float value) : void"
			},
		]
	},
	SetScrollFrameScrollContentAlignment: {
		signatures: [
			{
				description: "Sets the alignment for scroll content. The value determines where the initial display location of the scroll content is.\n\n- *Transform* `ui` the scroll frame (not the scroll content frame).\n- *string* `value` the alignment. Possible values:\n```\nHScroll: left (default), right\nVScroll: top (default), bottom\nScroll: left, right, top, bottom, (top|bottom)-(left|right)\n```",
				signature: "(Transform ui, string value) : void"
			},
		]
	},
	SetTextFrameRtlSupport: {
		signatures: [
			{
				description: "Sets RTL (right to left) support for a text frame. When true, this text will be displayed from right-to-left when using RTL languages (such as Arabic). You typically want to disable this for numeric text, which is still displayed as left-to-right in such languages. This is enabled by default on all text frames.\n\n- *Transform* `text` the text frame.\n- *bool* `value` if true, enables RTL support.",
				signature: "(Transform text, bool value) : void"
			},
		]
	},
	SetTextFrameAlignment: {
		signatures: [
			{
				description: "Sets the text alignment for a text frame.\n\n- *Transform* `text` the text frame.\n- *string* `alignment` the text alignment. Possible values:\n```\nstart, end, top, bottom, (top|bottom)-(start|end)\n```",
				signature: "(Transform text, string alignment) : void"
			},
		]
	},
	SetTextFrameWrapping: {
		signatures: [
			{
				description: "Sets text wrapping for a text frame.\n\n- *Transform* `text` the text frame.\n- *bool* `enable` if true, enables text wrapping. This is true by default for newly created text frames.",
				signature: "(Transform text, bool enable) : void"
			},
		]
	},
	SetTextFrameOverflow: {
		signatures: [
			{
				description: "Sets text overflow for a text frame.\n\n- *Transform* `text` the text frame.\n- *bool* `enable` if true, enables text overflow. This is true by default for newly created text frames.",
				signature: "(Transform text, bool enable) : void"
			},
		]
	},
	SetTextFrameText: {
		signatures: [
			{
				description: "Sets the text of a text frame. Supports rich text tags (see: http://digitalnativestudios.com/textmeshpro/docs/rich-text/). Use `\\n` for newline.\n\n- <i>Transform</i> `text` the text frame to set the text of.\n- <i>string</i> `content` the text to set. Supports rich text.",
				signature: "(Transform text, string content) : void"
			},
		]
	},
	SetTextFrameTextExpression: {
		signatures: [
			{
				description: "Sets a text expression in a text frame. Unlike other UI expressions, text expressions must be surrounded with curly brackets `{}`. These brackets are used so the expression string can be concatenated with regular text.\n\n- <i>Transform</i> `text` the text frame to set the text of.\n- <i>string</i> `content` the text to set. Supports the following parameters from bound units:\n```\nunit.Info.Icon\nunit.Info.Name\nunit.Health.Current\nunit.Health.Max\nunit.Health.Percentage\nunit.Health.Fraction\nunit.Health.Regeneration\nunit.Shield.Current\nunit.Shield.Max\nunit.Shield.Percentage\nunit.Shield.Fraction\nunit.Shield.Regeneration\nunit.Mana.Current\nunit.Mana.Max\nunit.Mana.Percentage\nunit.Mana.Fraction\nunit.Mana.Regeneration\nunit.Ability.ability_name.CooldownRatio\nunit.Ability.ability_name.MaxCharge\nunit.Ability.ability_name.ChargeCount\nunit.Expression.some_named_expression\n```\n\nData bound values can be formatted to specific decimal values by appending the expression such as `:F2`.\n(You can find more documentation [here](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-numeric-format-strings))",
				signature: "(Transform text, string content) : void"
			},
		]
	},
	SetTextFrameFontSize: {
		signatures: [
			{
				description: "Sets the font size for a text frame. The default font size is 22.\n\n- *Transform* `text` the text frame.\n- *float* `size` the new text size.",
				signature: "(Transform text, float size) : void"
			},
		]
	},
	SetTextFrameFontSizeMin: {
		signatures: [
			{
				description: "Sets a minimum font size for a text frame. To enable dynamic font sizing, a text frame needs a minium and maximum font size and either a maximum height or width. Does not work if there is a set font size. \n\n- *Transform* `text` the text frame.\n- *float* `size` the new minimum text size.",
				signature: "(Transform text, float size) : void"
			},
		]
	},
	SetTextFrameFontSizeMax: {
		signatures: [
			{
				description: "Sets a maximum font size for a text frame. To enable dynamic font sizing, a text frame needs a minium and maximum font size and either a maximum height or width. Does not work if there is a set font size. \n\n- *Transform* `text` the text frame.\n- *float* `size` the new maximum text size.",
				signature: "(Transform text, float size) : void"
			},
		]
	},
	SetTextFrameColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(Transform text, ColorRGB color) : void"
			},
		]
	},
	SetTextFrameOutline: {
		signatures: [
			{
				description: "Sets the outline for a text frame's text.\n\n- *Transform* `text` the text frame.\n- *bool* `outline` if true, enables the text outline. This is true by default for newly created text frames.",
				signature: "(Transform text, bool outline) : void"
			},
		]
	},
	SetTextFrameShadow: {
		signatures: [
			{
				description: "Sets the shadow for a text frame's text. Disabling the text shadow will also disable the outline.\n\n- *Transform* `text` the text frame.\n- *bool* `enableShadow` if true, enables the text shadow. This is true by default for newly created text frames.",
				signature: "(Transform text, bool enableShadow) : void"
			},
		]
	},
	SetTextFrameOutlineOutside: {
		signatures: [
			{
				description: "Sets the outline for a text frame's text.\n\n- *Transform* `text` the text frame.\n- *bool* `outside` if true, enables the text's outside outline. This is true by default for newly created text frames.",
				signature: "(Transform text, bool outside) : void"
			},
		]
	},
	SetTextFrameOutlineColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Transform text, ColorRGBA color) : void"
			},
		]
	},
	SetTextFrameOutlineWidth: {
		signatures: [
			{
				description: "Sets the width for a text frame's text outline.\n\n- *Transform* `text` the text frame.\n- *float* `width` the width of the outline.",
				signature: "(Transform text, float width) : void"
			},
		]
	},
	SetTextFrameOutlineSoftness: {
		signatures: [
			{
				description: "Set the softness for a text frame's text outline.\n\n- *Transform* `text` the text frame.\n- *float* `softness` the softness of the outline, scaled from 0-1.",
				signature: "(Transform text, float softness) : void"
			},
		]
	},
	SetTextFrameShadowWidth: {
		signatures: [
			{
				description: "Sets the width for a text frame's text shadow.\n\n- *Transform* `text` the text frame.\n- *float* `width` the width of the shadow. A value of -1 will remove the shadow without removing the outline.",
				signature: "(Transform text, float width) : void"
			},
		]
	},
	SetTextFrameShadowColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Transform text, ColorRGBA color) : void"
			},
		]
	},
	SetTextFrameShadowSoftness: {
		signatures: [
			{
				description: "Set the softness for a text frame's text shadow.\n\n- *Transform* `text` the text frame.\n- *float* `softness` the softness of the shadow, scaled from 0-1.",
				signature: "(Transform text, float softness) : void"
			},
		]
	},
	SetTextFrameShadowDirection: {
		signatures: [
			{
				description: "Sets the direction for a text frame's text shadow. The coordinate's direction is based on the unit circle. The magnitude of the offset has a small effect on the shadow length.\n\n- *Transform* `text` the text frame.\n- *float* `x` the X coordinate.\n- *float* `y` the Y coordinate.",
				signature: "(Transform text, float x, float y) : void"
			},
		]
	},
	GetInputFrameText: {
		signatures: [
			{
				description: "Returns the text entered into an input text frame.\n\n- *Transform* `text` the input frame.",
				signature: "(Transform text) : string"
			},
		]
	},
	SetInputFrameText: {
		signatures: [
			{
				description: "Sets the text for an input frame.\n\n- *Transform* `text` the input frame.\n- *string* `content` the text to set.",
				signature: "(Transform text, string content) : void"
			},
		]
	},
	SetInputFrameFontSize: {
		signatures: [
			{
				description: "Sets the text size for an input frame.\n\n- *Transform* `text` the input frame.\n- *float* `size` the new text size.",
				signature: "(Transform text, float size) : void"
			},
		]
	},
	SetInputFrameColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(Transform text, ColorRGB color) : void"
			},
		]
	},
	SetInputFrameWrapping: {
		signatures: [
			{
				description: "Sets text wrapping for an input frame.\n\n- *Transform* `text` the input frame.\n- *bool* `enable` if true, enables text wrapping. This is false by default for newly created input frames.",
				signature: "(Transform text, bool enable) : void"
			},
		]
	},
	SetInputFramePlaceholder: {
		signatures: [
			{
				description: "Sets the text placeholder for an input frame.\n\n- *Transform* `text` the input frame.\n- *string* `content` the text placeholder to set.",
				signature: "(Transform text, string content) : void"
			},
		]
	},
	SetInputFramePlaceholderFontSize: {
		signatures: [
			{
				description: "Sets the placeholder text size for an input frame.\n\n- *Transform* `text` the input frame.\n- *float* `size` the font size.",
				signature: "(Transform text, float size) : void"
			},
		]
	},
	SetInputFramePlaceholderColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(Transform text, ColorRGB color) : void"
			},
		]
	},
	SetInputFramePlaceholderOutline: {
		signatures: [
			{
				description: "Sets the text placeholder's outline for an input frame.\n\n- *Transform* `text` the input frame.\n- *bool* `outline` if true, displays the outline. This is false by default for newly created input frames.",
				signature: "(Transform text, bool outline) : void"
			},
		]
	},
	SetUserInputTextFrameText: {
		signatures: [
			{
				description: "Sets the text for a user input text frame.\n\n- *Transform* `text` the user input text frame.\n- *string* `content` the text to set.",
				signature: "(Transform text, string content) : void"
			},
		]
	},
	SetUserInputTextFrameFontSize: {
		signatures: [
			{
				description: "Sets the text size for a user input text frame.\n\n- *Transform* `text` the user input text frame.\n- *float* `size` the new text size.",
				signature: "(Transform text, float size) : void"
			},
		]
	},
	SetUserInputTextFrameColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(Transform text, ColorRGB color) : void"
			},
		]
	},
	SetUserInputTextFrameWrapping: {
		signatures: [
			{
				description: "Sets text wrapping for a user input text frame.\n\n- *Transform* `text` the input frame.\n- *bool* `enable` if true, enables text wrapping. This is false by default for newly created user input text frames.",
				signature: "(Transform text, bool enable) : void"
			},
		]
	},
	SetFrameMinSize: {
		signatures: [
			{
				description: "Sets the minimum size of a frame. The frame will still expand to fit its content if larger than this minimum size.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `width` the new minimum width of the frame.\n- <i>float</i> `height` the new minimum height of the frame.",
				signature: "(Transform ui, float width, float height) : void"
			},
		]
	},
	SetFrameMinWidth: {
		signatures: [
			{
				description: "Sets the minimum width of a frame. The frame will still expand to fit its content if larger than this minimum width.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `width` the new minimum width of the frame.",
				signature: "(Transform ui, float width) : void"
			},
		]
	},
	SetFrameMinHeight: {
		signatures: [
			{
				description: "Sets the minimum height of a frame. The frame will still expand to fit its content if larger than this minimum height.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `height` the new minimum height of the frame.",
				signature: "(Transform ui, float height) : void"
			},
		]
	},
	SetFrameMaxSize: {
		signatures: [
			{
				description: "Sets the maximum size of a frame. The frame will still shrink to fit its content if smaller than this maximum size.\n\nCan be used with [text](#newtext) frames to create dynamic text scaling (with [DCEI.SetTextFontSizeMin](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemin)/[DCEI.SetTextFontSizeMax](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#settextfontsizemax)).\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `width` the new maximum width of the frame.\n- <i>float</i> `height` the new maximum height of the frame.",
				signature: "(Transform ui, float width, float height) : void"
			},
		]
	},
	SetFrameMaxWidth: {
		signatures: [
			{
				description: "Sets the maximum width of a frame. The frame will still expand to fit its content if larger than this maximum width.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `width` the new maximum width of the frame.",
				signature: "(Transform ui, float width) : void"
			},
		]
	},
	SetFrameMaxHeight: {
		signatures: [
			{
				description: "Sets the maximum height of a frame. The frame will still expand to fit its content if larger than this maximum height.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `height` the new maximum height of the frame.",
				signature: "(Transform ui, float height) : void"
			},
		]
	},
	SetFrameSize: {
		signatures: [
			{
				description: "Sets the absolute size of a frame that will not expand/shrink to accommodate its children.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>float</i> `width` the new width of the frame.\n- <i>float</i> `height` the new height of the frame.",
				signature: "(Transform ui, float width, float height) : void"
			},
		]
	},
	SetFrameWidth: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, float width) : void"
			},
		]
	},
	SetFrameHeight: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, float height) : void"
			},
		]
	},
	FlipFrameHorizontal: {
		signatures: [
			{
				description: "Flips the given UI frame and its children horizontally. Does not work on the root UI.\n\n- *Transform* `ui` the UI frame to flip.",
				signature: "(Transform ui) : void"
			},
		]
	},
	FlipFrameVertical: {
		signatures: [
			{
				description: "Flips the given UI frame and its children vertically. Does not work on the root UI.\n\n- *Transform* `ui` the UI frame to flip.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameMatchParent: {
		signatures: [
			{
				description: "Sets the dimensions of a UI frame to match that of its parent.\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>boolean</i> `matchWidth` whether to set the frame's width to that of its parent.\n- <i>boolean</i> `matchHeight` whether to set the frame's height to that of its parent.",
				signature: "(Transform ui, bool matchWidth, bool matchHeight) : void"
			},
		]
	},
	SetFramePadding: {
		signatures: [
			{
				description: "Sets the padding for a UI frame.\n\n- *Transform* `ui` the frame to set padding for.\n- *float* `padding` the padding to set.",
				signature: "(Transform ui, float padding) : void"
			},
		]
	},
	SetFramePaddingLeft: {
		signatures: [
			{
				description: "Sets the left padding for a UI frame.\n\n- *Transform* `ui` the frame to set left padding for.\n- *float* `padding` the left padding to set.",
				signature: "(Transform ui, float padding) : void"
			},
		]
	},
	SetFramePaddingRight: {
		signatures: [
			{
				description: "Sets the right padding for a UI frame.\n\n- *Transform* `ui` the frame to set right padding for.\n- *float* `padding` the right padding to set.",
				signature: "(Transform ui, float padding) : void"
			},
		]
	},
	SetFramePaddingTop: {
		signatures: [
			{
				description: "Sets the top padding for a UI frame.\n\n- *Transform* `ui` the frame to set top padding for.\n- *float* `padding` the top padding to set.",
				signature: "(Transform ui, float padding) : void"
			},
		]
	},
	SetFramePaddingBottom: {
		signatures: [
			{
				description: "Sets the bottom padding for a UI frame.\n\n- *Transform* `ui` the frame to set bottom padding for.\n- *float* `padding` the bottom padding to set.",
				signature: "(Transform ui, float padding) : void"
			},
		]
	},
	SetFrameSpacing: {
		signatures: [
			{
				description: "Sets the spacing between child elements for a UI frame. This function affects frames that automatically position their children, such as stacks or scrolls. For scrolls, this function should be called on the content frame returned by [DCEI.GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent).\n\n- *Transform* `ui` the frame to set spacing for.\n- *float* `spacing` the spacing to set.",
				signature: "(Transform ui, float spacing) : void"
			},
		]
	},
	SetFrameLeftAlignment: {
		signatures: [
			{
				description: "Sets left alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameRightAlignment: {
		signatures: [
			{
				description: "Sets right alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameTopAlignment: {
		signatures: [
			{
				description: "Sets top alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameBottomAlignment: {
		signatures: [
			{
				description: "Sets bottom alignment for a UI frame's contents.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameCenterAlignment: {
		signatures: [
			{
				description: "Sets center alignment for a UI frame's contents. This is the default alignment.\n\n- *Transform* `ui` the frame to set content alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameLeftAlignmentInParent: {
		signatures: [
			{
				description: "Aligns a frame to its parent's left edge.\n\nNote that setting left/right alignment won't work for frames that have their horizontal alignment determined by another source (ex, the children frames of an HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- *Transform* `ui` the frame to set alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameRightAlignmentInParent: {
		signatures: [
			{
				description: "Aligns a frame to its parent's right edge.\n\nNote that setting left/right alignment won't work for frames that have their horizontal alignment determined by another source (ex, the children frames of a HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- *Transform* `ui` the frame to set alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameTopAlignmentInParent: {
		signatures: [
			{
				description: "Aligns a frame to its parent's top edge.\n\nNote that setting top/bottom alignment won't work for frames that have their vertical alignment determined by another source (ex, the children frames of a VStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- *Transform* `ui` the frame to set alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameBottomAlignmentInParent: {
		signatures: [
			{
				description: "Aligns a frame to its parent's bottom edge.\n\nNote that setting top/bottom alignment won't work for frames that have their vertical alignment determined by another source (ex, the children frames of a VStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- <i>Transform</i> `ui` the frame to set alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameCenterAlignmentInParent: {
		signatures: [
			{
				description: "Aligns a frame to its parent's center. This is the default alignment.\n\nNote that setting top/bottom alignment won't work for frames that have their alignment determined by another source (ex, the children frames of a VStack or HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- *Transform* `ui` the frame to set alignment for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameHorizontalOffsetInParent: {
		signatures: [
			{
				description: "Offsets a frame horizontally from its starting position in its parent.\n\nNote that setting an offset won't work for frames that have their alignment determined by another source (ex, the children frames of a VStack or HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- *Transform* `ui` the frame to set the offset for.\n- *float* `value` the offset distance.",
				signature: "(Transform ui, float value) : void"
			},
		]
	},
	SetFrameVerticalOffsetInParent: {
		signatures: [
			{
				description: "Offsets a frame vertically from its starting position in its parent.\n\nNote that setting an offset won't work for frames that have their alignment determined by another source (ex, the children frames of a VStack or HStack). This can be worked around by wrapping the frame you want to reposition inside a blank frame.\n\n- *Transform* `ui` the frame to set the offset for.\n- *float* `value` the offset distance.",
				signature: "(Transform ui, float value) : void"
			},
		]
	},
	SetFrameReverseChildrenFrameOrder: {
		signatures: [
			{
				description: "Reverses the order in which frames are added to a [HStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhstack), [VStack](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack), [HScroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll), or [VScroll](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll). This will affect newly added child frames as well as any child frames that have already been added.\n\n- *Transform* `ui` the frame to reverse the layout order for.\n- *bool* `value` if true, reverses the layout order.",
				signature: "(Transform ui, bool value) : void"
			},
		]
	},
	SetFrameImage: {
		signatures: [
			{
				description: "Sets the background image of a UI frame.\n\n- *Transform* `ui` the frame to set the background image for.\n- *string* `name` the image name.",
				signature: "(Transform ui, string name) : void"
			},
		]
	},
	SetFrameImageExpression: {
		signatures: [
			{
				description: "Sets the background image of a frame to the given expression. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- *Transform* `ui` the frame to set the background image for.\n- *string* `expression` the expression.",
				signature: "(Transform ui, string expression) : void"
			},
		]
	},
	SetFrameImageGrayScaleExpression: {
		signatures: [
			{
				description: "Sets the background image of a frame to the given expression in gray scale. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- *Transform* `ui` the frame to set the background image for.\n- *string* `expression` the expression. The expression should evaluate out to a `0` or `1`, corresponding to a `false` or `true`, respectively. Does not accept `true` or `false` by itself.",
				signature: "(Transform ui, string expression) : void"
			},
		]
	},
	SetButtonFrameEnableExpression: {
		signatures: [
			{
				description: "Sets an expression to enable a button. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- *Transform* `ui` the button to enable.\n- *string* `expression` the expression. The expression should evaluate out to a `0` or `1`, corresponding to a `false` or `true`, respectively. Does not accept `true` or `false` by itself.",
				signature: "(Transform ui, string expression) : void"
			},
		]
	},
	SetFrameImageTiled: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, bool setTiled) : void"
			},
		]
	},
	SetFramePixelsPerUnitMultiplier: {
		signatures: [
			{
				description: "Sets the pixels per unit multiplier for a UI frame. This multiplier is the ratio between screen units and image pixels. This can be used to adjust the tiling resolution of frames using [DCEI.SetBackgroundImageTiled()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagetiled) and the edge/corner resolution of nineslice textures.\n\n- *Transform* `ui` the frame to set the multiplier for.\n- *float* `pixelsPerUnitMultiplier` the pixels per unit multiplier.",
				signature: "(Transform ui, float pixelsPerUnitMultiplier) : void"
			},
		]
	},
	SetFrameImageFillAmount: {
		signatures: [
			{
				description: "Sets the fill amount for the background image.\n\n- *Transform* `ui` the frame to set the background image fill amount for.\n- *float* `fill` the fill amount (between 0 and 1).",
				signature: "(Transform ui, float fill) : void"
			},
		]
	},
	GetFrameImageFillAmount: {
		signatures: [
			{
				description: "Returns the background image fill amount.\n\n- *Transform* `ui` the frame to get the background image fill amount of.",
				signature: "(Transform ui) : float"
			},
		]
	},
	SetFrameImageFillHorizontal: {
		signatures: [
			{
				description: "Sets the background image fill for a frame to be horizontal. This is the default fill direction.\n\n- *Transform* `ui` the frame to set the background image fill direction for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameImageFillVertical: {
		signatures: [
			{
				description: "Sets the background image fill for a frame to be vertical. The default fill direction is horizontal.\n\n- *Transform* `ui` the frame to set the background image fill direction for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameImageFillRadial: {
		signatures: [
			{
				description: "Sets the background image fill for a frame to be radial. This is useful for making circular progress bars. The default fill direction is horizontal.\n\n- *Transform* `ui` the frame to set the background image fill direction for.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetFrameImageFillOrigin: {
		signatures: [
			{
				description: "Sets the fill progress orientation of a UI frame.\n\n- <i>Transform</i> `ui` the frame to modify.\n- <i>int</i> `origin` the fill mode to apply. Accepted values:\n  ```\n  [0, 1] for horizontal or vertical fills ([left, right] and [bottom, top])\n  [0, 1, 2, 3] for radial fills ([bottom, right, top, left])\n  ```",
				signature: "(Transform ui, int origin) : void"
			},
		]
	},
	SetFrameImageFillAmountExpression: {
		signatures: [
			{
				description: "Sets the fill amount for the background image. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- *Transform* `ui` the frame to set the background image fill amount for.\n- *string* `expression` an expression for the fill amount (between 0 and 1).\n- *bool* `inverse` if true, inverts the fill amount (does 1-expression).",
				signature: "(Transform ui, string expression, bool inverse) : void"
			},
		]
	},
	SetFrameWidthExpression: {
		signatures: [
			{
				description: "Sets the width of a UI frame. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- *Transform* `ui` the frame to set the width for.\n- *string* `expression` an expression for the width.",
				signature: "(Transform ui, string expression) : void"
			},
		]
	},
	SetFrameHeightExpression: {
		signatures: [
			{
				description: "Sets the height of a UI frame. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- *Transform* `ui` the frame to set the height for.\n- *string* `expression` an expression for the height.",
				signature: "(Transform ui, string expression) : void"
			},
		]
	},
	SetFrameImageColorRGBA: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, ColorRGBA color) : void"
			},
		]
	},
	SetFrameImageColorExpression: {
		signatures: [
			{
				description: "Applies a tint color to the frame using RGBA values (valid values are between 0 and 1). Note that frames without background images can be tinted a solid color. Alpha 1 is completely opaque, alpha 0 is completely transparent. Expressions use data bound by [DCEI.BindData()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#binddata) or [BindUnit()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#bindunit).\n\n- <i>Transform</i> `ui` the frame to tint.\n- <i>float</i> `r` an expression for the red value of the tint color (between 0 and 1).\n- <i>float</i> `g` an expression for the green value of the tint color (between 0 and 1).\n- <i>float</i> `b` an expression for the blue value of the tint color (between 0 and 1).\n- <i>float</i> `a` an expression for the alpha value of the tint color (between 0 and 1).",
				signature: "(Transform ui, string r, string g, string b, string a) : void"
			},
		]
	},
	SetFrameImageGrayScale: {
		signatures: [
			{
				description: "Sets if the background image is rendered in gray scale for a UI frame.\n\n- *Transform* `ui` the frame to set the background image gray scale for.\n- *bool* `isGrayScale` if true, renders the background image in gray scale. The default value is false for newly created frames.",
				signature: "(Transform ui, bool isGrayScale) : void"
			},
		]
	},
	SetFrameTooltipText: {
		signatures: [
			{
				description: "Sets the tooltip text for a UI frame. Child frame tooltips will display over parent frame tooltips.\n\n- *Transform* `ui` the frame to set the tooltip text for.\n- *string* `text` the text of the tooltip.",
				signature: "(Transform ui, string text) : void"
			},
		]
	},
	SetFrameTooltipOffset: {
		signatures: [
			{
				description: "Sets the tooltip offset from the cursor. This will affect all tooltips.\n\n- *int* `offset` the offset from the cursor. Negative numbers will cause the tooltip to flicker.",
				signature: "(int offset) : void"
			},
		]
	},
	SetFrameTooltipStyle: {
		signatures: [
			{
				description: "Sets the tooltip style. This will affect all tooltips. By default, tooltips are displayed next to the cursor.\n\n- *int* `style` the style. A value of `0` will display the tooltip next to the cursor (default). A value of `1` will display the tooltip next to the frame.",
				signature: "(int style) : void"
			},
		]
	},
	SetFrameTooltipPosition: {
		signatures: [
			{
				description: "Sets the tooltip position. This will affect all tooltips.\n\n- *int* `position` the position of the tooltip. A value of `0` will display the tooltip to the right of the frame. A value of `1` will display the tooltip at the top.",
				signature: "(int position) : void"
			},
		]
	},
	SetFrameTooltipImage: {
		signatures: [
			{
				description: "Sets a background image for tooltips. This will affect all tooltips.\n\n- *string* `name` the name of the background image.",
				signature: "(string name) : void"
			},
		]
	},
	SetFrameTooltipFontSize: {
		signatures: [
			{
				description: "Sets the tooltip font size. This will affect all tooltips.\n\n- *int* `size` the font size.",
				signature: "(int size) : void"
			},
		]
	},
	SetFrameTooltipPadding: {
		signatures: [
			{
				description: "Sets the tooltip padding. This will affect all tooltips.\n\n- *int* `left` the left padding.\n- *int* `right` the right padding.\n- *int* `top` the top padding.\n- *int* `bottom` the bottom padding.",
				signature: "(int left, int right, int top, int bottom) : void"
			},
		]
	},
	SetFrameTooltipMaxWidth: {
		signatures: [
			{
				description: "Sets the tooltip max width. Tooltip text that exceeds this width will wrap. This will affect all tooltips.\n\n- *int* `width` the max width.",
				signature: "(int width) : void"
			},
		]
	},
	SetFrameTooltipTextColorRGB: {
		signatures: [
			{
				description: "",
				signature: "(ColorRGB color) : void"
			},
		]
	},
	SetOnDownCallback: {
		signatures: [
			{
				description: "This event triggers when the given button is pressed down. This can feel more responsive than [DCEI.SetOnUpCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonupcallback).\n\n- *Transform* `ui` the button that triggers the event.\n- *object* `callback` the callback function that is called when the event is triggered.",
				signature: "(Transform ui, object callback) : void"
			},
		]
	},
	SetOnUpCallback: {
		signatures: [
			{
				description: "This event triggers when the given button press is released. This is functionally similar to [DCEI.SetOnClickCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonclickcallback) but the event will fire regardless of input position when the button is released.\n\nThis can be combined with [DCEI.SetOnDownCallback](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setondowncallback) to make something happen when a button is held down.\n\n- *Transform* `ui` the button that triggers the event.\n- *object* `callback` the callback function that is called when the event is triggered.",
				signature: "(Transform ui, object callback) : void"
			},
		]
	},
	SetOnClickCallback: {
		signatures: [
			{
				description: "This event triggers when the specified UI button frame is clicked. This is functionally similar to [DCEI.SetOnUpCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonupcallback) with one key difference--this event will only fire if the input position is still over the button when released.\n\n- *Transform* `ui` the button that triggers the event.\n- *object* `callback` the callback function that is called when the event is triggered.",
				signature: "(Transform ui, object callback) : void"
			},
		]
	},
	HasUserInput: {
		signatures: [
			{
				description: "Returns true if the current frame has user input.\n\n",
				signature: "() : bool"
			},
		]
	},
	SetButtonFrameClickSound: {
		signatures: [
			{
				description: "Sets the click sound for the given button.\n\n- *Transform* `ui` the button.\n- *string* `path` the sound file.",
				signature: "(Transform ui, string path) : void"
			},
		]
	},
	SetButtonFrameEnable: {
		signatures: [
			{
				description: "Enables or disables a button. Disabled buttons don't accept mouse input and have their background image tinted darker unless given a [disabled button background image](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#setdisabledbuttonbackgroundimage).\n\n- *Transform* `ui` the button frame.\n- *bool* `enable` if true, enables the button. This is true by default for newly created buttons.",
				signature: "(Transform ui, bool enable) : void"
			},
		]
	},
	SetButtonFrameDisabledImage: {
		signatures: [
			{
				description: "Sets the background image for a button while it is disabled.\n\n- *Transform* `ui` the button frame.\n- *string* `name` the name of the background image.",
				signature: "(Transform ui, string name) : void"
			},
		]
	},
	SetFrameRotation: {
		signatures: [
			{
				description: "Sets the rotation for a UI frame and its children.\n\n- *Transform* `ui` the UI frame to rotate.\n- *float* `degrees` the degrees to rotate counterclockwise. Negative values will cause clockwise rotation.",
				signature: "(Transform ui, float degrees) : void"
			},
		]
	},
	SetFrameRotation3D: {
		signatures: [
			{
				description: "Rotates a frame and its children in 3D space. ```DCEI.SetRotation3D(ui, 0, 180, 0)``` will flip an image horizontally.\n\n- <i>Transform</i> `ui` the frame to rotate.\n- <i>float</i> `x` the angle to rotate the frame in the \"x\" plane.\n- <i>float</i> `y` the angle to rotate the frame in the \"y\" plane.\n- <i>float</i> `z` the angle to rotate the frame in the \"z\" plane.",
				signature: "(Transform ui, float x, float y, float z) : void"
			},
		]
	},
	BindUnitData: {
		signatures: [
			{
				description: "Bind a given unit to a key, allowing the unit's attributes to be accessed by expressions. Data bound values can be formatted to specific decimal values by appending the expression such as `:F2`. DreamEditor also provides an additional specifier `:K` to format huge numbers as \"xxxK\", \"xxxM\" or \"xxxB\". The default parameter for `:K` is `:K2`. You can find more documentation [here](https://docs.microsoft.com/en-us/dotnet/standard/base-types/standard-numeric-format-strings)\n\n- *string* `name` the string to bind the unit to.\n- *unit* `unit` the unit. Unit attributes list:\n\n```\nunit.Info.Icon\nunit.Info.Name\nunit.Health.Current\nunit.Health.Max\nunit.Health.Percentage\nunit.Health.Fraction\nunit.Health.Regeneration\nunit.Shield.Current\nunit.Shield.Max\nunit.Shield.Percentage\nunit.Shield.Fraction\nunit.Shield.Regeneration\nunit.Mana.Current\nunit.Mana.Max\nunit.Mana.Percentage\nunit.Mana.Fraction\nunit.Mana.Regeneration\nunit.Ability.ability_name.CooldownRatio\nunit.Ability.ability_name.MaxCharge\nunit.Ability.ability_name.ChargeCount\nunit.Expression.some_named_expression\n```",
				signature: "(string name, unit unit) : void"
			},
		]
	},
	BindLuaTable: {
		signatures: [
			{
				description: "Binds a lua table to a string, allowing the data inside to be accessed by expressions. Updating the bound table values will update any UI that reference these values in an expression. Some expressions evaluate `1` and `0` as `true` and `false`, respectively.\n\n- *string* `name` the string to bind the data to.\n- *object* `value` the lua table.",
				signature: "(string name, object value) : void"
			},
		]
	},
	IsFrameActive: {
		signatures: [
			{
				description: "Returns whether the given UI frame is active.\n\n- *Transform* `ui` the UI frame to return the status of.",
				signature: "(Transform ui) : bool"
			},
		]
	},
	SetFrameActive: {
		signatures: [
			{
				description: "Sets whether the given UI frame and its children are active. Inactive frames are not displayed.\n\nCreating new UI frames under inactive parent frames can cause issues and should be avoided. You can use [DCEI.UpdateUi()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#updateui) to safely create new frames under inactive parents.\n\n- *Transform* `ui` the UI frame to set the status of.\n- *bool* `value` if true, sets the frame to active. Newly created frames are active by default.",
				signature: "(Transform ui, bool value) : void"
			},
		]
	},
	SetFrameBlockInput: {
		signatures: [
			{
				description: "Makes a UI frame block all input. Requires a [background image](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimage) to be set (but it can be made [invisible](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setbackgroundimagecolor)).\n\n- <i>Transform</i> `ui` the frame to adjust.\n- <i>boolean</i> `value` whether or not the frame blocks input.",
				signature: "(Transform ui, bool value) : void"
			},
		]
	},
	AttachFrameToUnit: {
		signatures: [
			{
				description: "Attaches a UI frame to a unit, useful for creating custom health and status bars.\n\n- <i>Transform</i> `ui` the frame to attach.\n- <i>unit</i> `unit` the unit to attach the frame to.\n- <i>table</i> `options` accepted values:\n  - <i>table</i> `offset` as `{up = 0, front = 0, right = 0}`.\n  - <i>boolean</i> `center_at_unit_origin` when true, uses the unit's origin point rather than status bar height for UI attachment.\n- <i>boolean</i> `useCurrentUiRoot` (optional) when true, uses the existing UI root for the attached UI layer. Otherwise the attached UI will be rendered beneath UI root.",
				signature: "(Transform ui, unit unit, UnitLabelOptions options, bool useCurrentUiRoot) : void"
			},
		]
	},
	SetMouseCursorFrame: {
		signatures: [
			{
				description: "Using an UI to replace current cursor image\n\n- <i>Transform</i> `ui` the frame to attach.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetMouseCursorFrameForPlayer: {
		signatures: [
			{
				description: "Set cursor image only for a specific player. Only useful in multiplayer.\n\n- <i>int</i> `player` player id\n- <i>Transform</i> `ui` the frame to attach.",
				signature: "(int player, Transform ui) : void"
			},
		]
	},
	AttachOffscreenUnitIndicatorFrame: {
		signatures: [
			{
				description: "Attaches a UI frame as an offscreen indicator to a unit. This frame will only be visible if the related unit is off screen for the viewing player.\n\n- *Transform* `ui` the UI frame to use as an offscreen indicator.\n- *unit* `unit` the unit to attach the indicator to.\n- *Transform* `rotatingPointerChildFrame` (optional) if set, this frame will rotate towards the direction of the offscreen unit.",
				signature: "(Transform ui, unit unit, Transform rotatingPointerChildFrame) : void"
			},
		]
	},
	MoveFrameToTop: {
		signatures: [
			{
				description: "Moves a UI frame (and all of its parents) above all sibling UI frames.\n\n- *Transform* `ui` the UI frame to move to the top.",
				signature: "(Transform ui) : void"
			},
		]
	},
	MoveFrameToBottom: {
		signatures: [
			{
				description: "Moves a UI frame (and all of its parents) below all sibling UI frames.\n\n- *Transform* `ui` the UI frame to move to the bottom.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseButtonFrame: {
		signatures: [
			{
				description: "Sets a button to be used as the game's pause button. Setting this will replace the default pause button in the top right corner (hiding the default UI).\n\n- *Transform* `ui` the button frame to set as the pause button.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseMenuFrame: {
		signatures: [
			{
				description: "Sets a UI frame to be the pause menu, replacing the default pause menu UI and functionality.\n\n- *Transform* `ui` the UI frame to set as the pause menu.",
				signature: "(Transform ui) : void"
			},
		]
	},
	ShowPauseMenuFrame: {
		signatures: [
			{
				description: "Show current pause menu\n\n",
				signature: "() : void"
			},
		]
	},
	HidePauseMenuFrame: {
		signatures: [
			{
				description: "",
				signature: "() : void"
			},
		]
	},
	SetPauseMenuCallback: {
		signatures: [
			{
				description: "This event is triggered when a custom pause menu is opened or closed. Setting this callback will overwrite the default pause menu functionality of stopping game time, so you will need to re-add that in your own implementation if desired.\n\n- *object* `callback` the callback function that is called when the pause menu is opened or closed.",
				signature: "(TypedCallback<bool> callback) : void"
			},
		]
	},
	SetPauseMenuFrameMusicButton: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseMenuFrameSoundButton: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseMenuFrameResumeButton: {
		signatures: [
			{
				description: "Sets the pause menu resume button. This button will exit the pause menu.\n\n- *Transform* `ui` the button to set as the resume button.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseMenuFrameQuitButton: {
		signatures: [
			{
				description: "Sets the pause menu quit button. This button will exit the game.\n\n- *Transform* `ui` the button to set as the quit button.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseMenuFrameRestartButton: {
		signatures: [
			{
				description: "Sets the pause menu restart button. This button will restart the game.\n\n- *Transform* `ui` the button to set as the restart button.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SetPauseMenuFramePlayLevelButton: {
		signatures: [
			{
				description: "Sets the pause menu play level button. This button will play the specified level, exiting the current one.\n\n- *Transform* `ui` the button to set as the play level button.\n- *string* `path` the level's path.\n- *string* `displayName` the name to display for the level.",
				signature: "(Transform ui, string path, string displayName) : void"
			},
		]
	},
	SetPauseMenuFrameSettingsButton: {
		signatures: [
			{
				description: "Sets the pause menu settings button. Note that the settings menu only appears in standalone builds--nothing will happen if this button is used in editor play mode.\n\n- *Transform* `ui` the button to set as the settings button.",
				signature: "(Transform ui) : void"
			},
		]
	},
	SuppressPauseMenuOnApplicationPause: {
		signatures: [
			{
				description: "Suppresses the pause menu on application pause. This is necessary if your game features in-game ads, as the ads screen will pause the application and show the pause menu by default.\n\n",
				signature: "() : void"
			},
		]
	},
	GetFramePosition3D: {
		signatures: [
			{
				description: "Returns the [3D Position](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3) of a UI frame. Similar to other UI getters, you may need to wait a frame after any UI adjustments to get the latest position.\n\n- *Transform* `ui` the button to get the position of.",
				signature: "(Transform ui) : Float3"
			},
		]
	},
	GetCanvasPositionFromWorldPosition: {
		signatures: [
			{
				description: "",
				signature: "(Float3 worldPosition) : Float3"
			},
		]
	},
	MoveFrameToPosition: {
		signatures: [
			{
				description: "",
				signature: "(Transform ui, Float3 canvasPosition, Offset offset) : void"
			},
		]
	},
	SetFrameAnimationLoops: {
		signatures: [
			{
				description: "Plays a given UI animation a specified number of loops.\n\n- *Tweener* `tweener` the UI animation.\n- *int* `loops` the number of loops to play. If loops is set to -1 it will loop infinitely, until stopped with [DCEI.StopAnimationLoops()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#stopanimationloops).\n- *string* `loopType` the type of loop. Options:\n```\nRestart - restarts animation from beginning for each loop.\nYoyo - animates forwards then backwards, alternating for each loop.\nIncremental - each loop is incrementally executed (useful for animating clock hands).\n```",
				signature: "(Tweener tweener, int loops, string loopType) : void"
			},
		]
	},
	StopFrameAnimationLoops: {
		signatures: [
			{
				description: "Stops an animation loop.\n\n- *Tweener* `tweener` the UI animation.\n- *bool* `waitAnimationComplete` if true, waits for the current animation to complete before stopping the loop.",
				signature: "(Tweener tweener, bool waitAnimationComplete) : void"
			},
		]
	},
	AnimateFrameScale: {
		signatures: [
			{
				description: "Animates a UI frame's scale over time.\n\n- <i>Transform</i> `ui` which frame to animate.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `start` the initial scale of the frame animation as `{x = 1, y = 1, z = 1}`.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `end` the final scale of the frame animation as `{x = 1, y = 1, z = 1}`.\n- <i>float</i> `duration` the duration of the animation.\n- <i>string</i> `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, Float3 start, Float3 end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameImageFillAmount: {
		signatures: [
			{
				description: "Animates a UI frame's background image fill. Requires a background image to be set, a background image color alone does not work.\n\n- *Transform* `ui` the UI frame to animate background image fill for.\n- *float* `start` the starting fill, from 0-1.\n- *float* `end` the ending fill, from 0-1.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float start, float end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameRotation: {
		signatures: [
			{
				description: "Animates a UI frame's rotation.\n\n- *Transform* `ui` the UI frame to animate the rotation for.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `start` the starting rotation.\n- *[Float3](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float3)* `end` the ending rotation.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, Float3 start, Float3 end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameAlpha: {
		signatures: [
			{
				description: "Animates a UI frame's alpha.\n\n- *Transform* `ui` the UI frame to animate the alpha for.\n- *float* `start` the starting alpha, from 0-1.\n- *float* `end` the ending alpha, from 0-1.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float start, float end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameHorizontalOffset: {
		signatures: [
			{
				description: "Animates a UI frame's horizontal offset.\n\n- *Transform* `ui` the UI frame to animate the horizontal offset for.\n- *float* `start` the starting offset.\n- *float* `end` the ending offset.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float start, float end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameVerticalOffset: {
		signatures: [
			{
				description: "Animates a UI frame's vertical offset.\n\n- *Transform* `ui` the UI frame to animate the vertical offset for.\n- *float* `start` the starting offset.\n- *float* `end` the ending offset.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float start, float end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameScrollPosition: {
		signatures: [
			{
				description: "Animates a scroll frame's scroll position. This function is for [HScrolls](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll) and [VScrolls](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll).\n\n- *Transform* `ui` the scroll frame to animate the scroll position for.\n- *float* `start` the starting position.\n- *float* `end` the ending position.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, float start, float end, float duration, string ease) : Tweener"
			},
		]
	},
	AnimateFrameScrollPosition2D: {
		signatures: [
			{
				description: "Animates a scroll frame's scroll position. This function is for [Scrolls](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll).\n\n- *Transform* `ui` the scroll frame to animate the scroll position for.\n- *[Float2](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2)* `start` the starting position.\n- *[Float2](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Types#float2)* `end` the ending position.\n- *float* `duration` the duration of the animation.\n- *string* `ease` the easing function to use for the animation. See https://easings.net/en for examples. Accepted values:\n\n  ```\n  Linear\n  InSine, OutSine, InOutSine\n  InQuad, OutQuad, InOutQuad\n  InCubic, OutCubic, InOutCubic\n  InQuart, OutQuart, InOutQuart\n  InQuint, OutQuint, InOutQuint\n  InExpo, OutExpo, InOutExpo\n  InCirc, OutCirc, InOutCirc\n  InElastic, OutElastic, InOutElastic\n  InBack, OutBack, InOutBack\n  InBounce, OutBounce, InOutBounce\n  Flash, InFlash, OutFlash, InOutFlash\n  ```",
				signature: "(Transform ui, Float2 start, Float2 end, float duration, string ease) : Tweener"
			},
		]
	},
	GetScreenSizeInPixel: {
		signatures: [
			{
				description: "Returns the screen size in pixels.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetScreenSafeAreaOffsetInPixel: {
		signatures: [
			{
				description: "Returns the screen safe area offset in pixels.\n\n",
				signature: "() : Float2"
			},
		]
	},
	GetScreenSafeAreaSizeInPixel: {
		signatures: [
			{
				description: "Returns the screen safe area in pixels.\n\n",
				signature: "() : Float2"
			},
		]
	},
	IsAdsReady: {
		signatures: [
			{
				description: "Returns true if ads are ready.\n\n",
				signature: "() : bool"
			},
		]
	},
	ShowAds: {
		signatures: [
			{
				description: "Attempts to show ads in published mobile and web games. If successful, the first parameter of the callback function will return true. This can be simulated in [Play Settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings).\n\n  - <i>object</i> `callback` this callback function is called once ShowAds() has resolved. If watching ads was successful, the first parameter of this callback function will return true.\n  - *bool* `fallbackToUnityAds` if true, uses unity ads as a fallback.",
				signature: "(TypedCallback<bool> callback, bool fallbackToUnityAds) : void"
			},
		]
	},
	IsOnline: {
		signatures: [
			{
				description: "Returns true if the user currently has internet access. This can be simulated in [Play Settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings).\n\n",
				signature: "() : bool"
			},
		]
	},
	IsDev: {
		signatures: [
			{
				description: "Returns true if the user currently has developer access. This can be simulated in [Play Settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings).\n\n",
				signature: "() : bool"
			},
		]
	},
	ShowSettings: {
		signatures: [
			{
				description: "Show the game settings menu. Only works on mobile.\n\n",
				signature: "() : void"
			},
		]
	},
	GetSaveDataHistory: {
		signatures: [
			{
				description: "Attempts to fetch the player's save history. If successful, the callback will return with the save history as a table as its first parameter.\n\n- <i>int</i> `count` the number of save data instances to include in the callback table, with the most recent saves returned first. Max 10.\n- <i>object</i> `callback` the callback function to handle the returned save data instances.",
				signature: "(int count, TypedCallback<object> callback) : void"
			},
		]
	},
	ResetSavedMapDataByIndex: {
		signatures: [
			{
				description: "Attempts to resets the saved map data at the given index.\n\n- *int* `index` the saved map data index to reset.",
				signature: "(int index) : void"
			},
		]
	},
	GetMail: {
		signatures: [
			{
				description: "Attempts to fetch the player's mail. If successful, the callback will return with the save history as a table as its first parameter.\n\n- *object* `callback` the callback function to handle the returned mail.\n- *bool* `forceFetch` if true, forces a fetch.",
				signature: "(TypedCallback<object> callback, bool forceFetch) : void"
			},
		]
	},
	DeleteMail: {
		signatures: [
			{
				description: "Attempts to delete the mail with the given ID.\n\n- *int* `instanceId` the ID of the mail to delete.",
				signature: "(int instanceId) : void"
			},
		]
	},
	ScheduleNotification: {
		signatures: [
			{
				description: "Schedules a notification and returns the ID of said notification. Only works on mobile.\n\n- *string* `title` the title of the notification.\n- *string* `body` the body text of the notification.\n- *double* `timeInSeconds` the duration to wait before triggering the notification.",
				signature: "(string title, string body, double timeInSeconds) : int"
			},
		]
	},
	CancelNotification: {
		signatures: [
			{
				description: "Cancels a notification from the given id. Only works on mobile.\n\n- *int* `id` the ID of the notification to cancel.",
				signature: "(int id) : void"
			},
		]
	},
	GetLastNotificationId: {
		signatures: [
			{
				description: "Returns the last notification ID. Only works on mobile.\n\n",
				signature: "() : object"
			},
		]
	},
	ShowSendSMS: {
		signatures: [
			{
				description: "Shows the SMS invitation screen. Only works on mobile or web builds.\n\n- *int* `platform` the platform used to send the SMS. Use 1 for Android and 2 for iOS.",
				signature: "(int platform) : void"
			},
		]
	},
	RestartApplication: {
		signatures: [
			{
				description: "Restarts the application. Only works on mobile.\n\n",
				signature: "() : void"
			},
		]
	},
	OpenUrl: {
		signatures: [
			{
				description: "Opens a web url in the user's default browser.\n\n- *string* `url` the url to open.",
				signature: "(string url) : void"
			},
		]
	},
	RequestAppStoreReview: {
		signatures: [
			{
				description: "Requests an app store review. Only works on iOS devices.\n\n",
				signature: "() : void"
			},
		]
	},
	RequestInAppReview: {
		signatures: [
			{
				description: "Requests an in-app review. Only works on iOS devices.\n\n- *Action* `successCallback` the action that is taken on a successful review.\n- *Action* `failureCallback` the action that is taken on a failed review.",
				signature: "(Action successCallback, Action failureCallback) : void"
			},
		]
	},
	GetServerTime: {
		signatures: [
			{
				description: "Attempts to return the server time as the first parameter of a callback function.\n\n- *object* `callback` the callback function that handles the server time.",
				signature: "(TypedCallback<int> callback) : void"
			},
		]
	},
	GetUserId: {
		signatures: [
			{
				description: "Returns the player's internal user ID. This can be simulated in [Play Settings](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings).\n\n",
				signature: "() : string"
			},
		]
	},
	GetUserName: {
		signatures: [
			{
				description: "Returns the player's username.\n\n",
				signature: "() : string"
			},
		]
	},
	GetUserTag: {
		signatures: [
			{
				description: "Returns the player's tag.\n\n",
				signature: "() : string"
			},
		]
	},
	WildCastleCreateGuild: {
		signatures: [
			{
				description: "",
				signature: "(string guildName, TypedCallback prepareCallback, TypedCallback<object> resultCallback) : void"
			},
		]
	},
	WildCastleLeaveGuild: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastlePullGuild: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleSearchGuild: {
		signatures: [
			{
				description: "",
				signature: "(string guildNameOrTag, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleApplyForGuild: {
		signatures: [
			{
				description: "",
				signature: "(string guildId, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastlePullGuildApplicants: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleResponseToJoinGuild: {
		signatures: [
			{
				description: "",
				signature: "(string targetPlayerUuid, bool accept, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleKickOutGuildMember: {
		signatures: [
			{
				description: "",
				signature: "(string targetPlayerUuid, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleUpdateGuildSettings: {
		signatures: [
			{
				description: "",
				signature: "(string announcement, int guildJoinType, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleUpdateGuildBadge: {
		signatures: [
			{
				description: "",
				signature: "(int background, int pattern, int icon, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleUpdatePlayerBadge: {
		signatures: [
			{
				description: "",
				signature: "(int background, int pattern, int icon, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastlePostContribution: {
		signatures: [
			{
				description: "",
				signature: "(int contribution, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastlePromoteGuildMember: {
		signatures: [
			{
				description: "",
				signature: "(string targetPlayerUuid, TypedCallback<object> callback) : void"
			},
		]
	},
	WildCastleDemoteGuildMember: {
		signatures: [
			{
				description: "",
				signature: "(string targetPlayerUuid, TypedCallback<object> callback) : void"
			},
		]
	},
	GetLeaderBoardScore: {
		signatures: [
			{
				description: "Attempts to fetch the leaderboard score for the player as the first parameter in the callback function.\n\n- *string* `type` the leaderboard score to fetch.\n- *object* `callback` the callback function to handle the score.",
				signature: "(string type, TypedCallback<object> callback) : void"
			},
		]
	},
	GetLeaderBoardScoreList: {
		signatures: [
			{
				description: "Attempts to fetch the leaderboard score list as the first parameter in the callback function, from the given parameters.\n\n- *string* `type` the leaderboard score to fetch.\n- *int* `skip` the number of entries to skip.\n- *int* `limit` the number of entries to return after the skip.\n- *object* `callback` the callback function to handle the score list.",
				signature: "(string type, int skip, int limit, TypedCallback<object> callback) : void"
			},
		]
	},
	GetLeaderBoardSurroundingUsers: {
		signatures: [
			{
				description: "Attempts to fetch the leaderboard scores for the current player and the users surrounding them, as the first parameter of the callback function.\n\n- *string* `type` the leaderboard to fetch from.\n- *int* `count` the number of users to return, including the player themselves.\n- *object* `callback` the callback function to handle the score list.",
				signature: "(string type, int count, TypedCallback<object> callback) : void"
			},
		]
	},
	GetLeaderBoardUserScores: {
		signatures: [
			{
				description: "",
				signature: "(string type, List<string> uuids, TypedCallback<object> callback) : void"
			},
		]
	},
	InitializeInAppPurchaseWithProductId: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<string> purchaseCallback, List<string> productIds, TypedCallback<bool> initializationCallback) : void"
			},
		]
	},
	InitializeInAppPurchaseWithProductData: {
		signatures: [
			{
				description: "",
				signature: "(TypedCallback<string> purchaseCallback, CustomIapProductData customIapProductData, TypedCallback<bool> initializationCallback) : void"
			},
		]
	},
	PurchaseIapProduct: {
		signatures: [
			{
				description: "Begin the purchase of an in-app product. If successful, it will call the `InitializeInAppPurchase` from `DCEI.InitializeInAppPurchase()` with the product id as the first parameter.\n\n- *string* `productId` the ID of the product to be purchased.",
				signature: "(string productId) : void"
			},
		]
	},
	GetIapProductLocalizedPrice: {
		signatures: [
			{
				description: "Returns the in-app product's localized price, given its ID.\n\n- *string* `productId` the ID of the product to return the localized price of.",
				signature: "(string productId) : string"
			},
		]
	},
	PostLeaderBoardScore: {
		signatures: [
			{
				description: "Attempts to post the player's score to the given leaderboard.\n\n- *string* `type` the leaderboard to post to.\n- *double* `score` the score to post.\n- *string* `payload` any additional information.\n- *int* `spentGems` the amount of gems spent as part of an anti-cheat measure.\n- *object* `callback` the callback function that handles a return. Passes the user's leaderboard score as per [GetLeaderBoardScore()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Service0#getleaderboardscore) as a parameter.",
				signature: "(string type, double score, string payload, int spentGems, TypedCallback<object> callback) : void"
			},
		]
	},
	SetUserName: {
		signatures: [
			{
				description: "Attempts to set a player's username.\n\n- *string* `name` the new username to assign to the player.\n- *object* `callback` the callback function that is run after the name is changed. Passes the number of times the player has changed their username as a parameter.",
				signature: "(string name, TypedCallback<int> callback) : void"
			},
		]
	},
	GetCardDamageStats: {
		signatures: [
			{
				description: "Returns a table containing the card damage stats.\n\n",
				signature: "() : object"
			},
		]
	},
	ResetCardDamageStats: {
		signatures: [
			{
				description: "Resets the card damage stats.\n\n",
				signature: "() : void"
			},
		]
	},
	TriggerOnFocusChange: {
		signatures: [
			{
				description: "This triggers the callback function on focus change (for the game window).\n\n- *object* `callback` the callback function that is run.",
				signature: "(TypedCallback<bool> callback) : void"
			},
		]
	},
	GarbageCollect: {
		signatures: [
			{
				description: "Runs the garbage collector.\n\n",
				signature: "() : void"
			},
		]
	},
	GetLuaMemorySize: {
		signatures: [
			{
				description: "Returns the lua memory size.\n\n",
				signature: "() : int"
			},
		]
	},
	GetLevelDataLoadingTime: {
		signatures: [
			{
				description: "Returns the level data loading time.\n\n",
				signature: "() : double"
			},
		]
	},
	Wait: {
		signatures: [
			{
				description: "Waits for the given amount of time. Note that Wait cannot be used inside [simple](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit0#triggeraddunitspawnevent) callback functions or main body.\n\n- *float* `time` the amount of time to wait.\n- *bool* `useRealTime` if true, uses real time.",
				signature: "(float time, bool useRealTime) : void"
			},
		]
	},
	Platform: {
		description: "Returns the platform that the game is played on as one of the following string values:\n- WindowsPlayer\n- WebGLPlayer\n- Android\n- IPhonePlayer"
	},
	UnitAny: {
		description: "Returns an any unit, useful for binding generic trigger events."
	},
	TriggeringUnit: {
		description: "Returns the triggering unit."
	},
	TriggeringEffectContext: {
		description: "Returns the triggering effect's effect context."
	},
	TriggeringEffectId: {
		description: "Returns the triggering effect's id."
	},
	TriggeringEffectName: {
		description: "Returns the triggering effect's name."
	},
	TriggeringEffectIsCritical: {
		description: ""
	},
	TriggeringAbilityId: {
		description: "Returns the triggering ability's id."
	},
	TriggeringAbilityName: {
		description: "Returns the triggering ability's name."
	},
	TriggeringWeaponId: {
		description: "Returns the triggering weapon's id."
	},
	TriggeringWeaponName: {
		description: "Return the triggering weapon's name."
	},
	TriggeringBehaviorId: {
		description: "Return the triggering behavior's id."
	},
	TriggeringBehaviorName: {
		description: "Returns the triggering behavior's name."
	},
	TriggeringRegion: {
		description: "Returns the triggering region."
	},
	RegionAny: {
		description: "Returns an any region, useful for binding generic trigger events."
	},
	TriggeringJoystickAxes: {
		description: "Returns the triggering joystick axes."
	},
	TriggeringJoystickId: {
		description: "Returns the triggering joystick's id."
	},
	TriggeringJoystickButtonId: {
		description: "Return the triggering joystick button's id."
	},
	TriggeringJoystickButtonEventType: {
		description: "Returns the trigger joystick button event type. Button event 0 is for ButtonDown, event 1 is for ButtonUp."
	},
	TriggeringPlayerId: {
		description: "Returns the triggering player's id."
	},
};