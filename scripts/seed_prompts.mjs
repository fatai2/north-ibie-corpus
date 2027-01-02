import fs from "node:fs";
import path from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const serviceAccount = JSON.parse(process.env.IVIE_SERVICE_ACCOUNT);

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

// 1. Prompts updated as needed with new ones
const starterPrompts = [
      {"prompt_id": "SWD-FAM-001", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Good morning, how did you sleep last night?", "ivie_ref": "", "notes": "Source utt_0001; concepts: morning, sleep, night"},
    {"prompt_id": "SWD-FAM-002", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I slept well, thank you for asking.", "ivie_ref": "", "notes": "Source utt_0002; concepts: sleep, good, ask"},
    {"prompt_id": "SWD-FAM-003", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "What is your name, and where do you come from?", "ivie_ref": "", "notes": "Source utt_0003; concepts: what, name, where, come"},
    {"prompt_id": "SWD-SCH-001", "category": "School & Learning", "type": "sentence", "template_id": "TPL-SWD-SCH", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "My name is written on this small piece of paper.", "ivie_ref": "", "notes": "Source utt_0004; concepts: name, small, leaf/paper"},
    {"prompt_id": "SWD-FAM-004", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Who is that tall man standing near the big tree?", "ivie_ref": "", "notes": "Source utt_0005; concepts: who, tall, man, stand, big, tree"},
    {"prompt_id": "SWD-FAM-005", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "He is my elder brother who lives in the next village.", "ivie_ref": "", "notes": "Source utt_0006; concepts: elder, brother, live, village"},
    {"prompt_id": "SWD-FAM-006", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "That woman is carrying her baby on her back.", "ivie_ref": "", "notes": "Source utt_0007; concepts: woman, carry, baby, back"},
    {"prompt_id": "SWD-FAM-007", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Two young boys and three girls are playing outside.", "ivie_ref": "", "notes": "Source utt_0008; concepts: two, young, boy, three, girl, play"},
    {"prompt_id": "SWD-FAM-008", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Call your father and tell him that a guest has arrived.", "ivie_ref": "", "notes": "Source utt_0009; concepts: call, father, tell, guest, arrive"},
    {"prompt_id": "SWD-FAM-009", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Please sit down on the wooden stool and rest for a while.", "ivie_ref": "", "notes": "Source utt_0010; concepts: sit, wood, chair/stool, rest"},
    {"prompt_id": "SWD-FAM-010", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Did you hear the loud voice calling us from the road?", "ivie_ref": "", "notes": "Source utt_0011; concepts: hear, voice, call, road"},
    {"prompt_id": "SWD-FAM-011", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Yes, I heard someone shouting, so I ran out to look.", "ivie_ref": "", "notes": "Source utt_0012; concepts: hear, shout, run, look"},
    {"prompt_id": "SWD-FAM-012", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Why is the little child crying so much today?", "ivie_ref": "", "notes": "Source utt_0013; concepts: little, child, cry, today"},
    {"prompt_id": "SWD-FAM-013", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She is hungry and wants to drink some warm milk.", "ivie_ref": "", "notes": "Source utt_0014; concepts: hunger, want, drink, warm, milk"},
    {"prompt_id": "SWD-FAM-014", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Do not be afraid of the black dog; it does not bite.", "ivie_ref": "", "notes": "Source utt_0015; concepts: fear, black, dog, bite"},
    {"prompt_id": "SWD-FES-001", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-SWD-FES", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The old chief told us a long story around the fire.", "ivie_ref": "", "notes": "Source utt_0016; concepts: old, chief, tell, long, story, fire"},
    {"prompt_id": "SWD-FES-002", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-SWD-FES", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Everybody laughed when he forgot the end of the song.", "ivie_ref": "", "notes": "Source utt_0017; concepts: all, laugh, forget, song"},
    {"prompt_id": "SWD-FAM-015", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We need to work together if we want to finish early.", "ivie_ref": "", "notes": "Source utt_0018; concepts: we, want, finish"},
    {"prompt_id": "SWD-MKT-001", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-SWD-MKT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Are you coming with us to the market tomorrow morning?", "ivie_ref": "", "notes": "Source utt_0019; concepts: come, market, tomorrow, morning"},
    {"prompt_id": "SWD-FAM-016", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "No, I have to stay home and help my mother.", "ivie_ref": "", "notes": "Source utt_0020; concepts: house, mother"},
    {"prompt_id": "SWD-HLT-001", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Wash your hands with clean water and soap before eating.", "ivie_ref": "", "notes": "Source utt_0021; concepts: wash, hand, clean, water, soap, eat"},
    {"prompt_id": "SWD-HLT-002", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "My head hurts and my whole body feels very heavy today.", "ivie_ref": "", "notes": "Source utt_0022; concepts: head, pain/hurt, body, feel, heavy, today"},
    {"prompt_id": "SWD-HLT-003", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "He cut his left foot on a sharp stone near the river.", "ivie_ref": "", "notes": "Source utt_0023; concepts: cut, foot, sharp, stone, river"},
    {"prompt_id": "SWD-HLT-004", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Tie a clean cloth around the wound to stop the blood.", "ivie_ref": "", "notes": "Source utt_0024; concepts: tie, clean, cloth, blood"},
    {"prompt_id": "SWD-HLT-005", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Smoke from the wet firewood is making my eyes water.", "ivie_ref": "", "notes": "Source utt_0025; concepts: smoke, wet, firewood, eye, water"},
    {"prompt_id": "SWD-HLT-006", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Open your mouth wide and stick out your tongue.", "ivie_ref": "", "notes": "Source utt_0026; concepts: open, mouth, wide, tongue"},
    {"prompt_id": "SWD-HLT-007", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She has a bad cough and cannot sleep well at night.", "ivie_ref": "", "notes": "Source utt_0027; concepts: bad, cough, sleep, night"},
    {"prompt_id": "SWD-HLT-008", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Put your hand on my forehead to see if I am hot.", "ivie_ref": "", "notes": "Source utt_0028; concepts: put, hand, forehead, see, hot"},
    {"prompt_id": "SWD-HLT-009", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "After walking for five hours, my legs are completely tired.", "ivie_ref": "", "notes": "Source utt_0029; concepts: walk, five, leg, tired"},
    {"prompt_id": "SWD-HLT-010", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Sweat was running down his face under the hot sun.", "ivie_ref": "", "notes": "Source utt_0030; concepts: sweat, run, face, hot, sun"},
    {"prompt_id": "SWD-HLT-011", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Close your eyes and listen carefully to the sound of the wind.", "ivie_ref": "", "notes": "Source utt_0031; concepts: close, eye, listen, wind"},
    {"prompt_id": "SWD-HLT-012", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I have a bitter taste in my mouth after drinking that medicine.", "ivie_ref": "", "notes": "Source utt_0032; concepts: bitter, taste, mouth, drink, medicine"},
    {"prompt_id": "SWD-HLT-013", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The cold water made my teeth ache for a few minutes.", "ivie_ref": "", "notes": "Source utt_0033; concepts: cold, water, tooth, pain/hurt"},
    {"prompt_id": "SWD-HLT-014", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Be careful not to burn your fingers on the hot iron pot.", "ivie_ref": "", "notes": "Source utt_0034; concepts: burn, finger, hot, iron, pot"},
    {"prompt_id": "SWD-HLT-015", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "He broke his right arm when he fell from the tall tree.", "ivie_ref": "", "notes": "Source utt_0035; concepts: break, arm, fall, tall, tree"},
    {"prompt_id": "SWD-HLT-016", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Blow your nose and wipe your face with this dry towel.", "ivie_ref": "", "notes": "Source utt_0036; concepts: blow, nose, wipe, face, dry, cloth"},
    {"prompt_id": "SWD-HLT-017", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Why are you scratching your arm like that?", "ivie_ref": "", "notes": "Source utt_0037; concepts: scratch, arm"},
    {"prompt_id": "SWD-HLT-018", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "A tiny mosquito bit me on the neck while I was sleeping.", "ivie_ref": "", "notes": "Source utt_0038; concepts: small, mosquito, bite, neck, sleep"},
    {"prompt_id": "SWD-HLT-019", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Take a deep breath and hold it until I count to four.", "ivie_ref": "", "notes": "Source utt_0039; concepts: breath, hold, count, four"},
    {"prompt_id": "SWD-HLT-020", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She is feeling much stronger now that the swelling has gone down.", "ivie_ref": "", "notes": "Source utt_0040; concepts: feel, strong, swell"},
    {"prompt_id": "SWD-FOD-001", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Please pour some cool drinking water into this calabash.", "ivie_ref": "", "notes": "Source utt_0041; concepts: pour, cold, drink, water, calabash"},
    {"prompt_id": "SWD-FOD-002", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I am very thirsty after working in the sun all afternoon.", "ivie_ref": "", "notes": "Source utt_0042; concepts: thirst, sun, afternoon"},
    {"prompt_id": "SWD-FOD-003", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Have you pounded the boiled yam in the mortar yet?", "ivie_ref": "", "notes": "Source utt_0043; concepts: pound, boil, yam"},
    {"prompt_id": "SWD-FOD-004", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Add a little more salt and red pepper to the soup.", "ivie_ref": "", "notes": "Source utt_0044; concepts: salt, red, pepper, soup"},
    {"prompt_id": "SWD-FOD-005", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "This yellow fruit is sweet, but the green one is very sour.", "ivie_ref": "", "notes": "Source utt_0045; concepts: yellow, fruit, sweet, green, sour"},
    {"prompt_id": "SWD-FOD-006", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Do not swallow the hard seeds; spit them out onto the ground.", "ivie_ref": "", "notes": "Source utt_0046; concepts: swallow, hard, seed, spit, earth"},
    {"prompt_id": "SWD-FOD-007", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We are roasting fresh maize and groundnuts over the charcoal.", "ivie_ref": "", "notes": "Source utt_0047; concepts: roast, maize, groundnut, charcoal"},
    {"prompt_id": "SWD-FOD-008", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The meat is too tough to chew because it was not boiled long enough.", "ivie_ref": "", "notes": "Source utt_0048; concepts: meat, chew, boil, long"},
    {"prompt_id": "SWD-FOD-009", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Fetch some dry firewood so we can light the cooking fire.", "ivie_ref": "", "notes": "Source utt_0049; concepts: dry, firewood, fire"},
    {"prompt_id": "SWD-FOD-010", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Blow on the ashes until the small red flames appear.", "ivie_ref": "", "notes": "Source utt_0050; concepts: blow, ash, small, red, fire"},
    {"prompt_id": "SWD-FOD-011", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Use the sharp knife to peel the skin off the cassava.", "ivie_ref": "", "notes": "Source utt_0051; concepts: sharp, knife, skin, cassava"},
    {"prompt_id": "SWD-FOD-012", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Who spilled palm oil on the clean floor of the kitchen?", "ivie_ref": "", "notes": "Source utt_0052; concepts: palm oil, clean, floor"},
    {"prompt_id": "SWD-FOD-013", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Bring two deep bowls and three wooden spoons for the guests.", "ivie_ref": "", "notes": "Source utt_0053; concepts: bring, two, bowl, three, wood, spoon, guest"},
    {"prompt_id": "SWD-FOD-014", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The pot is full of hot water, so lift it carefully.", "ivie_ref": "", "notes": "Source utt_0054; concepts: pot, full, hot, water"},
    {"prompt_id": "SWD-FOD-015", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Bees make sweet honey inside hollow trees in the forest.", "ivie_ref": "", "notes": "Source utt_0055; concepts: bee, sweet, honey, tree, forest"},
    {"prompt_id": "SWD-FOD-016", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We harvested plenty of beans and millet from our farm this year.", "ivie_ref": "", "notes": "Source utt_0056; concepts: harvest, many, beans, millet, year"},
    {"prompt_id": "SWD-FOD-017", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Give the leftover bones to the hungry dog outside.", "ivie_ref": "", "notes": "Source utt_0057; concepts: give, bone, hunger, dog"},
    {"prompt_id": "SWD-FOD-018", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She is grinding dried pepper on a flat stone.", "ivie_ref": "", "notes": "Source utt_0058; concepts: grind, dry, pepper, smooth, stone"},
    {"prompt_id": "SWD-FOD-019", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Taste this stew and tell me if it needs more oil.", "ivie_ref": "", "notes": "Source utt_0059; concepts: taste, soup, tell, oil"},
    {"prompt_id": "SWD-FOD-020", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Eat slowly so you do not choke on a fish bone.", "ivie_ref": "", "notes": "Source utt_0060; concepts: eat, slow, fish, bone"},
    {"prompt_id": "SWD-DAY-001", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Look at those dark clouds gathering in the sky.", "ivie_ref": "", "notes": "Source utt_0061; concepts: look, darkness, cloud, sky"},
    {"prompt_id": "SWD-DAY-002", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Heavy rain is coming, and I can already hear the thunder.", "ivie_ref": "", "notes": "Source utt_0062; concepts: heavy, rain, come, hear, thunder"},
    {"prompt_id": "SWD-DAY-003", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Lightning flashed across the sky just before the wind blew.", "ivie_ref": "", "notes": "Source utt_0063; concepts: lightning, sky, wind, blow"},
    {"prompt_id": "SWD-DAY-004", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "During the dry season, the earth turns into fine red dust.", "ivie_ref": "", "notes": "Source utt_0064; concepts: dry season, earth, red, dust"},
    {"prompt_id": "SWD-DAY-005", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The river is deep and wide after three days of rain.", "ivie_ref": "", "notes": "Source utt_0065; concepts: river, wide, three, day, rain"},
    {"prompt_id": "SWD-TRV-001", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-SWD-TRV", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Can you swim across the stream without touching the bottom?", "ivie_ref": "", "notes": "Source utt_0066; concepts: swim, cross, stream"},
    {"prompt_id": "SWD-DAY-006", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "A bright moon and many stars are shining tonight.", "ivie_ref": "", "notes": "Source utt_0067; concepts: moon, many, star, night"},
    {"prompt_id": "SWD-DAY-007", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Thick white mist covers the mountain every early morning.", "ivie_ref": "", "notes": "Source utt_0068; concepts: thick, white, mist, mountain, morning"},
    {"prompt_id": "SWD-DAY-008", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Birds build their nests with dry grass and small sticks.", "ivie_ref": "", "notes": "Source utt_0069; concepts: bird, build, dry, grass, small, stick"},
    {"prompt_id": "SWD-DAY-009", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The black hen laid four white eggs behind the house.", "ivie_ref": "", "notes": "Source utt_0070; concepts: black, chicken, four, white, egg, house"},
    {"prompt_id": "SWD-DAY-010", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "A long green snake slid silently through the tall grass.", "ivie_ref": "", "notes": "Source utt_0071; concepts: long, green, snake, tall, grass"},
    {"prompt_id": "SWD-DAY-011", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Watch out for the thorns on that low bush beside the path.", "ivie_ref": "", "notes": "Source utt_0072; concepts: thorn, bush, road/path"},
    {"prompt_id": "SWD-DAY-012", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Frogs are singing loudly near the muddy pond tonight.", "ivie_ref": "", "notes": "Source utt_0073; concepts: frog, sing, mud, lake/pond, night"},
    {"prompt_id": "SWD-DAY-013", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The hunter saw fresh footprints of a leopard near the waterhole.", "ivie_ref": "", "notes": "Source utt_0074; concepts: see, new, leopard, water"},
    {"prompt_id": "SWD-DAY-014", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Goats and sheep are grazing peacefully on the hillside.", "ivie_ref": "", "notes": "Source utt_0075; concepts: goat, sheep, mountain/hill"},
    {"prompt_id": "SWD-DAY-015", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "A red rooster crows every morning before the sun rises.", "ivie_ref": "", "notes": "Source utt_0076; concepts: red, cock/rooster, morning, sun"},
    {"prompt_id": "SWD-DAY-016", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Dead leaves are floating down the slow-moving stream.", "ivie_ref": "", "notes": "Source utt_0077; concepts: dead, leaf, float, slow, stream"},
    {"prompt_id": "SWD-DAY-017", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Ants are crawling over the sweet fruit that fell on the ground.", "ivie_ref": "", "notes": "Source utt_0078; concepts: ant, sweet, fruit, fall, earth"},
    {"prompt_id": "SWD-DAY-018", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Dig a deep hole here and plant the young tree straight.", "ivie_ref": "", "notes": "Source utt_0079; concepts: dig, plant, young, tree, straight"},
    {"prompt_id": "SWD-DAY-019", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The fierce wind broke several thick branches off the old tree.", "ivie_ref": "", "notes": "Source utt_0080; concepts: wind, break, thick, branch, old, tree"},
    {"prompt_id": "SWD-DAY-020", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Sweep the dirt out of the room with the short broom.", "ivie_ref": "", "notes": "Source utt_0081; concepts: sweep, dirty, room, short, broom"},
    {"prompt_id": "SWD-DAY-021", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Close the wooden door tightly before you go to bed.", "ivie_ref": "", "notes": "Source utt_0082; concepts: close, wood, door, bed"},
    {"prompt_id": "SWD-DAY-022", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Where did you hide my new cutlass and the long rope?", "ivie_ref": "", "notes": "Source utt_0083; concepts: where, hide, new, cutlass, long, rope"},
    {"prompt_id": "SWD-DAY-023", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "This axe is too blunt to split such a thick piece of wood.", "ivie_ref": "", "notes": "Source utt_0084; concepts: axe, blunt, split, thick, wood"},
    {"prompt_id": "SWD-DAY-024", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Tie the bundle of firewood tightly so it does not fall apart.", "ivie_ref": "", "notes": "Source utt_0085; concepts: tie, load/bundle, firewood, fall"},
    {"prompt_id": "SWD-DAY-025", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Help me lift this heavy load onto my head.", "ivie_ref": "", "notes": "Source utt_0086; concepts: heavy, load/bundle, head"},
    {"prompt_id": "SWD-DAY-026", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She is weaving a large basket from thin palm leaves.", "ivie_ref": "", "notes": "Source utt_0087; concepts: weave, big, basket, thin, palm tree, leaf"},
    {"prompt_id": "SWD-DAY-027", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Sew the torn sleeve of my white shirt with a needle and thread.", "ivie_ref": "", "notes": "Source utt_0088; concepts: sew, tear/rip, white, cloth, needle, thread"},
    {"prompt_id": "SWD-DAY-028", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Wash all the dirty clothes in the river and dry them in the sun.", "ivie_ref": "", "notes": "Source utt_0089; concepts: wash, all, dirty, cloth, river, dry, sun"},
    {"prompt_id": "SWD-DAY-029", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Our old house has a leaking roof that needs new grass.", "ivie_ref": "", "notes": "Source utt_0090; concepts: old, house, roof, new, grass"},
    {"prompt_id": "SWD-TRV-002", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-SWD-TRV", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Walk straight down this narrow path until you reach the wooden bridge.", "ivie_ref": "", "notes": "Source utt_0091; concepts: walk, straight, narrow, road/path, wood, bridge"},
    {"prompt_id": "SWD-DAY-030", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Do not throw stones into the well where we get our drinking water.", "ivie_ref": "", "notes": "Source utt_0092; concepts: throw, stone, well, drink, water"},
    {"prompt_id": "SWD-MKT-002", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-SWD-MKT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "How much money did you pay for that clay waterpot at the market?", "ivie_ref": "", "notes": "Source utt_0093; concepts: how, money, buy, clay, waterpot, market"},
    {"prompt_id": "SWD-DAY-031", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I lost my small bag yesterday, and I still cannot find it.", "ivie_ref": "", "notes": "Source utt_0094; concepts: lose, small, bag, yesterday, find"},
    {"prompt_id": "SWD-TRV-003", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-SWD-TRV", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Pull the canoe onto the dry sand and tie it to a tree root.", "ivie_ref": "", "notes": "Source utt_0095; concepts: pull, canoe, dry, sand, tie, tree, root"},
    {"prompt_id": "SWD-DAY-032", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Open the box and show me what is inside.", "ivie_ref": "", "notes": "Source utt_0096; concepts: open, show, what"},
    {"prompt_id": "SWD-DAY-033", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The bowl fell from the table and broke into many pieces.", "ivie_ref": "", "notes": "Source utt_0097; concepts: bowl, fall, break, many"},
    {"prompt_id": "SWD-DAY-034", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Fill the empty bottle with clean water before we leave.", "ivie_ref": "", "notes": "Source utt_0098; concepts: fill, empty, clean, water, go"},
    {"prompt_id": "SWD-TRV-004", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-SWD-TRV", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Push the heavy stone out of the middle of the road.", "ivie_ref": "", "notes": "Source utt_0099; concepts: push, heavy, stone, road/path"},
    {"prompt_id": "SWD-TRV-005", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-SWD-TRV", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We will return home tomorrow evening before it gets dark.", "ivie_ref": "", "notes": "Source utt_0100; concepts: we, return, house, tomorrow, evening, darkness"},
    {"prompt_id": "SWD-FAM-017", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Please ask the old woman why they did not come yesterday.", "ivie_ref": "", "notes": "Source utt_0101; concepts: ask, yesterday, old, woman, come"},
    {"prompt_id": "SWD-DAY-035", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Our cows need fresh green grass and clean water every morning.", "ivie_ref": "", "notes": "Source utt_0104; concepts: grass, water, cows, green, morning"},
    {"prompt_id": "SWD-FOD-021", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Go to the orchard and harvest some ripe bananas for afternoon.", "ivie_ref": "", "notes": "Source utt_0105; concepts: harvest, fruit, orchard, bananas, afternoon"},
    {"prompt_id": "SWD-HLT-021", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Why is your body shaking? Are you feeling weak?", "ivie_ref": "", "notes": "Source utt_0106; concepts: feel, body, weak"},
    {"prompt_id": "SWD-DAY-036", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Carry this bundle of drinking water to the storeroom for me.", "ivie_ref": "", "notes": "Source utt_0108; concepts: carry, bundle, drinking, water, storeroom"},
    {"prompt_id": "SWD-DAY-037", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Wash your dirty shirt with black soap and hang it on the warm stones to dry.", "ivie_ref": "", "notes": "Source utt_0109; concepts: wash, dry, dirty, shirt, black, soap"},
    {"prompt_id": "SWD-DAY-038", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "When the strong wind stops, we will walk down to the bridge.", "ivie_ref": "", "notes": "Source utt_0110; concepts: walk, river, strong, wind, bridge"},
    {"prompt_id": "SWD-DAY-039", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Please open the window so fresh air can enter the room.", "ivie_ref": "", "notes": "Source utt_0112; concepts: enter, room, open, window, air"},
    {"prompt_id": "SWD-FAM-018", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Why are those children running instead of helping their father?", "ivie_ref": "", "notes": "Source utt_0113; concepts: why, play, children, running, father"},
    {"prompt_id": "SWD-DAY-040", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Look how quickly the white mist is moving across the forest.", "ivie_ref": "", "notes": "Source utt_0114; concepts: look, sky, white, mist, forest"},
    {"prompt_id": "SWD-FOD-022", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We need to boil the maize before the morning meal.", "ivie_ref": "", "notes": "Source utt_0115; concepts: cook, boil, maize, morning"},
    {"prompt_id": "SWD-DAY-041", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "A fat spider crawled under the dry leaf beside our door.", "ivie_ref": "", "notes": "Source utt_0116; concepts: stone/rock, fat, spider, dry, leaf, door"},
    {"prompt_id": "SWD-HLT-022", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Can you feel how hot the water is with your hand?", "ivie_ref": "", "notes": "Source utt_0117; concepts: feel, hand, hot, water"},
    {"prompt_id": "SWD-DAY-042", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Fishermen caught five fresh fish in the lake this morning.", "ivie_ref": "", "notes": "Source utt_0118; concepts: catch, five, fish, fresh, lake"},
    {"prompt_id": "SWD-FAM-019", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "When your sister arrived at our house, we gave them warm milk and ripe bananas.", "ivie_ref": "", "notes": "Source utt_0119; concepts: arrive, give, sister, house, warm, milk"},
    {"prompt_id": "SWD-HLT-023", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The fly bit my ear while we were sitting near the pond.", "ivie_ref": "", "notes": "Source utt_0120; concepts: bite, sit, fly, ear, pond"},
    {"prompt_id": "SWD-FOD-023", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Do not eat unripe peppers; it will make your stomach hurt.", "ivie_ref": "", "notes": "Source utt_0124; concepts: eat, belly/stomach, unripe, peppers, stomach"},
    {"prompt_id": "SWD-DAY-043", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Tie the thick rope tightly around the wooden post so it stays secure.", "ivie_ref": "", "notes": "Source utt_0125; concepts: tie, thick, rope, wooden, post"},
    {"prompt_id": "SWD-FAM-020", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Two girls were talking near the village well this afternoon.", "ivie_ref": "", "notes": "Source utt_0127; concepts: two, speak, girls, talking, village, well"},
    {"prompt_id": "SWD-FAM-021", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "If you see the village chief, greet him with respect.", "ivie_ref": "", "notes": "Source utt_0128; concepts: see, chief, village"},
    {"prompt_id": "SWD-DAY-044", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She is sitting on a woven mat weaving a round basket from dry grass.", "ivie_ref": "", "notes": "Source utt_0130; concepts: sit, weave, woven, mat, round, basket"},
    {"prompt_id": "SWD-HLT-024", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Her chin was wet with tears after she heard the surprising news.", "ivie_ref": "", "notes": "Source utt_0131; concepts: wet, hear, chin, tears, surprising"},
    {"prompt_id": "SWD-DAY-045", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Be careful near the waterhole; a green snake might be hiding there.", "ivie_ref": "", "notes": "Source utt_0133; concepts: hide, waterhole, green, snake"},
    {"prompt_id": "SWD-FOD-024", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Children love to eat sweet sugarcane during the harvest.", "ivie_ref": "", "notes": "Source utt_0134; concepts: child, sweet, eat, sugarcane, harvest"},
    {"prompt_id": "SWD-DAY-046", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We collected dry firewood along the hillside before the sun went down.", "ivie_ref": "", "notes": "Source utt_0135; concepts: sun, dry, firewood, hillside"},
    {"prompt_id": "SWD-DAY-047", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Thick morning fog rose from the river early this morning.", "ivie_ref": "", "notes": "Source utt_0136; concepts: thick, morning, fog, river"},
    {"prompt_id": "SWD-FOD-025", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I am full now, so please keep the rest of the meat for later.", "ivie_ref": "", "notes": "Source utt_0139; concepts: full, meat, later"},
    {"prompt_id": "SWD-DAY-048", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Do not throw that clay pot; it will crack on the hard floor.", "ivie_ref": "", "notes": "Source utt_0140; concepts: hard, floor, throw, clay, pot, crack"},
    {"prompt_id": "SWD-FOD-026", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Bring a deep bowl so we can share this fish stew together.", "ivie_ref": "", "notes": "Source utt_0141; concepts: bring, clean, deep, bowl, fish, stew"},
    {"prompt_id": "SWD-HLT-025", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I was so sleepy last night that I closed my eyes before the moon rose.", "ivie_ref": "", "notes": "Source utt_0142; concepts: tired, sleep, sleepy, closed, eyes, moon"},
    {"prompt_id": "SWD-FOD-027", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The black pig broke into the garden and ate our young corn plants.", "ivie_ref": "", "notes": "Source utt_0143; concepts: eat, young, black, pig, corn, plants"},
    {"prompt_id": "SWD-MKT-003", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-SWD-MKT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "My elder brother went to the chief's compound early this morning to buy fresh fish.", "ivie_ref": "", "notes": "Source utt_0144; concepts: go, buy, elder, brother, chief's, compound"},
    {"prompt_id": "SWD-FAM-022", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She whispered a short name into her grandfather's ear.", "ivie_ref": "", "notes": "Source utt_0147; concepts: ear, word, short, name, grandfather"},
    {"prompt_id": "SWD-DAY-049", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Light the lamp because the house is getting very cold.", "ivie_ref": "", "notes": "Source utt_0152; concepts: fire, house/hut, lamp, house, cold"},
    {"prompt_id": "SWD-DAY-050", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Mend the hole in the woven bag using a strong sharp bone and thread.", "ivie_ref": "", "notes": "Source utt_0153; concepts: needle, thread, woven, bag, sharp, bone"},
    {"prompt_id": "SWD-FOD-028", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Put the small kettle on the hearth stones and boil some clean water.", "ivie_ref": "", "notes": "Source utt_0156; concepts: pot, boil, small, kettle, hearth, stones"},
    {"prompt_id": "SWD-HLT-026", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Wash the sweat off your face with cold water.", "ivie_ref": "", "notes": "Source utt_0159; concepts: wash, water, sweat, face, cold"},
    {"prompt_id": "SWD-HLT-027", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Stretch your neck and arms before you carry that large load.", "ivie_ref": "", "notes": "Source utt_0160; concepts: carry, load/bundle, neck, arms, large"},
    {"prompt_id": "SWD-FAM-023", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The guest brought fresh fruit from a distant town.", "ivie_ref": "", "notes": "Source utt_0166; concepts: guest, bring, fresh, fruit, distant"},
    {"prompt_id": "SWD-FES-003", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-SWD-FES", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I remember the stories my elder uncle used to sing at night.", "ivie_ref": "", "notes": "Source utt_0168; concepts: remember, night, stories, elder, uncle, sing"},
    {"prompt_id": "SWD-DAY-051", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "A flock of small birds flew out of the tall forest at dawn.", "ivie_ref": "", "notes": "Source utt_0172; concepts: fly, tree, small, birds, tall, forest"},
    {"prompt_id": "SWD-TRV-006", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-SWD-TRV", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The stream is too deep to cross without a paddle.", "ivie_ref": "", "notes": "Source utt_0176; concepts: cross, stream, deep, paddle"},
    {"prompt_id": "SWD-FAM-024", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Nobody wanted to enter into the thick forest alone after darkness.", "ivie_ref": "", "notes": "Source utt_0178; concepts: go, evening, enter, thick, forest, darkness"},
    {"prompt_id": "SWD-HLT-028", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The healer gave me herbal tea to heal the swelling on my finger.", "ivie_ref": "", "notes": "Source utt_0180; concepts: medicine, swell, healer, herbal, tea, finger"},
    {"prompt_id": "SWD-DAY-052", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "That thick branch is rotten inside and might split during a storm.", "ivie_ref": "", "notes": "Source utt_0181; concepts: fall, thick, branch, split"},
    {"prompt_id": "SWD-FAM-025", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Did the farmer tell the elders when the journey will start?", "ivie_ref": "", "notes": "Source utt_0182; concepts: tell, when, farmer, elders, journey"},
    {"prompt_id": "SWD-HLT-029", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Cover your mouth with your hand when you yawn.", "ivie_ref": "", "notes": "Source utt_0183; concepts: cover, hand, mouth, yawn"},
    {"prompt_id": "SWD-DAY-053", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Look at the red full moon shining brightly above the village.", "ivie_ref": "", "notes": "Source utt_0184; concepts: look, shine, red, full, moon, village"},
    {"prompt_id": "SWD-DAY-054", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Sweep the compound with the palm broom before our elders arrive.", "ivie_ref": "", "notes": "Source utt_0191; concepts: sweep, arrive, compound, palm, broom, elders"},
    {"prompt_id": "SWD-DAY-055", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "I searched everywhere in the yard, but I could not locate my needle.", "ivie_ref": "", "notes": "Source utt_0195; concepts: find, yard, locate, needle"},
    {"prompt_id": "SWD-HLT-030", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Do not rub your eyes with muddy hands.", "ivie_ref": "", "notes": "Source utt_0196; concepts: dirty, hand, rub, eyes, muddy"},
    {"prompt_id": "SWD-DAY-056", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We are building a new hut using red clay and palm leaves.", "ivie_ref": "", "notes": "Source utt_0198; concepts: build, new, hut, red, clay, palm"},
    {"prompt_id": "SWD-FOD-029", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Grind the melon seeds smoothly until the paste begins to come out.", "ivie_ref": "", "notes": "Source utt_0206; concepts: grind, fat/oil, melon, seeds, paste"},
    {"prompt_id": "SWD-FOD-030", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "This yam porridge tastes very sour, did you add enough palm oil?", "ivie_ref": "", "notes": "Source utt_0223; concepts: taste, salt, yam, porridge, sour, palm"},
    {"prompt_id": "SWD-FOD-031", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Who drank all the sweet palm wine that was kept in the waterpot?", "ivie_ref": "", "notes": "Source utt_0226; concepts: who, drink, sweet, palm, wine, waterpot"},
    {"prompt_id": "SWD-FOD-032", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Roast the chicken over hot ashes until the crust is crisp.", "ivie_ref": "", "notes": "Source utt_0231; concepts: roast, hot, chicken, ashes, crust"},
    {"prompt_id": "SWD-HLT-031", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "She has a long scar on her shin from when she fell.", "ivie_ref": "", "notes": "Source utt_0236; concepts: fall, long, shin"},
    {"prompt_id": "SWD-HLT-032", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "His heart beat fast when he saw the leopard on the path.", "ivie_ref": "", "notes": "Source utt_0237; concepts: heart, see, leopard"},
    {"prompt_id": "SWD-FOD-033", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Pour the milk carefully so you do not spill any on the mat.", "ivie_ref": "", "notes": "Source utt_0243; concepts: pour, milk, mat"},
    {"prompt_id": "SWD-FOD-034", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-SWD-FOD", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "We stored the dried beans inside a large clay waterpot for the rainy season.", "ivie_ref": "", "notes": "Source utt_0255; concepts: dry, big, beans, clay, waterpot, rainy"},
    {"prompt_id": "SWD-HLT-033", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "My ankle started to hurt after I pounded yams all day.", "ivie_ref": "", "notes": "Source utt_0262; concepts: pain/hurt, day, ankle, hurt, pounded, yams"},
    {"prompt_id": "SWD-HLT-034", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Drink this bitter medicine slowly while it is still warm.", "ivie_ref": "", "notes": "Source utt_0273; concepts: drink, warm, bitter, medicine"},
    {"prompt_id": "SWD-HLT-035", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "My right shoulder started to feel stiff after I walked up the hill all day.", "ivie_ref": "", "notes": "Source utt_0282; concepts: pain/hurt, day, right, shoulder, feel, stiff"},
    {"prompt_id": "SWD-FAM-026", "category": "Family & Community", "type": "sentence", "template_id": "TPL-SWD-FAM", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Have you ever seen such a beautiful cloud in your life?", "ivie_ref": "", "notes": "Source utt_0299; concepts: see, beautiful, cloud"},
    {"prompt_id": "SWD-HLT-036", "category": "Health & Body", "type": "sentence", "template_id": "TPL-SWD-HLT", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "He felt a dull pain in his chest after eating cold meat.", "ivie_ref": "", "notes": "Source utt_0303; concepts: feel, eat, dull, chest, cold, meat"},
    {"prompt_id": "SWD-DAY-057", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-SWD-DAY", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "The wild pig comes out of the forest at night to look for water.", "ivie_ref": "", "notes": "Source utt_0342; concepts: night, seek/look for, wild, pig, forest, water"},
    {"prompt_id": "SWD-FES-004", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-SWD-FES", "source_ref": "swadesh_ibadan_1000_prompts.json", "en": "Did my friend tell her mother when the dance will start?", "ivie_ref": "", "notes": "Source utt_0802; concepts: tell, when, friend, mother, dance"}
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
