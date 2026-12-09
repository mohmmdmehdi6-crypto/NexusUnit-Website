import apiClient from "../../interceptor";
export const addCourseComment = (courseId, describe, userId) => {
  return apiClient.post("/Course/AddCommentCourse", {
    courseId,
    describe,
    userId,
  });
};
