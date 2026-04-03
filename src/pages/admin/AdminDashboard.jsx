import { useEffect, useState } from "react";
import { collectionGroup, getDocs } from "firebase/firestore";
import { db } from "../../services/firebase";

import { getAllHalls } from "../../services/hall.service";
import { getAllStudents } from "../../services/student.service";

import useThingSpeakSync from "../../hooks/useThingSpeakSync";
import AnalyticsChart from "../../components/admin/AnalyticsChart";

const AdminDashboard = () => {
  const [halls, setHalls] = useState([]);
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const load = async () => {
      setHalls(await getAllHalls());
      setStudents(await getAllStudents());
    };
    load();
  }, []);

  // 🔥 Sync running
  useThingSpeakSync(halls, students);

  // 📊 Fetch attendance stats
  useEffect(() => {
    const fetchStats = async () => {
      const snapshot = await getDocs(
        collectionGroup(db, "records")
      );

      let present = 0;
      let absent = 0;

      snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.status === "present") present++;
        else absent++;
      });

      setStats([
        { name: "Present", value: present },
        { name: "Absent", value: absent },
      ]);
    };

    fetchStats();
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>
      <div className="card">
        <h3>System Overview</h3>
        <p>Halls: {halls.length}</p>
        <p>Students: {students.length}</p>
      </div>

      <div className="card">
        <h3>Attendance Analytics</h3>

        {stats.length > 0 ? (
          <AnalyticsChart data={stats} />
        ) : (
          <p>No data yet</p>
        )}
      </div>
    </div>
    </div>
  );
};

export default AdminDashboard;