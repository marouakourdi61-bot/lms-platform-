import { Routes, Route, Navigate } from "react-router-dom";

import AdminDashboard from "../pages/AdminDashboard";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/auth/LoginPage";

import DashboardContent from "../features/learner/components/DashboardContent";
import Courses from "../pages/learner/CoursesPage";
import MyCourses from "../pages/learner/MyCoursesPage";
import AdminOverviewPage from "../pages/admin/AdminOverviewPage";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminCoursesPage from "../pages/admin/AdminCoursesPage";
import AdminCourseFormPage from "../pages/admin/AdminCourseFormPage";

import { useAuth } from "../features/auth/hooks/useAuth";
import ProtectedRoute from "./ProtectedRoute";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { restoreSession } from "../features/auth/authSlice";


function AppRouter() {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  const { user, token, loading, handleLogin, logout } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate
              to={user.role === "admin" ? "/admin/dashboard" : "/learner/dashboard"}
              replace
            />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard
              user={user}
              token={token}
              onLogout={logout}
            />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminOverviewPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="courses" element={<AdminCoursesPage />} />
        <Route path="courses/new" element={<AdminCourseFormPage />} />
        <Route path="courses/:courseId/edit" element={<AdminCourseFormPage />} />
      </Route>

      {/* Learner Routes */}
      <Route
        path="/learner"
        element={
          <ProtectedRoute allowedRoles={["learner", "trainer"]}>
            <Dashboard user={user} onLogout={logout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route
          path="dashboard"
          element={<DashboardContent user={user} token={token} />}
        />
        <Route path="courses" element={<Courses token={token} />} />
        <Route path="my-courses" element={<MyCourses token={token} />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
