import fs from "node:fs";
import path from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const SERVICE_ACCOUNT_PATH = process.env.GOOGLE_APPLICATION_CREDENTIALS || "./north-ibie-corpus-firebase-adminsdk-fbsvc-0347dda76f.json";

function loadServiceAccount(filePath) {
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Service account file not found at: ${resolved}`);
  }
  return JSON.parse(fs.readFileSync(resolved, "utf8"));
}

const serviceAccount = loadServiceAccount(SERVICE_ACCOUNT_PATH);

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

// 1. Starter prompts (matching your app's NIB-001..NIB-025)
const starterPrompts = [
	{ prompt_id: "NIB_001", category: "Greetings", en: "Good morning." },
	{ prompt_id: "NIB_002", category: "Greetings", en: "Good afternoon." },
	{ prompt_id: "NIB_003", category: "Greetings", en: "Good evening." },
	{ prompt_id: "NIB_004", category: "Greetings", en: "Welcome home." },
	{ prompt_id: "NIB_005", category: "Greetings", en: "How are you doing?" },
	{ prompt_id: "NIB_006", category: "Greetings", en: "I am doing well, thank God." },
	{ prompt_id: "NIB_007", category: "Greetings", en: "How are the people at home?" },
	{ prompt_id: "NIB_008", category: "Greetings", en: "How is your work going?" },
	{ prompt_id: "NIB_009", category: "Greetings", en: "Well done." },
	{ prompt_id: "NIB_010", category: "Greetings", en: "Thank you very much." },
	{ prompt_id: "NIB_011", category: "Greetings", en: "Please forgive me." },
	{ prompt_id: "NIB_012", category: "Greetings", en: "Safe journey." },
	{ prompt_id: "NIB_013", category: "Greetings", en: "May God bless you." },
	{ prompt_id: "NIB_014", category: "Greetings", en: "Sleep well until tomorrow." },
	{ prompt_id: "NIB_015", category: "Greetings", en: "It has been a long time since we saw each other." },
	{ prompt_id: "NIB_016", category: "Numbers & Time", en: "One, two, three, four, five." },
	{ prompt_id: "NIB_017", category: "Numbers & Time", en: "Six, seven, eight, nine, ten." },
	{ prompt_id: "NIB_018", category: "Numbers & Time", en: "Twenty." },
	{ prompt_id: "NIB_019", category: "Numbers & Time", en: "Fifty." },
	{ prompt_id: "NIB_020", category: "Numbers & Time", en: "One hundred." },
	{ prompt_id: "NIB_021", category: "Numbers & Time", en: "One thousand naira." },
	{ prompt_id: "NIB_022", category: "Numbers & Time", en: "Today." },
	{ prompt_id: "NIB_023", category: "Numbers & Time", en: "Yesterday." },
	{ prompt_id: "NIB_024", category: "Numbers & Time", en: "Tomorrow morning." },
	{ prompt_id: "NIB_025", category: "Numbers & Time", en: "In the afternoon when the sun is hot." },
	{ prompt_id: "NIB_026", category: "Numbers & Time", en: "At night." },
	{ prompt_id: "NIB_027", category: "Numbers & Time", en: "What time is it?" },
	{ prompt_id: "NIB_028", category: "Numbers & Time", en: "Market day is tomorrow." },
	{ prompt_id: "NIB_029", category: "Numbers & Time", en: "Give me just a little bit." },
	{ prompt_id: "NIB_030", category: "Numbers & Time", en: "They are very many." },
	{ prompt_id: "NIB_031", category: "Family & Community", en: "My father." },
	{ prompt_id: "NIB_032", category: "Family & Community", en: "My mother." },
	{ prompt_id: "NIB_033", category: "Family & Community", en: "My child." },
	{ prompt_id: "NIB_034", category: "Family & Community", en: "My older sibling." },
	{ prompt_id: "NIB_035", category: "Family & Community", en: "My younger sibling." },
	{ prompt_id: "NIB_036", category: "Family & Community", en: "Husband and wife." },
	{ prompt_id: "NIB_037", category: "Family & Community", en: "The elders of the village." },
	{ prompt_id: "NIB_038", category: "Family & Community", en: "The village king / traditional ruler." },
	{ prompt_id: "NIB_039", category: "Family & Community", en: "What is your name?" },
	{ prompt_id: "NIB_040", category: "Family & Community", en: "Which village are you from?" },
	{ prompt_id: "NIB_041", category: "Family & Community", en: "I am from Imiegba." },
	{ prompt_id: "NIB_042", category: "Family & Community", en: "I am from prompt_iddo." },
	{ prompt_id: "NIB_043", category: "Family & Community", en: "I am from Okpekpe." },
	{ prompt_id: "NIB_044", category: "Family & Community", en: "We are all one family." },
	{ prompt_id: "NIB_045", category: "Family & Community", en: "Respect your elders." },
	{ prompt_id: "NIB_046", category: "Food & Cooking", en: "Drinking water." },
	{ prompt_id: "NIB_047", category: "Food & Cooking", en: "I am hungry." },
	{ prompt_id: "NIB_048", category: "Food & Cooking", en: "I am thirsty, please give me water." },
	{ prompt_id: "NIB_049", category: "Food & Cooking", en: "Come and eat food." },
	{ prompt_id: "NIB_050", category: "Food & Cooking", en: "Pounded yam and soup." },
	{ prompt_id: "NIB_051", category: "Food & Cooking", en: "Garri and groundnut." },
	{ prompt_id: "NIB_052", category: "Food & Cooking", en: "Palm oil." },
	{ prompt_id: "NIB_053", category: "Food & Cooking", en: "Salt and pepper." },
	{ prompt_id: "NIB_054", category: "Food & Cooking", en: "Meat and fish." },
	{ prompt_id: "NIB_055", category: "Food & Cooking", en: "Roasted corn and pear." },
	{ prompt_id: "NIB_056", category: "Food & Cooking", en: "Palm wine." },
	{ prompt_id: "NIB_057", category: "Food & Cooking", en: "Kola nut." },
	{ prompt_id: "NIB_058", category: "Food & Cooking", en: "The food is very sweet and delicious." },
	{ prompt_id: "NIB_059", category: "Food & Cooking", en: "She is cooking in the kitchen." },
	{ prompt_id: "NIB_060", category: "Food & Cooking", en: "Fetch firewood to make a fire." },
	{ prompt_id: "NIB_061", category: "Farming & Nature", en: "I am going to the farm." },
	{ prompt_id: "NIB_062", category: "Farming & Nature", en: "Yam, cassava, and cocoyam." },
	{ prompt_id: "NIB_063", category: "Farming & Nature", en: "Maize and beans." },
	{ prompt_id: "NIB_064", category: "Farming & Nature", en: "Cutlass and hoe." },
	{ prompt_id: "NIB_065", category: "Farming & Nature", en: "The rain is falling heavily." },
	{ prompt_id: "NIB_066", category: "Farming & Nature", en: "The sun is shining brightly." },
	{ prompt_id: "NIB_067", category: "Farming & Nature", en: "Harmattan wind and dust." },
	{ prompt_id: "NIB_068", category: "Farming & Nature", en: "Hills and rocks." },
	{ prompt_id: "NIB_069", category: "Farming & Nature", en: "Stream and river." },
	{ prompt_id: "NIB_070", category: "Farming & Nature", en: "Forest and trees." },
	{ prompt_id: "NIB_071", category: "Farming & Nature", en: "Goat, chicken, and dog." },
	{ prompt_id: "NIB_072", category: "Farming & Nature", en: "It is time to plant the seeds." },
	{ prompt_id: "NIB_073", category: "Farming & Nature", en: "We are harvesting crops today." },
	{ prompt_id: "NIB_074", category: "Farming & Nature", en: "The road to the farm is muddy." },
	{ prompt_id: "NIB_075", category: "Farming & Nature", en: "Be careful of snakes in the bush." },
	{ prompt_id: "NIB_076", category: "Market & Travel", en: "I am going to the market." },
	{ prompt_id: "NIB_077", category: "Market & Travel", en: "How much does this cost?" },
	{ prompt_id: "NIB_078", category: "Market & Travel", en: "It is too expensive, please reduce the price." },
	{ prompt_id: "NIB_079", category: "Market & Travel", en: "I want to buy tomatoes and onions." },
	{ prompt_id: "NIB_080", category: "Market & Travel", en: "Give me my change." },
	{ prompt_id: "NIB_081", category: "Market & Travel", en: "I do not have money right now." },
	{ prompt_id: "NIB_082", category: "Market & Travel", en: "Where are you going?" },
	{ prompt_id: "NIB_083", category: "Market & Travel", en: "I am going to Auchi." },
	{ prompt_id: "NIB_084", category: "Market & Travel", en: "Turn left at the junction." },
	{ prompt_id: "NIB_085", category: "Market & Travel", en: "Go straight ahead." },
	{ prompt_id: "NIB_086", category: "Market & Travel", en: "It is very far from here." },
	{ prompt_id: "NIB_087", category: "Market & Travel", en: "It is close by." },
	{ prompt_id: "NIB_088", category: "Market & Travel", en: "Wait for me at the roadsprompt_ide." },
	{ prompt_id: "NIB_089", category: "Market & Travel", en: "The motorcycle is coming." },
	{ prompt_id: "NIB_090", category: "Market & Travel", en: "Enter the house and sit down." },
	{ prompt_id: "NIB_091", category: "Health & Daily Life", en: "Head, eyes, ears, and mouth." },
	{ prompt_id: "NIB_092", category: "Health & Daily Life", en: "Hands and legs." },
	{ prompt_id: "NIB_093", category: "Health & Daily Life", en: "My head is aching." },
	{ prompt_id: "NIB_094", category: "Health & Daily Life", en: "My stomach hurts." },
	{ prompt_id: "NIB_095", category: "Health & Daily Life", en: "I am feeling sick." },
	{ prompt_id: "NIB_096", category: "Health & Daily Life", en: "I am going to the hospital." },
	{ prompt_id: "NIB_097", category: "Health & Daily Life", en: "Take your medicine." },
	{ prompt_id: "NIB_098", category: "Health & Daily Life", en: "I am tired, I need to rest." },
	{ prompt_id: "NIB_099", category: "Health & Daily Life", en: "Wash your hands before eating." },
	{ prompt_id: "NIB_100", category: "Health & Daily Life", en: "Sweep the compound." },
	{ prompt_id: "NIB_101", category: "Health & Daily Life", en: "Close the door." },
	{ prompt_id: "NIB_102", category: "Health & Daily Life", en: "Open the window." },
	{ prompt_id: "NIB_103", category: "Health & Daily Life", en: "Speak slowly so I can understand." },
	{ prompt_id: "NIB_104", category: "Health & Daily Life", en: "I do not understand what you saprompt_id." },
	{ prompt_id: "NIB_105", category: "Health & Daily Life", en: "Yes, that is true." },
	{ prompt_id: "NIB_106", category: "Health & Daily Life", en: "No, it is not like that." },
	{ prompt_id: "NIB_107", category: "Health & Daily Life", en: "I love speaking our language." },
	{ prompt_id: "NIB_108", category: "Health & Daily Life", en: "Teach the children our mother tongue." },
	{ prompt_id: "NIB_109", category: "Health & Daily Life", en: "Call me on the phone later." },
	{ prompt_id: "NIB_110", category: "Health & Daily Life", en: "Thank you for helping me today." },
	{prompt_id: "NUM-001", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "one"},
	{prompt_id: "NUM-002", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "two"},
	{prompt_id: "NUM-003", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "three"},
	{prompt_id: "NUM-004", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "four"},
	{prompt_id: "NUM-005", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "five"},
	{prompt_id: "NUM-006", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "six"},
	{prompt_id: "NUM-007", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "seven"},
	{prompt_id: "NUM-008", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "eight"},
	{prompt_id: "NUM-009", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "nine"},
	{prompt_id: "NUM-010", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "ten"},
	{prompt_id: "NUM-011", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "eleven"},
	{prompt_id: "NUM-012", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "twelve"},
	{prompt_id: "NUM-013", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "thirteen"},
	{prompt_id: "NUM-014", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "fourteen"},
	{prompt_id: "NUM-015", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "fifteen"},
	{prompt_id: "NUM-016", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "sixteen"},
	{prompt_id: "NUM-017", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "seventeen"},
	{prompt_id: "NUM-018", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "eighteen"},
	{prompt_id: "NUM-019", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "nineteen"},
	{prompt_id: "NUM-020", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "twenty"},
	{prompt_id: "NUM-021", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "twenty-one"},
	{prompt_id: "NUM-022", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "thirty"},
	{prompt_id: "NUM-023", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "thirty-two"},
	{prompt_id: "NUM-024", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "forty"},
	{prompt_id: "NUM-025", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "forty-three"},
	{prompt_id: "NUM-026", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "fifty"},
	{prompt_id: "NUM-027", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "sixty"},
	{prompt_id: "NUM-028", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "seventy"},
	{prompt_id: "NUM-029", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "eighty"},
	{prompt_id: "NUM-030", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", en: "ninety"},
	{prompt_id: "NUM-031", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "one hundred"},
	{prompt_id: "NUM-032", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "nine hundred"},
	{prompt_id: "NUM-033", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "one thousand"},
	{prompt_id: "NUM-034", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "twenty thousand"},
	{prompt_id: "NUM-035", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "three hundred thousand"},
	{prompt_id: "NUM-036", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "one million"},
	{prompt_id: "NUM-037", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "two billion"},
	{prompt_id: "NUM-038", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", en: "three trillion"},
	{prompt_id: "ORD-001", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "first"},
	{prompt_id: "ORD-002", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "second"},
	{prompt_id: "ORD-003", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "third"},
	{prompt_id: "ORD-004", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "fourth"},
	{prompt_id: "ORD-005", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "fifth"},
	{prompt_id: "ORD-006", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "sixth"},
	{prompt_id: "ORD-007", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "seventh"},
	{prompt_id: "ORD-008", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "eighth"},
	{prompt_id: "ORD-009", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "ninth"},
	{prompt_id: "ORD-010", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "tenth"},
	{prompt_id: "ORD-011", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "eleventh"},
	{prompt_id: "ORD-012", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "twelfth"},
	{prompt_id: "ORD-013", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "thirteenth"},
	{prompt_id: "ORD-014", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "fourteenth"},
	{prompt_id: "ORD-015", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "fifteenth"},
	{prompt_id: "ORD-016", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "sixteenth"},
	{prompt_id: "ORD-017", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "seventeenth"},
	{prompt_id: "ORD-018", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "eighteenth"},
	{prompt_id: "ORD-019", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "nineteenth"},
	{prompt_id: "ORD-020", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "twentieth"},
	{prompt_id: "ORD-021", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "twenty-first"},
	{prompt_id: "ORD-022", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "thirtieth"},
	{prompt_id: "ORD-023", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "thirty-second"},
	{prompt_id: "ORD-024", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "fortieth"},
	{prompt_id: "ORD-025", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "forty-third"},
	{prompt_id: "ORD-026", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "fiftieth"},
	{prompt_id: "ORD-027", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "sixtieth"},
	{prompt_id: "ORD-028", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "seventieth"},
	{prompt_id: "ORD-029", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "eightieth"},
	{prompt_id: "ORD-030", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", en: "ninetieth"},
	{prompt_id: "ORD-031", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "one hundredth"},
	{prompt_id: "ORD-032", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "nine hundredth"},
	{prompt_id: "ORD-033", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "one thousandth"},
	{prompt_id: "ORD-034", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "twenty thousandth"},
	{prompt_id: "ORD-035", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "three hundred thousandth"},
	{prompt_id: "ORD-036", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "one millionth"},
	{prompt_id: "ORD-037", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "two billionth"},
	{prompt_id: "ORD-038", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", en: "three trillionth"},
	{prompt_id: "KIN-001", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "mother"},
	{prompt_id: "KIN-002", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "father"},
	{prompt_id: "KIN-003", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "parents"},
	{prompt_id: "KIN-004", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "son"},
	{prompt_id: "KIN-005", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "daughter"},
	{prompt_id: "KIN-006", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "child"},
	{prompt_id: "KIN-007", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "children"},
	{prompt_id: "KIN-008", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "brother"},
	{prompt_id: "KIN-009", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "sister"},
	{prompt_id: "KIN-010", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "elder brother"},
	{prompt_id: "KIN-011", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "younger brother"},
	{prompt_id: "KIN-012", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "elder sister"},
	{prompt_id: "KIN-013", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "younger sister"},
	{prompt_id: "KIN-014", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "sibling"},
	{prompt_id: "KIN-015", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "grandmother"},
	{prompt_id: "KIN-016", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "grandfather"},
	{prompt_id: "KIN-017", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "grandparents"},
	{prompt_id: "KIN-018", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "grandson"},
	{prompt_id: "KIN-019", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "granddaughter"},
	{prompt_id: "KIN-020", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "grandchild"},
	{prompt_id: "KIN-021", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "aunt"},
	{prompt_id: "KIN-022", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "uncle"},
	{prompt_id: "KIN-023", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "maternal aunt"},
	{prompt_id: "KIN-024", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "paternal aunt"},
	{prompt_id: "KIN-025", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "maternal uncle"},
	{prompt_id: "KIN-026", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", en: "paternal uncle"},
	{prompt_id: "KIN-027", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "niece"},
	{prompt_id: "KIN-028", template_id: "TPL-KINSHIP", category: "Family", type: "word", en: "nephew"}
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
  ...loadJsonl("./numbers_cardinal.jsonl"),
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
