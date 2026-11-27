
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import RoleDashboard from "./pages/shared/RoleDashboard";
import StudentManagement from "./pages/admin/StudentManagement.jsx";

function ProtectedRoute({ children, allowedRole }) {
  const user = JSON.parse(
    sessionStorage.getItem("campusUser") || "null"
  );

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/admin/students"
  element={
    <ProtectedRoute allowedRole="admin">
      <StudentManagement />
    </ProtectedRoute>
  }
/>


        <Route
          path="/faculty"
          element={
            <ProtectedRoute allowedRole="faculty">
              <RoleDashboard role="Faculty" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <RoleDashboard role="Student" />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
