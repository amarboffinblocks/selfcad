/**
 * Builds the "What will you create" gallery images from the original SelfCAD
 * screenshots, so every model is fully visible and framed the same way.
 *
 * For each source it:
 *   1. removes the editor chrome (toolbar, right panel, position box, axis gizmo),
 *   2. finds the model by its coloured / dark pixels (grid lines are light grey),
 *   3. crops a 16:10 frame around the model with even breathing room,
 *   4. writes a 1600×1000 WebP to public/marketing/create/<category>/<slug>.webp.
 *
 * Usage: node scripts/normalize-create-images.mjs ["<folder with originals>"]
 * Add new images to MAP below (category → slug → start of the source file name).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.resolve(process.argv[2] ?? path.join(ROOT, "untitled folder"));
const OUT = path.join(ROOT, "public/marketing/create");

const OUT_W = 1600;
const OUT_H = 1000;
/** Share of the frame the model may fill, on its longest side. */
const FILL = 0.82;
/** Below this brightness a pixel is surface, not background. */
const SHADE = 228;

const MAP = {
  prototyping: {
    dir: "Product Protyping",
    files: {
      watch: "Watch",
      "phone-stand": "Adjustable Phone stand",
      organizer: "organizer",
      "retro-radio": "PixPin_",
      "gear-mechanism": "image (55)",
      "key-mail-organizer": "image (56)",
      "rack-pinion": "image (61)",
    },
  },
  prints: {
    dir: "Custom 3D Prints",
    files: {
      yacht: "Yacht1",
      titanic: "Titanic .",
      "titanic-alt": "Titanic2",
      "titanic-detail": "titanic3",
      jetski: "jetski",
      "food-truck": "foodtruck",
      van: "van",
    },
  },
  architecture: {
    dir: "Architectural Models",
    files: {
      house: "HOUSE1",
      "house-interior": "House Interior",
      "poultry-house": "POULTRY HOUSE",
      hogwarts: "Hogwarts Castle",
      "st-peter-palace": "Saint Peter Palace",
      "st-peter": "St Peter.",
      bridge: "bridge1",
      cabin: "cabin",
      "eiffel-tower": "eiffeltower",
      lighthouse: "lighthouse1",
      pisa: "pisa1",
      "fantasy-castle": "image (60)",
    },
  },
  furniture: {
    dir: "Interior and Furniture",
    files: {
      wardrobe: "WARDROBE",
      sofa: "CUSTOM WOODEN SOFA",
      "dining-table": "DINING TABLE",
      bedroom: "BED, TABLE",
      vanity: "MAKE UP VANITY",
      "flower-stand": "FLOWER STAND",
      "parametric-bench": "image (53)",
      "shoe-rack": "image (57)",
      "office-chair": "image (59)",
      greenhouse: "image (62)",
      "kitchen-cabinet": "image (63)",
      "computer-workstation": "image (64)",
      "tree-bookshelf": "image (65)",
    },
  },
  "game-assets": {
    dir: "Game Assets",
    files: {
      "formula-one": "Formula One Car",
      "abrams-tank": "Abrams Tank",
      f16: "F16 JET",
      "apache-helicopter": "APACHE HELICOPTER",
      apache: "APACHE.",
      bus: "BUS",
      excavator: "CAT HYDRAULIC",
      harvester: "COMBINED HARVESTER",
      "fighter-jet": "Screenshot_6",
      "hover-vehicle": "image (54)",
      "mini-excavator": "image (58)",
    },
  },
};

function findSource(dir, prefix) {
  const hit = fs.readdirSync(dir).find((f) => f.startsWith(prefix) && /\.(png|jpe?g)$/i.test(f));
  if (!hit) throw new Error(`No source starting with "${prefix}" in ${dir}`);
  return path.join(dir, hit);
}

/** The part of the screenshot that is 3D viewport, without editor UI. */
function viewportOf(data, width, height) {
  const editor = isEditorShot(data, width);
  const dpr = height > 1300 ? 2 : 1;
  const view = editor
    ? { editor, dpr, left: 0, top: 205 * dpr, right: width - 310 * dpr, bottom: height }
    : { editor, dpr, left: 0, top: 0, right: width, bottom: height };

  // UI drawn over the viewport: painted white and never treated as model.
  view.ignore = [
    // axis gizmo, bottom right
    { x0: view.right - 150 * dpr, y0: view.bottom - 150 * dpr, x1: view.right, y1: view.bottom },
    // panel toggle, top right
    { x0: view.right - 60 * dpr, y0: view.top, x1: view.right, y1: view.top + 60 * dpr },
  ];
  if (editor) {
    // home button and view cube, top left
    view.ignore.push({ x0: 0, y0: view.top, x1: 230 * dpr, y1: view.top + 135 * dpr });
    // position / size fields, bottom left
    view.ignore.push({ x0: 0, y0: view.bottom - 125 * dpr, x1: 520 * dpr, y1: view.bottom });
  }
  return view;
}

