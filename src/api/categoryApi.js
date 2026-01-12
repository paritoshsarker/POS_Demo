import axiosInstance from "./axiosInstance";

export const fetchCategories = async () => {
  const { data } = await axiosInstance.get("/categories");
  return data;
};

export const fetchCategoryById = async (id) => {
  const { data } = await axiosInstance.get(`/categories/${id}`);
  return data;
};

export const createCategory = async (Category) => {
  const { data } = await axiosInstance.post("/categories", Category);
  return data;
};

export const updateCategory = async (id, Category) => {
  const { data } = await axiosInstance.put(`/categories/${id}`, Category);
  return data;
};

export const deleteCategory = async (id) => {
  await axiosInstance.delete(`/categories/${id}`);
  return id;
};
