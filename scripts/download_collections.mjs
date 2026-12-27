import fs from "node:fs";
import path from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const serviceAccount = JSON.parse(process.env.IVIE_SERVICE_ACCOUNT);

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

async function getSubcollections(docRef) {
  const subcollections = await docRef.listCollections();
  const subData = {};

  for (const subcol of subcollections) {
    subData[subcol.id] = await exportCollection(subcol);
  }
  return subData;
}

async function exportCollection(collectionRef) {
  const snapshot = await collectionRef.get();
  const docs = {};

  for (const doc of snapshot.docs) {
    const docData = doc.data();
    const subcollections = await getSubcollections(doc.ref);

    docs[doc.id] = {
      ...docData,
      ...(Object.keys(subcollections).length > 0 && { __subcollections__: subcollections })
    };
  }
  return docs;
}

async function exportDatabase() {
  if (!process.env.IVIE_SERVICE_ACCOUNT) {
    throw new Error("Missing IVIE_SERVICE_ACCOUNT environment variable.");
  }

  const collections = await db.listCollections();
  const fullExport = {};

  for (const collection of collections) {
    console.log(`Exporting collection: ${collection.id}...`);
    fullExport[collection.id] = await exportCollection(collection);
  }

  const outputPath = path.resolve("firestore-export.json");
  fs.writeFileSync(outputPath, JSON.stringify(fullExport, null, 2));
  console.log(`Export complete! Saved to ${outputPath}`);
}

exportDatabase().catch((err) => {
  console.error("Export failed:", err);
  process.exit(1);
});
