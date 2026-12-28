const FCM_PREFS_KEY = "north_ibie_fcm_prefs_v1";
const FCM_TOKEN_KEY = "north_ibie_fcm_token_v1";
const LAST_CONGRATS_KEY = "north_ibie_last_streak_congrats_v1";

export function loadNotificationPrefs() {
  const defaults = {
    enabled: false,
    dailyReminder: true,
    streakAlerts: true,
    hometownRankings: true
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(FCM_PREFS_KEY) || "{}") };
  } catch {
    return defaults;
  }
}

export function saveNotificationPrefs(prefs) {
  const next = { ...loadNotificationPrefs(), ...prefs };
  localStorage.setItem(FCM_PREFS_KEY, JSON.stringify(next));
  return next;
}

export function buildStreakNotificationCopy(streakDays, hometown = "your hometown") {
  if (streakDays > 1) {
    return {
      title: `${streakDays}-day streak!`,
      body: `Congratulations on ${streakDays} consecutive days contributing to North Ibie. Keep it going for ${hometown}!`
    };
  }
  return {
    title: "Daily North Ibie check-in",
    body: `Record a prompt or review a clip today to represent ${hometown}.`
  };
}

export function buildStreakRiskCopy(streakDays, hometown = "your hometown") {
  if (streakDays > 1) {
    return {
      title: `Don't lose your ${streakDays}-day streak!`,
      body: `You haven't logged activity today. Complete one prompt before midnight to protect your streak for ${hometown}.`
    };
  }
  return {
    title: `See how ${hometown} is ranking`,
    body: "Check the hometown leaderboard and add a few verified prompts today."
  };
}

export function showInAppBanner(title, body, container = document.body) {
  if (!container) return;
  const existing = container.querySelector("[data-fcm-toast]");
  if (existing) existing.remove();

  const el = document.createElement("div");
  el.setAttribute("data-fcm-toast", "true");
  el.style.cssText = [
    "position:fixed",
    "bottom:1rem",
    "right:1rem",
    "max-width:360px",
    "z-index:9999",
    "background:#111827",
    "color:#f9fafb",
    "padding:0.85rem 1rem",
    "border-radius:10px",
    "box-shadow:0 10px 25px rgba(0,0,0,0.25)",
    "font-family:system-ui,-apple-system,sans-serif"
  ].join(";");
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:start;gap:0.75rem;">
      <div>
        <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(title)}</div>
        <div style="font-size:0.85rem;opacity:0.9;margin-top:0.2rem;">${escapeHtml(body)}</div>
      </div>
      <button type="button" aria-label="Dismiss" style="background:none;border:none;color:#9ca3af;cursor:pointer;font-size:1rem;">✕</button>
    </div>
  `;
  el.querySelector("button")?.addEventListener("click", () => el.remove());
  container.appendChild(el);
  setTimeout(() => el.remove(), 6000);
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function enableFcmNotifications({
  firebaseConfig = null,
  vapidKey = "",
  userId = "",
  hometown = "your hometown",
  db = null,
  firestoreModule = null
} = {}) {
  if (typeof Notification === "undefined") {
    return { status: "unsupported" };
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    saveNotificationPrefs({ enabled: false });
    return { status: permission };
  }

  saveNotificationPrefs({ enabled: true });

  const hasConfig = firebaseConfig?.apiKey && !String(firebaseConfig.apiKey).startsWith("REPLACE_");
  if (!hasConfig || !vapidKey || !("serviceWorker" in navigator)) {
    return { status: "granted_local_only" };
  }

  const [{ initializeApp, getApps }, { getMessaging, getToken, onMessage }] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging.js")
  ]);

  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  const registration = await navigator.serviceWorker.register("./firebase-messaging-sw.js");
  const messaging = getMessaging(app);
  const token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: registration });

  if (token) {
    localStorage.setItem(FCM_TOKEN_KEY, token);
    if (db && firestoreModule && userId) {
      const { doc, setDoc, arrayUnion } = firestoreModule;
      await setDoc(
        doc(db, "notification_subscribers", userId),
        {
          userId,
          hometown,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
          fcmTokens: arrayUnion(token),
          prefs: loadNotificationPrefs(),
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      );
    }
  }

  onMessage(messaging, (payload) => {
    const title = payload.notification?.title || payload.data?.title || "North Ibie Corpus";
    const body = payload.notification?.body || payload.data?.body || "Check your daily streak and hometown rank.";
    showInAppBanner(title, body);
  });

  return { status: "registered", token };
}

export async function syncStreakAndNotify({
  streak,
  hometown = "your hometown",
  speakerId = "",
  db = null,
  firestoreModule = null
} = {}) {
  const prefs = loadNotificationPrefs();
  const today = new Date().toISOString().slice(0, 10);
  const count = streak?.count || 0;

  await setDoc(
      doc(db, "notification_subscribers", speakerId),
      {
        userId: speakerId,
        streakDays: count,
        lastActiveDate: streak?.lastActive || today,
        hometown,
        prefs,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );

  if (prefs.streakAlerts && count > 1) {
    const lastCongrats = localStorage.getItem(LAST_CONGRATS_KEY);
    if (lastCongrats !== today) {
      localStorage.setItem(LAST_CONGRATS_KEY, today);
      const copy = buildStreakNotificationCopy(count, hometown);
      showInAppBanner(copy.title, copy.body);
      if (typeof Notification !== "undefined" && Notification.permission === "granted" && "serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        reg?.showNotification(copy.title, { body: copy.body, tag: "streak-congrats" });
      }
    }
  }

  if (db && firestoreModule && speakerId) {
    const { doc, setDoc } = firestoreModule;
    await setDoc(
      doc(db, "notification_subscribers", speakerId),
      {
        streakDays: count,
        lastActiveDate: streak?.lastActive || today,
        hometown,
        prefs,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );
  }
}
