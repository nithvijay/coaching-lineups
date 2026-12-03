# Lineup Planner

Interactive page for planning youth basketball lineups: 5 on the court, 4 quarters, 5–8 kids (players A–H).

- Every kid plays at least 2 quarters, playing time is as even as possible.
- Shows every unique playing-time combination for the head count, ranked by fewest kids playing 3+ quarters in a row.
- Toggle who's here, rename players, drag them into slots, and get the Q1–Q4 lineup.

Renamed player names are stored only in your browser (localStorage), never in this repo. "Reset names" restores A–H.

Tag players as **H** (ball handler) or **B** (big), set how many of each must be on the floor every quarter, and pin up to 5 kids to play **Q4**. **Balance** searches every rotation and placement to meet the pins and rules first, then keeps 3-quarters-straight to a minimum and spreads tags evenly.

Share with a link: `?a=Ava&b=Ben&ta=h4&tb=b` (names per player letter, `t<letter>` tags: `h` handler, `b` big, `4` pinned to Q4; "Copy link" builds it for you).

Live: https://nithvijay.github.io/coaching-lineups/

Deploys automatically to GitHub Pages on every push to `main` (`.github/workflows/pages.yml`).
