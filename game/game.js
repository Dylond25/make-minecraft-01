// Original block set for Dua Langit. All art is painted procedurally.

const BLOCK_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

/** deterministic little rng so every tile texture is stable */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function fill(g, S, color) {
  g.fillStyle = color;
  g.fillRect(0, 0, S, S);
}

function speck(g, S, rand, count, colors, min, max) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = colors[(rand() * colors.length) | 0];
    const size = min + rand() * (max - min);
    g.fillRect(rand() * S, rand() * S, Math.ceil(size), Math.ceil(size));
  }
}

function border(g, S) {
  g.strokeStyle = "rgba(0,0,0,0.22)";
  g.lineWidth = 1;
  g.strokeRect(0.5, 0.5, S - 1, S - 1);
}

const BLOCKS = {
  1: {
    id: 1, name: "Sky Grass", solid: true, hardness: 0.3, cooldown: 0.12,
    swatch: "#63b04a",
    paint(g, S) {
      const r = rng(11);
      fill(g, S, "#7d5738");
      speck(g, S, r, 26, ["#6a472d", "#8b6340"], 2, 5);
      const band = Math.round(S * 0.3);
      g.fillStyle = "#4f9440"; g.fillRect(0, 0, S, band);
      g.fillStyle = "#63b04a";
      for (let i = 0; i < 7; i++) {
        const w = 2 + r() * 5;
        g.fillRect(i * (S / 7), 0, w, band * (0.55 + r() * 0.45));
      }
      g.fillStyle = "#7cc95c";
      for (let i = 0; i < 6; i++) {
        const x = r() * S;
        g.fillRect(x, band - 2, 2, 4 + r() * 4);
      }
      border(g, S);
    },
  },
  2: {
    id: 2, name: "Clay Soil", solid: true, hardness: 0.4, cooldown: 0.14,
    swatch: "#9a5f3c",
    paint(g, S) {
      const r = rng(23);
      fill(g, S, "#9a5f3c");
      speck(g, S, r, 34, ["#8a5133", "#ad6f48", "#7a462c"], 2, 6);
      g.fillStyle = "rgba(255,255,255,0.06)";
      for (let i = 0; i < 5; i++) g.fillRect(r() * S, r() * S, 3, 2);
      border(g, S);
    },
  },
  3: {
    id: 3, name: "Cloud Stone", solid: true, hardness: 0.55, cooldown: 0.16,
    swatch: "#8fb6c9",
    paint(g, S) {
      const r = rng(37);
      fill(g, S, "#8fb6c9");
      speck(g, S, r, 20, ["#a9cadb", "#7ba0b4"], 3, 7);
      g.fillStyle = "rgba(255,255,255,0.5)";
      for (let i = 0; i < 4; i++) {
        const x = r() * S, y = r() * S;
        g.fillRect(x, y, 4, 2);
      }
      border(g, S);
    },
  },
  4: {
    id: 4, name: "Root Wood", solid: true, hardness: 0.35, cooldown: 0.14,
    swatch: "#4a3526",
    paint(g, S) {
      const r = rng(51);
      fill(g, S, "#4a3526");
      g.fillStyle = "#5c4230";
      for (let i = 0; i < 4; i++) g.fillRect((i * S) / 4 + 2, 0, 3, S);
      g.fillStyle = "#3b2a1e";
      for (let i = 0; i < 6; i++) g.fillRect(r() * S, r() * S, 2, 6 + r() * 10);
      g.fillStyle = "#6b4c33";
      g.beginPath();
      g.arc(S * 0.5, S * 0.55, S * 0.11, 0, Math.PI * 2);
      g.fill();
      border(g, S);
    },
  },
  5: {
    id: 5, name: "Flying Leaves", solid: true, hardness: 0.2, cooldown: 0.1,
    swatch: "#3f7f38",
    paint(g, S) {
      const r = rng(67);
      fill(g, S, "#2f6b2c");
      for (let i = 0; i < 14; i++) {
        g.fillStyle = i % 3 === 0 ? "#54a046" : i % 3 === 1 ? "#3f7f38" : "#63b551";
        const x = r() * S, y = r() * S, w = S * (0.16 + r() * 0.2);
        g.beginPath();
        g.ellipse(x, y, w, w * 0.62, r() * 3.14, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = "rgba(255,255,255,0.13)";
      for (let i = 0; i < 4; i++) g.fillRect(r() * S, r() * S, 3, 2);
      border(g, S);
    },
  },
  6: {
    id: 6, name: "Star Sand", solid: true, hardness: 0.18, cooldown: 0.1,
    swatch: "#e0c07a", sand: true,
    paint(g, S) {
      const r = rng(83);
      fill(g, S, "#e0c07a");
      speck(g, S, r, 60, ["#f0d795", "#c9a45f", "#d8b76b"], 1, 3);
      g.fillStyle = "#fff3c0";
      for (let i = 0; i < 5; i++) g.fillRect(r() * S, r() * S, 2, 2);
      g.fillStyle = "rgba(120,86,30,0.25)";
      g.fillRect(0, S - 3, S, 1);
      border(g, S);
    },
  },
  7: {
    id: 7, name: "Moon Crystal", solid: true, hardness: 1, cooldown: 0.2,
    swatch: "#463a75", crystal: true,
    paint(g, S) {
      const r = rng(97);
      fill(g, S, "#463a75");
      g.fillStyle = "#5b4c93";
      g.beginPath();
      g.moveTo(S * 0.15, S * 0.9); g.lineTo(S * 0.35, S * 0.1);
      g.lineTo(S * 0.55, S * 0.1); g.lineTo(S * 0.4, S * 0.9);
      g.closePath(); g.fill();
      g.fillStyle = "#372c5e";
      g.beginPath();
      g.moveTo(S * 0.6, S * 0.95); g.lineTo(S * 0.72, S * 0.15);
      g.lineTo(S * 0.9, S * 0.3); g.lineTo(S * 0.82, S * 0.95);
      g.closePath(); g.fill();
      g.fillStyle = "#9d8fd6";
      g.fillRect(S * 0.36, S * 0.18, 3, S * 0.35);
      g.fillStyle = "rgba(255,255,255,0.35)";
      for (let i = 0; i < 4; i++) g.fillRect(r() * S * 0.8, r() * S, 2, 2);
      border(g, S);
    },
  },
  8: {
    id: 8, name: "Fallen Star", solid: false, hardness: 0, cooldown: 99,
    swatch: "#ffd76e", star: true,
    paint(g, S) {
      const cx = S / 2, cy = S / 2, R = S * 0.42, r = S * 0.18;
      const grad = g.createRadialGradient(cx, cy, 1, cx, cy, R * 1.5);
      grad.addColorStop(0, "rgba(255, 226, 130, 0.85)");
      grad.addColorStop(1, "rgba(255, 214, 90, 0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, S, S);
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? R : r;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
        i === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.closePath();
      g.fillStyle = "#ffd76e";
      g.fill();
      g.strokeStyle = "#fff6c8";
      g.lineWidth = Math.max(1, S * 0.045);
      g.stroke();
    },
  },
  9: {
    id: 9, name: "Bamboo Bridge", solid: true, hardness: 0.25, cooldown: 0.04,
    swatch: "#c9b06a",
    paint(g, S) {
      const r = rng(113);
      fill(g, S, "#c9b06a");
      for (let i = 0; i < 4; i++) {
        const y = (i * S) / 4;
        g.fillStyle = i % 2 ? "#bfa35c" : "#d4bc75";
        g.fillRect(0, y + 1, S, S / 4 - 2);
        g.fillStyle = "rgba(90,70,30,0.35)";
        g.fillRect(0, y + S / 4 - 1, S, 1);
      }
      g.fillStyle = "#8f7a44";
      g.fillRect(0, S * 0.5 - 1, S, 1);
      for (let i = 0; i < 3; i++) {
        const x = (i * S) / 3 + 3;
        g.fillStyle = "rgba(226, 206, 140, 0.9)";
        g.fillRect(x, 0, Math.max(1, S * 0.05), S);
        g.fillStyle = "rgba(70,55,20,0.3)";
        g.fillRect(x + 2, 0, 1, S);
      }
      g.fillStyle = "rgba(255,255,255,0.12)";
      for (let i = 0; i < 4; i++) g.fillRect(r() * S, r() * S, 2, 1);
      border(g, S);
    },
  },
};

const SOLID = {};
for (const id of BLOCK_IDS) SOLID[id] = BLOCKS[id].solid;

function isSolid(id) {
  return !!SOLID[id];
}

function blockLabel(id) {
  return BLOCKS[id] ? BLOCKS[id].name : "—";
}

/** Paint every block once into its own small canvas. */
function buildTextures(size) {
  const textures = [];
  for (const id of BLOCK_IDS) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    BLOCKS[id].paint(g, size);
    textures[id] = c;
  }
  return textures;
}

// World generation for the two floating islands: a lower earth island and an
// upside-down sky island hanging above it.


const W = 80;
const H = 72;
const TILE = 32;

const ID = {
  AIR: 0,
  SKY_GRASS: 1,
  CLAY: 2,
  CLOUD: 3,
  ROOT: 4,
  LEAF: 5,
  SAND: 6,
  CRYSTAL: 7,
  STAR: 8,
  BAMBOO: 9,
};

const idx = (x, y) => y * W + x;
const inBounds = (x, y) => x >= 0 && y >= 0 && x < W && y < H;

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getBlock(world, x, y) {
  if (!inBounds(x, y)) return ID.AIR;
  return world.grid[idx(x, y)];
}

function setBlock(world, x, y, id) {
  if (!inBounds(x, y)) return;
  world.grid[idx(x, y)] = id;
}

function solidAt(world, x, y) {
  const id = getBlock(world, x, y);
  return id !== ID.AIR && BLOCKS[id].solid;
}

function createWorld(seed = (Date.now() % 100000)) {
  const rand = mulberry32(seed);
  const world = {
    W,
    H,
    seed,
    grid: new Uint8Array(W * H),
    earthTop: new Int16Array(W),
    skyBottom: new Int16Array(W),
    stars: [],
    spawn: { x: 18.5, y: 40 },
  };
  generate(world, rand);
  return world;
}

const X0 = 5;
const X1 = 74;

function carve(world, cx, cy, radius) {
  const r2 = radius * radius;
  for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y++) {
    for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x++) {
      const dx = x + 0.5 - (cx + 0.5);
      const dy = y + 0.5 - (cy + 0.5);
      if (dx * dx + dy * dy <= r2) setBlock(world, x, y, ID.AIR);
    }
  }
}

