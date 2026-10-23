// EXEMPLE NON EXÉCUTÉ : React, react-dom et un transpileur JSX ne sont pas
// installés dans ce projet. Voir la liste des dépendances manquantes ci-dessous.
//
// Dépendances à ajouter pour l'exécuter :
//   npm i react react-dom
//   npm i -D @testing-library/react jsdom @babel/preset-react (ou vitest/jest)
//
// Exemple avec Vitest + Testing Library :
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import TodoItem from "./TodoItem.jsx";

test("affiche le titre de la tâche", () => {
  render(<TodoItem id={1} titre="Boire un café" faite={false} />);
  expect(screen.getByText("Boire un café")).toBeTruthy();
});

test("la case est cochée quand la tâche est faite", () => {
  render(<TodoItem id={1} titre="Apprendre Node.js" faite={true} />);
  expect(screen.getByRole("checkbox").checked).toBe(true);
});

test("appelle onBasculer avec l'id au clic sur la case", () => {
  const onBasculer = vi.fn();
  render(<TodoItem id={2} titre="Écrire" faite={false} onBasculer={onBasculer} />);
  fireEvent.click(screen.getByRole("checkbox"));
  expect(onBasculer).toHaveBeenCalledWith(2);
});

test("appelle onSupprimer avec l'id au clic sur le bouton", () => {
  const onSupprimer = vi.fn();
  render(<TodoItem id={3} titre="Café" faite={false} onSupprimer={onSupprimer} />);
  fireEvent.click(screen.getByRole("button", { name: /supprimer/i }));
  expect(onSupprimer).toHaveBeenCalledWith(3);
});
