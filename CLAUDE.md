# CLAUDE.md: Bike Dashboard simulator

Read this first in every session. Keep it short and current.

## What this is
- A working simulator of Design 3 (Road mode) from the Bike Dashboard Design case study (M.Des IUxD, Dhirubhai Ambani University).
- Source design: Figma file `7h8baVVBXfCwBsWUUHjD3N`, slide 31, node `1:52565` "Road Mode- 01".
- Owner: Sukhmanpreet Singh Saini. It is a portfolio piece, so it is judged by recruiters and design leads.
- Related site: https://bike-dashboard-research.vercel.app/ (survey analysis; separate repo). Do not link this project to the portfolio yet.

## Status (update when it changes)
- PUBLIC SITE (Dec 2026): Vercel project `bike-dashboard-sim` (team sukh), linked to this repo. Production https://bike-dashboard-sim.vercel.app (Road Mode 01 prototype only), public; previews need a Vercel login. K is not built or published any more (Sukhman); its code stays and runs in `npm run dev` at `/k.html`, and its Claude link was deleted. Production deploys from `main`; the first deploy was made by hand from `claude/charming-volta-9qruy2` at 63a4778.
- ORIGINAL ROAD MODE 01 PROTOTYPE (Sukhman, Dec 2026, awaiting review): the Road Cluster link now shows Sukhman's original Figma frame exactly as designed, live from the keyboard (`src/OriginalCluster.tsx`, `src/original.css`). It starts at 0 with a warm engine and an empty rev bar; the bar turns green at 13,500 rpm in 1st to 5th and holds green through the limiter until the shift, and the dashed ring moves as a bow wave ahead of the tip (interaction 4, approved). Messages and lamps show only on their event. Do not change its design elements. Departures logged in `README.md`. The refined version below stays in the code at `?design=refined`.
- ROAD MODE 01 + K DECISIONS (Sukhman, Dec 2026, now only at `?design=refined`): the Road cluster takes K's minimal decisions: no rpm numerals, whole-arc shift cue (grey, amber get ready, green shift, red limiter), and one line under the dial "ROAD · Systems OK · Ride safe" where warnings replace the status. Logged in `README.md`. Preview: https://claude.ai/artifact/PMFPNCMZHqWm5hsU4q4ahN
- RECOVERY (Dec 2026): uncommitted work was lost with a cloud container. Sound, side stand rule, neutral revving, larger dial and K were rebuilt from the conversation and the live previews; the rebuilt output matched the published files byte for byte. NOT recovered: the research report and notes (`reports/`, `research_notes/`) and the design studies (`design/`). Commit often: Claude never commits (rule 8), so anything not pushed by Sukhman can be lost.
- K (design "Column") has its own simulator, `k.html` (`src/k/`); it is no longer published (Sukhman, Dec 2026: only the Road Mode 01 prototype is live), and its Claude link was deleted. Roadmap (Sukhman): 1 functional K (built); 2 design changes to K (rounds 1 and 2 done, `plans/pending/k-stage-2-design-changes.md`); 3 K in the Panigale V4 S; 4 view and camera angle, then a website; 5 environment (scoped only after the view is decided). Do not build ahead of the current step.
- Stage 3 (engine sound) APPROVED: generated Twin Pulse sound, starter, quickshift, limiter, overrun, indicator tick, wind; starts at ignition, V mutes (`src/engineSound.ts`, plan archived `plans/archive/stage-3-engine-sound.md`). Also: side stand lifts by itself on start (no L key), neutral revving, larger dial for the 6.9 in screen.
- Stage 1 APPROVED and pushed: keyboard input, scripted engine and gearbox model, RPM arc, simulation label, key hints. Its gear speeds are placeholders and will be replaced by the real V4 S ratios (Stage 2b).
- Stage 2b APPROVED and pushed (plan archived: `plans/archive/stage-2b-dashboard-logic.md`): real V4 S engine and gearbox, key-on and start rules, switches, dash menus, trip and fuel, messages and demo event keys. Everything on the cluster is now state driven.  Follow-ups done and pushed: per-gear limiter from the owner's manuals, steady meter, clutch fade, empty meter at idle. Private preview: https://claude.ai/artifact/PMFPNCMZHqWm5hsU4q4ahN (republish after each change).
- Inputs: keyboard only (decided). Page design, scenarios and testing use (S4 to S6) are NOT decided. Ask before building them.
- Decided: bike is the Ducati Panigale V4 S (MY25 data). Simulator must follow the real interface IA and real values. Rear ABS Inactive and the bottom tell-tales are demo placement, they light only on a fault or event.
- RE-DESIGN CLARIFIED: it is a REFINEMENT of Road Mode 01, not a new design. Keep the central arc dial with speed inside, gear right, ROAD under the arc, left message block, bottom lamp row, top row. Change only spacing, small elements and the approved information (fuel with range, air, clock always on; navigation one press away). Refinements are in `src/RoadCluster.tsx` and logged in `README.md`, including Sukhman's flagged changes (shared headlight slot, arc with round ends and equal 2,000 rpm divisions with numerals outside, no dotted ring, scale ring with 500 rpm ticks, red zone and pointer (from a Scrambler dial reference), wider speed and gear label spacing, left block shows an issue, else a quiet status line "Systems OK / Ride safe" (approved)); previews `?preview=r-rest`, `r-ready`, `r-fuel`, `r-ice`, `r-oil`, `r-views`, `r-check`. APPROVED and committed (rounds 1 to 4). The studies below are research only, superseded as designs.
- Earlier exploration: Sukhman asked to re-design the whole design. Sukhman's principle: Road is minimal (commute), each mode has its own density budget. Studies in `design/explorations/` (A to D, then `sys.html` density system) and `docs/design-exploration.md`. Current proposal: Road 5, Wet 6, Sport 7, Race 8 focus elements at rest. Road information list APPROVED (`docs/road-mode-information.md`): range and air always visible, navigation one press away. Road redesign drawn in `design/explorations/road.html`, awaiting approval. Brand rules applied from the brand board (slide 26): see `docs/design-exploration.md` and `design/explorations/sys2.html`. Superseded: the refined Road Mode 01 above is the frozen Road design. The state model, previews and assets from Stage 2a are reusable.
- Stage 2a BUILT (on the old Design 3, not committed, may be superseded): static design previews (`?preview=<name>`) for start-up, messages, menus, mode list, shift and limiter. Not committed yet (commit after approval).
- Spec decisions taken (see `docs/functional-spec.md` section 8): 0 to 16 rpm scale, Road layout only first, slide 19 table wins on tell-tales, accessories out except cruise control.
- Product vision (Sukhman): the simulator is a game, like GTA. The player rides the bike with the keys through an environment; the camera stays fixed on the rider's view of the dashboard, and the dashboard is the focus. Environment detail (world, rendering, scenarios) is still to be scoped with Sukhman.
- Next stages (one image for approval after each): 2a design images for undrawn states, 2b interface logic and real engine model, 3 engine sound, 4 rest of cluster, 5 environment (game-style riding world, see vision; detail not decided).

