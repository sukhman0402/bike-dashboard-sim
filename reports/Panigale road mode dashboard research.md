# Speed, gear and fuel earn the centre

**Bottom line.** A redesigned Panigale V4 S Road mode should show exactly three hero readings (digital speed, gear and a segmented fuel meter with range), keep the unnumbered rev arc as a low-weight carrier for the shift cue, and hide everything else until it matters or until the rider presses for it. Every strand of evidence points the same way. Ducati itself calls its Road info mode "very clean" and keeps a separate, denser Track screen ([Ducati Media House](https://mediahouse.ducati.com/new-ducati-panigale-v4-wonder-engineered-358833?lang=eng)); rivals in Europe, Japan and India all ship a calm road screen and a stripped track screen; and the project's own 194-rider survey finds only two items that most riders want always visible, speed (88.7%) and fuel (85.6%) ([Survey site](https://bike-dashboard-research.vercel.app/)). The real Ducati Road screen has one clear gap: no permanent fuel gauge or range, only a low-fuel lamp and a "Trip fuel" counter after reserve ([Owner's Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)). The design has to survive the case riders name most, bright sun (55.2% of riders struggle), so sizes come from ISO 15008 floors converted to this panel (about 32 to 34 px cap height recommended, 19 to 21 px minimum), colour follows UN R60 meaning, and Ducati's brand appears as restraint plus one reserved red, not decoration. Two checks against the current build matter now: the status line sits at the ISO minimum (19 px cap), and the gear numeral is set in a light weight and drawn larger than speed, which inverts the evidence-based order. Sections 1 to 5 give the evidence; section 6 gives the proposed Road hierarchy with sizes, colours, shift cue, fuel, warnings and day and night rules, each linked to its source.

**Evidence tags used** (kept from the notes): [Official] Ducati or maker source; [Review] press; [Forum] owner or rider post; [Survey] the project survey; [Standard] ISO, SAE, JAMA, Google; [Regulation] UNECE; [Study] peer-reviewed or agency research; [Concept] published design concept; [Case study] design write-up with process; [Inferred] reasoning or calculation in this report; [Unverified] not confirmed from a primary source; placeholder: a value chosen to be tuned, not evidence.

## 1. Ducati's present dash already separates a calm Road screen from a dense Track screen

### Hardware and global layout
- 6.9 in TFT, 1280 x 480 px, 8:3, optical bonding, "graphics on a black background", chosen for readability "without interfering with vision through the windshield in the fairing position" [Official] ([MY25 brochure p.30](https://assets.ctfassets.net/x7j9qwvpvr5s/5TX2MDoXVXrFVHDfcgPOd2/e4cfc9a4c13dd32f003dc8d46da6b2d6/Brochure_MY25_Panigale_V4_7G_ENG_Web.pdf); [Media House](https://mediahouse.ducati.com/new-ducati-panigale-v4-wonder-engineered-358833?lang=eng)).
- Both info modes are split into three vertical areas, driven by two rocker controllers on the left block whose arrows mirror on-screen arrows [Official, press text] ([Total Motorcycle](https://www.totalmotorcycle.com/motorcycles/2025/2025-ducati-panigale-v4s)).
- Displayed speed reads **5% above** actual speed in both info modes [Official] ([Owner's Manual pp.104 to 105](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)). This fits UN R39, which forbids reading below true speed [Regulation] ([UN R39](https://eur-lex.europa.eu/eli/reg/2025/1902/oj/eng/pdf)).

### Road versus Track info mode

| | Road info mode | Track info mode |
|---|---|---|
| Ducati's stated goal | "very clean basic view", "great prominence given to the circular tachometer" | "maximum emphasis to the most relevant information when riding on the circuit" |
| Rev counter | Large circle in the centre, pointer plus grey wake | Horizontal bar across the top, scale compressed below 9,000 rpm |
| Gear | Inside the circle | Free-standing, screen centre |
| Left column | Settings, navigator, music, phone, heated grips | Lap timer and splits |
| Right column | Speed, clock, water temperature, cruise control | Rider aids with live intervention highlight and quick level change |
| Rider aid intervening | A warning light turns on | The specific parameter is highlighted |
| Other | Air temperature; "Trip fuel" after reserve; adaptive columns give space to the function in use | Split icons in MotoGP colours |

Sources: [Official] ([MY25 brochure p.34](https://assets.ctfassets.net/x7j9qwvpvr5s/5TX2MDoXVXrFVHDfcgPOd2/e4cfc9a4c13dd32f003dc8d46da6b2d6/Brochure_MY25_Panigale_V4_7G_ENG_Web.pdf); [Media House](https://mediahouse.ducati.com/new-ducati-panigale-v4-wonder-engineered-358833?lang=eng); [Owner's Manual pp.103 to 121](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf); [Total Motorcycle](https://www.totalmotorcycle.com/motorcycles/2025/2025-ducati-panigale-v4s)).

### Shift, limiter, fuel and warnings on the real bike
- Shift: the manual says the wake turns **flashing amber** and the green gear-shift lamp lights; at the limiter the wake and the round gear background **turn red and flash** and the red limiter lamp lights [Official] ([Owner's Manual pp.99 to 101, 118](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)). The press text instead says the rev counter interior lights green. Conflict unresolved; both may be true (amber wake, green LED) [Inferred].
- Fuel: 17 L tank with a 4 L reserve; Road shows a low-fuel amber lamp and a "Trip fuel" counter, not a permanent gauge or range [Official] ([Owner's Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)). An Indian 899 Panigale owner made the same complaint: a warning only, "not a needle showing the fuel situation" [Forum] ([Team-BHP](https://www.team-bhp.com/forum/superbikes-imports/218612-nurturing-heartache-5-years-ducati-899-panigale.html)).
- Warnings: shown large for 3 s then small, cycling every 3 s; errors flash red, large for 10 s, then small until resolved; ice warning at 4 °C or lower, cleared at 6 °C [Official] ([Owner's Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)).
- Tell-tale colours on the real dash: side stand red, neutral green, generic error amber, high beam blue, gear shift green, limiter red, low fuel amber, oil pressure red, ABS fault amber [Official] ([Owner's Manual pp.99 to 102](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)).

### The five riding modes form one ladder

| | Race A | Race B | Sport | Road | Wet |
|---|---|---|---|---|---|
| Intended use | Track | Track | Track or road | Road | Road |
| Power mode | High | High | Medium | Medium (full 216 hp, progressive) | Low (160 hp) |
| ABS | 1 | 3 | 6 | 6 | 7 |
| DTC | 2 | 3 | 5 | 6 | 8 |
| DWC | 2 | 3 | 5 | 6 | 6 |
| DSC | 1 | 2 | 2 | 2 | 2 |
| Suspension (S) | Active Track 1 | Active Track 2 | Active Dynamic 1 | Active Comfort 1 | Active Low Grip 1 |
| Default info mode | Track | Track | Road | Road | Road |

Sources: [Official] ([Owner's Manual p.226](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf); [Total Motorcycle](https://www.totalmotorcycle.com/motorcycles/2025/2025-ducati-panigale-v4s); [ducati.com electronics, now MY27 wording](https://www.ducati.com/ww/en/bikes/panigale/panigale-v4/electronics)). Default info mode per riding mode is [Inferred] from the press text ("Track mode, combined by default with the two Race Riding Modes") and the manual's Road examples. EBC for Road reads 2 in the summary table and 3 in the per-system table; trust 3 pending a visual check.

- The info mode can be set per riding mode (Menu > Advanced > Riding Mode setup > Infomode) [Official] ([Owner's Manual pp.103, 222](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)).
- The active mode name sits **under the gear on a coloured background unique to each mode** [Official] ([Owner's Manual p.114](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)). The actual colours are not in any text found, so any mode colour in the redesign is a placeholder.
- Mode change uses the MODE button; a green symbol confirms, red signals failure; Ducati recommends changing at standstill or low speed [Official] (same manual, pp.66 to 67, 117).
- "Road" replaced "Street" in MY25, so it is both a riding mode and an info mode name [Official] ([MY21 brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/3dttWusRKXI8VEuLlXcZ9I/0a28fca0e859c95569a04fad99f778b2/Brochure_MY21_Panigale_V4_ENG.pdf)); [Inferred].

### What riders and reviewers say
- Praise is near unanimous on sharpness and at-speed reading: "Superb dash layout, super easy to read and adjust at speed" [Review] ([MCNews.com.au](https://www.mcnews.com.au/2025-ducati-panigale-v4-s-review-dre-racetrack-academy/)); "crisper looking, brighter and far more informative" even "at over 250kmph" [Review] ([Turbocharged](https://turbocharged.in/2025-ducati-panigale-v4-s-first-ride-review/)).
- The one repeated criticism is menu depth: "navigating through the menus... not as intuitive as before" [Review] ([Motorcycle.com](https://www.motorcycle.com/bikes/manufacturer/ducati/2025-ducati-panigale-v4s-review-first-ride-44607337)); "dozens of screens in the menu system" [Review] ([RevZilla](https://www.revzilla.com/common-tread/2025-ducati-panigale-v4-first-ride-motorcycle-review)).

### What this means for the redesign
- The opportunity is not hardware legibility; it is hierarchy and menu depth [Inferred].
- Road keeps full peak power and only softens throttle, aids and engine braking, so a calm screen does not imply a weak mode [Inferred].
- Ducati already practises a per-mode density budget: Road "very clean", Track adds performance data, and the MY27 Race GP info mode removes road homologation items and uses a **white background** "to maximise visibility" [Official, MY27] ([ducati.com electronics](https://www.ducati.com/ww/en/bikes/panigale/panigale-v4/electronics)).

## 2. "Reduce to the max" makes colour a signal, not decoration

### Brand facts
- Philosophy "Reduce to the max", six pillars: Authentic, Essential ("everything has a function and nothing more is allowed"), Compact, Sensual, Sporty ("Racing is in our DNA"), Recognisable [Official] ([ducati.com Design](https://www.ducati.com/ww/en/company/design)).
- Andrea Ferraresi (Centro Stile) says Ducati rarely uses graphics because they spoil the essence [Review, interview] ([Webike Plus](https://news.webike.net/motorcycle/438023)); "design is discipline" [Review] ([ramp.space](https://www.ramp.space/en/artikel-blog/reduce-to-the-max-ducati-diavel-v4)).
- Ducati Red is the single brand colour, now a custom Pantone, "an expression of character, passion and a sense of belonging" [Official] ([Ducati Stories](https://www.ducati.com/ww/en/stories/bikes-and-beyond/dont-call-me-rosso)). The hex value is not public; #CC0000 is a third-party guess [Unverified] ([brandkit.pro](https://brandkit.pro/brand/ducati)).
- Typeface "Ducati Style" by Dalton Maag, condensed, normal and extended widths, exclusive to Ducati [Official, foundry] ([Dalton Maag](http://www.daltonmaag.com/portfolio/custom-fonts/ducati-style.html)). It cannot be used in this project.
- The MY25 Panigale draws on the 916 and the Desmosedici GP; Ducati calls the dash a "MotoGP dashboard" [Official] ([Media House](https://mediahouse.ducati.com/new-ducati-panigale-v4-wonder-engineered-358833?lang=eng)).

### Recurring Ducati dash elements, 2018 to 2025
- A round rev counter as the visual centre of road layouts, with the gear inside or beside it; a top bar tach on track layouts [Official] ([MY21 brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/3dttWusRKXI8VEuLlXcZ9I/0a28fca0e859c95569a04fad99f778b2/Brochure_MY21_Panigale_V4_ENG.pdf); [Media House 2021](https://mediahouse.ducati.com/the-evolution-of-ducati-never-stops-new-panigale-v4?lang=eng/)).
- Shift shown by a colour change of the rev graphic (white to orange to red trail up to MY21) plus a green LED from MY22 [Official] (same sources).
- "For improved readability, the... indication of top speed, selected Riding Mode and selected gear retains the same position on both layouts" [Official, MY21] ([MY21 brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/3dttWusRKXI8VEuLlXcZ9I/0a28fca0e859c95569a04fad99f778b2/Brochure_MY21_Panigale_V4_ENG.pdf)).
- Optical bonding lets a dark UI hold up by day (first on Multistrada V4) [Official] ([Multistrada V4 MY24 brochure](https://ducatipr.com/images/Multistrada%20V4/Multistrada_V4_MY_2024_Brochure_ENG.pdf)).
- A Bosch-based Ducati TFT auto-inverts to black with white type at night or in tunnels; Ducati's Stefano Trabusi says a TFT must "have a premium feel for a premium ride" [Case study] ([Gear Patrol](https://www.gearpatrol.com/cars/motorcycles/a403115/tft-displays-are-the-next-motorcycle-technology-trend)).

### How the dash should express the brand [Inferred]
- **Essential:** every element has a job; no decorative rings, glows or graphics.
- **Compact:** the fewest elements that answer "how fast, which gear, how much fuel, is anything wrong".
- **Sporty and Recognisable:** keep the central arc, the gear as a strong numeral, MotoGP-derived colour meaning and fixed positions for speed, mode and gear across layouts.
- **Red is reserved:** the arc red zone, the limiter and danger states. Not for labels, frames or mode tints.
- **Type:** a grotesque with open apertures stands in for Ducati Style; ustwo warns that brand typefaces "can cause issues with legibility and glanceability" [Concept] ([ustwo Auto](https://medium.com/@autoustwo/motorcycle-cluster-design-for-bikers-by-bikers-f892bdcebdec)).

## 3. Rivals and Indian bikes ship calm road screens and stripped track screens

### Global sports and naked bikes

| Bike | Road or default screen | Track screen | Fuel on road screen | Shift cue |
|---|---|---|---|---|
| BMW S 1000 RR | "Pure Ride": "all the necessary information for normal operation on the road" | Three Core screens, bar tach on Core 3 | Optional status-line value; range shown if nothing chosen | Separate LED plus flashing drag pointer |
| Aprilia RSV4 / Tuono V4 | ROAD mode with fuel gauge, nav, phone, trip | RACE mode swaps those for lap timer | Fuel gauge in both | Not confirmed |
| Yamaha R1 / MT-10 | STREET mode | TRACK mode, lap data added | Segmented meter, F-TRIP at reserve (MT-10) | Adjustable LED |
| Kawasaki ZX-10R | Type 1 "calm layout" | Type 2 for circuit | Fuel gauge and range (2025 list) | External race-style lamp |
| Honda Fireblade SP | ANALOG needle default | SPORT lap mode | "Remaining fuel" displayable | Multi-LED ramp, OFF by default |
| KTM 1390 Super Duke R | Street: bar plus range | Track: "icons and key data displayed larger", secondary items removed | Bar plus range | "Integrated in the rpm gauge display" |
| Triumph Speed Triple RS | Speed, rev counter, gear, fuel, clock, air permanent | Lap timer on RS | Fuel permanent, range in tray | Not confirmed |

Sources: [Official] ([Total Motorcycle BMW](https://www.totalmotorcycle.com/motorcycles/2023/2023-bmw-s1000rr); [BMW manual](https://manuals.bmw-motorrad.com/manuals/BA-Extern/IN/BA-INTERNET-COM/PDF/S_0E71_RM_0920_01.pdf); [Aprilia Tuono V4 manual](https://apriliasuperstore.com/pdf/179058); [Yamaha MT-10 manual](https://library.ymcapps.net/library/om/contents/pdf/10/B5Y-28199-E1_02.pdf); [Kawasaki press release](https://content2.kawasaki.com/ContentStorage/KMC/PressReleases/663/21bb471e-0560-4031-95bc-c2edcb4fb8c1.pdf); [Honda 2025 manual](https://cdn.powersports.honda.com/documentum/MWOM/ml.remawmom.amkr2525omen.pdf); [KTM 2025 manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf); [KTM UK](https://www.ktm.com/en-gb/models/naked-bike/2024-ktm-1390-superduker.html); [Triumph media kit](https://triumph-mediakits.com/en/news-articles/the-new-speed-triple-s-and-rs.html?highlight=Triumph)).

Key pointers:
- **Speed is the always-present number**, gear the second. KTM keeps speed and gear on screen even with the menu open [Official] ([KTM 2025 manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf)).
- **Fuel is the inconsistent item**: a fixed bar plus range on KTM and Yamaha, an optional value on BMW, a review complaint ("no range remaining is annoying") on the 2021 ZX-10R [Review] ([Bike Review AU](https://bikereview.com.au/review-2021-kawasaki-ninja-zx-10r-superbike)).
- KTM's fuel meter is a directly reusable pattern: range plus a bar, last segment flashes red at LOW FUEL, level smoothed and frozen with the side stand down [Official] ([KTM 2025 manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf)).
- Two ways to link screens to modes: rider-chosen and decoupled (BMW, Yamaha, Honda, Kawasaki, Ducati) or tied to the mode (KTM Track, Aprilia RACE, Triumph styles pre-set per mode). Aprilia shows modes "in different colours" [Review] ([MCN Tuono V4](https://www.motorcyclenews.com/bike-reviews/aprilia/tuono-v4/2021)). No brand changes the whole screen for Rain or Wet.
- Auto brightness by light sensor is standard (BMW, Kawasaki, Honda, KTM); Aprilia inverts to dark in low light; Kawasaki offers a black or white background [Official] ([Kawasaki](https://content2.kawasaki.com/ContentStorage/KMC/PressReleases/663/21bb471e-0560-4031-95bc-c2edcb4fb8c1.pdf); [BMW manual](https://manuals.bmw-motorrad.com/manuals/BA-Extern/IN/BA-INTERNET-COM/PDF/S_0E61_RM_0522_01.pdf)); [Review] ([MCN Tuono V4](https://www.motorcyclenews.com/bike-reviews/aprilia/tuono-v4/2021)).
- Stated intent clusters on "calm for road": Kawasaki "calm layout", KISKA's KTM UI "built to be calm, even when the ride isn't" [Case study] ([KISKA](https://kiska.com/work/eyecandy/ktm-tft-display)).

### Indian market
- **Convention:** speed and gear in the centre, rpm as a peripheral arc or bar, on Apache, Duke, Himalayan and Pulsar screens [Inferred from reviews below].
- **Mode-specific layouts are the norm:** TVS RR 310 gives each mode its own layout with Day and Night themes and fewer widgets in Track [Official] ([TVS RR 310 manual](https://www.tvsmotor.com/-/media/Feature/Owners/UserManual2026/TVS-Apache-RR-310.pdf)); 390 Duke Track mode shows "only data essential to a rider when on a race track" [Review] ([evo India](https://www.evoindia.com/article/2024-ktm-390-duke-first-ride-review-return-of-the-hooligan)).
- **Fuel range is the most-flagged omission:** KTM 390 Enduro R has "no fuel gauge, and the distance-to-empty meter only wakes up when you hit reserve"; Pulsar N160 shows DTE only in Tour mode [Review] ([Team-BHP](https://www.team-bhp.com/news/indias-best-looking-bike-instrument-clusters-analogue-tft); [Team-BHP N160](https://www.team-bhp.com/news/2026-bajaj-pulsar-n160-ss-4v-review-look-design-styling)).
- **Overhead sun breaks screens:** Karizma XMR "almost impossible to read when the sun is directly overhead" [Review] ([Autocar India](http://www.autocarindia.com/bike-comparison-reviews/hero-karizma-xmr-vs-yamaha-r15-v4-comparison-review-dream-catchers-429832)); an owner: "I would prefer a legible display over a beautiful one" [Forum] ([Team-BHP](https://www.team-bhp.com/forum/motorbikes/312802-best-looking-motorcycle-instrument-clusters-india.html)). Bonded glass passes: 390 Duke "clearer to read despite the sunlight overhead" [Review] ([evo India](https://www.evoindia.com/article/2024-ktm-390-duke-first-ride-review-return-of-the-hooligan)).
- **Auto themes need hysteresis:** the Himalayan 450 "constantly switched from night to day mode... I found this quite distracting" [Review] ([Mint](https://www.livemint.com/mint-lounge/ideas/review-new-royal-enfield-himalayan-450-111699632224419.html)).
- **Lag and eyes-off-road menus are penalised:** N160 mode change "requires you to take your eyes off the road momentarily" [Review] ([Team-BHP](https://www.team-bhp.com/news/2026-bajaj-pulsar-n160-ss-4v-review-look-design-styling)).
- **Heat in traffic is a superbike problem:** a Panigale 959 owner in Bengaluru saw the dash "flashing HI" at 120+ °C coolant [Forum, older] ([Team-BHP](https://www.team-bhp.com/news/living-pre-owned-ducati-panigale-959)); 2024 was India's hottest year on record [Official] ([IMD Annual Report 2024](https://metnet.imd.gov.in/docs/imdnews/ANNUAL_REPORT2024English.pdf)).
- **Navigation matters more here:** 61% of Indian riders use navigation often or always [Study, industry] ([Autocar Professional, HERE study](https://www.autocarpro.in/news/navigation-usage-rises-among-indias-two-wheeler-riders-amid-traffic-delivery-pressures-here-study-132525)).
- **Stakes:** two-wheeler riders were 44.8% of Indian road deaths in 2023 [Official] ([MoRTH 2023](https://morth.gov.in/backend/documents/uploaded/Road-Accident-in-India-2023-Publications.pdf)).
- **Panigale in India:** launched 5 March 2025 at Rs 36.50 lakh, sold as a CBU import [Review] ([evo India](https://www.evoindia.com/article/2025-ducati-panigale-v4-and-v4-s-launched-in-india-prices-start-at-2999-lakh-586830)); every Indian review found was a track or short ride; none tested Road in Indian sun, heat or traffic.

### What this means [Inferred]
- The redesign's novelty is designing Road for the conditions nobody tested: midday sun, stop-go heat, phone navigation.
- Coolant temperature should stay quiet when normal and escalate when high, not sit as a permanent number.
- Mode and screen changes must acknowledge at once.

## 4. Design concepts reward motion and mood; on a real bike many fail in the sun

### What exists
- True Panigale TFT concepts are rare. Most "Ducati UI" or "Panigale concept" shots on Dribbble and Behance are websites [Unverified] ([Dribbble](https://dribbble.com/shots/6651304-Ducati-UI-Concept); [Behance](https://www.behance.net/gallery/238349419/Sleek-Speed-Concept-Ducati-Panigale-Landing-Page)). Pinterest boards could not be browsed; only single pins surfaced.
- The most substantial Ducati cluster concept is ustwo Auto's Monster 821 (2018): tell-tales lit only on an issue, the start-up check fading "to the fuel range and gear indicator if everything is okay", range "above all else" at standstill, humanist lowercase type, smooth motion for non-critical and abrupt motion for critical feedback, physical buttons for gloves [Concept] ([ustwo Auto](https://medium.com/@autoustwo/motorcycle-cluster-design-for-bikers-by-bikers-f892bdcebdec)).
- Popularity rewards spectacle: the best-liked Dribbble motorcycle dash animation (164 likes, 32.8k views) was "Made just for fun" [Concept] ([Dribbble](https://dribbble.com/shots/17033019-Motorcycle-Dashboard-Animation)). Likes are not evidence of on-bike legibility [Inferred].
- Research-backed work sits in industry: KISKA's KTM TFTs used "three years of development, eye-tracking studies, and real-world validation with over 100 riders", framed by "A rider can travel 40m in a single glance" [Case study] ([UX Design Awards 2026](https://ux-design-awards.com/winners/2026-2-ktm-vertical-8in-horizontal-8-8in-dashboards)).

### Patterns that read "EV or consumer tech" and fail outdoors
- Blue or teal theme palettes, glassmorphism cards, neon trails, 3D CG dials, app widgets [Concept] ([RaceKit](https://dribbble.com/shots/27746390-RaceKit-Futuristic-Bike-Racing-UI-UX-Design); [Nickelfox](https://dribbble.com/shots/27814938-BMW-S1000RR-Futuristic-Motorcycle-Dashboard-UI); [Rishabh goel](https://dribbble.com/shots/8722567-Electric-Motorcycle-Dashboard)).
- A long field evaluation of a production TFT lists "Multiple small text items", "Inconsistent telltale sizing", overlays covering key zones, and a light theme that "harms legibility by day, harms night vision by night"; its heuristics are "Fewer, larger elements" and "Minimal system states" [Case study] ([Ascanio Colonna di Paliano](https://medium.com/@__ascanio__/hmi-case-study-evaluation-of-a-motorcycle-digital-dash-51d2fdbc2cdc)).
- BMW Designworks answered sun, glare and rain by reducing complexity and ramping up "boldness and the graphic quality" so essentials read "out of the periphery of your vision" [Case study] ([BMW Group Designworks](https://www.bmwgroupdesignworks.com/case-studies/bmw-motorrad/)).
- Tell-tale "bulbs" copied 1:1 onto TFTs are easy to miss ("who forgot to turn off the turn signals...") [Concept] ([Pavel Sushkov](https://pavelsushkov.com/blog/motorcycle-ux-approach/)).

### Patterns to keep [Inferred, from the concepts above]
- True black ground, one reserved red, heavy tabular numerals for speed and gear.
- RPM as a clean segmented arc with the shift cue inside it (also named a missing feature by Ascanio: "Shift indicator... can be integrated in the tachometer").
- A protected status and message zone (Harley-Davidson's "protected bottom zone" [Case study] ([Bootcamp analysis](https://medium.com/design-bootcamp/hmi-case-study-analysis-of-a-motorcycle-digital-dash-db5c7bd9111a)); Grant Leslie's "Alerts in a dedicated status zone" [Case study] ([Grant Leslie](https://www.grantleslie.org/hmi))).
- Navigation that never hides speed, rpm or warnings [Concept] ([FlashGauge](https://www.flashgauge.com/)).

## 5. The survey names two must-see readings; the standards set the floors

### Project survey (n = 194, Oct to Nov 2025) [Survey] ([bike-dashboard-research.vercel.app](https://bike-dashboard-research.vercel.app/))

| Question | Top answers |
|---|---|
| Always visible | Speed 88.7%, Fuel 85.6%, then Navigation 42.3%, Range 40.7%, Time 36.6%, Alerts 29.4% |
| Checked most often | Fuel 85.1%, Speed 83.0%, Turn indicators 60.3%, Trip 21.1%, Gear 19.6%, Clock 16.5% |
| Feature rating (of 5) | Fuel 4.03, Speed 3.90, Range 3.31, Navigation 3.29, Service 3.16, Riding modes 2.89 |
| Hard to read | Bright sunlight 55.2%, Rain 50.5%, Glare 38.7%, Night 19.6% |
| Theme | Auto adaptive 53.1%, Dark 27.8%, Light 19.1% |
| Feeling | Simplicity 62.4%, Trustworthy 44.3%, Minimalist 33.0%, Sportiness 22.7% |
| Wear gloves | 37.6% |

- The site's own Direction 01: "Make speed and fuel or battery the two readings a rider cannot miss" (graded Strong); Direction 02: "Keep everything else off the default view or one step away".
- Caveats from the site: stated preference only; commuter sample (45.4% scooter riders, 51.0% commute only); it does not test layouts; it dropped "make fuel and speed 2x larger" as unsupported. So **sizes must come from standards, not the survey**.
- Gear (19.6%) is under-weighted because nearly half ride gearless scooters; on a six-speed superbike it stays a hero item [Inferred].

### ISO 15008 converted to this panel [Standard; conversion Inferred]
Panel: 1280 x 480 px at 6.9 in gives 0.128 mm per px; viewing distance 700 to 750 mm.

| Level | Angle | Cap height | Panel px (cap) |
|---|---|---|---|
| Recommended | 20 arcmin | 4.1 to 4.4 mm | 32 to 34 |
| Acceptable | 16 arcmin | 3.3 to 3.5 mm | 25 to 27 |
| Minimum | 12 arcmin | 2.4 to 2.6 mm | 19 to 21 |
| Incidental (ISO 13406-2) | 10 arcmin | 2.0 to 2.2 mm | 16 to 17 |

Sources: ISO 15008:2017 Table 1 via a third-party copy [Standard, Unverified official copy] ([normsplash excerpt](https://www.normsplash.com/FreeDownload/162153284/DIN-EN-ISO-15008-2017-en.PDF)); [Weindorf, ISO 13406-2](https://s205.q4cdn.com/875277771/files/doc_downloads/technical-papers/Automotive-Display-Size-Determination-Method.pdf).

- Add about 6% if the panel is tilted 20° off the line of sight, about 15% at 30° [Inferred].
- Contrast floors: **5:1 night, 3:1 twilight and day, 2:1 direct sun**; lower only for characters greyed to mean "inactive" [Standard] ([iTeh preview](https://standards.iteh.ai/catalog/standards/iso/d07adfe7-f551-4557-bb09-7236d8491cf6/iso-15008-2017); [Bauer 2016](https://sid.onlinelibrary.wiley.com/doi/full/10.1002/j.2637-496X.2016.tb00902.x)). Google Design for Driving uses 4.5:1 for text and icons [Standard] ([Google](https://developers.google.com/cars/design/design-foundations/visual-principles)).
- Colour on black: white and yellow preferred; orange, red, green recommended; blue not recommended; **avoid pure red and pure blue** (chromatic aberration) [Standard, Unverified official copy] ([normsplash excerpt](https://www.normsplash.com/FreeDownload/162153284/DIN-EN-ISO-15008-2017-en.PDF)).
- ISO 15008 excludes quasi-static text (km/h, AM/PM, On/Off), so units may sit at the incidental size [Standard] ([ISO catalogue](https://www.iso.org/standard/62784.html)).
- ISO 15008 is written for cars; no motorcycle legibility standard exists, so applying it is a design choice [Inferred].

### Glance, polarity, type, format, colour vision
- **Glance:** a rider simulator study measured about **400 ms per dashboard glance**, and **16.7% of purely visual warnings were missed** within 3 s [Study] ([CMC Rider Reaction Time Study](https://www.cmc-info.net/uploads/1/2/1/4/121453783/white_paper_riderreactiontime-i.pdf)). At 100 km/h a 400 ms glance covers about 11 m [Inferred]. JAMA caps a display at 31 characters at once [Standard] ([Federal Register 2012](https://www.federalregister.gov/documents/2012/02/24/2012-4017/visual-manual-nhtsa-driver-distraction-guidelines-for-in-vehicle-electronic-devices)); Transport Canada bans auto-scrolling text [Standard] ([Transport Canada](https://tc.canada.ca/en/road-transportation/stay-safe-when-driving/transport-canada-guidelines-limit-distraction-visual-displays-vehicles)).
- **Polarity:** dark-on-light thresholds were **38.6% lower** than light-on-dark in lab tests [Study] ([Dobres et al. 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5213401)); bold weight helps more in negative polarity [Study] ([Dobres et al., Displays](https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf)). Lab only, never tested on a bike at night. ISO notes positive mode can reflect in windshields [Standard, Unverified].
- **Typeface:** humanist faces read 9% to 11% faster at a glance than square grotesques; DIN, Eurostile and Gill Sans form a "low legibility cluster" [Study] ([Sawyer et al. 2020](https://www.tandfonline.com/doi/full/10.1080/00140139.2020.1714748); [Reimer et al. 2014](https://www.tandfonline.com/doi/full/10.1080/00140139.2014.940000)).
- **Digital speed:** reading an exact value took 368 ms digital versus 1,071 ms analogue; analogue is better for noticing change [Study] ([François et al. 2017](https://hal.science/hal-01677739v1/document)). A 2025 study saw drivers read the tachometer as speed [Study] ([Applied Sciences 2025](https://www.mdpi.com/2076-3417/15/4/1879)), which supports an unnumbered, subordinate rev arc [Inferred].
- **Colour vision:** red-green deficiency affects about 8% of men of European descent and 3.89% of Indian adult men in one large screening [Study] ([PMC12385717](https://pmc.ncbi.nlm.nih.gov/articles/PMC12385717); [IJCMR 2020](https://www.ijcmr.com/uploads/7/7/4/6/77464738/ijcmr_3239_v4.pdf)). Protans see red as dark; deutans confuse green with amber [Study] ([NIST IR 7537](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7537.pdf)). Colour must not be the only cue [Standard] ([Chaparro and Chaparro 2017](https://journals.sagepub.com/doi/10.1177/1064804616635382?int.sj-full-text.similar-articles.2)).
- **UN R60:** red = danger, amber = caution or malfunction, green = safe or normal, **blue only for main beam**; a tell-tale lights only when its condition occurs (except bulb check) [Regulation] ([UN R60, 2014](https://eur-lex.europa.eu/eli/reg/2014/60/oj/eng); [UN R60, 2004](https://webarchive.nationalarchives.gov.uk/eu-exit/20181201031925mp_/https://eur-lex.europa.eu/legal-content/EN/TXT?uri=uriserv:OJ.L_.2004.095.01.0010.01.ENG)).

## 6. Proposed Road mode information hierarchy

This proposal refines the frozen Road Mode 01 layout (central arc with speed inside, gear to the right, mode and status line under the arc, left message block, bottom lamp row, top row). It changes sizes, weights, colours and behaviour, not the composition. Items marked placeholder are values to tune in the simulator.

### Eight principles, each traced to evidence
1. **Two must-sees plus gear.** Speed and fuel are the only items most riders want always visible; gear is essential on a manual superbike. ([Survey](https://bike-dashboard-research.vercel.app/); [KTM manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf))
2. **Everything else waits.** Off the default view or one press away; tell-tales dark until their condition. ([Survey Direction 02](https://bike-dashboard-research.vercel.app/); [UN R60](https://eur-lex.europa.eu/eli/reg/2014/60/oj/eng); [ustwo](https://medium.com/@autoustwo/motorcycle-cluster-design-for-bikers-by-bikers-f892bdcebdec))
3. **One glance, under half a second.** Each hero item must read alone in about 400 ms. ([CMC](https://www.cmc-info.net/uploads/1/2/1/4/121453783/white_paper_riderreactiontime-i.pdf); [François et al.](https://hal.science/hal-01677739v1/document))
4. **No text below the ISO minimum.** Anything read while riding is 26 px cap or more; units may be 17 px. ([ISO 15008 conversion](https://www.normsplash.com/FreeDownload/162153284/DIN-EN-ISO-15008-2017-en.PDF))
5. **Colour means state.** R60 meanings, red reserved, never colour alone. ([UN R60](https://eur-lex.europa.eu/eli/reg/2014/60/oj/eng); [NIST IR 7537](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7537.pdf); [ducati.com Design](https://www.ducati.com/ww/en/company/design))
6. **Design for sun first.** Bold weights, solid fills, no glows or translucency, contrast held at 2:1 in direct sun. ([Survey](https://bike-dashboard-research.vercel.app/); [Bauer 2016](https://sid.onlinelibrary.wiley.com/doi/full/10.1002/j.2637-496X.2016.tb00902.x); [BMW Designworks](https://www.bmwgroupdesignworks.com/case-studies/bmw-motorrad/))
7. **Warnings use two channels.** Colour plus motion, size or sound. ([CMC](https://www.cmc-info.net/uploads/1/2/1/4/121453783/white_paper_riderreactiontime-i.pdf); [Altia](https://altia.com/2022/10/21/motorcycle-ux-design-lessons-learned-from-automotive/))
8. **Fixed positions.** Speed, gear and mode never move between states or info modes. ([MY21 brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/3dttWusRKXI8VEuLlXcZ9I/0a28fca0e859c95569a04fad99f778b2/Brochure_MY21_Panigale_V4_ENG.pdf); [KTM manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf))

### Tiers and sizes (panel pixels, cap height unless stated)
Font size equals cap height divided by about 0.727 for Inter [Inferred, Inter's published metrics; not measured from the bundled file].

| Tier | Item | Proposed size | Weight and colour | Evidence |
|---|---|---|---|---|
| 1 Hero, always | **Speed** (digital, km/h, +5%) | **120 px** cap (font about 165 px), about 73 arcmin, 3.6x the ISO recommendation | Bold 700, tabular, white | Legal [Regulation] ([UN R39](https://eur-lex.europa.eu/eli/reg/2025/1902/oj/eng/pdf)); 88.7% always visible [Survey]; digital fastest [Study] ([François](https://hal.science/hal-01677739v1/document)) |
| 1 Hero, always | **Gear** | **96 to 104 px** cap, second only to speed; N in green | Semi-bold 600 or bold, never light; white; ring background turns red at limiter | Gear always present on rival screens [Official] ([KTM](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf)); bold helps on dark [Study] ([Dobres, Displays](https://jdobr.es/pdf/Dobres-etal-2016-Displays.pdf)); limiter red ring [Official] ([Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)) |
| 1 Hero, always | **Fuel meter** (8 segments) plus **range** (km) | Segments at least 17 x 34 px; range number **34 px** cap (ISO recommended), unit 17 px | Segments white when full, dark grey when empty; range semi-bold white | 85.6% always visible, top rating 4.03 [Survey]; bar plus range pattern [Official] ([KTM](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf)); Indian range omission complaints [Review] ([Team-BHP](https://www.team-bhp.com/news/indias-best-looking-bike-instrument-clusters-analogue-tft)) |
| 2 Quiet, always | **Rev arc**, unnumbered, 2,000 rpm divisions, red zone | Lit wake about 12 to 16 px stroke (placeholder); ticks at least 3 px wide (ISO outline floor 0.35 mm = 2.7 px) | Grey wake at rest, carries the shift cue (below) | Ducati round tach in Road [Official]; tach-as-speed errors [Study] ([Applied Sciences 2025](https://www.mdpi.com/2076-3417/15/4/1879)); outline floor [Standard] ([normsplash](https://www.normsplash.com/FreeDownload/162153284/DIN-EN-ISO-15008-2017-en.PDF)) |
| 2 Quiet, always | **Mode and status line** "ROAD · Systems OK" | **26 px** cap minimum (font about 36 px) | Mode in white bold; status in light grey regular; emphasis reduced by colour and weight, not by size below the ISO floor | Approved project decision; mode under gear [Official] ([Manual p.114](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)); ISO minimum [Standard] |
| 2 Quiet, always | **Clock** and **air temperature** (icon, not word) | 26 px cap; icons 26 to 34 px tall | Regular, light grey or white | Clock 36.6% always visible [Survey]; Ducati Road shows clock and air [Official] ([Brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/5TX2MDoXVXrFVHDfcgPOd2/e4cfc9a4c13dd32f003dc8d46da6b2d6/Brochure_MY25_Panigale_V4_7G_ENG_Web.pdf)) |
| 3 Event, appears by itself | **Turn indicators** | At least 40 px tall (placeholder), close to the centre | Green, flashing | Third most-checked item, 60.3% [Survey]; bulb lamps easy to miss [Concept] ([Sushkov](https://pavelsushkov.com/blog/motorcycle-ux-approach/)) |
| 3 Event | **Tell-tales** (side stand, oil, ABS, MIL, low fuel, high beam, coolant high) | At least 34 px tall, one consistent size | R60 colours; dark until the condition | [Regulation] ([UN R60](https://eur-lex.europa.eu/eli/reg/2014/60/oj/eng)); inconsistent sizing named as a failure [Case study] ([Ascanio](https://medium.com/@__ascanio__/hmi-case-study-evaluation-of-a-motorcycle-digital-dash-51d2fdbc2cdc)) |
| 3 Event | **Message** replaces "Systems OK" | 34 px cap while large, 26 px once small; at most 31 characters; no scrolling | Amber caution, red danger | [Official] Ducati large-then-small timing ([Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)); [Standard] ([JAMA](https://www.federalregister.gov/documents/2012/02/24/2012-4017/visual-manual-nhtsa-driver-distraction-guidelines-for-in-vehicle-electronic-devices); [Transport Canada](https://tc.canada.ca/en/road-transportation/stay-safe-when-driving/transport-canada-guidelines-limit-distraction-visual-displays-vehicles)) |
| 4 One press away | Trip, odometer, consumption, coolant value, rider aid levels, navigation, phone, settings | Views panel; values 26 px cap or more, labels 17 px or more | Grey labels, white values | Survey Direction 02 and 06 [Survey]; Track screens drop these [Official] ([KTM UK](https://www.ktm.com/en-gb/models/naked-bike/2024-ktm-1390-superduker.html)); menu depth criticised [Review] ([Motorcycle.com](https://www.motorcycle.com/bikes/manufacturer/ducati/2025-ducati-panigale-v4s-review-first-ride-44607337)) |
| Not in Road | Lap timer, lean angle, g-meter, power and torque, launch, pit limiter | None | None | Ducati blocks pit limiter in Road [Official]; Indian reviewers call track features on road bikes "gimmicky" [Review] ([Autocar India](http://www.autocarindia.com/bike-reviews/2024-ktm-390-duke-review-still-the-benchmark-429323)) |

At rest: 6 items in 5 groups (speed; gear with mode line; fuel with range; clock and air; rev arc), matching the approved Road information list.

### Colour rules

| Role | Colour rule | Evidence |
|---|---|---|
| Background | True black (dark theme) | Ducati black with optical bonding [Official] ([Brochure](https://assets.ctfassets.net/x7j9qwvpvr5s/5TX2MDoXVXrFVHDfcgPOd2/e4cfc9a4c13dd32f003dc8d46da6b2d6/Brochure_MY25_Panigale_V4_7G_ENG_Web.pdf)) |
| Primary text and numerals | White | White on black "preferred" [Standard] ([normsplash](https://www.normsplash.com/FreeDownload/162153284/DIN-EN-ISO-15008-2017-en.PDF)) |
| Secondary text | Grey no darker than about #777 on black (4.5:1 or more); darker only for inactive items | ISO inactive exception [Standard] ([iTeh](https://standards.iteh.ai/catalog/standards/iso/d07adfe7-f551-4557-bb09-7236d8491cf6/iso-15008-2017)); 4.5:1 [Standard] ([Google](https://developers.google.com/cars/design/design-foundations/visual-principles)) |
| Amber | Caution messages, low fuel, upshift approach | R60 amber [Regulation]; Ducati amber shift wake [Official] |
| Red | Limiter, red zone, danger (side stand, oil, errors). A lighter red, not pure #FF0000; always paired with flash, fill or position | R60 red [Regulation]; avoid pure red [Standard]; protans see red dark [Study] ([NIST](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7537.pdf)) |
| Green | Neutral, turn indicators, confirmations only | R60 green [Regulation]; Ducati neutral and turn green [Official] |
| Blue | High beam only | [Regulation] ([UN R60, 2004](https://webarchive.nationalarchives.gov.uk/eu-exit/20181201031925mp_/https://eur-lex.europa.eu/legal-content/EN/TXT?uri=uriserv:OJ.L_.2004.095.01.0010.01.ENG)) |
| Brand red | Only the arc red zone and the key-on logo; no red frames, labels or mode tints | "Reduce to the max" [Official] ([ducati.com](https://www.ducati.com/ww/en/company/design)) |
| Mode colour | Neutral for Road; per-mode tints are placeholder until Ducati's colours are confirmed, and may never use red, amber or green | Mode colours not public [Official, gap]; per-mode colour precedent [Review] ([MCN](https://www.motorcyclenews.com/bike-reviews/aprilia/tuono-v4/2021)) |
| Never | Teal or blue themes, glows, glassmorphism, gradients on text | EV cues and sun failures [Concept] ([RaceKit](https://dribbble.com/shots/27746390-RaceKit-Futuristic-Bike-Racing-UI-UX-Design)); [Inferred] |

### Shift cue (inside the arc, no numerals)
- **Stage 1, approach:** the wake turns amber, steady, for the last 1,000 rpm before the shift point (placeholder window). Precedent: Honda's LED ramp and Ducati's amber wake [Official] ([Honda 2021 manual](https://cdn.powersports.honda.com/documentum/MWOM/ml.remawmom.2021_31mkf640_cbr1000rr.pdf); [Ducati Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)).
- **Stage 2, shift now:** the whole wake fills at full brightness and flashes (rate placeholder), and the gear ring brightens. The step is in **lightness and motion, not hue alone**, so red-green deficient riders see it [Study] ([NIST IR 7537](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7537.pdf)); [Standard] ([Chaparro](https://journals.sagepub.com/doi/10.1177/1064804616635382?int.sj-full-text.similar-articles.2)).
- **Stage 3, limiter:** wake and gear ring turn red and flash, as on the real bike [Official] ([Manual p.118](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)). Amber is far lighter than red, so stage 1 and 3 also differ in lightness [Inferred].
- **Shift points** come from the simulator's V4 S engine model per gear; no rpm values are invented here.
- **Precedent for placing it in the tach:** KTM "integrated in the rpm gauge display" [Official] ([KTM 2025 manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf)); BMW flashes the drag pointer as a second cue [Official] ([Total Motorcycle](https://www.totalmotorcycle.com/motorcycles/2023/2023-bmw-s1000rr)).
- **No green for shift on screen:** green is "safe, normal" under R60 and deutans confuse it with amber [Regulation]; [Study]. The physical green LED stays as Ducati fits it [Official].

### Fuel display
- 8 segments for the 17 L tank; the last 2 segments (25%) approximate the 4 L reserve (23.5%) [Inferred from [Official] tank data].
- Range in km next to the bar, rounded to 5 km, smoothed, and frozen while the side stand is down, as KTM does [Official] ([KTM 2025 manual](https://d2inxtzgf08fgn.cloudfront.net/ownerManuals/25_3240153_en_BA.pdf)).
- At reserve: the last segments and the range number turn amber, the amber low-fuel lamp lights, and the status line reads "Fuel reserve" large for 3 s then small; Trip fuel (km since reserve) sits in the Trip view [Official] ([Ducati Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf); [Yamaha F-TRIP](https://library.ymcapps.net/library/om/contents/pdf/10/B5Y-28199-E1_02.pdf)).
- Optional, test first: at standstill in neutral, enlarge the range number, as ustwo proposed [Concept] ([ustwo](https://medium.com/@autoustwo/motorcycle-cluster-design-for-bikers-by-bikers-f892bdcebdec)).

### Warnings
- Tell-tales dark until their condition, one size, R60 colours [Regulation] ([UN R60](https://eur-lex.europa.eu/eli/reg/2014/60/oj/eng)).
- The message replaces "Systems OK" in the same slot (approved). Warnings large for 3 s then small; errors flash red, large for 10 s, then small until resolved, cycling every 3 s if several [Official] ([Ducati Manual](https://www.africanbikersworld.com/manuals/ducati/assets/files/Ducati_Panigale_V4_S_2025_Owners_Manual.pdf)).
- Plain language, at most 31 characters, no scrolling [Standard] ([JAMA](https://www.federalregister.gov/documents/2012/02/24/2012-4017/visual-manual-nhtsa-driver-distraction-guidelines-for-in-vehicle-electronic-devices); [Transport Canada](https://tc.canada.ca/en/road-transportation/stay-safe-when-driving/transport-canada-guidelines-limit-distraction-visual-displays-vehicles)).
- Red messages also get a second channel (flash and a sound in the simulator), because 1 in 6 visual-only warnings were missed [Study] ([CMC](https://www.cmc-info.net/uploads/1/2/1/4/121453783/white_paper_riderreactiontime-i.pdf)). Abrupt motion for critical, smooth for non-critical [Concept] ([ustwo](https://medium.com/@autoustwo/motorcycle-cluster-design-for-bikers-by-bikers-f892bdcebdec)).
- Coolant: quiet when normal, amber then red when high, a priority for Indian traffic [Forum] ([Team-BHP](https://www.team-bhp.com/news/living-pre-owned-ducati-panigale-959)); [Inferred].

### Day and night
- **Auto brightness always on**, as industry standard [Official] ([BMW manual](https://manuals.bmw-motorrad.com/manuals/BA-Extern/IN/BA-INTERNET-COM/PDF/S_0E61_RM_0522_01.pdf); [Kawasaki](https://content2.kawasaki.com/ContentStorage/KMC/PressReleases/663/21bb471e-0560-4031-95bc-c2edcb4fb8c1.pdf)).
- **Dark theme is the default and the night theme.** Night floor is 5:1 contrast; dim the white numerals, avoid large lit areas [Standard] ([iTeh](https://standards.iteh.ai/catalog/standards/iso/d07adfe7-f551-4557-bb09-7236d8491cf6/iso-15008-2017)).
- **Sun theme (positive polarity) is a candidate to test, not a default.** For it: 38.6% lower thresholds in lab tests [Study] ([Dobres](https://pmc.ncbi.nlm.nih.gov/articles/PMC5213401)), 55.2% sunlight complaints and 53.1% wanting auto themes [Survey], an Indian owner preferring positive displays [Forum] ([Team-BHP](https://www.team-bhp.com/forum/motorbikes/312802-best-looking-motorcycle-instrument-clusters-india.html)), and Ducati's own MY27 white Race GP screen [Official]. Against it: Ducati's black-ground identity, possible windscreen reflection [Standard, Unverified], and a field review that would remove light themes entirely [Case study] ([Ascanio](https://medium.com/@__ascanio__/hmi-case-study-evaluation-of-a-motorcycle-digital-dash-51d2fdbc2cdc)).
- **Switching rules:** change theme only after the light level has held for several seconds (placeholder: 5 s into sun, 10 s back), plus a manual lock (Auto, Dark, Sun) [Review] ([Mint, Himalayan 450](https://www.livemint.com/mint-lounge/ideas/review-new-royal-enfield-himalayan-450-111699632224419.html)); [Survey Direction 04](https://bike-dashboard-research.vercel.app/).
- In both themes the semantic colours keep their meaning; on a light ground they darken to hold 3:1 or more [Inferred].

### Check of the current build against this proposal [Inferred]
Measured from `src > cluster.css` (Figma frame 610 units wide, scaled to 1280 px, Inter cap ratio 0.727).

| Item | Current cap height | Floor or target | Action |
|---|---|---|---|
| Speed (bold) | about 110 px | Largest item, 120 px | Enlarge slightly |
| Gear (weight 300) | about 131 px | Below speed, 96 to 104 px, weight 600 or more | Reduce and make heavier; the light weight contradicts the bold-on-dark evidence |
| Mode and status line | about 19 to 22 px | 26 px minimum (status at the ISO minimum now) | Enlarge; keep emphasis low with grey and regular weight |
| Range number | about 25.5 px | 34 px recommended (now just under "acceptable") | Enlarge |
| Clock, air | about 25.5 px | 26 px | Hold or nudge up |
| km/h and units | about 17 px | 16 to 17 px incidental | OK |
| Fuel segments | about 17 x 34 px | 17 x 34 px or more | OK |

### Open questions and gaps
- Ducati's per-mode name colours, dash typeface and hex values are not public.
- The on-screen shift colour on the real bike (amber wake versus green interior) is unresolved.
- No motorcycle-specific legibility or glance standard exists; ISO 15008 and the 400 ms figure come from cars and a simulator.
- No study tests polarity, shift lights or speed-digit size on a motorcycle in real sun or with colour-deficient riders.
- The survey describes commuters, not superbike owners, and tests no layouts. A timed glance test on the simulator with 5 to 8 riders would put this project above almost every published concept found; only KISKA's KTM work reports eye tracking [Inferred]; [Case study] ([UX Design Awards 2026](https://ux-design-awards.com/winners/2026-2-ktm-vertical-8in-horizontal-8-8in-dashboards)).

## Conclusion

The evidence reframes the Road redesign from "add information" to "earn every pixel". Ducati's hardware already wins on sharpness; the gaps are a missing fuel gauge and range, a menu that riders find deep, and no tested answer for midday Indian sun. A Road screen that shows three heroes, holds every other word at or above the ISO floor, and spends colour only on state is both more Ducati ("everything has a function and nothing more is allowed") and closer to what 194 riders asked for than the current production screen.

The sharpest implication is that hierarchy, not decoration, carries the brand: speed largest, gear second and heavy, fuel always present, red kept for danger and the red zone, and the shift cue made of light and motion rather than hue. The two decisions that need proof rather than argument are the sun theme and the size ratio between speed and gear; both can be settled cheaply with a timed glance test in the simulator, which would also give the project something almost no published motorcycle concept has: measured evidence.
