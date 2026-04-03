import { useEffect } from "react";
import { syncAttendance } from "../services/thingspeak.service";

const useThingSpeakSync = (halls, students) => {
  useEffect(() => {
    if (!halls.length) return;

    const interval = setInterval(() => {
      halls.forEach((hall) => {
        syncAttendance(hall, students);
      });
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [halls, students]);
};

export default useThingSpeakSync;