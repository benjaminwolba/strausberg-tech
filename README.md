# strausberg-tech

Website for [Strausberg.tech](https://strausberg.tech), built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

English is served at `/`, German at `/de/`. Change both languages together.

- `src/data/vision.ts`: text of the home page and navigation, in both languages
- `src/pages/manifest.md` and `src/pages/de/manifest.md`: the full manifest (status quo, analysis, vision)
- `src/data/site.ts`: who runs the site; **fill this in before launch**, the legal pages and contact links read from it
- `src/data/map.json`: map outlines, © OpenStreetMap contributors (ODbL)
