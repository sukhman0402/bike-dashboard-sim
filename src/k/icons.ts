// Tell-tale and message icons, taken from the Figma exports in src/assets/cluster. Their colours are baked in for
// a black screen, so the colour is swapped for currentColor here and set by the theme instead.
import abs from "../assets/cluster/abs.svg?raw";
import oil from "../assets/cluster/oil-can-red.svg?raw";
import warning from "../assets/cluster/warning.svg?raw";
import wrench from "../assets/cluster/wrench.svg?raw";
import stand from "../assets/cluster/side-stand.svg?raw";
import fuel from "../assets/cluster/fuel-pump-amber.svg?raw";
import highBeam from "../assets/cluster/high-beam.svg?raw";
import snowflake from "../assets/cluster/snowflake.svg?raw";
import engine from "../assets/cluster/engine.svg?raw";

export type Icon = { w: number; h: number; inner: string };

function tint(raw: string): Icon {
  const [, , w, h] = /viewBox="([^"]+)"/.exec(raw)![1].split(/\s+/).map(Number);
  // Presentation attributes on the root <svg> (stroke, stroke-width) move to a wrapping group so they survive.
  const rootAttrs = /<svg([^>]*)>/.exec(raw)![1].replace(/\s(width|height|viewBox|xmlns)="[^"]*"/g, "");
  const body = raw.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const inner = `<g${rootAttrs}>${body}</g>`.replace(/#(FFBF00|FF2A1F|2E8BFF|FF6A00)|"white"/gi, (m) => (m === '"white"' ? '"currentColor"' : "currentColor"));
  return { w, h, inner };
}

// Drawn for K (Sukhman: icons instead of the words WATER, AIR and FUEL). Line icons, 2.2 px stroke at 24 px.
// Coolant follows the ISO 2575 shape (thermometer in waves); the air icon (thermometer with air flow) is a
// [Placeholder] design, there is no single standard symbol for ambient temperature.
const coolant = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v10.5"/><circle cx="12" cy="15.6" r="2.8" fill="currentColor"/><path d="M14.8 5h3M14.8 8.2h3M14.8 11.4h2.2"/><path d="M2.5 21.5c1.6 0 1.6-1.4 3.2-1.4s1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3 1.4"/></svg>`;
const air = `<svg viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 3v11"/><circle cx="19" cy="17.2" r="3" fill="currentColor"/><path d="M21.8 5.2h2.4M21.8 8.4h2.4"/><path d="M2 8.5h8.2a2.3 2.3 0 1 0-2.3-2.3"/><path d="M2 13h11a2.3 2.3 0 1 1-2.3 2.3"/><path d="M2 17.5h5.5"/></svg>`;
const pump = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3" width="10" height="18" rx="1.6"/><rect x="6" y="5.6" width="5" height="4.6" rx="0.6" fill="currentColor" stroke="none"/><path d="M1.8 21h13.4"/><path d="M13.5 9.5h2.3a1.5 1.5 0 0 1 1.5 1.5v5.5a1.6 1.6 0 0 0 3.2 0V8.4l-2.8-2.9"/></svg>`;

export const ICONS = {
  coolant: tint(coolant), air: tint(air), pump: tint(pump),
  abs: tint(abs), oil: tint(oil), warning: tint(warning), wrench: tint(wrench), stand: tint(stand),
  fuel: tint(fuel), highBeam: tint(highBeam), snowflake: tint(snowflake), engine: tint(engine),
};
