import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  collection,
  query,
  where,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAmxRpPe-uQCn7GDZjX77XGf5Xy1wcUf-U",
  authDomain: "prajank.firebaseapp.com",
  projectId: "prajank",
  storageBucket: "prajank.firebasestorage.app",
  messagingSenderId: "894701567571",
  appId: "1:894701567571:web:a73ddfc48f6a2498d6d0a6",
  measurementId: "G-X163LGKMJN"
};

let firestoreDb = null;

function initCloud() {
  try {
    const app = initializeApp(firebaseConfig);
    firestoreDb = getFirestore(app);
    window.PrajanikCloud.ready = true;
    window.dispatchEvent(new CustomEvent("prajanik-cloud-ready", { detail: { projectId: firebaseConfig.projectId } }));
    return true;
  } catch (err) {
    console.warn("Firebase initialization failed (continuing offline):", err);
    window.PrajanikCloud.ready = false;
    return false;
  }
}

async function syncApplication(id, record, ownerId) {
  if (!firestoreDb) throw new Error("Firebase database not connected");
  const payload = {
    id,
    owner_id: ownerId || record.mobile || "guest",
    name: record.name,
    mobile: record.mobile,
    service: record.service,
    location: record.location || "",
    details: record.details,
    created: record.created,
    date_modified: record.date_modified || record.created,
    rule_version: record.rule_version || "demo-v2",
    submitted_by_role: record.submitted_by_role || "Citizen",
    client_id: record.client_id || id,
    status: "SYNCED",
    attachment_meta: record.attachment
      ? {
          name: record.attachment.name,
          type: record.attachment.type,
          size: record.attachment.size
        }
      : null,
    synced_at: serverTimestamp()
  };
  await setDoc(doc(firestoreDb, "applications", id), payload, { merge: true });
  return true;
}

async function saveProfile(userId, profile, role) {
  if (!firestoreDb) throw new Error("Firebase database not connected");
  await setDoc(
    doc(firestoreDb, "profiles", String(userId)),
    {
      ...profile,
      role: role || "Citizen",
      updated_at: serverTimestamp()
    },
    { merge: true }
  );
  return true;
}

async function deleteApplication(id) {
  if (!firestoreDb) return false;
  await deleteDoc(doc(firestoreDb, "applications", id));
  return true;
}

async function fetchUserApplications(ownerId) {
  if (!firestoreDb) return [];
  const q = query(collection(firestoreDb, "applications"), where("owner_id", "==", String(ownerId)));
  const snap = await getDocs(q);
  const out = [];
  snap.forEach((docSnap) => out.push({ id: docSnap.id, ...docSnap.data() }));
  return out;
}

window.PrajanikCloud = {
  ready: false,
  projectId: firebaseConfig.projectId,
  syncApplication,
  saveProfile,
  deleteApplication,
  fetchUserApplications
};

initCloud();
