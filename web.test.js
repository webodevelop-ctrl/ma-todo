const { test, before, after } = require("node:test");
const assert = require("node:assert");
const http = require("node:http");
const { rendrePage, creerServeur } = require("./web.js");

const liste = [
  { id: 1, titre: "Déjà fait", faite: true },
  { id: 2, titre: '<script>alert("x")</script> & co', faite: false },
];

let serveur;
let url;

before(async () => {
  serveur = creerServeur(liste);
  await new Promise((resolve) => serveur.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${serveur.address().port}`;
});

after(() => new Promise((resolve) => serveur.close(resolve)));

test("rendrePage échappe les titres", () => {
  const page = rendrePage(liste);
  assert.ok(!page.includes("<script>"));
  assert.ok(
    page.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; co"),
  );
});

test("rendrePage place les tâches à faire en premier et les compte", () => {
  const page = rendrePage(liste);
  assert.ok(page.indexOf("(à faire)") < page.indexOf("(faite)"));
  const compteur = page.indexOf("<p>1 tâche(s) restante(s)</p>");
  assert.ok(compteur > page.indexOf("</h1>"));
  assert.ok(compteur < page.indexOf("<ul>"));
});

test("GET / renvoie la page HTML", async () => {
  const reponse = await fetch(`${url}/?a=1`);
  assert.strictEqual(reponse.status, 200);
  assert.match(reponse.headers.get("content-type"), /text\/html/);
  assert.match(await reponse.text(), /Déjà fait/);
});

test("un chemin inconnu renvoie 404", async () => {
  const reponse = await fetch(`${url}/inconnu`);
  assert.strictEqual(reponse.status, 404);
});

test("une méthode autre que GET ou HEAD renvoie 405", async () => {
  const reponse = await fetch(url, { method: "POST" });
  assert.strictEqual(reponse.status, 405);
  assert.strictEqual(reponse.headers.get("allow"), "GET, HEAD");
});

test("un en-tête Host étranger est refusé avec 403", async () => {
  const statut = await new Promise((resolve, reject) => {
    http
      .get(url, { headers: { Host: "exemple.test" } }, (reponse) => {
        reponse.resume();
        resolve(reponse.statusCode);
      })
      .on("error", reject);
  });
  assert.strictEqual(statut, 403);
});
