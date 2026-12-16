import { useCallback, useEffect, useState } from "react";
import { useCluster } from "../useCluster";
import { KCluster, type Theme } from "./KCluster";

const NATIVE_W = 1280;
const NATIVE_H = 480;
const CHROME_H = 300; // vertical room kept for the simulation label, start steps, hint line and key groups

function useFitScale(maxScale: number) {
  const calc = () => Math.max(0.1, Math.min(maxScale, (window.innerWidth * 0.94) / NATIVE_W, (window.innerHeight - CHROME_H) / NATIVE_H));
  const [scale, setScale] = useState(calc);
  useEffect(() => {
    const on = () => setScale(calc());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return scale;
}

// Theme (Sukhman): light by day, black at night. Auto follows the time of day here (07:00 to 19:00 is day); on the
// bike it would follow the ambient light sensor. Default (the normal setting) is Auto; the rider can hold Day or Night. T cycles the three.
type ThemeMode = "auto" | "day" | "night";
const NEXT: Record<ThemeMode, ThemeMode> = { auto: "day", day: "night", night: "auto" };
const autoTheme = (d = new Date()): Theme => (d.getHours() >= 7 && d.getHours() < 19 ? "day" : "night");
function readMode(): ThemeMode {
  try {
    const m = localStorage.getItem("k-theme");
    return m === "day" || m === "night" ? m : "auto";
  } catch {
    return "auto";
  }
}
function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(readMode);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const choose = useCallback((next: ThemeMode) => {
    try {
      localStorage.setItem("k-theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
    setMode(next);
  }, []);
  const cycle = useCallback(() => setMode((m) => {
    const next = NEXT[m];
    try {
      localStorage.setItem("k-theme", next);
    } catch {
      // As above.
    }
    return next;
  }), []);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.code === "KeyT" && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        cycle();
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [cycle]);
  const theme: Theme = mode === "auto" ? autoTheme(now) : mode;
  const clock = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  return { mode, theme, choose, cycle, clock };
}

const KEY_GROUPS: { title: string; keys: { keys: string[]; action: string }[] }[] = [
  {
    title: "Ride",
    keys: [
      { keys: ["K"], action: "Ignition" },
      { keys: ["Enter"], action: "Start" },
      { keys: ["W"], action: "Throttle" },
      { keys: ["S"], action: "Brake" },
      { keys: ["Space"], action: "Clutch" },
      { keys: ["E", "Q"], action: "Shift up, down" },
      { keys: ["N"], action: "Neutral" },
      { keys: ["X"], action: "Kill switch" },
      { keys: ["V"], action: "Mute sound" },
    ],
  },
  {
    title: "Handlebar",
    keys: [
      { keys: [",", "."], action: "Indicators" },
      { keys: ["H"], action: "Hazard" },
      { keys: ["B"], action: "High beam" },
    ],
  },
  {
    title: "Dash",
    keys: [
      { keys: ["↑", "↓"], action: "Views, scroll" },
      { keys: ["→"], action: "Select" },
      { keys: ["←"], action: "Back" },
      { keys: ["M"], action: "Riding mode" },
      { keys: ["T"], action: "Screen: default, day, night" },
    ],
  },
  {
    title: "Demo",
    keys: [
      { keys: ["1"], action: "Ice" },
      { keys: ["2"], action: "Oil pressure" },
      { keys: ["3"], action: "ABS fault" },
      { keys: ["4"], action: "Low fuel" },
      { keys: ["5"], action: "Service" },
    ],
  },
];

export default function KApp() {
  const live = useCluster(false);
  const { mode, theme, choose, clock } = useTheme();
  const scale = useFitScale(1.25);
  return (
    <main className="stage">
      <header className="sim-label">
        <span className="sim-badge">Simulation</span>
        <span>Design K for the Panigale V4 S. All speeds, RPM, fuel, temperatures and warnings are scripted, not real vehicle data.</span>
      </header>
      <div className="k-frame" style={{ width: NATIVE_W * scale, height: NATIVE_H * scale }}>
        <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
          <KCluster state={live.state} theme={theme} clock={clock} />
        </div>
      </div>
      {live.steps && (
        <ol className="start-steps" aria-label="How to start riding">
          {live.steps.map((st, i) => {
            const current = !st.done && live.steps!.slice(0, i).every((x) => x.done);
            return (
              <li key={st.key} className={st.done ? "done" : current ? "now" : undefined}>
                <kbd>{st.key}</kbd>
                {st.label}
              </li>
            );
          })}
        </ol>
      )}
      <p className="sim-hint" role="status">{live.hint}</p>
      <div className="k-controls">
        <button type="button" className="mute" aria-pressed={live.muted} onClick={(e) => { live.toggleMute(); e.currentTarget.blur(); }}>
          {live.muted ? "Sound off" : "Sound on"} <kbd>V</kbd>
        </button>
        {/* Screen (Sukhman): Default is the normal setting, light by day and black at night; Day and Night hold one
            look. T cycles the same three. */}
        <div className="k-screen" role="group" aria-label="Screen">
          <span className="k-screen-label">Screen <kbd>T</kbd></span>
          {(["auto", "day", "night"] as const).map((m) => (
            <button key={m} type="button" className="mute" aria-pressed={mode === m} onClick={(e) => { choose(m); e.currentTarget.blur(); }}>
              {m === "auto" ? `Default (${theme})` : m === "day" ? "Day" : "Night"}
            </button>
          ))}
        </div>
      </div>
      <footer className="key-groups" aria-label="Keyboard controls">
        {KEY_GROUPS.map((g) => (
          <section className="key-group" key={g.title} aria-label={g.title}>
            <h2>{g.title}</h2>
            {g.keys.map(({ keys, action }) => (
              <span className="key-hint" key={action}>
                {keys.map((k) => (
                  <kbd key={k}>{k}</kbd>
                ))}
                {action}
              </span>
            ))}
          </section>
        ))}
      </footer>
    </main>
  );
}
