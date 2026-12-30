# Spencer's Drawing Aid

A drawing school in the browser: 50 lessons from first lines to finished illustration, a Cartoon Realism Academy, 14 art styles, a layered drawing studio, adaptive practice, a playground and a portfolio. Every activity can be followed on screen or on paper.

Plain HTML, CSS and JavaScript with no build step. Pages serves the repository as it is.

## Run it locally

```powershell
powershell -ExecutionPolicy Bypass -File dev-server.ps1
```

Then open http://localhost:8787.

## Where things live

| Path | What it holds |
|---|---|
| `js/data-*.js` | Lessons, projects, styles, exercises and prompts |
| `js/head.js`, `js/figs.js` | The portrait and diagram drawings, all generated as SVG |
| `js/studio.js` | Canvas, brushes, layers, guides, references, timers |
| `js/paper.js` | Paper mode and photographing a page |
| `js/coach.js` | Feedback measured on the device, and the AI teacher screen |
| `js/cloud.js` | Accounts and online saving |
| `supabase/` | Database schema and the AI teacher's server function |

## Accounts and online saving (Supabase)

1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Put the project URL and **publishable** key in `js/config.js`. That key is meant to be public, because row level security limits each person to their own data. Never put a secret or `service_role` key in this repository.
3. In Authentication > URL Configuration, set the Site URL to the address of the Pages site.

Work is saved on the device first and then online, so losing the connection never loses a drawing.

## AI teacher (optional)

Without this, feedback still works from measurements made on the device. To add Claude's critique:

1. Deploy `supabase/functions/critique/index.ts` as an Edge Function named `critique`.
2. Add an Edge Function secret named `ANTHROPIC_API_KEY`.
3. Set `aiCoach: true` in `js/config.js`.

Each critique is a paid API call on that key. `take_critique()` in the schema limits use to 10 a day per person and 60 a day overall. Pictures are sent to Anthropic only when someone presses "Ask the AI teacher".
