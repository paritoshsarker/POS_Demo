import axiosInstance from "./axiosInstance";

export const fetchCustomers = async () => {
  const { data } = await axiosInstance.get("/customers");
  return data;
};

export const fetchCustomerById = async (id) => {
  const { data } = await axiosInstance.get(`/customers/${id}`);
  return data;
};

export const createCustomer = async (Customer) => {
  const { data } = await axiosInstance.post("/customers", Customer);
  return data;
};

export const updateCustomer = async (id, Customer) => {
  const { data } = await axiosInstance.put(`/customers/${id}`, Customer);
  return data;
};

export const deleteCustomer = async (id) => {
  await axiosInstance.delete(`/categories/${id}`);
  return id;
};
