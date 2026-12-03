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


function AppRouter() {
  const { user, token, loading, handleLogin, logout } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return (
      <Routes>
        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}
        />
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    );
  }

  const isAdmin = user.role === "admin";

  const dashboardPath = isAdmin
    ? "/admin/dashboard"
    : "/learner/dashboard";

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={dashboardPath} replace />}
      />

      <Route
        path="/login"
        element={<Navigate to={dashboardPath} replace />}
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          isAdmin ? (
            <AdminDashboard
              user={user}
              token={token}
              onLogout={logout}
            />
          ) : (
            <Navigate to={dashboardPath} replace />
          )
        }
      >
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route
          path="dashboard"
          element={<AdminOverviewPage />}
        />

        <Route
          path="users"
          element={<AdminUsersPage />}
        />

        <Route
          path="courses"
          element={<AdminCoursesPage />}
        />

        <Route
          path="courses/new"
          element={<AdminCourseFormPage />}
        />

        <Route
          path="courses/:courseId/edit"
          element={<AdminCourseFormPage />}
        />
      </Route>

      {/* Learner Routes */}
      <Route
        path="/learner"
        element={
          !isAdmin ? (
            <Dashboard
              user={user}
              onLogout={logout}
            />
          ) : (
            <Navigate to={dashboardPath} replace />
          )
        }
      >
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route
          path="dashboard"
          element={
            <DashboardContent user={user} token={token} />
          }
        />

        <Route
          path="courses"
          element={<Courses token={token} />}
        />

        <Route
          path="my-courses"
          element={<MyCourses token={token} />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to={dashboardPath} replace />}
      />
    </Routes>
  );
}

export default AppRouter;
