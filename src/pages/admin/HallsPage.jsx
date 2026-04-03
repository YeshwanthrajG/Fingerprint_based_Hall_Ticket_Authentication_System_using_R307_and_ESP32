import { useEffect, useState } from "react";
import { createHall, getAllHalls } from "../../services/hall.service";
import { getAllStudents } from "../../services/student.service";
import { getAllExams } from "../../services/exam.service";
import { pushToThingSpeak } from "../../services/thingspeak.service";

const HallsPage = () => {
  const [halls, setHalls] = useState([]);
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);

  const [form, setForm] = useState({
    hallName: "",
    capacity: "",
    examId: "",
    thingSpeakChannelId: "",
    thingSpeakReadKey: "",
    thingSpeakWriteKey: "",
  });

  const [selectedStudents, setSelectedStudents] = useState([]);

  const fetchData = async () => {
    setHalls(await getAllHalls());
    setStudents(await getAllStudents());
    setExams(await getAllExams());
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleStudent = (uid) => {
    setSelectedStudents((prev) =>
      prev.includes(uid)
        ? prev.filter((id) => id !== uid)
        : [...prev, uid]
    );
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    const selected = students.filter((s) =>
      selectedStudents.includes(s.id)
    );

    const fingerprintIds = selected.map((s) =>
      Number(s.fingerprintId)
    );

    const studentIds = selected.map((s) => s.id);

    await createHall({
      ...form,
      studentIds,
      fingerprintIds,
      status: "idle",
    });

    alert("Hall Created");
    setSelectedStudents([]);
    fetchData();
  };

  return (
    <div className="container">
      <h2>Hall Management</h2>

      <form onSubmit={handleCreate}>
        <input className="input" placeholder="Hall Name"
          onChange={(e) => setForm({ ...form, hallName: e.target.value })} />

        <input className="input" placeholder="Capacity"
          onChange={(e) => setForm({ ...form, capacity: e.target.value })} />

        <select className="input"
          onChange={(e) => setForm({ ...form, examId: e.target.value })}>
          <option>Select Exam</option>
          {exams.map((e) => (
            <option key={e.id} value={e.id}>
              {e.subjectName}
            </option>
          ))}
        </select>

        <input className="input" placeholder="ThingSpeak Channel ID"
          onChange={(e) =>
            setForm({ ...form, thingSpeakChannelId: e.target.value })
          } />

        <input className="input" placeholder="Read API Key"
          onChange={(e) =>
            setForm({ ...form, thingSpeakReadKey: e.target.value })
          } />

        <input className="input" placeholder="Write API Key"
          onChange={(e) =>
            setForm({ ...form, thingSpeakWriteKey: e.target.value })
          } />

        <h3>Select Students</h3>

        {students.map((s) => (
          <div key={s.id}>
            <input
              type="checkbox"
              onChange={() => toggleStudent(s.id)}
            />
            {s.name} (FP: {s.fingerprintId})
          </div>
        ))}

        <button className="btn">Create Hall</button>
      </form>

      <h3>Existing Halls</h3>

      {halls.map((h) => (
        <div key={h.id} style={{ border: "1px solid", padding: "10px", marginTop: "10px" }}>
          <p>{h.hallName}</p>
          <p>Students: {h.studentIds?.length}</p>

          <button
            className="btn"
            onClick={() => pushToThingSpeak(h)}
          >
            Push IDs
          </button>
        </div>
      ))}
    </div>
  );
};

export default HallsPage;