# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Run: `npm start` (runs `node index.js`)
- Test: `npm test` (runs `node --test`, the built-in Node runner; tests live in `index.test.js`)
- No build or lint script. Any dependencies are dev-only: check `package.json` and `node_modules/` rather than assuming there are none.

## Architecture

Tiny Node.js project (CommonJS):
- `index.js`: `taches`, an in-memory array of `{ id, titre, faite }` objects (nothing is persisted; data resets on every run), plus `afficher(liste)`, `supprimer(liste, id)` and `renommerTache(id, titre)`, all exported with `module.exports`. `afficher(taches)` runs only when the file is executed directly (`require.main === module`).
- `index.test.js`: `node:test` tests for the exported functions.
- `web.js`: read-only web page listing `taches`, served with `node:http` on `127.0.0.1` (`npm run web`, port 3000 or `PORT`); tests in `web.test.js`.
- `components/`: React example components (`TodoItem.jsx`, `TodoList.jsx`) with their `.test.jsx` files; the Node test runner does not run them.
- `.claude/`: shared project settings (permissions, hooks), project skills and subagents.

The code, README, and identifiers are in French (`taches`, `titre`, `faite`, `afficher`); keep new code and docs consistent with that.

Note: the README's sample output omits the trailing "Tâches restantes : N" line that `index.js` actually prints.
