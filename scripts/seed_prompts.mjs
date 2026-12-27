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
    {"prompt_id": "ART-SCH-001", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-NEG-DENIAL", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "The girl is not reading a book.", "ivie_ref": "5-ni 5-mòrì ó-và-ā-zē è-bè", "notes": "Denial negation (-và-) before continuous aspect"},
    {"prompt_id": "ART-SCH-002", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-NEG-DENIAL", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "The girl did not read a book.", "ivie_ref": "5-ni 5-mòrì 5-và-zē è-bè", "notes": "Past denial negation"},
    {"prompt_id": "ART-SCH-003", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-NEG-PROHIB", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "Don't read the book.", "ivie_ref": "imê zé ó-ní è-bè", "notes": "Singular prohibition marker"},
    {"prompt_id": "ART-SCH-004", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-NEG-PROHIB", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "You (plural) shouldn't read a book.", "ivie_ref": "imè vá-zè è-bè", "notes": "Plural hortative prohibition"},
    {"prompt_id": "ART-SCH-005", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-NEG-NONEXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "It isn't the books that the man gave to the children.", "ivie_ref": "ǎkí é-ní è-bè lè 5-ทา 5-môsē --ti nà é-ní ívjè", "notes": "Nonexistence/focus cleft negating direct object"},
    {"prompt_id": "ART-SCH-006", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-NEG-NONEXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "The man gave the books to the children, isn't it so?", "ivie_ref": "5-ni 5-mòsē 5---ti é-ní è-bè nà é-ní ivjè ǎkí jō", "notes": "Clause-final tag negation question"},
    {"prompt_id": "ART-SCH-007", "category": "School & Learning", "type": "phrase", "template_id": "TPL-ART-ELISION", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "He is reading a book.", "ivie_ref": "ázóbè", "notes": "Retention context blocking vowel elision before aspectual marker"},
    {"prompt_id": "ART-SCH-008", "category": "School & Learning", "type": "phrase", "template_id": "TPL-ART-NUM-CONCORD", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "one book", "ivie_ref": "ébé ógwò", "notes": "Numerical concord with inanimate noun"},
    {"prompt_id": "ART-SCH-009", "category": "School & Learning", "type": "sentence", "template_id": "TPL-ART-TMA-HAB", "source_ref": "jwal-28-1-emuekpere-masagbor.pdf", "en": "I must read a book.", "ivie_ref": "mhì nwémă zé è-bè", "notes": "Modal/hortative framing adapted to school domain"},
    {"prompt_id": "ART-SCH-010", "category": "School & Learning", "type": "phrase", "template_id": "TPL-ART-NOUN-CLASS", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "thinking (verbal noun)", "ivie_ref": "ísàmì", "notes": "Class XII infinitive/abstract nominal"},
    {"prompt_id": "ART-FES-001", "category": "Festivals & Tradition", "type": "phrase", "template_id": "TPL-ART-POETRY", "source_ref": "jwal-26-2-masagbor.pdf", "en": "Gbigbi, the story of Azize.", "ivie_ref": "gbìgbì ókh'àzízę", "notes": "Formulaic folk-poetry opening with vowel elision"},
    {"prompt_id": "ART-FES-002", "category": "Festivals & Tradition", "type": "phrase", "template_id": "TPL-ART-POETRY", "source_ref": "jwal-26-2-masagbor.pdf", "en": "The quick and the dead strike the big drums.", "ivie_ref": "ágbò álí ílìmì é tóbóàdókó", "notes": "Ceremonial/ritual drum imagery"},
    {"prompt_id": "ART-FES-003", "category": "Festivals & Tradition", "type": "phrase", "template_id": "TPL-ART-POETRY", "source_ref": "jwal-26-2-masagbor.pdf", "en": "It ends today, the final performance.", "ivie_ref": "ámò ópfó álìvó ótàó", "notes": "Formulaic closing line"},
    {"prompt_id": "ART-FES-004", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-ART-FOLKTALE", "source_ref": "jwal-20-1-masagbor.pdf", "en": "Once upon a time, there lived an Oba.", "ivie_ref": "Ereghę oghwo o laa, Oba o bhẹ a laa", "notes": "Narrative opening frame"},
    {"prompt_id": "ART-FES-005", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-ART-FOLKTALE", "source_ref": "jwal-20-1-masagbor.pdf", "en": "On the seventh day, the Oba was sent for to give the child a name.", "ivie_ref": "Ogbelę ozi ishila, a ghie a lu Oba khọ r'eva ni ọn ọmọ", "notes": "Naming ceremony tradition"},
    {"prompt_id": "ART-FES-006", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-ART-FOLKTALE", "source_ref": "jwal-20-1-masagbor.pdf", "en": "On the appointed day, everyone took the oath.", "ivie_ref": "Eleyo o ke ramhi, e romhi", "notes": "Chronological conjunctive feature + oath ritual"},
    {"prompt_id": "ART-FES-007", "category": "Festivals & Tradition", "type": "phrase", "template_id": "TPL-ART-ASSOC", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "the Oba's clothes", "ivie_ref": "édé íyí óbá", "notes": "Plural associative marker íyí"},
    {"prompt_id": "ART-FES-008", "category": "Festivals & Tradition", "type": "phrase", "template_id": "TPL-ART-ASSOC", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "the Oba's shirt", "ivie_ref": "àwùlú úví óbá", "notes": "Lexicalized singular associative marker"},
    {"prompt_id": "ART-TRV-001", "category": "Travel & Transport", "type": "phrase", "template_id": "TPL-ART-ELISION", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "boat (vehicle + wood)", "ivie_ref": "ókórè", "notes": "Noun+Noun compound with vowel elision and resyllabification"},
    {"prompt_id": "ART-TRV-002", "category": "Travel & Transport", "type": "phrase", "template_id": "TPL-ART-GLIDE", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "return home", "ivie_ref": "dzèl jāpfè", "notes": "Verb+Noun glide formation across boundary"},
    {"prompt_id": "ART-TRV-003", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-ART-NEG-TONAL", "source_ref": "jwal-28-1-emuekpere-masagbor.pdf", "en": "Oti will not come.", "ivie_ref": "Otiš lâ bè", "notes": "Negative future tonal contrast vs. Oti à lâ bé"},
    {"prompt_id": "ART-TRV-004", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-ART-NEG-NONEXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "It isn't the yard that the man ran in.", "ivie_ref": "ǎkí ó-ní ápfè lè 5-ni 5-mòsè 5---nà lò", "notes": "Locative focus negation"},
    {"prompt_id": "ART-TRV-005", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-ART-ADV-ORDER", "source_ref": "jwal-28-1-emuekpere-masagbor.pdf", "en": "Oti often goes to the market.", "ivie_ref": "Oti 3 kèli dzè ókì", "notes": "Pre-verbal adverb placement (no V-to-Agr raising)"},
    {"prompt_id": "ART-TRV-006", "category": "Travel & Transport", "type": "phrase", "template_id": "TPL-ART-NOUN-CLASS", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "running (verbal noun)", "ivie_ref": "ínàmì", "notes": "Class XII infinitive nominal"},
    {"prompt_id": "ART-QST-001", "category": "Core: Questions", "type": "sentence", "template_id": "TPL-ART-NEG-REJ", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "Is the goat in the yard? No, it is in the town.", "ivie_ref": "é-làmì 5-là élémí ó-ní ápfè / óbó 5-là élémí ó-ní é-wè", "notes": "Rejection marker óbó with contrasting proposition"},
    {"prompt_id": "ART-QST-002", "category": "Core: Questions", "type": "sentence", "template_id": "TPL-ART-NEG-REJ", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "Is the goat in the yard? Yes, it is in the yard.", "ivie_ref": "è 5-là élémí ó-ní ápfè", "notes": "Affirmative polar response particle è"},
    {"prompt_id": "ART-QST-003", "category": "Core: Questions", "type": "sentence", "template_id": "TPL-ART-NEG-NONEXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "It wasn't yesterday that the man ate the food.", "ivie_ref": "ǎkí ōdè lè 5-ni 5-mòsè 5---lè ó-ní è-mì", "notes": "Temporal constituent focus negation"},
    {"prompt_id": "ART-COR-CONC-001", "category": "Core: Prepositions", "type": "sentence", "template_id": "TPL-ART-CONCORD", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "Pour water on the trees.", "ivie_ref": "Jè àmé kú éní érhè", "notes": "Plural concord marker éní"},
    {"prompt_id": "ART-COR-CONC-002", "category": "Core: Prepositions", "type": "sentence", "template_id": "TPL-ART-CONCORD", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "Give water to them.", "ivie_ref": "Jè àmé ná về", "notes": "Plural object pronoun concord"},
    {"prompt_id": "ART-COR-REL-001", "category": "Core: Conjunctions", "type": "phrase", "template_id": "TPL-ART-REL", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "the dog that fell", "ivie_ref": "àvóshí nó dé", "notes": "Animate singular relative concord"},
    {"prompt_id": "ART-COR-REL-002", "category": "Core: Conjunctions", "type": "phrase", "template_id": "TPL-ART-REL", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "the trees that fell", "ivie_ref": "érhé n'í dé", "notes": "Plural relative concord (animacy neutralized)"},
    {"prompt_id": "ART-COR-ADJ-001", "category": "Core: Adjectives", "type": "phrase", "template_id": "TPL-ART-ELISION", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "a red shoe", "ivie_ref": "èkvôlilè", "notes": "Noun+Adjective vowel elision & tonal relinking"},
    {"prompt_id": "ART-COR-ADJ-002", "category": "Core: Adjectives", "type": "phrase", "template_id": "TPL-ART-ELISION", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "another home", "ivie_ref": "ápfóuìsè", "notes": "Noun+Adjective elision"},
    {"prompt_id": "ART-DAY-001", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-ART-NEG-EXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "There isn't a dog in the yard.", "ivie_ref": "á-và mè á-wòsi élémí ō-ní ápfè", "notes": "Existential denial negation"},
    {"prompt_id": "ART-DAY-002", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-ART-REFLEX", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "The gourd breaks itself.", "ivie_ref": "ùbènè ò gbé égbólì á", "notes": "Singular reflexive concord"},
    {"prompt_id": "ART-FAM-001", "category": "Family & Community", "type": "phrase", "template_id": "TPL-ART-DEM", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "those children there", "ivie_ref": "éní íviè éyó", "notes": "Discontinuous plural demonstrative"},
    {"prompt_id": "ART-FAM-002", "category": "Family & Community", "type": "sentence", "template_id": "TPL-ART-NEG-NONEXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "It isn't a farmer that this man is.", "ivie_ref": "5-ni 5-mòsè 5-ná ǎkí 5-gwi sèmi", "notes": "Predicate nominal focus negation"},
    {"prompt_id": "ART-FOD-001", "category": "Food & Cooking", "type": "phrase", "template_id": "TPL-ART-ELISION", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "breast milk (water + breast)", "ivie_ref": "áménè", "notes": "Noun+Noun elision compound"},
    {"prompt_id": "ART-FOD-002", "category": "Food & Cooking", "type": "phrase", "template_id": "TPL-ART-ELISION", "source_ref": "jwal-19-1-g-masagbor.pdf", "en": "the soup", "ivie_ref": "ònòsòmhì", "notes": "Definite article + noun vowel elision"},
    {"prompt_id": "ART-HLT-001", "category": "Health & Body", "type": "phrase", "template_id": "TPL-ART-ASSOC", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "knees (head + bones)", "ivie_ref": "íxòmhìgwà", "notes": "Body-part compound with elision"},
    {"prompt_id": "ART-HLT-002", "category": "Health & Body", "type": "phrase", "template_id": "TPL-ART-NOUN-CLASS", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "sluggishness (nominalized)", "ivie_ref": "ípfòmì", "notes": "Class XII abstract nominal"},
    {"prompt_id": "ART-MKT-001", "category": "Market & Trade", "type": "phrase", "template_id": "TPL-ART-REDUP", "source_ref": "jwal-19-1-r-masagbor.pdf", "en": "money (plural / reduplicated)", "ivie_ref": "íkpágíkpágò", "notes": "Reduplication with vowel elision"},
    {"prompt_id": "ART-MKT-002", "category": "Market & Trade", "type": "phrase", "template_id": "TPL-ART-NONEXIST", "source_ref": "jwal-14-2-schaefermasagbor.pdf", "en": "It is a trader.", "ivie_ref": "ō-dwōkì 15", "notes": "Positive focus identification"},
]
;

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
