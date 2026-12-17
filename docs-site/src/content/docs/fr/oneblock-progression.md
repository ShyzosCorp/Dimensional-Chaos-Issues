---
title: "Progression du OneBlock"
description: "Comment le OneBlock évolue au fil du minage : les sept phases, ce qui compte comme minage, la réserve de six cases et le partage en équipe."
tableOfContents: true
---

Le OneBlock est le bloc au cœur de ton île. Casse-le et il revient aussitôt avec un nouveau bloc. Plus tu mines, plus il donne : du bois et de la terre d’abord, puis des minerais, puis des blocs des mods de technologie et de magie.

## Les sept phases

Le OneBlock passe à la phase suivante quand tu as miné assez de blocs **ou** quand ton île atteint le palier indiqué, **selon ce qui arrive en premier**. Tu n’as donc jamais à farmer pour suivre tes quêtes.

| Phase | Blocs minés | ou palier d’île |
| --- | ---: | ---: |
| Premiers pas | 0 | – |
| Survie | 128 | 1 |
| Ingénierie | 512 | 3 |
| Arcanes | 1 536 | 4 |
| Industrie | 4 096 | 5 |
| Chaos dimensionnel | 8 192 | 6 |
| Survie avancée | 16 384 | 7 |

Les phases suivantes gardent les minerais clés des précédentes, pour que tu ne manques pas de quelque chose comme l’osmium. Chaque phase garantit aussi certains blocs : ils apparaissent à des moments aléatoires, mais toujours au moins une fois de temps en temps.

`/dc oneblock info` affiche ta phase, tes blocs minés et ce qu’il reste avant la phase suivante.

## Ce qui compte comme minage

- **Toi**, en **Survie**, près du bloc (à 6 blocs maximum).
- **Sur ta propre île** ou celle de ton équipe.
- **Avec le bon outil.** Si tu possèdes un outil adapté mais en tiens un autre, le bloc te demande de changer. Si tu n’en as aucun, le bloc se casse et compte quand même, mais il peut ne rien donner.

Les machines, les faux joueurs, les foreuses de Create, les pistons et les explosions ne minent pas le OneBlock et ne comptent pas.

## La réserve de six cases

Quand ton inventaire est plein, les drops du OneBlock vont dans la **réserve** de l’île au lieu de tomber dans le vide.

1. **Ouvre-la :** accroupis-toi et fais un clic droit sur le OneBlock la main vide, ou tape `/dc oneblock cache`. Tu peux aussi cliquer sur le message dans le chat.
2. **Prends tout d’un coup :** `/dc oneblock recover`.
3. **Vide-la de temps en temps.** Quand ton inventaire et la réserve sont pleins, les drops tombent au sol et peuvent tomber dans le vide.

:::tip
Un sac à dos Better Inventory avec une amélioration de ramassage récupère les drops du OneBlock avant la réserve, comme les objets ramassés au sol.
:::

## En équipe

Une équipe partage **un OneBlock**, **un compteur** et **une réserve**. Le minage de chaque coéquipier fait avancer la phase. Voir [Équipes et multijoueur](../multiplayer/).

## Bon à savoir

- Si le OneBlock disparaît, il revient tout seul au chargement de ton île. Ton compteur est conservé.
- Les mondes créés avant la 1.1.2 gardent les phases avec lesquelles ils ont été créés.
- Les phases sont distinctes des huit [paliers d’île](../island-expansion/), même si un nouveau palier peut lancer une phase plus tôt.
