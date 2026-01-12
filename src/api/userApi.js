import axiosInstance from "./axiosInstance";

export const fetchUsers = async () => {
  const res = await axiosInstance.get("/Users");
  return res.data;
};

export const fetchUsersById=async (id)=>{
  const res=await axiosInstance.get(`/Users/${id}`);
   return res.data;
}


export const createUsers = async (User) => {
  const { data } = await axiosInstance.post("/Users", User);
  return data;
};

export const updateUsers = async (id, User) => {
  const { data } = await axiosInstance.put(`/Users/${id}`, User);
  return data;
};

export const deleteUsers = async (id) => {
  await axiosInstance.delete(`/Users/${id}`);
  return id;
};
