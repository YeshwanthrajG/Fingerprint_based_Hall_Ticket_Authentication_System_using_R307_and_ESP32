import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "./firebase";

// Create report
export const createReport = async (data) => {
  await addDoc(collection(db, "reports"), {
    ...data,
    status: "open",
    createdAt: new Date(),
  });
};

// Get all reports
export const getReports = async () => {
  const snapshot = await getDocs(collection(db, "reports"));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Admin reply
export const replyReport = async (id, reply) => {
  await updateDoc(doc(db, "reports", id), {
    adminReply: reply,
    status: "resolved",
  });
};