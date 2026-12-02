# Learning analytics architecture

[Case study](https://dgutensohn03.github.io/dg-portfolio/lrs-analytics-case-study/) · [Live reconstruction](https://dgutensohn03.github.io/LRS-Analytics/) · [README](../README.md)

## Data flow
Synthetic statements carry learner and program identifiers, a timestamp, verb, result, optional score and source. Typed program/range filters produce a shared collection used by pure aggregations and React views. Daily series group activity by date; score series include average score, passing event percentage and attempt counts. CSV serialization quotes fields and escapes double quotes.

## Engineering decisions
- Shared pure analytics functions prevent conflicting calculation logic across views and are independently testable.
- Reusable UI and Plotly components separate visualization from metric definitions.
- Fixed dataset dates make the demonstration repeatable.
- A public reconstruction protects private client systems. There is no live LRS, OAuth or production data.

## Further work
Browser regression coverage, keyboard and screen-reader review, explicit empty-data semantics and large-data performance testing. A real ingestion system would need strict schemas, deduplication, tenant boundaries and server-side exports. Do not interpret synthetic event ratios as real learner outcomes.
