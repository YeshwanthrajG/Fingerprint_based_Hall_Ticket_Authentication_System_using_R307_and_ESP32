import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

// Register Student
export const registerStudent = async (formData) => {
  const { email, password, name, rollNumber, department, semester } = formData;

  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCred.user;

  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    name,
    email,
    role: "student",
    rollNumber,
    department,
    semester,
    fingerprintId: rollNumber, // temporary mapping
    status: "active",
    createdAt: new Date(),
  });

  return user;
};

// Login
export const loginUser = async (email, password) => {
  const userCred = await signInWithEmailAndPassword(auth, email, password);
  const user = userCred.user;

  const docSnap = await getDoc(doc(db, "users", user.uid));

  if (!docSnap.exists()) throw new Error("User not found in DB");

  return { user, ...docSnap.data() };
};

// Logout
export const logoutUser = async () => {
  await signOut(auth);
};