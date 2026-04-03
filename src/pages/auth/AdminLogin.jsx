import { useState } from "react";
import { useAuthStore } from "../../stores/authStore";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await login(form.email, form.password);

      if (data.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/unauthorized");
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container">
      <h2>Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input className="input" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input type="password" className="input" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <button className="btn">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;