# Road Mode cluster simulator

Working simulator of Design 3 (Figma slide 31, node `1:52565` "Road Mode- 01") for the Bike Dashboard Design case study.

## What exists now
- Vite + React + TypeScript project, builds to static files (deploys to Vercel as-is).
- `RoadCluster` renders the refined Road Mode 01 frame at its native 610 x 225.4 px, scaled to the window.
- Stage 2b (built, awaiting approval): the whole dash is live from the keyboard. `src/vehicleModel.ts` is the engine and gearbox, `src/bikeState.ts` is everything else (ignition, start rules, switches, dash menus, trip, fuel, temperatures, messages), `src/useCluster.ts` feeds it keys and time.
- The page is labelled as a simulation, shows a one-line hint of what to do next, and lists the keys in four groups.
- `?state=figma` freezes the cluster on the exact Figma frame values, for comparing against `reference/figma-road-mode-01.png`.

## Design previews (Stage 2a, awaiting approval)
- `?preview=<name>` shows a static state of the cluster so it can be approved before its logic is built. Names: `figma` (same as `?state=figma`), `splash`, `check`, `idle`, `riding`, `stand`, `turn`, `abs`, `ice`, `fuel`, `service`, `fault`, `params`, `params-edit`, `modes`, `mode-race`, `mode-wet`, `shift`, `limiter`.
- Live default is now: nothing lit, no message. The Figma frame (all lit, "Rear ABS Inactive") is the placement demo only.
- Arc scale is 0 to 16,000 rpm (placeholder, see `docs/functional-spec.md` section 8).

## Keys (functional spec section 7, approved)
- Ride: `K` ignition, `Enter` start, `W` throttle (hold), `S` brake (hold), `Space` clutch (hold), `E` / `Q` shift up / down, `N` neutral, `X` kill switch, `V` mute sound. The side stand has no key (Sukhman, game rule): it lifts by itself when the engine starts.
- Handlebar: `,` / `.` left / right indicator, `H` hazard, `B` high beam.
- Dash: Up / Down cycle the views (one press away) and scroll menus, Right selects, Left goes back, `M` riding mode list.
- Demo (until the riding world exists): `1` ice, `2` oil pressure, `3` ABS fault, `4` low fuel, `5` service due. Each key toggles its event.
- Departures from the spec, decided while building: `Enter` is the start button while the engine is off and the dash select button once it runs (the spec gave Enter both jobs). The arrow keys no longer work the throttle and brake (Stage 1 did this; the spec gives them to the dash).

## Engine and gearbox model (Stage 2b)
- Real [Official]: primary 1.80, gears 36/15, 34/17, 33/19, 32/21, 30/22, 27/22, final drive 16/41, torque 120.9 Nm at 11,250 rpm, 158.9 kW at 13,500 rpm, 80% of peak torque at 6,000 rpm, the dash reads 5% high.
- Fitted to measured magazine data: drive efficiency 0.82, drag area 0.37 m2, wheelie-control limit. Check with `node scripts/check-model.ts` (RACE A: 0 to 100 km/h 3.40 s, 0 to 200 km/h 6.98 s, top 298.7 km/h true, 314 shown; verified by running it).
- Placeholders: idle 1,300 rpm, Medium and Low power at 88% and 70%, throttle twist time per power mode, launch clutch slip (engine up to 3,000 rpm above the wheel in Road and Sport, 2,500 in Wet, 5,500 in Race, fading so the needle always climbs; Sukhman flagged the old 7,500 rpm hold that froze the meter for 1 to 2 s), brake 0.95 g, engine braking, fuel flow (0.9 L/h plus 0.5 L per kWh), coolant warm-up speed, DSC, EBC and ABS level ranges.
- Unverified (spec section 8): shift cue 13,500 rpm, limiter 15,000 rpm, red zone 15,000 to 16,000.
- Rules: a gear that would pass the limiter is refused; neutral is found from 1st or 2nd only (it sits between them); the engine starts in neutral, or in gear with the clutch held; the engine stops on the kill switch or with an empty tank; the riding mode changes only with the throttle closed.

