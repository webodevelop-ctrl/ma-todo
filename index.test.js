const test = require("node:test");
const assert = require("node:assert");
const { supprimer } = require("./index.js");

const liste = () => [
  { id: 1, titre: "Apprendre Node.js", faite: true },
  { id: 2, titre: "Écrire ma première todo", faite: false },
  { id: 3, titre: "Boire un café", faite: false },
];

test("supprimer retire la tâche ayant cet id", () => {
  const resultat = supprimer(liste(), 2);
  assert.deepStrictEqual(
    resultat.map((t) => t.id),
    [1, 3]
  );
});

test("supprimer ne change rien si l'id n'existe pas", () => {
  assert.deepStrictEqual(supprimer(liste(), 99), liste());
});

test("supprimer ne modifie pas la liste d'origine", () => {
  const original = liste();
  supprimer(original, 1);
  assert.strictEqual(original.length, 3);
});
