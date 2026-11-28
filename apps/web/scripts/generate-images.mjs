// Generates the DrumR v2 website imagery (Rolex green, Apple-pure) with the OpenAI Images API.
// Run from apps/web:   node scripts/generate-images.mjs            (skips images that already exist)
//                      node scripts/generate-images.mjs --force    (regenerate all)
//                      node scripts/generate-images.mjs --only hero-orbit,stage-psf
// Key: OPENAI_API_KEY env var, else read from the AVEE backend .env on the Desktop.
// Output: public/v2/<name>.webp (+ the original PNG in public/v2/_src/).
import sharp from "sharp";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const desktop = resolve(here, "../../../..");
const MODEL = process.env.IMAGE_MODEL || "gpt-image-2.6-sunburst";
const QUALITY = process.env.IMAGE_QUALITY || "high";

function readKey() {
  if (process.env.OPENAI_API_KEY) return process.env.OPENAI_API_KEY.trim();
  for (const f of ["AVEEV2/backend/.env", "avee/backend/.env"]) {
    const p = resolve(desktop, f);
    if (!existsSync(p)) continue;
    const m = readFileSync(p, "utf8").match(/^\s*OPENAI_API_KEY\s*=\s*["']?([^"'\r\n]+)/m);
    if (m) { console.log(`Using OPENAI_API_KEY from ${f}`); return m[1].trim(); }
  }
  throw new Error("No OPENAI_API_KEY found (env var or AVEE backend .env).");
}

// Shared art direction — see the DrumR design system (v2).
const STYLE_NIGHT = "Premium Apple-keynote style product visual. Deep green-black background (#04140d). Light rendered in Rolex green (#006039) and luminous emerald highlights (#5fd39a, #7ee0a8) only. Extremely clean, minimal, one subject, centred, lots of negative space, soft studio depth of field, crisp detail, photorealistic 3D render. No text, no letters, no logos, no people, no robots, no brains, no circuit boards. No orange, no purple, no blue.";
const STYLE_LIGHT = "Premium Apple-website style product visual. Pure white to very light gray (#f5f5f7) seamless studio background. Objects in Rolex green (#006039) glass, satin metal and frosted translucent green, with soft natural shadows. Extremely clean, minimal, one subject, centred, generous negative space, photorealistic 3D render. No text, no letters, no logos, no people, no robots. No orange, no purple, no blue.";

const IMAGES = [
  { name: "hero-orbit", size: "1536x1024", style: STYLE_NIGHT, use: "Hero (Night), full width under the headline",
    prompt: "An elegant orbit: three thin concentric rings of light floating in darkness, the inner ring an open three-quarter arc glowing emerald, a small bright core sphere at the centre, a few tiny particles travelling along the rings. Seen at a slight 3/4 angle." },
  { name: "stage-idea", size: "1536x1024", style: STYLE_NIGHT, use: "Stage tile 01 Idea — palest, faintest",
    prompt: "A single faint drop of light touching a still dark surface, creating soft, pale green concentric ripples. Delicate, quiet, the beginning of something." },
  { name: "stage-psf", size: "1536x1024", style: STYLE_NIGHT, use: "Stage tile 02 PSF — replaces the violet image",
    prompt: "A few translucent green glass spheres of different sizes aligned along a gently curving thread of green light, some spheres connected, as if hypotheses being tested. Mid-intensity green." },
  { name: "stage-pmf", size: "1536x1024", style: STYLE_NIGHT, use: "Stage tile 03 PMF — strongest, most vivid",
    prompt: "A dense, perfectly ordered network of glowing emerald nodes and fine connecting lines forming a strong, stable lattice that recedes into depth. Vivid, confident, proven." },
  { name: "fleet-constellation", size: "1536x1024", style: STYLE_NIGHT, use: "03 The fleet backdrop (Night)",
    prompt: "Twelve small glowing green orbs arranged in four orbital groups (2, 4, 4 and 2 orbs) around four faint ring paths, all coordinated around one subtle central point. Calm, organised, like a planetary system." },
  { name: "method-loop", size: "1536x1024", style: STYLE_LIGHT, use: "02 The method (Light) — Design Thinking, Lean, Agile fused into one loop",
    prompt: "Three interlocking rings made of frosted translucent green glass, overlapping like a Venn diagram, the overlapping areas a deeper Rolex green. Floating just above the surface with a soft shadow." },
  { name: "governance-gate", size: "1536x1024", style: STYLE_LIGHT, use: "Feature tile — Governance gates",
    prompt: "A minimal precise gate: a single arch made of polished Rolex green metal standing on a white surface, a thin beam of light passing through it. Architectural, calm, exact." },
  { name: "idea-scoring", size: "1024x1024", style: STYLE_LIGHT, use: "Feature tile — Idea scoring (0–10)",
    prompt: "A beautifully machined circular dial with fine tick marks around its edge, made of white ceramic with a Rolex green satin bezel and a single thin green needle pointing high. Watch-like precision, no numbers." },
  { name: "market-intelligence", size: "1024x1024", style: STYLE_LIGHT, use: "Feature tile — Market intelligence",
    prompt: "A sphere made of hundreds of tiny frosted green glass dots arranged in latitude lines, like a minimal globe of data points, a few dots brighter emerald. Floating with a soft shadow." },
  { name: "ceo-report", size: "1536x1024", style: STYLE_LIGHT, use: "Feature tile — CEO progress reports",
    prompt: "A thin sheet of frosted glass standing upright, with three short horizontal bars of increasing length etched in Rolex green and a small green check-mark shape, suggesting a progress report. Abstract, no readable text." },
  { name: "kits-open-source", size: "1536x1024", style: STYLE_LIGHT, use: "05 Open source — the three kits",
    prompt: "Three rounded cubes stacked in a gentle staircase from left to right: the first pale frosted green, the second mid green glass, the third solid Rolex green satin. Clean and tactile, like premium hardware." },
  { name: "og-share", size: "1536x1024", style: STYLE_NIGHT, use: "Social share / Open Graph background (add the logo and headline in code)",
    prompt: "A wide, simple composition: one large open emerald orbit arc on the right third, a faint second ring behind it, the left two thirds empty dark green-black space reserved for a headline." },
];

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyArg = args.find((a) => a.startsWith("--only"));
const only = onlyArg ? (onlyArg.split("=")[1] || args[args.indexOf(onlyArg) + 1] || "").split(",") : null;

const outDir = resolve(here, "../public/v2");
const srcDir = resolve(outDir, "_src");
mkdirSync(srcDir, { recursive: true });

const key = readKey();
const manifest = [];

for (const img of IMAGES) {
  if (only && !only.includes(img.name)) continue;
  const out = resolve(outDir, `${img.name}.webp`);
  manifest.push({ file: `v2/${img.name}.webp`, size: img.size, use: img.use });
  if (existsSync(out) && !force) { console.log(`skip  ${img.name} (exists)`); continue; }
  process.stdout.write(`gen   ${img.name} … `);
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, prompt: `${img.prompt}\n\n${img.style}`, size: img.size, quality: QUALITY, n: 1 }),
  });
  const json = await res.json();
  if (!res.ok) { console.log(`FAILED (${res.status}) ${json?.error?.message || ""}`); continue; }
  const buf = Buffer.from(json.data[0].b64_json, "base64");
  writeFileSync(resolve(srcDir, `${img.name}.png`), buf);
  await sharp(buf).webp({ quality: 82 }).toFile(out);
  console.log("ok");
}

writeFileSync(resolve(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`\nDone. Images in public/v2/ — see public/v2/manifest.json for where each one goes.`);
