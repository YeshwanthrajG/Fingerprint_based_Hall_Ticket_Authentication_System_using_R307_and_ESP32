import { Link } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

const Navbar = () => {
  const { user, role, logout } = useAuthStore();

  return (
    <div style={styles.nav}>
      <h3>ExamShield</h3>

      <div>
        {!user && (
          <>
            <Link to="/login" style={styles.link}>Student</Link>
            <Link to="/admin/login" style={styles.link}>Admin</Link>
          </>
        )}

        {role === "student" && (
          <>
            <Link to="/student/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/student/notifications" style={styles.link}>Notifications</Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link to="/admin/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/admin/halls" style={styles.link}>Halls</Link>
            <Link to="/admin/reports" style={styles.link}>Reports</Link>
          </>
        )}

        {user && (
          <button style={styles.logout} onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 20px",
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.05)",
    borderBottom: "1px solid rgba(255,255,255,0.1)"
  },
  link: {
    margin: "0 10px",
    color: "#fff",
    textDecoration: "none"
  },
  logout: {
    marginLeft: "10px",
    background: "red",
    border: "none",
    padding: "8px 12px",
    color: "#fff",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Navbar;