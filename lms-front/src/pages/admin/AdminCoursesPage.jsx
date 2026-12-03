import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import CourseList from "../../features/admin/components/CourseList";

function AdminCoursesPage() {
  const {
    courses,
    courseCategories,
    isCoursesLoading,
    hasLoadedCourses,
    coursesError,
    courseNotice,
    setCourseNotice,
    loadCourses,
    handleCreateCourse,
    handleEditCourse,
  } = useOutletContext();

  useEffect(() => {
    if (!hasLoadedCourses) {
      loadCourses();
    }
  }, [hasLoadedCourses]);

  return (
    <>
      {courseNotice && (
        <p className="course-load-success" role="status">
          {courseNotice}
        </p>
      )}

      <CourseList
        courses={courses}
        categories={courseCategories}
        isLoading={isCoursesLoading}
        hasLoaded={hasLoadedCourses}
        loadError={coursesError}
        onApplyFilters={loadCourses}
        onRefresh={loadCourses}
        onCreateCourse={() => {
          setCourseNotice("");
          handleCreateCourse();
        }}
        onEditCourse={handleEditCourse}
      />
    </>
  );
}

export default AdminCoursesPage;
