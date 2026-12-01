# Theology 13 Narrative

## Project Overview

This directory inside the `justinivanlim.github.io` repository hosts the GitHub Pages site for the Theology 13 narrative output at https://justinivanlim.github.io/theo-13-narrative/. The site presents the student-authored counter-narrative on online gaming relationships in an interactive hybrid editorial layout.

## Beyond the Avatar

[Beyond the Avatar](https://justinivanlim.github.io/theo-13-narrative/) is a single-page interactive blog written by a Theology 13 student group about online gaming relationships. It opens with a short essay on trust, human dignity, conscience, and friendship, followed by four interactive sections that let readers move through the argument at their own pace.

## Reading the page

The top bar stays pinned as you scroll and links to the four main sections: Thread, Reframe, Flags, and Checklist. A Dark and Light switch sits on the right side of the bar. Dark mode uses a charcoal background with soft indigo accents, and Light mode switches to warm off-white paper with forest green and rust accents. The browser saves your choice in `localStorage` under `theo13-theme`, so the page keeps your theme when you reload or open another tab.

In the opening post, three inline tags (`@note-dignity`, `@note-conscience`, and `@note-friendship`) open native browser popovers with the theological background behind each point. Clicking Close or pressing Escape dismisses a popover and moves focus back to the tag you clicked.

Next, a two-button switch in the Reframe section toggles between "The old take" and "The new narrative" so you can compare the common view of online gaming romance with the group's counter-narrative in the same spot.

In the Flags section, four green flags sit beside four matching red flags on desktop and stack in pairs on mobile. A four-button filter bar (All, Dignity, Conscience, Friendship) narrows the grid to one theme at a time.

Below a quote from St. Thomas Aquinas, the Practical discernment checklist lists six first-person reflection statements. Checking boxes updates the count, progress bar, and takeaway message across four stages (0, 1 to 2, 3 to 5, and all 6 checked). A Reset checklist button clears all six boxes. Under the checklist, a collapsible note titled "Reading this for a friend?" gives practical advice for peers, older siblings, and young mentors.

## Files and code

Three static files (`index.html`, `styles.css`, and `script.js`) run the site on GitHub Pages without a build step or external libraries.

CSS handles the layout, theme colors, reframe switch, and flag filter with `@layer` rules, `light-dark()` tokens, and `:has(:checked)` selectors. `script.js` runs the theme switch and cross-tab sync, returns keyboard focus when a popover closes, tracks the checklist state, and adds a class-based fallback for browsers that do not support `:has()`. A small inline script in `<head>` reads the saved theme before the page paints so the wrong color scheme does not flash on load.

## Authorship & AI-Assistance Disclosure

**AI tools used: Google Gemini 4 Neon as planner, reviewer, and orchestrator. Google Gemini 4 Hydrogen as worker/builder.**

**The narrative content itself is solely authored by the students.** AI tools are used strictly to assist in building and formatting the website, specifically for the HTML, CSS, and vanilla JavaScript layout structure and communicative framing.

## Repository Structure

```text
theo-13-narrative/
├── index.html   Semantic HTML5 hybrid editorial layout with student-authored narrative
├── styles.css   Layered CSS rules, typography scale, dark/light tokens, and print styles
├── script.js    Theme toggle, popover focus return, and discernment checklist state
└── README.md    Project documentation and authorship disclosure
```

## Local Preview & Deployment

This is a zero-build static HTML, CSS, and vanilla JavaScript site with no external dependencies or bundlers:

- **Local preview:** Open `index.html` directly in a web browser or serve this directory with any static HTTP server (for example, `python3 -m http.server` inside `theo-13-narrative/`).
- **Deployment:** Changes committed and pushed to the `justinivanlim.github.io` repository are published automatically via GitHub Pages.
