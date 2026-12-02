# LRS Analytics Dashboard

**React + TypeScript interactive portfolio reconstruction**

**[Live demo — GitHub Pages](https://dgutensohn03.github.io/LRS-Analytics/)** · Deployment status: [GitHub Actions](https://github.com/dgutensohn03/LRS-Analytics/actions)

A responsive, data-rich learning analytics application featuring reusable UI components, interactive charts, filtering, learner drill-downs and an xAPI-inspired statement explorer.

> **Disclosure:** The original client application was private. This is an independent reconstruction with fictional learners, programs and metrics, not the original production application or source.

[Engineering case study](https://dgutensohn03.github.io/dg-portfolio/lrs-analytics-case-study/) · [Developer portfolio](https://dgutensohn03.github.io/dg-portfolio/) · [Architecture notes](docs/ARCHITECTURE.md)

## Project at a glance

| Area | Implementation |
| --- | --- |
| Problem | Make learning activity and assessment trends understandable and traceable to individual events |
| Scope | Independent public reconstruction; no original client source or data |
| Interface | React, TypeScript, responsive components and Plotly |
| Data | Synthetic typed statements, learners and programs |
| Deployment | Static GitHub Pages; no runtime API, authentication or live LRS |

## Contents

[Features](#features) · [Architecture](#architecture) · [Metrics](#metric-definitions) · [Stack](#stack) · [Setup](#local-development) · [Verification](#verification) · [Limitations](#scope-and-limitations)

## Features

- **Overview:** KPIs, completion and assessment trends, program comparisons
- **Performance:** Plotly charts with interactive date and program filters
- **Learners:** Searchable directory, profiles and activity histories
- **Data Explorer:** Search, filter, paginate, inspect structured statement details and export CSV
- **Components:** Reusable typed React UI components and chart patterns
- **Case Study:** Project story, technical approach and architecture
- **Responsive UI:** Desktop, tablet and mobile layouts

## Architecture

```mermaid
flowchart TD
  S[Synthetic statement collection] --> F[Typed program and date filters]
  F --> A[Pure analytics functions]
  F --> E[Statement explorer]
  A --> C[Reusable React and Plotly components]
  E --> X[CSV export]
  C --> V[Overview and performance views]
```

The application owns filter state in React. Filtered statements feed shared aggregation functions; chart components and tables consume consistent results. The explorer exposes the underlying fictional events. There is no server-side authorization in the reconstruction.

| File | Responsibility |
| --- | --- |
| src/App.tsx | Navigation, filtering, page composition |
| src/data/sample.ts | Synthetic records and typed data |
| src/lib/analytics.ts | Pure filtering, metrics, time series and CSV |
| src/lib/analytics.test.ts | Metric and filtering regression tests |
| src/components/UI.tsx | Shared interface primitives |
| src/components/Charts.tsx | Reusable Plotly visualizations |
| src/styles.css | Responsive visual system |

## Metric definitions

| Metric | Definition |
| --- | --- |
| Activity | Count of filtered statements |
| Learners | Distinct learner IDs |
| Completion | Completed events / (started + completed events) × 100 |
| Mean score | Mean of non-null scores |
| Engagement | Events per active day divided by 24, scaled to percent and capped at 100 |
| Daily pass signal | Graded events scoring at least 75 / graded events × 100 |

These are intentionally illustrative event-level measures, not enrollment-based completion rates or validated production KPIs. Date ranges use fixed sample-data cutoffs in 2025, not today's rolling calendar.

## Stack

React 18 · TypeScript · Vite · Plotly.js · react-plotly.js · CSS · Vitest.

## Local development

```bash
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

## Verification

The Pages workflow typechecks, runs Vitest, and builds the static application before publication. See [current Actions results](https://github.com/dgutensohn03/LRS-Analytics/actions). The pre-deployment browser gate exercises filtering, navigation, empty states, statement dialog keyboard/focus behavior, pagination and CSV downloads at desktop, tablet and mobile sizes. It captures screenshots and checks document overflow and uncaught page errors. These checks do not establish formal accessibility conformance.

## Scope and limitations

The professional project and this reconstruction are distinct. The original system involved a private analytics pipeline and authentication; neither is hosted by this public React application. A production implementation needs access-controlled ingestion, durable storage, tenant isolation, versioned event schemas, and validated metrics.

## GitHub Pages

Repository: https://github.com/dgutensohn03/LRS-Analytics

**Live URL:** https://dgutensohn03.github.io/LRS-Analytics/

1. Source files are committed directly to `main` (`index.html`, `package.json`, `src/`, `vite.config.ts`).
2. In **Settings → Pages**, select **GitHub Actions** as the deployment source.
3. Every push to `main` triggers the deployment workflow, or use **Actions → Deploy LRS Analytics to GitHub Pages → Run workflow**.
4. After a successful deployment, open the live URL above.

**Visibility:** This public repository is intended to host a recruiter-accessible demonstration.

## Privacy

All sample records are synthetic. Do not upload real learner records, client assets, proprietary sources or credentials.

© Daniel Gutensohn.
