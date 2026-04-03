import {
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";
import { db } from "./firebase";

// Create Hall
export const createHall = async (hallData) => {
  await addDoc(collection(db, "halls"), {
    ...hallData,
    createdAt: new Date(),
  });
};

// Get all halls
export const getAllHalls = async () => {
  const snapshot = await getDocs(collection(db, "halls"));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};