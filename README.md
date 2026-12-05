# Portfolio

One-page reading portfolio with a slot for an enhanced theme. The reading page is the page Vercel serves. The enhanced view loads only after a small gate in the document head allows it.

Edit the copy in [`src/content/site.ts`](src/content/site.ts). That file is the only place the words live.

```bash
npm install
npm run dev
```

`npm test` checks the gate. `npm run build` writes the static site to `dist/`.

The theme slot is [`src/enhance/match.ts`](src/enhance/match.ts) and [`src/enhance/mount.ts`](src/enhance/mount.ts). `match` stays synchronous and import-free so the build can inline it. `mount` may import anything and runs only after the gate chooses the enhanced view. Until `match` returns true, every visitor gets the reading page.

On Vercel, use the Astro preset. The build is static, so no server adapter is required. Output directory: `dist`.
