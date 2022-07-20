<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Log](#trigger-api-referencedcei-functionslog)
  * [void LogMessage(string message)](#void-logmessagestring-message)
  * [void LogWarning(string message)](#void-logwarningstring-message)
  * [void LogError(string message)](#void-logerrorstring-message)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Log

[](overview-start)

[](overview-end)

## void LogMessage(string message)
```cs
void LogMessage(string message)
```
#### Description
[](description-start)
Prints the given message to the [Play Settings Log](https://github.com/crunchystudio/editor-wiki/wiki/Data-Play-Settings). Useful for debugging.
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
- [core.Dump()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-Core-Functions#dump)
- [core.logDump()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-Core-Functions#logdump)
[](extra-section-end)

## void LogWarning(string message)
```cs
void LogWarning(string message)
```
#### Description
[](description-start)
Similar to [LogMessage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Log0#logmessage), but the output text color is orange.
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
- [core.Dump()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-Core-Functions#dump)
- [core.logDump()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-Core-Functions#logdump)
[](extra-section-end)

## void LogError(string message)
```cs
void LogError(string message)
```
#### Description
[](description-start)
Similar to [LogMessage()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Log0#logmessage), but the output text color is red.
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
- [core.Dump()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-Core-Functions#dump)
- [core.logDump()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-Core-Functions#logdump)
[](extra-section-end)

