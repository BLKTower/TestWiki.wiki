<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Upgrade](#trigger-api-referencedcei-functionsupgrade)
  * [void SetUpgradeLevelAsync(string name, int level)](#void-setupgradelevelasyncstring-name-int-level)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Upgrade

[](overview-start)

[](overview-end)

## void SetUpgradeLevelAsync(string name, int level)
```cs
void SetUpgradeLevelAsync(string name, int level)
```
#### Description
[](description-start)
Sets the level of an upgrade (for all players).
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the name of the upgrade.
- *int* `level` the level to set the upgrade to.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.SetUpgradeLevelAsync("Upgrade", 1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

