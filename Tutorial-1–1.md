In this tutorial, we will be creating a new map and hero unit to be used for the rest of this tutorial series.

This tutorial will cover:
- [1. Creating A New Map](#1-creating-a-new-map)
- [2. Creating A New Unit](#2-creating-a-new-unit)
- [3. Creating A Unit Actor](#3-creating-a-unit-actor)
- [4. Getting The Unit In-Game](#4-getting-the-unit-in-game)


## 1. Creating A New Map

Start by pressing the "New Map" button at the left of the terrain editor window, or click on "File" > "New" (Shortcut CTRL+N).

![new map](https://user-images.githubusercontent.com/35605743/123457462-8efbfb80-d5a9-11eb-93a2-27343a7d22da.PNG)

You will be prompted to enter a name for the new map. I named mine "HeroTutorialMap" and then hit Select.

<img src="https://user-images.githubusercontent.com/35605743/123319378-f22c5600-d4f5-11eb-8e7f-fedcbf254821.PNG" alt="drawing" style="width:450px;"/><br><br />

From here you will be prompted to select/create a folder to store all your map data and scripts in. This will be where your new map will be saved. If you do not select a folder, a folder will automatically be created for your map in your current directory.

![3b new map folder](https://user-images.githubusercontent.com/35605743/123319380-f22c5600-d4f5-11eb-88dc-db4f8b0b7232.PNG)

After selecting a folder, you should be looking at a blank map in the terrain editor.


## 2. Creating A New Unit

To create a new unit, first we must open the Data Editor. To do this, press "Window" > "Data Window" (shortcut CTRL+SHIFT+D).

![data window open](https://user-images.githubusercontent.com/34138206/146051723-35b05cab-781f-445c-b15a-efb4b7ec1b23.png)

From here you'll see the Data Editor. Data is broken down by type in tabs along the top (Unit, Weapon, Ability, etc). The left panel displays the list of objects of that data type (in this case, a list of unit types). If you select a unit (such as the "Standard MeleeUnit" from the Core Demo map) you'll see its properties listed in the right panel.

You'll also see the Object Explorer in the bottom-left panel. This displays a hierarchy of the other object types associated to the selected object (our "Standard MeleeUnit" in this case).

![data_window](https://user-images.githubusercontent.com/34138206/146056106-00687a72-2ea7-4b3b-b5a1-e029210f6a53.png)

Now, let's create our very own Unit!

To create a new unit, click the "+ New" button and give the unit a name (you can leave the Prefix blank). I named mine "Hero IceMage" since it will be a hero with an icy theme. Leave the Parent and Template fields set to "[None]" for now (you can change these field values later).
 
Press the "Add" button to create the new unit. 

<img src="https://user-images.githubusercontent.com/35605743/123328571-5a346980-d501-11eb-8283-4f2f6d811c54.PNG" alt="drawing" style="width:550px;"/><br><br />


You should now see your new unit in the unit list.

Next we'll add some basic data to the unit by setting its **Parent** value, which lets it inherit data from another object. Change your unit's **Parent** value from "[None]" to "_CUnit".

![change base unit](https://user-images.githubusercontent.com/34138206/146056337-c4348234-6a5e-4e36-8fbf-793e2d77835e.png)

When you do this, you should see some of data values change. Specifically:

* Radius = 0.125
* Max Health = 10
* Start Health = 10
* Move Speed = 2
* Turning Speed = 900
* Behavior Type = Generic Controllable Unit

This just sets up some basic data for the unit, inherited from the "_CUnit" unit type.

To make our hero more heroic, let's set its Max Health and Max Mana to **100**. Note that the editor automatically sets the Start Health and Start Mana to 100 in order to match the new Max Health and Max Mana values we set.

![image](https://user-images.githubusercontent.com/34138206/146058638-975a4a00-3062-4d5f-9950-c6908f128d1f.png)

## 3. Creating A Unit Actor

The final step before being able to use our new unit in-game is to configure its **Actor**. All units use an actor to tell the game what it should look like and when to play animations, along with setting other visual and audio data for the unit. Actors can also be used to create and configure VFX and SFX for abilities, buffs, and more, but we'll get into that later.

Actors are automatically created for new units. You can navigate to a unit's actor by selecting the actor from the object explorer. A unit's actor will have the same name as the unit.

![unit actor in object explorer](https://user-images.githubusercontent.com/56179276/129106321-19950317-68f9-484b-92ef-de21e167b6b7.png)

![actor field editor](https://user-images.githubusercontent.com/34138206/146059017-b8ce1c54-f57a-45e2-a536-eafa4128c001.png)

Now set your actor's Parent field to "_StandardUnit DecayOnDeath". 

This is exactly the same as how we set the unit's "Parent" field, except you'll see a lot more data has been populated for our new actor (such as Walk Animation Speed). Actors are one of the most complicated (and powerful) pieces of the data editor so we won't go too deep into them just yet. 

To get our mage hero looking like a mage, we'll need to set our Unit Actor's Resource to an elven mage model. By default our Parent field automatically selected the "goblin_green" model. Let's change that to the "elvenmage" model (under "Unit Actor > Resource > Name"). 

You'll notice there are two fields under Resource: "Type" and "Name". The "Type" field determines the category of assets we can choose from in the "Name" field. In this instance, "GpuAnimation" gives us a selection of models that have animations tied to them, such as our elvenmage model (you can start typing the name directly into the input text box to narrow the search in the dropdown menu).

![Elven Mage Model selection](https://user-images.githubusercontent.com/35605743/123341132-12b6d900-d513-11eb-9be9-112ae97a6dc9.PNG)

Next, press the "+" next to "Event Macros", and set the new Event Macro to "Events StandardUnit Selectable". This sets up the actor to show a selection ring around the unit when it's selected. 

You may have noticed the Object Explorer hierarchy getting bigger. This is a good way to quickly figure out what additional objects have been inherited from our Parent and Event Macro selections.

![Event macro plus symbol](https://user-images.githubusercontent.com/35605743/123341638-eb144080-d513-11eb-9d08-549a042b7bc3.PNG)

![events selectible](https://user-images.githubusercontent.com/35605743/123341135-134f6f80-d513-11eb-9125-eff8c823d2a7.PNG)

Lastly, let's set the "Walk Animation Speed" to "1.7". This controls how fast the walk animation is played on the unit, and 1.7 happens to look better than the default value. Don't worry about it too much. 

Here's a screenshot of everything we set for our "Hero IceMage" UnitActor. 

![1-1-3_6](https://user-images.githubusercontent.com/35605743/123342368-409d1d00-d515-11eb-8a6b-f59ba9792dfa.PNG)

## 4. Getting The Unit In-Game

First, SAVE your map by pressing the "Save" button, pressing "File" > "Save", or using the shortcut (CTRL+S). Next go back to the terrain window and click on the "Units" tab.

A list of available units will appear in the "Edit Previewer". Search for your unit's name and select it.

![terrain unit select](https://user-images.githubusercontent.com/34138206/146060340-136b25ee-7e59-48d5-bde3-1cae41b41795.png)

Selecting a unit from the list will enter paint mode, so now you can spawn your selected unit anywhere on the map. Let's put our mage in the middle of the map.

<img src="https://user-images.githubusercontent.com/35605743/123344634-e18dd700-d519-11eb-9152-69b2e822a3fc.PNG" alt="1-1-4_3b" style="width:750px;"/><br><br />

Save again, and press "Play". If everything has gone according to plan, you should see your new unit! You should be able to select and issue commands to your unit.

![17 gif](https://user-images.githubusercontent.com/56179276/66525431-4d13e480-eaaa-11e9-8775-d829e6f4c6ee.gif)

***
Tutorial Map: [Tutorial 1–1 Unit](https://github.com/funovus/editor-wiki/tree/master/Wiki%20Demo%20Maps/Tutorials/Tutorial%201-1%20Unit)


[Next Up: Tutorial 1–2: Creating A Weapon](https://github.com/crunchystudio/editor-wiki/wiki/Tutorial-1%E2%80%932)

