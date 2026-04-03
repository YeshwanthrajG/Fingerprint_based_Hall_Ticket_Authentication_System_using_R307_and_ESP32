import { useEffect } from "react";
import { useAuthStore } from "../../stores/authStore";import useAttendance from "../../hooks/useAttendance";
import AttendanceCard from "../../components/student/AttendanceCard";

const StudentDashboard = () => {
  const { user } = useAuthStore();

  const attendance = useAttendance(user?.uid);

  return (
    <div className="container">
      <h2>Student Dashboard</h2>

      {attendance.length === 0 && <p>No attendance yet...</p>}

      {attendance.map((rec, index) => (
        <AttendanceCard key={index} record={rec} />
      ))}
    </div>
  );
};

export default StudentDashboard;