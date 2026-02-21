import { create } from "zustand";
import { readProduct } from "../api/Product";
import { readCustomer } from "../api/Customer";

const wmsStore = (set) => ({
  products: [],
  customers: [],
  getProduct: async (page, pageSize) => {
    try {
      const res = await readProduct(page, pageSize);
      set({ products: res.data });
    } catch (err) {
      console.log("Error fetching data", err);
    }
  },
  getCustomer: async (page, pageSize) => {
    try {
      const res = await readCustomer(page, pageSize);
      set({ customers: res.data });
    } catch (err) {
      console.log("Error fetching data", err);
    }
  }
});

const useWmsStore = create(wmsStore);

export default useWmsStore;