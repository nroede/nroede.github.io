# Nils Roede — Personal Website

A lightweight personal research website for a robotics PhD student. The site is
static HTML and CSS with a JavaScript simulation for the modular assembly
figure. It has no package installation or build step.

## Run locally

Python 3 is the only requirement. From the repository directory, run:

```bash
./serve.sh
```

Then open [http://localhost:8000](http://localhost:8000) in a browser. Stop the
server with `Ctrl+C`.

To use a different port, pass it as the first argument:

```bash
./serve.sh 3000
```

The site will then be available at
[http://localhost:3000](http://localhost:3000).

### Without the helper script

You can start Python's built-in web server directly:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

## Editing the site

Page text and styles live in [`index.html`](index.html). The homepage displays
[`nils-roede-headshot.webp`](assets/images/nils-roede-headshot.webp) as a centered
square crop. Save your changes and refresh the browser to see them. No
compilation is required.

The contact and profile links are beneath the homepage heading. To add a
publication, edit the list in the Publications section.
Each entry lists the authors, venue or publication status, and year.
Link the title when the paper is public and add a separate Code link
when a repository is available.

## Publishing

To publish from the repository root, select **Deploy from a branch** in
**Settings → Pages** and choose the branch containing `index.html` and the
`/ (root)` folder. Push site updates to that branch. GitHub Pages serves the
site without a custom build command.
