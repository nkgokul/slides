# Slides
Repository for my presentations.

http://nkgokul.github.io/slides/

## Layout

Each presentation is a folder with an `index.html`, its images in `assets/` and
its own tweaks in `css/custom.css`. All of them share one copy of
[reveal.js](https://revealjs.com) in `vendor/reveal.js/` and the common styles
in `css/deck.css`.

The site is plain static files. GitHub Pages serves them as they are
(`.nojekyll` switches the Jekyll build off), so there is no build step.

## Viewing locally

```
npm start        # python3 -m http.server 8000
```

then open http://localhost:8000/. Opening `index.html` directly from disk works too.

While presenting: `S` opens the speaker view with notes, `O` the slide
overview, `F` goes fullscreen, and adding `?print-pdf` to the URL gives a
printable version.

## Adding a presentation

Copy an existing folder, replace the `<section>` elements inside
`<div class="slides">` and the files in `assets/`, and add a link to the list
in the top-level `index.html`.

## Upgrading reveal.js

```
npm install reveal.js@latest
npm run vendor
git add -A vendor package.json package-lock.json
```

`npm run vendor` copies the browser build from `node_modules/reveal.js` into
`vendor/reveal.js/`; that folder is committed because GitHub Pages does not run
a build. `vendor/reveal.js/VERSION` records the version in use.
