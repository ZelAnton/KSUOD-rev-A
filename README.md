# КСУОД website

Static site of КСУОД, the producer of the КСУОД IPS system (PLM, MPM, CAD).
The site has 12 pages and a 404 page. It has two themes. The build has no dependencies.

## Commands

Node 20 or later is necessary.

| Command | Result |
|---|---|
| `node build.mjs` | Builds the site into `dist/`. |
| `node check.mjs` | Checks links, anchors, page heads, image files, and words in `dist/`. |
| `node serve.mjs` | Opens `dist/` at `http://localhost:4173`. |

To publish the site, copy the contents of `dist/` to the web server.
All links are relative, so the site also works in a subfolder.
On the server, turn on gzip or Brotli compression for HTML, CSS, JavaScript, and SVG. The preview server does not compress files.
If the address of the site changes, change `home` in `src/content/company.mjs`.

## Preview on GitHub Pages

Each push to `main` starts `.github/workflows/pages.yml`. It builds the site, checks it, and publishes it on GitHub Pages.
The workflow gives the address of the preview in `SITE_ORIGIN`. If this address is not `home`, each page gets `noindex`, so the preview does not compete with the main site in search.

## Where to change things

| To change | Edit |
|---|---|
| Company data, contacts, document links | `src/content/company.mjs` |
| Product names, texts, and roles in the filter | `src/content/products.mjs` |
| Page texts and prices | `src/pages.mjs` |
| Menu, header, footer | `src/layout.mjs` |
| Colors, type, layout | `src/assets/site.css` |
| Drawings | `drawings/scenes/` |

After a change, run `node build.mjs`, and then `node check.mjs`. Do not edit `dist/`: each build replaces it.

## Rules

- Some words must not appear on the site. Put them in `banned-words.local.txt`, one regular expression per line. `check.mjs` finds them. Git ignores this file: do not add it, and do not write these words in the repository.
- Keep the product names IMBase, IMH, IMProject, IMShape, and IMCADConverter. The site owner decided this.
- Write in Russian. Use Latin letters only for names of systems and formats.
  Add a new name to the list in `check.mjs`.
- Give each drawing a light version and a dark version. `src/art.mjs` connects them to the themes.
- Do not add customers, numbers, or certificates without a source.

## Design

The site looks like an engineering document:

- The home page opens with a bearing unit that comes apart along its axis. Each callout gives the name of the part and its material or standard. Do not use the names of site sections as callouts.
- The CAD integrations on the home page follow an electrical diagram: a bus leaves the IPS block, and each system joins it. Each system links to its module. To change the list, edit `branches` in `src/pages.mjs`.
- In the dark theme, the metal is lighter than the page, and its edges are darker than the metal. Do not use light edges: they look sharp. The colors are in `PAL` in `drawings/scenes/rig.js`.
- The product table follows a parts list: a thick frame, thick column lines, and thin row lines.
- The footer follows the title block of a drawing. The sheet number is the number of the page.

The light theme is the default. The browser keeps the choice of the visitor.
The fonts are Sofia Sans and Sofia Sans Semi Condensed (SIL Open Font License). The site serves them itself.

## Request form

The site has no server part. The form makes a letter and opens the mail program of the visitor.
To send requests directly from the page, add a server handler, consent to data processing, and a privacy policy.

## Drawings

The scripts in `drawings/` render the scenes from 3D models and prepare the pictures in `drawings/source/`.
`render.mjs` makes three sizes of each drawing: 3840 px (`-l`) for large and dense screens, 2560 px, and 1100 px (`-s`) for phones. `src/art.mjs` selects the size.
The scene `states` makes one small image with five equal cells: the states of the part on the home page.
The scene `core` makes the picture of the PLM core on the home page.
The files `src/assets/field-front.svg` and `src/assets/field-section.svg` are views of the unit from the first screen. They are masks: the color comes from `--view` in `site.css`. They show only in the side margins, from 100em.
On pages up to 64em wide, the drawing is under the text, not behind it.

On wide screens, text and drawings share one centered stage: `--wrap`, `--stage`, and `--gap` in `src/assets/site.css`. This keeps the left and right sides in balance.
Set the size and position of a drawing from `--stage`, not from `vw`. From 64em, the root font size is 15 px, and it grows only on screens wider than 2560 px. The type is smaller and the rows are tighter there. These sizes are in one block of `src/assets/site.css`.
The two photos have a `-w` version for these screens. It keeps the left side of the photo. The train has no such version for the dark theme: `site.css` darkens the side with the text there.
The pictures from `drawings/source/` have only the size of the original.
The scripts use Microsoft Edge. To use a different Chromium browser, set `CHROME_PATH`.

```powershell
cd drawings
npm install --ignore-scripts
node render.mjs          # all scenes
node render.mjs truss    # one scene
node logo.mjs            # logo paths
```
