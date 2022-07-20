<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Events\Player](#trigger-api-referencedcei-eventsplayer)
  * [void TriggerAddOnGoldChangeEvent(TypedCallback<int, int> trigger)](#void-triggeraddongoldchangeeventtypedcallback<int-int>-trigger)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Events\Player

[](overview-start)

[](overview-end)

## void TriggerAddOnGoldChangeEvent(TypedCallback<int, int> trigger)
```cs
void TriggerAddOnGoldChangeEvent(TypedCallback<int, int> trigger)
```
#### Description
[](description-start)
This event triggers when the player's gold changes. This function can also pass the player gaining gold and the net change in gold as parameters to the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the callback function that is run when the event is triggered. [DCEI.TriggeringPlayerId](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Variables#triggeringplayerid) will not get the triggering player ID.
[](parameters-end)

#### Callback Parameters
- *Int32* `player_id`
- *Int32* `amount`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnGoldChange(player, net_difference)
    local value = DCEI.GetGold(player)
    DCEI.LogMessage("> player [" .. tostring(player) .. "] gold = " .. tostring(value) .. " (net difference: " .. net_difference .. ")")
end

DCEI.TriggerAddOnGoldChangeEvent(OnGoldChange)
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [AddGold()](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Functions-Player0#addgold)
- [SetGold()](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Functions-Player0#setgold)
- [GetGold()](https://github.com/crunchystudio/editor-wiki//wiki/Trigger-API-Reference-DCEI-Functions-Player0#getgold)
[](extra-section-end)

