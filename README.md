# cheyzhang.github.io

My personal site, built with [Astro](https://astro.build) + Tailwind and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Name, nav, links, interests/topics, résumé link | `src/consts.ts` |
| "now" page + home "currently" snippet | `src/data/now.ts` |
| Experience timeline | `src/data/experience.ts` |
| Blog posts | `src/content/writing/*.md` (copy `_template.md`) |
| Projects | `src/content/projects/*.md` |
| Films | `src/content/films/*.md` (copy `_template.md`) |
| Colors, fonts | `src/styles/global.css`, `astro.config.mjs` |

Tags on posts and projects are topic slugs from `src/consts.ts`, and each topic gets its own `/topics/<slug>` page automatically.
