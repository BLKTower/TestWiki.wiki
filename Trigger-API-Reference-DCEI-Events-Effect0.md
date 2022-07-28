<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Events\Effect](#trigger-api-referencedcei-eventseffect)
  * [void TriggerAddEffectEvent(string effectName, TypedCallback\<EffectContext> trigger, bool simple)](#void-triggeraddeffecteventstring-effectname-typedcallbackeffectcontext-trigger-bool-simple)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Events\Effect {Trigger-API-ReferenceDCEI-EventsEffect}

[](overview-start)

[](overview-end)

## void TriggerAddEffectEvent(string effectName, TypedCallback\<EffectContext> trigger, bool simple) {void-TriggerAddEffectEventstring-effectName-TypedCallbackEffectContext-trigger-bool-simple}
```cs
void TriggerAddEffectEvent(string effectName, TypedCallback<EffectContext> trigger, bool simple)
```
#### Description
[](description-start)
This event is triggered when an effect occurs. Use [TriggeringEffectName](Trigger-API-Reference-DCEI-Variables#triggeringeffectname) and [TriggeringEffectContext](Trigger-API-Reference-DCEI-Variables#triggeringeffectcontext) to get the name and context of the effect. This function can also pass the effect context as a parameter to the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `effectName` the name of the effect which triggers the event.
- *object* `trigger` the callback function that is run when the event is triggered.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not use DCEI.Wait().
[](parameters-end)

#### Callback Parameters
- *EffectContext* `effect_context`

[](callback-parameters-start)

[](callback-parameters-end)

#### Example Usage
[](example-usage-start)
```LUA
function OnDoNothing(effect_context)
    local context = DCEI.TriggeringEffectContext
    local caster_name = DCEI.UnitName(context.caster)
    local source_name = DCEI.UnitName(context.source)
    local target_name = DCEI.UnitName(context.target)

    DCEI.LogMessage(caster_name .. " did nothing to " .. target_name .. " via " .. source_name .. ".")
end

DCEI.TriggerAddEffectEvent("DoNothing", OnDoNothing, true)
```
[](example-usage-end)

[](extra-section-start)
#### Related

- [TriggeringEffectContext](Trigger-API-Reference-DCEI-Variables#triggeringeffectcontext)
- [TriggeringEffectId](Trigger-API-Reference-DCEI-Variables#triggeringeffectid)
- [TriggeringEffectName](Trigger-API-Reference-DCEI-Variables#triggeringeffectname)
[](extra-section-end)

