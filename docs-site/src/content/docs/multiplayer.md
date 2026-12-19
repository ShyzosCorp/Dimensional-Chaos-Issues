---
title: "Teams and multiplayer"
description: "Play with friends: join the official server, create or join a team, what a team shares, island protection and what happens to your items when you join."
tableOfContents: true
---

You can play alone, with friends on a shared island, or on the official server with everyone. Teams use Slate Teams, which the modpack includes.

## Official server

Join **play-dc.shyzos.xyz**. The modpack adds it to your server list the first time you start the game. If you removed it, add it again yourself in **Multiplayer > Add Server**.

- Use the **same Dimensional Chaos version** as the server (1.1.7.2). Otherwise the server refuses the connection and tells you why.
- The first time you join, you arrive at the **hub**. Use the compass or the **Play** portal to go to your island. See [Hub and rewards](../hub-and-rewards/).
- `/discord` gives you an invite to the Dimensional Chaos Discord.

The official server is hosted by Apex Hosting, our official hosting partner. Want your own server? Get one through our partner link:

[![Dimensional Chaos × Apex Hosting, official hosting partner](../../assets/media/apex-partner.png)](https://apexhost.gg/Shyzuu)

## Create a team

1. Press **K** to open the Slate Teams menu.
2. Choose **Create a team**, pick a name, then **Found team**.

You keep your island and your items: your island becomes the team's island. Your quests and rewards carry over, so the island keeps its tier. `/dc team create <name>` does the same from chat, and `/dc team info` shows your team and island.

:::note
Other mods also use **K** by default. If K doesn't open the team menu for you, look for Slate Teams in **Options > Controls > Key Binds**.
:::

## Invite and join

1. A team member invites you from the team menu with **Invite player**, or with `/team invite <player>`.
2. You accept from your own team menu, or with the **[Accept]** link in chat.

:::danger[Joining a team resets you once]
Accepting an invitation resets your **inventory**, **armour and accessories**, **Ender Chest**, **XP** and **unrecovered graves**, once. Blocks and chests you placed stay where they are. Before you accept, put your things in a chest, collect your graves and finish any expedition.
:::

You can also ask to join from the team list. A request never adds anyone by itself: a member who can invite approves it, which turns it into an invitation, with the same reset. Invite-only teams don't take requests.

## What the team shares

| Shared by the team | Your own |
| --- | --- |
| The island and its border | Your inventory and Ender Chest |
| The OneBlock, its counter and its reserve | Your expedition timer |
| The island tier and quest progress | Your graves |

`/spawn` takes you to your own island, solo or team, and that's where you respawn.

## Island protection

Each island square belongs to its team, or to its solo player, claimed or not. On another team's island you can't:

- break or place blocks, or use doors, chests and machines;
- use buckets, or hurt or use animals, villagers, item frames, boats and minecarts;
- pick up items other than the ones you dropped.

Bullets and explosions caused by a player don't damage islands where that player can't build. You can claim chunks with Slate Teams in the Overworld, only next to your own island square.

:::tip
Your animals and villagers are safe from other teams' swords, arrows, tridents, bullets and harming potions, even on the parts of your island you haven't claimed. Fire and lava can still hurt them, so keep both away from your pens.
:::

## Leave, remove or hand over

Use the team menu to leave, remove a member, hand over ownership or disband. Your items, storage, XP and graves are kept. A player who leaves or is removed goes back to their own island. The team island stays with the team; the founder gets it back if the team is disbanded.

The same actions exist in chat: `/dc team leave`, `/dc team kick <member>`, `/dc team transfer <member>` and `/dc team disband`. Each one gives you a confirmation command to type within 60 seconds.

Team changes are refused while someone is carrying a block or a creature with Carry On. Put it down first. If a change is refused, read the message: nothing was changed or lost.