function fillColumn(world, x, from, to, topId, midId, deepId) {
  for (let y = from; y !== to; y += from < to ? 1 : -1) {
    const depth = Math.abs(y - from);
    setBlock(world, x, y, depth === 0 ? topId : depth < 3 ? midId : deepId);
  }
}

function generate(world, rand) {
  world.grid.fill(ID.AIR);
  world.stars.length = 0;

  // --- the two island silhouettes -------------------------------------
  for (let x = X0; x <= X1; x++) {
    world.earthTop[x] = Math.round(51 + 2.2 * Math.sin(x * 0.21 + 1.7) + 1.4 * Math.cos(x * 0.47 + 0.4));
    world.skyBottom[x] = Math.round(23 - 2.0 * Math.sin(x * 0.19 + 3.1) - 1.2 * Math.cos(x * 0.41));
  }

  // --- lower earth island ---------------------------------------------
  for (let x = X0; x <= X1; x++) {
    const top = world.earthTop[x];
    const depth = 13 + Math.floor(rand() * 4);
    for (let d = 0; d < depth; d++) {
      const y = top + d;
      if (y >= H) break;
      setBlock(world, x, y, d === 0 ? ID.SKY_GRASS : d < 2 ? ID.CLAY : ID.CLOUD);
    }
  }

  // --- upper upside-down island ---------------------------------------
  for (let x = X0; x <= X1; x++) {
    const bottom = world.skyBottom[x];
    const depth = 12 + Math.floor(rand() * 4);
    for (let d = 0; d < depth; d++) {
      const y = bottom - d;
      if (y < 0) break;
      setBlock(world, x, y, d === 0 ? ID.SKY_GRASS : d < 2 ? ID.CLAY : ID.CLOUD);
    }
  }

  // --- caves: a walkable tunnel per island with chambers ----------------
  const earthCave = new Int16Array(W);
  const skyCave = new Int16Array(W);
  for (let x = X0; x <= X1; x++) {
    earthCave[x] = world.earthTop[x] + 7 + Math.round(1.6 * Math.sin(x * 0.13 + 2.0));
    skyCave[x] = world.skyBottom[x] - 7 - Math.round(1.4 * Math.sin(x * 0.15 + 0.7));
  }

  for (let x = X0 + 1; x < X1; x++) {
    carve(world, x, earthCave[x], 1.7);
    carve(world, x, skyCave[x], 1.7);
  }

  // cave mouths on both cliff faces
  for (let x = X0; x < X0 + 4; x++) {
    for (let y = earthCave[x] - 1; y <= earthCave[x] + 1; y++) setBlock(world, x, y, ID.AIR);
    for (let y = skyCave[x] - 1; y <= skyCave[x] + 1; y++) setBlock(world, x, y, ID.AIR);
  }
  for (let x = X1 - 3; x <= X1; x++) {
    for (let y = earthCave[x] - 1; y <= earthCave[x] + 1; y++) setBlock(world, x, y, ID.AIR);
    for (let y = skyCave[x] - 1; y <= skyCave[x] + 1; y++) setBlock(world, x, y, ID.AIR);
  }

  // shafts from the sky island underside into its tunnel
  for (const sx of [X0 + 12, 40, X1 - 12]) {
    for (let y = skyCave[sx]; y <= world.skyBottom[sx]; y++) {
      setBlock(world, sx, y, ID.AIR);
      setBlock(world, sx + 1, y, ID.AIR);
    }
  }

  // --- moon crystals lining the caves ---------------------------------
  for (let x = X0 + 3; x < X1 - 2; x++) {
    if ((x + world.seed) % 7 === 0) {
      const ey = earthCave[x] - 2;
      if (getBlock(world, x, ey) !== ID.AIR) setBlock(world, x, ey, ID.CRYSTAL);
    }
    if ((x + world.seed) % 9 === 0) {
      const sy = skyCave[x] + 2;
      if (getBlock(world, x, sy) !== ID.AIR) setBlock(world, x, sy, ID.CRYSTAL);
    }
  }

  // --- fallen stars: three buried low, three hanging high ---------------
  const lowX = [X0 + 16, 40, X1 - 16];
  const highX = [X0 + 16, 37, X1 - 16];
  for (const sx of lowX) {
    const x = sx + Math.round((rand() - 0.5) * 4);
    carve(world, x, earthCave[x], 2.8);
    const y = earthCave[x];
    setBlock(world, x, y, ID.STAR);
    world.stars.push({ x, y, taken: false });
  }
  for (const sx of highX) {
    const x = sx + Math.round((rand() - 0.5) * 4);
    carve(world, x, skyCave[x], 2.8);
    const y = skyCave[x];
    setBlock(world, x, y, ID.STAR);
    world.stars.push({ x, y, taken: false });
  }

  // --- trees: upright below, hanging from the ceiling above -------------
  for (const tx of [X0 + 6, X0 + 27, 60, X1 - 6]) {
    const top = world.earthTop[tx];
    for (let i = 1; i <= 3; i++) setBlock(world, tx, top - i, ID.ROOT);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if (dx === 0 && dy === 0) continue;
        if (getBlock(world, tx + dx, top - 4 + dy) === ID.AIR) {
          setBlock(world, tx + dx, top - 4 + dy, ID.LEAF);
        }
      }
    }

    const bottom = world.skyBottom[tx];
    for (let i = 1; i <= 3; i++) setBlock(world, tx, bottom + i, ID.ROOT);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        if (dx === 0 && dy === 0) continue;
        if (getBlock(world, tx + dx, bottom + 4 + dy) === ID.AIR) {
          setBlock(world, tx + dx, bottom + 4 + dy, ID.LEAF);
        }
      }
    }
  }

  // --- star sand drifts ------------------------------------------------
  for (let i = 0; i < 6; i++) {
    const x = X0 + 4 + Math.floor(rand() * (X1 - X0 - 8));
    const w = 2 + Math.floor(rand() * 3);
    for (let k = 0; k < w; k++) {
      const y = world.earthTop[x + k];
      if (getBlock(world, x + k, y) === ID.SKY_GRASS) setBlock(world, x + k, y, ID.SAND);
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = X0 + 6 + Math.floor(rand() * (X1 - X0 - 12));
    const w = 2 + Math.floor(rand() * 3);
    for (let k = 0; k < w; k++) {
      const y = world.skyBottom[x + k];
      if (getBlock(world, x + k, y) === ID.SKY_GRASS) setBlock(world, x + k, y, ID.SAND);
    }
  }

  world.spawn = { x: 18.5, y: world.earthTop[18] - 1.2 };
}

