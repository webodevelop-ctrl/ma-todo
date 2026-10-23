import React from "react";
import TodoItem from "./TodoItem.jsx";

/**
 * Affiche la liste des tâches et le nombre de tâches restantes.
 * Composant de présentation : les actions sont déléguées au parent.
 *
 * @param {object} props
 * @param {{ id: number, titre: string, faite: boolean }[]} props.taches
 * @param {(id: number) => void} [props.onBasculer]
 * @param {(id: number) => void} [props.onSupprimer]
 */
function TodoList({ taches, onBasculer, onSupprimer }) {
  const restantes = taches.filter((t) => !t.faite).length;

  return (
    <section>
      {taches.length === 0 ? (
        <p>Aucune tâche.</p>
      ) : (
        <ul>
          {taches.map((t) => (
            <TodoItem
              key={t.id}
              id={t.id}
              titre={t.titre}
              faite={t.faite}
              onBasculer={onBasculer}
              onSupprimer={onSupprimer}
            />
          ))}
        </ul>
      )}
      <p>Tâches restantes : {restantes}</p>
    </section>
  );
}

export default TodoList;
