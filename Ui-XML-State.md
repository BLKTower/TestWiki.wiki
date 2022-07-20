<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\State](#ui-xml-referencestate)
  * [name](#name)
  * [numberValue](#numbervalue)
  * [stringValue](#stringvalue)
  * [booleanValue](#booleanvalue)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\State

[](overview-start)

Define a UI state. Often used with `bind` properties. The value can be changed based on events or lua scripts.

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
Example lua script to modify a state's value:
```lua
local state = DCEI.GetXmlUiState(text_ui)

-- updates any lua state conditions defined in the XML element that use the `mode` state
state.mode = "default"
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149570650-800a26e7-615f-4cf6-8ed4-7b21344e5a6b.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [GetXmlUiState()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#getxmluistate)
[](extra-section-end)

[](overview-end)

Define a UI state

**This frame cannot have child frame.**

**This frame doesn't support common attributes.**

## [](State.name)name
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The name of the UI state. Used to identify the state when binding properties or updated the value.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<State name="enable" booleanValue="false" />
```
Lua script to modify the state's value:
```lua
local state = DCEI.GetXmlUiState(xml)
state.enable = "true"
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](State.numberValue)numberValue
**Value type: `number`**

[](manual-wiki-start)

#### Description
[](description-start)
The number value of the UI state.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<State name="size" numberValue="100" />
```
Lua script to modify the state's value:
```lua
local state = DCEI.GetXmlUiState(xml)
state.size = "500"
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](State.stringValue)stringValue
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The string value of the UI state.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<State name="text" stringValue="Placeholder Text" />
```
Lua script to modify the state's value:
```lua
local state = DCEI.GetXmlUiState(xml)
state.text = "Still Placeholder Text"
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

## [](State.booleanValue)booleanValue
**Value type: `boolean`**

[](manual-wiki-start)

#### Description
[](description-start)
The boolean value of the UI state.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<State name="enable" booleanValue="false" />
```
Lua script to modify the state's value:
```lua
local state = DCEI.GetXmlUiState(xml)
state.enable = "true"
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- None.
[](extra-section-end)

[](manual-wiki-end)

