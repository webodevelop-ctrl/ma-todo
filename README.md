# ma-todo

Un petit projet Node.js (modules ES) qui affiche une liste de tâches en mémoire.

## Utilisation

```sh
npm start
```

Aucune dépendance à installer.

## Structure d'une tâche

| Champ   | Type    | Description                |
| ------- | ------- | -------------------------- |
| `id`    | nombre  | Identifiant unique         |
| `titre` | texte   | Intitulé de la tâche       |
| `fait`  | booléen | `true` si elle est terminée |

Les tâches sont définies dans `index.js` et ne sont pas sauvegardées.
