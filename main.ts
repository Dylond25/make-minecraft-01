// Local build check: assemble an output dossier and copy the game + screenshots.
// Run with: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

// fileURLToPath keeps the path valid on Windows and in directories with spaces.
const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(root, process.env.MAKEFUN_OUTPUT_DIR ?? "out");
const gameDir = path.join(root, "game");
const shotsDir = path.join(root, "screenshots");

async function exists(p: string): Promise<boolean> {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const required = ["game/index.html", "game/game.js"];
  for (const rel of required) {
    if (!(await exists(path.join(root, rel)))) {
      throw new Error(`missing required file: ${rel}`);
    }
  }

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  await cp(gameDir, path.join(outDir, "game"), { recursive: true });

  const shots: string[] = [];
  if (await exists(shotsDir)) {
    await cp(shotsDir, path.join(outDir, "screenshots"), { recursive: true });
    for (const f of (await readdir(shotsDir)).sort()) {
      if (/\.(jpe?g|png)$/i.test(f)) shots.push(`screenshots/${f}`);
    }
  }

  const gameFiles = (await readdir(gameDir)).sort().map((f) => `game/${f}`);
  const gameSource = await readFile(path.join(gameDir, "game.js"), "utf8");

  const dossier = {
    title: "Dua Langit — Two Skies",
    tagline: "A gravity-flipping 2D voxel sandbox between two islands.",
    round: "R1 — minimal playable",
    generatedAt: new Date().toISOString(),
    run: "open game/index.html (or serve the folder) — no dependencies, no network",
    controls: {
      move: "A / D or Arrow keys",
      jump: "W / Arrow Up / Space",
      break: "Left click",
      place: "Right click",
      selectBlock: "1-9 or mouse wheel",
      restart: "R",
      pause: "Esc",
    },
    blocks: [
      "Sky Grass", "Clay Soil", "Cloud Stone", "Root Wood", "Flying Leaves",
      "Star Sand (falls like sand)", "Moon Crystal (3 hits)", "Fallen Star (goal)",
      "Bamboo Bridge (fast to place)",
    ],
    goal: "Collect 6 Fallen Stars before 5:00 runs out; gravity flips every 25s and on each pickup.",
    gravityWarning: "In the last 5 seconds before a flip the gravity chip pulses, so players can time their moves.",
    gameFiles,
    screenshots: shots,
    stats: { lines: gameSource.split("\n").length, bytes: Buffer.byteLength(gameSource) },
  };

  await writeFile(path.join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
  console.log(`built ${path.relative(root, outDir)}/dossier.json`);
  console.log(`copied ${gameFiles.length} game files, ${shots.length} screenshots`);
  if (shots.length === 0) {
    console.warn("warning: no screenshots found — the dossier will list none");
  }
}

main().catch((err) => {
  console.error("build check failed:", err.message);
  process.exit(1);
});
