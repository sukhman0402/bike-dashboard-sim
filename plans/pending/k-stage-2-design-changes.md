# K stage 2: design changes to K

Changes Sukhman asks for after trying the K simulator. Each round is logged here with what changed, why, and what was checked.

## Round 1 (Sukhman, after step 1)

| Ask | Change | Files |
|---|---|---|
| The rev meter is not accurate and jumps high in places | The column was zoomed (0 to 9,000 rpm in the bottom fifth), so its pace changed fivefold at 9,000 rpm. It is now linear, 0 to 16,000, numerals every 2,000, a slat every 1,000. The reading itself is unchanged (the shared damped meter). | `src/k/KCluster.tsx` |
| The colour for the perfect time to shift is not visible | Three whole-column states: amber "get ready" from 1,500 rpm below the shift point, green at the shift point, red at the limiter. A green line marks the shift point, with a faint amber band below it. At green and red the gear sits on a solid plate in that colour, with an up chevron on the green plate. Amber switches off 300 rpm below where it switches on. | `src/k/KCluster.tsx`, `src/k/k.css` |
| Fuel needs a digital meter | Pump icon, 8-segment meter for the 17 L tank (amber on the 4 L reserve), then the range in km | `src/k/KCluster.tsx`, `src/k/icons.ts` |
| Icons for water and air instead of words | Coolant: ISO 2575 thermometer in waves. Air: thermometer with air flow ([Placeholder] design). | `src/k/icons.ts` |

- Checked (scripted drive): in 1st gear, warm, full throttle in Road: amber for about 0.56 s, green for about 0.39 s, then red. Not checked: real refresh rate on a phone, sound.

## Round 2 (Sukhman)

| Ask | Change | Files |
|---|---|---|
| Move the indicators towards the centre | The indicator pair sits either side of the screen centre (88 px gap). Tell-tales get fixed slots: high beam, side stand and fuel reserve on the left; oil, warning, engine, ABS and service on the right. | `src/k/KCluster.tsx` |
| A default button (set to normal) for the screen | Default (light by day, black at night), Day, Night; the pressed one is filled. T cycles the same three. | `src/k/KApp.tsx`, `src/k/k.css` |
| The alert panel is not clean and sharp | A 56 px square lamp tile in the severity colour, the title in that colour, a divider, the detail in plain text, the clock kept at the right. The rule above turns the severity colour. A new red warning flashes its tile only. | `src/k/KCluster.tsx`, `src/k/k.css` |

- Checked (scripted): lamp check, left, hazard, Rear ABS Inactive (Race A), oil (both flash phases), ice, low fuel, day theme, the three screen buttons: no page errors.
- Recovered (Dec 2026) after the container loss; matches the published version 3 byte for byte.
