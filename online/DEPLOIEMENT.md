# Déployer son serveur Arène (S8, 25 min)

Objectif : une URL `https://…` qui sert le client **et** le WebSocket, pour jouer entre deux postes qui ne se voient pas.


## Principe

Un seul service Node : `npm run build` construit le client dans `client/dist`, `npm start` lance `server/src/server.ts` qui sert ces fichiers et accepte les WebSockets sur `/ws`. Le port vient de la variable `PORT` (fournie par l'hébergeur).


## Sur un hébergeur PaaS (Render, Railway, Fly.io…)

Les offres et écrans changent ; la mécanique est la même partout :

| Réglage | Valeur |
|---|---|
| Dépôt | votre dépôt Git (public ou connecté) |
| Répertoire racine | le dossier qui contient `package.json` avec les `workspaces` (ici `.`) |
| Runtime | Node 22 ou plus récent (24 recommandé : plus besoin du drapeau) |
| Commande de build | `npm ci && npm run build` |
| Commande de démarrage | `npm start` |
| Port | celui que l'hébergeur met dans `PORT` (rien à configurer) |
| WebSockets | activés par défaut sur ces hébergeurs ; vérifier si l'offre gratuite les coupe |

Après le premier déploiement : ouvrir l'URL, rejoindre une salle depuis deux navigateurs (ou deux postes), vérifier que la présence se met à jour. Le client utilise automatiquement `wss://` quand la page est en `https://`.

Les offres gratuites **endorment** souvent le service après quelques minutes d'inactivité : le premier joueur attend 30 à 60 s. C'est normal ; le dire aux testeurs.
