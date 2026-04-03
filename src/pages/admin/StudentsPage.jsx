import { useEffect, useState } from "react";
import { getAllStudents, updateStudent } from "../../services/student.service";
import StudentTable from "../../components/admin/StudentTable";

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStudents = async () => {
    const data = await getAllStudents();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleUpdate = async (id, updatedData) => {
    try {
      await updateStudent(id, updatedData);
      alert("Updated");
      fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  // 🔍 Filter logic
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNumber.toString().includes(search)
  );

  return (
    <div className="container">
      <h2>Student Management</h2>

      <input
        className="input"
        placeholder="Search by name or roll number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <StudentTable
        students={filteredStudents}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default StudentsPage;