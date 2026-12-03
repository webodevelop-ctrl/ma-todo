const http = require("node:http");
const { taches, compterRestantes } = require("./index.js");

const ENTITES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function echapper(texte) {
  return String(texte).replace(/[&<>"']/g, (c) => ENTITES[c]);
}

function rendrePage(liste) {
  const aFaire = liste.filter((t) => !t.faite);
  const faites = liste.filter((t) => t.faite);
  const elements = [...aFaire, ...faites]
    .map((t) => {
      const titre = echapper(t.titre);
      return t.faite
        ? `      <li><s>${titre}</s> (faite)</li>`
        : `      <li>${titre} (à faire)</li>`;
    })
    .join("\n");

  // compterRestantes() affiche aussi le total dans la console du serveur.
  const restantes = compterRestantes(liste);

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ma todo-list</title>
    <style>
      :root { color-scheme: light dark; }
      body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 2rem auto; padding: 0 1rem; }
      li { margin: 0.5rem 0; }
    </style>
  </head>
  <body>
    <main>
      <h1>Ma todo-list</h1>
      <p>${restantes} tâche(s) restante(s)</p>
      <ul>
${elements}
      </ul>
    </main>
  </body>
</html>
`;
}

function creerServeur(liste = taches) {
  return http.createServer((requete, reponse) => {
    // Refuse les autres noms d'hôte (protection contre le DNS rebinding).
    const hote = (requete.headers.host || "").replace(/:\d+$/, "");
    if (hote !== "localhost" && hote !== "127.0.0.1") {
      reponse.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      reponse.end("Hôte non autorisé");
      return;
    }
    const chemin = requete.url.split("?")[0];
    if (chemin !== "/") {
      reponse.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      reponse.end("Page introuvable");
      return;
    }
    if (requete.method !== "GET" && requete.method !== "HEAD") {
      reponse.writeHead(405, {
        "Content-Type": "text/plain; charset=utf-8",
        Allow: "GET, HEAD",
      });
      reponse.end("Méthode non autorisée");
      return;
    }
    reponse.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    reponse.end(rendrePage(liste));
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const serveur = creerServeur();
  serveur.on("error", (erreur) => {
    console.error(`Impossible de démarrer le serveur : ${erreur.message}`);
    process.exitCode = 1;
  });
  // Écoute en local uniquement : la page n'est pas exposée sur le réseau.
  serveur.listen(port, "127.0.0.1", () => {
    console.log(`Todo-list disponible sur http://localhost:${port}`);
  });
}

module.exports = { echapper, rendrePage, creerServeur };
