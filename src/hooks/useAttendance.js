import { useEffect, useState } from "react";
import { collectionGroup } from "firebase/firestore";
import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../services/firebase";

const useAttendance = (uid) => {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    if (!uid) return;

    const q = query(
      collectionGroup(db, "records"),
      where("studentUid", "==", uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => doc.data());
      setAttendance(data);
    });

    return () => unsubscribe();
  }, [uid]);

  return attendance;
};

export default useAttendance;