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
    "prompt_id": "TPL-TRD-001",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not contributed money for the Sallah celebration yet?"
  },
  {
    "prompt_id": "TPL-TRD-002",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not prepared for the new yam festival yet?"
  },
  {
    "prompt_id": "TPL-TRD-003",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not prepared for the traditional marriage yet?"
  },
  {
    "prompt_id": "TPL-TRD-004",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not prepared for the burial ceremony yet?"
  },
  {
    "prompt_id": "TPL-TRD-005",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not prepared for the naming ceremony yet?"
  },
  {
    "prompt_id": "TPL-TRD-006",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not prepared for the Christmas celebration yet?"
  },
  {
    "prompt_id": "TPL-TRD-007",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not prepared for the Sallah celebration yet?"
  },
  {
    "prompt_id": "TPL-TRD-008",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not bought new clothes for the new yam festival yet?"
  },
  {
    "prompt_id": "TPL-TRD-009",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not bought new clothes for the traditional marriage yet?"
  },
  {
    "prompt_id": "TPL-TRD-010",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "en": "Have you not bought new clothes for the burial ceremony yet?"
  },
  {
    "prompt_id": "TPL-TRD-011",
    "template_id": "TPL-TRD-NEVER-NEG",
    "category": "Festivals & Tradition",
    "en": "{s} never {v} {rest}."
  },
  {
    "prompt_id": "TPL-SCH-001",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "en": "Have you not washed your uniform yet?"
  },
  {
    "prompt_id": "TPL-SCH-002",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "en": "Have you not greeted your teacher yet?"
  },
  {
    "prompt_id": "TPL-SCH-003",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "en": "Have you not gone to school yet?"
  },
  {
    "prompt_id": "TPL-SCH-004",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "en": "Have you not done your homework yet?"
  },
  {
    "prompt_id": "TPL-SCH-005",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "en": "Have you not paid the school fees yet?"
  },
  {
    "prompt_id": "TPL-SCH-006",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "en": "Have you not bought your books yet?"
  },
  {
    "prompt_id": "TPL-TRV-001",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the motorcycle to Okene not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-002",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the motorcycle to Abuja not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-003",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the canoe to Auchi not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-004",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the canoe to Agenebode not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-005",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the canoe to Fugar not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-006",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the canoe to Benin City not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-007",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the canoe to Okene not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-008",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the canoe to Abuja not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-009",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the lorry to Auchi not left yet?"
  },
  {
    "prompt_id": "TPL-TRV-010",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "en": "Has the lorry to Agenebode not left yet?"
  },
  {
    "prompt_id": "TPL-MNY-001",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Money & Trade",
    "en": "Have you not sold the yams yet?"
  },
  {
    "prompt_id": "TPL-MNY-002",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Money & Trade",
    "en": "Have you not paid your contribution yet?"
  },
  {
    "prompt_id": "TPL-MNY-003",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Money & Trade",
    "en": "Have you not sent the money home yet?"
  },
  {
    "prompt_id": "TPL-MNY-004",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Money & Trade",
    "en": "Have you not counted the money yet?"
  },
  {
    "prompt_id": "TPL-MNY-005",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Money & Trade",
    "en": "Have you not paid the trader yet?"
  },
  {
    "prompt_id": "TPL-MNY-006",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Money & Trade",
    "en": "Have you not collected your change yet?"
  },
  {
    "prompt_id": "TPL-HOM-001",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Home & Compound",
    "en": "Have you not lit the fire yet?"
  },
  {
    "prompt_id": "TPL-HOM-002",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Home & Compound",
    "en": "Have you not brought in the clothes yet?"
  },
  {
    "prompt_id": "TPL-HOM-003",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Home & Compound",
    "en": "Have you not filled the water drum yet?"
  },
  {
    "prompt_id": "TPL-HOM-004",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Home & Compound",
    "en": "Have you not charged your phone yet?"
  },
  {
    "prompt_id": "TPL-HOM-005",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Home & Compound",
    "en": "Have you not swept the compound yet?"
  },
  {
    "prompt_id": "TPL-HOM-006",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Home & Compound",
    "en": "Have you not locked the door yet?"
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
