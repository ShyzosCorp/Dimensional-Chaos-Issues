---
title: "OneBlock progression"
description: "How the OneBlock changes as you mine: the seven phases, what counts as mining, the six-slot reserve and how a team shares it."
tableOfContents: true
---

The OneBlock is the block at the heart of your island. Break it and it comes back at once with a new block. The more you mine, the more it gives: wood and dirt first, then ores, then blocks from the tech and magic mods.

## The seven phases

The OneBlock moves to the next phase when you have mined enough blocks **or** when your island reaches the tier shown, **whichever comes first**. So you never have to grind to keep up with your quests.

| Phase | Blocks mined | or island tier |
| --- | ---: | ---: |
| Beginnings | 0 | – |
| Survival | 128 | 1 |
| Engineering | 512 | 3 |
| Arcane | 1,536 | 4 |
| Industry | 4,096 | 5 |
| Dimensional Chaos | 8,192 | 6 |
| Advanced Survival | 16,384 | 7 |

Later phases keep the key ores of earlier ones, so you won't run out of something like osmium. Each phase also guarantees certain blocks: they show up at random moments, but always at least once in a while.

`/dc oneblock info` shows your phase, your blocks mined and how far the next phase is.

## What counts as mining

- **You**, in **Survival**, standing close to the block (within 6 blocks).
- **On your own island** or your team's island.
- **With the right tool.** If you own a suitable tool but hold the wrong one, the block asks you to switch. If you own none, the block still breaks and counts, but it may drop nothing.

Machines, fake players, Create drills, pistons and explosions don't mine the OneBlock and don't count.

## The six-slot reserve

When your inventory is full, OneBlock drops go into the island's **reserve** instead of falling into the void.

1. **Open it:** sneak and right-click the OneBlock with an empty hand, or type `/dc oneblock cache`. You can also click the message in chat.
2. **Take everything at once:** `/dc oneblock recover`.
3. **Empty it now and then.** When both your inventory and the reserve are full, drops land on the ground and can fall.

:::tip
A Better Inventory backpack with a pickup upgrade collects OneBlock drops before the reserve, like items picked up from the ground.
:::

## Playing as a team

A team shares **one OneBlock**, **one counter** and **one reserve**. Every teammate's mining moves the phase forward. See [Teams and multiplayer](../multiplayer/).

## Good to know

- If the OneBlock is ever missing, it comes back by itself when your island loads. Your count is kept.
- Worlds created before 1.1.2 keep the phases they were created with.
- The phases are separate from the eight [island tiers](../island-expansion/), even though a new tier can start a phase early.
