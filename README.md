# Lineup Planner

Interactive page for planning youth basketball lineups: 5 on the court, 4 quarters, 5–8 kids (players A–H).

- Every kid plays at least 2 quarters, playing time is as even as possible.
- Shows every unique playing-time combination for the head count, ranked by fewest kids playing 3+ quarters in a row.
- Toggle who's here, rename players, drag them into slots, and get the Q1–Q4 lineup.

Renamed player names are stored only in your browser (localStorage), never in this repo. "Reset names" restores A–H.

Share names with a link: `?a=Ava&b=Ben&c=Cal` (one key per player letter; "Copy link" builds it for you).

Live: https://nithvijay.github.io/coaching-lineups/

Deploys automatically to GitHub Pages on every push to `main` (`.github/workflows/pages.yml`).
