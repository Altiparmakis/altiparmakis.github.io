# altiparmakis.github.io

Personal site of Konstantinos Altiparmakis, ServiceNow Developer. It is built as a single record form: `KA0000001`, with fields, related lists, and an activity stream.

Live: https://altiparmakis.github.io

## Edit

All content lives in [`data.js`](data.js) (`window.RECORD`): fields, experience, projects, certifications, off-duty, and the activity stream. Change it there and nothing else needs touching.

| File | Role |
|---|---|
| `index.html` | Shell, dialogs, icon sprite, meta tags |
| `styles.css` | Tokens (light and dark), layout, components, motion |
| `app.js` | Renders the record from `data.js` and wires the palette, tabs, preview panel and context menu |
| `assets/` | Photo, project screenshots (WebP plus fallbacks), self-hosted fonts |

There is no build step and no dependencies.

## Run locally

```sh
python -m http.server 8000
```

Then open http://localhost:8000. Add `?theme=dark` or `?theme=light` to force a theme, and `?motion=0` to skip the opening animation.

## Deploy

GitHub Pages serves `main` from the repository root. Push to `main` to publish. The footer's "Updated" stamp is the deploy time.

## Credits

Schibsted Grotesk and Chivo Mono are used under the SIL Open Font License. The interface is inspired by enterprise record forms and is not affiliated with ServiceNow.
