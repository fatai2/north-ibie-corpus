const GOAL_KEY = "north_ibie_daily_goal_v1";
const STREAK_KEY = "north_ibie_streak_v1";

export const DOMAIN_BADGES = [
  { id: "greetings", label: "Greetings Guardian", category: "Greetings", threshold: 6 },
  { id: "numbers_time", label: "Numbers & Time Master", category: "Numbers & Time", threshold: 30 },
  { id: "family_community", label: "Family & Community Keeper", category: "Family & Community", threshold: 20 },
  { id: "daily_life_home", label: "Daily Life & Home Pro", category: "Daily Life & Home", threshold: 12 },
  { id: "farming_nature", label: "Farming & Nature Steward", category: "Farming & Nature", threshold: 12 },
  { id: "food_cooking", label: "Food & Cooking Maestro", category: "Food & Cooking", threshold: 12 },
  { id: "market_trade", label: "Market & Trade Pro", category: "Market & Trade", threshold: 8 },
  { id: "health_body", label: "Health & Body Guardian", category: "Health & Body", threshold: 8 },
  { id: "travel_transport", label: "Travel & Transport Navigator", category: "Travel & Transport", threshold: 8 },
  { id: "festivals_tradition", label: "Festivals & Tradition Keeper", category: "Festivals & Tradition", threshold: 8 },
  { id: "school_learning", label: "School & Learning Scholar", category: "School & Learning", threshold: 6 },
  { id: "core_adjectives", label: "Adjectives Ace", category: "Core: Adjectives", threshold: 12 },
  { id: "core_conjunctions", label: "Conjunctions Connector", category: "Core: Conjunctions", threshold: 20 },
  { id: "core_prepositions", label: "Prepositions Pathfinder", category: "Core: Prepositions", threshold: 12 },
  { id: "core_questions", label: "Questions Inquirer", category: "Core: Questions", threshold: 8 },
  { id: "core_verbs", label: "Verbs Virtuoso", category: "Core: Verbs", threshold: 6 }
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function recordSessionActivity({ targetClips = 5, targetReviews = 3, kind = "recording" } = {}) {
  const today = todayKey();
  let goal = { date: today, recordings: 0, reviews: 0, targetClips, targetReviews };
  try {
    const saved = JSON.parse(localStorage.getItem(GOAL_KEY) || "null");
    if (saved && saved.date === today) goal = { ...goal, ...saved };
  } catch {}

  if (kind === "recording") goal.recordings += 1;
  if (kind === "review") goal.reviews += 1;
  localStorage.setItem(GOAL_KEY, JSON.stringify(goal));

  let streak = { count: 0, lastActive: null, graceUsedFor: null };
  try {
    streak = { ...streak, ...JSON.parse(localStorage.getItem(STREAK_KEY) || "{}") };
  } catch {}

  if (streak.lastActive !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
    if (streak.lastActive === yesterday) {
      streak.count += 1;
    } else if (streak.lastActive === twoDaysAgo && streak.graceUsedFor !== yesterday) {
      streak.count += 1;
      streak.graceUsedFor = yesterday;
    } else {
      streak.count = 1;
    }
    streak.lastActive = today;
    localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
  }

  return { goal, streak };
}

// Read today's goal and streak without counting a new activity
export function readSessionState() {
  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; }
  };
  const day = (ago) => new Date(Date.now() - ago * 86400000).toISOString().slice(0, 10);
  const g = read(GOAL_KEY);
  const s = read(STREAK_KEY) || { count: 0 };
  const alive = [day(0), day(1)].includes(s.lastActive) ||
    (s.lastActive === day(2) && s.graceUsedFor !== day(1));
  return {
    goal: { recordings: 0, reviews: 0, targetClips: 5, targetReviews: 3, ...(g?.date === day(0) ? g : {}) },
    streak: { ...s, count: alive ? s.count : 0 }
  };
}

export function computeGamificationSnapshot(submissions = [], speakerId = "") {
  const mine = submissions.filter((s) => s.speaker_id === speakerId && s.status !== "rejected");
  const verifiedMine = mine.filter((s) => s.status === "verified");
  const verifiedCorpusTotal = submissions.filter((s) => s.status === "verified").length;

  const points = mine.length * 10 + verifiedMine.length * 25;

  const byCategory = new Map();
  for (const row of mine) {
    const cat = row.category || "Community";
    byCategory.set(cat, (byCategory.get(cat) || 0) + 1);
  }

  const badges = DOMAIN_BADGES.map((b) => ({
    ...b,
    count: byCategory.get(b.category) || 0,
    unlocked: (byCategory.get(b.category) || 0) >= b.threshold
  }));

  const villageMap = new Map();
  for (const row of submissions) {
    if (row.status === "rejected" || !row.village) continue;
    const entry = villageMap.get(row.village) || { village: row.village, total: 0, verified: 0 };
    entry.total += 1;
    if (row.status === "verified") entry.verified += 1;
    villageMap.set(row.village, entry);
  }

  const villages = Array.from(villageMap.values()).sort((a, b) => b.verified - a.verified || b.total - a.total);

  return {
    points,
    totalMine: mine.length,
    verifiedMine: verifiedMine.length,
    verifiedCorpusTotal,
    badges,
    villages
  };
}

