---
title: "Dépannage"
description: "Des solutions aux problèmes de lancement, de drops manquants, de quêtes, de portail, de touches et de serveur, et comment signaler un bug pour qu’on le corrige."
tableOfContents: true
---

Trouve ton problème ci-dessous. Si rien n’aide, [signale-le](#toujours-bloqué-) : on lit chaque signalement.

## Le jeu ne démarre pas ou plante

1. Vérifie que le profil utilise Minecraft **1.21.1** et que le jeu a **6 Go** de mémoire.
2. Si tu as ajouté des mods au pack, essaie un nouveau profil de la même version du pack pour voir si l’un d’eux en est la cause.
3. N’écrase ni ton profil ni ton monde pendant tes essais.

## Je n’arrive pas à rejoindre le serveur

- **Message de version :** ta version de Dimensional Chaos doit être exactement celle du serveur (1.1.7.1). Mets le modpack à jour.
- **Serveur absent de la liste :** ajoute `play-dc.shyzos.xyz` dans **Multijoueur > Ajouter un serveur**.

## Le OneBlock ne se casse pas ou ne donne rien

- Sois sur ta propre île ou celle de ton équipe, en **Survie**, à 6 blocs maximum.
- Tiens le bon outil. Si tu en possèdes un, le bloc te demande de l’utiliser.
- Regarde la réserve : accroupis-toi et fais un clic droit sur le OneBlock la main vide.
- Si le OneBlock a disparu, il revient au chargement de ton île. Ton compteur est conservé.

Ne supprime pas les fichiers de sauvegarde de l’île pour forcer une réinitialisation. Si le bloc reste bloqué, garde le message d’erreur et signale-le.

## Les quêtes ou l’agrandissement manquent

Il faut Slate Quests et le livre de quêtes du modpack (**J**). Miner plus n’agrandit pas la bordure à lui seul, mais atteindre un palier peut lancer une phase du OneBlock plus tôt. Si tu as modifié le livre de quêtes toi-même, le mod garde ta version au lieu de l’écraser : sauvegarde-la avant de demander de l’aide.

## Le portail n’est pas allé où je pensais

Vérifie le palier de ton île et `/dc status`. Une dimension doit être installée et débloquée avant que le portail puisse l’utiliser, et le portail ne choisit jamais la même deux fois de suite quand une autre est disponible. Si ton chapitre demande une dimension, il y va en priorité, au plus un jour sur deux.

## Je suis piégé dans une dimension

Suis [S’échapper par la fracture](../fracture-escape/). Sur le serveur officiel, si l’évasion ne marche vraiment pas, demande au staff.

## Mes touches ont changé

Le pack règle quelques touches une seule fois, et seulement celles que tu n’as jamais changées : **R** recharge les armes TACZ, la roue d’outils de Better Inventory est sur le **bouton latéral de la souris (bouton 4)**, le tri sur le **clic molette**, la grande carte de Xaero sur le **pavé numérique 7** et Light Overlay sur **F9**. Remets-les comme tu veux dans **Options > Commandes > Raccourcis clavier**. La liste complète est sur la page [Commandes](../commands/#les-touches-à-connaître).

## Toujours bloqué ?

[Ouvre un ticket](https://github.com/ShyzosCorp/Dimensional-Chaos-Issues/issues/new/choose). Tu ne sais pas si c’est le mod ou le pack ? Utilise le formulaire du modpack.

1. **Explique ce qui s’est passé :** tes versions du mod et du pack, solo, LAN ou serveur, et ce que tu faisais juste avant le problème.
2. **Liste les mods** que tu as ajoutés ou changés. Pour un problème de lag ou de mémoire, indique combien de RAM a le jeu.
3. **Joins** `logs/latest.log`, et le rapport de plantage si le jeu a planté.

:::caution[Les signalements sont publics]
Retire d’abord tout ce qui est personnel : adresses IP, ton nom d’utilisateur dans les chemins de fichiers, jetons. N’envoie ni monde ni fichier de compte.
:::
