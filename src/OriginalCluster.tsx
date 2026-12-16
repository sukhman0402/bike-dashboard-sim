import { FIGMA_DEFAULT, RPM_MAX, type ClusterState, type DashMessage, type Lamp, type LampId } from "./clusterState";
import { ModePanel, ParamPanel, ViewsPanel } from "./RoadCluster";
import "./cluster.css";
import "./original.css";

import abs from "./assets/cluster/abs.svg";
import warning from "./assets/cluster/warning.svg";
import warningRed from "./assets/cluster/warning-red.svg";
import wrench from "./assets/cluster/wrench.svg";
import arcTrack from "./assets/cluster/speed-arc-track.svg";
import arcFill from "./assets/cluster/speed-arc-fill.svg";
import arcRing from "./assets/cluster/speed-arc-ring.svg";
import fuelPump from "./assets/cluster/fuel-pump.svg";
import oilCan from "./assets/cluster/temperature.svg"; // the file is misnamed: it is the oil can
import coolant from "./assets/cluster/coolant.svg";
import location from "./assets/cluster/location.svg";
import scrollLeft from "./assets/cluster/scroll-left.svg";
import scrollRight from "./assets/cluster/scroll-right.svg";
import drl from "./assets/cluster/drl-a.png";
import arrows from "./assets/cluster/arrows.png";
import ducatiLogo from "./assets/cluster/ducati-logo.png";
import highBeam from "./assets/cluster/high-beam.svg";
import engine from "./assets/cluster/engine.svg";
import sideStand from "./assets/cluster/side-stand.svg";
import snowflake from "./assets/cluster/snowflake.svg";
import fuelPumpAmber from "./assets/cluster/fuel-pump-amber.svg";

// Sukhman's original Road Mode 01, exactly as designed, made live. Source: Figma file 7h8baVVBXfCwBsWUUHjD3N,
// node 1:52565 "Road Mode- 01" (slide 31, Interface 03). Native size 610 x 225.4 px. Every element sits at the
// position, size, font and colour of the Figma frame (the Stage 1 layout); only the values move.

// The page opens on the frame exactly as drawn (Sukhman: "start as drawn"). The engine is cold there, so the
// temperature bars are empty, as in the frame.
export const ORIGINAL_DRAWN: ClusterState = { ...FIGMA_DEFAULT, coolantC: 24 };

// RPM arc geometry, measured from the Figma path data: circle centre (96.0, 95.15) in the 190 x 144 SVG, the band
// starts at 236.5 deg (clockwise from 12 o'clock) and sweeps 247.0 deg. The red Figma band is revealed by a wedge
// from the arc centre, so its end stays radial.
const ARC_START_DEG = 236.5;
const ARC_SWEEP_DEG = 247;
const ARC_AT = "50.53% 66.08%";
const ARC_BOX = { left: 305.66, top: 7.49, width: 189.78, height: 143.7, transform: "translateX(-50%)" } as const;
// The band's first end is cut level, not along a radius, so its outer corner lies before 236.5 deg: the wedge opens
// 10.5 deg earlier (once the engine turns) so that corner is red, as in the frame.
const ARC_LEAD_DEG = 10.5;
function arcMask(rpm: number) {
  const f = Math.min(1, Math.max(0, rpm / RPM_MAX));
  const end = f > 0 ? ARC_LEAD_DEG + ARC_SWEEP_DEG * f : 0;
  const g = `conic-gradient(from ${ARC_START_DEG - ARC_LEAD_DEG}deg at ${ARC_AT}, #000 ${end}deg, transparent ${end + 0.3}deg)`;
  return { maskImage: g, WebkitMaskImage: g };
}

