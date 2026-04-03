import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "./firebase";

// Mark present
export const markAttendance = async (hall, student, timestamp) => {
  const ref = doc(
    db,
    "attendance",
    hall.id,
    "records",
    student.id
  );

  const existing = await getDoc(ref);

  if (!existing.exists() || existing.data().status !== "present") {
    await setDoc(ref, {
      studentUid: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      fingerprintId: student.fingerprintId,
      examId: hall.examId,
      hallId: hall.id,
      status: "present",
      markedAt: new Date(timestamp),
      source: "fingerprint",
      remarks: "Auto marked",
    });
  }
};