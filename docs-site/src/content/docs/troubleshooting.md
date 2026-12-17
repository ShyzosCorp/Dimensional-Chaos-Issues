---
title: "Troubleshooting"
description: "Fixes for startup problems, missing drops, quests, the gateway, key bindings and the server, and how to report a bug so we can fix it."
tableOfContents: true
---

Find your problem below. If nothing helps, [report it](#still-stuck): we read every report.

## The game won't start or crashes

1. Check that the profile uses Minecraft **1.21.1** and that the game has **6 GB** of memory.
2. If you added mods to the pack, try a fresh profile of the same pack version to see whether one of them is the cause.
3. Don't overwrite your existing profile or world while testing.

## I can't join the server

- **Version message:** your Dimensional Chaos version must be exactly the server's (1.1.7.1). Update the modpack.
- **Server not in the list:** add `play-dc.shyzos.xyz` in **Multiplayer > Add Server**.

## The OneBlock won't break or drops nothing

- Be on your own or your team's island, in **Survival**, within 6 blocks.
- Hold the right tool. If you own one, the block asks you to use it.
- Check the reserve: sneak and right-click the OneBlock with an empty hand.
- If the OneBlock is gone, it comes back when your island loads. Your count is kept.

Don't delete the island's save files to force a reset. If the block stays stuck, keep the error message and report it.

## Quests or expansion are missing

These need Slate Quests and the modpack's quest book (**J**). Mining more won't expand the border on its own, but reaching a tier can start a OneBlock phase early. If you edited the quest book yourself, the mod keeps your version instead of overwriting it: back it up before asking for help.

## The gateway didn't go where I expected

Check your island tier and `/dc status`. A dimension has to be installed and unlocked before the gateway can use it, and the gateway never picks the same one twice in a row when another is available. If your chapter needs a dimension, it goes there first, at most every other day.

## I'm trapped in a dimension

Follow [Fracture escape](../fracture-escape/). On the official server, if the escape really doesn't work, ask the staff.

## My keys changed

The pack sets a few keys once, and only for keys you never changed yourself: **R** reloads TACZ guns, Better Inventory's tool wheel is on the **side mouse button (button 4)**, sorting is on the **middle mouse button**, Xaero's large map is on **numpad 7** and Light Overlay is on **F9**. Change them back in **Options > Controls > Key Binds**. See the full list on the [Commands](../commands/#keys-to-know) page.

## Still stuck?

[Open an issue](https://github.com/ShyzosCorp/Dimensional-Chaos-Issues/issues/new/choose). Not sure whether it's the mod or the pack? Use the modpack form.

1. **Say what happened:** your mod and pack versions, singleplayer, LAN or server, and what you did right before it went wrong.
2. **List any mods** you added or changed. For lag or memory problems, say how much RAM the game has.
3. **Attach** `logs/latest.log`, and the crash report if the game crashed.

:::caution[Reports are public]
Remove anything personal first: IP addresses, your username in file paths, tokens. Don't upload worlds or account files.
:::
