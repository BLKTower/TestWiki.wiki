<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\Button](#ui-xml-referencebutton)
  * [enable](#enable)
  * [bind:onClick](#bindonclick)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\Button

[](overview-start)

A button which can can be hooked up to run a lua function or change a XML state on click. By default, new buttons use a [padding](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#padding) of 12 and `btn_green` as their [background image](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#backgroundimage). This frame type has a default size of 0 and expands to fit any children. Commonly supports a child text frame as button text.

#### Example Usage
[](example-usage-start)
```xml
<Button width="200" height="100">
    <Text text="Button" />
</Button>
```
This XML produces the following UI (shown in the UI previewer):
![image](https://user-images.githubusercontent.com/34138206/149418802-2305c9c2-4027-4e59-8804-b016846e1224.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newbutton)
[](extra-section-end)

[](overview-end)

A button

## [](Button.enable)enable
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The enabled status for the button frame, where `true` is enabled and `false` is disabled. Disabled buttons are grayed out and do not register events.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<Button width="200" height="100" enable="false">
    <Text text="Button" />
</Button>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [EnableButton()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI3#enablebutton)
[](extra-section-end)

[](manual-wiki-end)

## [](Button.bind:onClick)bind:onClick
**Value type: `string`**

[](manual-wiki-start)

#### Description
[](description-start)
The bound onClick function for the button.
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack xmlns:bind="https://platform.wildsky.dev/xml/ui/bind">
    <!-- Declare initial state values. -->
    <State name="red" booleanValue="false" />
    <!-- Show different background images depending on the state value and flip state value when clicked. -->
    <Button bind:backgroundImage="'btn_' .. (state.red and 'red' or 'blue')" bind:onClick="state.red = not state.red">
        <Text text="switch color" />
    </Button>
    <Text bind:text="state.red and 'red' or 'blue'" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetOnClickCallback()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setonclickcallback)

#### Related UI XML Properties:
- [xmlns:bind](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#xmlnsbind)
- [Ui XML State](https://github.com/funovus/editor-wiki/wiki/Ui-XML-State)
[](extra-section-end)

[](manual-wiki-end)

