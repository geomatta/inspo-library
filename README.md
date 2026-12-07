# intake-state

State of the Slack intake run. Only the scheduled run writes here. Not part of the library; never merge into `develop` or `main`.

- `slack-state.json`: `lastTs` (newest handled message) and `pending` (links waiting for an answer).
- `slack-runs.log`: one line per run.
