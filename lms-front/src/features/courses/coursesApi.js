import client from "../../services/http/client";

async function getPublishedCourses(filters = {}) {
  const query = new URLSearchParams();

  const keyword = filters.keyword?.trim();

  if (keyword) query.set("keyword", keyword);
  if (filters.category) query.set("category", filters.category);
  if (filters.level) query.set("level", filters.level);
  if (filters.sortBy) query.set("sortBy", filters.sortBy);

  const response = await client.get("/api/courses", {
    params: query,
  });

  const courses = response.data.data;

  if (!Array.isArray(courses)) {
    throw new Error("RÃ©ponse invalide lors du chargement des cours.");
  }

  return courses;
}

async function createCourse(token, courseData) {
  const response = await client.post("/api/courses", courseData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.data;
}

async function updateCourse(token, courseId, courseData) {
  const response = await client.put(
    `/api/courses/${encodeURIComponent(courseId)}`,
    courseData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data.data;
}

export { getPublishedCourses, createCourse, updateCourse };
