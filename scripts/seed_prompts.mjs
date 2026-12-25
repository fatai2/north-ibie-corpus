import fs from "node:fs";
import path from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const serviceAccount = JSON.parse(process.env.IVIE_SERVICE_ACCOUNT);

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

// 1. Starter prompts (matching your app's NIB-001..NIB-025)
const starterPrompts = [
  {
    "prompt_id": "TPL-MKT-001",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Food",
    "en": "There is no yam at Iddo today."
  },
  {
    "prompt_id": "TPL-MKT-002",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Food",
    "en": "There is no yam at Okpekpe today."
  },
  {
    "prompt_id": "TPL-MKT-003",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Food",
    "en": "There is no palm oil at the market today."
  },
  {
    "prompt_id": "TPL-MKT-004",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Food",
    "en": "There is no palm oil at Imiegba today."
  },
  {
    "prompt_id": "TPL-MKT-005",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Food",
    "en": "There is no palm oil at Iddo today."
  },
  {
    "prompt_id": "TPL-MKT-006",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Food",
    "en": "There is no palm oil at Okpekpe today."
  },
  {
    "prompt_id": "TPL-MKT-007",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Food",
    "en": "My son does not want to buy garri."
  },
  {
    "prompt_id": "TPL-MKT-008",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Food",
    "en": "My wife does not want to buy yam."
  },
  {
    "prompt_id": "TPL-MKT-009",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Food",
    "en": "My husband does not want to buy palm oil."
  },
  {
    "prompt_id": "TPL-MKT-010",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Food",
    "en": "My wife does not want to buy fish."
  },
  {
    "prompt_id": "TPL-VRB-001",
    "template_id": "TPL-VERB-GO-NEG",
    "category": "Everyday Verbs",
    "en": "My mother is not going to the market this evening."
  },
  {
    "prompt_id": "TPL-VRB-002",
    "template_id": "TPL-VERB-GO-NEG",
    "category": "Everyday Verbs",
    "en": "My friend will not be going to Auchi the day after tomorrow."
  },
  {
    "prompt_id": "TPL-VRB-003",
    "template_id": "TPL-VERB-GO-NEG",
    "category": "Everyday Verbs",
    "en": "The old man will not go to the farm today."
  },
  {
    "prompt_id": "TPL-NUM-001",
    "template_id": "TPL-NUM-TIME-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "Do not come at one o’clock tomorrow."
  },
  {
    "prompt_id": "TPL-NUM-002",
    "template_id": "TPL-NUM-TIME-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "Do not come at one o’clock on market day."
  },
  {
    "prompt_id": "TPL-NUM-003",
    "template_id": "TPL-NUM-TIME-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "Do not come at three o’clock today."
  },
  {
    "prompt_id": "TPL-NUM-004",
    "template_id": "TPL-NUM-TIME-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "Do not come at three o’clock tomorrow."
  },
  {
    "prompt_id": "TPL-NUM-005",
    "template_id": "TPL-NUM-TIME-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "Do not come at three o’clock on market day."
  },
  {
    "prompt_id": "TPL-NUM-006",
    "template_id": "TPL-NUM-TIME-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "Do not come at six o’clock today."
  },
  {
    "prompt_id": "TPL-NUM-007",
    "template_id": "TPL-NUM-COUNT-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "There are not four children in the house."
  },
  {
    "prompt_id": "TPL-NUM-008",
    "template_id": "TPL-NUM-COUNT-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "There are not four yams in the house."
  },
  {
    "prompt_id": "TPL-NUM-009",
    "template_id": "TPL-NUM-COUNT-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "There are not four pots in the house."
  },
  {
    "prompt_id": "TPL-NUM-010",
    "template_id": "TPL-NUM-COUNT-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "There are not eight chairs in the house."
  },
  {
    "prompt_id": "TPL-NUM-011",
    "template_id": "TPL-NUM-COUNT-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "There are not eight children in the house."
  },
  {
    "prompt_id": "TPL-NUM-012",
    "template_id": "TPL-NUM-COUNT-NEG",
    "category": "Numbers, Time & Quantities",
    "en": "There are not eight yams in the house."
  },
  {
    "prompt_id": "TPL-FAM-001",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community",
    "en": "My mother has not returned."
  },
  {
    "prompt_id": "TPL-FAM-002",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community",
    "en": "My mother did not call me."
  },
  {
    "prompt_id": "TPL-FAM-003",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community",
    "en": "My father is not at home."
  },
  {
    "prompt_id": "TPL-FAM-004",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community",
    "en": "My father has not returned."
  },
  {
    "prompt_id": "TPL-FAM-005",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community",
    "en": "My father did not call me."
  },
  {
    "prompt_id": "TPL-FAM-006",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community",
    "en": "My elder brother is not at home."
  },
  {
    "prompt_id": "TPL-FOD-001",
    "template_id": "TPL-FOOD-COOK-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "My mother has not cooked the beans yet."
  },
  {
    "prompt_id": "TPL-FOD-002",
    "template_id": "TPL-FOOD-COOK-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "My mother has not cooked the yam yet."
  },
  {
    "prompt_id": "TPL-FOD-003",
    "template_id": "TPL-FOOD-COOK-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "My mother has not cooked the soup yet."
  },
  {
    "prompt_id": "TPL-FOD-004",
    "template_id": "TPL-FOOD-COOK-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman has not cooked the rice yet."
  },
  {
    "prompt_id": "TPL-FOD-005",
    "template_id": "TPL-FOOD-COOK-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman has not cooked the beans yet."
  },
  {
    "prompt_id": "TPL-FOD-006",
    "template_id": "TPL-FOOD-COOK-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman has not cooked the yam yet."
  },
  {
    "prompt_id": "TPL-FOD-007",
    "template_id": "TPL-FOOD-ADD-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "Do not put palm oil in the beans."
  },
  {
    "prompt_id": "TPL-FOD-008",
    "template_id": "TPL-FOOD-ADD-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "Do not put palm oil in the rice."
  },
  {
    "prompt_id": "TPL-FOD-009",
    "template_id": "TPL-FOOD-ADD-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "Do not put water in the soup."
  },
  {
    "prompt_id": "TPL-FOD-010",
    "template_id": "TPL-FOOD-ADD-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "Do not put water in the beans."
  },
  {
    "prompt_id": "TPL-FOD-011",
    "template_id": "TPL-FOOD-ADD-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "Do not put water in the rice."
  },
  {
    "prompt_id": "TPL-FOD-012",
    "template_id": "TPL-FOOD-ADD-NEG",
    "category": "Food, Cooking & Kitchen",
    "en": "Do not put salt in the soup."
  },
  {
    "prompt_id": "TPL-FRM-001",
    "template_id": "TPL-FARM-CROP-NEG",
    "category": "Farming, Nature & Weather",
    "en": "We will not weed around the cassava next week."
  },
  {
    "prompt_id": "TPL-FRM-002",
    "template_id": "TPL-FARM-CROP-NEG",
    "category": "Farming, Nature & Weather",
    "en": "We will not weed around the cassava this month."
  },
  {
    "prompt_id": "TPL-FRM-003",
    "template_id": "TPL-FARM-CROP-NEG",
    "category": "Farming, Nature & Weather",
    "en": "We will not weed around the maize tomorrow."
  },
  {
    "prompt_id": "TPL-FRM-004",
    "template_id": "TPL-FARM-CROP-NEG",
    "category": "Farming, Nature & Weather",
    "en": "We will not weed around the maize next week."
  },
  {
    "prompt_id": "TPL-FRM-005",
    "template_id": "TPL-FARM-CROP-NEG",
    "category": "Farming, Nature & Weather",
    "en": "We will not weed around the maize this month."
  },
  {
    "prompt_id": "TPL-FRM-006",
    "template_id": "TPL-FARM-CROP-NEG",
    "category": "Farming, Nature & Weather",
    "en": "We will not plant the yam tomorrow."
  },
  {
    "prompt_id": "TPL-FRM-007",
    "template_id": "TPL-WEATHER-NEG",
    "category": "Farming, Nature & Weather",
    "en": "It is not raining this afternoon."
  },
  {
    "prompt_id": "TPL-FRM-008",
    "template_id": "TPL-WEATHER-NEG",
    "category": "Farming, Nature & Weather",
    "en": "It is not raining this evening."
  },
  {
    "prompt_id": "TPL-FRM-009",
    "template_id": "TPL-WEATHER-NEG",
    "category": "Farming, Nature & Weather",
    "en": "The sun is not hot this morning."
  },
  {
    "prompt_id": "TPL-FRM-010",
    "template_id": "TPL-WEATHER-NEG",
    "category": "Farming, Nature & Weather",
    "en": "The sun is not hot this afternoon."
  },
  {
    "prompt_id": "TPL-FRM-011",
    "template_id": "TPL-WEATHER-NEG",
    "category": "Farming, Nature & Weather",
    "en": "The sun is not hot this evening."
  },
  {
    "prompt_id": "TPL-FRM-012",
    "template_id": "TPL-WEATHER-NEG",
    "category": "Farming, Nature & Weather",
    "en": "The wind is not strong this morning."
  },
  {
    "prompt_id": "TPL-HLT-001",
    "template_id": "TPL-HLT-PAIN-NEG",
    "category": "Health & Body",
    "en": "My head does not hurt anymore."
  },
  {
    "prompt_id": "TPL-HLT-002",
    "template_id": "TPL-HLT-PAIN-NEG",
    "category": "Health & Body",
    "en": "My head does not hurt today."
  },
  {
    "prompt_id": "TPL-HLT-003",
    "template_id": "TPL-HLT-PAIN-NEG",
    "category": "Health & Body",
    "en": "My stomach does not hurt now."
  },
  {
    "prompt_id": "TPL-HLT-004",
    "template_id": "TPL-HLT-PAIN-NEG",
    "category": "Health & Body",
    "en": "My stomach does not hurt anymore."
  },
  {
    "prompt_id": "TPL-HLT-005",
    "template_id": "TPL-HLT-PAIN-NEG",
    "category": "Health & Body",
    "en": "My stomach does not hurt today."
  },
  {
    "prompt_id": "TPL-HLT-006",
    "template_id": "TPL-HLT-PAIN-NEG",
    "category": "Health & Body",
    "en": "My back does not hurt now."
  },
  {
    "prompt_id": "TPL-HLT-007",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "en": "The old man must not lift heavy things."
  },
  {
    "prompt_id": "TPL-HLT-008",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "en": "The old man must not skip the medicine."
  },
  {
    "prompt_id": "TPL-HLT-009",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "en": "The old woman must not go out in the sun."
  },
  {
    "prompt_id": "TPL-HLT-010",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "en": "The old woman must not lift heavy things."
  },
  {
    "prompt_id": "TPL-HLT-011",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "en": "The old woman must not skip the medicine."
  },
  {
    "prompt_id": "TPL-HLT-012",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "en": "The child must not go out in the sun."
  },
  {
    "prompt_id": "TPL-DAY-007",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Actions",
    "en": "My mother has not fetched water today."
  },
  {
    "prompt_id": "TPL-DAY-008",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Actions",
    "en": "My father has not prayed today."
  },
  {
    "prompt_id": "TPL-DAY-009",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Actions",
    "en": "The children have not eaten today."
  },
  {
    "prompt_id": "TPL-DAY-010",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Actions",
    "en": "The girl has not bathed today."
  },
  {
    "prompt_id": "TPL-DAY-011",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Actions",
    "en": "My friend has not swept the house today."
  },
  {
    "prompt_id": "TPL-DAY-012",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Actions",
    "en": "Have you not fetched water yet?"
  },
  {
    "prompt_id": "TPL-DAY-013",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Actions",
    "en": "Have you not washed your clothes yet?"
  },
  {
    "prompt_id": "TPL-DAY-014",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Actions",
    "en": "Have you not eaten yet?"
  },
  {
    "prompt_id": "TPL-DAY-015",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Actions",
    "en": "Have you not bathed yet?"
  },
  {
    "prompt_id": "TPL-DAY-016",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Actions",
    "en": "Have you not swept the house yet?"
  }
];

