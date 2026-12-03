import client from "../../services/http/client";

async function getMyEnrollments(token) {
  const response = await client.get("/api/enrollments/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const enrollments = response.data.data ?? response.data;

  if (!Array.isArray(enrollments)) {
    throw new Error("RÃ©ponse invalide lors du chargement des inscriptions.");
  }

  return enrollments;
}

async function enrollInCourse(token, courseId) {
  const response = await client.post(
    `/api/courses/${encodeURIComponent(courseId)}/enroll`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
    }
  );

  return response.data.data;
}

export { getMyEnrollments, enrollInCourse };