/** Sand falls straight down until something stops it. */
function settleSand(world) {
  let moved = true;
  let guard = 0;
  while (moved && guard++ < 40) {
    moved = false;
    for (let y = H - 2; y >= 0; y--) {
      for (let x = 0; x < W; x++) {
        if (world.grid[idx(x, y)] !== ID.SAND) continue;
        if (getBlock(world, x, y + 1) === ID.AIR) {
          setBlock(world, x, y, ID.AIR);
          setBlock(world, x, y + 1, ID.SAND);
          moved = true;
        }
      }
    }
  }
}

// Player physics and block editing.


const PLAYER_W = 0.85;
const PLAYER_H = 1.7;
const SPEED = 7.4;
const JUMP = 13.6;
const GRAVITY_ACCEL = 42;
const REACH = 5.5;

function createPlayer(x, y) {
  return { x, y, vx: 0, vy: 0, grounded: false, face: 1, walk: 0, sinceGrounded: 0 };
}

function overlapsSolid(world, cx, cy, hw, hh) {
  const minX = Math.floor(cx - hw);
  const maxX = Math.floor(cx + hw);
  const minY = Math.floor(cy - hh);
  const maxY = Math.floor(cy + hh);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (!solidAt(world, x, y)) continue;
      if (cx + hw > x && cx - hw < x + 1 && cy + hh > y && cy - hh < y + 1) return true;
    }
  }
  return true && false;
}

