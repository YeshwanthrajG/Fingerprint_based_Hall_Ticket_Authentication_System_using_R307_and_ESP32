import { useEffect, useState } from "react";
import { listenNotifications } from "../services/notification.service";

const useNotifications = (uid) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!uid) return;

    const unsubscribe = listenNotifications(uid, setNotifications);

    return () => unsubscribe();
  }, [uid]);

  return notifications;
};

export default useNotifications;