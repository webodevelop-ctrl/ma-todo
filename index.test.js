import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { supprimerTache, taches } from './index.js';

const tachesInitiales = structuredClone(taches);

beforeEach(() => {
  taches.splice(0, taches.length, ...structuredClone(tachesInitiales));
});

test('supprimerTache retire la tâche correspondante et renvoie true', () => {
  const attendues = tachesInitiales.filter(({ id }) => id !== 2);

  assert.equal(supprimerTache(2), true);
  assert.deepEqual(taches, attendues);
});

test("supprimerTache renvoie false et ne modifie pas la liste si l'id n'existe pas", () => {
  assert.equal(supprimerTache(99), false);
  assert.deepEqual(taches, tachesInitiales);
});
