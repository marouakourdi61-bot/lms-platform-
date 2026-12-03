
import { Outlet } from "react-router-dom";

import AdminSidebar from "../features/admin/components/AdminSidebar";
import Header from "../components/shared/Header";
import DashboardLayout from "../layouts/DashboardLayout";

import useAdminCourses from "../features/admin/hooks/useAdminCourses";
import { temporaryUserListDemoUsers } from "../features/users/userListDemoData";

function AdminDashboard({ user, token, onLogout }) {
  const {
    courses,
    courseCategories,
    isCoursesLoading,
    hasLoadedCourses,
    coursesError,
    selectedCourse,
    setSelectedCourse,
    isSavingCourse,
    courseFormError,
    courseNotice,
    setCourseNotice,
    loadCourses,
    handleCreateCourse,
    handleEditCourse,
    handleSaveCourse,
    handleCancelCourseForm,
  } = useAdminCourses(token);

  return (
    <DashboardLayout
      sidebar={
        <AdminSidebar
          onLogout={onLogout}
          userCount={temporaryUserListDemoUsers.length}
        />
      }
      header={<Header user={user} />}
    >
      <Outlet
        context={{
          user,
          token,
          courses,
          courseCategories,
          isCoursesLoading,
          hasLoadedCourses,
          coursesError,
          selectedCourse,
          setSelectedCourse,
          isSavingCourse,
          courseFormError,
          courseNotice,
          setCourseNotice,
          loadCourses,
          handleCreateCourse,
          handleEditCourse,
          handleSaveCourse,
          handleCancelCourseForm,
          users: temporaryUserListDemoUsers,
        }}

      />
    </DashboardLayout>
  );
}

export default AdminDashboard;
