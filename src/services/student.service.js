import {
  collection,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

// Get all students
export const getAllStudents = async () => {
  const snapshot = await getDocs(collection(db, "users"));
  return snapshot.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }))
    .filter((u) => u.role === "student");
};

// Update student
export const updateStudent = async (id, data) => {
  await updateDoc(doc(db, "users", id), data);
};