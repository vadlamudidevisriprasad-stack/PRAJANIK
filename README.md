# Prajanik — Official Offline Public Services Portal

**Prajanik** is an offline-first Progressive Web App (PWA) designed for citizens and Common Service Centre (CSC) workers—especially in rural and low/no-network areas. It enables users to browse public services, prepare welfare and certificate applications with encrypted local storage, get step-by-step multilingual voice guidance, print acknowledgement receipts, and sync queued records to **Firebase Cloud Firestore** whenever connectivity returns.

## Key Features

- **100% Offline-First PWA:** Installable web app with a versioned Service Worker (`sw.js`) and zero external CSS/font dependencies—keeps working even with zero signal.
- **Custom Prajanik Branding & Icons:** Official Prajanik stamp logo, favicon, Apple touch icon, and web app manifest (`icons/`).
- **Offline-First Multilingual Voice Assistant:**
  - Floating **Voice Help** button accessible on every screen in **English**, **తెలుగు (Telugu)**, and **हिन्दी (Hindi)**.
  - Context-aware **Read this page**, **Guide my form** (step-by-step field highlighting with **Repeat** / **Next**), **Hear services**, and **My applications** spoken summaries.
  - **Slow voice (0.78×)** toggle for easier listening.
  - **Confidentiality safeguard:** Never reads OTP digits aloud—instructs users privately instead.
  - Best-effort **Speak command** voice recognition with friendly offline fallback.
- **Encrypted Local Storage + Firebase Cloud Sync:**
  - Drafts and attachments are encrypted locally using **Web Crypto AES-GCM** inside **IndexedDB** (with persistent key so drafts survive browser restarts).
  - Syncs queued applications to **Firebase Cloud Firestore (`prajank`)** collections (`applications` & `profiles`) when back online using UUID document IDs for idempotency.
- **Public Services Directory:** Pre-built catalog for *Pension Assistance*, *Ration Card Service*, *Income Certificate*, *Residence Certificate*, *Birth / Death Certificate*, and *Other Public Service* with timelines, required documents, and one-click **Apply now**.
- **Role-Aware Demo OTP Login:** Choose **Citizen** or **CSC Worker** with 10-digit mobile + local 6-digit demo OTP verification (5-minute validity).
- **Full Draft Management & Print Receipts:** View, edit, delete, search, filter, export JSON backups, and print clean acknowledgement slips (`@media print`).

## Project Structure

```text
prajanik-official-website/
├── index.html             # Portal markup, modals, & Voice Assistant UI
├── styles.css             # Responsive offline-first styling & print layout
├── app.js                 # App state, IndexedDB/AES-GCM vault, i18n, & Voice Assistant
├── firebase-db.js         # Firebase Web SDK v10 Cloud Firestore integration
├── sw.js                  # Service Worker for offline caching
├── manifest.webmanifest   # PWA install manifest
├── icons/                 # Official Prajanik logo & SVG app icons
└── README.md              # Project overview & setup guide
```

## Run Locally

Service workers and Web Crypto require `localhost` or `HTTPS`:

```bash
python -m http.server 8000
```

Open **http://localhost:8000** in Chrome or Edge. Load once, then toggle **DevTools → Network → Offline** to verify offline operation.

## Important Prototype & Security Notes

- The login screen uses a **local demonstration OTP** (no SMS is sent). Do not enter real Aadhaar numbers, bank details, or sensitive citizen records.
- For production deployment, enable **Firebase Phone Authentication**, enforce strict **Cloud Firestore Security Rules** (`firestore.rules`), derive encryption keys securely on-device, and move privileged CSC worker role assignment to a trusted backend.
