# Lineup Planner

Interactive page for planning youth basketball lineups: 5 on the court, 4 quarters, 5–10 kids.

- Every kid plays at least 2 quarters, playing time is as even as possible.
- Shows every unique playing-time combination for the head count, ranked by fewest kids playing 3+ quarters in a row.
- Check in who showed up, assign them to slots, and get the Q1–Q4 lineup.

Roster names are stored only in your browser (localStorage), never in this repo.

Live: https://nithvijay.github.io/coaching-lineups/

Deploys automatically to GitHub Pages on every push to `main` (`.github/workflows/pages.yml`).