function touchesSolid(world, cx, cy, hw = PLAYER_W / 2, hh = PLAYER_H / 2) {
  const minX = Math.floor(cx - hw);
  const maxX = Math.floor(cx + hw);
  const minY = Math.floor(cy - hh);
  const maxY = Math.floor(cy + hh);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (!solidAt(world, x, y)) continue;
      if (cx + hw > x && cx - hw < x + 1 && cy + hh > y && cy - hh < y + 1) return true;
    }
  }
  return false;
}

function canReach(player, tx, ty) {
  return Math.hypot(tx + 0.5 - player.x, ty + 0.5 - player.y) <= REACH;
}

/** Place a block in an empty tile, never inside the player. */
function placeBlock(world, player, tx, ty, id) {
  if (!inBounds(tx, ty)) return false;
  if (getBlock(world, tx, ty) !== ID.AIR) return false;
  if (Math.hypot(tx + 0.5 - player.x, ty + 0.5 - player.y) > REACH) return false;
  const hw = PLAYER_W / 2, hh = PLAYER_H / 2;
  const hitsPlayer =
    player.x + hw > tx && player.x - hw < tx + 1 &&
    player.y + hh > ty && player.y - hh < ty + 1;
  if (hitsPlayer) return false;
  setBlock(world, tx, ty, id);
  settleSand(world);
  return true;
}

function breakBlock(world, player, tx, ty) {
  if (!inBounds(tx, ty)) return false;
  const id = getBlock(world, tx, ty);
  if (id === ID.AIR || !BLOCKS_SOLID(id)) return false;
  if (Math.hypot(tx + 0.5 - player.x, ty + 0.5 - player.y) > REACH) return false;
  setBlock(world, tx, ty, ID.AIR);
  settleSand(world);
  return true;
}


function updatePlayer(player, input, world, dt, gdir) {
  let remaining = Math.min(dt, 0.1);
  while (remaining > 0) {
    const step = Math.min(remaining, 1 / 120);
    stepPlayer(player, input, world, step, gdir);
    remaining -= step;
  }

  const moving = Math.abs(player.vx) > 0.4;
  player.walk = moving && player.grounded ? player.walk + dt * 11 : player.walk * 0.9;
}