/** Corner of the screenshot: the editor menu bar is light grey, a bare viewport is white. */
function isEditorShot(data, width) {
  const corner = (x0) => {
    let sum = 0;
    let n = 0;
    for (let y = 2; y < 40; y++) {
      for (let x = x0; x < x0 + 12; x++) {
        const i = (y * width + x) * 3;
        sum += (data[i] + data[i + 1] + data[i + 2]) / 3;
        n++;
      }
    }
    const mean = sum / n;
    return mean > 228 && mean < 251;
  };
  return corner(2) && corner(width - 14);
}

function paintWhite(data, width, regions) {
  for (const r of regions) {
    for (let y = Math.max(0, r.y0); y < r.y1; y++) {
      for (let x = Math.max(0, r.x0); x < Math.min(width, r.x1); x++) {
        const i = (y * width + x) * 3;
        data[i] = data[i + 1] = data[i + 2] = 255;
      }
    }
  }
}

function isModelPixel(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return max - min > 38 || lum < 95;
}

/** Bounding box of the model: largest blobs on a coarse mask, ignoring specks. */
function modelBox(data, width, view) {
  const { dpr, ignore } = view;
  const cell = 6 * dpr;
  const gw = Math.floor((view.right - view.left) / cell);
  const gh = Math.floor((view.bottom - view.top) / cell);
  const grid = new Uint8Array(gw * gh);

  for (let gy = 0; gy < gh; gy++) {
    for (let gx = 0; gx < gw; gx++) {
      let hits = 0;
      let shaded = 0;
      let samples = 0;
      for (let y = 0; y < cell; y += dpr) {
        for (let x = 0; x < cell; x += dpr) {
          const px = view.left + gx * cell + x;
          const py = view.top + gy * cell + y;
          if (ignore.some((r) => px >= r.x0 && px < r.x1 && py >= r.y0 && py < r.y1)) continue;
          const i = (py * width + px) * 3;
          samples++;
          if (isModelPixel(data[i], data[i + 1], data[i + 2])) hits++;
          // Grey / white surfaces: a grid line only shades a sliver of a cell.
          if (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2] < SHADE) shaded++;
        }
      }
      grid[gy * gw + gx] = hits >= 2 || (samples && shaded / samples >= 0.8) ? 1 : 0;
    }
  }

  // Connected blobs (8-neighbour, with a 2-cell bridge so thin parts stay joined).
  const label = new Int32Array(gw * gh).fill(-1);
  const blobs = [];
  for (let start = 0; start < grid.length; start++) {
    if (!grid[start] || label[start] !== -1) continue;
    const blob = { n: 0, x0: Infinity, y0: Infinity, x1: -1, y1: -1 };
    const stack = [start];
    label[start] = blobs.length;
    while (stack.length) {
      const k = stack.pop();
      const kx = k % gw;
      const ky = (k - kx) / gw;
      blob.n++;
      blob.x0 = Math.min(blob.x0, kx);
      blob.y0 = Math.min(blob.y0, ky);
      blob.x1 = Math.max(blob.x1, kx);
      blob.y1 = Math.max(blob.y1, ky);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const nx = kx + dx;
          const ny = ky + dy;
          if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
          const nk = ny * gw + nx;
          if (grid[nk] && label[nk] === -1) {
            label[nk] = blobs.length;
            stack.push(nk);
          }
        }
      }
    }
    blobs.push(blob);
  }
  if (!blobs.length) throw new Error("No model found");
  const biggest = Math.max(...blobs.map((b) => b.n));
  const kept = blobs.filter((b) => b.n >= biggest * 0.04);
  const box = {
    x0: Math.min(...kept.map((b) => b.x0)),
    y0: Math.min(...kept.map((b) => b.y0)),
    x1: Math.max(...kept.map((b) => b.x1)) + 1,
    y1: Math.max(...kept.map((b) => b.y1)) + 1,
  };
  return {
    left: view.left + box.x0 * cell,
    top: view.top + box.y0 * cell,
    right: view.left + box.x1 * cell,
    bottom: view.top + box.y1 * cell,
  };
}

