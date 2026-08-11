# Nils Roede — Personal Website

A lightweight personal research website for a robotics PhD student. The site is
plain HTML and CSS, so it has no package installation or build step.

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

All page content and styles currently live in [`index.html`](index.html). Save
your changes and refresh the browser to see them. No compilation is required.

Before publishing, replace the sample biography, announcements, publications,
email address, coordinates, and social profile URLs with your real information.

## Publishing

This repository is structured for GitHub Pages. Push `index.html` to the branch
configured as the Pages source in the repository settings; GitHub Pages can
serve it directly without a build command.