function stepPlayer(p, input, world, dt, gdir) {
  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const target = dir * SPEED;
  p.vx += (target - p.vx) * Math.min(1, dt * 16);
  if (dir !== 0) p.face = dir;

  if (input.jump && p.grounded) {
    p.vy = -gdir * JUMP;
    p.grounded = false;
  }
  p.vy += GRAVITY_ACCEL * gdir * dt;
  p.vy = Math.max(-34, Math.min(34, p.vy));

  const hw = PLAYER_W / 2;
  const hh = PLAYER_H / 2;

  p.x += p.vx * dt;
  if (touchesSolid(world, p.x, p.y, hw, hh)) {
    p.x -= p.vx * dt;
    p.vx = 0;
  }

  p.grounded = false;
  p.y += p.vy * dt;
  if (touchesSolid(world, p.x, p.y, hw, hh)) {
    p.y -= p.vy * dt;
    if (p.vy * gdir > 0) p.grounded = true;
    p.vy = 0;
  }
}

/** True when the player has left the world in any direction. */
function inVoid(p) {
  return p.y > H + 4 || p.y < -4 || p.x < -3 || p.x > W + 3;
}

// Gravity state: direction, flip timer and the HUD arrow.

const FLIP_INTERVAL = 25;

function createGravity() {
  return { dir: 1, timer: FLIP_INTERVAL, flash: 0, flips: 0 };
}

function flipGravity(gravity) {
  gravity.dir *= -1;
  gravity.timer = FLIP_INTERVAL;
  gravity.flash = 1;
  gravity.flips += 1;
}

function updateGravity(gravity, dt, onFlip) {
  gravity.flash = Math.max(0, gravity.flash - dt * 2.2);
  gravity.timer -= dt;
  if (gravity.timer <= 0) {
    flipGravity(gravity);
    if (onFlip) onFlip(gravity);
  }
}

function gravityArrow(gravity) {
  return gravity.dir > 0 ? "↓" : "↑";
}

function gravityName(gravity) {
  return gravity.dir > 0 ? "down" : "up";
}

// Tiny WebAudio synth. No files, no network — every sound is generated.

let ac = null;

function unlockAudio() {
  if (!ac) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) ac = new Ctx();
  }
  if (ac && ac.state === "suspended") ac.resume();
  return ac;
}

function tone({ freq = 440, to = null, dur = 0.16, type = "sine", gain = 0.09, delay = 0 }) {
  const c = ac;
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

const Sfx = {
  jump() {
    tone({ freq: 320, to: 560, dur: 0.11, type: "triangle", gain: 0.055 });
  },
  place() {
    tone({ freq: 180, to: 120, dur: 0.09, type: "square", gain: 0.045 });
    tone({ freq: 420, dur: 0.05, type: "triangle", gain: 0.03, delay: 0.01 });
  },
  break() {
    tone({ freq: 240, to: 70, dur: 0.13, type: "sawtooth", gain: 0.05 });
    tone({ freq: 90, dur: 0.09, type: "square", gain: 0.035, delay: 0.01 });
  },
  crystal() {
    tone({ freq: 660, dur: 0.07, type: "triangle", gain: 0.045 });
  },
  star() {
    tone({ freq: 660, dur: 0.12, type: "sine", gain: 0.075 });
    tone({ freq: 880, dur: 0.12, type: "sine", gain: 0.07, delay: 0.09 });
    tone({ freq: 1320, dur: 0.2, type: "triangle", gain: 0.055, delay: 0.18 });
  },
  flip() {
    tone({ freq: 520, to: 130, dur: 0.5, type: "sine", gain: 0.08 });
    tone({ freq: 140, to: 420, dur: 0.5, type: "triangle", gain: 0.05, delay: 0.03 });
  },
  win() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => tone({ freq: f, dur: 0.28, type: "triangle", gain: 0.065, delay: i * 0.13 }));
  },
  lose() {
    const notes = [392, 330, 262, 196];
    notes.forEach((f, i) => tone({ freq: f, dur: 0.35, type: "sine", gain: 0.07, delay: i * 0.15 }));
  },
};

// Renderer, input glue, HUD and the game loop.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const textures = buildTextures(TILE);

let dpr = 1;
let vw = 800;
let vh = 600;

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  vw = window.innerWidth;
  vh = window.innerHeight;
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  canvas.style.width = vw + "px";
  canvas.style.height = vh + "px";
}

const cam = { x: 18, y: 40 };
const starField = [];
{
  const r = mulberry32(4242);
  for (let i = 0; i < 170; i++) {
    starField.push({ x: r(), y: r(), s: 1 + r() * 1.6, d: 0.35 + r() * 0.9, p: r() * 6.28 });
  }
}

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

function skyGradient(cy) {
  const t = Math.min(1, Math.max(0, (cy - 10) / (H - 20)));
  const highTop = [11, 7, 34], highBot = [43, 33, 92];
  const lowTop = [96, 158, 214], lowBot = [242, 205, 140];
  const top = mix(highTop, lowTop, t);
  const bot = mix(highBot, lowBot, t);
  const g = ctx.createLinearGradient(0, 0, 0, vh);
  g.addColorStop(0, `rgb(${top.join(",")})`);
  g.addColorStop(1, `rgb(${bot.join(",")})`);
  return g;
}

