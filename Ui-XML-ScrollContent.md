<table><tbody><tr></tr><tr><td><details>
<summary><b> Table of Contents</b></summary><hr>

- [Ui XML Reference\ScrollContent](#ui-xml-referencescrollcontent)
</details></td></tr></tbody></table>

***

# [Ui XML Reference](https://github.com/funovus/editor-wiki/wiki/Ui-XML)\\ScrollContent

[](overview-start)

The scrollable content frame. Automatically created by creating a [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll), [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll), or [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll) in lua. When creating the scroll elements in xml, the explicit declaration of this frame is only necessary to set the [padding](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#padding) and [spacing](https://github.com/funovus/editor-wiki/wiki/Ui-XML-CommonAttributes#spacing) for the child frames.

#### Example Usage
[](example-usage-start)
```xml
<VScroll height="200" width="120" backgroundImage="frame01_blue">
    <ScrollContent spacing="10" padding="10">
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
        <Frame height="100" width="100" backgroundImage="cart" />
    </ScrollContent>
</VScroll>
```
This XML produces the following UI:
![image](https://user-images.githubusercontent.com/34138206/149569052-04897229-cddd-4c6e-8b49-64d966ab46db.png)

[](example-usage-end)

[](extra-section-start)
#### Related Trigger Function(s):
- [GetScrollContent()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI1#getscrollcontent)
- [NewHScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newhscroll)
- [NewVScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newvscroll)
- [NewScroll()](https://github.com/funovus/editor-wiki/wiki/Trigger-API-Reference-DCEI-Functions-Custom-UI0#newscroll)

#### Related UI XML Properties:
- [VScroll](https://github.com/funovus/editor-wiki/wiki/Ui-XML-VScroll)
- [HScroll](https://github.com/funovus/editor-wiki/wiki/Ui-XML-HScroll)
- [Scroll](https://github.com/funovus/editor-wiki/wiki/Ui-XML-Scroll)
[](extra-section-end)

[](overview-end)

The scrollable content frame.

