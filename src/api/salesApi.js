import axiosInstance from "./axiosInstance";

export const fetchSales = async () => {
  const { data } = await axiosInstance.get("/Sales");
  return data;
};

export const createSale  = async (payload) => {
  const { data } = await axiosInstance.post("/Sales/ProcessSale", payload);
  return data;
};

export const fetchSalesSearch = async (filters) => {
   const { data } = await axiosInstance.post("/Sales/SearchSales", filters);
   return data;
};

export const fetchSaleDetailsById = async (id) => {
  const { data } = await axiosInstance.get(`/Sales/SaleDetailsById/${id}`);
  return data;
};

export const processSaleReturn  = async (payload) => {
  const { data } = await axiosInstance.post("/Sales/ProcessSaleReturn", payload);
  return data;
};