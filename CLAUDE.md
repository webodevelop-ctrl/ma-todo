# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Run: `npm start` (runs `node index.js`)
- No build, lint, or test tooling is configured, and there are no dependencies.

## Architecture

Tiny Node.js project (CommonJS, no dependencies) with everything in `index.js`:
- `taches`: in-memory array of `{ id, titre, faite }` objects. Nothing is persisted; data resets on every run.
- `afficher(liste)`: prints the list as `[x]`/`[ ]` lines plus a "Tâches restantes" count, then is called once at module load.

The code, README, and identifiers are in French (`taches`, `titre`, `faite`, `afficher`); keep new code and docs consistent with that.

Note: the README's sample output omits the trailing "Tâches restantes : N" line that `index.js` actually prints.
