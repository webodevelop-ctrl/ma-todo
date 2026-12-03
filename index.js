const taches = [
  { id: 1, titre: "Apprendre Node.js", faite: true },
  { id: 2, titre: "Écrire ma première todo", faite: false },
  { id: 3, titre: "Boire un café", faite: false },
];

function afficher(liste) {
  console.log("Ma todo-list :");
  const aFaire = liste.filter((t) => !t.faite);
  const faites = liste.filter((t) => t.faite);
  for (const t of [...aFaire, ...faites]) {
    console.log(`  [${t.faite ? "x" : " "}] ${t.id}. ${t.titre}`);
  }
  compterRestantes(liste);
}

/**
 * Compte les tâches non faites de la liste et affiche le total dans la console.
 *
 * @param {{ id: number, titre: string, faite: boolean }[]} liste - Les tâches à examiner.
 * @returns {number} Le nombre de tâches restantes.
 */
function compterRestantes(liste) {
  const restantes = liste.filter((t) => !t.faite).length;
  console.log(`${restantes} tâche(s) restante(s)`);
  return restantes;
}

function supprimer(liste, id) {
  return liste.filter((t) => t.id !== id);
}

function renommerTache(id, titre) {
  if (typeof titre !== "string" || titre.trim() === "") {
    console.error("Titre vide : renommage refusé.");
    return false;
  }
  const tache = taches.find((t) => t.id === id);
  if (!tache) {
    console.error(`Tâche introuvable : id ${id}.`);
    return false;
  }
  tache.titre = titre.trim();
  return true;
}

function marquerFaite(id) {
  const tache = taches.find((t) => t.id === id);
  if (!tache) {
    console.error(`Tâche introuvable : id ${id}.`);
    return false;
  }
  tache.faite = true;
  return true;
}

if (require.main === module) {
  afficher(taches);
}

module.exports = {
  taches,
  afficher,
  compterRestantes,
  supprimer,
  renommerTache,
  marquerFaite,
};
