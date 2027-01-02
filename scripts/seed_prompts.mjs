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
    {"prompt_id": "CW-HLT-001", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "My mother is plaiting my hair.", "ivie_ref": "", "notes": "Core word(s): hair"},
    {"prompt_id": "CW-HLT-002", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "His lower lip is cracked.", "ivie_ref": "", "notes": "Core word(s): lip"},
    {"prompt_id": "CW-HLT-003", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The old man has a white beard.", "ivie_ref": "", "notes": "Core word(s): beard"},
    {"prompt_id": "CW-HLT-004", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "My throat is sore this morning.", "ivie_ref": "", "notes": "Core word(s): throat"},
    {"prompt_id": "CW-HLT-005", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "I hit my elbow on the door.", "ivie_ref": "", "notes": "Core word(s): elbow"},
    {"prompt_id": "CW-HLT-006", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "Cut your fingernail before it breaks.", "ivie_ref": "", "notes": "Core word(s): fingernail"},
    {"prompt_id": "CW-HLT-007", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The baby's navel has healed.", "ivie_ref": "", "notes": "Core word(s): navel"},
    {"prompt_id": "CW-HLT-008", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "She tied the cloth around her waist.", "ivie_ref": "", "notes": "Core word(s): waist"},
    {"prompt_id": "CW-HLT-009", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "My hip hurts when I bend.", "ivie_ref": "", "notes": "Core word(s): hip"},
    {"prompt_id": "CW-HLT-010", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The nurse gave the injection in his buttock.", "ivie_ref": "", "notes": "Core word(s): buttock"},
    {"prompt_id": "CW-HLT-011", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "A thorn scratched my thigh.", "ivie_ref": "", "notes": "Core word(s): thigh"},
    {"prompt_id": "CW-HLT-012", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "I struck my toe against a stone.", "ivie_ref": "", "notes": "Core word(s): toe"},
    {"prompt_id": "CW-HLT-013", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The nurse could not find a vein in my arm.", "ivie_ref": "", "notes": "Core word(s): vein"},
    {"prompt_id": "CW-HLT-014", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The doctor said his liver is not healthy.", "ivie_ref": "", "notes": "Core word(s): liver"},
    {"prompt_id": "CW-HLT-015", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "Smoke can damage the lung.", "ivie_ref": "", "notes": "Core word(s): lung"},
    {"prompt_id": "CW-HLT-016", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "She has pain near her kidney.", "ivie_ref": "", "notes": "Core word(s): kidney"},
    {"prompt_id": "CW-HLT-017", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The brain controls the whole body.", "ivie_ref": "", "notes": "Core word(s): brain"},
    {"prompt_id": "CW-HLT-018", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The nurse asked for a sample of your urine.", "ivie_ref": "", "notes": "Core word(s): urine"},
    {"prompt_id": "CW-HLT-019", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "Wash your hands well after touching feces.", "ivie_ref": "", "notes": "Core word(s): feces"},
    {"prompt_id": "CW-HLT-020", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "I had a strange dream last night.", "ivie_ref": "", "notes": "Core word(s): dream"},
    {"prompt_id": "CW-HLT-021", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "Cover your nose when you sneeze.", "ivie_ref": "", "notes": "Core word(s): sneeze"},
    {"prompt_id": "CW-HLT-022", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The sick child began to vomit.", "ivie_ref": "", "notes": "Core word(s): vomit"},
    {"prompt_id": "CW-HLT-023", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The patient may die without treatment.", "ivie_ref": "", "notes": "Core word(s): die"},
    {"prompt_id": "CW-HLT-024", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "The story is about a doctor and a witch.", "ivie_ref": "", "notes": "Core word(s): doctor, witch"},
    {"prompt_id": "CW-HLT-025", "category": "Health & Body", "type": "sentence", "template_id": "TPL-CW-HLT", "source_ref": "Core_wordws.txt", "en": "Do you smell something burning?", "ivie_ref": "", "notes": "Core word(s): smell"},
    {"prompt_id": "CW-FAM-001", "category": "Family & Community", "type": "sentence", "template_id": "TPL-CW-FAM", "source_ref": "Core_wordws.txt", "en": "Her twin lives in another town.", "ivie_ref": "", "notes": "Core word(s): twin"},
    {"prompt_id": "CW-FAM-002", "category": "Family & Community", "type": "sentence", "template_id": "TPL-CW-FAM", "source_ref": "Core_wordws.txt", "en": "The neighbours caught the thief.", "ivie_ref": "", "notes": "Core word(s): thief"},
    {"prompt_id": "CW-FAM-003", "category": "Family & Community", "type": "sentence", "template_id": "TPL-CW-FAM", "source_ref": "Core_wordws.txt", "en": "Long ago, a slave had no freedom.", "ivie_ref": "", "notes": "Core word(s): slave"},
    {"prompt_id": "CW-FAM-004", "category": "Family & Community", "type": "sentence", "template_id": "TPL-CW-FAM", "source_ref": "Core_wordws.txt", "en": "My great-grandmother is still alive.", "ivie_ref": "", "notes": "Core word(s): alive"},
    {"prompt_id": "CW-FAM-005", "category": "Family & Community", "type": "sentence", "template_id": "TPL-CW-FAM", "source_ref": "Core_wordws.txt", "en": "I do not hate anyone in this family.", "ivie_ref": "", "notes": "Core word(s): hate"},
    {"prompt_id": "CW-FAM-006", "category": "Family & Community", "type": "sentence", "template_id": "TPL-CW-FAM", "source_ref": "Core_wordws.txt", "en": "There is no need to fear your elders.", "ivie_ref": "", "notes": "Core word(s): fear"},
    {"prompt_id": "CW-FRM-001", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "That animal belongs to our neighbour.", "ivie_ref": "", "notes": "Core word(s): animal"},
    {"prompt_id": "CW-FRM-002", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The cat is sleeping beside the fire.", "ivie_ref": "", "notes": "Core word(s): cat"},
    {"prompt_id": "CW-FRM-003", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The chief rode a horse.", "ivie_ref": "", "notes": "Core word(s): horse"},
    {"prompt_id": "CW-FRM-004", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The bird has a broken wing.", "ivie_ref": "", "notes": "Core word(s): wing"},
    {"prompt_id": "CW-FRM-005", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The child picked up a red feather.", "ivie_ref": "", "notes": "Core word(s): feather"},
    {"prompt_id": "CW-FRM-006", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The dog is wagging its tail.", "ivie_ref": "", "notes": "Core word(s): tail"},
    {"prompt_id": "CW-FRM-007", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The goat broke one horn.", "ivie_ref": "", "notes": "Core word(s): horn"},
    {"prompt_id": "CW-FRM-008", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The bird carried a seed in its beak.", "ivie_ref": "", "notes": "Core word(s): beak"},
    {"prompt_id": "CW-FRM-009", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The animal left a claw mark on the tree.", "ivie_ref": "", "notes": "Core word(s): claw"},
    {"prompt_id": "CW-FRM-010", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "A lizard ran up the wall.", "ivie_ref": "", "notes": "Core word(s): lizard"},
    {"prompt_id": "CW-FRM-011", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "Do not swim where the crocodile lives.", "ivie_ref": "", "notes": "Core word(s): crocodile"},
    {"prompt_id": "CW-FRM-012", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "In the story, the tortoise was very clever.", "ivie_ref": "", "notes": "Core word(s): tortoise"},
    {"prompt_id": "CW-FRM-013", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "A rat has eaten the yam.", "ivie_ref": "", "notes": "Core word(s): rat"},
    {"prompt_id": "CW-FRM-014", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The monkey climbed to the top of the tree.", "ivie_ref": "", "notes": "Core word(s): monkey"},
    {"prompt_id": "CW-FRM-015", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "An elephant is bigger than a cow.", "ivie_ref": "", "notes": "Core word(s): elephant"},
    {"prompt_id": "CW-FRM-016", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "We heard about a lion that could not hunt.", "ivie_ref": "", "notes": "Core word(s): lion"},
    {"prompt_id": "CW-FRM-017", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The hunter saw an antelope in the bush.", "ivie_ref": "", "notes": "Core word(s): antelope"},
    {"prompt_id": "CW-FRM-018", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "A bat flew over our heads at dusk.", "ivie_ref": "", "notes": "Core word(s): bat"},
    {"prompt_id": "CW-FRM-019", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "Termite damage has weakened the wood.", "ivie_ref": "", "notes": "Core word(s): termite"},
    {"prompt_id": "CW-FRM-020", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "She found a louse in the child's head.", "ivie_ref": "", "notes": "Core word(s): louse"},
    {"prompt_id": "CW-FRM-021", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The bird pulled a worm from the soil.", "ivie_ref": "", "notes": "Core word(s): worm"},
    {"prompt_id": "CW-FRM-022", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "We found a big snail after the rain.", "ivie_ref": "", "notes": "Core word(s): snail"},
    {"prompt_id": "CW-FRM-023", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "A crab is hiding under the stone.", "ivie_ref": "", "notes": "Core word(s): crab"},
    {"prompt_id": "CW-FRM-024", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "A rainbow appeared after the rain.", "ivie_ref": "", "notes": "Core word(s): rainbow"},
    {"prompt_id": "CW-FRM-025", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "There is dew on the grass this morning.", "ivie_ref": "", "notes": "Core word(s): dew"},
    {"prompt_id": "CW-FRM-026", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "My uncle has never seen the sea.", "ivie_ref": "", "notes": "Core word(s): sea"},
    {"prompt_id": "CW-FRM-027", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "His shoes are covered in mud.", "ivie_ref": "", "notes": "Core word(s): mud"},
    {"prompt_id": "CW-FRM-028", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "Our farm is down in the valley.", "ivie_ref": "", "notes": "Core word(s): valley"},
    {"prompt_id": "CW-FRM-029", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "Few tall trees grow in the savanna.", "ivie_ref": "", "notes": "Core word(s): savanna"},
    {"prompt_id": "CW-FRM-030", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "Your shadow is short at noon.", "ivie_ref": "", "notes": "Core word(s): shadow"},
    {"prompt_id": "CW-FRM-031", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "Peel the bark from the branch.", "ivie_ref": "", "notes": "Core word(s): bark"},
    {"prompt_id": "CW-FRM-032", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "This tree has a yellow flower.", "ivie_ref": "", "notes": "Core word(s): flower"},
    {"prompt_id": "CW-FRM-033", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The oil palm is a useful palm tree.", "ivie_ref": "", "notes": "Core word(s): oil palm, palm tree"},
    {"prompt_id": "CW-FRM-034", "category": "Farming & Nature", "type": "sentence", "template_id": "TPL-CW-FRM", "source_ref": "Core_wordws.txt", "en": "The okra is ready to harvest.", "ivie_ref": "", "notes": "Core word(s): okra"},
    {"prompt_id": "CW-FOD-001", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-CW-FOD", "source_ref": "Core_wordws.txt", "en": "Hunger made the children weak.", "ivie_ref": "", "notes": "Core word(s): hunger"},
    {"prompt_id": "CW-FOD-002", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-CW-FOD", "source_ref": "Core_wordws.txt", "en": "This water will end your thirst.", "ivie_ref": "", "notes": "Core word(s): thirst"},
    {"prompt_id": "CW-FOD-003", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-CW-FOD", "source_ref": "Core_wordws.txt", "en": "Babies suck milk from the breast.", "ivie_ref": "", "notes": "Core word(s): suck"},
    {"prompt_id": "CW-FOD-004", "category": "Food & Cooking", "type": "sentence", "template_id": "TPL-CW-FOD", "source_ref": "Core_wordws.txt", "en": "Squeeze the juice into the cup.", "ivie_ref": "", "notes": "Core word(s): squeeze"},
    {"prompt_id": "CW-DAY-001", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Lean the ladder against the wall.", "ivie_ref": "", "notes": "Core word(s): wall"},
    {"prompt_id": "CW-DAY-002", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Wear your hat in the hot sun.", "ivie_ref": "", "notes": "Core word(s): hat"},
    {"prompt_id": "CW-DAY-003", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Ring the bell when it is time.", "ivie_ref": "", "notes": "Core word(s): bell"},
    {"prompt_id": "CW-DAY-004", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Extinguish the fire before you sleep.", "ivie_ref": "", "notes": "Core word(s): extinguish"},
    {"prompt_id": "CW-DAY-005", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Help me untie this knot.", "ivie_ref": "", "notes": "Core word(s): untie"},
    {"prompt_id": "CW-DAY-006", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Wake up before the cock crows.", "ivie_ref": "", "notes": "Core word(s): wake up"},
    {"prompt_id": "CW-DAY-007", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Lie down on the mat and rest.", "ivie_ref": "", "notes": "Core word(s): lie down"},
    {"prompt_id": "CW-DAY-008", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Pick up the spoon from the floor.", "ivie_ref": "", "notes": "Core word(s): pick up"},
    {"prompt_id": "CW-DAY-009", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "Do not drop the plate.", "ivie_ref": "", "notes": "Core word(s): drop"},
    {"prompt_id": "CW-DAY-010", "category": "Daily Life & Home", "type": "sentence", "template_id": "TPL-CW-DAY", "source_ref": "Core_wordws.txt", "en": "The children like to jump over the log.", "ivie_ref": "", "notes": "Core word(s): jump"},
    {"prompt_id": "CW-TRV-001", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-CW-TRV", "source_ref": "Core_wordws.txt", "en": "Follow me to the river.", "ivie_ref": "", "notes": "Core word(s): follow"},
    {"prompt_id": "CW-TRV-002", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-CW-TRV", "source_ref": "Core_wordws.txt", "en": "You lead the way.", "ivie_ref": "", "notes": "Core word(s): lead"},
    {"prompt_id": "CW-TRV-003", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-CW-TRV", "source_ref": "Core_wordws.txt", "en": "Let the old woman pass.", "ivie_ref": "", "notes": "Core word(s): pass"},
    {"prompt_id": "CW-TRV-004", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-CW-TRV", "source_ref": "Core_wordws.txt", "en": "We must climb the hill before dark.", "ivie_ref": "", "notes": "Core word(s): climb"},
    {"prompt_id": "CW-TRV-005", "category": "Travel & Transport", "type": "sentence", "template_id": "TPL-CW-TRV", "source_ref": "Core_wordws.txt", "en": "Descend the slope slowly.", "ivie_ref": "", "notes": "Core word(s): descend"},
    {"prompt_id": "CW-MKT-001", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-CW-MKT", "source_ref": "Core_wordws.txt", "en": "She is selling a gold ring.", "ivie_ref": "", "notes": "Core word(s): gold"},
    {"prompt_id": "CW-MKT-002", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-CW-MKT", "source_ref": "Core_wordws.txt", "en": "He paid for the silver chain.", "ivie_ref": "", "notes": "Core word(s): silver"},
    {"prompt_id": "CW-MKT-003", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-CW-MKT", "source_ref": "Core_wordws.txt", "en": "Measure the rice before you sell it.", "ivie_ref": "", "notes": "Core word(s): measure"},
    {"prompt_id": "CW-MKT-004", "category": "Market & Trade", "type": "sentence", "template_id": "TPL-CW-MKT", "source_ref": "Core_wordws.txt", "en": "Did you receive your change?", "ivie_ref": "", "notes": "Core word(s): receive"},
    {"prompt_id": "CW-TRD-001", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-CW-TRD", "source_ref": "Core_wordws.txt", "en": "The dancer is holding a spear.", "ivie_ref": "", "notes": "Core word(s): spear"},
    {"prompt_id": "CW-TRD-002", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-CW-TRD", "source_ref": "Core_wordws.txt", "en": "The hunter keeps his bow and arrow from old times.", "ivie_ref": "", "notes": "Core word(s): bow, arrow"},
    {"prompt_id": "CW-TRD-003", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-CW-TRD", "source_ref": "Core_wordws.txt", "en": "They fired a gun during the burial ceremony.", "ivie_ref": "", "notes": "Core word(s): gun"},
    {"prompt_id": "CW-TRD-004", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-CW-TRD", "source_ref": "Core_wordws.txt", "en": "The family will bury the elder on Saturday.", "ivie_ref": "", "notes": "Core word(s): bury"},
    {"prompt_id": "CW-TRD-005", "category": "Festivals & Tradition", "type": "sentence", "template_id": "TPL-CW-TRD", "source_ref": "Core_wordws.txt", "en": "Long ago, a warrior could pierce a shield with a spear.", "ivie_ref": "", "notes": "Core word(s): pierce"},
    {"prompt_id": "CW-SCH-001", "category": "School & Learning", "type": "sentence", "template_id": "TPL-CW-SCH", "source_ref": "Core_wordws.txt", "en": "I want to learn our language.", "ivie_ref": "", "notes": "Core word(s): learn"},
    {"prompt_id": "CW-SCH-002", "category": "School & Learning", "type": "sentence", "template_id": "TPL-CW-SCH", "source_ref": "Core_wordws.txt", "en": "Do you know the answer?", "ivie_ref": "", "notes": "Core word(s): know"},
    {"prompt_id": "CW-SCH-003", "category": "School & Learning", "type": "sentence", "template_id": "TPL-CW-SCH", "source_ref": "Core_wordws.txt", "en": "Raise your hand before you answer.", "ivie_ref": "", "notes": "Core word(s): answer"},
    {"prompt_id": "CW-SCH-004", "category": "School & Learning", "type": "sentence", "template_id": "TPL-CW-SCH", "source_ref": "Core_wordws.txt", "en": "Is this statement true or false?", "ivie_ref": "", "notes": "Core word(s): false"},
    {"prompt_id": "CW-ADJ-001", "category": "Core: Adjectives", "type": "sentence", "template_id": "TPL-CW-ADJ", "source_ref": "Core_wordws.txt", "en": "This bread is very soft.", "ivie_ref": "", "notes": "Core word(s): soft"},
    {"prompt_id": "CW-ADJ-002", "category": "Core: Adjectives", "type": "sentence", "template_id": "TPL-CW-ADJ", "source_ref": "Core_wordws.txt", "en": "The stone feels smooth.", "ivie_ref": "", "notes": "Core word(s): smooth"},
    {"prompt_id": "CW-ADJ-003", "category": "Core: Adjectives", "type": "sentence", "template_id": "TPL-CW-ADJ", "source_ref": "Core_wordws.txt", "en": "The bark of that tree is rough.", "ivie_ref": "", "notes": "Core word(s): rough"},
    {"prompt_id": "CW-ADJ-004", "category": "Core: Adjectives", "type": "sentence", "template_id": "TPL-CW-ADJ", "source_ref": "Core_wordws.txt", "en": "That stick is crooked.", "ivie_ref": "", "notes": "Core word(s): crooked"},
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
