# Panigale V4 S shift points (MY22 to MY25, focus MY25)

Researched 16 Dec 2026 for the Road cluster shift cue (green "upshift now" on the RPM bar). Labels: [Official] Ducati document; [Measured] dyno, test or owner observation; [Inferred] derived or reasoned here. Each number has a source.

## Headline

- Ducati does NOT publish a shift-light rpm for the MY22 to MY25 Panigale V4 / V4 S, per gear or otherwise. The MY25 manual describes the cue (flashing amber wake plus green lamp) but gives no rpm. There is no rider setting for it in any menu.
- Best-sourced "Ducati default": 13,500 rpm, the same in every gear. Basis: one MY25 owner says the shift light flashes at 13,500 [Measured, owner report], and the earlier MY18 to MY20 manual put the shift cue at 13,000 rpm, which was that engine's peak power rpm [Official]. MY25 peak power moved to 13,500 [Official]. So the cue sits at peak power rpm on both generations [Inferred].
- Limiter: 14,500 rpm in 1st to 5th, 15,000 rpm in 6th [Official, MY25 manual]. The simulator's current values are right.
- The simulator's MY25 gear ratios are right. The ratios in the brief (38/14, 36/17, 33/19, 32/21, 30/22, 30/24) are the MY18 to MY21 Panigale and Streetfighter V4 ratios, not MY25.

## 1. Does the dash have a shift-light setting?

