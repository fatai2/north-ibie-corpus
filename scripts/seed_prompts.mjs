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
    "prompt_id": "TPL-NUM-001",
    "template_id": "TPL-NUM-TIME",
    "category": "Numbers, Time & Quantities",
    "en": "Come at six o’clock tomorrow."
  },
  {
    "prompt_id": "TPL-NUM-002",
    "template_id": "TPL-NUM-TIME",
    "category": "Numbers, Time & Quantities",
    "en": "Come at six o’clock on market day."
  },
  {
    "prompt_id": "TPL-NUM-003",
    "template_id": "TPL-NUM-TIME",
    "category": "Numbers, Time & Quantities",
    "en": "Come at seven o’clock today."
  },
  {
    "prompt_id": "TPL-NUM-004",
    "template_id": "TPL-NUM-TIME",
    "category": "Numbers, Time & Quantities",
    "en": "Come at seven o’clock tomorrow."
  },
  {
    "prompt_id": "TPL-NUM-005",
    "template_id": "TPL-NUM-TIME",
    "category": "Numbers, Time & Quantities",
    "en": "Come at seven o’clock on market day."
  },
  {
    "prompt_id": "TPL-NUM-006",
    "template_id": "TPL-NUM-TIME",
    "category": "Numbers, Time & Quantities",
    "en": "Come at nine o’clock today."
  },
  {
    "prompt_id": "TPL-NUM-007",
    "template_id": "TPL-NUM-COUNT",
    "category": "Numbers, Time & Quantities",
    "en": "There are fifteen children in the house."
  },
  {
    "prompt_id": "TPL-NUM-008",
    "template_id": "TPL-NUM-COUNT",
    "category": "Numbers, Time & Quantities",
    "en": "There are fifteen yams in the house."
  },
  {
    "prompt_id": "TPL-NUM-009",
    "template_id": "TPL-NUM-COUNT",
    "category": "Numbers, Time & Quantities",
    "en": "There are fifteen pots in the house."
  },
  {
    "prompt_id": "TPL-NUM-010",
    "template_id": "TPL-NUM-COUNT",
    "category": "Numbers, Time & Quantities",
    "en": "There are fifty chairs in the house."
  },
  {
    "prompt_id": "TPL-NUM-011",
    "template_id": "TPL-NUM-COUNT",
    "category": "Numbers, Time & Quantities",
    "en": "There are fifty children in the house."
  },
  {
    "prompt_id": "TPL-NUM-012",
    "template_id": "TPL-NUM-COUNT",
    "category": "Numbers, Time & Quantities",
    "en": "There are fifty yams in the house."
  },
  {
    "prompt_id": "TPL-FAM-001",
    "template_id": "TPL-FAM-WHERE",
    "category": "Family & Community",
    "en": "Where is your father?"
  },
  {
    "prompt_id": "TPL-FAM-002",
    "template_id": "TPL-FAM-WHERE",
    "category": "Family & Community",
    "en": "Where is your elder brother?"
  },
  {
    "prompt_id": "TPL-FAM-003",
    "template_id": "TPL-FAM-WHERE",
    "category": "Family & Community",
    "en": "Where is your elder sister?"
  },
  {
    "prompt_id": "TPL-FAM-004",
    "template_id": "TPL-FAM-WHERE",
    "category": "Family & Community",
    "en": "Where is your grandmother?"
  },
  {
    "prompt_id": "TPL-FAM-005",
    "template_id": "TPL-FAM-WHERE",
    "category": "Family & Community",
    "en": "Where is your child?"
  },
  {
    "prompt_id": "TPL-FAM-006",
    "template_id": "TPL-FAM-WHERE",
    "category": "Family & Community",
    "en": "Where is your mother?"
  },
  {
    "prompt_id": "TPL-FAM-007",
    "template_id": "TPL-FAM-GREET",
    "category": "Family & Community",
    "en": "Please greet your family for me."
  },
  {
    "prompt_id": "TPL-FAM-008",
    "template_id": "TPL-FAM-GREET",
    "category": "Family & Community",
    "en": "Please greet your wife for me."
  },
  {
    "prompt_id": "TPL-FAM-009",
    "template_id": "TPL-FAM-GREET",
    "category": "Family & Community",
    "en": "Please greet your husband for me."
  },
  {
    "prompt_id": "TPL-FAM-010",
    "template_id": "TPL-FAM-GREET",
    "category": "Family & Community",
    "en": "Please greet the village head for me."
  },
  {
    "prompt_id": "TPL-FAM-011",
    "template_id": "TPL-FAM-GREET",
    "category": "Family & Community",
    "en": "Please greet the elders for me."
  },
  {
    "prompt_id": "TPL-FOD-001",
    "template_id": "TPL-FOOD-COOK",
    "category": "Food, Cooking & Kitchen",
    "en": "My mother is cooking soup in the kitchen."
  },
  {
    "prompt_id": "TPL-FOD-002",
    "template_id": "TPL-FOOD-COOK",
    "category": "Food, Cooking & Kitchen",
    "en": "My mother is cooking soup in the compound."
  },
  {
    "prompt_id": "TPL-FOD-003",
    "template_id": "TPL-FOOD-COOK",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman is cooking rice in the kitchen."
  },
  {
    "prompt_id": "TPL-FOD-004",
    "template_id": "TPL-FOOD-COOK",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman is cooking rice in the compound."
  },
  {
    "prompt_id": "TPL-FOD-005",
    "template_id": "TPL-FOOD-COOK",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman is cooking beans in the kitchen."
  },
  {
    "prompt_id": "TPL-FOD-006",
    "template_id": "TPL-FOOD-COOK",
    "category": "Food, Cooking & Kitchen",
    "en": "The woman is cooking beans in the compound."
  },
  {
    "prompt_id": "TPL-FOD-007",
    "template_id": "TPL-FOOD-BRING",
    "category": "Food, Cooking & Kitchen",
    "en": "Bring me the pot."
  },
  {
    "prompt_id": "TPL-FOD-008",
    "template_id": "TPL-FOOD-BRING",
    "category": "Food, Cooking & Kitchen",
    "en": "Bring me the spoon."
  },
  {
    "prompt_id": "TPL-FOD-009",
    "template_id": "TPL-FOOD-BRING",
    "category": "Food, Cooking & Kitchen",
    "en": "Bring me the plate."
  },
  {
    "prompt_id": "TPL-FOD-010",
    "template_id": "TPL-FOOD-BRING",
    "category": "Food, Cooking & Kitchen",
    "en": "Bring me the salt."
  },
  {
    "prompt_id": "TPL-FOD-011",
    "template_id": "TPL-FOOD-BRING",
    "category": "Food, Cooking & Kitchen",
    "en": "Bring me the pepper."
  },
  {
    "prompt_id": "TPL-FOD-012",
    "template_id": "TPL-FOOD-BRING",
    "category": "Food, Cooking & Kitchen",
    "en": "Bring me the water."
  },
  {
    "prompt_id": "TPL-FRM-001",
    "template_id": "TPL-FARM-CROP",
    "category": "Farming, Nature & Weather",
    "en": "We will harvest the maize tomorrow."
  },
  {
    "prompt_id": "TPL-FRM-002",
    "template_id": "TPL-FARM-CROP",
    "category": "Farming, Nature & Weather",
    "en": "We will harvest the maize next week."
  },
  {
    "prompt_id": "TPL-FRM-003",
    "template_id": "TPL-FARM-CROP",
    "category": "Farming, Nature & Weather",
    "en": "We will harvest the maize after the rain."
  },
  {
    "prompt_id": "TPL-FRM-004",
    "template_id": "TPL-FARM-CROP",
    "category": "Farming, Nature & Weather",
    "en": "We will weed around the yam tomorrow."
  },
  {
    "prompt_id": "TPL-FRM-005",
    "template_id": "TPL-FARM-CROP",
    "category": "Farming, Nature & Weather",
    "en": "We will weed around the yam next week."
  },
  {
    "prompt_id": "TPL-FRM-006",
    "template_id": "TPL-FARM-CROP",
    "category": "Farming, Nature & Weather",
    "en": "We will weed around the yam after the rain."
  },
  {
    "prompt_id": "TPL-FRM-007",
    "template_id": "TPL-WEATHER",
    "category": "Farming, Nature & Weather",
    "en": "The sun is very hot this morning."
  },
  {
    "prompt_id": "TPL-FRM-008",
    "template_id": "TPL-WEATHER",
    "category": "Farming, Nature & Weather",
    "en": "The sun is very hot this afternoon."
  },
  {
    "prompt_id": "TPL-FRM-009",
    "template_id": "TPL-WEATHER",
    "category": "Farming, Nature & Weather",
    "en": "The sun is very hot this evening."
  },
  {
    "prompt_id": "TPL-FRM-010",
    "template_id": "TPL-WEATHER",
    "category": "Farming, Nature & Weather",
    "en": "The wind is strong this morning."
  },
  {
    "prompt_id": "TPL-FRM-011",
    "template_id": "TPL-WEATHER",
    "category": "Farming, Nature & Weather",
    "en": "The wind is strong this afternoon."
  },
  {
    "prompt_id": "TPL-FRM-012",
    "template_id": "TPL-WEATHER",
    "category": "Farming, Nature & Weather",
    "en": "The wind is strong this evening."
  },
  {
    "prompt_id": "TPL-HLT-001",
    "template_id": "TPL-HLT-PAIN",
    "category": "Health & Body",
    "en": "My leg has been hurting since morning."
  },
  {
    "prompt_id": "TPL-HLT-002",
    "template_id": "TPL-HLT-PAIN",
    "category": "Health & Body",
    "en": "My leg has been hurting since yesterday."
  },
  {
    "prompt_id": "TPL-HLT-003",
    "template_id": "TPL-HLT-PAIN",
    "category": "Health & Body",
    "en": "My leg has been hurting since last week."
  },
  {
    "prompt_id": "TPL-HLT-004",
    "template_id": "TPL-HLT-PAIN",
    "category": "Health & Body",
    "en": "My tooth has been hurting since morning."
  },
  {
    "prompt_id": "TPL-HLT-005",
    "template_id": "TPL-HLT-PAIN",
    "category": "Health & Body",
    "en": "My tooth has been hurting since yesterday."
  },
  {
    "prompt_id": "TPL-HLT-006",
    "template_id": "TPL-HLT-PAIN",
    "category": "Health & Body",
    "en": "My tooth has been hurting since last week."
  },
  {
    "prompt_id": "TPL-HLT-007",
    "template_id": "TPL-HLT-CARE",
    "category": "Health & Body",
    "en": "Take the child to the hospital."
  },
  {
    "prompt_id": "TPL-HLT-008",
    "template_id": "TPL-HLT-CARE",
    "category": "Health & Body",
    "en": "Take the child to the health centre."
  },
  {
    "prompt_id": "TPL-HLT-009",
    "template_id": "TPL-HLT-CARE",
    "category": "Health & Body",
    "en": "Take the old man to the hospital."
  },
  {
    "prompt_id": "TPL-HLT-010",
    "template_id": "TPL-HLT-CARE",
    "category": "Health & Body",
    "en": "Take the old man to the health centre."
  },
  {
    "prompt_id": "TPL-DAY-001",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Actions",
    "en": "Have you washed your clothes today?"
  },
  {
    "prompt_id": "TPL-DAY-002",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Actions",
    "en": "Have you prayed today?"
  },
  {
    "prompt_id": "TPL-DAY-003",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Actions",
    "en": "Have you eaten today?"
  },
  {
    "prompt_id": "TPL-DAY-004",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Actions",
    "en": "Have you bathed today?"
  },
  {
    "prompt_id": "TPL-DAY-005",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Actions",
    "en": "Have you swept the house today?"
  },
  {
    "prompt_id": "TPL-DAY-006",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Actions",
    "en": "Have you fetched water today?"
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