type Box = { left: number; top: number; width: number; height: number };
// Bottom row tell-tales at their Figma positions. mil and sidestand have no place in the frame, so they sit in the
// free space after the wrench, on the same line (inferred placement).
const LAMPS: { id: LampId; src: string; box: Box }[] = [
  { id: "fault", src: warning, box: { left: 87.49, top: 196.91, width: 24.02, height: 17.44 } },
  { id: "abs", src: abs, box: { left: 117.68, top: 196.91, width: 24.02, height: 17.44 } },
  { id: "service", src: wrench, box: { left: 149.17, top: 197.75, width: 23, height: 19 } },
  { id: "mil", src: engine, box: { left: 180, top: 197.2, width: 24, height: 18 } },
  { id: "sidestand", src: sideStand, box: { left: 210, top: 197.2, width: 22, height: 18 } },
  { id: "oil", src: oilCan, box: { left: 492.49, top: 203.33, width: 25.58, height: 11.37 } },
  { id: "coolant", src: coolant, box: { left: 526.73, top: 197.68, width: 67.45, height: 16.95 } },
];

const MESSAGE_ICON: Record<DashMessage["icon"], string> = { abs, warning, service: wrench, ice: snowflake, fuel: fuelPumpAmber };

// Coolant temperature bars: the five Figma segments fill left to right as the engine warms (inferred thresholds,
// in deg C). The fill reuses the fuel bars' red gradient from the same frame.
const TEMP_STEPS = [50, 65, 80, 95, 110];
const TEMP_X = [0.256734, 9.49892, 18.7392, 27.9833, 37.2255];

function lit(value: Lamp | undefined, blink: boolean, test: boolean) {
  if (test || value === "on") return 1;
  if (value === "flash") return blink ? 1 : 0;
  return 0;
}