// 2. Optional JSONL loader (handles UTF-8 BOM, blank lines, and trailing commas per line)
function loadJsonl(filePath) {
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) return [];

  const raw = fs.readFileSync(resolved, "utf8").replace(/^\uFEFF/, "");
  const lines = raw.split(/\r?\n/);
  const items = [];

  for (let i = 0; i < lines.length; i++) {
    const cleaned = lines[i].trim().replace(/,\s*$/, "");
    if (!cleaned) continue;
    try {
      items.push(JSON.parse(cleaned));
    } catch (err) {
      throw new Error(`Invalid JSON in ${filePath} at line ${i + 1}: ${err.message}`);
    }
  }
  return items;
}

function normalizePrompt(raw, index) {
  const id = String(raw?.prompt_id || raw?.id || "").trim();
  const en = String(raw?.en || "").trim();

  if (!id) {
    throw new Error(`Prompt at index ${index} is missing prompt_id/id.`);
  }
  if (!en) {
    throw new Error(`Prompt ${id} is missing English text (en).`);
  }

  return {
    prompt_id: id,
    template_id: raw.template_id ?? null,
    category: String(raw.category || "Community").trim(),
    type: String(raw.type || "sentence").trim(),
    en: en.normalize("NFC"),
    active: raw.active !== false
  };
}

