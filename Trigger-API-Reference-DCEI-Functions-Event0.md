<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Event](#trigger-api-referencedcei-functionsevent)
  * [void Event.Log(string key, object table)](#void-eventlogstring-key-object-table)
  * [void Event.SetUserProperty(string key, object value)](#void-eventsetuserpropertystring-key-object-value)
  * [void Event.SetGameState(string state)](#void-eventsetgamestatestring-state)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Event {Trigger-API-ReferenceDCEI-FunctionsEvent}

[](overview-start)
Used for live game analytics.
Notes: there are some restrictions on event names, parameter names, and values:
- Event and parameter names must be between 2 and 40 characters,
- Event and parameter names must consist of alphanumeric characters, underscores (_), or spaces,
- Parameter value must be less than 100 characters.
[](overview-end)

## void Event.Log(string key, object table) {void-EventLogstring-key-object-table}
```cs
void Event.Log(string key, object table)
```
#### Description
[](description-start)
Logs an event.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `key` the key for the event.
- *object* `table` a table with the event data.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local key = "Stats"
local table = {
  health = DCEI.GetHealth(unit),
  shield = DCEI.GetShield(unit),
  mana = DCEI.GetMana(unit)
}

DCEI.Event.Log(key, table)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void Event.SetUserProperty(string key, object value) {void-EventSetUserPropertystring-key-object-value}
```cs
void Event.SetUserProperty(string key, object value)
```
#### Description
[](description-start)
Logs a user property.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `key` the key for the user property.
- *object* `value` the value for the user property.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local key = "level"
local value = 10

DCEI.Event.SetUserProperty(key, value)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void Event.SetGameState(string state) {void-EventSetGameStatestring-state}
```cs
void Event.SetGameState(string state)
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

