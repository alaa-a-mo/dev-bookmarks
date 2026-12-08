import db from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";

export async function getResources() {
  const snapshot = await db.collection("resources").get();

  const resources = snapshot.docs.map((doc) => {
    const data = doc.data();

    return {
      ...data,
      id: doc.id,
      createdAt: data.createdAt?.toMillis() ?? 0,
    };
  });

  return resources.sort((a, b) => b.createdAt - a.createdAt);
}

export async function getResourceById(id) {
  const doc = await db.collection("resources").doc(id).get();

  if (!doc.exists) return null;

  const data = doc.data();

  return {
    ...data,
    id: doc.id,
    createdAt: data.createdAt?.toMillis() ?? 0,
  };
}

export async function addResource(resource) {
  const docRef = await db.collection("resources").add({
    ...resource,
    createdAt: FieldValue.serverTimestamp(),
  });

  return docRef.id;
}