- MY25 menu tree (Vehicle, PIN Code, DRL, Turn indicators, Mechanic info, Service and info, Advanced: Riding Mode setup, Suspension Mode setup, Tyre calibration; Track: DPL, Info) has no shift-light item. Riding Mode setup customises only Power mode, DES, ABS, DAVC (DTC, DWC, DSC), EBC, DQS, Infomode. [Official] ([MY25 V4 S Owner's Manual, menu tree and Riding Mode setup](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf))
- The factory default table per Riding Mode (Race A, Race B, Sport, Road, Wet) has no shift-light row. [Official] (same manual, default values table)
- MY18 manual: "Each calibration of the Engine Control Unit may have a different setting for the thresholds that precede the rev limiter and the rev limiter itself." So thresholds live in the ECU calibration, not the rider menu. [Official] ([Panigale V4 MY18 manual](https://assets.ctfassets.net/oifkva25gsx4/2xc85iKTJ6I06G6y46Msm/02ddb937d06d7c6cf7f43b5fe2797343/Panigale_V4__E4__GBR_MY18_ED00.pdf))
- Conclusion: not rider adjustable on MY18 to MY25. No source says it differs by Riding Mode or by Road vs Track Infomode. Not found: any per-mode or per-gear value.

## 2. What the cue looks like, by generation

MY25 (6.9 in dash)
- "When the wake turns a flashing amber colour and the light (6) turns on, the instrument panel is warning the rider to upshift. When the rev-limiter trips (over-rev), the rpm wake and the round background of the gear indicator turn red and flash, and the rev-limiter light comes on (7)." Lamp 6 "Gear indication" Green; lamp 7 "Limiter / Immobilizer" Red. Wake hidden below 1,000 rpm. No rpm given for the upshift cue. [Official] ([MY25 V4 S manual, Engine rpm indication and warning lights](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf); same wording in the [MY25 Panigale V4 manual](https://korlas.com.tr/wp-content/uploads/2025/04/PANIGALE-V4-MY25-ENG.pdf))
- Press text (Road): green LED on top of the dash plus the rev counter interior in the same colour; over-rev red. Already logged in `research_notes/Panigale road mode dashboard research/ducati_dash_and_brand.md` (conflict amber wake vs green interior unresolved).
- Two stages only: upshift (flashing amber wake + green LED), then limiter (flashing red wake + red gear background + red LED). No documented "get ready" stage. [Official]
- Caution: on MY25 a steady amber wake also means the running-in or cold-engine "virtual limiter": first 1,000 km always on; after that 5,000 rpm below 40 C, 9,000 rpm from 40 to 70 C, 17,600 rpm above 70 C (in effect off when warm). [Official] (MY25 manual). Running-in maximum 7,000 rpm up to 1,000 km. [Official] (MY25 manual)

MY22 to MY24 (5 in dash)
- "The gear shift is indicated by the switching-on of the relevant warning light (12)." Lamp 12 "Gear shift indication" Green; red wake flashes at the limiter. No rpm. [Official] ([MY23 manual](https://downloads.ctfassets.net/oifkva25gsx4/1yt7TreP3p5IBWCV1PYoqx/6deb28c7126242d4dfc8cbd5ebea5b79/OM_-_Panigale_V4_-_EN_-_MY23_-_ED02.pdf); [MY24 manual](https://downloads.ctfassets.net/oifkva25gsx4/6SgR1JSdsL17hgC7BVIsfR/8a24ffae956e067042c4abda5b27d240/OM_-_Panigale_V4_-_EN_-_MY24_-_ED02.pdf))
- MY22 press and reviews: "brighter, more visible, and faster shift light in green and over-rev light in red". [Official, via review] ([Motorcycle.com 2022](https://www.motorcycle.com/manufacturer/ducati/2022-ducati-panigale-v4-s-review-first-ride.html))

MY18 to MY21 (5 in dash, needle)
- "When exceeding 13000 rpm, the needle wake turns amber yellow (for Performance engine control units the threshold is 12500 rpm), while when the first limiter threshold (Over-rev) is reached, the wake turns red and warning light 13 turns on. The red wake flashes when the limiter (Over-rev) activates." [Official] ([MY20 V4 S manual](https://maintenanceschedule.com/wp-content/uploads/2020/05/DUCATI-PANIGALE-V4-S-2020-Owners-Manual.pdf); [MY20 USA manual](https://downloads.ctfassets.net/oifkva25gsx4/1prLv70RvbOWBHmm4A4anN/08e3f9aba615be5eb5ac9d2c7b947f37/OM_-_Panigale_V4_-_USA_-_MY20_-_ED00.pdf); [MY18 manual](https://www.motorcyclemanuals.info/files/Motocycles%20%26%20ATVs/Ducati/Owner%27s/Ducati%20Panigale%20V4%20Owner%27s%20Manual.pdf))
- Over-rev lamp: "Light steady ON: first threshold (RPM no. before the limiter kicks in)", "Light ON flashing: limiter". First-threshold rpm not published. [Official] (MY18 manual)
- So that dash had three stages: grey or white wake, amber at 13,000 (shift), red steady at first over-rev threshold, red flashing at the limiter.
- Peak power of that engine: 157.5 kW at 13,000 rpm; torque 124 Nm at 10,000 rpm. [Official] ([MY20 manual, JP](https://www.corsa-jp.com/ducati/service/owners_manual/2020_model/OM_-_Panigale_V4_-_JAP_-_MY20.pdf))

Owner and tester observations
- MY25 owner: "the shift light also flashes at 13,500rpm"; the bike "stops pulling after 13,500rpm in stock form"; the dial redline "starts at 15,000rpm". [Measured, owner report, single source] ([ducati.ms, Mar 2025](https://www.ducati.ms/threads/2025-ducati-panigale-v4-rev-limiter.756049))
- MY25 launch testers: "only changing gear when the gear indicator lights illuminate". No rpm. ([Visordown](http://www.visordown.com/reviews/ducati-panigale-v4-2025-review); [AMCN](https://amcn.com.au/editorial/first-ride-2025-ducati-panigale-v4-s))
- MY22 launch tester (Race B Evo, track): "I've not seen the new, much larger gear change indicator flash yet. I thought I was revving the Panigale, but it wants more, all the way to 14,500rpm." Suggests that on MY22 in a Race mode the indicator sat near the 14,500 limiter. Conflicts with 13,500 above; not resolved. [Measured, tester impression] ([Bennetts 2022](https://www.bennetts.co.uk/bikesocial/reviews/bikes/ducati/panigale-v4s-2022-review))

## 3. Limiter, red zone, peak power and torque (MY25)

- Maximum rpm: "14500 rpm / 15000 rpm (6th gear)". [Official] (MY25 V4 S manual, technical data). Same in MY19 to MY24 manuals. [Official]
- Streetfighter V4 (MY23) review confirms: dial redline drawn at 15,000, "this only applies in sixth gear. The other gears are capped at 14,500 rpm." [Measured, tester] ([Motorcycle.com SF V4 S 2023](https://www.motorcycle.com/manufacturer/ducati/2023-ducati-streetfighter-v4s-review-first-ride.html))
- Red-zone start on the dial: not published by Ducati. Owner reads it at 15,000 on MY25. [Measured, owner report] (ducati.ms above)
- Peak power: 158.9 kW / 216 hp at 13,500 rpm. [Official] (MY25 manual; [MY25 brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/5TX2MDoXVXrFVHDfcgPOd2/e4cfc9a4c13dd32f003dc8d46da6b2d6/Brochure_MY25_Panigale_V4_7G_ENG_Web.pdf)). US / restricted version: 153.5 kW / 209 hp at 12,750 rpm. [Official] (brochure)
- Peak torque: 120.9 Nm at 11,250 rpm (US 121.3 Nm at 11,250). [Official] (manual, brochure). The brief's figures are correct.
- Measured: stock MY25 V4 S 208.15 bhp at the wheel (UK dyno, owner) [Measured] ([ducatiforum.co.uk](https://www.ducatiforum.co.uk/threads/2025-dyno-runs.105552)); stock MY25 V4 (US) 189 whp, "the stock tuning hits a soft limiter" at the top end [Measured, tuner] ([BT Moto](https://bt-moto.com/product/2025-ducati-v4--v4s-stage-1-performance-calibration-with-handheld-tuner)). No dyno chart with readable rpm values found.

## 4. Gearing (MY25, verified)

- Primary 30/54 = 1.80. Final 16/41. Gears 1st 36/15, 2nd 34/17, 3rd 33/19, 4th 32/21, 5th 30/22, 6th 27/22. [Official] (MY25 manual technical data; MY25 brochure). `src/vehicleModel.ts` already uses these.
- MY22 introduced longer 1st (11.6%), 2nd (5.6%) and 6th (1.8%). [Official, via review] ([Bennetts 2022](https://www.bennetts.co.uk/bikesocial/reviews/bikes/ducati/panigale-v4s-2022-review)). Check: 38/14 to 36/15 is 11.6% longer, 36/17 to 34/17 is 5.6%, 30/24 to 27/22 is 1.8%. So 38/14, 36/17, 33/19, 32/21, 30/22, 30/24 are the pre-MY22 Panigale V4 ratios (also the Streetfighter V4, with 15/42 final). [Inferred, arithmetic]

## 5. Derived points (fallback method)

Method: for best acceleration, shift from gear n to n+1 at the rpm r where rear-wheel thrust is equal in both gears at the same road speed: T(r) x i_n = T(r x i_n+1 / i_n) x i_n+1. If that crossover lies above the limiter, the best point is the limiter. Torque curve: the simulator's curve (official points 120.9 Nm at 11,250 and 112.4 Nm at 13,500, from 158.9 kW; the top end above 13,500 is a placeholder). Wheel circumference 2.08 m [Inferred]. Script: run in the session scratchpad, numbers below.

| Shift | Ratio step | Crossover rpm | Lands at (from 13,500) | True speed at 13,500 |
|---|---|---|---|---|
| 1 to 2 | 0.833 | above limiter | 11,250 | 152 km/h |
| 2 to 3 | 0.868 | 14,830 (above limiter) | 11,724 | 183 km/h |
| 3 to 4 | 0.877 | 14,750 (above limiter) | 11,844 | 210 km/h |
| 4 to 5 | 0.895 | 14,570 (above limiter) | 12,081 | 240 km/h |
| 5 to 6 | 0.900 | 14,520 (above limiter) | 12,150 | 268 km/h |

[Inferred] Readings:
- Pure-performance points would be at or just below the 14,500 limiter in every gear. This depends on the placeholder top-end torque, which is not published; an owner and a tuner both say power falls off quickly after 13,500 (soft limiter), which would pull the crossover down toward 13,500 to 14,000.
- Shifting at 13,500 drops the engine to 11,250 to 12,150, the band around peak torque (11,250) and below peak power (13,500). That is why a cue at peak power rpm is a sensible "road default": it keeps the engine in its strongest band without touching the limiter.
- Dash speeds are 5% higher than the true speeds in the table. [Official, manual: speed shown +5%]

## 6. Other current Ducati dashes

- Streetfighter V4 MY20 and MY22: "When the wake becomes amber yellow, the instrument panel is warning the rider to shift up." No rpm. [Official] ([SF V4 MY20 manual](https://assets.ctfassets.net/oifkva25gsx4/7zdQj69pZNSicvJuwZcXoL/56541281811c2c536a4ee35e7829e26e/OM_-_Streetfighter_V4_-_MY20_-_EN.pdf); [SF V4 MY22 manual](https://assets.ctfassets.net/oifkva25gsx4/2kgYpsAlLnNZNVwA8TQfDP/06c1fb9342d1ee235b1c5874b0923682/OM_-_Streetfighter_V4_ED03_-_EN_-_MY22.pdf))
- Streetfighter V4 MY23: "When the wake becomes amber yellow and starts blinking and the warning light (14) turns on, the instrument panel is warning the rider to shift up." Same logic as MY25 Panigale. No rpm. Green LED shift signal added. [Official] ([SF V4 MY23 manual](https://downloads.ctfassets.net/oifkva25gsx4/3tP0C0hIJfnPejichTdiFa/e6ff6286ba125b42073dea5579f1cf72/OM_-_Streetfighter_V4_-_EN_-_MY23_-_ED01.pdf); [Ducati Media House](https://mediahouse.ducati.com/ducati-unveils-new-2023-streetfighter-v4-and-streetfighter-v4-sp2-the-fight-formula-evolution?country=us&lang=eng))
- Panigale V2 MY23: amber wake means shift up; no rpm. [Official] ([Panigale V2 MY23 manual](https://assets.ctfassets.net/oifkva25gsx4/4njtASSgQDL1OKTfugcIUl/73dd774d34bae953a04dc9a19388dcf6/OM_-_Panigale_V2_-_EN_-_MY23_-_ED02.pdf))
- 1299 Panigale MY15 to MY17: letter "C" in the gear box "when system requires you to shift gear"; no rpm. [Official] ([1299 MY15 manual](https://assets.ctfassets.net/oifkva25gsx4/1Z5tCA5aieJnVTgKDuDYuv/18ded0e8227da9f465d589de83742cb5/OM_-_1299_Panigale_-_EN_-_MY15.pdf))
- Multistrada V4: not checked in this pass.
- Nothing carries over as a number. Only the pattern carries over: one ECU-set threshold, amber wake (plus green LED from MY22/MY23), red flashing at the limiter.

## 7. Gear and torque per gear (context)

- MY25 Power modes Full, High, Medium, Low; Ducati limits torque in the lower gears in every mode below Full (and slightly even in Full, 1st gear). Road default Power mode is Medium. [Official, manual and reviews] ([Autocar India 2025](https://www.autocarindia.com/bike-reviews/2025-ducati-panigale-v4-s-track-review-top-of-the-game-436188); [Visordown 2025](http://www.visordown.com/reviews/ducati-panigale-v4-2025-review)). This changes acceleration per gear, not the shift rpm. No source ties the shift cue to Power mode.

## 8. Recommendation for the simulator

| Gear | Green (upshift) rpm | Limiter rpm | Label |
|---|---|---|---|
| 1 | 13,500 | 14,500 | green [Measured, owner] + [Inferred]; limiter [Official] |
| 2 | 13,500 | 14,500 | same |
| 3 | 13,500 | 14,500 | same |
| 4 | 13,500 | 14,500 | same |
| 5 | 13,500 | 14,500 | same |
| 6 | none (no higher gear) | 15,000 | green [Inferred]; limiter [Official] |

- Keep `SHIFT_RPM = 13500` and `limitFor` as they are; only the 6th-gear green is a choice. Ducati's 6th-gear behaviour is not documented. Honda blanks its shift lights in 6th ([Honda 2021 manual](https://cdn.powersports.honda.com/documentum/MWOM/ml.remawmom.2021_31mkf640_cbr1000rr.pdf)); showing nothing in 6th is the inferred default. If Sukhman wants the arc to behave the same in every gear, 13,500 in 6th is equally defensible.
- An amber "get ready" stage (design K) has no Ducati source on MY22 to MY25. If kept, mark it [Placeholder]. The MY18 to MY21 manual used amber as the shift cue itself, not as a pre-cue.
- Upgrade path: one photo or video of a MY25 dash at the moment the green lamp lights, with the Mechanic info rpm readout or a data log, would turn 13,500 into [Measured] per gear.

## Not found

- Any official Ducati shift-light rpm for MY22 to MY25 (any model).
- Any per-gear or per-Riding-Mode shift-light value.
- The over-rev "first threshold" rpm.
- A readable MY25 dyno chart above 13,500 rpm.
- Some hosts were not reachable from this session (africanbikersworld.com direct download); its MY25 manual text was read through a search tool's cached copy.
