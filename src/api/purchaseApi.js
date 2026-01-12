import axiosInstance from "./axiosInstance";

export const fetchPurchaseDetailsById = async (id) => {
  const { data } = await axiosInstance.get(`/Purchases/PurchaseDetailsById/${id}`);
  return data;
};

export const fetchPurchasesSearch = async (filters) => {
   const { data } = await axiosInstance.post("/Purchases/SearchPurchases", filters);
   return data;
};

export const fetchPurchases = async () => {
  const { data } = await axiosInstance.get("/Purchases");
  return data;
};

export const createPurchase  = async (payload) => {
  const { data } = await axiosInstance.post("/Purchases/ProcessPurchase", payload);
  return data;
};

export const processPurchaseReturn  = async (payload) => {
  const { data } = await axiosInstance.post("/Purchases/ProcessPurchaseReturn", payload);
  return data;
};