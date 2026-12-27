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
    "en": "mother",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-001",
    "type": "word"
  },
  {
    "en": "father",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-002",
    "type": "word"
  },
  {
    "en": "parents",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-003",
    "type": "word"
  },
  {
    "en": "son",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-004",
    "type": "word"
  },
  {
    "en": "daughter",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-005",
    "type": "word"
  },
  {
    "en": "child",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-006",
    "type": "word"
  },
  {
    "en": "children",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-007",
    "type": "word"
  },
  {
    "en": "brother",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-008",
    "type": "word"
  },
  {
    "en": "sister",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-009",
    "type": "word"
  },
  {
    "en": "elder brother",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-010",
    "type": "phrase"
  },
  {
    "en": "younger brother",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-011",
    "type": "phrase"
  },
  {
    "en": "elder sister",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-012",
    "type": "phrase"
  },
  {
    "en": "younger sister",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-013",
    "type": "phrase"
  },
  {
    "en": "sibling",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-014",
    "type": "word"
  },
  {
    "en": "grandmother",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-015",
    "type": "word"
  },
  {
    "en": "grandfather",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-016",
    "type": "word"
  },
  {
    "en": "grandparents",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-017",
    "type": "word"
  },
  {
    "en": "grandson",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-018",
    "type": "word"
  },
  {
    "en": "granddaughter",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-019",
    "type": "word"
  },
  {
    "en": "grandchild",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-020",
    "type": "word"
  },
  {
    "en": "aunt",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-021",
    "type": "word"
  },
  {
    "en": "uncle",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-022",
    "type": "word"
  },
  {
    "en": "maternal aunt",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-023",
    "type": "phrase"
  },
  {
    "en": "paternal aunt",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-024",
    "type": "phrase"
  },
  {
    "en": "maternal uncle",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-025",
    "type": "phrase"
  },
  {
    "en": "paternal uncle",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-026",
    "type": "phrase"
  },
  {
    "en": "niece",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-027",
    "type": "word"
  },
  {
    "en": "nephew",
    "template_id": "TPL-KINSHIP",
    "category": "Family & Community",
    "prompt_id": "KIN-028",
    "type": "word"
  },
  {
    "en": "Good morning.",
    "category": "Greetings",
    "prompt_id": "NIB_001",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Good afternoon.",
    "category": "Greetings",
    "prompt_id": "NIB_002",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Good evening.",
    "category": "Greetings",
    "prompt_id": "NIB_003",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Welcome home.",
    "category": "Greetings",
    "prompt_id": "NIB_004",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "How are you doing?",
    "category": "Greetings",
    "prompt_id": "NIB_005",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "I am doing well, thank God.",
    "category": "Greetings",
    "prompt_id": "NIB_006",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "How are the people at home?",
    "category": "Greetings",
    "prompt_id": "NIB_007",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "How is your work going?",
    "category": "Greetings",
    "prompt_id": "NIB_008",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Well done.",
    "category": "Greetings",
    "prompt_id": "NIB_009",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Thank you very much.",
    "category": "Greetings",
    "prompt_id": "NIB_010",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Please forgive me.",
    "category": "Greetings",
    "prompt_id": "NIB_011",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "Safe journey.",
    "category": "Greetings",
    "prompt_id": "NIB_012",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "May God bless you.",
    "category": "Greetings",
    "prompt_id": "NIB_013",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "category": "Greetings",
    "prompt_id": "NIB_014",
    "type": "sentence",
    "template_id": "TPL-GRT",
    "en": "Sleep well."
  },
  {
    "en": "It has been a long time since we saw each other.",
    "category": "Greetings",
    "prompt_id": "NIB_015",
    "type": "sentence",
    "template_id": "TPL-GRT"
  },
  {
    "en": "One, two, three, four, five.",
    "category": "Numbers & Time",
    "prompt_id": "NIB_016",
    "type": "phrase",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "en": "Six, seven, eight, nine, ten.",
    "category": "Numbers & Time",
    "prompt_id": "NIB_017",
    "type": "phrase",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "en": "Twenty.",
    "category": "Numbers & Time",
    "prompt_id": "NIB_018",
    "type": "phrase",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_019",
    "type": "word",
    "en": "Fifty",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_020",
    "en": "One hundred",
    "template_id": "TPL-NUM-TIME",
    "type": "phrase"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_021",
    "type": "phrase",
    "en": "One thousand naira",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_022",
    "en": "Today",
    "template_id": "TPL-NUM-TIME",
    "type": "word"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_023",
    "en": "Yesterday",
    "type": "word",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_024",
    "en": "Tomorrow morning",
    "template_id": "TPL-NUM-TIME",
    "type": "phrase"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_025",
    "type": "phrase",
    "en": "In the afternoon when the sun is hot",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_026",
    "template_id": "TPL-NUM-TIME",
    "en": "At night",
    "type": "phrase"
  },
  {
    "en": "What time is it?",
    "category": "Numbers & Time",
    "prompt_id": "NIB_027",
    "type": "sentence",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "en": "Market day is tomorrow.",
    "category": "Numbers & Time",
    "prompt_id": "NIB_028",
    "type": "sentence",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "NIB_029",
    "type": "sentence",
    "template_id": "TPL-NUM-TIME",
    "en": "Give me just a little bit of time."
  },
  {
    "en": "They are very many.",
    "category": "Numbers & Time",
    "prompt_id": "NIB_030",
    "type": "sentence",
    "template_id": "TPL-NUM-TIME"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_031",
    "en": "My father",
    "type": "phrase",
    "template_id": "TPL-KINSHIP"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_032",
    "en": "My mother",
    "type": "phrase",
    "template_id": "TPL-KINSHIP"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_033",
    "en": "My child",
    "type": "phrase",
    "template_id": "TPL-KINSHIP"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_034",
    "template_id": "TPL-KINSHIP",
    "en": "My older sibling",
    "type": "phrase"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_035",
    "template_id": "TPL-KINSHIP",
    "en": "My younger sibling",
    "type": "phrase"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_036",
    "en": "Husband and wife",
    "template_id": "TPL-KINSHIP",
    "type": "phrase"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_037",
    "en": "The elders of the village",
    "template_id": "TPL-KINSHIP",
    "type": "phrase"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_038",
    "type": "phrase",
    "en": "The village traditional ruler.",
    "template_id": "TPL-KINSHIP"
  },
  {
    "en": "What is your name?",
    "category": "Family & Community",
    "prompt_id": "NIB_039",
    "type": "sentence",
    "template_id": "TPL-KINSHIP"
  },
  {
    "en": "Which village are you from?",
    "category": "Family & Community",
    "prompt_id": "NIB_040",
    "type": "sentence",
    "template_id": "TPL-KINSHIP"
  },
  {
    "en": "I am from Imiegba.",
    "category": "Family & Community",
    "prompt_id": "NIB_041",
    "type": "sentence",
    "template_id": "TPL-KINSHIP"
  },
  {
    "category": "Family & Community",
    "prompt_id": "NIB_042",
    "type": "sentence",
    "en": "I am from Imiakebu.",
    "template_id": "TPL-KINSHIP"
  },
  {
    "en": "I am from Okpekpe.",
    "category": "Family & Community",
    "prompt_id": "NIB_043",
    "type": "sentence",
    "template_id": "TPL-KINSHIP"
  },
  {
    "en": "We are all one Family & Community.",
    "category": "Family & Community",
    "prompt_id": "NIB_044",
    "type": "sentence",
    "template_id": "TPL-KINSHIP"
  },
  {
    "en": "Respect your elders.",
    "category": "Family & Community",
    "prompt_id": "NIB_045",
    "type": "sentence",
    "template_id": "TPL-KINSHIP"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_046",
    "type": "phrase",
    "template_id": "TPL-FOOD-COOK",
    "en": "Drinking water"
  },
  {
    "en": "I am hungry.",
    "category": "Food & Cooking",
    "prompt_id": "NIB_047",
    "type": "sentence",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "en": "I am thirsty, please give me water.",
    "category": "Food & Cooking",
    "prompt_id": "NIB_048",
    "type": "sentence",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "en": "Come and eat food.",
    "category": "Food & Cooking",
    "prompt_id": "NIB_049",
    "type": "sentence",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_050",
    "en": "Pounded yam and groundnut soup",
    "type": "phrase",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_051",
    "en": "Garri and groundnut",
    "template_id": "TPL-FOOD-COOK",
    "type": "phrase"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_052",
    "en": "Palm oil",
    "type": "phrase",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_053",
    "en": "Salt and pepper",
    "template_id": "TPL-FOOD-COOK",
    "type": "phrase"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_054",
    "en": "Meat and fish",
    "template_id": "TPL-FOOD-COOK",
    "type": "phrase"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_055",
    "en": "Roasted corn and pear",
    "template_id": "TPL-FOOD-COOK",
    "type": "phrase"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_056",
    "en": "Palm wine",
    "template_id": "TPL-FOOD-COOK",
    "type": "phrase"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_057",
    "en": "Kola nut",
    "template_id": "TPL-FOOD-COOK",
    "type": "phrase"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "NIB_058",
    "type": "sentence",
    "en": "The food is delicious.",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "en": "She is cooking in the kitchen.",
    "category": "Food & Cooking",
    "prompt_id": "NIB_059",
    "type": "sentence",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "en": "Fetch firewood to make a fire.",
    "category": "Food & Cooking",
    "prompt_id": "NIB_060",
    "type": "sentence",
    "template_id": "TPL-FOOD-COOK"
  },
  {
    "en": "I am going to the farm.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_061",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_062",
    "template_id": "TPL-FARM",
    "en": "Yam, cassava, and cocoyam",
    "type": "phrase"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_063",
    "en": "Maize and beans",
    "template_id": "TPL-FARM",
    "type": "phrase"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_064",
    "en": "Cutlass and hoe",
    "type": "phrase",
    "template_id": "TPL-FARM"
  },
  {
    "en": "The rain is falling heavily.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_065",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "en": "The sun is shining brightly.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_066",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_067",
    "en": "Harmattan wind and dust",
    "template_id": "TPL-FARM",
    "type": "phrase"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_068",
    "en": "Hills and rocks",
    "template_id": "TPL-FARM",
    "type": "phrase"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_069",
    "en": "Stream and river",
    "template_id": "TPL-FARM",
    "type": "phrase"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_070",
    "en": "Forest and trees",
    "template_id": "TPL-FARM",
    "type": "phrase"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "NIB_071",
    "en": "Goat, chicken, and dog",
    "template_id": "TPL-FARM",
    "type": "phrase"
  },
  {
    "en": "It is time to plant the seeds.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_072",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "en": "We are harvesting crops today.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_073",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "en": "The road to the farm is muddy.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_074",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "en": "Be careful of snakes in the bush.",
    "category": "Farming & Nature",
    "prompt_id": "NIB_075",
    "type": "sentence",
    "template_id": "TPL-FARM"
  },
  {
    "en": "I am going to the market.",
    "category": "Market & Trade",
    "prompt_id": "NIB_076",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "How much does this cost?",
    "category": "Market & Trade",
    "prompt_id": "NIB_077",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "It is too expensive, please reduce the price.",
    "category": "Market & Trade",
    "prompt_id": "NIB_078",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "I want to buy tomatoes and onions.",
    "category": "Market & Trade",
    "prompt_id": "NIB_079",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "Give me my change.",
    "category": "Market & Trade",
    "prompt_id": "NIB_080",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "I do not have money right now.",
    "category": "Market & Trade",
    "prompt_id": "NIB_081",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "Where are you going?",
    "category": "Travel & Transport",
    "prompt_id": "NIB_082",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "I am going to Auchi.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_083",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "Turn left at the junction.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_084",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "Go straight ahead.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_085",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "It is very far from here.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_086",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "It is close by.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_087",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "category": "Travel & Transport",
    "prompt_id": "NIB_088",
    "type": "sentence",
    "en": "Wait for me at the roadside.",
    "template_id": "TPL-MKT"
  },
  {
    "en": "The motorcycle is coming.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_089",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "en": "Enter the house and sit down.",
    "category": "Travel & Transport",
    "prompt_id": "NIB_090",
    "type": "sentence",
    "template_id": "TPL-MKT"
  },
  {
    "category": "Health & Body",
    "prompt_id": "NIB_091",
    "template_id": "TPL-HLT",
    "en": "Head, eyes, ears, and mouth",
    "type": "phrase"
  },
  {
    "category": "Health & Body",
    "prompt_id": "NIB_092",
    "en": "Hands and legs",
    "type": "phrase",
    "template_id": "TPL-HLT"
  },
  {
    "en": "My head is aching.",
    "category": "Health & Body",
    "prompt_id": "NIB_093",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "My stomach hurts.",
    "category": "Health & Body",
    "prompt_id": "NIB_094",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "I am feeling sick.",
    "category": "Health & Body",
    "prompt_id": "NIB_095",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "I am going to the hospital.",
    "category": "Health & Body",
    "prompt_id": "NIB_096",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Take your medicine.",
    "category": "Health & Body",
    "prompt_id": "NIB_097",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "I am tired, I need to rest.",
    "category": "Health & Body",
    "prompt_id": "NIB_098",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Wash your hands before eating.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_099",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Sweep the compound.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_100",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Close the door.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_101",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Open the window.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_102",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Speak slowly so I can understand.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_103",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "category": "Daily Life & Home",
    "prompt_id": "NIB_104",
    "type": "sentence",
    "template_id": "TPL-HLT",
    "en": "I do not understand what you said."
  },
  {
    "en": "Yes, that is true.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_105",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "No, it is not like that.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_106",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "I love speaking our language.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_107",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Teach the children our mother tongue.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_108",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Call me on the phone later.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_109",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "Thank you for helping me today.",
    "category": "Daily Life & Home",
    "prompt_id": "NIB_110",
    "type": "sentence",
    "template_id": "TPL-HLT"
  },
  {
    "en": "one",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-001",
    "type": "word"
  },
  {
    "en": "two",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-002",
    "type": "word"
  },
  {
    "en": "three",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-003",
    "type": "word"
  },
  {
    "en": "four",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-004",
    "type": "word"
  },
  {
    "en": "five",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-005",
    "type": "word"
  },
  {
    "en": "six",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-006",
    "type": "word"
  },
  {
    "en": "seven",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-007",
    "type": "word"
  },
  {
    "en": "eight",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-008",
    "type": "word"
  },
  {
    "en": "nine",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-009",
    "type": "word"
  },
  {
    "en": "ten",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-010",
    "type": "word"
  },
  {
    "en": "eleven",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-011",
    "type": "word"
  },
  {
    "en": "twelve",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-012",
    "type": "word"
  },
  {
    "en": "thirteen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-013",
    "type": "word"
  },
  {
    "en": "fourteen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-014",
    "type": "word"
  },
  {
    "en": "fifteen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-015",
    "type": "word"
  },
  {
    "en": "sixteen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-016",
    "type": "word"
  },
  {
    "en": "seventeen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-017",
    "type": "word"
  },
  {
    "en": "eighteen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-018",
    "type": "word"
  },
  {
    "en": "nineteen",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-019",
    "type": "word"
  },
  {
    "en": "twenty",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-020",
    "type": "word"
  },
  {
    "en": "twenty-one",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-021",
    "type": "phrase"
  },
  {
    "en": "thirty",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-022",
    "type": "word"
  },
  {
    "en": "thirty-two",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-023",
    "type": "phrase"
  },
  {
    "en": "forty",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-024",
    "type": "word"
  },
  {
    "en": "forty-three",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-025",
    "type": "phrase"
  },
  {
    "en": "fifty",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-026",
    "type": "word"
  },
  {
    "en": "sixty",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-027",
    "type": "word"
  },
  {
    "en": "seventy",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-028",
    "type": "word"
  },
  {
    "en": "eighty",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-029",
    "type": "word"
  },
  {
    "en": "ninety",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-030",
    "type": "word"
  },
  {
    "en": "one hundred",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-031",
    "type": "phrase"
  },
  {
    "en": "nine hundred",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-032",
    "type": "phrase"
  },
  {
    "en": "one thousand",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-033",
    "type": "phrase"
  },
  {
    "en": "twenty thousand",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-034",
    "type": "phrase"
  },
  {
    "en": "three hundred thousand",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-035",
    "type": "phrase"
  },
  {
    "en": "one million",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-036",
    "type": "phrase"
  },
  {
    "en": "two billion",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-037",
    "type": "phrase"
  },
  {
    "en": "three trillion",
    "template_id": "TPL-NUM-CARDINAL",
    "category": "Numbers & Time",
    "prompt_id": "NUM-038",
    "type": "phrase"
  },
  {
    "en": "first",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-001",
    "type": "word"
  },
  {
    "en": "second",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-002",
    "type": "word"
  },
  {
    "en": "third",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-003",
    "type": "word"
  },
  {
    "en": "fourth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-004",
    "type": "word"
  },
  {
    "en": "fifth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-005",
    "type": "word"
  },
  {
    "en": "sixth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-006",
    "type": "word"
  },
  {
    "en": "seventh",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-007",
    "type": "word"
  },
  {
    "en": "eighth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-008",
    "type": "word"
  },
  {
    "en": "ninth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-009",
    "type": "word"
  },
  {
    "en": "tenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-010",
    "type": "word"
  },
  {
    "en": "eleventh",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-011",
    "type": "word"
  },
  {
    "en": "twelfth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-012",
    "type": "word"
  },
  {
    "en": "thirteenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-013",
    "type": "word"
  },
  {
    "en": "fourteenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-014",
    "type": "word"
  },
  {
    "en": "fifteenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-015",
    "type": "word"
  },
  {
    "en": "sixteenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-016",
    "type": "word"
  },
  {
    "en": "seventeenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-017",
    "type": "word"
  },
  {
    "en": "eighteenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-018",
    "type": "word"
  },
  {
    "en": "nineteenth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-019",
    "type": "word"
  },
  {
    "en": "twentieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-020",
    "type": "word"
  },
  {
    "en": "twenty-first",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-021",
    "type": "phrase"
  },
  {
    "en": "thirtieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-022",
    "type": "word"
  },
  {
    "en": "thirty-second",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-023",
    "type": "phrase"
  },
  {
    "en": "fortieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-024",
    "type": "word"
  },
  {
    "en": "forty-third",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-025",
    "type": "phrase"
  },
  {
    "en": "fiftieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-026",
    "type": "word"
  },
  {
    "en": "sixtieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-027",
    "type": "word"
  },
  {
    "en": "seventieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-028",
    "type": "word"
  },
  {
    "en": "eightieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-029",
    "type": "word"
  },
  {
    "en": "ninetieth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-030",
    "type": "word"
  },
  {
    "en": "one hundredth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-031",
    "type": "phrase"
  },
  {
    "en": "nine hundredth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-032",
    "type": "phrase"
  },
  {
    "en": "one thousandth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-033",
    "type": "phrase"
  },
  {
    "en": "twenty thousandth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-034",
    "type": "phrase"
  },
  {
    "en": "three hundred thousandth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-035",
    "type": "phrase"
  },
  {
    "en": "one millionth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-036",
    "type": "phrase"
  },
  {
    "en": "two billionth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-037",
    "type": "phrase"
  },
  {
    "en": "three trillionth",
    "template_id": "TPL-NUM-ORDINAL",
    "category": "Numbers & Time",
    "prompt_id": "ORD-038",
    "type": "phrase"
  },
  {
    "en": "The house is big.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-001",
    "type": "sentence"
  },
  {
    "en": "The house is small.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-002",
    "type": "sentence"
  },
  {
    "en": "The house is new.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-003",
    "type": "sentence"
  },
  {
    "en": "The house is old.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-004",
    "type": "sentence"
  },
  {
    "en": "The house is good.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-005",
    "type": "sentence"
  },
  {
    "en": "The house is bad.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-006",
    "type": "sentence"
  },
  {
    "en": "The road is big.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-007",
    "type": "sentence"
  },
  {
    "en": "The road is small.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-008",
    "type": "sentence"
  },
  {
    "en": "The road is new.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-009",
    "type": "sentence"
  },
  {
    "en": "The road is old.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-010",
    "type": "sentence"
  },
  {
    "en": "The road is good.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-011",
    "type": "sentence"
  },
  {
    "en": "The road is bad.",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-012",
    "type": "sentence"
  },
  {
    "en": "I see a small man.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-013",
    "type": "sentence"
  },
  {
    "en": "I see a small woman.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-014",
    "type": "sentence"
  },
  {
    "en": "I see a new house.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-015",
    "type": "sentence"
  },
  {
    "en": "I see a new tree.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-016",
    "type": "sentence"
  },
  {
    "en": "I see a new dog.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-017",
    "type": "sentence"
  },
  {
    "en": "I see a white bird.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-018",
    "type": "sentence"
  },
  {
    "en": "I see a new stone.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-019",
    "type": "sentence"
  },
  {
    "en": "I see a new man.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-020",
    "type": "sentence"
  },
  {
    "en": "I see a new woman.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-021",
    "type": "sentence"
  },
  {
    "en": "I see a black house.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-022",
    "type": "sentence"
  },
  {
    "en": "I see a black tree.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-023",
    "type": "sentence"
  },
  {
    "en": "I see a black dog.",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "prompt_id": "TPL-COR-024",
    "type": "sentence"
  },
  {
    "en": "Give the money to the woman.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-037",
    "type": "sentence"
  },
  {
    "en": "Give the money to the child.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-038",
    "type": "sentence"
  },
  {
    "en": "Give the money to the teacher.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-039",
    "type": "sentence"
  },
  {
    "en": "Give the money to the visitor.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-040",
    "type": "sentence"
  },
  {
    "en": "Give the red book to the man.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-041",
    "type": "sentence"
  },
  {
    "en": "Give the book to the woman.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-042",
    "type": "sentence"
  },
  {
    "en": "Give the book to the child.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-043",
    "type": "sentence"
  },
  {
    "en": "Give the book to the teacher.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-044",
    "type": "sentence"
  },
  {
    "en": "Give the book to the visitor.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-045",
    "type": "sentence"
  },
  {
    "en": "Give the knife to the man.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-046",
    "type": "sentence"
  },
  {
    "en": "Give the knife to the woman.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-047",
    "type": "sentence"
  },
  {
    "en": "Give the knife to the child.",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "prompt_id": "TPL-COR-048",
    "type": "sentence"
  },
  {
    "en": "The child is in front of the house.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-049",
    "type": "sentence"
  },
  {
    "en": "The child is in front of the tree.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-050",
    "type": "sentence"
  },
  {
    "en": "The child is in front of the river.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-051",
    "type": "sentence"
  },
  {
    "en": "The child is in front of the road.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-052",
    "type": "sentence"
  },
  {
    "en": "The child is beside the house.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-053",
    "type": "sentence"
  },
  {
    "en": "The child is beside the tree.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-054",
    "type": "sentence"
  },
  {
    "en": "The child is beside the river.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-055",
    "type": "sentence"
  },
  {
    "en": "The child is beside the road.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-056",
    "type": "sentence"
  },
  {
    "en": "The child is far from the house.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-057",
    "type": "sentence"
  },
  {
    "en": "The child is far from the tree.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-058",
    "type": "sentence"
  },
  {
    "en": "The child is far from the river.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-059",
    "type": "sentence"
  },
  {
    "en": "The child is far from the road.",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-060",
    "type": "sentence"
  },
  {
    "en": "The knife is inside the box.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-061",
    "type": "sentence"
  },
  {
    "en": "The knife is inside the basket.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-062",
    "type": "sentence"
  },
  {
    "en": "The knife is inside the bag.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-063",
    "type": "sentence"
  },
  {
    "en": "The knife is inside the pot.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-064",
    "type": "sentence"
  },
  {
    "en": "The knife is under the box.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-065",
    "type": "sentence"
  },
  {
    "en": "The knife is under the basket.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-066",
    "type": "sentence"
  },
  {
    "en": "The knife is under the bag.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-067",
    "type": "sentence"
  },
  {
    "en": "The knife is under the pot.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-068",
    "type": "sentence"
  },
  {
    "en": "The knife is on top of the box.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-069",
    "type": "sentence"
  },
  {
    "en": "The knife is on top of the basket.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-070",
    "type": "sentence"
  },
  {
    "en": "The knife is on top of the bag.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-071",
    "type": "sentence"
  },
  {
    "en": "The knife is on top of the pot.",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "prompt_id": "TPL-COR-072",
    "type": "sentence"
  },
  {
    "en": "The boy and the woman are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-073",
    "type": "sentence"
  },
  {
    "en": "The boy and the mother are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-074",
    "type": "sentence"
  },
  {
    "en": "The boy and the girl are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-075",
    "type": "sentence"
  },
  {
    "en": "The boy and the goat are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-076",
    "type": "sentence"
  },
  {
    "en": "The dog and the woman are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-077",
    "type": "sentence"
  },
  {
    "en": "The dog and the mother are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-078",
    "type": "sentence"
  },
  {
    "en": "The dog and the girl are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-079",
    "type": "sentence"
  },
  {
    "en": "The dog and the goat are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-080",
    "type": "sentence"
  },
  {
    "en": "The man and the woman are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-081",
    "type": "sentence"
  },
  {
    "en": "The man and the mother are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-082",
    "type": "sentence"
  },
  {
    "en": "The man and the girl are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-083",
    "type": "sentence"
  },
  {
    "en": "The man and the goat are here.",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-084",
    "type": "sentence"
  },
  {
    "en": "Do you want meat or food?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-085",
    "type": "sentence"
  },
  {
    "en": "Do you want meat or fish?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-086",
    "type": "sentence"
  },
  {
    "en": "Do you want meat or yam?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-087",
    "type": "sentence"
  },
  {
    "en": "Do you want rice or food?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-088",
    "type": "sentence"
  },
  {
    "en": "Do you want rice or fish?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-089",
    "type": "sentence"
  },
  {
    "en": "Do you want rice or yam?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-090",
    "type": "sentence"
  },
  {
    "en": "Do you want water or food?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-091",
    "type": "sentence"
  },
  {
    "en": "Do you want water or fish?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-092",
    "type": "sentence"
  },
  {
    "en": "Do you want water or yam?",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-093",
    "type": "sentence"
  },
  {
    "en": "The tree is small but strong.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-094",
    "type": "sentence"
  },
  {
    "en": "The tree is old but healthy.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-095",
    "type": "sentence"
  },
  {
    "en": "The tree is young but wise.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-096",
    "type": "sentence"
  },
  {
    "en": "The man is big but weak.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-097",
    "type": "sentence"
  },
  {
    "en": "The man is small but strong.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-098",
    "type": "sentence"
  },
  {
    "en": "The man is old but healthy.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-099",
    "type": "sentence"
  },
  {
    "en": "The man is young but wise.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-100",
    "type": "sentence"
  },
  {
    "en": "The woman is big but weak.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-101",
    "type": "sentence"
  },
  {
    "en": "The woman is small but strong.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-102",
    "type": "sentence"
  },
  {
    "en": "The woman is old but healthy.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-103",
    "type": "sentence"
  },
  {
    "en": "The woman is young but wise.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-104",
    "type": "sentence"
  },
  {
    "en": "The dog is big but weak.",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-105",
    "type": "sentence"
  },
  {
    "en": "We stayed at home because our friend has left.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-106",
    "type": "sentence"
  },
  {
    "en": "We stayed at home because the food is finished.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-107",
    "type": "sentence"
  },
  {
    "en": "We stayed at home because it is a special day.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-108",
    "type": "sentence"
  },
  {
    "en": "The child is crying because it is raining.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-109",
    "type": "sentence"
  },
  {
    "en": "The child is crying because our friend has left.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-110",
    "type": "sentence"
  },
  {
    "en": "The child is crying because the food is finished.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-111",
    "type": "sentence"
  },
  {
    "en": "The child is crying because it is a special day.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-112",
    "type": "sentence"
  },
  {
    "en": "I am happy because it is raining.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-113",
    "type": "sentence"
  },
  {
    "en": "I am happy because our friend has left.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-114",
    "type": "sentence"
  },
  {
    "en": "I am happy because the food is finished.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-115",
    "type": "sentence"
  },
  {
    "en": "I am happy because it is a special day.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-116",
    "type": "sentence"
  },
  {
    "en": "She is sad because it is raining.",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-117",
    "type": "sentence"
  },
  {
    "en": "If you are tired, sit down.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-118",
    "type": "sentence"
  },
  {
    "en": "If you are tired, come to me.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-119",
    "type": "sentence"
  },
  {
    "en": "If you are tired, drink water.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-120",
    "type": "sentence"
  },
  {
    "en": "If you are hungry, stay inside.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-121",
    "type": "sentence"
  },
  {
    "en": "If you are hungry, sit down.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-122",
    "type": "sentence"
  },
  {
    "en": "If you are hungry, come to me.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-123",
    "type": "sentence"
  },
  {
    "en": "If you are hungry, drink water.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-124",
    "type": "sentence"
  },
  {
    "en": "If the sun is hot, stay inside.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-125",
    "type": "sentence"
  },
  {
    "en": "If the sun is hot, sit down.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-126",
    "type": "sentence"
  },
  {
    "en": "If the sun is hot, drink water.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-128",
    "type": "sentence"
  },
  {
    "en": "If it rains, stay inside.",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-129",
    "type": "sentence"
  },
  {
    "en": "Call me when you sleep.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-130",
    "type": "sentence"
  },
  {
    "en": "Call me when you come.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-131",
    "type": "sentence"
  },
  {
    "en": "Call me when you leave.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-132",
    "type": "sentence"
  },
  {
    "en": "Close the door before you eat.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-133",
    "type": "sentence"
  },
  {
    "en": "Close the door before you sleep.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-134",
    "type": "sentence"
  },
  {
    "en": "Close the door before you come.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-135",
    "type": "sentence"
  },
  {
    "en": "Close the door before you leave.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-136",
    "type": "sentence"
  },
  {
    "en": "Close the door after you eat.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-137",
    "type": "sentence"
  },
  {
    "en": "Close the door after you come.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-139",
    "type": "sentence"
  },
  {
    "en": "Close the door after you leave.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-140",
    "type": "sentence"
  },
  {
    "en": "Close the door when you eat.",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "prompt_id": "TPL-COR-141",
    "type": "sentence"
  },
  {
    "en": "Who took the knife?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-142",
    "type": "sentence"
  },
  {
    "en": "Who took the book?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-143",
    "type": "sentence"
  },
  {
    "en": "Who took the dog?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-144",
    "type": "sentence"
  },
  {
    "en": "Where is the water?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-145",
    "type": "sentence"
  },
  {
    "en": "Where is the child?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-146",
    "type": "sentence"
  },
  {
    "en": "Where is the money?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-147",
    "type": "sentence"
  },
  {
    "en": "Where is the knife?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-148",
    "type": "sentence"
  },
  {
    "en": "Where is the book?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-149",
    "type": "sentence"
  },
  {
    "en": "Where is the dog?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-150",
    "type": "sentence"
  },
  {
    "en": "Who has the water?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-151",
    "type": "sentence"
  },
  {
    "en": "Who has this child?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-152",
    "type": "sentence"
  },
  {
    "en": "Who has the money?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-153",
    "type": "sentence"
  },
  {
    "en": "How do I open the door?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-154",
    "type": "sentence"
  },
  {
    "en": "How did you build your house?",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "prompt_id": "TPL-COR-155",
    "type": "sentence"
  },
  {
    "en": "Have you washed your clothes today?",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-001",
    "type": "sentence"
  },
  {
    "en": "Have you prayed today?",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-002",
    "type": "sentence"
  },
  {
    "en": "Have you eaten today?",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-003",
    "type": "sentence"
  },
  {
    "en": "Have you bathed today?",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-004",
    "type": "sentence"
  },
  {
    "en": "Have you swept the house today?",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-005",
    "type": "sentence"
  },
  {
    "en": "Have you fetched water today?",
    "template_id": "TPL-DAY-ACT",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-006",
    "type": "sentence"
  },
  {
    "en": "My mother has not fetched water today.",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-007",
    "type": "sentence"
  },
  {
    "en": "My father has not prayed today.",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-008",
    "type": "sentence"
  },
  {
    "en": "The children have not eaten today.",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-009",
    "type": "sentence"
  },
  {
    "en": "The girl has not bathed today.",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-010",
    "type": "sentence"
  },
  {
    "en": "My friend has not swept the house today.",
    "template_id": "TPL-DAY-ACT-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-011",
    "type": "sentence"
  },
  {
    "en": "Have you not fetched water yet?",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-012",
    "type": "sentence"
  },
  {
    "en": "Have you not washed your clothes yet?",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-013",
    "type": "sentence"
  },
  {
    "en": "Have you not eaten yet?",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-014",
    "type": "sentence"
  },
  {
    "en": "Have you not bathed yet?",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-015",
    "type": "sentence"
  },
  {
    "en": "Have you not swept the house yet?",
    "template_id": "TPL-DAY-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-DAY-016",
    "type": "sentence"
  },
  {
    "prompt_id": "TPL-FAM-001",
    "type": "sentence",
    "en": "My mother has not returned.",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community"
  },
  {
    "prompt_id": "TPL-FAM-002",
    "type": "sentence",
    "en": "My mother did not call me.",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community"
  },
  {
    "prompt_id": "TPL-FAM-003",
    "type": "sentence",
    "en": "My father is not at home.",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community"
  },
  {
    "prompt_id": "TPL-FAM-004",
    "type": "sentence",
    "en": "My father has not returned.",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community"
  },
  {
    "prompt_id": "TPL-FAM-005",
    "type": "sentence",
    "en": "My father did not call me.",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community"
  },
  {
    "prompt_id": "TPL-FAM-006",
    "type": "sentence",
    "en": "My elder brother is not at home.",
    "template_id": "TPL-FAM-HOME-NEG",
    "category": "Family & Community"
  },
  {
    "en": "Please greet your Family & Community for me.",
    "template_id": "TPL-FAM-GREET",
    "prompt_id": "TPL-FAM-007",
    "type": "sentence",
    "category": "Family & Community"
  },
  {
    "en": "Please greet your wife for me.",
    "template_id": "TPL-FAM-GREET",
    "prompt_id": "TPL-FAM-008",
    "type": "sentence",
    "category": "Family & Community"
  },
  {
    "en": "Please greet your husband for me.",
    "template_id": "TPL-FAM-GREET",
    "prompt_id": "TPL-FAM-009",
    "type": "sentence",
    "category": "Family & Community"
  },
  {
    "en": "Please greet the village head for me.",
    "template_id": "TPL-FAM-GREET",
    "prompt_id": "TPL-FAM-010",
    "type": "sentence",
    "category": "Family & Community"
  },
  {
    "en": "Please greet the elders for me.",
    "template_id": "TPL-FAM-GREET",
    "prompt_id": "TPL-FAM-011",
    "type": "sentence",
    "category": "Family & Community"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-001",
    "type": "sentence",
    "en": "My mother has not cooked the beans yet.",
    "template_id": "TPL-FOOD-COOK-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-002",
    "type": "sentence",
    "en": "My mother has not cooked the yam yet.",
    "template_id": "TPL-FOOD-COOK-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-003",
    "type": "sentence",
    "en": "My mother has not cooked the soup yet.",
    "template_id": "TPL-FOOD-COOK-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-004",
    "type": "sentence",
    "en": "The woman has not cooked the rice yet.",
    "template_id": "TPL-FOOD-COOK-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-005",
    "type": "sentence",
    "en": "The woman has not cooked the beans yet.",
    "template_id": "TPL-FOOD-COOK-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-006",
    "type": "sentence",
    "en": "The woman has not cooked the yam yet.",
    "template_id": "TPL-FOOD-COOK-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-007",
    "type": "sentence",
    "en": "Do not put palm oil in the beans.",
    "template_id": "TPL-FOOD-ADD-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-008",
    "type": "sentence",
    "en": "Do not put palm oil in the rice.",
    "template_id": "TPL-FOOD-ADD-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-009",
    "type": "sentence",
    "en": "Do not put water in the soup.",
    "template_id": "TPL-FOOD-ADD-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-010",
    "type": "sentence",
    "en": "Do not put water in the beans.",
    "template_id": "TPL-FOOD-ADD-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-011",
    "type": "sentence",
    "en": "Do not put water in the rice.",
    "template_id": "TPL-FOOD-ADD-NEG"
  },
  {
    "category": "Food & Cooking",
    "prompt_id": "TPL-FOD-012",
    "type": "sentence",
    "en": "Do not put salt in the soup.",
    "template_id": "TPL-FOOD-ADD-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-001",
    "type": "sentence",
    "en": "We will not weed around the cassava next week.",
    "template_id": "TPL-FARM-CROP-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-002",
    "type": "sentence",
    "en": "We will not weed around the cassava this month.",
    "template_id": "TPL-FARM-CROP-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-003",
    "type": "sentence",
    "en": "We will not weed around the maize tomorrow.",
    "template_id": "TPL-FARM-CROP-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-004",
    "type": "sentence",
    "en": "We will not weed around the maize next week.",
    "template_id": "TPL-FARM-CROP-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-005",
    "type": "sentence",
    "en": "We will not weed around the maize this month.",
    "template_id": "TPL-FARM-CROP-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-006",
    "type": "sentence",
    "en": "We will not plant the yam tomorrow.",
    "template_id": "TPL-FARM-CROP-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-007",
    "type": "sentence",
    "en": "It is not raining this afternoon.",
    "template_id": "TPL-WEATHER-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-008",
    "type": "sentence",
    "en": "It is not raining this evening.",
    "template_id": "TPL-WEATHER-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-009",
    "type": "sentence",
    "en": "The sun is not hot this morning.",
    "template_id": "TPL-WEATHER-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-010",
    "type": "sentence",
    "en": "The sun is not hot this afternoon.",
    "template_id": "TPL-WEATHER-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-011",
    "type": "sentence",
    "en": "The sun is not hot this evening.",
    "template_id": "TPL-WEATHER-NEG"
  },
  {
    "category": "Farming & Nature",
    "prompt_id": "TPL-FRM-012",
    "type": "sentence",
    "en": "The wind is not strong this morning.",
    "template_id": "TPL-WEATHER-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-001",
    "type": "sentence",
    "en": "My head does not hurt anymore.",
    "template_id": "TPL-HLT-PAIN-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-002",
    "type": "sentence",
    "en": "My head does not hurt today.",
    "template_id": "TPL-HLT-PAIN-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-003",
    "type": "sentence",
    "en": "My stomach does not hurt now.",
    "template_id": "TPL-HLT-PAIN-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-004",
    "type": "sentence",
    "en": "My stomach does not hurt anymore.",
    "template_id": "TPL-HLT-PAIN-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-005",
    "type": "sentence",
    "en": "My stomach does not hurt today.",
    "template_id": "TPL-HLT-PAIN-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-006",
    "type": "sentence",
    "en": "My back does not hurt now.",
    "template_id": "TPL-HLT-PAIN-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-007",
    "type": "sentence",
    "en": "The old man must not lift heavy things.",
    "template_id": "TPL-HLT-DONT-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-008",
    "type": "sentence",
    "en": "The old man must not skip the medicine.",
    "template_id": "TPL-HLT-DONT-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-009",
    "type": "sentence",
    "en": "The old woman must not go out in the sun.",
    "template_id": "TPL-HLT-DONT-NEG"
  },
  {
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-010",
    "type": "sentence",
    "en": "The old woman must not lift heavy things.",
    "template_id": "TPL-HLT-DONT-NEG"
  },
  {
    "en": "The old woman must not skip the medicine.",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-011",
    "type": "sentence"
  },
  {
    "en": "The child must not go out in the sun.",
    "template_id": "TPL-HLT-DONT-NEG",
    "category": "Health & Body",
    "prompt_id": "TPL-HLT-012",
    "type": "sentence"
  },
  {
    "en": "Have you not lit the fire yet?",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-HOM-001",
    "type": "sentence"
  },
  {
    "en": "Have you not brought in the clothes yet?",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-HOM-002",
    "type": "sentence"
  },
  {
    "en": "Have you not filled the water drum yet?",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-HOM-003",
    "type": "sentence"
  },
  {
    "en": "Have you not charged your phone yet?",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-HOM-004",
    "type": "sentence"
  },
  {
    "en": "Have you not swept the compound yet?",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-HOM-005",
    "type": "sentence"
  },
  {
    "en": "Have you not locked the door yet?",
    "template_id": "TPL-HOM-ASK-NEG",
    "category": "Daily Life & Home",
    "prompt_id": "TPL-HOM-006",
    "type": "sentence"
  },
  {
    "en": "There is no yam at Iddo today.",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-001",
    "type": "sentence"
  },
  {
    "en": "There is no yam at Okpekpe today.",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-002",
    "type": "sentence"
  },
  {
    "en": "There is no palm oil at the market today.",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-003",
    "type": "sentence"
  },
  {
    "en": "There is no palm oil at Imiegba today.",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-004",
    "type": "sentence"
  },
  {
    "en": "There is no palm oil at Iddo today.",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-005",
    "type": "sentence"
  },
  {
    "en": "There is no palm oil at Okpekpe today.",
    "template_id": "TPL-MKT-HAVE-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-006",
    "type": "sentence"
  },
  {
    "en": "My son does not want to buy garri.",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-007",
    "type": "sentence"
  },
  {
    "en": "My wife does not want to buy yam.",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-008",
    "type": "sentence"
  },
  {
    "en": "My husband does not want to buy palm oil.",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-009",
    "type": "sentence"
  },
  {
    "en": "My wife does not want to buy fish.",
    "template_id": "TPL-MKT-BUY-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MKT-010",
    "type": "sentence"
  },
  {
    "en": "Have you not sold the yams yet?",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MNY-001",
    "type": "sentence"
  },
  {
    "en": "Have you not paid your contribution yet?",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MNY-002",
    "type": "sentence"
  },
  {
    "en": "Have you not sent the money home yet?",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MNY-003",
    "type": "sentence"
  },
  {
    "en": "Have you not counted the money yet?",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MNY-004",
    "type": "sentence"
  },
  {
    "en": "Have you not paid the trader yet?",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MNY-005",
    "type": "sentence"
  },
  {
    "en": "Have you not collected your change yet?",
    "template_id": "TPL-MNY-ASK-NEG",
    "category": "Market & Trade",
    "prompt_id": "TPL-MNY-006",
    "type": "sentence"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-001",
    "type": "sentence",
    "en": "Do not come at one o’clock tomorrow.",
    "template_id": "TPL-NUM-TIME-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-002",
    "type": "sentence",
    "en": "Do not come at one o’clock on market day.",
    "template_id": "TPL-NUM-TIME-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-003",
    "type": "sentence",
    "en": "Do not come at three o’clock today.",
    "template_id": "TPL-NUM-TIME-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-004",
    "type": "sentence",
    "en": "Do not come at three o’clock tomorrow.",
    "template_id": "TPL-NUM-TIME-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-005",
    "type": "sentence",
    "en": "Do not come at three o’clock on market day.",
    "template_id": "TPL-NUM-TIME-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-006",
    "type": "sentence",
    "en": "Do not come at six o’clock today.",
    "template_id": "TPL-NUM-TIME-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-007",
    "type": "sentence",
    "en": "There are not four children in the house.",
    "template_id": "TPL-NUM-COUNT-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-008",
    "type": "sentence",
    "en": "There are not four yams in the house.",
    "template_id": "TPL-NUM-COUNT-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-009",
    "type": "sentence",
    "en": "There are not four pots in the house.",
    "template_id": "TPL-NUM-COUNT-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-010",
    "type": "sentence",
    "en": "There are not eight chairs in the house.",
    "template_id": "TPL-NUM-COUNT-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-011",
    "type": "sentence",
    "en": "There are not eight children in the house.",
    "template_id": "TPL-NUM-COUNT-NEG"
  },
  {
    "category": "Numbers & Time",
    "prompt_id": "TPL-NUM-012",
    "type": "sentence",
    "en": "There are not eight yams in the house.",
    "template_id": "TPL-NUM-COUNT-NEG"
  },
  {
    "en": "Have you not washed your uniform yet?",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "prompt_id": "TPL-SCH-001",
    "type": "sentence"
  },
  {
    "en": "Have you not greeted your teacher yet?",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "prompt_id": "TPL-SCH-002",
    "type": "sentence"
  },
  {
    "en": "Have you not gone to school yet?",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "prompt_id": "TPL-SCH-003",
    "type": "sentence"
  },
  {
    "en": "Have you not done your homework yet?",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "prompt_id": "TPL-SCH-004",
    "type": "sentence"
  },
  {
    "en": "Have you not paid the school fees yet?",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "prompt_id": "TPL-SCH-005",
    "type": "sentence"
  },
  {
    "en": "Have you not bought your books yet?",
    "template_id": "TPL-SCH-ASK-NEG",
    "category": "School & Learning",
    "prompt_id": "TPL-SCH-006",
    "type": "sentence"
  },
  {
    "en": "Have you not contributed money for the Sallah celebration yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-001",
    "type": "sentence"
  },
  {
    "en": "Have you not prepared for the new yam festival yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-002",
    "type": "sentence"
  },
  {
    "en": "Have you not prepared for the traditional marriage yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-003",
    "type": "sentence"
  },
  {
    "en": "Have you not prepared for the burial ceremony yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-004",
    "type": "sentence"
  },
  {
    "en": "Have you not prepared for the naming ceremony yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-005",
    "type": "sentence"
  },
  {
    "en": "Have you not prepared for the Christmas celebration yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-006",
    "type": "sentence"
  },
  {
    "en": "Have you not prepared for the Sallah celebration yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-007",
    "type": "sentence"
  },
  {
    "en": "Have you not bought new clothes for the new yam festival yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-008",
    "type": "sentence"
  },
  {
    "en": "Have you not bought new clothes for the traditional marriage yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-009",
    "type": "sentence"
  },
  {
    "en": "Have you not bought new clothes for the burial ceremony yet?",
    "template_id": "TPL-TRD-ASK-NEG",
    "category": "Festivals & Tradition",
    "prompt_id": "TPL-TRD-010",
    "type": "sentence"
  },
  {
    "en": "Has the motorcycle to Okene not left yet?",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "prompt_id": "TPL-TRV-001",
    "type": "sentence"
  },
  {
    "en": "Has the lorry to Auchi not left yet?",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "prompt_id": "TPL-TRV-009",
    "type": "sentence"
  },
  {
    "en": "Has the lorry to Agenebode not left yet?",
    "template_id": "TPL-TRV-ASK-NEG",
    "category": "Travel & Transport",
    "prompt_id": "TPL-TRV-010",
    "type": "sentence"
  },
  {
    "en": "My mother is not going to the market this evening.",
    "template_id": "TPL-VERB-GO-NEG",
    "category": "Core: Verbs",
    "prompt_id": "TPL-VRB-001",
    "type": "sentence"
  },
  {
    "en": "My friend will not be going to Auchi the day after tomorrow.",
    "template_id": "TPL-VERB-GO-NEG",
    "category": "Core: Verbs",
    "prompt_id": "TPL-VRB-002",
    "type": "sentence"
  },
  {
    "en": "The old man will not go to the farm today.",
    "template_id": "TPL-VERB-GO-NEG",
    "category": "Core: Verbs",
    "prompt_id": "TPL-VRB-003",
    "type": "sentence"
  }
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
