import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  updateDoc,
  doc,
  arrayUnion,
} from "firebase/firestore";
import { db } from "./firebase";

// Send notification
export const sendNotification = async (data) => {
  await addDoc(collection(db, "notifications"), {
    ...data,
    readBy: [],
    createdAt: new Date(),
  });
};

// Listen notifications (real-time)
export const listenNotifications = (uid, callback) => {
  const q = query(
    collection(db, "notifications"),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .filter(
        (n) =>
          n.type === "broadcast" ||
          n.targetUid === uid
      );

    callback(data);
  });
};

// Mark as read
export const markAsRead = async (id, uid) => {
  await updateDoc(doc(db, "notifications", id), {
    readBy: arrayUnion(uid),
  });
};