import { useEffect } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import CourseForm from "../../features/admin/components/CourseForm";

function AdminCourseFormPage() {
  const {
    courses,
    hasLoadedCourses,
    selectedCourse,
    setSelectedCourse,
    isSavingCourse,
    courseFormError,
    loadCourses,
    handleSaveCourse,
    handleCancelCourseForm,
  } = useOutletContext();

  const { courseId } = useParams();

  useEffect(() => {
    if (courseId && !hasLoadedCourses) {
      loadCourses();
    }
  }, [courseId, hasLoadedCourses]);

  const courseToEdit = courseId
    ? selectedCourse?._id === courseId
      ? selectedCourse
      : courses.find((course) => course._id === courseId)
    : null;

  useEffect(() => {
    if (courseId && courseToEdit && selectedCourse?._id !== courseId) {
      setSelectedCourse(courseToEdit);
    }
  }, [courseId, courseToEdit, selectedCourse, setSelectedCourse]);

  if (courseId && !hasLoadedCourses) {
    return <p>Loading course...</p>;
  }

  if (courseId && !courseToEdit) {
    return <p>Course not found.</p>;
  }

  return (
    <CourseForm
      key={courseId || "new-course"}
      initialCourse={courseToEdit}
      onCancel={handleCancelCourseForm}
      onSubmit={handleSaveCourse}
      isSaving={isSavingCourse}
      submitError={courseFormError}
    />
  );
}

export default AdminCourseFormPage;
