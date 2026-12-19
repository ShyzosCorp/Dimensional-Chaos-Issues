---
title: "Équipes et multijoueur"
description: "Jouer avec des amis : rejoindre le serveur officiel, créer ou rejoindre une équipe, ce qu’une équipe partage, la protection des îles et ce que deviennent tes objets quand tu rejoins."
tableOfContents: true
---

Tu peux jouer seul, avec des amis sur une île partagée, ou sur le serveur officiel avec tout le monde. Les équipes utilisent Slate Teams, inclus dans le modpack.

## Serveur officiel

Rejoins **play-dc.shyzos.xyz**. Le modpack l’ajoute à ta liste de serveurs au premier lancement du jeu. Si tu l’as supprimé, ajoute-le toi-même dans **Multijoueur > Ajouter un serveur**.

- Utilise la **même version de Dimensional Chaos** que le serveur (1.1.7.2). Sinon, le serveur refuse la connexion et t’explique pourquoi.
- La première fois, tu arrives au **hub**. Utilise la boussole ou le portail **Jouer** pour aller sur ton île. Voir [Hub et récompenses](../hub-and-rewards/).
- `/discord` te donne une invitation au Discord de Dimensional Chaos.

Le serveur officiel est hébergé par Apex Hosting, notre partenaire d’hébergement officiel. Tu veux ton propre serveur ? Passe par notre lien partenaire :

[![Dimensional Chaos × Apex Hosting, partenaire d’hébergement officiel](../../../assets/media/apex-partner.png)](https://apexhost.gg/Shyzuu)

## Créer une équipe

1. Appuie sur **K** pour ouvrir le menu Slate Teams.
2. Choisis **Créer une équipe**, donne un nom, puis **Fonder l’équipe**.

Tu gardes ton île et tes objets : ton île devient l’île de l’équipe. Tes quêtes et récompenses sont conservées, donc l’île garde son palier. `/dc team create <nom>` fait la même chose depuis le chat, et `/dc team info` affiche ton équipe et ton île.

:::note
D’autres mods utilisent aussi **K** par défaut. Si K n’ouvre pas le menu d’équipe chez toi, cherche Slate Teams dans **Options > Commandes > Raccourcis clavier**.
:::

## Inviter et rejoindre

1. Un membre de l’équipe t’invite depuis le menu d’équipe avec **Inviter un joueur**, ou avec `/team invite <joueur>`.
2. Tu acceptes depuis ton propre menu d’équipe, ou avec le lien **[Accepter]** dans le chat.

:::danger[Rejoindre une équipe te réinitialise une fois]
Accepter une invitation réinitialise ton **inventaire**, ton **armure et tes accessoires**, ton **coffre de l’Ender**, ton **XP** et tes **tombes non récupérées**, une seule fois. Les blocs et coffres que tu as posés restent en place. Avant d’accepter, range tes affaires dans un coffre, récupère tes tombes et termine ton expédition en cours.
:::

Tu peux aussi demander à rejoindre depuis la liste des équipes. Une demande n’ajoute jamais personne toute seule : un membre qui peut inviter l’approuve, ce qui la transforme en invitation, avec la même réinitialisation. Les équipes sur invitation seulement ne prennent pas de demandes.

## Ce que l’équipe partage

| Partagé par l’équipe | À toi seul |
| --- | --- |
| L’île et sa bordure | Ton inventaire et ton coffre de l’Ender |
| Le OneBlock, son compteur et sa réserve | Ton minuteur d’expédition |
| Le palier de l’île et la progression des quêtes | Tes tombes |

`/spawn` t’emmène sur ta propre île, en solo ou en équipe, et c’est là que tu réapparais.

## Protection des îles

Chaque carré d’île appartient à son équipe, ou à son joueur solo, revendiqué ou non. Sur l’île d’une autre équipe, tu ne peux pas :

- casser ou poser des blocs, ni utiliser portes, coffres et machines ;
- utiliser des seaux, ni frapper ou utiliser animaux, villageois, cadres, bateaux et wagonnets ;
- ramasser d’autres objets que ceux que tu as lâchés.

Les balles et les explosions causées par un joueur n’abîment pas les îles où ce joueur ne peut pas construire. Tu peux revendiquer des chunks avec Slate Teams dans l’Overworld, uniquement à côté de ton propre carré d’île.

:::tip
Tes animaux et tes villageois ne craignent ni les épées, ni les flèches, ni les tridents, ni les balles, ni les potions de dégâts des autres équipes, même sur les parties de ton île non revendiquées. Le feu et la lave peuvent encore les blesser : garde-les loin de tes enclos.
:::

## Quitter, exclure ou céder

Utilise le menu d’équipe pour quitter, exclure un membre, céder la propriété ou dissoudre l’équipe. Tes objets, ton stockage, ton XP et tes tombes sont conservés. Un joueur qui part ou qui est exclu retourne sur sa propre île. L’île de l’équipe reste à l’équipe ; le fondateur la récupère si l’équipe est dissoute.

Les mêmes actions existent dans le chat : `/dc team leave`, `/dc team kick <membre>`, `/dc team transfer <membre>` et `/dc team disband`. Chacune te donne une commande de confirmation à taper dans les 60 secondes.

Les changements d’équipe sont refusés pendant que quelqu’un porte un bloc ou une créature avec Carry On. Pose-le d’abord. Si un changement est refusé, lis le message : rien n’a été modifié ni perdu.
