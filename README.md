## Lancer le projet
rendu A :
cd solo
npm install
npm run dev

rendu B :
cd react
npm install
npm run dev

rendu C :
ouvrir deux terminaux
cd online
npm install
npm run dev:server / npm run dev:client

## Composant <score-board>
affiche le score du joueur sous la forme "Score : 12"

### Attributs
value : affiche le score
label : c'est le texte avant le score

### Propriétés
value permet de lire ou changer le score en JS, ça met à jour l'attribut

### Slots
aucun

### Événements
aucun

### Exemple
<score-board label="Score" value="0"></score-board>

const board = document.querySelector('score-board')!
board.value = 5