# K stage 1: functional K simulator

Goal: design K ("Column", `design/sidequest/`) runs as its own simulator page with keys, sound and the full dash logic, published at its own live link. The frozen Road Mode 01 simulator stays unchanged.

## Decisions (Sukhman)
- Order: 1 functional K (this plan), 2 design changes to K, 3 K in the Panigale V4 S, 4 view and camera angle, then a website, 5 environment. Nothing from steps 2 to 5 is built here.
- Dash scope: full logic (start-up, lamp check, warnings, menus, views, day and night).
- Theme: light by day, black at night, Auto by time, manual override (T key and a button).
- The paused batch (sound, automatic side stand, neutral revving, larger dial) is approved into the Road Mode 01 freeze.

## Phases

| # | Phase | Files | Done when |
|---|---|---|---|
| 1 | Second page and build entry | `k.html`, `vite.config.ts`, `src/k/main.tsx` | `npm run build` emits both pages |
| 2 | K cluster: every screen in K style, driven by `ClusterState` | `src/k/KCluster.tsx`, `src/k/icons.ts`, `src/k/k.css` | Off, splash, lamp check, riding, shift, limiter, cold engine, menus, views and every warning render |
| 3 | Page: keys, sound, start steps, hint, theme switch | `src/k/KApp.tsx` | Same keys as the frozen sim plus T; V mutes |
| 4 | Check and publish | scratchpad scripts, new private artifact | Scripted drive screenshots reviewed; link sent |

## Reused unchanged
`src/useCluster.ts`, `src/bikeState.ts`, `src/vehicleModel.ts`, `src/engineSound.ts`, `src/clusterState.ts`.

## Not in this stage
Design changes to K, a bike model, a camera view, a riding world.

## Progress
- Built. Build passes for both pages. Scripted drive (Chromium) through off, splash, lamp check, cold engine, neutral revs, shift, limiter, 2nd gear, indicators, high beam, views, riding mode list, rider aids editing, oil (red, flashing), ice, low fuel, kill switch, and the day theme: no page errors.
- Published: https://claude.ai/artifact/7ZxiM3CWGDvaorRD4pqsq7
- Recovered (Dec 2026) after the container loss; the rebuilt K files match the published version 3 byte for byte.
