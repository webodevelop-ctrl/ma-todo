export const taches = [
  { id: 1, titre: 'Faire les courses', fait: false },
  { id: 2, titre: 'Répondre aux e-mails', fait: true },
  { id: 3, titre: 'Apprendre les modules ES', fait: false },
];

function afficherTaches(liste) {
  console.log('Ma liste de tâches :');
  const aFaire = liste.filter(({ fait }) => !fait);
  const faites = liste.filter(({ fait }) => fait);

  for (const { id, titre, fait } of [...aFaire, ...faites]) {
    console.log(`${id}. [${fait ? 'x' : ' '}] ${titre}`);
  }

  console.log(`Tâches restantes : ${aFaire.length}`);
}

export function supprimerTache(id) {
  const index = taches.findIndex((tache) => tache.id === id);
  if (index === -1) return false;

  taches.splice(index, 1);
  return true;
}

afficherTaches(taches);
