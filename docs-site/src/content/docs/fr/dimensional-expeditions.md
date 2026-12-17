---
title: "Expéditions dimensionnelles"
description: "Comment marche le portail : le jour et la nuit, où il t’emmène, tes 15 minutes personnelles et comment rentrer à temps."
---

Le portail de ton île s’ouvre chaque jour sur une autre dimension. Vas-y chercher les ressources que le OneBlock ne donne pas, puis reviens par ton **portail de retour** avant la fin de ton temps.

## En bref

1. **Pars pendant la journée.** Le portail de l’île n’est ouvert que le jour.
2. **Traverse-le.** Tu arrives sur une petite plateforme à côté de ton portail de retour. Tes **15 minutes** commencent à ton arrivée.
3. **Explore et récolte.** Le HUD et la Boussole de faille t’indiquent le chemin du retour et ton temps restant.
4. **Rentre dans ton portail de retour** avant la fin du compte à rebours.

Si tu le rates, tu es piégé jusqu’à ce que tu répares la fracture : voir [S’échapper par la fracture](../fracture-escape/).

## Le jour et la nuit

Une journée complète dure **17 minutes** : **15 minutes de jour**, puis **2 minutes de nuit**.

- **Le jour :** le portail de l’île est ouvert.
- **La nuit :** le portail de l’île se ferme. Les joueurs déjà partis en expédition ne sont pas concernés : ils gardent leur propre minuteur.
- **Dormir :** les lits marchent une fois la nuit tombée. Quand la moitié des joueurs de l’Overworld dorment, la nuit est passée et un nouveau jour commence avec une nouvelle destination. Les joueurs AFK, au hub, en expédition ou spectateurs ne comptent pas.
- Pendant une **lune de sang**, les lits ne marchent pas jusqu’à ce qu’elle se couche.

`/time set` est désactivé. `/dc status` indique le temps qu’il reste avant la nuit ou le jour.

## Tes 15 minutes

- Chaque joueur a **15 minutes** à partir de son arrivée. Ce temps est **à toi** : tes coéquipiers ont le leur.
- Le minuteur ne tourne que pendant que tu joues. Te déconnecter le met en pause.
- Si tu rentres puis repars le même jour, tu reprends avec le temps qu’il te restait. Le jour suivant repart de zéro.
- Tu reçois des alertes à **60 secondes**, **30 secondes** et **10 secondes**. Le HUD passe à l’ambre, à l’orange, puis au rouge.

:::caution[Pas de raccourci pour rentrer]
Pendant une expédition, les commandes de téléportation comme `/spawn`, `/home`, `/back`, `/tpa`, `/warp`, `/rtp`, le home d’équipe et `/hub` sont bloquées. Le portail de retour est le chemin pour rentrer.
:::

## Où va le portail

Chaque île a **une destination par jour**, jamais la même deux fois de suite quand une autre est disponible. Le message de l’aube et `/dc status` te disent où ton portail s’ouvre aujourd’hui.

- Le palier de ton île décide des dimensions possibles. Voir le tableau dans [Agrandir l’île](../island-expansion/#nouvelles-dimensions).
- Les dimensions de tes deux derniers paliers reviennent plus souvent. Les premières reviennent encore de temps en temps.
- Quand ton chapitre d’agrandissement demande une dimension que tu n’as pas visitée, le portail t’y emmène en priorité, au plus un jour sur deux.

Quand tu entres, le portail cherche un endroit sûr : pas de lave, pas de vide, pas de chute, et tu peux quitter la plateforme à pied. Tu peux voir **Préparation de votre arrivée…** : reste près du portail et repasse dedans quand ton arrivée est prête. Si aucun endroit sûr n’est trouvé, le portail reste fermé et te demande de réessayer : aucun temps n’est consommé.

## Avant de partir

- Emporte de la nourriture, une arme, une armure et des blocs.
- Emporte **quelques Fragments dimensionnels** : si tu rates ton portail de retour, ils te permettent de réparer la fracture plus vite.
- Regarde l’heure. Garde de la marge : certaines dimensions sont grandes et dangereuses.
- Emporte une **Boussole de faille** (un fragment entouré de 4 lingots de fer). Elle indique ton portail de retour.

## Les dangers sur place

Chaque jour a une **Menace du jour** : morts-vivants, créatures du Nether, ennemis de l’End, monstres arcaniques, bêtes ou un mélange. Loin de ton île, des monstres supplémentaires de ce type peuvent apparaître près de toi, plus forts à mesure que ton île grandit. Ton HUD l’affiche sous **Menace du jour**.

## Si tu meurs en expédition

Tu réapparais sur la plateforme d’arrivée de cette dimension, pas chez toi. Tes objets t’attendent dans ta tombe. Voir [Mort et tombes](../death-and-graves/).
