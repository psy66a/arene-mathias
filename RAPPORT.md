## Rendu A
### Ce qui a été fait
2 composants natifs : score-board pour afficher le score et x-timer pour le chrono
le README

### Un blocage et sa solution
Mon dépôt était en bazar et ne respectait pas la structure demandée : le S1 était dans un dossier appelé "solo", le S2 séparé du 1 dans un dossier "TP2", et le S4 dans "S4-arene-react".

J'ai aussi renommé le dépôt en "arene-mathias", car de base c'était "r505".


#### Ce qui a été produit par l'IA
quasi la totalité, mais je nuance car je me concentre sur la compréhension du code et c'est très rare que je garde du code sans le comprendre. Je suis très mauvais pour en produire mais au niveau pour le comprendre.

#### Ce que j'ai gardé, modifié ou jeté
gardé : les commandes Git pour réorganiser le dépôt et ajouter le tag
modifié : le README, l'ia m'a fait un plan que j'ai remplis avec ce que j'ai compris/produis
jeté : un composant "game-hud" que je n'avais pas fait en cours et que l'ia m'a automatiquement fait car j'avais envoyé le sujet

#### Un cas où elle s'est trompée
Elle m'a donné des commandes qui ne marchent pas sous Windows PowerShell ("rm -rf" et le dossier "/tmp"), alors que je suis sous Windows. J'ai dû utiliser "Remove-Item" à la place.






## Rendu B

### Ce qui a été fait
- le lobby : la liste des joueurs, le formulaire contrôlé et 2 joueurs max
- "loadLevel" : on charge un niveau avec "fetch" et on valide avec "isLevel"
- "GameScene" : la partie dans "useEffect", avec abonnements, clavier et le nettoyage
- un quatrième niveau "piliers"

### Un blocage et sa solution
J'ai voulu lancer git rm dans mes fichiers sur ma clé USB mais Git a refusé car la clé enregistre pas le propriétaire des fichiers donc Git ne lui faisait pas confiance. J'ai déplacé le dépôt sur mon disque C et il a accepté.


#### Ce qui a été produit par l'IA
Comme rendu A au dessus mais j'ai eu + de mal à comprendre certains concepts à des moments

#### Ce que j'ai gardé, modifié ou jeté
gardé : "loadLevel" et l'effet de "GameScene"
modifié : l'appel draw(), que j'ai du corriger
jeté : le nom "Spirale" proposé pour le 4e niveau

#### Un cas où elle s'est trompée
Dans "GameScene", elle a écrit "draw()" sans argument, alors que "draw" attendait l'état du jeu. TypeScript l'a signalé avec l'erreur "Expected 1 arguments, but got 0" et j'ai corrigé en "draw(game.snapshot)".







## Rendu C

### Ce qui a été fait
le serveur "room.ts" : le chat, "ready" et "cursor" qui mettent à jour la présence, puis "start", "startGame", "tick" et "turn" pour la partie
le hook "useWebSocket" : la connexion, la validation des messages avec "parseServerMessage", le nettoyage et la reconnexion (1 s, 2 s, 4 s, 8 s max)
le "OnlineGame" : les trois effets : créer le renderer, dessiner à chaque état et brancher le clavier.
le déploiement sur Render : https://arene-mathias.onrender.com

### Un blocage et sa solution
Quand je testais le chat le serveur plantait et la salle repassait à 0 joueur. Les cas ready et cursor de room.ts appelaient encore "todo" et le client envoyait un message "cursor" dès qu'on bougeait la souris. J'ai écrit les deux cas (mettre à jour le membre puis "broadcastPresence()") et le serveur ne plantait plus.


#### Ce qui a été produit par l'IA
Comme pour les autres rendus mais c'est le rendu où j'ai le + écrit de moi-même le code et j'ai beaucoup + compris que pour le rendu B

#### Ce que j'ai gardé, modifié ou jeté
Quand je testais le chat, le serveur plantait et la salle repassait à "0 joueur". Les cas "ready" et "cursor" de "room.ts" appelaient encore "todo", qui lève une erreur, et le client envoie un message "cursor" dès qu'on bouge la souris. J'ai écrit ces deux cas (mettre à jour le membre puis "broadcastPresence()") et le serveur ne plante plus.

#### Un cas où elle s'est trompée
Pour la reconnexion, elle m'a dit de remplacer tout le "useEffect" "jusqu'à }, [])". Mais la fonction "send" juste en dessous finit aussi par "}, [])", donc je l'ai supprimée sans faire exprès et "return { status, send }" était en erreur. J'ai remis "send" à sa place.







