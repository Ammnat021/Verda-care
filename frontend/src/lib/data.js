import { collection, getDocs, query, where, orderBy, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function getProducts(category) {
  const ref = collection(db, "products");
  const q = category ? query(ref, where("category", "==", category)) : ref;
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data());
}

export async function searchProducts(text) {
  const all = await getProducts();
  const t = text.trim().toLowerCase();
  return all.filter((p) =>
    [p.name, p.tagline, p.description, p.sub, ...(p.tags || [])]
      .join(" ").toLowerCase().includes(t)
  );
}

export async function getNews() {
  const snap = await getDocs(query(collection(db, "news"), orderBy("date", "desc")));
  return snap.docs.map((d) => d.data());
}

export async function sendContactMessage(data) {
  await addDoc(collection(db, "contact_messages"), { ...data, createdAt: serverTimestamp() });
  return { message: "Thank you — your message has been received." };
}

const FIREBASE_ERRORS = {
  "auth/invalid-credential": "Invalid email or password",
  "auth/wrong-password": "Invalid email or password",
  "auth/user-not-found": "No account found with this email",
  "auth/email-already-in-use": "An account with this email already exists",
  "auth/weak-password": "Password must be at least 6 characters",
  "auth/invalid-email": "Please enter a valid email address",
  "auth/too-many-requests": "Too many failed attempts. Try again later.",
};

export function formatApiError(e) {
  if (e?.code && FIREBASE_ERRORS[e.code]) return FIREBASE_ERRORS[e.code];
  if (typeof e?.message === "string" && e.message) return e.message;
  return "Something went wrong. Please try again.";
}