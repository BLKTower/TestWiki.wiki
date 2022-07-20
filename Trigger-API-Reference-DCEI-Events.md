<table ><tbody ><tr></tr><tr><td><details>
  <summary><b>Table of Contents</b></summary><hr>

  * [Trigger API Reference\DCEI Events](#trigger-api-referencedcei-events)
    + [Event Functions](#eventfunctions)
    + [Ability](#Ability)
    + [Behavior](#Behavior)
    + [Effect](#Effect)
    + [Input](#input)
    + [Region](#region)
    + [Timer](#timer)
    + [Tower Defense](#tower-defense)
    + [Unit](#Unit)
    + [Weapon](#Weapon)
</details></td></tr></tbody></table>

***
# [Trigger API Reference](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference)\\[DCEI Events](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events)


## Event Functions
```
Unit UnitAny
Unit UnitNull

Unit TriggeringUnit
int TriggeringButtonIndex
int TriggeringWaveId
string TriggeringWaveStatus
int TriggeringAbilityId
string TriggeringAbilityName
int TriggeringBehaviorId
string TriggeringBehaviorName
int TriggeringEffectId
string TriggeringEffectName
Float2 TriggeringJoystickAxes
int TriggeringJoystickButtonId -- corresponds to buttonId input into TriggerAddJoystickButtonEvent
int TriggeringJoystickButtonEventType --index 0 is ButtonDown, index 1 is ButtonUp
int TriggeringPlayerId
Region TriggeringRegion
```

## [Ability](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Ability)
  + [TriggerAddActivateAbilityEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Ability#triggeraddactivateabilityevent)
  + [TriggerAddCastAbilityEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Ability#triggeraddcastabilityevent)
  + [TriggerAddDeactivateAbilityEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Ability#triggeradddeactivateabilityevent)
  + [TriggerAddUnitAbilityOnOffEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Ability#triggeraddunitabilityonoffevent)
  + [TriggerAddUseAbilityEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Ability#triggeradduseabilityevent)

## [Behavior](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Behavior)
  + [TriggerAddBehaviorAddEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Behavior#triggeraddbehavioraddevent)
  + [TriggerAddBehaviorExpireEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Behavior#triggeraddbehaviorexpireevent)

## [Effect](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Effect)
  + [TriggerAddEffectEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Effect#triggeraddeffectevent)

## [Input](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input)
  + [TriggerAddJoystickButtonEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickbuttonevent)
  + [TriggerAddJoystickEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickevent)
  + [TriggerAddJoystickEventWithJoystickOptions()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickeventwithjoystickoptions)
  + [TriggerAddJoystickReleaseEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickreleaseevent)
  + [TriggerAddJoystickReleaseEventWithId()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickreleaseeventwithid)
  + [TriggerAddMappedKeyDownEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddmappedkeydownevent)
  + [TriggerAddMouseDownEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddmousedownevent)
  + [TriggerAddMouseUpEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddmouseupevent)
  + [TriggerAddTextCommandEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddtextcommandevent)
  + [TriggerAddTouchDownEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddtouchdownevent)
  + [TriggerAddTouchUpEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Input#triggeraddtouchupevent)

## [Region](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Region)
  + [TriggerAddUnitEnterRegionEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Region#triggeraddunitenterregionevent)
  + [TriggerAddUnitLeaveRegionEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Region#triggeraddunitleaveregionevent)

## [Timer](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Timer)
  + [TriggerAddTimerEventElapsed()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Timer#triggeraddtimereventelapsed)
  + [TriggerAddTimerEventPeriodic()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Timer#triggeraddtimereventperiodic)
  + [TriggerAddTimerEventPeriodicIndefinite()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Timer#triggeraddtimereventperiodicindefinite)

## [Tower Defense](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Tower-Defense)
  + [TriggerAddCallWaveEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Tower-Defense#triggeraddcallwaveevent)
  + [TriggerAddWaveStatusChangeEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Tower-Defense#triggeraddwavestatuschangeevent)

## [Unit](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit)
  + [TriggerAddOnUnitIdleEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddonunitidleevent)
  + [TriggerAddUnitCriticalDamageEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitcriticaldamageevent)
  + [TriggerAddUnitDamageEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdamageevent)
  + [TriggerAddUnitDeselectedEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdeselectedevent)
  + [TriggerAddUnitDiedEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdiedevent)
  + [TriggerAddUnitHealEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunithealevent)
  + [TriggerAddUnitMoveCommandEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitmovecommandevent)
  + [TriggerAddUnitRemovedEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitremovedevent)
  + [TriggerAddUnitSelectedEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitselectedevent)
  + [TriggerAddUnitSpawnEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitspawnevent)

## [Weapon](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Weapon)
  + [TriggerAddUseWeaponEvent()](https://github.com/crunchystudio/editor-wiki/wiki/Trigger-API-Reference-DCEI-Events-Weapon#triggeradduseweaponevent)