function getShareBridge() {
  const bridge = window.NorthIbieShare;
  if (!bridge || typeof bridge.buildShareSummary !== "function" || typeof bridge.shareProgress !== "function") {
    return null;
  }
  return bridge;
}

export function renderGamificationPanel(container, snapshot, sessionState, context = {}) {
  if (!container) return;
  const { goal, streak } = sessionState || {
    goal: { recordings: 0, reviews: 0, targetClips: 5, targetReviews: 3 },
    streak: { count: 0 }
  };

  const clipPct = Math.min(100, Math.round((goal.recordings / goal.targetClips) * 100));
  const badgeHtml = snapshot.badges
    .map((b) => `<span class="badge ${b.unlocked ? "badge-live" : ""}">${b.label}: ${b.count}/${b.threshold}</span>`)
    .join(" ");

  const villageRows = snapshot.villages
    .slice(0, 6)
    .map((v) => `<li><strong>${String(v.village).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}</strong> — ${v.verified} verified / ${v.total} total</li>`)
    .join("");

  // Green until this browser has registered alerts for the signed-in user
  const ALERTS_KEY = "north_ibie_alerts_uid";
  let alertsOn = false;
  try {
    alertsOn = typeof Notification !== "undefined" && Notification.permission === "granted" &&
      !!context.speakerId && localStorage.getItem(ALERTS_KEY) === context.speakerId;
  } catch {}
  const offStyle = "background:#15803d;border-color:#15803d;color:#fff;";

  container.innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div><strong>Your Daily Goal:</strong> ${goal.recordings}/${goal.targetClips} clips • ${goal.reviews}/${goal.targetReviews} reviews • <strong>Streak:</strong> ${streak.count}d • <strong>Points:</strong> ${snapshot.points}</div>
        <progress value="${clipPct}" max="100" style="width:100%;margin:0.4rem 0;"></progress>
        <button type="button" class="btn btn-secondary" data-share-progress>Share Progress</button>
        <button type="button" class="btn btn-secondary" data-enable-notifications style="${alertsOn ? "" : offStyle}">${alertsOn ? "Push Alerts On" : "Enable Push Alerts"}</button>
        <span class="muted" data-fcm-status style="font-size:0.85rem;"></span>
        <span class="muted" data-share-status style="font-size:0.85rem;"></span>
      </div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div><strong>Your Awards</strong></div>
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin:0.4rem 0;">${badgeHtml}</div>
      </div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <div><strong>Hometown Rankings</strong></div>
        <ul style="margin:0.4rem 0 0;padding-left:1.2rem;">${villageRows || "<li>No village totals yet.</li>"}</ul>
      </div>
    </div>
  `;

	const notifyBtn = container.querySelector("[data-enable-notifications]");
	const fcmStatusEl = container.querySelector("[data-fcm-status]");
	if (notifyBtn) {
	  notifyBtn.addEventListener("click", async () => {
		 const fcmMod = window.NorthIbieFCM;
		 if (!fcmMod || typeof fcmMod.enableFcmNotifications !== "function") {
			if (fcmStatusEl) fcmStatusEl.textContent = "FCM module not loaded.";
			return;
		 }
		 notifyBtn.disabled = true;
		 try {
			const res = await fcmMod.enableFcmNotifications({
			  firebaseConfig: context.firebaseConfig,
			  vapidKey: context.vapidKey,
			  userId: context.speakerId,
			  hometown: context.village || snapshot.villages[0]?.village || "your hometown",
			  db: context.db,
			  firestoreModule: context.firestoreModule
			});
			if (res.status === "registered" && context.speakerId) {
			  localStorage.setItem(ALERTS_KEY, context.speakerId);
			  notifyBtn.removeAttribute("style");
			  notifyBtn.textContent = "Push Alerts On";
			}
			if (fcmStatusEl) {
			  fcmStatusEl.textContent =
				 res.status === "registered"
					? "Push notifications enabled."
					: res.status === "granted_local_only"
					  ? "Browser alerts enabled (add FCM keys for background push)."
					  : `Notifications: ${res.status}`;
			}
		 } catch (err) {
			console.error("Push setup failed:", err);
			if (fcmStatusEl) fcmStatusEl.textContent = "Could not enable alerts. Please try again.";
		 } finally {
			notifyBtn.disabled = false;
		 }
	  });
 }

  const shareBtn = container.querySelector("[data-share-progress]");
  const statusEl = container.querySelector("[data-share-status]");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", async () => {
    const bridge = getShareBridge();
    if (!bridge) {
      if (statusEl) statusEl.textContent = "Share unavailable: NorthIbieShare is not loaded.";
      return;
    }

    const summary = bridge.buildShareSummary({
      village: context.village || snapshot.villages[0]?.village || "North Ibie",
      sessionClips: goal.recordings,
      verifiedTotal: snapshot.verifiedCorpusTotal ?? snapshot.verifiedMine,
      milestone: context.milestone || 500
    });

    shareBtn.disabled = true;
    try {
      const outcome = await bridge.shareProgress(summary);
      if (statusEl) {
        statusEl.textContent =
          outcome === "shared"
            ? "Shared progress card."
            : outcome === "copied"
              ? "Progress summary copied to clipboard."
              : "Share/clipboard is not supported on this browser.";
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = err?.name === "AbortError" ? "Share canceled." : "Could not share progress.";
      }
    } finally {
      shareBtn.disabled = false;
    }
  });
}
