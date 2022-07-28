<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Log](#trigger-api-referencedcei-functionslog)
  * [void LogMessage(string message)](#void-logmessagestring-message)
  * [void LogWarning(string message)](#void-logwarningstring-message)
  * [void LogError(string message)](#void-logerrorstring-message)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Log {Trigger-API-ReferenceDCEI-FunctionsLog}

[](overview-start)

[](overview-end)

## void LogMessage(string message) {void-LogMessagestring-message}
```cs
void LogMessage(string message)
```
#### Description
[](description-start)
Prints the given message to the [Play Settings Log](Data-Play-Settings). Useful for debugging.
[](description-end)

#### Parameters
[](parameters-start)
- <string> `message` The string to output.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogMessage("Hello" .. "World")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [core.Dump()](Trigger-API-Reference-Core-Functions#dump)
- [core.logDump()](Trigger-API-Reference-Core-Functions#logdump)
[](extra-section-end)

## void LogWarning(string message) {void-LogWarningstring-message}
```cs
void LogWarning(string message)
```
#### Description
[](description-start)
Similar to [LogMessage()](Trigger-API-Reference-DCEI-Functions-Log0#logmessage), but the output text color is orange.
[](description-end)

#### Parameters
[](parameters-start)
- <string> `message` The string to output.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogWarning("Hello" .. "World")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [core.Dump()](Trigger-API-Reference-Core-Functions#dump)
- [core.logDump()](Trigger-API-Reference-Core-Functions#logdump)
[](extra-section-end)

## void LogError(string message) {void-LogErrorstring-message}
```cs
void LogError(string message)
```
#### Description
[](description-start)
Similar to [LogMessage()](Trigger-API-Reference-DCEI-Functions-Log0#logmessage), but the output text color is red.
[](description-end)

#### Parameters
[](parameters-start)
- <string> `message` The string to output.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.LogError("Hello" .. "World")
```
[](example-usage-end)

[](extra-section-start)
#### Related
- [core.Dump()](Trigger-API-Reference-Core-Functions#dump)
- [core.logDump()](Trigger-API-Reference-Core-Functions#logdump)
[](extra-section-end)