## Commands (verified: Node 22.22.0, npm 10.9.4)
- `npm install`
- `npm run dev` : dev server (Vite, default port 5173); the K simulator is at `/k.html`
- `npm run build` : type-check + static build into `dist/` (about 1 s)
- `npm run preview` : serve `dist/`
- `node scripts/check-model.ts` : headless check of the engine model against the measured 0 to 100, 0 to 200 and top speed
- No test runner is set up. Check changes by building, then comparing a screenshot against `reference/figma-road-mode-01.png`.

## File map
- `k.html`, `src/k/` : the K simulator (`KApp.tsx` page and screen switch, `KCluster.tsx` every K screen, `icons.ts` tinted icons, `k.css` day and night tokens). `vite.config.ts` builds only `index.html`.
- `src/engineSound.ts` : Web Audio engine sound driven by the bike each frame
- `src/App.tsx` : fits the cluster to the window (`useFitScale`, max scale 2.4), simulation label, key hints
- `src/useCluster.ts` : keyboard map (spec section 7) and the frame loop
- `src/vehicleModel.ts` : engine and gearbox model (real V4 S gearing and torque, fitted drag; no imports so it runs headless)
- `src/bikeState.ts` : ignition, start rules, switches, dash menus, trip, fuel, temperatures, messages; `toCluster` turns it into `ClusterState`
- `src/OriginalCluster.tsx`, `src/original.css` : the original Figma frame made live (the page default)
- `src/RoadCluster.tsx` : the refined cluster (`?design=refined`); text comes from `ClusterState`
- `src/clusterState.ts` : `ClusterState` type and `FIGMA_DEFAULT` (56 km/h, gear 3, 09:16 A.M., 24 C)
- `src/cluster.css`, `src/index.css` : styles
- `src/assets/cluster/` : SVG/PNG exported from Figma
- `docs/road-mode-information.md` : what Road mode must show (law, Ducati, IA, survey), three tiers
- `docs/functional-spec.md` : draft functional spec (IA, real values, tell-tale rules, key map, open questions)
- `reference/figma-road-mode-01.png` : the visual target

## Rules
1. No em dashes in any text, code comment or doc.
2. Match the Figma frame. Any departure from the raw export must be logged in `README.md` with the reason and whether it is verified or inferred.
3. Ducati name and marks may be used (Sukhman's decision, academic project). Keep the visible simulation label (rule 4). A visible "unofficial academic project, not affiliated with Ducati" note is proposed, not yet approved.
4. Label the page as a simulation. All speeds, fuel, temperatures and warnings are scripted or invented, never real vehicle data.
5. Do not invent standards behaviour (tell-tale colours, self-check sequence) until the verified standards table exists. Until then, mark such behaviour "placeholder".
6. Static build only: no backend, no network calls, no analytics, no CDN. Fonts are bundled (`@fontsource/inter`).
7. Accessibility: keyboard reachable controls, visible focus, `prefers-reduced-motion` respected, text contrast 4.5:1 or better on the page chrome.
8. Claude never commits or pushes. Sukhman does, from his machine. Say which files changed and give the paths.
9. When handing over a file, give the breadcrumb path (for example `src > RoadCluster.tsx`).
10. Say what is verified, inferred and untested. Do not claim a behaviour works until it has been run.

## Working style
- Pointers and short segments, not long paragraphs.
- Ask a relevant question when a choice changes the outcome. One decision at a time for steps only he can do.
- Flag whether an action is reversible or destructive before doing it.
- Lead with the most important finding.
