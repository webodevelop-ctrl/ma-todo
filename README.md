# ma-todo

Mini-projet Node.js : affiche une petite liste de tâches stockée en mémoire.

## Lancer

```sh
npm start
```

## Page web

```sh
npm run web
```

Ouvrir ensuite <http://localhost:3000>. Le serveur n'écoute qu'en local ; la variable `PORT` permet de changer de port.

## Fonctions

### `marquerFaite(id)`

Marque comme faite la tâche d'identifiant `id` dans `taches` (`faite` passe à `true`).

- Retourne `true` si la tâche a été trouvée et mise à jour.
- Retourne `false` et affiche une erreur si aucune tâche ne porte cet `id`.

```js
const { marquerFaite } = require("./index");

marquerFaite(2); // true
marquerFaite(99); // false (« Tâche introuvable : id 99. »)
```

## Exemple de sortie

```
Ma todo-list :
  [x] 1. Apprendre Node.js
  [ ] 2. Écrire ma première todo
  [ ] 3. Boire un café
```
