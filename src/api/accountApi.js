import axiosInstance from "./axiosInstance";

export const getAllCashOrBankAccounts = async () => {
  const { data } = await axiosInstance.get("/FinancialAccount/getAllCashOrBankAccounts");
  return data;
};

export const getAllPaymentAccounts = async () => {
  const { data } = await axiosInstance.get("/FinancialAccount/getAllPaymentAccounts");
  return data;
};

export const fetchAccounts = async () => {
  const { data } = await axiosInstance.get("/FinancialAccount");
  return data;
};

export const fetchAccountById = async (id) => {
  const { data } = await axiosInstance.get(`/FinancialAccount/${id}`);
  return data;
};

export const createAccount = async (account) => {
  const { data } = await axiosInstance.post("/FinancialAccount", account);
  return data;
};

export const updateAccount = async (id, account) => {
  const { data } = await axiosInstance.put(`/FinancialAccount/${id}`, account);
  return data;
};

export const deleteAccount = async (id) => {
  await axiosInstance.delete(`/FinancialAccount/${id}`);
  return id;
};

export const createPayment = async (payment) => {
  const { data } = await axiosInstance.post("/FinancialAccount/AddPayment", payment);
  return data;
};