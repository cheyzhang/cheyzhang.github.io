# cheyzhang.github.io

My personal site: four flashcards (who / what / where / why) in five scripts, a projects page, and a little translation game. Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Card text (who / what / where) | `src/pages/index.astro` |
| "Why" pills and their popups (films, books, travel…) | `src/data/why.ts` (bump `UPDATED` when you edit) |
| Card words, translations, game vocab | `src/data/words.ts` |
| Projects | `src/content/projects/*.md` (leave out `image` for the 作 tile) |
| Photos, posters, book covers | `src/assets/photos/`, `src/assets/covers/` |
| Links, contact form key | `src/consts.ts` |
| Styles | `src/styles/global.css` |

Visitor stats are added at deploy time from the `STATS_CODE` repository secret. Contact form: Web3Forms.
