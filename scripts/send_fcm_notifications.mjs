import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { getMessaging } from "firebase-admin/messaging";

const rawServiceAccount = process.env.IVIE_SERVICE_ACCOUNT;
if (!rawServiceAccount) {
  console.error("Missing IVIE_SERVICE_ACCOUNT environment variable.");
  process.exit(1);
}

let serviceAccount;
try {
  serviceAccount = JSON.parse(rawServiceAccount);
} catch (err) {
  console.error("Invalid IVIE_SERVICE_ACCOUNT JSON:", err?.message || err);
  process.exit(1);
}

const app = getApps().length
  ? getApps()[0]
  : initializeApp({ credential: cert(serviceAccount) });

const db = getFirestore(app);
const messaging = getMessaging(app);

function todayInTimezone(tz = "UTC") {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function buildMessage(sub, townRankMap) {
  const prefs = sub.prefs || {};
  const hometown = sub.hometown || "your hometown";
  const streakDays = Number(sub.streakDays || 0);
  const today = todayInTimezone(sub.timezone || "UTC");
  const activeToday = sub.lastActiveDate === today;
  const rankInfo = townRankMap.get(hometown);

  if (!activeToday && streakDays > 1 && prefs.streakAlerts !== false) {
    return {
      type: "streak_risk",
      title: `Don't lose your ${streakDays}-day streak!`,
      body: `Complete one prompt today to keep your ${streakDays}-day streak alive for ${hometown}.`
    };
  }

  if (activeToday && streakDays > 1 && sub.lastStreakCongratulatedDate !== today && prefs.streakAlerts !== false) {
    return {
      type: "streak_congrats",
      title: `${streakDays}-day streak!`,
      body: `Congrats on ${streakDays} consecutive days contributing to North Ibie.`
    };
  }

  if (prefs.hometownRankings !== false && rankInfo) {
    return {
      type: "hometown_rank",
      title: `${hometown} is #${rankInfo.rank} on the board`,
      body: `${hometown} has ${rankInfo.verified} verified clips. Log a few prompts to climb higher!`
    };
  }

  if (prefs.dailyReminder !== false) {
    return {
      type: "daily_reminder",
      title: "Daily Etsako check-in",
      body: `A few minutes today helps preserve North Ibie and boosts ${hometown}.`
    };
  }

  return null;
}

async function main() {
  const mode = process.env.FCM_MODE || "daily"; // "daily" | "streak_risk" | "hometown_rank"
  const subsSnap = await db.collection("notification_subscribers").get();
  if (subsSnap.empty) {
    console.log("No notification subscribers found.");
    return;
  }

  // Compute hometown rankings from submissions
  const subDocs = await db.collection("submissions").get();
  const townTotals = new Map();
  subDocs.forEach((doc) => {
    const row = doc.data();
    if (row.status === "rejected" || !row.village) return;
    const entry = townTotals.get(row.village) || { village: row.village, verified: 0, total: 0 };
    entry.total += 1;
    if (row.status === "verified") entry.verified += 1;
    townTotals.set(row.village, entry);
  });

  const rankedTowns = Array.from(townTotals.values()).sort(
    (a, b) => b.verified - a.verified || b.total - a.total
  );
  const townRankMap = new Map();
  rankedTowns.forEach((t, idx) => townRankMap.set(t.village, { ...t, rank: idx + 1 }));

  let sentCount = 0;

  for (const docSnap of subsSnap.docs) {
    const sub = docSnap.data();
    const tokens = Array.isArray(sub.fcmTokens) ? sub.fcmTokens.filter(Boolean) : [];
    if (!tokens.length || sub.prefs?.enabled === false) continue;

    const msg = buildMessage(sub, townRankMap);
    if (!msg) continue;
    if (mode === "streak_risk" && msg.type !== "streak_risk") continue;
    if (mode === "hometown_rank" && msg.type !== "hometown_rank") continue;

    const response = await messaging.sendEachForMulticast({
      tokens,
      notification: { title: msg.title, body: msg.body },
      data: { type: msg.type, hometown: sub.hometown || "", route: "./" }
    });

    sentCount += response.successCount;

    const staleTokens = [];
    response.responses.forEach((r, i) => {
      if (!r.success) {
        const code = r.error?.code;
        if (
          code === "messaging/invalid-registration-token" ||
          code === "messaging/registration-token-not-registered"
        ) {
          staleTokens.push(tokens[i]);
        }
      }
    });

    const updates = {};
    if (staleTokens.length) {
      updates.fcmTokens = FieldValue.arrayRemove(...staleTokens);
    }
    if (msg.type === "streak_congrats") {
      updates.lastStreakCongratulatedDate = todayInTimezone(sub.timezone || "UTC");
    }
    if (Object.keys(updates).length) {
      await docSnap.ref.set(updates, { merge: true });
    }
  }

  console.log(`FCM run complete (mode=${mode}). Delivered ${sentCount} notification(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
