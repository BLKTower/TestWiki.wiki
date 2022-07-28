<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>
<div markdown="1">

- [Trigger API Reference\DCEI Functions\Service (1/2)](#trigger-api-referencedcei-functionsservice-12)
  * [string GetTranslationText(string key, Dictionary\<string, object> parameters)](#string-gettranslationtextstring-key-dictionarystring-object-parameters)
  * [bool IsAdsReady()](#bool-isadsready)
  * [void ShowAds(TypedCallback\<bool> callback, bool fallbackToUnityAds)](#void-showadstypedcallbackbool-callback-bool-fallbacktounityads)
  * [bool IsOnline()](#bool-isonline)
  * [bool IsDev()](#bool-isdev)
  * [void ShowSettings()](#void-showsettings)
  * [void GetSaveDataHistory(int count, TypedCallback\<object> callback)](#void-getsavedatahistoryint-count-typedcallbackobject-callback)
  * [void ResetSavedMapDataByIndex(int index)](#void-resetsavedmapdatabyindexint-index)
  * [void GetMail(TypedCallback\<object> callback, bool forceFetch)](#void-getmailtypedcallbackobject-callback-bool-forcefetch)
  * [void DeleteMail(int instanceId)](#void-deletemailint-instanceid)
  * [int ScheduleNotification(string title, string body, double timeInSeconds)](#int-schedulenotificationstring-title-string-body-double-timeinseconds)
  * [void CancelNotification(int id)](#void-cancelnotificationint-id)
  * [object GetLastNotificationId()](#object-getlastnotificationid)
  * [void ShowSendSMS(int platform)](#void-showsendsmsint-platform)
  * [void RestartApplication()](#void-restartapplication)
  * [void OpenUrl(string url)](#void-openurlstring-url)
  * [void RequestAppStoreReview()](#void-requestappstorereview)
  * [void RequestInAppReview(Action successCallback, Action failureCallback)](#void-requestinappreviewaction-successcallback-action-failurecallback)
  * [void GetServerTime(TypedCallback\<int> callback)](#void-getservertimetypedcallbackint-callback)
  * [string GetUserId()](#string-getuserid)
  * [string GetUserName()](#string-getusername)
  * [string GetUserTag()](#string-getusertag)
  * [void WildCastleCreateGuild(string guildName, TypedCallback prepareCallback, TypedCallback\<object> resultCallback)](#void-wildcastlecreateguildstring-guildname-typedcallback-preparecallback-typedcallbackobject-resultcallback)
  * [void WildCastleLeaveGuild(TypedCallback\<object> callback)](#void-wildcastleleaveguildtypedcallbackobject-callback)
  * [void WildCastlePullGuild(TypedCallback\<object> callback)](#void-wildcastlepullguildtypedcallbackobject-callback)
  * [void WildCastleSearchGuild(string guildNameOrTag, TypedCallback\<object> callback)](#void-wildcastlesearchguildstring-guildnameortag-typedcallbackobject-callback)
  * [void WildCastleApplyForGuild(string guildId, TypedCallback\<object> callback)](#void-wildcastleapplyforguildstring-guildid-typedcallbackobject-callback)
  * [void WildCastlePullGuildApplicants(TypedCallback\<object> callback)](#void-wildcastlepullguildapplicantstypedcallbackobject-callback)
  * [void WildCastleResponseToJoinGuild(string targetPlayerUuid, bool accept, TypedCallback\<object> callback)](#void-wildcastleresponsetojoinguildstring-targetplayeruuid-bool-accept-typedcallbackobject-callback)
  * [void WildCastleKickOutGuildMember(string targetPlayerUuid, TypedCallback\<object> callback)](#void-wildcastlekickoutguildmemberstring-targetplayeruuid-typedcallbackobject-callback)

</div>
</details></td></tr></tbody></table>

***

# [Trigger API Reference](Trigger-API-Reference)\\DCEI Functions\Service (1/2) {Trigger-API-ReferenceDCEI-FunctionsService-12}

[](overview-start)

[](overview-end)

## string GetTranslationText(string key, Dictionary\<string, object> parameters) {string-GetTranslationTextstring-key-Dictionarystring-object-parameters}
```cs
string GetTranslationText(string key, Dictionary<string, object> parameters)
```
#### Description
[](description-start)
Returns a localized string from localization data using the specified key. Additional parameters can be used for replacement text.

You can change what language is used in the editor in [Play Settings](Data-Play-Settings).
[](description-end)

#### Parameters
[](parameters-start)
  - <i>string</i> `key` the localization key to use.
  - <i>Dictionary</i> `parameters` (optional) a table of replacement text keys.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
-- key: "data/hero/ice_mage/skill01/description"
-- english text: "Slows nearby enemies by {[x]} for {[y]} seconds."
-- logged text: "Slows nearby enemies by 50% for 3 seconds."

local text = DCEI.GetTranslationText("data/hero/ice_mage/skill01/description", { x = "50%", y = "3" })
DCEI.LogMessage(text)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool IsAdsReady() {bool-IsAdsReady}
```cs
bool IsAdsReady()
```
#### Description
[](description-start)
Returns true if ads are ready.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local ads_ready = DCEI.IsAdsReady()
if ads_ready then
    DCEI.ShowAds(ResolveAds)
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowAds(TypedCallback\<bool> callback, bool fallbackToUnityAds) {void-ShowAdsTypedCallbackbool-callback-bool-fallbackToUnityAds}
```cs
void ShowAds(TypedCallback<bool> callback, bool fallbackToUnityAds)
```
#### Description
[](description-start)
Attempts to show ads in published mobile and web games. If successful, the first parameter of the callback function will return true. This can be simulated in [Play Settings](Data-Play-Settings).
[](description-end)

#### Parameters
[](parameters-start)
  - <i>object</i> `callback` this callback function is called once ShowAds() has resolved. If watching ads was successful, the first parameter of this callback function will return true.
  - *bool* `fallbackToUnityAds` if true, uses unity ads as a fallback.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function ResolveAds(success)
  if success then
    -- deliver ad rewards to player
  else
    -- show error message for player
  end
end

DCEI.ShowAds(ResolveAds)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool IsOnline() {bool-IsOnline}
```cs
bool IsOnline()
```
#### Description
[](description-start)
Returns true if the user currently has internet access. This can be simulated in [Play Settings](Data-Play-Settings).
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local is_online = DCEI.IsOnline()
if is_online then
    DCEI.LogMessage(tostring(is_online))
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## bool IsDev() {bool-IsDev}
```cs
bool IsDev()
```
#### Description
[](description-start)
Returns true if the user currently has developer access. This can be simulated in [Play Settings](Data-Play-Settings).
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local is_dev = DCEI.IsDev()
if is_dev then
    DCEI.LogMessage(tostring(is_dev))
end
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowSettings() {void-ShowSettings}
```cs
void ShowSettings()
```
#### Description
[](description-start)
Show the game settings menu. Only works on mobile.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowSettings()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GetSaveDataHistory(int count, TypedCallback\<object> callback) {void-GetSaveDataHistoryint-count-TypedCallbackobject-callback}
```cs
void GetSaveDataHistory(int count, TypedCallback<object> callback)
```
#### Description
[](description-start)
Attempts to fetch the player's save history. If successful, the callback will return with the save history as a table as its first parameter.
[](description-end)

#### Parameters
[](parameters-start)
- <i>int</i> `count` the number of save data instances to include in the callback table, with the most recent saves returned first. Max 10.
- <i>object</i> `callback` the callback function to handle the returned save data instances.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local function ResultCallback(result)
    if result then
        for _, save in ipairs(result.saves) do
            DCEI.LogMessage("Save data timestamp:" .. save.time)
        end       
    end
end
DCEI.GetSaveDataHistory(count, ResultCallback)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ResetSavedMapDataByIndex(int index) {void-ResetSavedMapDataByIndexint-index}
```cs
void ResetSavedMapDataByIndex(int index)
```
#### Description
[](description-start)
Attempts to resets the saved map data at the given index.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `index` the saved map data index to reset.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ResetSavedMapDataByIndex(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GetMail(TypedCallback\<object> callback, bool forceFetch) {void-GetMailTypedCallbackobject-callback-bool-forceFetch}
```cs
void GetMail(TypedCallback<object> callback, bool forceFetch)
```
#### Description
[](description-start)
Attempts to fetch the player's mail. If successful, the callback will return with the save history as a table as its first parameter.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `callback` the callback function to handle the returned mail.
- *bool* `forceFetch` if true, forces a fetch.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
function MailHandler(result)
    --Handle mail
end
DCEI.GetMail(MailHandler, false)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void DeleteMail(int instanceId) {void-DeleteMailint-instanceId}
```cs
void DeleteMail(int instanceId)
```
#### Description
[](description-start)
Attempts to delete the mail with the given ID.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `instanceId` the ID of the mail to delete.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.DeleteMail(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## int ScheduleNotification(string title, string body, double timeInSeconds) {int-ScheduleNotificationstring-title-string-body-double-timeInSeconds}
```cs
int ScheduleNotification(string title, string body, double timeInSeconds)
```
#### Description
[](description-start)
Schedules a notification and returns the ID of said notification. Only works on mobile.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `title` the title of the notification.
- *string* `body` the body text of the notification.
- *double* `timeInSeconds` the duration to wait before triggering the notification.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ScheduleNotification("Title", "Notification", 120)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void CancelNotification(int id) {void-CancelNotificationint-id}
```cs
void CancelNotification(int id)
```
#### Description
[](description-start)
Cancels a notification from the given id. Only works on mobile.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `id` the ID of the notification to cancel.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.CancelNotification(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## object GetLastNotificationId() {object-GetLastNotificationId}
```cs
object GetLastNotificationId()
```
#### Description
[](description-start)
Returns the last notification ID. Only works on mobile.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local last_notif_id = DCEI.GetLastNotificationId()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void ShowSendSMS(int platform) {void-ShowSendSMSint-platform}
```cs
void ShowSendSMS(int platform)
```
#### Description
[](description-start)
Shows the SMS invitation screen. Only works on mobile or web builds.
[](description-end)

#### Parameters
[](parameters-start)
- *int* `platform` the platform used to send the SMS. Use 1 for Android and 2 for iOS.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.ShowSendSMS(1)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RestartApplication() {void-RestartApplication}
```cs
void RestartApplication()
```
#### Description
[](description-start)
Restarts the application. Only works on mobile.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RestartApplication()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void OpenUrl(string url) {void-OpenUrlstring-url}
```cs
void OpenUrl(string url)
```
#### Description
[](description-start)
Opens a web url in the user's default browser.
[](description-end)

#### Parameters
[](parameters-start)
- *string* `url` the url to open.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.OpenUrl("http://localhost:7777/Wiki/TestBranch/Trigger-API-Reference-DCEI-Functions-Service0#openurl")
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RequestAppStoreReview() {void-RequestAppStoreReview}
```cs
void RequestAppStoreReview()
```
#### Description
[](description-start)
Requests an app store review. Only works on iOS devices.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RequestAppStoreReview()
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void RequestInAppReview(Action successCallback, Action failureCallback) {void-RequestInAppReviewAction-successCallback-Action-failureCallback}
```cs
void RequestInAppReview(Action successCallback, Action failureCallback)
```
#### Description
[](description-start)
Requests an in-app review. Only works on iOS devices.
[](description-end)

#### Parameters
[](parameters-start)
- *Action* `successCallback` the action that is taken on a successful review.
- *Action* `failureCallback` the action that is taken on a failed review.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
DCEI.RequestInAppReview(SuccessCallback, FailureCallback)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void GetServerTime(TypedCallback\<int> callback) {void-GetServerTimeTypedCallbackint-callback}
```cs
void GetServerTime(TypedCallback<int> callback)
```
#### Description
[](description-start)
Attempts to return the server time as the first parameter of a callback function.
[](description-end)

#### Parameters
[](parameters-start)
- *object* `callback` the callback function that handles the server time.
[](parameters-end)

#### Example Usage
[](example-usage-start)
```lua
local function ResultCallback( time_stamp )
  if time_stamp then
    -- retrieving server time was successful and time_stamp will be the current unix timestamp
  else
    -- connection failed/timeout
  end
end

DCEI.GetServerTime( ResultCallback )
```
Note that in editor mode, DCEI.GetServerTime() will always return the local os time, using a delay to simulate network latency.

In production, time_stamp can fail or take some time to return and you must account for these cases (player has no internet or is in airplane mode, most games display a "cannot connect to server" message when an offline player tries to do something that requires internet).

Ideally you only need to successfully call DCEI.GetServerTime() once (or once per day).

Say if a daily rewards calendar resets at midnight PST, that you only need to check again after midnight. For other things just use os time or keep track of in-game time.
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string GetUserId() {string-GetUserId}
```cs
string GetUserId()
```
#### Description
[](description-start)
Returns the player's internal user ID. This can be simulated in [Play Settings](Data-Play-Settings).
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local user_id = DCEI.GetUserId()
DCEI.LogMessage(user_id)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string GetUserName() {string-GetUserName}
```cs
string GetUserName()
```
#### Description
[](description-start)
Returns the player's username.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local user_name = DCEI.GetUserName()
DCEI.LogMessage(user_name)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## string GetUserTag() {string-GetUserTag}
```cs
string GetUserTag()
```
#### Description
[](description-start)
Returns the player's tag.
[](description-end)

#### Example Usage
[](example-usage-start)
```lua
local user_tag = DCEI.GetUserTag()
DCEI.LogMessage(user_tag)
```
[](example-usage-end)

[](extra-section-start)

[](extra-section-end)

## void WildCastleCreateGuild(string guildName, TypedCallback prepareCallback, TypedCallback\<object> resultCallback) {void-WildCastleCreateGuildstring-guildName-TypedCallback-prepareCallback-TypedCallbackobject-resultCallback}
```cs
void WildCastleCreateGuild(string guildName, TypedCallback prepareCallback, TypedCallback<object> resultCallback)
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

## void WildCastleLeaveGuild(TypedCallback\<object> callback) {void-WildCastleLeaveGuildTypedCallbackobject-callback}
```cs
void WildCastleLeaveGuild(TypedCallback<object> callback)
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

## void WildCastlePullGuild(TypedCallback\<object> callback) {void-WildCastlePullGuildTypedCallbackobject-callback}
```cs
void WildCastlePullGuild(TypedCallback<object> callback)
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

## void WildCastleSearchGuild(string guildNameOrTag, TypedCallback\<object> callback) {void-WildCastleSearchGuildstring-guildNameOrTag-TypedCallbackobject-callback}
```cs
void WildCastleSearchGuild(string guildNameOrTag, TypedCallback<object> callback)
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

## void WildCastleApplyForGuild(string guildId, TypedCallback\<object> callback) {void-WildCastleApplyForGuildstring-guildId-TypedCallbackobject-callback}
```cs
void WildCastleApplyForGuild(string guildId, TypedCallback<object> callback)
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

## void WildCastlePullGuildApplicants(TypedCallback\<object> callback) {void-WildCastlePullGuildApplicantsTypedCallbackobject-callback}
```cs
void WildCastlePullGuildApplicants(TypedCallback<object> callback)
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

## void WildCastleResponseToJoinGuild(string targetPlayerUuid, bool accept, TypedCallback\<object> callback) {void-WildCastleResponseToJoinGuildstring-targetPlayerUuid-bool-accept-TypedCallbackobject-callback}
```cs
void WildCastleResponseToJoinGuild(string targetPlayerUuid, bool accept, TypedCallback<object> callback)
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

## void WildCastleKickOutGuildMember(string targetPlayerUuid, TypedCallback\<object> callback) {void-WildCastleKickOutGuildMemberstring-targetPlayerUuid-TypedCallbackobject-callback}
```cs
void WildCastleKickOutGuildMember(string targetPlayerUuid, TypedCallback<object> callback)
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

