<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Trigger API Reference\DCEI Functions\Service (2/2)](#trigger-api-referencedcei-functionsservice-22)
  * [void WildCastleUpdateGuildSettings(string announcement, int guildJoinType, TypedCallback<object> callback)](#void-wildcastleupdateguildsettingsstring-announcement-int-guildjointype-typedcallback<object>-callback)
  * [void WildCastleUpdateGuildBadge(int background, int pattern, int icon, TypedCallback<object> callback)](#void-wildcastleupdateguildbadgeint-background-int-pattern-int-icon-typedcallback<object>-callback)
  * [void WildCastleUpdatePlayerBadge(int background, int pattern, int icon, TypedCallback<object> callback)](#void-wildcastleupdateplayerbadgeint-background-int-pattern-int-icon-typedcallback<object>-callback)
  * [void WildCastlePostContribution(int contribution, TypedCallback<object> callback)](#void-wildcastlepostcontributionint-contribution-typedcallback<object>-callback)
  * [void WildCastlePromoteGuildMember(string targetPlayerUuid, TypedCallback<object> callback)](#void-wildcastlepromoteguildmemberstring-targetplayeruuid-typedcallback<object>-callback)
  * [void WildCastleDemoteGuildMember(string targetPlayerUuid, TypedCallback<object> callback)](#void-wildcastledemoteguildmemberstring-targetplayeruuid-typedcallback<object>-callback)
  * [void GetLeaderBoardScore(string type, TypedCallback<object> callback)](#void-getleaderboardscorestring-type-typedcallback<object>-callback)
  * [void GetLeaderBoardScoreList(string type, int skip, int limit, TypedCallback<object> callback)](#void-getleaderboardscoreliststring-type-int-skip-int-limit-typedcallback<object>-callback)
  * [void GetLeaderBoardSurroundingUsers(string type, int count, TypedCallback<object> callback)](#void-getleaderboardsurroundingusersstring-type-int-count-typedcallback<object>-callback)
  * [void GetLeaderBoardUserScores(string type, List<string> uuids, TypedCallback<object> callback)](#void-getleaderboarduserscoresstring-type-list<string>-uuids-typedcallback<object>-callback)
  * [void InitializeInAppPurchaseWithProductId(TypedCallback<string> purchaseCallback, List<string> productIds, TypedCallback<bool> initializationCallback)](#void-initializeinapppurchasewithproductidtypedcallback<string>-purchasecallback-list<string>-productids-typedcallback<bool>-initializationcallback)
  * [void InitializeInAppPurchaseWithProductData(TypedCallback<string> purchaseCallback, CustomIapProductData customIapProductData, TypedCallback<bool> initializationCallback)](#void-initializeinapppurchasewithproductdatatypedcallback<string>-purchasecallback-customiapproductdata-customiapproductdata-typedcallback<bool>-initializationcallback)
  * [void PurchaseIapProduct(string productId)](#void-purchaseiapproductstring-productid)
  * [string GetIapProductLocalizedPrice(string productId)](#string-getiapproductlocalizedpricestring-productid)
  * [void PostLeaderBoardScore(string type, double score, string payload, int spentGems, TypedCallback<object> callback)](#void-postleaderboardscorestring-type-double-score-string-payload-int-spentgems-typedcallback<object>-callback)
  * [void SetUserName(string name, TypedCallback<int> callback)](#void-setusernamestring-name-typedcallback<int>-callback)
</details></td></tr></tbody></table>

***

# [Trigger API Reference](https://github.com/BLKTower/TestWiki/wiki/Trigger-API-Reference)\\DCEI Functions\Service (2/2)

[](overview-start)

[](overview-end)

## void WildCastleUpdateGuildSettings(string announcement, int guildJoinType, TypedCallback<object> callback)
```cs
void WildCastleUpdateGuildSettings(string announcement, int guildJoinType, TypedCallback<object> callback)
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

## void WildCastleUpdateGuildBadge(int background, int pattern, int icon, TypedCallback<object> callback)
```cs
void WildCastleUpdateGuildBadge(int background, int pattern, int icon, TypedCallback<object> callback)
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

## void WildCastleUpdatePlayerBadge(int background, int pattern, int icon, TypedCallback<object> callback)
```cs
void WildCastleUpdatePlayerBadge(int background, int pattern, int icon, TypedCallback<object> callback)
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

## void WildCastlePostContribution(int contribution, TypedCallback<object> callback)
```cs
void WildCastlePostContribution(int contribution, TypedCallback<object> callback)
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

## void WildCastlePromoteGuildMember(string targetPlayerUuid, TypedCallback<object> callback)
```cs
void WildCastlePromoteGuildMember(string targetPlayerUuid, TypedCallback<object> callback)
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

## void WildCastleDemoteGuildMember(string targetPlayerUuid, TypedCallback<object> callback)
```cs
void WildCastleDemoteGuildMember(string targetPlayerUuid, TypedCallback<object> callback)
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

## void GetLeaderBoardScore(string type, TypedCallback<object> callback)
```cs
void GetLeaderBoardScore(string type, TypedCallback<object> callback)
```
#### Description
[](description-start)
Attempts to fetch the leaderboard score for the player as the first parameter in the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `type` the leaderboard score to fetch.
- *object* `callback` the callback function to handle the score.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.GetLeaderBoardScore("type1", function(result)
    DCEI.LogMessage(string.format("Group: %i\nPayload: %s\nRank: %i\nScore: %i,\nUUID: %s\n", result.group, result.payload, result.rank, result.score, result.uuid) .. os.date("%x", result.time))
end)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GetLeaderBoardScoreList(string type, int skip, int limit, TypedCallback<object> callback)
```cs
void GetLeaderBoardScoreList(string type, int skip, int limit, TypedCallback<object> callback)
```
#### Description
[](description-start)
Attempts to fetch the leaderboard score list as the first parameter in the callback function, from the given parameters.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `type` the leaderboard score to fetch.
- *int* `skip` the number of entries to skip.
- *int* `limit` the number of entries to return after the skip.
- *object* `callback` the callback function to handle the score list.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local my_record
DCEI.GetLeaderBoardScore("type1", function(result)
    my_record = result
end)
-- Results will start at the previous multiple of 10.
local skip = math.floor((my_record.rank - 1) / 10) * 10
-- Obtain the next 10 results.
local limit = 10;

DCEI.GetLeaderBoardScoreList("type1", skip, limit, function(result)
    local text = string.format("Group %s\n", GetGroupName(result.group))
    for _, user in ipairs(result.users) do
        -- Highlight myself.
        if user.uuid == myid then
            text = text .. "<color=red>" .. Format(user) .. "</color>".. "\n"
        else
            text = text .. Format(user) .. "\n"
        end
    end
    DCEI.LogMessage(text)
end)

function Format(record)
    return string.format("Rank %d, Score %f, User %s, %s", record.rank, record.score, record.uuid, record.payload)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GetLeaderBoardSurroundingUsers(string type, int count, TypedCallback<object> callback)
```cs
void GetLeaderBoardSurroundingUsers(string type, int count, TypedCallback<object> callback)
```
#### Description
[](description-start)
Attempts to fetch the leaderboard scores for the current player and the users surrounding them, as the first parameter of the callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `type` the leaderboard to fetch from.
- *int* `count` the number of users to return, including the player themselves.
- *object* `callback` the callback function to handle the score list.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua

local my_record
DCEI.GetLeaderBoardScore("type1", function(result)
    my_record = result
end)
-- Results will start at the previous multiple of 10.
local skip = math.floor((my_record.rank - 1) / 10) * 10
-- Obtain the next 10 results.
local limit = 10;

DCEI.GetLeaderBoardSurroundingUsers("type1", 3, function(result)
    local text = string.format("Group %s\n", GetGroupName(result.group))
    for _, user in ipairs(result.users) do
        -- Highlight myself.
        if user.uuid == myid then
            text = text .. "<color=red>" .. Format(user) .. "</color>".. "\n"
        else
            text = text .. Format(user) .. "\n"
        end
    end
    DCEI.LogMessage(text)
end)

function Format(record)
    return string.format("Rank %d, Score %f, User %s, %s", record.rank, record.score, record.uuid, record.payload)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GetLeaderBoardUserScores(string type, List<string> uuids, TypedCallback<object> callback)
```cs
void GetLeaderBoardUserScores(string type, List<string> uuids, TypedCallback<object> callback)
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

## void InitializeInAppPurchaseWithProductId(TypedCallback<string> purchaseCallback, List<string> productIds, TypedCallback<bool> initializationCallback)
```cs
void InitializeInAppPurchaseWithProductId(TypedCallback<string> purchaseCallback, List<string> productIds, TypedCallback<bool> initializationCallback)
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

## void InitializeInAppPurchaseWithProductData(TypedCallback<string> purchaseCallback, CustomIapProductData customIapProductData, TypedCallback<bool> initializationCallback)
```cs
void InitializeInAppPurchaseWithProductData(TypedCallback<string> purchaseCallback, CustomIapProductData customIapProductData, TypedCallback<bool> initializationCallback)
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

## void PurchaseIapProduct(string productId)
```cs
void PurchaseIapProduct(string productId)
```
#### Description
[](description-start)
Begin the purchase of an in-app product. If successful, it will call the `InitializeInAppPurchase` from `DCEI.InitializeInAppPurchase()` with the product id as the first parameter.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `productId` the ID of the product to be purchased.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.PurchaseIapProduct(product_id)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string GetIapProductLocalizedPrice(string productId)
```cs
string GetIapProductLocalizedPrice(string productId)
```
#### Description
[](description-start)
Returns the in-app product's localized price, given its ID.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `productId` the ID of the product to return the localized price of.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local localized_price = DCEI.GetIapProductLocalizedPrice(product_id)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void PostLeaderBoardScore(string type, double score, string payload, int spentGems, TypedCallback<object> callback)
```cs
void PostLeaderBoardScore(string type, double score, string payload, int spentGems, TypedCallback<object> callback)
```
#### Description
[](description-start)
Attempts to post the player's score to the given leaderboard.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `type` the leaderboard to post to.
- *double* `score` the score to post.
- *string* `payload` any additional information.
- *int* `spentGems` the amount of gems spent as part of an anti-cheat measure.
- *object* `callback` the callback function that handles a return. Passes the user's leaderboard score as per [GetLeaderBoardScore()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Service0#getleaderboardscore) as a parameter.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local my_score = math.random(1, 100)
local my_record

DCEI.PostLeaderBoardScore("type1", my_score, "I'm here", 0, function(result)
    my_record = result
end)

```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void SetUserName(string name, TypedCallback<int> callback)
```cs
void SetUserName(string name, TypedCallback<int> callback)
```
#### Description
[](description-start)
Attempts to set a player's username.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `name` the new username to assign to the player.
- *object* `callback` the callback function that is run after the name is changed. Passes the number of times the player has changed their username as a parameter.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function OnMapStart()
    DCEI.SetUserName("Username", function(result)
        local user_name = DCEI.GetUserName()
        DCEI.LogMessage(user_name)
        DCEI.LogMessage(result)
    end)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

