# North Ibie (Etsako) Speech & Text Crowdsourcing App

A lightweight, mobile-first web application built to crowdsource, peer-review, and export paired English-to-North Ibie (Etsako) text translations and voice recordings. The resulting dataset is structured for training Automatic Speech Recognition (ASR), Text-to-Speech (TTS), and Neural Machine Translation (NMT) models for low-resource Edoid languages.

## Key Features

• Zero-Build Static Architecture: Built as a single-file web application (index.html) for free, instant hosting on GitHub Pages.
• Etsako/Edoid Orthography Helper: Includes one-tap Unicode buttons for sub-dots, digraphs, and tonal diacritics (ẹ, ọ, gb, kp, gh, kh, vb, rh, etc.).
• In-Browser Audio Capture: Uses the native MediaRecorder API to capture, review, and upload spoken translations directly from mobile or desktop browsers.
• Peer-Review Validation Mode: Allows native speakers to listen to pending community submissions and vote on accuracy before data is marked as verified.
• ML-Ready Dataset Export: Exports verified records with anonymous speaker metadata (speaker_id, village/dialect, age_group, gender) in JSON and CSV formats ready for Hugging Face, Whisper, or SeamlessM4T fine-tuning.
• Local Demo Fallback: Runs offline using localStorage if Firebase credentials are not configured.

## Tech Stack

• Frontend: Vanilla HTML5, CSS3, JavaScript (ES Modules)
• Backend & Storage: Firebase Firestore & Firebase Cloud Storage
• Hosting: GitHub Pages

## Setup & Deployment

1. Configure Firebase: Create a free Firebase project, enable Firestore Database and Storage, and paste your firebaseConfig keys into the <script> section of index.html.
2. Deploy to GitHub Pages: Push index.html to your main branch, navigate to Settings > Pages, and set the source branch to main.


## Push Notifications (FCM)

- **Service Worker (`firebase-messaging-sw.js`)**: Handles background FCM payloads and routes notification clicks.
- **Client Module (`js/fcm-notifications.js`)**: Requests permission, registers FCM web tokens in `notification_subscribers/{userId}`, displays foreground banners, and triggers streak-congratulation alerts when `streak.count > 1`.
- **Sender Script (`scripts/send_fcm_notifications.mjs`)**: Uses `firebase-admin` (`IVIE_SERVICE_ACCOUNT`) to send streak-at-risk urges, streak congratulations, hometown ranking updates, and daily check-ins, pruning invalid tokens.
- **Scheduler (`.github/workflows/fcm_notifications.yml`)**: Runs scheduled FCM dispatches via GitHub Actions.
