import { useState } from "react";
import { createReport } from "../../services/report.service";
import { useAuthStore } from "../../stores/authStore";

const ReportPage = () => {
  const { user } = useAuthStore();

  const [form, setForm] = useState({
    examId: "",
    hallId: "",
    issueType: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createReport({
      ...form,
      studentUid: user.uid,
      studentName: user.email,
    });

    alert("Report submitted");
  };

  return (
    <div className="container">
      <h2>Report Issue</h2>

      <form onSubmit={handleSubmit}>
        <input className="input" placeholder="Exam ID"
          onChange={(e) => setForm({ ...form, examId: e.target.value })} />

        <input className="input" placeholder="Hall ID"
          onChange={(e) => setForm({ ...form, hallId: e.target.value })} />

        <select className="input"
          onChange={(e) => setForm({ ...form, issueType: e.target.value })}>
          <option>Select Issue</option>
          <option value="fingerprint_fail">Fingerprint Fail</option>
          <option value="attendance_wrong">Wrong Attendance</option>
        </select>

        <textarea className="input" placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <button className="btn">Submit</button>
      </form>
    </div>
  );
};

export default ReportPage;