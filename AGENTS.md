# Nils Roede’s robotics research website

These instructions apply throughout `nroede/nroede.github.io`. Follow the current task’s scope. Use the design direction below when redesigning the site. Keep routine content edits focused.

## What the homepage should accomplish

Within a few seconds, a prospective collaborator should know who Nils is, what he builds, and where to see a robot working. A researcher looking for a particular paper should be able to open it directly from the homepage.

## Content and credibility

- Lead with “Nils Roede” as the main heading. Introduce his PhD work in Penn’s GRASP Lab and ModLab with Mark Yim. Explain modular and reconfigurable robotics in concrete terms, such as how robots can change their structure or combine actuators to meet a task’s demands. Use concise first-person prose.
- Treat the starter page as a layout prototype. Its sample ICRA, RSS and RA-L papers, “Collaborator One”, news items, coordinates, example email and generic social links are unverified. During a redesign, remove or replace unsupported material. Check both visible text and link targets, including metadata.
- Use owner-provided material and authoritative paper, lab and project pages. Preserve author order, equal contributions, titles, dates and publication status. Distinguish preprints, submissions, accepted papers and presentations. Never infer acceptance from a conference deadline or submission. Omit missing links and report gaps privately.
- Potential subjects include the uniform twisted-string actuator, CHAMPS snake robot and ModSim. Verify details and individual contributions before publishing. Use only cleared media and public data. Keep unpublished CAD, private notes and experimental results out of the public repository.

## Layout and visual direction

1. Pair a compact introduction and direct contact, CV, Scholar, GitHub and LinkedIn links where available with one strong photograph or poster frame. Show the physical robot clearly. Keep the next section visible on typical laptop screens.
2. Feature one project with a question, a short explanation of the mechanism, a supported result if available, and a captioned demonstration. Let visitors open the paper without starting the demo.
3. Show selected research in consistent rows with a visual, title, authors, venue or status, year and direct resource links. Emphasize Nils’s name. Give substantial projects stable detail pages when needed. Avoid duplicating full entries across sections.
4. Keep recent career updates easy to find. Show three to five dated items in reverse chronological order, linking to relevant papers, talks, awards or events. Provide an archive as the list grows.

Retain useful anchors including `#top`, `#about`, `#updates` and `#publications` when restructuring. Make navigation work with ordinary links.

- The existing cream and green palette, Manrope and DM Mono are starting points. Change them freely when a new direction improves hierarchy or complements the hardware imagery. Define colors, spacing and type centrally with CSS custom properties.
- Favor a quiet background, high contrast, one accent, aligned edges and generous spacing. Keep prose around 60–75 characters wide. Reserve monospace for short technical labels. Avoid oversized slogans, decorative dashboards, repeated card grids and scroll effects that delay reading.
- Stack media and text naturally on phones. Preserve readable diagrams and full robot geometry. Avoid hard-coded heading breaks and hover-only controls.

## Interactive research figures

Choose the simplest medium that explains the research. Use a short clip for motion, an annotated SVG for a mechanism, and 3D when changing viewpoint reveals something useful. Implement reusable figures as real assets become available. Skip empty viewers and speculative dependencies.

- Start with a sized HTML figure, optimized poster, useful alt text and a caption explaining what to notice. Keep the explanation and resource links available without JavaScript or WebGL.
- For 3D, offer an explicit “Explore in 3D” button. Load a pinned viewer such as `<model-viewer>` and an optimized GLB only on activation. Include touch and keyboard controls, reset view, loading feedback and a recoverable failure state. Preserve vertical page scrolling. Simplify CAD exports and remove internal metadata before publication.
- Example ideas include a CHAMPS joint-angle slider or an actuator winding sequence. Label schematic motion and simulations clearly. Use verified geometry and equations for quantitative demonstrations. Give sliders units, accessible names and visible values.
- Use muted inline video with a poster and playback controls for short experiments. Prefer compressed video over GIFs. Pause offscreen motion and rendering, honor reduced motion and avoid automatic audio. Load third-party embeds on request with a descriptive title and direct fallback link.

## Repository and performance

- Read `README.md` and inspect the current files first. The initial site uses `index.html` with inline CSS and a small year script. Preserve static GitHub Pages deployment and the build-free local workflow. Extract shared styles, optional JS modules and project assets as complexity warrants. Update the README when file locations or editing steps change.
- Keep core content in semantic HTML. Adding a paper or update should require editing one obvious entry. Avoid introducing a framework or build pipeline for isolated interactions.
- Supply responsive images with dimensions. Prioritize the leading image and lazy-load below-fold media. Limit font weights and use reliable fallbacks. Aim for under 1 MB transferred on initial mobile load before interaction. Check the network waterfall for unexpected downloads.

## Verify before handing off

Run `./serve.sh` from the repository root and open `http://localhost:8000`. Alternatively run `python3 -m http.server 8000 --bind 127.0.0.1`.

- For layout changes, inspect screenshots around 375, 768 and 1440 px wide. Check wrapping, image crops, anchor offsets, overflow, focus visibility, contrast and keyboard navigation.
- Test changed links and case-sensitive asset paths. Check the console and network for errors. For demos, test activation, reset, reduced motion and a failed asset request. Confirm the page remains useful with scripts disabled and no model downloads occur before activation.
- Review the diff for unrelated changes, placeholder claims and oversized assets. Summarize edits, checks actually run, remaining limitations and any material needed from Nils. Keep deployment separate unless requested.