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
	{ prompt_id: "NIB_001", category: "Greetings", text: "Good morning." },
	{ prompt_id: "NIB_002", category: "Greetings", text: "Good afternoon." },
	{ prompt_id: "NIB_003", category: "Greetings", text: "Good evening." },
	{ prompt_id: "NIB_004", category: "Greetings", text: "Welcome home." },
	{ prompt_id: "NIB_005", category: "Greetings", text: "How are you doing?" },
	{ prompt_id: "NIB_006", category: "Greetings", text: "I am doing well, thank God." },
	{ prompt_id: "NIB_007", category: "Greetings", text: "How are the people at home?" },
	{ prompt_id: "NIB_008", category: "Greetings", text: "How is your work going?" },
	{ prompt_id: "NIB_009", category: "Greetings", text: "Well done." },
	{ prompt_id: "NIB_010", category: "Greetings", text: "Thank you very much." },
	{ prompt_id: "NIB_011", category: "Greetings", text: "Please forgive me." },
	{ prompt_id: "NIB_012", category: "Greetings", text: "Safe journey." },
	{ prompt_id: "NIB_013", category: "Greetings", text: "May God bless you." },
	{ prompt_id: "NIB_014", category: "Greetings", text: "Sleep well until tomorrow." },
	{ prompt_id: "NIB_015", category: "Greetings", text: "It has been a long time since we saw each other." },
	{ prompt_id: "NIB_016", category: "Numbers & Time", text: "One, two, three, four, five." },
	{ prompt_id: "NIB_017", category: "Numbers & Time", text: "Six, seven, eight, nine, ten." },
	{ prompt_id: "NIB_018", category: "Numbers & Time", text: "Twenty." },
	{ prompt_id: "NIB_019", category: "Numbers & Time", text: "Fifty." },
	{ prompt_id: "NIB_020", category: "Numbers & Time", text: "One hundred." },
	{ prompt_id: "NIB_021", category: "Numbers & Time", text: "One thousand naira." },
	{ prompt_id: "NIB_022", category: "Numbers & Time", text: "Today." },
	{ prompt_id: "NIB_023", category: "Numbers & Time", text: "Yesterday." },
	{ prompt_id: "NIB_024", category: "Numbers & Time", text: "Tomorrow morning." },
	{ prompt_id: "NIB_025", category: "Numbers & Time", text: "In the afternoon when the sun is hot." },
	{ prompt_id: "NIB_026", category: "Numbers & Time", text: "At night." },
	{ prompt_id: "NIB_027", category: "Numbers & Time", text: "What time is it?" },
	{ prompt_id: "NIB_028", category: "Numbers & Time", text: "Market day is tomorrow." },
	{ prompt_id: "NIB_029", category: "Numbers & Time", text: "Give me just a little bit." },
	{ prompt_id: "NIB_030", category: "Numbers & Time", text: "They are very many." },
	{ prompt_id: "NIB_031", category: "Family & Community", text: "My father." },
	{ prompt_id: "NIB_032", category: "Family & Community", text: "My mother." },
	{ prompt_id: "NIB_033", category: "Family & Community", text: "My child." },
	{ prompt_id: "NIB_034", category: "Family & Community", text: "My older sibling." },
	{ prompt_id: "NIB_035", category: "Family & Community", text: "My younger sibling." },
	{ prompt_id: "NIB_036", category: "Family & Community", text: "Husband and wife." },
	{ prompt_id: "NIB_037", category: "Family & Community", text: "The elders of the village." },
	{ prompt_id: "NIB_038", category: "Family & Community", text: "The village king / traditional ruler." },
	{ prompt_id: "NIB_039", category: "Family & Community", text: "What is your name?" },
	{ prompt_id: "NIB_040", category: "Family & Community", text: "Which village are you from?" },
	{ prompt_id: "NIB_041", category: "Family & Community", text: "I am from Imiegba." },
	{ prompt_id: "NIB_042", category: "Family & Community", text: "I am from prompt_iddo." },
	{ prompt_id: "NIB_043", category: "Family & Community", text: "I am from Okpekpe." },
	{ prompt_id: "NIB_044", category: "Family & Community", text: "We are all one family." },
	{ prompt_id: "NIB_045", category: "Family & Community", text: "Respect your elders." },
	{ prompt_id: "NIB_046", category: "Food & Cooking", text: "Drinking water." },
	{ prompt_id: "NIB_047", category: "Food & Cooking", text: "I am hungry." },
	{ prompt_id: "NIB_048", category: "Food & Cooking", text: "I am thirsty, please give me water." },
	{ prompt_id: "NIB_049", category: "Food & Cooking", text: "Come and eat food." },
	{ prompt_id: "NIB_050", category: "Food & Cooking", text: "Pounded yam and soup." },
	{ prompt_id: "NIB_051", category: "Food & Cooking", text: "Garri and groundnut." },
	{ prompt_id: "NIB_052", category: "Food & Cooking", text: "Palm oil." },
	{ prompt_id: "NIB_053", category: "Food & Cooking", text: "Salt and pepper." },
	{ prompt_id: "NIB_054", category: "Food & Cooking", text: "Meat and fish." },
	{ prompt_id: "NIB_055", category: "Food & Cooking", text: "Roasted corn and pear." },
	{ prompt_id: "NIB_056", category: "Food & Cooking", text: "Palm wine." },
	{ prompt_id: "NIB_057", category: "Food & Cooking", text: "Kola nut." },
	{ prompt_id: "NIB_058", category: "Food & Cooking", text: "The food is very sweet and delicious." },
	{ prompt_id: "NIB_059", category: "Food & Cooking", text: "She is cooking in the kitchen." },
	{ prompt_id: "NIB_060", category: "Food & Cooking", text: "Fetch firewood to make a fire." },
	{ prompt_id: "NIB_061", category: "Farming & Nature", text: "I am going to the farm." },
	{ prompt_id: "NIB_062", category: "Farming & Nature", text: "Yam, cassava, and cocoyam." },
	{ prompt_id: "NIB_063", category: "Farming & Nature", text: "Maize and beans." },
	{ prompt_id: "NIB_064", category: "Farming & Nature", text: "Cutlass and hoe." },
	{ prompt_id: "NIB_065", category: "Farming & Nature", text: "The rain is falling heavily." },
	{ prompt_id: "NIB_066", category: "Farming & Nature", text: "The sun is shining brightly." },
	{ prompt_id: "NIB_067", category: "Farming & Nature", text: "Harmattan wind and dust." },
	{ prompt_id: "NIB_068", category: "Farming & Nature", text: "Hills and rocks." },
	{ prompt_id: "NIB_069", category: "Farming & Nature", text: "Stream and river." },
	{ prompt_id: "NIB_070", category: "Farming & Nature", text: "Forest and trees." },
	{ prompt_id: "NIB_071", category: "Farming & Nature", text: "Goat, chicken, and dog." },
	{ prompt_id: "NIB_072", category: "Farming & Nature", text: "It is time to plant the seeds." },
	{ prompt_id: "NIB_073", category: "Farming & Nature", text: "We are harvesting crops today." },
	{ prompt_id: "NIB_074", category: "Farming & Nature", text: "The road to the farm is muddy." },
	{ prompt_id: "NIB_075", category: "Farming & Nature", text: "Be careful of snakes in the bush." },
	{ prompt_id: "NIB_076", category: "Market & Travel", text: "I am going to the market." },
	{ prompt_id: "NIB_077", category: "Market & Travel", text: "How much does this cost?" },
	{ prompt_id: "NIB_078", category: "Market & Travel", text: "It is too expensive, please reduce the price." },
	{ prompt_id: "NIB_079", category: "Market & Travel", text: "I want to buy tomatoes and onions." },
	{ prompt_id: "NIB_080", category: "Market & Travel", text: "Give me my change." },
	{ prompt_id: "NIB_081", category: "Market & Travel", text: "I do not have money right now." },
	{ prompt_id: "NIB_082", category: "Market & Travel", text: "Where are you going?" },
	{ prompt_id: "NIB_083", category: "Market & Travel", text: "I am going to Auchi." },
	{ prompt_id: "NIB_084", category: "Market & Travel", text: "Turn left at the junction." },
	{ prompt_id: "NIB_085", category: "Market & Travel", text: "Go straight ahead." },
	{ prompt_id: "NIB_086", category: "Market & Travel", text: "It is very far from here." },
	{ prompt_id: "NIB_087", category: "Market & Travel", text: "It is close by." },
	{ prompt_id: "NIB_088", category: "Market & Travel", text: "Wait for me at the roadsprompt_ide." },
	{ prompt_id: "NIB_089", category: "Market & Travel", text: "The motorcycle is coming." },
	{ prompt_id: "NIB_090", category: "Market & Travel", text: "Enter the house and sit down." },
	{ prompt_id: "NIB_091", category: "Health & Daily Life", text: "Head, eyes, ears, and mouth." },
	{ prompt_id: "NIB_092", category: "Health & Daily Life", text: "Hands and legs." },
	{ prompt_id: "NIB_093", category: "Health & Daily Life", text: "My head is aching." },
	{ prompt_id: "NIB_094", category: "Health & Daily Life", text: "My stomach hurts." },
	{ prompt_id: "NIB_095", category: "Health & Daily Life", text: "I am feeling sick." },
	{ prompt_id: "NIB_096", category: "Health & Daily Life", text: "I am going to the hospital." },
	{ prompt_id: "NIB_097", category: "Health & Daily Life", text: "Take your medicine." },
	{ prompt_id: "NIB_098", category: "Health & Daily Life", text: "I am tired, I need to rest." },
	{ prompt_id: "NIB_099", category: "Health & Daily Life", text: "Wash your hands before eating." },
	{ prompt_id: "NIB_100", category: "Health & Daily Life", text: "Sweep the compound." },
	{ prompt_id: "NIB_101", category: "Health & Daily Life", text: "Close the door." },
	{ prompt_id: "NIB_102", category: "Health & Daily Life", text: "Open the window." },
	{ prompt_id: "NIB_103", category: "Health & Daily Life", text: "Speak slowly so I can understand." },
	{ prompt_id: "NIB_104", category: "Health & Daily Life", text: "I do not understand what you saprompt_id." },
	{ prompt_id: "NIB_105", category: "Health & Daily Life", text: "Yes, that is true." },
	{ prompt_id: "NIB_106", category: "Health & Daily Life", text: "No, it is not like that." },
	{ prompt_id: "NIB_107", category: "Health & Daily Life", text: "I love speaking our language." },
	{ prompt_id: "NIB_108", category: "Health & Daily Life", text: "Teach the children our mother tongue." },
	{ prompt_id: "NIB_109", category: "Health & Daily Life", text: "Call me on the phone later." },
	{ prompt_id: "NIB_110", category: "Health & Daily Life", text: "Thank you for helping me today." },
	{prompt_id: "NUM-001", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "one"},
	{prompt_id: "NUM-002", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "two"},
	{prompt_id: "NUM-003", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "three"},
	{prompt_id: "NUM-004", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "four"},
	{prompt_id: "NUM-005", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "five"},
	{prompt_id: "NUM-006", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "six"},
	{prompt_id: "NUM-007", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "seven"},
	{prompt_id: "NUM-008", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "eight"},
	{prompt_id: "NUM-009", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "nine"},
	{prompt_id: "NUM-010", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "ten"},
	{prompt_id: "NUM-011", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "eleven"},
	{prompt_id: "NUM-012", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "twelve"},
	{prompt_id: "NUM-013", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "thirteen"},
	{prompt_id: "NUM-014", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "fourteen"},
	{prompt_id: "NUM-015", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "fifteen"},
	{prompt_id: "NUM-016", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "sixteen"},
	{prompt_id: "NUM-017", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "seventeen"},
	{prompt_id: "NUM-018", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "eighteen"},
	{prompt_id: "NUM-019", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "nineteen"},
	{prompt_id: "NUM-020", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "twenty"},
	{prompt_id: "NUM-021", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "twenty-one"},
	{prompt_id: "NUM-022", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "thirty"},
	{prompt_id: "NUM-023", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "thirty-two"},
	{prompt_id: "NUM-024", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "forty"},
	{prompt_id: "NUM-025", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "forty-three"},
	{prompt_id: "NUM-026", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "fifty"},
	{prompt_id: "NUM-027", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "sixty"},
	{prompt_id: "NUM-028", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "seventy"},
	{prompt_id: "NUM-029", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "eighty"},
	{prompt_id: "NUM-030", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "word", text: "ninety"},
	{prompt_id: "NUM-031", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "one hundred"},
	{prompt_id: "NUM-032", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "nine hundred"},
	{prompt_id: "NUM-033", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "one thousand"},
	{prompt_id: "NUM-034", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "twenty thousand"},
	{prompt_id: "NUM-035", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "three hundred thousand"},
	{prompt_id: "NUM-036", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "one million"},
	{prompt_id: "NUM-037", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "two billion"},
	{prompt_id: "NUM-038", template_id: "TPL-NUM-CARDINAL", category:"Numbers", type: "phrase", text: "three trillion"},
	{prompt_id: "ORD-001", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "first"},
	{prompt_id: "ORD-002", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "second"},
	{prompt_id: "ORD-003", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "third"},
	{prompt_id: "ORD-004", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "fourth"},
	{prompt_id: "ORD-005", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "fifth"},
	{prompt_id: "ORD-006", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "sixth"},
	{prompt_id: "ORD-007", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "seventh"},
	{prompt_id: "ORD-008", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "eighth"},
	{prompt_id: "ORD-009", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "ninth"},
	{prompt_id: "ORD-010", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "tenth"},
	{prompt_id: "ORD-011", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "eleventh"},
	{prompt_id: "ORD-012", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "twelfth"},
	{prompt_id: "ORD-013", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "thirteenth"},
	{prompt_id: "ORD-014", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "fourteenth"},
	{prompt_id: "ORD-015", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "fifteenth"},
	{prompt_id: "ORD-016", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "sixteenth"},
	{prompt_id: "ORD-017", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "seventeenth"},
	{prompt_id: "ORD-018", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "eighteenth"},
	{prompt_id: "ORD-019", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "nineteenth"},
	{prompt_id: "ORD-020", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "twentieth"},
	{prompt_id: "ORD-021", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "twenty-first"},
	{prompt_id: "ORD-022", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "thirtieth"},
	{prompt_id: "ORD-023", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "thirty-second"},
	{prompt_id: "ORD-024", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "fortieth"},
	{prompt_id: "ORD-025", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "forty-third"},
	{prompt_id: "ORD-026", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "fiftieth"},
	{prompt_id: "ORD-027", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "sixtieth"},
	{prompt_id: "ORD-028", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "seventieth"},
	{prompt_id: "ORD-029", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "eightieth"},
	{prompt_id: "ORD-030", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "word", text: "ninetieth"},
	{prompt_id: "ORD-031", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "one hundredth"},
	{prompt_id: "ORD-032", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "nine hundredth"},
	{prompt_id: "ORD-033", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "one thousandth"},
	{prompt_id: "ORD-034", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "twenty thousandth"},
	{prompt_id: "ORD-035", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "three hundred thousandth"},
	{prompt_id: "ORD-036", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "one millionth"},
	{prompt_id: "ORD-037", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "two billionth"},
	{prompt_id: "ORD-038", template_id: "TPL-NUM-ORDINAL", category:"Numbers", type: "phrase", text: "three trillionth"},
	{prompt_id: "KIN-001", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "mother"},
	{prompt_id: "KIN-002", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "father"},
	{prompt_id: "KIN-003", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "parents"},
	{prompt_id: "KIN-004", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "son"},
	{prompt_id: "KIN-005", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "daughter"},
	{prompt_id: "KIN-006", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "child"},
	{prompt_id: "KIN-007", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "children"},
	{prompt_id: "KIN-008", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "brother"},
	{prompt_id: "KIN-009", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "sister"},
	{prompt_id: "KIN-010", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "elder brother"},
	{prompt_id: "KIN-011", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "younger brother"},
	{prompt_id: "KIN-012", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "elder sister"},
	{prompt_id: "KIN-013", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "younger sister"},
	{prompt_id: "KIN-014", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "sibling"},
	{prompt_id: "KIN-015", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "grandmother"},
	{prompt_id: "KIN-016", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "grandfather"},
	{prompt_id: "KIN-017", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "grandparents"},
	{prompt_id: "KIN-018", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "grandson"},
	{prompt_id: "KIN-019", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "granddaughter"},
	{prompt_id: "KIN-020", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "grandchild"},
	{prompt_id: "KIN-021", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "aunt"},
	{prompt_id: "KIN-022", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "uncle"},
	{prompt_id: "KIN-023", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "maternal aunt"},
	{prompt_id: "KIN-024", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "paternal aunt"},
	{prompt_id: "KIN-025", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "maternal uncle"},
	{prompt_id: "KIN-026", template_id: "TPL-KINSHIP", category: "Family", type: "phrase", text: "paternal uncle"},
	{prompt_id: "KIN-027", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "niece"},
	{prompt_id: "KIN-028", template_id: "TPL-KINSHIP", category: "Family", type: "word", text: "nephew"}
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
