import { useEffect, useState } from "react";
import {
  createExam,
  getAllExams,
  deleteExam,
} from "../../services/exam.service";

const ExamsPage = () => {
  const [exams, setExams] = useState([]);

  const [form, setForm] = useState({
    subjectName: "",
    subjectCode: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const fetchExams = async () => {
    const data = await getAllExams();
    setExams(data);
  };

  useEffect(() => {
    fetchExams();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createExam(form);
      alert("Exam Created");
      setForm({
        subjectName: "",
        subjectCode: "",
        date: "",
        startTime: "",
        endTime: "",
      });
      fetchExams();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this exam?")) return;

    await deleteExam(id);
    fetchExams();
  };

  return (
    <div className="container">
      <h2>Exam Management</h2>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Subject Name"
          value={form.subjectName}
          onChange={(e) =>
            setForm({ ...form, subjectName: e.target.value })
          }
        />

        <input
          className="input"
          placeholder="Subject Code"
          value={form.subjectCode}
          onChange={(e) =>
            setForm({ ...form, subjectCode: e.target.value })
          }
        />

        <input
          type="date"
          className="input"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        <input
          type="time"
          className="input"
          value={form.startTime}
          onChange={(e) =>
            setForm({ ...form, startTime: e.target.value })
          }
        />

        <input
          type="time"
          className="input"
          value={form.endTime}
          onChange={(e) =>
            setForm({ ...form, endTime: e.target.value })
          }
        />

        <button className="btn">Create Exam</button>
      </form>

      {/* List */}
      <table border="1" width="100%" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Code</th>
            <th>Date</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {exams.map((e) => (
            <tr key={e.id}>
              <td>{e.subjectName}</td>
              <td>{e.subjectCode}</td>
              <td>{e.date}</td>
              <td>
                {e.startTime} - {e.endTime}
              </td>
              <td>
                <button
                  className="btn"
                  onClick={() => handleDelete(e.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamsPage;