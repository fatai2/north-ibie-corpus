import fs from "node:fs";
import path from "node:path";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

const serviceAccount = JSON.parse(process.env.IVIE_SERVICE_ACCOUNT);

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

async function exportDatabase() {
  const collections = await db.listCollections();
  const data = {};

  for (const collection of collections) {
    const snapshot = await collection.get();
    data[collection.id] = {};
    snapshot.forEach(doc => {
      data[collection.id][doc.id] = doc.data();
    });
  }

  fs.writeFileSync('firestore-export.json', JSON.stringify(data, null, 2));
  console.log('Export complete!');
}

exportDatabase();
