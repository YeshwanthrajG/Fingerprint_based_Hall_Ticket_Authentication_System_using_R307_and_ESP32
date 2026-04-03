import { useState } from "react";
import { useAuthStore } from "../../stores/authStore";

const StudentRegister = () => {
  const { register } = useAuthStore();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "",
    semester: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      alert("Registered Successfully");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container">
      <h2>Student Register</h2>
      <form onSubmit={handleSubmit}>
        <input className="input" placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input className="input" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input type="password" className="input" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <input className="input" placeholder="Roll Number"
          onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />

        <input className="input" placeholder="Department"
          onChange={(e) => setForm({ ...form, department: e.target.value })} />

        <input className="input" placeholder="Semester"
          onChange={(e) => setForm({ ...form, semester: e.target.value })} />

        <button className="btn">Register</button>
      </form>
    </div>
  );
};

export default StudentRegister;