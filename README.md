# Joseph Ukpong's Portfolio

A space-themed, pixel-art portfolio. Plain HTML, CSS and JavaScript (canvas); no build step.

**Flow:** Landing (ship drifting past Earth) → **Launch** → Mission Control (live star readouts that cycle every 20 s) → one of three destinations:

- **Projects / Experience** → *Confirm Interstellar Travel* → hyperspace → planet map → land on a planet to read the details.
- **Achievements** → *Would you like to view the Achievements system?* → the ship telescope rises and swivels into alignment, the lens opens over a magnified starfield → three achievement stars → select a star to open its details popup.

## Editing content

All text lives in **`js/data.js`**; nothing is hard-coded in the HTML.

- `PORTFOLIO.experience` and `PORTFOLIO.projects`: one object per planet. Fields: `role`, `org`, `blurb`, `location` (experience only; projects never show a location), optional `status` badge (for example `"Work in Progress"`), `experience` (overview), `myRole`, `accomplishments` (2 to 3 bullets), optional `accomplishmentsNote`, `techTabs` (three `{ label, items }` tabs) and optional `links`. Dates are intentionally not shown.
- `PORTFOLIO.achievements`: one object per star. Fields: `title`, optional `subtitle`, `category`, `role`, optional `award` and `location`, `status` (`"complete"`, `"ongoing"` or `"research-complete"`), `statusLabel` (short badge text on the star and popup), optional `statusDetail` (Status row), `star` (`"gold"`, `"cyan"` or `"violet"` sprite), `overview`, `myRole`, `accomplishments`, optional `note`, `techTabs` and `links`. Empty optional fields are left out of the popup, so nothing renders as a placeholder. Adding an object adds a star.
- `STARS`: the Mission Control star catalogue (approximate figures from each star's Wikipedia infobox). It is separate from the achievement stars.

Text is escaped before rendering, and external links open in a new tab with `rel="noopener noreferrer"`.

## Files

- `index.html`: markup for every screen, the confirmation dialogs and the achievement popup
- `styles.css`: cockpit, CRT, pixel UI, telescope and popup styles
- `js/pixel.js`: noise helpers, the starfield/Earth/ship/hyperspace engine, star and planet sprites, the telescope sprites, achievement star sprites and the telescope lens view (`ScopeView`)
- `js/scenes.js`: the seven planet landscapes (Skript's is a blueprint construction site)
- `js/app.js`: screen flow, dialogs, tech stack tabs, the telescope transition, the achievement popup, star cycling and the clickable cockpit controls
- `classic/`: the previous version of the site, kept intact

## Accessibility and motion

- All controls are real buttons. Tech stack tabs follow the ARIA tabs pattern (arrow keys, Home and End).
- The achievement popup is a modal `<dialog>` with a labelled heading, a visible close button, Escape and backdrop close, a focus trap, and focus returned to the star that opened it. Long content scrolls inside the popup.
- `prefers-reduced-motion` skips the telescope rise, swivel and lens animation and shows the star map after a short fade (as it already did for hyperspace, drift, zoom and shake).

## Run locally

```
python3 -m http.server 8000
# open http://localhost:8000
```

## Live Site

[justjokan.github.io/personal-portfolio](https://justjokan.github.io/personal-portfolio)
