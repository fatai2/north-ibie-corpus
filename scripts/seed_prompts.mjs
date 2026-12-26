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
    "prompt_id": "TPL-COR-001",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The house is big."
  },
  {
    "prompt_id": "TPL-COR-002",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The house is small."
  },
  {
    "prompt_id": "TPL-COR-003",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The house is new."
  },
  {
    "prompt_id": "TPL-COR-004",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The house is old."
  },
  {
    "prompt_id": "TPL-COR-005",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The house is good."
  },
  {
    "prompt_id": "TPL-COR-006",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The house is bad."
  },
  {
    "prompt_id": "TPL-COR-007",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The road is big."
  },
  {
    "prompt_id": "TPL-COR-008",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The road is small."
  },
  {
    "prompt_id": "TPL-COR-009",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The road is new."
  },
  {
    "prompt_id": "TPL-COR-010",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The road is old."
  },
  {
    "prompt_id": "TPL-COR-011",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The road is good."
  },
  {
    "prompt_id": "TPL-COR-012",
    "template_id": "TPL-CORE-ADJ",
    "category": "Core: Adjectives",
    "en": "The road is bad."
  },
  {
    "prompt_id": "TPL-COR-013",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a small man."
  },
  {
    "prompt_id": "TPL-COR-014",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a small woman."
  },
  {
    "prompt_id": "TPL-COR-015",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a new house."
  },
  {
    "prompt_id": "TPL-COR-016",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a new tree."
  },
  {
    "prompt_id": "TPL-COR-017",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a new dog."
  },
  {
    "prompt_id": "TPL-COR-018",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a white bird."
  },
  {
    "prompt_id": "TPL-COR-019",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a new stone."
  },
  {
    "prompt_id": "TPL-COR-020",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a new man."
  },
  {
    "prompt_id": "TPL-COR-021",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a new woman."
  },
  {
    "prompt_id": "TPL-COR-022",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a black house."
  },
  {
    "prompt_id": "TPL-COR-023",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a black tree."
  },
  {
    "prompt_id": "TPL-COR-024",
    "template_id": "TPL-CORE-ATTR",
    "category": "Core: Adjectives",
    "en": "I see a black dog."
  },
  {
    "prompt_id": "TPL-COR-037",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the money to the woman."
  },
  {
    "prompt_id": "TPL-COR-038",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the money to the child."
  },
  {
    "prompt_id": "TPL-COR-039",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the money to the teacher."
  },
  {
    "prompt_id": "TPL-COR-040",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the money to the visitor."
  },
  {
    "prompt_id": "TPL-COR-041",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the red book to the man."
  },
  {
    "prompt_id": "TPL-COR-042",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the book to the woman."
  },
  {
    "prompt_id": "TPL-COR-043",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the book to the child."
  },
  {
    "prompt_id": "TPL-COR-044",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the book to the teacher."
  },
  {
    "prompt_id": "TPL-COR-045",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the book to the visitor."
  },
  {
    "prompt_id": "TPL-COR-046",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the knife to the man."
  },
  {
    "prompt_id": "TPL-COR-047",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the knife to the woman."
  },
  {
    "prompt_id": "TPL-COR-048",
    "template_id": "TPL-CORE-GIVE",
    "category": "Core: Verbs",
    "en": "Give the knife to the child."
  },
  {
    "prompt_id": "TPL-COR-049",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is in front of the house."
  },
  {
    "prompt_id": "TPL-COR-050",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is in front of the tree."
  },
  {
    "prompt_id": "TPL-COR-051",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is in front of the river."
  },
  {
    "prompt_id": "TPL-COR-052",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is in front of the road."
  },
  {
    "prompt_id": "TPL-COR-053",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is beside the house."
  },
  {
    "prompt_id": "TPL-COR-054",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is beside the tree."
  },
  {
    "prompt_id": "TPL-COR-055",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is beside the river."
  },
  {
    "prompt_id": "TPL-COR-056",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is beside the road."
  },
  {
    "prompt_id": "TPL-COR-057",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is far from the house."
  },
  {
    "prompt_id": "TPL-COR-058",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is far from the tree."
  },
  {
    "prompt_id": "TPL-COR-059",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is far from the river."
  },
  {
    "prompt_id": "TPL-COR-060",
    "template_id": "TPL-CORE-PREP",
    "category": "Core: Prepositions",
    "en": "The child is far from the road."
  },
  {
    "prompt_id": "TPL-COR-061",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is inside the box."
  },
  {
    "prompt_id": "TPL-COR-062",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is inside the basket."
  },
  {
    "prompt_id": "TPL-COR-063",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is inside the bag."
  },
  {
    "prompt_id": "TPL-COR-064",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is inside the pot."
  },
  {
    "prompt_id": "TPL-COR-065",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is under the box."
  },
  {
    "prompt_id": "TPL-COR-066",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is under the basket."
  },
  {
    "prompt_id": "TPL-COR-067",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is under the bag."
  },
  {
    "prompt_id": "TPL-COR-068",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is under the pot."
  },
  {
    "prompt_id": "TPL-COR-069",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is on top of the box."
  },
  {
    "prompt_id": "TPL-COR-070",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is on top of the basket."
  },
  {
    "prompt_id": "TPL-COR-071",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is on top of the bag."
  },
  {
    "prompt_id": "TPL-COR-072",
    "template_id": "TPL-CORE-IN",
    "category": "Core: Prepositions",
    "en": "The knife is on top of the pot."
  },
  {
    "prompt_id": "TPL-COR-073",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The boy and the woman are here."
  },
  {
    "prompt_id": "TPL-COR-074",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The boy and the mother are here."
  },
  {
    "prompt_id": "TPL-COR-075",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The boy and the girl are here."
  },
  {
    "prompt_id": "TPL-COR-076",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The boy and the goat are here."
  },
  {
    "prompt_id": "TPL-COR-077",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The dog and the woman are here."
  },
  {
    "prompt_id": "TPL-COR-078",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The dog and the mother are here."
  },
  {
    "prompt_id": "TPL-COR-079",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The dog and the girl are here."
  },
  {
    "prompt_id": "TPL-COR-080",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The dog and the goat are here."
  },
  {
    "prompt_id": "TPL-COR-081",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The man and the woman are here."
  },
  {
    "prompt_id": "TPL-COR-082",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The man and the mother are here."
  },
  {
    "prompt_id": "TPL-COR-083",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The man and the girl are here."
  },
  {
    "prompt_id": "TPL-COR-084",
    "template_id": "TPL-CORE-AND",
    "category": "Core: Conjunctions",
    "en": "The man and the goat are here."
  },
  {
    "prompt_id": "TPL-COR-085",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want meat or food?"
  },
  {
    "prompt_id": "TPL-COR-086",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want meat or fish?"
  },
  {
    "prompt_id": "TPL-COR-087",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want meat or yam?"
  },
  {
    "prompt_id": "TPL-COR-088",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want rice or food?"
  },
  {
    "prompt_id": "TPL-COR-089",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want rice or fish?"
  },
  {
    "prompt_id": "TPL-COR-090",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want rice or yam?"
  },
  {
    "prompt_id": "TPL-COR-091",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want water or food?"
  },
  {
    "prompt_id": "TPL-COR-092",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want water or fish?"
  },
  {
    "prompt_id": "TPL-COR-093",
    "template_id": "TPL-CORE-OR",
    "category": "Core: Conjunctions",
    "en": "Do you want water or yam?"
  },
  {
    "prompt_id": "TPL-COR-094",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The tree is small but strong."
  },
  {
    "prompt_id": "TPL-COR-095",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The tree is old but healthy."
  },
  {
    "prompt_id": "TPL-COR-096",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The tree is young but wise."
  },
  {
    "prompt_id": "TPL-COR-097",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The man is big but weak."
  },
  {
    "prompt_id": "TPL-COR-098",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The man is small but strong."
  },
  {
    "prompt_id": "TPL-COR-099",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The man is old but healthy."
  },
  {
    "prompt_id": "TPL-COR-100",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The man is young but wise."
  },
  {
    "prompt_id": "TPL-COR-101",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The woman is big but weak."
  },
  {
    "prompt_id": "TPL-COR-102",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The woman is small but strong."
  },
  {
    "prompt_id": "TPL-COR-103",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The woman is old but healthy."
  },
  {
    "prompt_id": "TPL-COR-104",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The woman is young but wise."
  },
  {
    "prompt_id": "TPL-COR-105",
    "template_id": "TPL-CORE-BUT",
    "category": "Core: Conjunctions",
    "en": "The dog is big but weak."
  },
  {
    "prompt_id": "TPL-COR-106",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "We stayed at home because our friend has left."
  },
  {
    "prompt_id": "TPL-COR-107",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "We stayed at home because the food is finished."
  },
  {
    "prompt_id": "TPL-COR-108",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "We stayed at home because it is a special day."
  },
  {
    "prompt_id": "TPL-COR-109",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "The child is crying because it is raining."
  },
  {
    "prompt_id": "TPL-COR-110",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "The child is crying because our friend has left."
  },
  {
    "prompt_id": "TPL-COR-111",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "The child is crying because the food is finished."
  },
  {
    "prompt_id": "TPL-COR-112",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "The child is crying because it is a special day."
  },
  {
    "prompt_id": "TPL-COR-113",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "I am happy because it is raining."
  },
  {
    "prompt_id": "TPL-COR-114",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "I am happy because our friend has left."
  },
  {
    "prompt_id": "TPL-COR-115",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "I am happy because the food is finished."
  },
  {
    "prompt_id": "TPL-COR-116",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "I am happy because it is a special day."
  },
  {
    "prompt_id": "TPL-COR-117",
    "template_id": "TPL-CORE-BECAUSE",
    "category": "Core: Conjunctions",
    "en": "She is sad because it is raining."
  },
  {
    "prompt_id": "TPL-COR-118",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are tired, sit down."
  },
  {
    "prompt_id": "TPL-COR-119",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are tired, come to me."
  },
  {
    "prompt_id": "TPL-COR-120",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are tired, drink water."
  },
  {
    "prompt_id": "TPL-COR-121",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are hungry, stay inside."
  },
  {
    "prompt_id": "TPL-COR-122",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are hungry, sit down."
  },
  {
    "prompt_id": "TPL-COR-123",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are hungry, come to me."
  },
  {
    "prompt_id": "TPL-COR-124",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If you are hungry, drink water."
  },
  {
    "prompt_id": "TPL-COR-125",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If the sun is hot, stay inside."
  },
  {
    "prompt_id": "TPL-COR-126",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If the sun is hot, sit down."
  },
  {
    "prompt_id": "TPL-COR-128",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If the sun is hot, drink water."
  },
  {
    "prompt_id": "TPL-COR-129",
    "template_id": "TPL-CORE-IF",
    "category": "Core: Conjunctions",
    "en": "If it rains, stay inside."
  },
  {
    "prompt_id": "TPL-COR-130",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Call me when you sleep."
  },
  {
    "prompt_id": "TPL-COR-131",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Call me when you come."
  },
  {
    "prompt_id": "TPL-COR-132",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Call me when you leave."
  },
  {
    "prompt_id": "TPL-COR-133",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door before you eat."
  },
  {
    "prompt_id": "TPL-COR-134",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door before you sleep."
  },
  {
    "prompt_id": "TPL-COR-135",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door before you come."
  },
  {
    "prompt_id": "TPL-COR-136",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door before you leave."
  },
  {
    "prompt_id": "TPL-COR-137",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door after you eat."
  },
  {
    "prompt_id": "TPL-COR-139",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door after you come."
  },
  {
    "prompt_id": "TPL-COR-140",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door after you leave."
  },
  {
    "prompt_id": "TPL-COR-141",
    "template_id": "TPL-CORE-WHEN",
    "category": "Core: Conjunctions",
    "en": "Close the door when you eat."
  },
  {
    "prompt_id": "TPL-COR-142",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Who took the knife?"
  },
  {
    "prompt_id": "TPL-COR-143",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Who took the book?"
  },
  {
    "prompt_id": "TPL-COR-144",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Who took the dog?"
  },
  {
    "prompt_id": "TPL-COR-145",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Where is the water?"
  },
  {
    "prompt_id": "TPL-COR-146",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Where is the child?"
  },
  {
    "prompt_id": "TPL-COR-147",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Where is the money?"
  },
  {
    "prompt_id": "TPL-COR-148",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Where is the knife?"
  },
  {
    "prompt_id": "TPL-COR-149",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Where is the book?"
  },
  {
    "prompt_id": "TPL-COR-150",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Where is the dog?"
  },
  {
    "prompt_id": "TPL-COR-151",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Who has the water?"
  },
  {
    "prompt_id": "TPL-COR-152",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Who has this child?"
  },
  {
    "prompt_id": "TPL-COR-153",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "Who has the money?"
  }
  ,
  {
    "prompt_id": "TPL-COR-154",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "How do I open the door?"
  }
  ,
  {
    "prompt_id": "TPL-COR-155",
    "template_id": "TPL-CORE-ASK",
    "category": "Core: Questions",
    "en": "How did you build your house?"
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
