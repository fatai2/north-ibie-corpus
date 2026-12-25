import fs from "node:fs";
import path from "node:path";

function normalizeEn(text) {
  return String(text || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function cartesianSample(slots, limit, offset = 0) {
  const keys = Object.keys(slots || {});
  if (keys.length === 0) return [{}];

  const lists = keys.map((k) => slots[k] || []);
  const total = lists.reduce((acc, arr) => acc * Math.max(arr.length, 1), 1);
  const count = Math.min(limit, total);
  const rows = [];

  for (let i = 0; i < count; i++) {
    let idx = (i + offset) % total;
    const combo = {};
    for (let k = keys.length - 1; k >= 0; k--) {
      const vals = lists[k];
      const size = Math.max(vals.length, 1);
      combo[keys[k]] = vals[idx % size];
      idx = Math.floor(idx / size);
    }
    rows.push(combo);
  }
  return rows;
}

export function expandTemplates(templates, perTemplateLimit = 20) {
  const seenEn = new Set();
  const counters = new Map();
  const output = [];

  for (const tpl of templates) {
    const templateId = tpl.template_id;
    const category = tpl.category || "Community";
    const prefix = tpl.prefix || "TPL";
    const cap = Math.min(
      Number.isFinite(tpl.limit) ? tpl.limit : perTemplateLimit,
      perTemplateLimit
    );

    const combos = cartesianSample(tpl.slots, cap, output.length);

    for (const combo of combos) {
      let en = tpl.frame;
      for (const [slotName, slotVal] of Object.entries(combo)) {
        en = en.replaceAll(`{${slotName}}`, String(slotVal));
      }
      en = en.trim().replace(/\s+/g, " ");

      const key = normalizeEn(en);
      if (!en || seenEn.has(key)) continue;
      seenEn.add(key);

      const nextNum = (counters.get(prefix) || 0) + 1;
      counters.set(prefix, nextNum);

      output.push({
        prompt_id: `${prefix}-${String(nextNum).padStart(3, "0")}`,
        template_id: templateId,
        category,
        en
      });
    }
  }

  return output;
}

// CLI execution when run directly
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const inputPath = process.argv[2] || "templates.json";
  const outputPath = process.argv[3] || "prompts_seed.json";
  const limit = Number(process.argv[4] || 15);

  const templates = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const prompts = expandTemplates(templates, limit);
  fs.writeFileSync(outputPath, JSON.stringify(prompts, null, 2) + "\n", "utf8");
  console.log(`Wrote ${prompts.length} prompts to ${outputPath}`);
}
