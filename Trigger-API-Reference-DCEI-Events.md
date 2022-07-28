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
# [Trigger API Reference](Trigger-API-Reference)\\[DCEI Events](Trigger-API-Reference-DCEI-Events)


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

## [Ability](Trigger-API-Reference-DCEI-Events-Ability)
  + [TriggerAddActivateAbilityEvent()](Trigger-API-Reference-DCEI-Events-Ability#triggeraddactivateabilityevent)
  + [TriggerAddCastAbilityEvent()](Trigger-API-Reference-DCEI-Events-Ability#triggeraddcastabilityevent)
  + [TriggerAddDeactivateAbilityEvent()](Trigger-API-Reference-DCEI-Events-Ability#triggeradddeactivateabilityevent)
  + [TriggerAddUnitAbilityOnOffEvent()](Trigger-API-Reference-DCEI-Events-Ability#triggeraddunitabilityonoffevent)
  + [TriggerAddUseAbilityEvent()](Trigger-API-Reference-DCEI-Events-Ability#triggeradduseabilityevent)

## [Behavior](Trigger-API-Reference-DCEI-Events-Behavior)
  + [TriggerAddBehaviorAddEvent()](Trigger-API-Reference-DCEI-Events-Behavior#triggeraddbehavioraddevent)
  + [TriggerAddBehaviorExpireEvent()](Trigger-API-Reference-DCEI-Events-Behavior#triggeraddbehaviorexpireevent)

## [Effect](Trigger-API-Reference-DCEI-Events-Effect)
  + [TriggerAddEffectEvent()](Trigger-API-Reference-DCEI-Events-Effect#triggeraddeffectevent)

## [Input](Trigger-API-Reference-DCEI-Events-Input)
  + [TriggerAddJoystickButtonEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickbuttonevent)
  + [TriggerAddJoystickEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickevent)
  + [TriggerAddJoystickEventWithJoystickOptions()](Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickeventwithjoystickoptions)
  + [TriggerAddJoystickReleaseEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickreleaseevent)
  + [TriggerAddJoystickReleaseEventWithId()](Trigger-API-Reference-DCEI-Events-Input#triggeraddjoystickreleaseeventwithid)
  + [TriggerAddMappedKeyDownEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddmappedkeydownevent)
  + [TriggerAddMouseDownEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddmousedownevent)
  + [TriggerAddMouseUpEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddmouseupevent)
  + [TriggerAddTextCommandEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddtextcommandevent)
  + [TriggerAddTouchDownEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddtouchdownevent)
  + [TriggerAddTouchUpEvent()](Trigger-API-Reference-DCEI-Events-Input#triggeraddtouchupevent)

## [Region](Trigger-API-Reference-DCEI-Events-Region)
  + [TriggerAddUnitEnterRegionEvent()](Trigger-API-Reference-DCEI-Events-Region#triggeraddunitenterregionevent)
  + [TriggerAddUnitLeaveRegionEvent()](Trigger-API-Reference-DCEI-Events-Region#triggeraddunitleaveregionevent)

## [Timer](Trigger-API-Reference-DCEI-Events-Timer)
  + [TriggerAddTimerEventElapsed()](Trigger-API-Reference-DCEI-Events-Timer#triggeraddtimereventelapsed)
  + [TriggerAddTimerEventPeriodic()](Trigger-API-Reference-DCEI-Events-Timer#triggeraddtimereventperiodic)
  + [TriggerAddTimerEventPeriodicIndefinite()](Trigger-API-Reference-DCEI-Events-Timer#triggeraddtimereventperiodicindefinite)

## [Tower Defense](Trigger-API-Reference-DCEI-Events-Tower-Defense)
  + [TriggerAddCallWaveEvent()](Trigger-API-Reference-DCEI-Events-Tower-Defense#triggeraddcallwaveevent)
  + [TriggerAddWaveStatusChangeEvent()](Trigger-API-Reference-DCEI-Events-Tower-Defense#triggeraddwavestatuschangeevent)

## [Unit](Trigger-API-Reference-DCEI-Events-Unit)
  + [TriggerAddOnUnitIdleEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddonunitidleevent)
  + [TriggerAddUnitCriticalDamageEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitcriticaldamageevent)
  + [TriggerAddUnitDamageEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdamageevent)
  + [TriggerAddUnitDeselectedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdeselectedevent)
  + [TriggerAddUnitDiedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitdiedevent)
  + [TriggerAddUnitHealEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunithealevent)
  + [TriggerAddUnitMoveCommandEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitmovecommandevent)
  + [TriggerAddUnitRemovedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitremovedevent)
  + [TriggerAddUnitSelectedEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitselectedevent)
  + [TriggerAddUnitSpawnEvent()](Trigger-API-Reference-DCEI-Events-Unit#triggeraddunitspawnevent)

## [Weapon](Trigger-API-Reference-DCEI-Events-Weapon)
  + [TriggerAddUseWeaponEvent()](Trigger-API-Reference-DCEI-Events-Weapon#triggeradduseweaponevent)
