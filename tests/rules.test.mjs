import { test, before, after } from "node:test";
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, setDoc, runTransaction } from "firebase/firestore";

let env;
const as = (uid) => env.authenticatedContext(uid).firestore();
const clip = { owner_uid: "owner", status: "pending", upvotes: 0, downvotes: 0 };
// One Firestore instance per vote, with the same reads and writes as handleVote
const vote = (uid, up, status, extra = {}) => {
  const db = as(uid);
  const clipRef = doc(db, "submissions/a");
  const reviewRef = doc(db, "submissions/a/reviews", uid);
  return runTransaction(db, async (tx) => {
    await tx.get(reviewRef);
    await tx.get(clipRef);
    tx.set(reviewRef, { approve: true });
    tx.update(clipRef, { upvotes: up, status, ...extra });
  });
};
before(async () => {
  env = await initializeTestEnvironment({ projectId: "demo-test", firestore: { rules: readFileSync("firestore.rules", "utf8") } });
});
after(() => env.cleanup());

test("create needs sign-in and your own id", async () => {
  await assertFails(setDoc(doc(env.unauthenticatedContext().firestore(), "submissions/x"), clip));
  await assertFails(setDoc(doc(as("other"), "submissions/x"), clip));
  await assertSucceeds(setDoc(doc(as("owner"), "submissions/a"), clip));
});
test("voting", async () => {
  await assertFails(vote("owner", 1, "pending"));
  await assertFails(vote("r1", 1, "verified"));
  await assertFails(vote("r1", 1, "pending", { owner_uid: "r1" }));
  await assertSucceeds(vote("r1", 1, "pending"));
  await assertFails(vote("r1", 2, "verified"));
  await assertSucceeds(vote("r2", 2, "verified"));
  await assertFails(vote("r3", 3, "verified"));
});
test("notification records are private to their user", async () => {
  await assertSucceeds(setDoc(doc(as("u1"), "notification_subscribers/u1"), { userId: "u1", streakDays: 1 }, { merge: true }));
  await assertFails(setDoc(doc(as("u2"), "notification_subscribers/u1"), { userId: "u1", streakDays: 9 }, { merge: true }));
});