## Dash behaviour (Stage 2b)
- Key-on: dark screen, Ducati logo 1.5 s, all tell-tales 2 s (slide 19), then the run screen. Oil lamp lit until the engine runs.
- Messages: red first, several cycle every 3 s, red flashes for its first 10 s then holds [Official rule]. Message texts ("ABS fault / See dealer", "Service due / In 1,000 km") are placeholders for Sukhman's review. "Rear ABS / Inactive" shows when the ABS level is 3 or lower (Race A and Race B).
- Indicators self-cancel after 0.5 km (placeholder). DRL is on while the engine runs; high beam takes its slot.
- Menus close after 10 s without a press (placeholder). Clock is device time.
- Start steps (Sukhman's change, page chrome): until the bike first moves, a row under the cluster lists the four steps (K ignition, Enter start, E 1st gear, W throttle), ticks the done ones and highlights the next. The hint line explains why W does nothing in neutral, and asks for a click when an embedded page has no keyboard focus.
- Shift bracket (Sukhman's change, round 2: "match the actual V4 S"). Sources: Panigale V4 2019 and Streetfighter V4 S 2024 owner's manuals (same 1,103 cc engine; the MY25 manual could not be read).
  - Rev limiter by gear [Official]: "Maximum rpm: 14500 rpm / 15000 rpm (6th gear)". The engine model now cuts at 14,500 in 1st to 5th and 15,000 in 6th, and refuses a downshift that would pass the new gear's limiter.
  - Shift-up cue [Official rule]: the wake turns amber and blinks, and the green gear-shift lamp lights (drawn as a green arrow above the gear). Threshold 13,500 rpm [Inferred: MY25 owner report; the 2019 manual says 13,000]. Over-rev: the wake flashes red.
  - Cold engine [Official rule]: a "virtual limiter" at 5,000 rpm below 40 C and 9,000 rpm from 40 to 70 C changes the wake colour (it does not cut the engine). Warm-up speed is a placeholder (about 45 s to 70 C, faster than a real engine).
  - On the scale: amber bracket from the shift-up point to the engaged gear's limiter, red from that limiter (or the cold limit) to 16. So the bracket moves with the gear and the temperature. There is no upshift bracket in 6th.
  - Rev meter at idle (Sukhman's change): the wake and pointer are hidden below 1,500 rpm, so the meter reads empty when the bike stands still with the engine idling (1,300 rpm). The real dash hides the wake only below 1,000 rpm and shows idle. Departure, inferred.
- Rev meter without flicker (Sukhman's change): the needle is damped (0.09 s, placeholder), and the amber and red states hold with hysteresis (on at the threshold, off 400 to 600 rpm below). Amber and red are steady instead of blinking, a deliberate departure from the Ducati blink. Measured over 3 s at the limiter: 0 colour changes, needle jitter 0.007 px per frame (0.033 before).
  - Not found in any source: a shift-up rpm that differs per gear, or a rider setting for it. The mode-based shift points (Road 9,000 and so on) and the down arrow were removed because the real dash has neither.
- Views: Trip (distance, average speed, time), Odometer (total, average use), Temperatures (air, coolant), Rider aids (DTC, DWC, ABS), Navigation (not connected, accessories are out).

## What is NOT decided yet (flagged, Sukhman: "I'll cover this later")
- S3 inputs beyond the keyboard (decided: keyboard only)
- S4 look of the page around the cluster
- S5 context (scenarios such as rain, glare, night)
- S6 how it is used for testing
- Standards-based behaviour (tell-tale colours, self-check) waits for the verified standards table in the Phase 1 audit

## Assets
Exported from Figma file `7h8baVVBXfCwBsWUUHjD3N` (SVG text via the plugin API, PNG glyphs checked by checksum).
Known departures from the raw export, found by comparing renders against the Figma screenshot:
- `fuel.svg`: the duplicate stroke-only path was dropped; it rendered the pump bolder than Figma (inferred cause: the export loses Figma's stroke alignment). The pump's even-odd fill rule was added (the export omitted it).
- `wrench.svg` is positioned by measurement (the Figma node is rotated), not by the node coordinates.
- (Superseded by the SVG stroke arc, see refinements; none of these files are used now.) `speed-arc.svg` was split into `speed-arc-track.svg`, `speed-arc-fill.svg` and `speed-arc-ring.svg` so the red fill can follow RPM. Path data is unchanged (verified by string comparison). The fill is revealed by a CSS conic-gradient mask centred on (96.0, 95.15) of the SVG, from 236.5 deg, sweep 247 deg. Centre and angles are measured from the path data (verified by circle fit; the Figma fill ends at 15.5 deg, which matches 80.2%).
- `oil-temp.svg` was split into `coolant.svg` (the orange icon paths) and `temp-bar.svg` (the bar). Together they redraw the original (verified: frame difference against Stage 1 is 0.0001 of 255). `temperature.svg` is the oil can (the file name is misleading).
- Red variants `oil-can-red.svg`, `coolant-red.svg`, `warning-red.svg` were made by replacing the orange or amber fill with red (#FF2A1F). Reason: slide 19 says oil pressure and coolant are red. The orange stays only in the placement demo. Colour value is a placeholder (inferred).
- `high-beam.svg`, `engine.svg`, `side-stand.svg`, `snowflake.svg`, `fuel-pump-amber.svg` were DRAWN by Claude in an ISO 6727 style, not exported from Figma. Placeholders until you supply approved pictograms. Their positions (high beam top right, engine and side stand in the bottom-left row) are also placeholders because the Figma frame has no slot for them.
- `ducati-logo.png` is Figma node `1:45956` "Ducati Logo", exported and trimmed (transparent background). Used only on the start-up splash.
- Gear colour: green in neutral, white otherwise (your slide 19), red while the limiter flashes (placeholder).
- REFINEMENT of Road Mode 01 (Sukhman: keep the layout and strong visual decisions, adjust spacing and small elements, apply the approved information list). Each item is a departure from the Figma frame:
  - Unit "KM/HR" is now "km/h" (Ducati and SI usage), 9.5 px instead of 7.2 px, centred under the speed, silver. Reason: 7.2 px is about 1.9 mm on the real 6.9 in screen.
  - "RPM x 1000" label removed: at 5.6 px it was not legible, and the arc now carries its own numerals (below).
  - "GEAR" label 9.5 px, centred on the gear numeral, silver.
  - Air reads "Air 24 °C" (degree sign added) and shares the clock's top line (the two were 0.2 px apart). Turns amber at 4 °C or lower.
  - Location pin shows only while navigation is running (navigation is one press away).
  - Message lines share one left edge (the second line sat 2 px left of the first).
  - Turn arrows are dark until an indicator is on (they were grey at all times).
  - Bottom-left lamps sit on one centre line with an even 28 px pitch (the Figma icons varied in line and gap).
  - Fuel gauge is data driven (17 L tank, 8 segments, Figma gradient kept), amber on reserve. Range added to its right; the group is re-centred under the dial. The pump glyph is split out of `fuel.svg` into `fuel-pump.svg` (path unchanged).
  - Oil can, coolant icon and temperature bar show only when lit (coolant temperature moves to the Temperatures view, one press away).
  - Scroll chevrons at 60% so they read as control hints, not content.
  - A red (critical) message dims air, clock, fuel and range to 35% (slide 20 rule).
  - Sukhman's change 1: high beam and DRL share one headlight slot (bottom left, where the DRL was). Only one is lit at a time; high beam wins. The blue lamp at the top right is removed.
  - Sukhman's change 2: the RPM arc is redrawn as an SVG stroke on the Figma centre, radius and band width (measured from the path data), so both ends are round. Sweep is now 240 deg (-120 to +120) instead of 247 deg, so the round caps stay inside the original band (verified by render). The moving fill edge is square so it reads the exact rpm. Figma gradient kept.
  - Sukhman's change 2 (round 2, "inner divisions do not match"): the band is cut into 8 equal 2,000 rpm segments, and each cut has its numeral (0 to 16, 8 px Inter SemiBold, silver) just outside the arc, so every division lines up with a number. Numerals moved outside because inside they crowded a 3-digit speed. The 0 to 16 scale is a placeholder (unverified, functional spec section 8).
  - Sukhman's change 6 (dial details from a Ducati Scrambler dial photo he supplied): a scale ring just inside the band, with a fine tick every 500 rpm and a longer white tick every 1,000; ticks and a thin arc in red for the red zone (15,000 to 16,000, functional spec section 8, unverified); numerals bold and white (8.6 px); a pointer line at the end of the wake (the official Road rev counter is "pointer plus filled wake", functional spec section 3), red while the wake is white for the shift cue. Not taken from the reference: yellow ticks (Scrambler colour, not in the Panigale brand board), italic numerals, the "rpm x 1000" label and the gear in the dial centre (the gear stays right, Sukhman's layout).
  - Sukhman's change 4: the dotted red ring around the arc is removed (`speed-arc-ring.svg` is no longer used). Its space now holds the numerals.
  - Sukhman's change 5 (round 4: "whenever there are no issues"): the left block shows an issue (message) when there is one; otherwise a quiet status line, green check plus "Systems OK" / "Ride safe" (Sukhman's pick, option B), 13.5 px, smaller than a message so a real issue is a clear change. Riding or stopped. Hidden during the lamp check. `status-ok.svg` drawn by Claude, placeholder art.
  - Sukhman's change 3: more space between speed and "km/h", and between gear and "GEAR": numerals up 4 px, labels down (km/h top 129.6 px, GEAR top 131.6 px).
  - All refinements are judgement calls by Claude for Sukhman's approval (inferred, not verified with riders).
- The gear glyph is centred on the middle of Figma's "3" instead of being anchored by its left edge, so "N" and other glyphs sit over the GEAR label. Position of the "3" is unchanged (frame difference against the reference is identical, verified).

## Run
    npm install
    npm run dev        # development
    npm run build      # static build in dist/

## Run notes
- Needs Node 22+ and npm 10+ (verified on Node 22.22.0, npm 10.9.4).
- `npm run build` runs `tsc -b` then `vite build`; verified passing.
- Deploy: Vercel, Framework preset "Other", build command `npm run build`, output directory `dist`.
- Working with Claude Code: open this folder and start `claude`; it reads `CLAUDE.md` automatically.

## Engine sound (Stage 3, approved into the freeze)
- Generated in the browser with Web Audio (`src/engineSound.ts`): the V4 S "Twin Pulse" firing order (0, 90, 290 and 380 of 720 degrees) played at rpm / 120 Hz, plus exhaust filter, intake noise, wind, starter, quickshift dip, limiter stutter, overrun pops and the indicator tick. Starts with the ignition key; `V` or the Sound button mutes. All levels are placeholders tuned by ear. Verified: the 3,000 rpm render repeats every 40.07 ms (40.00 expected). Not checked: real speakers.

## Larger dial and layout re-balance (approved into the freeze)
- The real screen is 6.9 in, 1280 x 480 (0.128 mm per px); one design px is 0.2686 mm. At the old sizes the rpm numerals were about 1.7 mm high, well below ISO 15008's 12 arcmin minimum at 700 mm.
- The dial group (arc, speed, km/h) scales by 1.22 from the arc's top centre (`.dial` in `src/cluster.css`). To make room: gear 86 px at x 511, GEAR label 13 px, message and status text 21 and 18 px from x 38, turn arrows either side of the mode name (x 241 and 343), fuel range 16.7 px, units 11 px. Departure from the Figma frame, inferred from the screen size; untested on a real panel.

## Recovery note (Dec 2026)
- The uncommitted work above (sound, side stand rule, neutral revving, larger dial) and the K simulator were lost with a cloud container and rebuilt from the conversation and the two live previews. The rebuilt build output matches the published files byte for byte (Road Mode 01 version 11, K version 3). The README text for these items was rewritten from memory and is shorter than the lost version.

## Road Mode 01 with the design K decisions (Sukhman, Dec 2026)
Sukhman asked for K's minimal decisions in the Road cluster. Departures from the Figma frame, all [Inferred] design choices, not tested on a real panel:
- **No rpm numerals.** The 0 to 16 numbers around the arc are gone (they drew too much attention). The equal 2,000 rpm segments and the 500 rpm scale ring stay.
- **Shift cue on the whole arc, held steady:** neutral light grey while riding, amber "get ready" from 1,500 rpm below the shift point [Placeholder lead], green at the shift point (Ducati's shift colour), red at the limiter. Amber switches off 300 rpm below where it switches on. The Figma red gradient wake is replaced by grey so colour on the arc only ever means a cue. The scale ring shows a faint amber band before the shift point, a green mark at the shift point and the red zone. The gear turns green at the shift point (with the existing green up arrow) and red at the limiter.
- **Mode and status on one line under the dial:** "ROAD · Systems OK · Ride safe" (option chosen by Sukhman); an active warning takes the status place in its colour with its icon ("ROAD · Rear ABS · Inactive"), the mode stays. A new red warning flashes its text for 10 s. The left message block is empty while riding; menus and views still open there.
- **Room for the line:** it sits below the arc's ends (top 185 px) so a long warning cannot touch them; the bottom row (tell-tales, fuel, temperature bar) moved down 6 px; the turn arrows moved up into the gap between the arc's ends (top 163 px).
- Checked (scripted ride, Chromium): warm engine, full throttle in 1st, Road mode: grey, amber for about 0.58 s, green for about 0.39 s, then red. Oil pressure (red), Rear ABS, ice, lamp check, indicators, views, mode list, rider aids: no page errors. Not checked: real screen, sunlight, sound.

## Original Road Mode 01 as a working prototype (Sukhman, Dec 2026)
Sukhman: "make a simulator of this very interface, exactly as the design I created." The page (`index.html`) now shows the original Figma frame (node 1:52565), live from the keyboard. The refined version (rounds 1 to 4 plus the K decisions) stays in the code: `?design=refined`, or its previews `?preview=r-...`.
- Code: `src/OriginalCluster.tsx` and `src/original.css`, the Stage 1 layout taken from the frame (every position, size, font and colour), driven by the same bike logic and sound as before.
- Starts with the ignition off and reads 0 once it is on (Sukhman, superseding "opens as drawn"). Messages and lamps show only on their event. `?state=figma` freezes the drawn frame (56 km/h, gear 3, Rear ABS Inactive, lamps lit) for the pixel check.
- Checked against `reference/figma-road-mode-01.png` at native size: the shapes match, and what remains is edge anti-aliasing (verified by pixel difference).

Departures from the raw export, each needed to make the frame work (verified unless marked):
- Arc fill: the red band is revealed by a wedge that opens 10.5 deg before the band's start, because the band's first end is cut level, not along a radius. Without it a grey corner showed where the frame is red. The scale is 0 to 16,000 rpm.
- Temperature gauge: the frame has a 1 px cap over each bar (red, grey, grey, grey, blue) and a 1 px line under all five. The SVG export lost them, so they are redrawn from the reference render. The five bars fill with the fuel bars' red gradient as the coolant warms (50, 65, 80, 95 and 110 C, inferred), so they are empty with a cold engine, as drawn.
- The temperature bars and the coolant icon are split: the bars are a gauge and always show, while the coolant icon is a lamp.
- Fuel: the eight segments follow the fuel level; filled ones keep the frame's red gradient.
- Turn arrows: the grey arrows are the frame's unlit indicators, and the lit side blinks green over them.
- Neutral shows a green "N" (case study slide 19).
- Message block: other messages use the same icon place and the same two text lines as "Rear ABS / Inactive".
- Lamps the frame has no place for: the engine and side stand lamps sit after the wrench on the same row, and the high beam shares the DRL slot (inferred placement).
- Menus (riding mode list, rider aids, views) open in the left block, where messages show. Start-up uses the Ducati logo screen, as before.

### Rev bar, shift cue and bow wave (Sukhman, Dec 2026)
Sukhman asked for a start at 0, an empty bar at idle, a bar that rises with the speed, a green bar at each gear's shift point, and a moving dashed ring. Of five ring interactions (`design/ring-interactions/`) he picked 4, Bow wave.
- Empty at idle: the bar shows nothing below 1,500 rpm (idle 1,300 plus 200), so it fills only on the throttle (verified).
- Shift point: the bar turns green at 13,500 rpm in 1st to 5th and stays green through the limiter until the rider shifts up (Sukhman: at the limiter alone, green lasted only 0.4 s in 1st and 0.7 s in 2nd). Verified in a ride from a fresh start, 1st to 5th; 6th shows red at the limiter. Ducati publishes no per-gear figure for the V4 S; 13,500 rpm is peak power, and the manuals put the shift light at peak power (research: `research_notes/Panigale V4 S shift points/shift_points.md`, medium-low confidence that it is Ducati's exact default). No green in 6th (no gear to shift to, inferred) or in neutral.
- Limiter movement (Sukhman: at 172 km/h in 1st the screen looked frozen): the limiter is now an ignition cut that holds until the revs fall 150 rpm, then fires again, so the speed hovers (170 to 172 km/h in 1st) instead of sitting still (shared engine model; the measured 0 to 100, 0 to 200 and top speeds still pass). The meter adds the cut's bounce, up to 400 rpm about 7 times a second, and the bar pulses gently, about once a second (below the 3 flashes a second safety limit). Bounce and pulse are off with reduced motion. Amounts are placeholders, chosen to look like a hard-cut limiter (inferred, not measured on a V4 S).
- Warm start: this prototype starts with the coolant at 90 C (three temperature bars lit). With the shared cold start the bar went red from 5,000 rpm for about a minute and never turned green, which read as a broken cue (Sukhman's test). The refined version keeps the cold start.
- Green fill: `speed-arc-fill-green.svg` is the frame's red fill with the two gradient stops swapped for green (#3BE05A to #0C5A1F). Red at the limiter is the frame's own fill.
- Bow wave: the dashed ring is redrawn as 39 SVG dashes measured from the frame's ring (same centre, radius, length, spacing, colour and 1 px weight), so at rest it matches the frame (verified by pixel difference). While the bar moves, the dashes just ahead of the tip lift outward, up to 3 + 13 px as the revs rise, turn bright red, or green at the shift point; dashes behind the tip dim. `?state=figma` keeps the ring at rest.
