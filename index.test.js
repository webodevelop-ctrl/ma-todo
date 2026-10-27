const { test, describe, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert");
const { taches, supprimer, renommerTache } = require("./index.js");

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

describe("renommerTache", () => {
  let etatInitial;
  let erreurs;
  let consoleErrorOriginal;

  beforeEach(() => {
    etatInitial = taches.map((t) => ({ ...t }));
    erreurs = [];
    consoleErrorOriginal = console.error;
    console.error = (...args) => erreurs.push(args.join(" "));
  });

  afterEach(() => {
    console.error = consoleErrorOriginal;
    taches.length = 0;
    taches.push(...etatInitial.map((t) => ({ ...t })));
  });

  test("renomme une tâche existante et renvoie true", () => {
    assert.strictEqual(renommerTache(2, "Nouveau titre"), true);
    assert.strictEqual(taches.find((t) => t.id === 2).titre, "Nouveau titre");
    assert.strictEqual(erreurs.length, 0);
  });

  test("trime le titre", () => {
    assert.strictEqual(renommerTache(3, "   Boire un thé \t\n"), true);
    assert.strictEqual(taches.find((t) => t.id === 3).titre, "Boire un thé");
  });

  test("conserve id et état faite de la tâche renommée", () => {
    renommerTache(1, "Maîtriser Node.js");
    assert.deepStrictEqual(taches.find((t) => t.id === 1), {
      id: 1,
      titre: "Maîtriser Node.js",
      faite: true,
    });
  });

  test("ne modifie pas les autres tâches", () => {
    renommerTache(2, "Autre");
    for (const avant of etatInitial.filter((t) => t.id !== 2)) {
      assert.deepStrictEqual(taches.find((t) => t.id === avant.id), avant);
    }
    assert.strictEqual(taches.length, etatInitial.length);
  });

  test("accepte un titre identique à l'actuel", () => {
    assert.strictEqual(renommerTache(3, "Boire un café"), true);
    assert.strictEqual(taches.find((t) => t.id === 3).titre, "Boire un café");
  });

  for (const [nom, valeur] of [
    ["chaîne vide", ""],
    ["espaces seuls", "   \t\n"],
    ["undefined", undefined],
    ["null", null],
    ["nombre", 42],
    ["objet", {}],
    ["tableau", ["x"]],
    ["booléen", true],
  ]) {
    test(`refuse un titre invalide (${nom}) sans rien modifier`, () => {
      assert.strictEqual(renommerTache(1, valeur), false);
      assert.deepStrictEqual(taches, etatInitial);
      assert.strictEqual(erreurs.length, 1);
    });
  }

  test("signale un id absent avec console.error et renvoie false", () => {
    assert.strictEqual(renommerTache(999, "Titre"), false);
    assert.deepStrictEqual(taches, etatInitial);
    assert.strictEqual(erreurs.length, 1);
    assert.match(erreurs[0], /999/);
  });

  test("ne confond pas un id de type chaîne avec un id numérique", () => {
    assert.strictEqual(renommerTache("1", "Titre"), false);
    assert.deepStrictEqual(taches, etatInitial);
  });

  test("renvoie false sur une liste vide", () => {
    taches.length = 0;
    assert.strictEqual(renommerTache(1, "Titre"), false);
    assert.strictEqual(taches.length, 0);
    assert.strictEqual(erreurs.length, 1);
  });
});
