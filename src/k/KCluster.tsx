// Design K ("Column") for the Panigale V4 S TFT, drawn at the panel's native 1280 x 480 px.
// Source: design/sidequest/dash.html, direction K. Everything shown comes from ClusterState (the same bike logic as the
// frozen Road Mode 01 simulator). Size floors (ISO 15008 by analogy, Inter cap height 0.727 em): 28 px labels and
// units, 38 px secondary values, 48 px and up for primary values.
import { useRef, type ReactNode } from "react";
import { MODE_DEFAULTS, PARAMS, RIDING_MODES, type ClusterState, type DashMessage, type ParamId } from "../clusterState";
import { ICONS, type Icon } from "./icons";
import logo from "../assets/cluster/ducati-logo.png";

export type Theme = "day" | "night";

const W = 1280;
const H = 480;
const WAKE_MIN_RPM = 1500; // the column stays empty at idle (Sukhman: no rpm reading at rest)
const RESERVE_L = 4;
const TANK_L = 17; // MY25 tank [Official]
const FUEL_SEGS = 8;

// ---------- small drawing helpers ----------
type TextProps = { x: number; y: number; size?: number; weight?: string; c?: string; a?: "start" | "middle" | "end"; ls?: number; base?: "auto" | "central"; children: ReactNode };
function Tx({ x, y, size = 38, weight = "var(--wP)", c = "fg", a = "start", ls = 0, base = "auto", children }: TextProps) {
  return (
    <text x={x} y={y} fontSize={size} className={c} style={{ fontWeight: weight }} textAnchor={a} letterSpacing={ls} dominantBaseline={base}>
      {children}
    </text>
  );
}
// "LABEL value unit" on one baseline: label at the 28 px floor, value at 38 px.
function LV({ x, y, label, value, unit, a = "start", c = "fg" }: { x: number; y: number; label: string; value: ReactNode; unit?: string; a?: "start" | "middle" | "end"; c?: string }) {
  return (
    <text x={x} y={y} textAnchor={a}>
      {label && <tspan fontSize={28} className="fg2" style={{ fontWeight: "var(--wS)" }} letterSpacing={1}>{label}</tspan>}
      <tspan dx={label ? 10 : 0} fontSize={38} className={c} style={{ fontWeight: "var(--wP)" }}>{value}</tspan>
      {unit && <tspan dx={6} fontSize={28} className="fg2" style={{ fontWeight: "var(--wS)" }}>{unit}</tspan>}
    </text>
  );
}
function Glyph({ icon, x, y, h, c }: { icon: Icon; x: number; y: number; h: number; c: string }) {
  const w = (icon.w / icon.h) * h;
  return <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${icon.w} ${icon.h}`} style={{ color: `var(--${c})` }} dangerouslySetInnerHTML={{ __html: icon.inner }} />;
}

// ---------- rev column ----------
// Linear scale, 0 to 16,000 rpm (Sukhman: the zoomed scale made the column jump where it changed pace).
const COL = { x: 24, w: 104, top: 34, bot: 462 };
const RPM_FULL = 16000;
const colY = (v: number) => COL.bot - ((COL.bot - COL.top) * Math.min(Math.max(v, 0), RPM_FULL)) / RPM_FULL;
// Shift cue in three steps, each a whole-column colour so it reads in peripheral vision (Sukhman: the shift colour
// was not visible). Amber "get ready" from 1,500 rpm below the shift point [Placeholder], green at the shift point
// (Ducati's shift colour), red at the limiter. Amber switches off 300 rpm lower than it switches on, so it cannot
// flicker at the threshold.
const PRE_SHIFT_RPM = 1500;
const PRE_SHIFT_HYST = 300;
type Cue = "none" | "ready" | "shift" | "limiter";
function useCue(s: ClusterState): Cue {
  const ready = useRef(false);
  const canShift = s.shiftFrom < s.redFrom; // false while the engine is cold or in top gear
  const from = s.shiftFrom - PRE_SHIFT_RPM;
  ready.current = canShift && (s.rpm >= from || (ready.current && s.rpm >= from - PRE_SHIFT_HYST));
  if (s.shift === "limiter") return "limiter";
  if (s.shift === "shift") return "shift";
  return ready.current ? "ready" : "none";
}
const CUE_FILL: Record<Cue, string> = { none: "fg", ready: "amber", shift: "green", limiter: "red" };
function RevColumn({ s, cue }: { s: ClusterState; cue: Cue }) {
  const rpm = s.rpm < WAKE_MIN_RPM ? 0 : Math.min(s.rpm, RPM_FULL);
  const yR = colY(rpm);
  const canShift = s.shiftFrom < s.redFrom;
  const slats: ReactNode[] = [];
  for (let v = 1000; v < RPM_FULL; v += 1000) slats.push(<rect key={v} x={COL.x} y={colY(v) - 1.5} width={COL.w} height={3} className="bg" />);
  const ticks: ReactNode[] = [];
  for (let v = 0; v <= RPM_FULL; v += 2000) ticks.push(<Tx key={v} x={142} y={colY(v)} size={28} c="fg2" weight="var(--wS)" base="central">{v / 1000}</Tx>);
  return (
    <g aria-hidden="true">
      <rect x={COL.x} y={COL.top} width={COL.w} height={COL.bot - COL.top} rx={4} className="off" />
      {/* Where the cue starts: a faint amber band before the shift point, then the red zone from the limiter
          (lower while the engine is cold). */}
      {canShift && <rect x={COL.x} y={colY(s.shiftFrom)} width={COL.w} height={colY(s.shiftFrom - PRE_SHIFT_RPM) - colY(s.shiftFrom)} className="amberoff" />}
      <rect x={COL.x} y={COL.top} width={COL.w} height={colY(s.redFrom) - COL.top} className="redoff" />
      {rpm > 0 && <rect x={COL.x} y={yR} width={COL.w} height={COL.bot - yR} className={CUE_FILL[cue]} />}
      {slats}
      {/* The shift point itself: a green line across the column. */}
      {canShift && <rect x={COL.x - 6} y={colY(s.shiftFrom) - 3} width={COL.w + 12} height={6} rx={2} className="green" />}
      {ticks}
    </g>
  );
}

// ---------- tell-tales: lit only when active, all lit during the key-on lamp check ----------
// Fixed slots (each lamp always lights in the same place), centred on the screen around the indicator pair
// (Sukhman: indicators towards the centre). Lights on the left of the pair, faults on the right.
type Tell = { id: string; icon: Icon; c: string; on: boolean; cx: number };
function tellTales(s: ClusterState): Tell[] {
  const l = s.lamps;
  const lit = (x: unknown) => s.lampTest || !!x;
  return [
    { id: "highbeam", icon: ICONS.highBeam, c: "blue", on: lit(l.highbeam), cx: 330 },
    { id: "stand", icon: ICONS.stand, c: "amber", on: lit(l.sidestand), cx: 405 },
    { id: "fuel", icon: ICONS.fuel, c: "amber", on: lit(s.fuelL <= RESERVE_L), cx: 478 },
    { id: "oil", icon: ICONS.oil, c: "red", on: lit(l.oil), cx: 822 },
    { id: "fault", icon: ICONS.warning, c: "amber", on: lit(l.fault), cx: 912 },
    { id: "mil", icon: ICONS.engine, c: "amber", on: lit(l.mil), cx: 982 },
    { id: "abs", icon: ICONS.abs, c: "amber", on: lit(l.abs), cx: 1052 },
    { id: "service", icon: ICONS.wrench, c: "amber", on: lit(l.service), cx: 1120 },
  ].filter((t) => t.on);
}
const ARROW_W = 56;
function Arrow({ x, dir, on }: { x: number; dir: -1 | 1; on: boolean }) {
  // Indicator arrow; green and flashing while on (UN R60), absent while off.
  if (!on) return null;
  const tip = dir < 0 ? x : x + ARROW_W;
  const back = dir < 0 ? x + ARROW_W : x;
  return <path d={`M${tip} 52 L${tip - dir * 26} 26 V40 H${back} V64 H${tip - dir * 26} V78 Z`} className="green" />;
}
function TopStrip({ s }: { s: ClusterState }) {
  return (
    <g>
      <Arrow x={640 - 44 - ARROW_W} dir={-1} on={(s.turn.left || s.lampTest) && s.blink} />
      <Arrow x={640 + 44} dir={1} on={(s.turn.right || s.lampTest) && s.blink} />
      {tellTales(s).map((t) => {
        const w = (t.icon.w / t.icon.h) * 44;
        return <Glyph key={t.id} icon={t.icon} x={t.cx - w / 2} y={30} h={44} c={t.c} />;
      })}
    </g>
  );
}

// ---------- bottom line: status, or the active warning in its place ----------
const MSG_ICON: Record<DashMessage["icon"], Icon> = { abs: ICONS.abs, warning: ICONS.warning, service: ICONS.wrench, ice: ICONS.snowflake, fuel: ICONS.fuel };
function BottomLine({ s, clock }: { s: ClusterState; clock: string }) {
  const m = s.message;
  if (m) {
    // Warning line (Sukhman: the old filled bar was not clean and sharp). The status line gives way to: a square
    // lamp tile in the severity colour, the title in that colour, and the detail in plain text after a divider.
    // The rule above turns the same colour. A new red warning flashes its tile only, for its first 10 s.
    const sev = m.severity === "red" ? "red" : "amber";
    const solid = !m.flashing || s.blink;
    const title = m.title.toUpperCase();
    return (
      <g>
        <rect x={196} y={416} width={56} height={56} rx={3} className={solid ? sev : "bg"} style={solid ? undefined : { stroke: `var(--${sev})`, strokeWidth: 3 }} />
        <Glyph icon={MSG_ICON[m.icon]} x={224 - (MSG_ICON[m.icon].w / MSG_ICON[m.icon].h) * 18} y={426} h={36} c={solid ? "bg" : `${sev}T`} />
        <text x={276} y={458}>
          <tspan fontSize={38} className={`${sev}T`} style={{ fontWeight: "var(--wH)" }} letterSpacing={1.5}>{title}</tspan>
          {m.subtitle && <tspan dx={18} fontSize={38} className="rule-ink" style={{ fontWeight: 300 }}>|</tspan>}
          {m.subtitle && <tspan dx={18} fontSize={32} className="fg" style={{ fontWeight: "var(--wS)" }}>{m.subtitle}</tspan>}
        </text>
        <Tx x={1256} y={458} a="end">{clock}</Tx>
      </g>
    );
  }
  // Fuel as a digital meter (Sukhman): 8 segments for the 17 L tank, amber on reserve, then the range.
  const low = s.fuelL <= RESERVE_L;
  const lit = s.fuelL <= 0 ? 0 : Math.max(1, Math.round((s.fuelL / TANK_L) * FUEL_SEGS));
  const hot = s.coolantC >= 115;
  const segs: ReactNode[] = [];
  for (let i = 0; i < FUEL_SEGS; i++) {
    segs.push(<rect key={i} x={404 + i * 25} y={428} width={20} height={32} rx={3} className={i < lit ? (low ? "amber" : "fg") : "off"} />);
  }
  return (
    <g>
      <Tx x={204} y={458} ls={4}>{s.mode}</Tx>
      <Glyph icon={ICONS.pump} x={356} y={424} h={40} c={low ? "amberT" : "fg2"} />
      {segs}
      <LV x={614} y={458} label="" value={s.rangeKm} unit="km" c={low ? "amberT" : "fg"} />
      <Glyph icon={ICONS.coolant} x={764} y={422} h={42} c={hot ? "redT" : "fg2"} />
      <Tx x={812} y={458} c={hot ? "redT" : "fg"}>{`${s.coolantC}°`}</Tx>
      <Glyph icon={ICONS.air} x={914} y={422} h={42} c="fg2" />
      <Tx x={964} y={458}>{`${s.ambientTempC}°`}</Tx>
      <Tx x={1256} y={458} a="end">{clock}</Tx>
    </g>
  );
}

// ---------- menus (one press away): the panel takes the centre, speed and gear move to the right ----------
const PARAM_NAME: Record<ParamId, string> = { dtc: "Traction control", dsc: "Slide control", dwc: "Wheelie control", ebc: "Engine brake", abs: "ABS" };
const VIEWS = ["Trip", "Odometer", "Temperatures", "Rider aids", "Navigation"];
const hm = (sec: number) => `${Math.floor(sec / 3600)}:${String(Math.floor((sec % 3600) / 60)).padStart(2, "0")}`;
function viewRows(s: ClusterState, view: number): [string, string, string][] {
  const t = s.trip;
  switch (view) {
    case 0: return [["Distance", t.tripKm.toFixed(1), "km"], ["Average", String(Math.round(t.avgKmh)), "km/h"], ["Time", hm(t.tripS), "h"]];
    case 1: return [["Total", Math.floor(t.odoKm).toLocaleString("en-GB"), "km"], ["Average use", t.avgL100.toFixed(1), "L/100 km"]];
    case 2: return [["Air", String(s.ambientTempC), "°C"], ["Coolant", String(s.coolantC), "°C"]];
    case 3: return PARAMS.map((p) => [PARAM_NAME[p], String(s.levels[p]), ""]);
    default: return [["Route", "None", ""], ["Phone", "Not paired", ""]];
  }
}
const ROW0 = 196;
const ROW_H = 46;
function Row({ i, label, value, unit, sel, edit }: { i: number; label: string; value: string; unit?: string; sel?: boolean; edit?: boolean }) {
  const y = ROW0 + i * ROW_H;
  const ink = sel && !edit ? "bg" : "fg";
  return (
    <g>
      {sel && <rect x={196} y={y - 36} width={808} height={ROW_H - 4} rx={4} className={edit ? "bg" : "fg"} style={edit ? { stroke: "var(--fg)", strokeWidth: 4 } : undefined} />}
      <Tx x={212} y={y} size={28} c={sel && !edit ? "bg" : "fg2"} weight="var(--wS)" ls={1}>{label.toUpperCase()}</Tx>
      <text x={edit ? 940 : 988} y={y} textAnchor="end">
        <tspan fontSize={38} className={ink} style={{ fontWeight: "var(--wP)" }}>{value}</tspan>
        {unit && <tspan dx={6} fontSize={28} className={sel && !edit ? "bg" : "fg2"} style={{ fontWeight: "var(--wS)" }}>{unit}</tspan>}
      </text>
      {edit && <path d={`M966 ${y - 30} l14 14 h-28 z M966 ${y + 4} l14 -14 h-28 z`} className="fg" />}
    </g>
  );
}
function MenuPanel({ s }: { s: ClusterState }) {
  const sc = s.screen;
  let title = "";
  let rows: ReactNode[] = [];
  let dots: ReactNode = null;
  if (sc.kind === "params") {
    title = "Rider aids";
    rows = PARAMS.map((p, i) => <Row key={p} i={i} label={PARAM_NAME[p]} value={String(s.levels[p])} sel={sc.selected === i} edit={sc.selected === i && sc.editing} />);
  } else if (sc.kind === "modes") {
    title = "Riding mode";
    rows = RIDING_MODES.map((m, i) => <Row key={m} i={i} label={m + (m === s.mode ? "  (current)" : "")} value={MODE_DEFAULTS[m].power.toUpperCase()} sel={sc.selected === i} />);
  } else if (sc.kind === "views") {
    title = VIEWS[sc.view];
    rows = viewRows(s, sc.view).map(([l, v, u], i) => <Row key={l} i={i} label={l} value={v} unit={u} />);
    dots = VIEWS.map((n, i) => <circle key={n} cx={900 + i * 22} cy={120} r={7} className={i === sc.view ? "fg" : "off"} />);
  }
  return (
    <g>
      <Tx x={204} y={132} weight="var(--wH)" ls={3}>{title.toUpperCase()}</Tx>
      {dots}
      <rect x={196} y={146} width={808} height={3} style={{ fill: "var(--rule)" }} />
      {rows}
    </g>
  );
}

// ---------- the riding page ----------
function Gear({ s, cue, x, y, size }: { s: ClusterState; cue: Cue; x: number; y: number; size: number }) {
  const n = s.gear === "N";
  // At the shift point and the limiter the gear sits on a solid plate in the cue colour, next to the speed where the
  // eye already is. The up chevron on the green plate is a shape cue, so colour is never the only signal.
  const plate = cue === "shift" ? "green" : cue === "limiter" ? "red" : null;
  const pw = size * 0.82;
  const top = y - size * 1.04;
  return (
    <g>
      {plate && <rect x={x - pw / 2} y={top} width={pw} height={size * 1.1} rx={size * 0.08} className={plate} />}
      {cue === "shift" && <path d={`M${x} ${top + size * 0.05} l${size * 0.1} ${size * 0.1} h${-size * 0.2} z`} className="bg" />}
      <Tx x={x} y={y} size={size} weight="var(--wH)" a="middle" c={plate ? "bg" : n ? "greenT" : "fg"}>{s.gear}</Tx>
    </g>
  );
}

export function KCluster({ state: s, theme, clock }: { state: ClusterState; theme: Theme; clock: string }) {
  const cue = useCue(s);
  const sc = s.screen.kind;
  const label = sc === "off" ? "Simulated instrument panel, ignition off" : `Simulated instrument panel: ${s.speedKmh} km/h, gear ${s.gear}, ${Math.round(s.rpm)} rpm`;
  if (sc === "off") {
    return <svg className="k-dash off-screen" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}><rect width={W} height={H} fill="#000" /></svg>;
  }
  if (sc === "splash") {
    // Boot screen on black in both themes, as a display wakes.
    return (
      <svg className="k-dash night" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Simulated instrument panel, starting">
        <rect width={W} height={H} className="bg" />
        <image href={logo} x={W / 2 - 302} y={150} width={604} height={133} />
        <Tx x={W / 2} y={360} a="middle" ls={8} c="fg2" weight="var(--wS)">PANIGALE V4 S</Tx>
      </svg>
    );
  }
  const menu = sc === "params" || sc === "modes" || sc === "views";
  return (
    <svg className={`k-dash ${theme}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <rect width={W} height={H} className="bg" />
      <RevColumn s={s} cue={cue} />
      <TopStrip s={s} />
      {menu ? (
        <g>
          <MenuPanel s={s} />
          <Tx x={1150} y={204} size={110} a="middle" ls={-2}>{s.speedKmh}</Tx>
          <Tx x={1150} y={240} size={28} c="fg2" weight="var(--wS)" a="middle">km/h</Tx>
          <Gear s={s} cue={cue} x={1150} y={390} size={150} />
        </g>
      ) : (
        <g>
          <Tx x={640} y={330} size={290} weight="var(--wH)" a="middle" ls={-4}>{s.speedKmh}</Tx>
          <Tx x={640} y={380} size={30} c="fg2" weight="var(--wS)" a="middle">km/h</Tx>
          <Gear s={s} cue={cue} x={1156} y={300} size={220} />
        </g>
      )}
      <rect x={196} y={404} width={1060} height={3} style={{ fill: s.message ? `var(--${s.message.severity === "red" ? "red" : "amber"})` : "var(--rule)" }} />
      <BottomLine s={s} clock={clock} />
    </svg>
  );
}
