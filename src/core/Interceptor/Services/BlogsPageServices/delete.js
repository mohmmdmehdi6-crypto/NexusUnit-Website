import apiClient from "../../interceptor";

export const deleteCommentLike = (commentId) => {
  return apiClient.delete("/News/DeleteCommentLikeNews", {
    data: { deleteEntityId: commentId },
  });
};