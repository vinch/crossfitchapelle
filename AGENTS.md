# CrossFit Chapelle

Le site de la salle CrossFit Chapelle (Chapelle-lez-Herlaimont) : une page publique avec la présentation, les abonnements, les horaires et le contact, et un petit admin pour tenir les horaires à jour. Un horaire faux, ou un admin ouvert à n'importe qui, le rendrait pire qu'inutile.

## Où vivent les choses

- `src/routes/+page.svelte` : la page publique. Les horaires sont lus dans Supabase par le navigateur.
- `src/routes/admin/` : horaires et types de cours. Connexion par lien e-mail, sans inscription ; `+layout.server.ts` demande à la base (`is_admin()`) si le compte est administrateur.
- `src/lib/supabase/` : les deux clients (navigateur et serveur) et les types des tables.
- `src/env.ts` : les variables d'environnement, lues par `$app/env/public`. Les deux sont publiques : ce sont les règles d'accès (RLS) de `supabase/migrations/` qui protègent les données.
- `static/CTA1.jpg` à `CTA32.jpg` : les photos tirées au hasard sur l'accueil (`CTA_COUNT` dans `src/routes/+page.server.ts`).

## Langues

Interface et commentaires en français ; code, base de données, commits et pull requests en anglais.

## Commandes

npm, pas pnpm : le projet a un `package-lock.json`.

```sh
npm run dev
npm run check            # types
take-turns npm run verify   # types et build : avant chaque pull request
```

## Technique

- SvelteKit 3 : sa configuration est dans `vite.config.ts` (plus de `svelte.config.js`), les imports internes s'écrivent `#lib/….ts` avec l'extension.
- TypeScript 7 : un fichier de route (`+page.ts`, `+layout.server.ts`, `+server.ts`, `hooks.server.ts`…) donne son type à tout ce qu'il exporte (`load: PageServerLoad`, `prerender: PrerenderOption`). svelte-check ne le devine plus, et une option mal écrite passerait sans un mot. Les `.svelte` sont lus par `contentMappers`, dans `tsconfig.json`.
- `build.target` garde la mise en page mobile sur les iPhones d'avant iOS 16.4 : ne pas l'enlever.

## En ligne

Vercel (équipe Diogeno, Node 26 par `engines`) : fusionner dans `main` met en ligne sur www.crossfitchapelle.com. La base Supabase est celle de la production, même en local : un horaire modifié dans l'admin local change le vrai site.

Rules common to every project: rules/every-project.md in vinch/toolbox.