export function OriginalCluster({ state }: { state: ClusterState }) {
  if (state.screen.kind === "off") return <div className="cluster orig" role="img" aria-label="Simulated instrument panel, ignition off" />;
  if (state.screen.kind === "splash") {
    return (
      <div className="cluster orig" role="img" aria-label="Simulated instrument panel starting">
        <img className="a" src={ducatiLogo} alt="" style={{ left: 305, top: 112.7, width: 190, transform: "translate(-50%, -50%)" }} />
      </div>
    );
  }

  const s = state.screen;
  const test = state.lampTest;
  const m = s.kind === "run" && !test ? state.message : null;
  const msgIcon = m && (m.icon === "warning" && m.severity === "red" ? warningRed : MESSAGE_ICON[m.icon]);
  const msgHidden = m?.flashing && !state.blink;
  const highOn = test || state.lamps.highbeam === "on";
  const drlOn = !highOn && state.lamps.drl === "on";
  const turnLit = (on: boolean) => (test || (on && state.blink) ? 1 : 0);
  const fuelSegs = Math.min(8, Math.max(0, Math.round((state.fuelL / 17) * 8)));
  const tempSegs = test ? 5 : TEMP_STEPS.filter((t) => state.coolantC >= t).length;

  return (
    <div className="cluster orig" role="img" aria-label={`Simulated ${state.mode} mode, ${state.speedKmh} kilometres per hour, gear ${state.gear}`}>
      {/* top row */}
      <p className="t o-air">Air {state.ambientTempC}C</p>
      {state.navActive && <img className="a" src={location} alt="" style={{ left: 495.55, top: 11.55, width: 10.5, height: 12.9 }} />}
      <p className="t o-clock">{state.clock}</p>

      {/* left: scroll arrows, then the message block (as drawn: icon over two lines), or an open menu */}
      <img className="a" src={scrollLeft} alt="" style={{ left: 9.07, top: 98.57, width: 11.34, height: 27.5 }} />
      {m && (
        <div style={{ opacity: msgHidden ? 0 : 1 }}>
          <img className="a" src={msgIcon!} alt="" style={{ left: 114.21, top: 68, height: 17.44, width: "auto", transform: "translateX(-50%)" }} />
          <p className="t o-msg1">{m.title}</p>
          {m.subtitle && <p className="t o-msg2">{m.subtitle}</p>}
        </div>
      )}
      {s.kind === "params" && <ParamPanel state={state} />}
      {s.kind === "modes" && <ModePanel state={state} />}
      {s.kind === "views" && <ViewsPanel state={state} view={s.view} />}

      {/* centre: RPM arc (the red band follows rpm), speed, unit, turn arrows, mode */}
      <img className="a" src={arcTrack} alt="" style={ARC_BOX} />
      <img className="a" src={arcFill} alt="" style={{ ...ARC_BOX, ...arcMask(state.rpm) }} />
      <img className="a" src={arcRing} alt="" style={ARC_BOX} />
      <p className="t o-speed">{state.speedKmh}</p>
      <p className="t o-unit">KM/HR</p>
      {/* the grey arrows are the frame's unlit indicators; the lit one blinks green over it */}
      <img className="a" src={arrows} alt="" style={{ left: 276.58, top: 141.8, width: 56.99, height: 17.43 }} />
      <div className="a turn" style={{ left: 276.58, top: 141.8, width: 28.5, height: 17.43, maskPosition: "0 0", WebkitMaskPosition: "0 0", opacity: turnLit(state.turn.left) }} />
      <div className="a turn" style={{ left: 305.08, top: 141.8, width: 28.5, height: 17.43, maskPosition: "-28.5px 0", WebkitMaskPosition: "-28.5px 0", opacity: turnLit(state.turn.right) }} />
      <p className="t o-rpm">RPM x 1000</p>
      <p className="t o-mode">{state.mode}</p>

      {/* right: gear (green in neutral, case study slide 19) and scroll arrows */}
      <p className={`t o-gear${state.gear === "N" || test ? " gear-n" : ""}`}>{test ? "N" : state.gear}</p>
      <p className="t o-gearlabel">GEAR</p>
      <img className="a" src={scrollRight} alt="" style={{ left: 589.28, top: 96.48, width: 11.34, height: 32.65 }} />

      {/* bottom row: tell-tales (lit only by their event, or the key-on check), fuel, oil and temperature */}
      <img className="a lamp" src={drl} alt="" style={{ left: 17, top: 197, width: 39.75, height: 19, opacity: drlOn ? 1 : 0 }} />
      <img className="a lamp" src={highBeam} alt="" style={{ left: 24.2, top: 197, width: 25.3, height: 19, opacity: highOn ? 1 : 0 }} />
      {LAMPS.map(({ id, src, box }) => (
        <img key={id} className="a lamp" src={src} alt="" style={{ ...box, opacity: lit(state.lamps[id], state.blink, test) }} />
      ))}
      <div className="o-fuel">
        <img src={fuelPump} alt="" style={{ width: 94, height: 17 }} />
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} className={i < fuelSegs ? "seg on" : "seg"} style={{ left: 23 + i * 9 }} />
        ))}
      </div>
      <svg className="a" viewBox="0 0 68 17" style={{ left: 526.73, top: 197.68, width: 67.45, height: 16.95, overflow: "visible" }} aria-hidden="true">
        <defs>
          <linearGradient id="o-temp-fill" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#630102" />
            <stop offset="1" stopColor="#C90203" />
          </linearGradient>
        </defs>
        {/* in the frame, but lost from the SVG export (measured from the reference render): a 1 px cap over each bar
            (red, grey, grey, grey, blue) and a 1 px line under all five */}
        {TEMP_X.map((x, i) => (
          <rect key={`cap${x}`} x={x} y={4.07} width={7.70202} height={1} fill={i === 0 ? "#C40000" : i === 4 ? "#007BFF" : "#3F3F3F"} />
        ))}
        <rect x={TEMP_X[0]} y={16.26} width={TEMP_X[4] + 7.70202 - TEMP_X[0]} height={1.12} fill="#3F3F3F" />
        {TEMP_X.map((x, i) => {
          const fill = i < tempSegs ? "url(#o-temp-fill)" : "#3F3F3F";
          return <rect key={x} x={x} y={5.90127} width={7.70202} height={8.72896} fill={fill} stroke={i < tempSegs ? "none" : "#3F3F3F"} strokeWidth={0.513468} />;
        })}
      </svg>
    </div>
  );
}
