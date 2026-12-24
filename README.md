# Session 50 — Shared Team State & Custom Hooks

Continue the Session 49 Kanto Training Planner. The roster still has search, type filters, and live Pokémon details. The guided app includes the single trainer note, and the hands-on app includes the Field Notebook.

## Run the project

```sh
bun install
bun run dev
```

Run `bun run build` to check the production build.

## Follow the lesson

Start with the local selection bug. Add Charmander, choose Water, then return to All Types. The remounted Charmander card loses its local selection. The guided checkpoints lift membership into App, move it into one `useTeam` call, and give the same team to the roster and summary.

Switch the `App` import in `src/main.jsx` to choose between `./App.jsx` for the guided demo and `./hands-on/App.jsx` for the hands-on app.

The completed hands-on app opens by default. It stores the three team slots and captain under `pokedex-team-v1`. The replacement prompt stays local to the page. Follow [TESTS.md](TESTS.md) to replay the chapter's browser checks.
