import { useState } from "react";
import {
  isValidFingerprintId,
  isDuplicateFingerprint,
} from "../../utils/fingerprintValidator";

const StudentTable = ({ students, onUpdate }) => {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEdit = (student) => {
    setEditingId(student.id);
    setEditData(student);
  };

  const handleSave = () => {
    const fpId = editData.fingerprintId;

    // 🔴 Validation
    if (!isValidFingerprintId(fpId)) {
      alert("Fingerprint ID must be between 1 and 127");
      return;
    }

    if (isDuplicateFingerprint(students, fpId, editingId)) {
      alert("Duplicate Fingerprint ID detected!");
      return;
    }

    onUpdate(editingId, editData);
    setEditingId(null);
  };

  const toggleStatus = (student) => {
    const newStatus = student.status === "active" ? "inactive" : "active";
    onUpdate(student.id, { status: newStatus });
  };

  return (
    <div>
      <table border="1" width="100%" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Dept</th>
            <th>Sem</th>
            <th>FP ID</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>
                {editingId === s.id ? (
                  <input
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                  />
                ) : (
                  s.name
                )}
              </td>

              <td>{s.rollNumber}</td>

              <td>
                {editingId === s.id ? (
                  <input
                    value={editData.department}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        department: e.target.value,
                      })
                    }
                  />
                ) : (
                  s.department
                )}
              </td>

              <td>{s.semester}</td>

              <td>
                {editingId === s.id ? (
                  <input
                    value={editData.fingerprintId}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        fingerprintId: e.target.value,
                      })
                    }
                  />
                ) : (
                  s.fingerprintId
                )}
              </td>

              <td>{s.status}</td>

              <td>
                {editingId === s.id ? (
                  <button className="btn" onClick={handleSave}>
                    Save
                  </button>
                ) : (
                  <button className="btn" onClick={() => handleEdit(s)}>
                    Edit
                  </button>
                )}

                <button
                  className="btn"
                  style={{ marginLeft: "10px", background: "gray" }}
                  onClick={() => toggleStatus(s)}
                >
                  {s.status === "active" ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;