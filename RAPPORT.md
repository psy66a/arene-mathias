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