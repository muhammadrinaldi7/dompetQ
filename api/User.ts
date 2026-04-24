import axiosClient from "./axiosClient";

export const UserAPI = {
  profile: async () => {
    const response = await axiosClient.get("/user");
    return response.data;
  },
};