function drawBackground(cy, time) {
  ctx.fillStyle = skyGradient(cy);
  ctx.fillRect(0, 0, vw, vh);

  const night = Math.min(1, Math.max(0, (cy - 8) / (H - 18)));
  for (const s of starField) {
    const alpha = night * (0.45 + 0.55 * Math.sin(time * 1.6 + s.p) * 0.5 + 0.3) * s.d;
    if (alpha <= 0.02) continue;
    const sx = ((s.x * vw + cam.x * 6 * s.d) % vw + vw) % vw;
    const sy = ((s.y * vh - cam.y * 5 * s.d) % vh + vh) % vh;
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.fillRect(sx, sy, s.s, s.s);
  }

  const glow = ctx.createRadialGradient(vw * 0.76, vh * 0.18, 10, vw * 0.76, vh * 0.18, vh * 0.6);
  glow.addColorStop(0, "rgba(255,240,190,0.20)");
  glow.addColorStop(1, "rgba(255,240,190,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, vw, vh);
}

function drawTiles(world, time) {
  const left = cam.x - vw / TILE / 2;
  const top = cam.y - vh / TILE / 2;
  const x0 = Math.max(0, Math.floor(left) - 1);
  const x1 = Math.min(W - 1, Math.ceil(left + vw / TILE) + 1);
  const y0 = Math.max(0, Math.floor(top) - 1);
  const y1 = Math.min(H - 1, Math.ceil(top + vh / TILE) + 1);

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const id = world.grid[y * W + x];
      if (!id) continue;
      const sx = Math.round((x - left) * TILE);
      const sy = Math.round((y - top) * TILE);
      const tex = textures[id];
      if (id === ID.STAR) {
        const pulse = 0.75 + 0.25 * Math.sin(time * 3 + x + y);
        const g = ctx.createRadialGradient(sx + TILE / 2, sy + TILE / 2, 2, sx + TILE / 2, sy + TILE / 2, TILE * 0.9);
        g.addColorStop(0, `rgba(255,214,110,${0.35 * pulse})`);
        g.addColorStop(1, "rgba(255,214,110,0)");
        ctx.fillStyle = g;
        ctx.fillRect(sx - TILE * 0.5, sy - TILE * 0.5, TILE * 2, TILE * 2);
      }
      ctx.drawImage(tex, sx, sy, TILE, TILE);
    }
  }
}

