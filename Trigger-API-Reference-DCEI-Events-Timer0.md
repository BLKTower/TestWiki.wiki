<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Events\Timer](#trigger-api-referencedcei-eventstimer)
  * [void TriggerAddTimerEventElapsed(TypedCallback trigger, float time, bool useRealTime, bool simple)](#void-triggeraddtimereventelapsedtypedcallback-trigger-float-time-bool-userealtime-bool-simple)
  * [void OnMapStart(TypedCallback trigger)](#void-onmapstarttypedcallback-trigger)
  * [void TriggerAddTimerEventPeriodic(TypedCallback trigger, float period, int lifeCount, bool useRealTime, bool simple)](#void-triggeraddtimereventperiodictypedcallback-trigger-float-period-int-lifecount-bool-userealtime-bool-simple)
  * [void TriggerAddTimerEventPeriodicIndefinite(TypedCallback trigger, float period, bool useRealTime, bool simple)](#void-triggeraddtimereventperiodicindefinitetypedcallback-trigger-float-period-bool-userealtime-bool-simple)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Events\Timer {Trigger-API-ReferenceDCEI-EventsTimer}

[](overview-start)

[](overview-end)

## void TriggerAddTimerEventElapsed(TypedCallback trigger, float time, bool useRealTime, bool simple) {void-TriggerAddTimerEventElapsedTypedCallback-trigger-float-time-bool-useRealTime-bool-simple}
```cs
void TriggerAddTimerEventElapsed(TypedCallback trigger, float time, bool useRealTime, bool simple)
```
#### Description
[](description-start)
This event triggers when the timer has elapsed.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the callback function that is run when the event is triggered.
- *float* `time` the amount of time the timer runs for.
- *bool* `useRealTime` if true, uses real time instead of game time.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all. 
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.TriggerAddTimerEventElapsed(OnTimer, 5, false, true)

function OnTimer()
    DCEI.LogMessage("Timer Ended")
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void OnMapStart(TypedCallback trigger) {void-OnMapStartTypedCallback-trigger}
```cs
void OnMapStart(TypedCallback trigger)
```
#### Description
[](description-start)
This event triggers on map start.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the callback function that is run when the event is triggered.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.OnMapStart(A)

function A()
    DCEI.LogMessage("A")
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddTimerEventPeriodic(TypedCallback trigger, float period, int lifeCount, bool useRealTime, bool simple) {void-TriggerAddTimerEventPeriodicTypedCallback-trigger-float-period-int-lifeCount-bool-useRealTime-bool-simple}
```cs
void TriggerAddTimerEventPeriodic(TypedCallback trigger, float period, int lifeCount, bool useRealTime, bool simple)
```
#### Description
[](description-start)
This event triggers periodically on a timer, for the given number of times.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the callback function that is run when the event is triggered.
- *float* `period` the amount of time between each trigger call.
- *int* `lifeCount` the number of times the trigger is called.
- *bool* `useRealTime` if true, uses real time instead of game time.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function A()
    DCEI.LogMessage("A")
end

DCEI.TriggerAddTimerEventPeriodic(A, 1, 15, false, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void TriggerAddTimerEventPeriodicIndefinite(TypedCallback trigger, float period, bool useRealTime, bool simple) {void-TriggerAddTimerEventPeriodicIndefiniteTypedCallback-trigger-float-period-bool-useRealTime-bool-simple}
```cs
void TriggerAddTimerEventPeriodicIndefinite(TypedCallback trigger, float period, bool useRealTime, bool simple)
```
#### Description
[](description-start)
This event triggers periodically on a timer, for an indefinite number of times.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `trigger` the callback function that is run when the event is triggered.
- *float* `period` the amount of time between each trigger call.
- *bool* `useRealTime` if true, uses real time instead of game time.
- *bool* `simple` this flag reduces overhead by preventing the usage of DCEI.Wait() within the trigger. You should only set this to true if the trigger does not utilize DCEI.Wait() at all.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function A()
    DCEI.LogMessage("A")
end

DCEI.TriggerAddTimerEventPeriodicIndefinite(A, 1, false, true)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

