<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\VStack](#ui-xml-referencevstack)
  * [reverse](#reverse)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\VStack

[](overview-start)

Stacks children frames vertically. This frame type has a default size of 0 and expands to fit any children.

#### Example Usage
[](example-usage-start)
```xml
<VStack spacing="10" padding="10" backgroundImage="frame01_blue">
    <Frame height="80" width="80" backgroundImage="cart" />
    <Frame height="90" width="90" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="110" width="110" backgroundImage="cart" />
</VStack>
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149571053-99220913-20cc-48ad-b707-c1ad553749d4.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [NewVStack()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvstack)

#### Related UI XML Properties:
- [spacing](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#spacing)
[](extra-section-end)

[](overview-end)

Stacks children frames vertically

## [](VStack.reverse)reverse
**Value type: `boolean`**

**Supports data binding**

[](manual-wiki-start)

#### Description
[](description-start)
The reverse status of the VStack frame, where `true` reverses the order in which child frames are added (the last created frame will be the first frame displayed) and `false` displays child frames normally
[](description-end)

#### Example Usage
[](example-usage-start)
```xml
<VStack spacing="10" padding="10" backgroundImage="frame01_blue" reverse="true">
    <Frame height="80" width="80" backgroundImage="cart" />
    <Frame height="90" width="90" backgroundImage="cart" />
    <Frame height="100" width="100" backgroundImage="cart" />
    <Frame height="110" width="110" backgroundImage="cart" />
</VStack>
```
[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [SetReverseLayoutOrder()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI2#setreverselayoutorder)

[](manual-wiki-end)