function deduplicatePrompts(records) {
  const byId = new Map();
  for (let i = 0; i < records.length; i++) {
    const doc = normalizePrompt(records[i], i);
    byId.set(doc.prompt_id, doc);
  }
  return Array.from(byId.values());
}

const rawPrompts = [
  ...starterPrompts,
  ...loadJsonl("./prompts_seed.json"),
  ...loadJsonl("./numbers_ordinal.jsonl"),
  ...loadJsonl("./kinship.jsonl")
];

const allPrompts = deduplicatePrompts(rawPrompts);

async function seed() {
  if (allPrompts.length === 0) {
    console.log("No prompts to seed.");
    return;
  }

  const chunkSize = 400; // Stay safely under Firestore's 500-write batch limit
  let committed = 0;

  for (let i = 0; i < allPrompts.length; i += chunkSize) {
    const batch = db.batch();
    const slice = allPrompts.slice(i, i + chunkSize);

    for (const p of slice) {
      const ref = db.collection("prompts").doc(p.prompt_id);
      batch.set(
        ref,
        {
          prompt_id: p.prompt_id,
          template_id: p.template_id,
          category: p.category,
          type: p.type,
          en: p.en,
          active: p.active,
          updated_at: FieldValue.serverTimestamp()
        },
        { merge: true }
      );
    }

    await batch.commit();
    committed += slice.length;
    console.log(`Committed ${committed} / ${allPrompts.length}`);
  }
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