function drawPlayer(p, gravity, time) {
  const sx = (p.x - (cam.x - vw / TILE / 2)) * TILE;
  const sy = (p.y - (cam.y - vh / TILE / 2)) * TILE;
  const w = PLAYER_W * TILE;
  const h = PLAYER_H * TILE;
  const bob = Math.sin(p.walk) * (p.grounded ? 2 : 0);

  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(gravity.dir < 0 ? Math.PI : 0);

  // scarf trails away from the pull of gravity
  ctx.strokeStyle = "#f5c451";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.18);
  ctx.quadraticCurveTo(w * 0.42, -h * 0.3 + Math.sin(time * 8) * 3, w * 0.62, -h * 0.1);
  ctx.stroke();

  ctx.fillStyle = "#1d3a3a";
  ctx.beginPath();
  ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#33b39c";
  ctx.beginPath();
  ctx.ellipse(0, bob * 0.4, w * 0.43, h * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f4ecd2";
  ctx.beginPath();
  ctx.ellipse(p.face * 3, h * 0.12, w * 0.24, h * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  // eyes
  const eyeX = p.face * w * 0.15;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(eyeX - w * 0.09, -h * 0.1 + bob * 0.3, w * 0.115, 0, 6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(eyeX + w * 0.14, -h * 0.1 + bob * 0.3, w * 0.115, 0, 6.3); ctx.fill();
  ctx.fillStyle = "#16202b";
  ctx.beginPath(); ctx.arc(eyeX - w * 0.07, -h * 0.1 + bob * 0.3, w * 0.055, 0, 6.3); ctx.fill();
  ctx.beginPath(); ctx.arc(eyeX + w * 0.16, -h * 0.1 + bob * 0.3, w * 0.055, 0, 6.3); ctx.fill();

  // little feet
  ctx.fillStyle = "#1d3a3a";
  ctx.fillRect(-w * 0.34, h * 0.42, w * 0.24, h * 0.1);
  ctx.fillRect(w * 0.1, h * 0.42, w * 0.24, h * 0.1);
  ctx.restore();
}

function drawHover(hover) {
  if (!hover) return;
  const sx = Math.round((hover.x - (cam.x - vw / TILE / 2)) * TILE);
  const sy = Math.round((hover.y - (cam.y - vh / TILE / 2)) * TILE);
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2;
  ctx.strokeRect(sx + 1, sy + 1, TILE - 2, TILE - 2);
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(sx + 0.5, sy + 0.5, TILE - 1, TILE - 1);
}

// ---------- HUD ----------
const ui = {
  hud: document.getElementById("hud"),
  stars: document.getElementById("chip-stars"),
  timer: document.getElementById("chip-timer"),
  arrow: document.getElementById("grav-arrow"),
  gtime: document.getElementById("grav-time"),
  gchip: document.getElementById("chip-gravity"),
  hotbar: document.getElementById("hotbar"),
  slotName: document.getElementById("slot-name"),
};

function fmt(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

function buildHotbar() {
  ui.hotbar.innerHTML = "";
  for (const id of BLOCK_IDS) {
    const slot = document.createElement("div");
    slot.className = "slot";
    slot.dataset.id = String(id);
    const thumb = textures[id];
    const c = document.createElement("canvas");
    c.width = 54; c.height = 54;
    const g = c.getContext("2d");
    if (id === ID.STAR) {
      g.fillStyle = "#1a1430";
      g.fillRect(0, 0, 54, 54);
    }
    g.drawImage(thumb, 0, 0, 54, 54);
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = String(BLOCK_IDS.indexOf(id) + 1);
    slot.appendChild(c);
    slot.appendChild(num);
    ui.hotbar.appendChild(slot);
  }
}

function refreshHotbar() {
  for (const slot of ui.hotbar.children) {
    slot.classList.toggle("sel", Number(slot.dataset.id) === selected);
  }
  ui.slotName.textContent = BLOCKS[selected] ? BLOCKS[selected].name : "—";
}

function updateHUD() {
  ui.stars.innerHTML = "✦ <b>" + stars + "</b> / " + world.stars.length + ' &nbsp;<span style="color:#8f86b0">stars</span>';
  ui.timer.textContent = fmt(timeLeft);
  ui.timer.classList.toggle("low", timeLeft <= 30);
  ui.arrow.textContent = gravityArrow(gravity);
  ui.arrow.style.color = gravity.dir > 0 ? "#9fe8ff" : "#f5c451";
  ui.gtime.textContent = Math.ceil(gravity.timer) + "s";
  // warn during the last five seconds before the sky flips
  ui.gchip.classList.toggle("warn", gravity.timer <= 5);
}

// ---------- screens ----------
const screens = {
  title: document.getElementById("screen-title"),
  pause: document.getElementById("screen-pause"),
  lose: document.getElementById("screen-lose"),
  win: document.getElementById("screen-win"),
};

function showScreen(name) {
  for (const k of Object.keys(screens)) screens[k].classList.toggle("hidden", k !== name);
  ui.hud.classList.toggle("hidden", name !== null);
}

// ---------- game state ----------
let world;
let player;
let gravity;
let stars = 0;
let timeLeft = 300;
let selected = ID.BAMBOO;
let state = "title";
let placeCd = 0;
const crystalHp = new Map();
let hover = null;
let last = performance.now();

function resetGame() {
  world = createWorld((Math.random() * 1e6) | 0);
  settleSand(world);
  player = createPlayer(world.spawn.x, world.spawn.y);
  gravity = createGravity();
  stars = 0;
  timeLeft = 300;
  selected = ID.BAMBOO;
  placeCd = 0;
  crystalHp.clear();
  cam.x = player.x;
  cam.y = player.y;
  refreshHotbar();
  updateHUD();
}

function startGame() {
  unlockAudio();
  resetGame();
  state = "playing";
  showScreen(null);
}

function pauseGame() {
  if (state !== "playing") return;
  state = "paused";
  showScreen("pause");
}

function resumeGame() {
  if (state !== "paused") return;
  last = performance.now();
  state = "playing";
  showScreen(null);
}

function loseGame(reason) {
  if (state !== "playing") return;
  state = "lost";
  document.getElementById("lose-title").textContent = reason === "time" ? "Time's up" : "You fell into the void";
  document.getElementById("lose-body").textContent =
    reason === "time" ? "The stars drifted away with " + (world.stars.length - stars) + " left unclaimed."
                      : "The two islands keep floating without you.";
  showScreen("lose");
  Sfx.lose();
}

function winGame() {
  state = "won";
  document.getElementById("win-time").textContent = "Time remaining " + fmt(timeLeft);
  showScreen("win");
  Sfx.win();
}

// ---------- interaction ----------
function tileAt(clientX, clientY) {
  const left = cam.x - vw / TILE / 2;
  const top = cam.y - vh / TILE / 2;
  return { x: Math.floor(left + clientX / TILE), y: Math.floor(top + clientY / TILE) };
}

function tryBreak(tx, ty) {
  const id = getBlock(world, tx, ty);
  if (!id || !BLOCKS[id].solid) return;
  if (!canReach(player, tx, ty)) return;
  if (BLOCKS[id].crystal) {
    const k = tx + "," + ty;
    const hp = (crystalHp.get(k) || 0) + 1;
    crystalHp.set(k, hp);
    if (hp >= 3) {
      crystalHp.delete(k);
      setBlock(world, tx, ty, ID.AIR);
      settleSand(world);
      Sfx.break();
    } else {
      Sfx.crystal();
    }
    return;
  }
  setBlock(world, tx, ty, ID.AIR);
  settleSand(world);
  Sfx.break();
}

function tryPlace(tx, ty) {
  if (placeCd > 0) return;
  const def = BLOCKS[selected];
  if (!def || def.id === ID.STAR) return;
  if (placeBlock(world, player, tx, ty, selected)) {
    placeCd = def.cooldown;
    Sfx.place();
  }
}

// ---------- input ----------
const input = { left: false, right: false, jump: false };

function selectSlot(i) {
  selected = BLOCK_IDS[i];
  refreshHotbar();
}

window.addEventListener("keydown", (e) => {
  if (e.repeat) {
    if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
    return;
  }
  if (e.code === "KeyA" || e.code === "ArrowLeft") input.left = true;
  if (e.code === "KeyD" || e.code === "ArrowRight") input.right = true;
  if (e.code === "KeyW" || e.code === "ArrowUp" || e.code === "Space") input.jump = true;
  if (/^Digit[1-9]$/.test(e.code)) selectSlot(Number(e.code.slice(5)) - 1);
  if (e.code === "KeyR") startGame();
  if (e.code === "Escape") {
    if (state === "playing") pauseGame();
    else if (state === "paused") resumeGame();
  }
  if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
});

window.addEventListener("keyup", (e) => {
  if (e.code === "KeyA" || e.code === "ArrowLeft") input.left = false;
  if (e.code === "KeyD" || e.code === "ArrowRight") input.right = false;
  if (e.code === "KeyW" || e.code === "ArrowUp" || e.code === "Space") input.jump = false;
});

window.addEventListener("blur", () => { input.left = input.right = input.jump = false; });

canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener("mousemove", (e) => { if (state === "playing") hover = tileAt(e.clientX, e.clientY); });
canvas.addEventListener("mouseleave", () => { hover = null; });
canvas.addEventListener("mousedown", (e) => {
  if (state !== "playing") return;
  const t = tileAt(e.clientX, e.clientY);
  if (e.button === 0) tryBreak(t.x, t.y);
  if (e.button === 2) tryPlace(t.x, t.y);
});
canvas.addEventListener("wheel", (e) => {
  if (state !== "playing") return;
  e.preventDefault();
  const i = BLOCK_IDS.indexOf(selected);
  const next = (i + (e.deltaY > 0 ? 1 : -1) + BLOCK_IDS.length) % BLOCK_IDS.length;
  selectSlot(next);
}, { passive: false });

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("restart-btn").addEventListener("click", startGame);
document.getElementById("win-btn").addEventListener("click", startGame);
document.getElementById("resume-btn").addEventListener("click", resumeGame);
document.getElementById("pause-restart-btn").addEventListener("click", startGame);

// ---------- loop ----------
function update(dt, time) {
  if (state !== "playing") return;

  placeCd = Math.max(0, placeCd - dt);
  timeLeft -= dt;
  if (timeLeft <= 0) { timeLeft = 0; updateHUD(); loseGame("time"); return; }

  updateGravity(gravity, dt, () => {
    player.vy = 0;
    player.grounded = false;
    Sfx.flip();
  });

  updatePlayer(player, input, world, dt, gravity.dir);

  // collect fallen stars
  for (const s of world.stars) {
    if (s.taken) continue;
    if (Math.hypot(s.x + 0.5 - player.x, s.y + 0.5 - player.y) < 1.15) {
      s.taken = true;
      setBlock(world, s.x, s.y, ID.AIR);
      stars += 1;
      settleSand(world);
      Sfx.star();
      if (stars >= world.stars.length) {
        updateHUD();
        winGame();
        return;
      }
      flipGravity(gravity);
      player.vy = 0;
      Sfx.flip();
    }
  }

  if (inVoid(player)) { loseGame("void"); return; }

  // camera follow, clamped to the world
  const halfW = vw / TILE / 2;
  const halfH = vh / TILE / 2;
  cam.x += (player.x - cam.x) * Math.min(1, dt * 6);
  cam.y += (player.y - cam.y) * Math.min(1, dt * 6);
  cam.x = Math.max(halfW, Math.min(W - halfW, cam.x));
  cam.y = Math.max(halfH, Math.min(H - halfH, cam.y));
  if (W < vw / TILE) cam.x = W / 2;
  if (H < vh / TILE) cam.y = H / 2;

  updateHUD();
}

function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  const time = now / 1000;

  update(dt, time);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
  drawBackground(cam.y, time);
  if (world) {
    drawTiles(world, time);
    drawHover(state === "playing" ? hover : null);
    drawPlayer(player, gravity, time);
  }
  if (gravity && gravity.flash > 0.01) {
    ctx.fillStyle = "rgba(255,255,255," + gravity.flash * 0.22 + ")";
    ctx.fillRect(0, 0, vw, vh);
  }

  requestAnimationFrame(frame);
}

resize();
window.addEventListener("resize", resize);
buildHotbar();
resetGame();
showScreen("title");

// debug handle used by the screenshot pass
window.__dua = {
  start: startGame,
  state: () => state,
  world: () => world,
  player: () => player,
  gravity: () => gravity,
  setStars: (n) => { stars = n; updateHUD(); },
  lose: (reason) => loseGame(reason || "void"),
  flip: () => { flipGravity(gravity); player.vy = 0; },
  TILE, W, H, ID,
};

requestAnimationFrame(frame);