/** A 16:10 frame around the model, kept inside the viewport where possible. */
function frameFor(box, view) {
  const bw = box.right - box.left;
  const bh = box.bottom - box.top;
  const ratio = OUT_W / OUT_H;
  let w = Math.max(bw / FILL, (bh / FILL) * ratio);
  let h = w / ratio;
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  let left = cx - w / 2;
  let top = cy - h / 2;

  // Slide the frame back inside the viewport when there is room to.
  const vw = view.right - view.left;
  const vh = view.bottom - view.top;
  if (w <= vw) left = Math.min(Math.max(left, view.left), view.right - w);
  if (h <= vh) top = Math.min(Math.max(top, view.top), view.bottom - h);
  // Never let the slide push the model out of frame.
  left = Math.min(left, box.left);
  top = Math.min(top, box.top);
  left = Math.max(left, box.right - w);
  top = Math.max(top, box.bottom - h);
  return { left: Math.round(left), top: Math.round(top), width: Math.round(w), height: Math.round(h) };
}

async function build(file, outFile) {
  const { data, info } = await sharp(file).flatten({ background: "#ffffff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const view = viewportOf(data, info.width, info.height);
  paintWhite(data, info.width, view.ignore);
  const box = modelBox(data, info.width, view);
  const frame = frameFor(box, view);

  // Only the viewport is used; anything the frame needs beyond it is white.
  const vx0 = Math.max(frame.left, view.left);
  const vy0 = Math.max(frame.top, view.top);
  const vx1 = Math.min(frame.left + frame.width, view.right);
  const vy1 = Math.min(frame.top + frame.height, view.bottom);
  const piece = await sharp(data, { raw: info })
    .extract({ left: vx0, top: vy0, width: vx1 - vx0, height: vy1 - vy0 })
    .png()
    .toBuffer();

  const scale = OUT_W / frame.width;
  const pw = Math.min(OUT_W, Math.round((vx1 - vx0) * scale));
  const ph = Math.min(OUT_H, Math.round((vy1 - vy0) * scale));
  const ox = Math.min(OUT_W - pw, Math.max(0, Math.round((vx0 - frame.left) * scale)));
  const oy = Math.min(OUT_H - ph, Math.max(0, Math.round((vy0 - frame.top) * scale)));
  const rgb = await sharp(piece).resize(pw, ph, { kernel: "lanczos3" }).raw().toBuffer();

  // Where the viewport ends inside the frame, fade it into white instead of a hard edge.
  const fade = 90;
  const edges = { l: ox > 0, t: oy > 0, r: ox + pw < OUT_W, b: oy + ph < OUT_H };
  const rgba = Buffer.alloc(pw * ph * 4);
  for (let y = 0; y < ph; y++) {
    for (let x = 0; x < pw; x++) {
      let a = 1;
      if (edges.l) a = Math.min(a, x / fade);
      if (edges.r) a = Math.min(a, (pw - 1 - x) / fade);
      if (edges.t) a = Math.min(a, y / fade);
      if (edges.b) a = Math.min(a, (ph - 1 - y) / fade);
      a = Math.max(0, Math.min(1, a));
      const i = (y * pw + x) * 3;
      const j = (y * pw + x) * 4;
      rgba[j] = rgb[i];
      rgba[j + 1] = rgb[i + 1];
      rgba[j + 2] = rgb[i + 2];
      rgba[j + 3] = Math.round(a * a * (3 - 2 * a) * 255);
    }
  }

  await sharp({ create: { width: OUT_W, height: OUT_H, channels: 3, background: "#ffffff" } })
    .composite([{ input: rgba, raw: { width: pw, height: ph, channels: 4 }, left: ox, top: oy }])
    .flatten({ background: "#ffffff" })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 84 })
    .toFile(outFile);
  return { frame, box, editor: view.editor };
}

for (const [category, { dir, files }] of Object.entries(MAP)) {
  for (const [slug, prefix] of Object.entries(files)) {
    const src = findSource(path.join(SRC, dir), prefix);
    const out = path.join(OUT, category, `${slug}.webp`);
    const { frame } = await build(src, out);
    console.log(`${category}/${slug}.webp  ←  ${path.basename(src)}  (frame ${frame.width}×${frame.height})`);
  }
}
