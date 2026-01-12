import axiosInstance from "./axiosInstance";

export const fetchSuppliers = async () => {
  const res = await axiosInstance.get("/suppliers");
  return res.data;
};

export const fetchSuppliersById=async (id)=>{
  const res=await axiosInstance.get(`/suppliers/${id}`);
   return res.data;
}


export const createSuppliers = async (Supplier) => {
  const { data } = await axiosInstance.post("/suppliers", Supplier);
  return data;
};

export const updateSuppliers = async (id, Supplier) => {
  const { data } = await axiosInstance.put(`/suppliers/${id}`, Supplier);
  return data;
};

export const deleteSuppliers = async (id) => {
  await axiosInstance.delete(`/suppliers/${id}`);
  return id;
};
