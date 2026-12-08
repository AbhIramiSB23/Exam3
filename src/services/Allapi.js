
import axiosConfig from "./AxiosConfig";
import { BaseUrl } from "./BaseURL";

export const getUser = async () => {
  return await axiosConfig("get", `${BaseUrl}/users`);
};

export const addUser = async (reqBody) => {
  return await axiosConfig("post", `${BaseUrl}/users/add`, reqBody);
};

export const updateUser = async (id, reqBody) => {
  return await axiosConfig("put", `${BaseUrl}/users/${id}`, reqBody);
};

export const deleteUser = async (id) => {
  return await axiosConfig("delete", `${BaseUrl}/users/${id}`);
};
