# SUDE Simulation Lab

Use Node 24 from the repository root after `npm ci`. Start small. Time scales
with days × runs × modes × household sizes, and crowded homes cost more.
No server, WebGL, local save or production endpoint is required.

```sh
npm run simulate -- --help
npm run simulate -- --mode all --days 7 --people 2 --seed 17
npm run simulate -- --mode spam --days 30 --out stress.json
npm run simulate -- --mode idle --people all --days 1 --strict
npm run --silent simulate -- --mode art --days 1 --runs 3 --json > trials.json
node --test tests/lab.test.mjs
```

- Days range from 1 to 365, including 7, 30, 90 and 365. People range from
  1 to 6. Each group gets the same series of consecutive 32-bit seeds,
  starting at 17 by default. The default is one 7-day idle run with two people.
- `--profile mixed` varies leisure, bond and pace with seed and resident.
  Use `--profile balanced` to hold traits fixed while varying the RNG.
  `--pets both` includes a ginger cat and a corgi. Other values are `cat` and `none`.
- `--out` creates a new JSON file without overwriting existing files.
  Progress goes to stderr. The report includes each run and group summaries.
  A failed invariant stops execution and prints the scenario being run.
  `--strict` additionally returns nonzero after reporting any suspected stall
  or employed run that completed zero shifts. The existing CI test glob
  runs the small regression suite, including a repeated seeded shift.
- `tests/balance.mjs` remains a legacy experiment. Its critical count is a
  sample count and its sale policy differs. Compare like-for-like lab runs.

## Protocol

Every run uses the furnished rooms plan at 08:00 UTC on 1 January 2026,
1,200 starting funds, Patik and a fresh household. The game runs at 10×
in 50 ms frames with its normal internal substeps and sleep acceleration.
Calendar, wall time and pseudorandom input are controlled. Rendering, storage,
dialogs and timers are stubbed. These trials cannot measure FPS, player
enjoyment, UI usability or persistence failures.

Only the first resident receives scripted commands. Idle gives none.
Art, edit, garden and fitness attempt two work orders per working day.
Spam requests up to 16 paintings through the normal queue. Work scenarios
offer the newest available work through the game's sale function whenever
stock exists, including at midnight. An order can fail or be interrupted.
Social queues one daily sequence with a rotating partner and interaction,
then pets each animal present. No partner or pet means no such command.

- Critical time is sampled at frame end, weighted by elapsed game minutes.
  Count each resident once per frame if any need is at or below 15. Individual
  meter times can overlap. Sleep can advance up to 30 minutes per sample.
- Stall means at least 120 game minutes with outstanding work and unchanged
  ticket, cell, route length and activity progress. Idle time is excluded.
  This heuristic cannot detect every loop. Social starts count initiated
  encounters, not completed ones. Ties, retained memories, pet bonds and
  habits at strength three are end snapshots. Emotions are minutes per trigger.
- Income includes sales and excludes neighborhood aid. Daily net includes
  aid. Balances are sampled at the end of each 24-hour interval. The fixed
  catalogue has no price inflation. The report measures cash accumulation
  and purchasing power in baskets of one bed, sofa and plant each.
- The lab also loads separate saves after 0, 2, 12, 24, 25 and 336 real
  hours. It checks that needs decay up to 24 hours and then stay equal,
  without moving the clock or billing the household.

## Baseline on game revision b04dce3

One seed (17), mixed profiles, two pets. Each row is one trial.
These are starting observations, not population estimates.

| Scenario | People | Days | Lowest need | Final funds | Sold | Unsold |
|---|---:|---:|---:|---:|---:|---:|
| Idle | 2 | 7 | 28.31 | 920 | 0 | 0 |
| Social | 2 | 7 | 29.57 | 920 | 0 | 0 |
| Garden | 2 | 7 | 29.49 | 1490 | 0 | 0 |
| Fitness | 2 | 7 | 25.59 | 1490 | 0 | 0 |
| Edit | 2 | 7 | 31.33 | 1503 | 14 | 0 |
| Art | 2 | 7 | 32.92 | 1502 | 14 | 0 |
| Spam | 2 | 7 | 30.04 | 1515 | 16 | 58 |
| Idle | 6 | 7 | 32.29 | 640 | 0 | 0 |
| Art | 2 | 30 | 28.85 | 3465 | 60 | 0 |
| Spam | 2 | 30 | 26.75 | 3476 | 62 | 58 |

No sampled critical time or suspected stalls in these trials. The six-person
idle household spent 560. The social run started six encounters and ended
with cat and dog bonds of 22 and 24. The two-person idle run started none.

In 30 days the extra painting orders added only 11 funds. The stressed
collection hit 60 items and stayed full for about 24,921 sampled minutes
(58% of the run). The run crosses 31 calendar dates, so two more sales
are possible after the last midnight while old stock remains. Before
changing pay or needs, repeat with more seeds, check whether players
understand the storage limit, and inspect why idle social contact is rare.
