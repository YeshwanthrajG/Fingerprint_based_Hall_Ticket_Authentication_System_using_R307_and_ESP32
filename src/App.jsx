import { Routes, Route } from "react-router-dom";

// Auth Pages
import StudentLogin from "./pages/auth/StudentLogin";
import StudentRegister from "./pages/auth/StudentRegister";
import AdminLogin from "./pages/auth/AdminLogin";

// Admin and Student Pages
import StudentsPage from "./pages/admin/StudentsPage";
import ExamsPage from "./pages/admin/ExamsPage";
import HallsPage from "./pages/admin/HallsPage";
import ReportsPage from "./pages/admin/ReportsPage";
import ReportPage from "./pages/student/ReportPage";
import StudentNotifications from "./pages/student/NotificationsPage";
import AdminNotifications from "./pages/admin/NotificationsPage";

// Navbar
import Navbar from "./components/common/Navbar";

// Dashboards
import StudentDashboard from "./pages/student/StudentDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

// Protected Route
import ProtectedRoute from "./components/common/ProtectedRoute";

// Placeholder
const Home = () => <div className="container">Home Page</div>;
const Unauthorized = () => <div className="container">Unauthorized</div>;

function App() {
  return (
    <>
      {/* ✅ Navbar always on top */}
      <Navbar />

      {/* ✅ Routes */}
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<StudentLogin />} />
        <Route path="/register" element={<StudentRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin */}
        <Route
          path="/admin/students"
          element={
            <ProtectedRoute allowedRole="admin">
              <StudentsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/exams"
          element={
            <ProtectedRoute allowedRole="admin">
              <ExamsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRole="admin">
              <ReportsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/report"
          element={
            <ProtectedRoute allowedRole="student">
              <ReportPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/notifications"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentNotifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminNotifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/halls"
          element={
            <ProtectedRoute allowedRole="admin">
              <HallsPage />
            </ProtectedRoute>
          }
        />

        {/* Student */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </>
  );
}

export default App;