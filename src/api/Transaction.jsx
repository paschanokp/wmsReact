import axios from "axios";

export const getByPid = async (id) => {
  return await axios.get(`https://localhost:7004/api/Stock/history/${id}`);
};

export const readTransaction = async () => {
  return await axios.get("https://localhost:7004/api/Stock/all-transactions-history");
};

export const createAdjust = async (form) => {
  return await axios.post("https://localhost:7004/api/Stock/adjust", form);
};
