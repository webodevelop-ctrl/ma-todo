// EXEMPLE NON EXÉCUTÉ : React, react-dom et un transpileur JSX ne sont pas
// installés dans ce projet. Dépendances à ajouter :
//   npm i react react-dom
//   npm i -D vitest jsdom @testing-library/react
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import TodoList from "./TodoList.jsx";

const taches = [
  { id: 1, titre: "Apprendre Node.js", faite: true },
  { id: 2, titre: "Écrire ma première todo", faite: false },
  { id: 3, titre: "Boire un café", faite: false },
];

test("affiche toutes les tâches", () => {
  render(<TodoList taches={taches} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
});

test("affiche le nombre de tâches restantes", () => {
  render(<TodoList taches={taches} />);
  expect(screen.getByText("Tâches restantes : 2")).toBeTruthy();
});

test("affiche un message quand la liste est vide", () => {
  render(<TodoList taches={[]} />);
  expect(screen.getByText("Aucune tâche.")).toBeTruthy();
  expect(screen.getByText("Tâches restantes : 0")).toBeTruthy();
});

test("transmet l'id à onSupprimer", () => {
  const onSupprimer = vi.fn();
  render(<TodoList taches={taches} onSupprimer={onSupprimer} />);
  fireEvent.click(screen.getByRole("button", { name: "Supprimer Boire un café" }));
  expect(onSupprimer).toHaveBeenCalledWith(3);
});
