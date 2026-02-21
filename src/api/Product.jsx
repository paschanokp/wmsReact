import axios from "axios";

export const createProduct = async (form) => {
  return await axios.post("https://localhost:7004/api/product", form);
};
export const readProduct = async (page, pageSize) => {
  return await axios.get(`https://localhost:7004/api/product`, {
    params: { page, pageSize },
  });
};
export const deleteProduct = async (id) => {
  return await axios.delete(`https://localhost:7004/api/product/${id}`);
};
export const readInactiveProduct = async (page, pageSize) => {
  return await axios.get(`https://localhost:7004/api/product/inactive`, {
    params: { page, pageSize },
  });
};
export const updateStatus = async (id, isActive) => {
  return await axios.patch(
    `https://localhost:7004/api/product/${id}/status`,
    isActive,
    {
      headers: { "Content-Type": "application/json" },
    },
  );
};
export const getById = async (id) => {
  return await axios.get(`https://localhost:7004/api/product/${id}`);
};
export const updateProduct = async (id, form) => {
  return await axios.put(`https://localhost:7004/api/product/${id}`, form);
};
