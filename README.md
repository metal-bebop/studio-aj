# Studio AJ | Gallery Site

Photo gallery site served at **https://studio-aj.net**. Angular 20 single-page app hosted on GitHub Pages from the `gh-pages` branch of `github.com/metal-bebop/studio-aj`.

## Image Storage + Compression

- `public/assets/albums/<Album Name>/` holds one folder per album, with the photos inside it.
- `compress-and-gen-manifest.js` makes a smaller `.webp` copy of every photo and writes `public/assets/albums/manifest.json`, which lists every album and its images.
- The app imports `manifest.json` **at build time** (`src/app/albumCollection/albumCollection.ts`). The gallery page shows one link per album, using the folder name in lowercase. The album page shows a masonry grid of the compressed `.webp` copies. Clicking one opens the full-size original in a GLightbox lightbox.

## Adding Images

1. Make a folder for the album. The folder name is shown on the site in lowercase, and the URL uses its kebab-case form. Albums are listed in the order the filesystem returns them, which is roughly alphabetical.
2. **Copy** photos into it. Supported types: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`, `.svg`.
3. Run the script (`npm start` does this automatically)
4. Check the result at http://localhost:4200
5. Deploy (see below).

Removing a photo or an album works the same way: delete it from the album folder, then re-run the script. You also need to delete the matching file or folder under `compressed/` by hand, because the script never cleans that folder up.

## Deployment

Deployment uses [`angular-cli-ghpages`](https://github.com/angular-schule/angular-cli-ghpages). It is configured as the `deploy` target in `angular.json`:

```json
"deploy": {
  "builder": "angular-cli-ghpages:deploy",
  "options": { "cname": "studio-aj.net" }
}
```

To deploy:

```bash
node compress-and-gen-manifest.js   # make sure manifest/compressed images are current
npx ng deploy
```

`ng deploy` does the following:

1. Runs a production `ng build`. This copies everything in `public/` (all the photos) into `dist/studio-aj/browser`.
2. Adds `CNAME` (containing `studio-aj.net`), `.nojekyll` and a `404.html` copy of `index.html`.
3. Commits that output as "Auto-generated commit" and **force-pushes it to the `gh-pages` branch** of the `origin` remote.

GitHub Pages then serves `gh-pages` at studio-aj.net, usually within a minute or two. The `main` branch is never deployed directly, and no CI or GitHub Actions workflow is involved. Deploys come only from this machine.

## Known quirks

- Album pages get their image list from router navigation state. Reloading or opening a direct link to `/gallery/<album>` therefore shows an empty page; only navigating from the gallery page works.
