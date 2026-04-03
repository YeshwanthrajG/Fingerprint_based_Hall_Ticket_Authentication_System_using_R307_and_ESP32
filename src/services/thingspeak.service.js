import axios from "axios";
import { markAttendance } from "./attendance.service";

// Push IDs to ThingSpeak
export const pushToThingSpeak = async (hall) => {
  const ids = hall.fingerprintIds.join(",");
  const reset = hall.fingerprintIds
    .map((id) => `${id}:0`)
    .join("|");

  const url = `https://api.thingspeak.com/update`;

  await axios.get(url, {
    params: {
      api_key: hall.thingSpeakWriteKey,
      field1: ids,
      field2: reset,
      field5: "active",
    },
  });
};

// Read from ThingSpeak
export const fetchThingSpeakData = async (hall) => {
  const url = `https://api.thingspeak.com/channels/${hall.thingSpeakChannelId}/feeds/last.json`;

  const res = await axios.get(url, {
    params: {
      api_key: hall.thingSpeakReadKey,
    },
  });

  return res.data;
};

// Sync attendance
export const syncAttendance = async (hall, students) => {
  try {
    const data = await fetchThingSpeakData(hall);

    const raw = data.field2; // "3:1|7:0|12:1"

    if (!raw) return;

    const pairs = raw.split("|").map((p) => p.split(":"));

    for (const [fpId, status] of pairs) {
      if (status === "1") {
        const student = students.find(
          (s) => Number(s.fingerprintId) === Number(fpId)
        );

        if (!student) continue;

        await markAttendance(
          hall,
          student,
          data.field4 || data.created_at
        );
      }
    }
  } catch (err) {
    console.error("Sync error:", err.message);
  }
};