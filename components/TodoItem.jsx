import React from "react";

/**
 * Affiche une tâche. Composant de présentation : les actions sont
 * déléguées au parent via `onBasculer` et `onSupprimer`.
 *
 * @param {object} props
 * @param {number} props.id
 * @param {string} props.titre
 * @param {boolean} props.faite
 * @param {(id: number) => void} [props.onBasculer]
 * @param {(id: number) => void} [props.onSupprimer]
 */
function TodoItem({ id, titre, faite, onBasculer, onSupprimer }) {
  return (
    <li className={faite ? "tache tache--faite" : "tache"}>
      <label>
        <input
          type="checkbox"
          checked={faite}
          onChange={() => onBasculer && onBasculer(id)}
        />
        <span>{titre}</span>
      </label>
      <button
        type="button"
        aria-label={`Supprimer ${titre}`}
        onClick={() => onSupprimer && onSupprimer(id)}
      >
        Supprimer
      </button>
    </li>
  );
}

export default TodoItem;
