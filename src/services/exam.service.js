import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "./firebase";

// Create Exam
export const createExam = async (examData) => {
  await addDoc(collection(db, "exams"), {
    ...examData,
    createdAt: new Date(),
  });
};

// Get Exams
export const getAllExams = async () => {
  const snapshot = await getDocs(collection(db, "exams"));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Delete Exam
export const deleteExam = async (id) => {
  await deleteDoc(doc(db, "exams", id));
};