import apiClient from "../../interceptor";

export const NewsBlogComment = () => {
  return apiClient.get("/SharePanel/GetMyNewsComments");
};
